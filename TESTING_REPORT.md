# Testing report · 7 December 2026
| Check | Outcome | Boundary |
|---|---|---|
|Next.js optimized production build and TypeScript compilation|Passed|App Router generated the root page and default error page.|
|Unconfigured frontend entry page|1 test passed|Generated HTML contains the disabled sign-in button, configuration message and document language.|
|FastAPI unittest suite|5 tests passed|In-process ASGI requests. The identity verification upstream is mocked for the verified-subject check.|
|PostgreSQL migration and role suite|7 named scenarios passed, plus enclosing suite (8 reported by Node)|PGlite executes all three SQL migrations. Synthetic users and auth.uid stand in for Supabase Auth.|
## Database cases exercised
Self elevation via registration, repeated registration and direct writes is denied. Pending faculty cannot be assigned. Approval retry produces one notification. An unrelated teacher and a student cannot write attendance. A partly invalid roster write rolls back. Repeated marks deduplicate and corrections update history and inbox. Another student cannot read private rows or messages. A second assistant query after a correction reads the changed data and preserves both exchanges.
## Outstanding verification
Hosted Google OAuth redirect and session refresh, live FastAPI → Supabase Auth/PostgREST calls, migration deployment, actual multi-browser student/teacher/admin flow, mobile accessibility and Realtime delivery await testing. The protected workflows have local component coverage only. The limited attendance assistant uses a database calculation. No cloud LLM invocation has been tested.
