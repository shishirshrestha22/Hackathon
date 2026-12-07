# API contracts
Run FastAPI and open /docs or /openapi.json for typed input schemas. Except for GET /api/health, each route requires Authorization: Bearer <Supabase access token>. Invalid sessions return 401. Role denials return 403. Validation failures return 422. A failed upstream call never returns a success payload.
| Method and route under /api | Input | Success |
|---|---|---|
|GET /health|None|Service name and status (process liveness)|
|GET /auth/me|Token|{profile: object or null}|
|POST /auth/onboard|name, campus_id, department, role student or teacher|201 with profile|
|GET /admin/teacher-requests|Admin|Pending profiles|
|POST /admin/teachers/{uuid}/approve|Admin|{ok: true} after RPC|
|GET /admin/directory|Admin|Approved profiles|
|GET /classes|Approved member|Authorized offering rows|
|POST /classes|Admin; class_name, subject, term, teacher UUID|201 with offering UUID|
|POST /classes/{uuid}/enroll|Admin; student UUID|JSON null|
|GET /classes/{uuid}/roster|Assigned teacher or admin|id, name and campus_id per enrolled student|
|POST /classes/{uuid}/attendance|Assigned teacher; day ISO date, slot 1–20, marks map of student UUID to boolean|JSON null after atomic commit|
|GET /classes/{uuid}/attendance|Optional day and slot filters|Rows with offering, student, day, slot, present, updated_at|
|GET /notifications|Member|Latest 100 recipient notifications|
|POST /notifications/{uuid}/read|Recipient|{ok: true}; repeat safe|
|GET /ai/conversations|Approved member|Owned threads, newest first|
|GET /ai/conversations/{uuid}/messages|Conversation owner|Ordered messages with role, content and timestamp|
|POST /ai/attendance|Authorized offering UUID and optional owned conversation UUID|Thread UUID after storing the question and calculated attendance summary|
The database enforces row visibility for every class and attendance read. Scope-limited lists may be empty. List pagination remains a requirement before large-cohort rollout.
