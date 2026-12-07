# Development setup
1. Use a development Supabase project. Apply supabase/migrations/*.sql in filename order through a controlled migration session. These scripts target an existing Supabase Auth installation. The test harness creates a temporary auth fixture separately.
2. Enable Google in Supabase Auth. Configure the project's callback in the Google OAuth client, and allow the development frontend origin as a redirect URL. Use synthetic campus identities for acceptance.
3. Copy frontend/.env.example to frontend/.env.local. Set the project URL, publishable key and API origin. Set backend variables from backend/.env.example in the server process environment. Restrict WEB_ORIGIN to the frontend origin.
4. From the repository root run python -m venv .venv, activate it, then python -m pip install -r backend/requirements.txt. Start python -m uvicorn backend.app:app --reload.
5. From frontend run npm ci followed by npm run dev. Visit http://localhost:3000. Open http://localhost:8000/docs for API contracts.
6. For the first administrator, a trusted development database operator verifies the person's auth.users UUID and inserts their profile with role admin and approved=true. If already onboarded, the operator must verify that existing profile's owner before promotion. No web registration path grants an admin role.
7. Sign in with separate synthetic teacher and student identities. Approve the teacher, assign an offering, enroll the student and run the attendance scenario in DEMO_GUIDE.md.
## Verification commands
From repository root run python -m unittest -v backend.test_api. From frontend run node --test tests/permissions.test.mjs, npm run build and npm run typecheck. PostgreSQL tests run entirely in memory using PGlite. The host's live Auth, Storage, PostgREST and Realtime integrations require separate verification.
