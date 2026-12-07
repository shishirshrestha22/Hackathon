# Architecture
Mega College operates one campus installation. Next.js App Router renders a shared accessible shell with student, teacher and administrator workspaces. Supabase Auth issues Google sessions. FastAPI receives the access token, verifies it with the configured Auth server and loads the user's current role from PostgreSQL for each protected operation. PostgREST receives the same caller token and enforces RLS even when accessed directly.
## Write path
A mutation affecting several tables runs in one PostgreSQL function. Membership, ownership, approval and term are checked before writing. Insert domain changes, audit rows and recipient notifications together. Realtime sends committed notification changes. Reload unread history on reconnect.
## Academic scope
An offering links a class, subject and academic period. Enrollment permits a student to read published class work. A teaching assignment permits an approved teacher to manage that offering only. Within an offering, results and submissions remain student-private. Dashboard and AI readers share scoped queries.
## Delivery order
1. Identity and onboarding before any protected read.
2. Departments, offerings and enrollments before teaching permissions.
3. Manual attendance with a roster, transaction, revision history and student readback.
4. Exams, grades, assignments, submissions and progress.
5. Notices, schedules, complaints, events, materials, community and shared notifications.
6. Grounded AI, durable conversations, reports and provider recovery.
7. Synthetic end-to-end fixtures, accessibility checks, demonstration and release review.
## Collaboration
Use a feature branch per vertical slice. Include API contract, migration, UI, permission tests and status changes in the same PR. Review database grants and concurrent writes before merging. Keep main runnable. No remote was supplied.
