import unittest
from unittest.mock import AsyncMock, patch

import httpx

from backend.app import app
from backend.main import Campus, identify


class ApiTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.client = httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test")

    async def asyncTearDown(self):
        app.dependency_overrides.clear()
        await self.client.aclose()

    async def test_health(self):
        self.assertEqual((await self.client.get("/api/health")).json()["status"], "ok")

    async def test_private_routes_require_session(self):
        for path in ("/api/auth/me", "/api/classes", "/api/admin/directory", "/api/notifications"):
            self.assertEqual((await self.client.get(path)).status_code, 401)

    async def test_invalid_onboarding_is_rejected(self):
        app.dependency_overrides[identify] = lambda: object()
        for role, name in (("admin", "Test"), ("student", " ")):
            response = await self.client.post("/api/auth/onboard", json={
                "name": name, "role": role, "department": "IT", "campus_id": "ID"})
            self.assertEqual(response.status_code, 422)

    async def test_student_cannot_approve(self):
        campus = object.__new__(Campus)
        campus.profile = AsyncMock(return_value={"approved": True, "role": "student"})
        app.dependency_overrides[identify] = lambda: campus
        response = await self.client.get("/api/admin/teacher-requests")
        self.assertEqual(response.status_code, 403)

    async def test_own_profile_filter_uses_verified_subject(self):
        with patch.dict("os.environ", SUPABASE_URL="https://example.invalid", SUPABASE_PUBLISHABLE_KEY="synthetic"), patch.object(Campus, "call", new_callable=AsyncMock) as call:
            user_id = "00000000-0000-4000-8000-000000000001"
            call.side_effect = [{"id": user_id}, []]
            response = await self.client.get("/api/auth/me", headers={"Authorization": "Bearer synthetic"})
            self.assertEqual(response.json(), {"profile": None})
            self.assertEqual(call.await_args.kwargs["params"]["id"], "eq." + user_id)
