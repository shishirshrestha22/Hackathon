from uuid import UUID
from fastapi import APIRouter
from pydantic import BaseModel
from .main import Session

router = APIRouter(prefix="/api/ai")


class AttendanceQuery(BaseModel):
    offering: UUID
    conversation: UUID | None = None


@router.get("/conversations")
async def conversations(campus: Session):
    await campus.require("student", "teacher", "admin")
    return await campus.call("/rest/v1/ai_conversations", params={
        "owner": f"eq.{campus.user_id}", "order": "created_at.desc"})


@router.get("/conversations/{thread}/messages")
async def messages(thread: UUID, campus: Session):
    await campus.require("student", "teacher", "admin")
    return await campus.call("/rest/v1/ai_messages", params={"conversation": f"eq.{thread}", "order": "id.asc"})


@router.post("/attendance")
async def attendance(query: AttendanceQuery, campus: Session):
    await campus.require("student", "teacher", "admin")
    return await campus.rpc("ask_attendance", p_offering=str(query.offering),
                            p_conversation=str(query.conversation) if query.conversation else None)
