import os
from typing import Annotated, Literal
from uuid import UUID

import httpx
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, ConfigDict, Field, StringConstraints

app = FastAPI(title="MegaConnect Ai", version="0.1.0")
app.add_middleware(CORSMiddleware, allow_origins=[os.getenv("WEB_ORIGIN", "http://localhost:3000")],
                   allow_methods=["GET", "POST"], allow_headers=["Authorization", "Content-Type"])
bearer = HTTPBearer(auto_error=False)
Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]


class Onboarding(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: Name
    campus_id: Annotated[Name, Field(max_length=80)]
    department: Name
    role: Literal["student", "teacher"]


class Campus:
    def __init__(self, token: str):
        self.url = os.getenv("SUPABASE_URL", "").rstrip("/")
        key = os.getenv("SUPABASE_PUBLISHABLE_KEY")
        if not self.url or not key:
            raise HTTPException(503, "Campus connection is not configured.")
        self.headers = {"Authorization": f"Bearer {token}", "apikey": key}
        self.user_id = ""

    async def call(self, path, method="GET", params=None, body=None):
        try:
            async with httpx.AsyncClient(timeout=10) as client:
                response = await client.request(method, self.url + path, headers=self.headers,
                                                params=params, json=body)
        except httpx.RequestError:
            raise HTTPException(503, "Campus service is unavailable.")
        if response.is_error:
            status = response.status_code
            if path == "/auth/v1/user" and status in (400, 401, 403):
                raise HTTPException(401, "Please sign in again.")
            raise HTTPException(status if status in (400, 401, 403, 404, 409, 422, 429) else 502,
                                "Campus service could not complete the request.")
        return response.json() if response.content else None

    async def profile(self):
        rows = await self.call("/rest/v1/profiles", params={"id": f"eq.{self.user_id}", "limit": 1})
        return rows[0] if rows else None

    async def require(self, *roles):
        profile = await self.profile()
        if not profile or not profile["approved"] or profile["role"] not in roles:
            raise HTTPException(403, "This action requires campus authorization.")

    async def rpc(self, name, **args):
        return await self.call("/rest/v1/rpc/" + name, "POST", body=args)


async def identify(credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)]):
    if not credentials:
        raise HTTPException(401, "Sign in to continue.")
    campus = Campus(credentials.credentials)
    user = await campus.call("/auth/v1/user")
    campus.user_id = str(UUID(user["id"]))
    return campus


Session = Annotated[Campus, Depends(identify)]


@app.get("/api/health")
def health():
    return {"service": "MegaConnect Ai", "status": "ok"}


@app.get("/api/auth/me")
async def me(campus: Session):
    return {"profile": await campus.profile()}


@app.post("/api/auth/onboard", status_code=201)
async def onboard(data: Onboarding, campus: Session):
    await campus.rpc("onboard", **{"p_" + k: v for k, v in data.model_dump().items()})
    return {"profile": await campus.profile()}


@app.get("/api/admin/teacher-requests")
async def requests(campus: Session):
    await campus.require("admin")
    return await campus.call("/rest/v1/profiles", params={"role": "eq.teacher", "approved": "eq.false",
                                                         "order": "created_at.asc"})


@app.post("/api/admin/teachers/{teacher_id}/approve")
async def approve(teacher_id: UUID, campus: Session):
    await campus.require("admin")
    await campus.rpc("approve_teacher", p_teacher=str(teacher_id))
    return {"ok": True}


@app.get("/api/notifications")
async def notifications(campus: Session):
    return await campus.call("/rest/v1/notifications", params={"recipient": f"eq.{campus.user_id}",
                             "order": "created_at.desc", "limit": 100})


@app.post("/api/notifications/{notification_id}/read")
async def read(notification_id: UUID, campus: Session):
    await campus.rpc("read_notification", p_id=str(notification_id))
    return {"ok": True}
