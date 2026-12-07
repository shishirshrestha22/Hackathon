# Development status · 7 December 2026
The initially empty workspace now holds a Next.js/TypeScript frontend, FastAPI backend, three PostgreSQL migrations, synthetic tests and project documentation. The official theme text was supplied during development. The separate reference image is outstanding.
## Implemented locally
Supabase Google sign-in integration, backend Auth lookup, student/teacher onboarding, faculty verification queue, role-specific workspaces, offering creation, student enrollment, assigned rosters, manual attendance, private inbox, audit writes and owner-scoped conversations with a database-grounded attendance summary.
## Current limits
The academic catalog starts with class, subject and term labels on an offering and a single assigned teacher. Normalized catalogs, institutional ID verification, historical enrollment periods and large-list pagination remain open. Attendance correction history is in audit_logs. The limited assistant supports the attendance summary action only. Full natural-language and provider capabilities are outstanding. The notification inbox updates on reload and local mutation.
## Release and dependencies
The shared repository is shishirshrestha22/Hackathon on GitHub. Submit the foundation milestone for review on feature/campus-foundation. Live verification requires a development Supabase project, applied migrations, Google provider configuration and synthetic accounts.
## Files and contracts
See backend/ for the identity, academic and assistant routers and HTTP tests; frontend/app/ for the UI; frontend/tests/ for the database suite; supabase/migrations/ for transactional writes and policies. Read API_DOCUMENTATION.md for current routes. FEATURE_MATRIX.md records broader module status.
## Immediate next acceptance
Configure a development tenant and run the connected attendance scenario end to end through real Google sessions. Confirm that the student's summary changes after a teacher correction, the unrelated student remains isolated, and a reopened conversation retains the earlier answer.
