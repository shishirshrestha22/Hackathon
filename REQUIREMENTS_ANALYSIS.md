# MegaConnect Ai requirements analysis
The master brief describes fragmented teaching, student services and campus communication. The organizer's Smart Mega, Connected Mega theme asks students to solve everyday campus challenges using practical, connected technology. [Official theme mapping](OFFICIAL_THEME.md) traces each outcome to a workflow and demonstration. A separate reference image remains unavailable.
| Audience | Problem | Required outcome |
|---|---|---|
|Student|Attendance, marks, deadlines and campus updates sit in separate places.|One authenticated view of personal records, a learning workspace, event registration, discussions, and traceable service requests.|
|Teacher|Manual rosters, results and reports duplicate effort.|Assigned-class workspace for attendance, assessment, interventions, materials and grounded class reporting.|
|Administration|Approval, targeting and case follow-up lack a common record.|Verified roles, catalog and timetable controls, campus metrics, notification delivery and audit history.|
The ten mandatory modules are the student assistant, attendance, notices, timetable, learning assistant, complaints, events, faculty dashboard, admin dashboard and student community. The brief adds assessment, submissions, progress, secure materials, persistent conversations, exports, realtime delivery and audit. See FEATURE_MATRIX.md for coverage, responsibilities, tests and status.
## Quality and dependency requirements
Use Next.js/React/TypeScript, Tailwind, Lucide, FastAPI/Pydantic and Supabase Auth/PostgreSQL/Storage/Realtime. Design accessible responsive forms with explicit loading, empty, failure and retry states. Store private records by owner and offering. Use synthetic demonstration accounts. Maintain atomic multi-record writes, configurable thresholds and reproducible migrations.
Identity precedes enrollment, attendance precedes attendance analytics, and published scores precede performance analysis. Shared notifications depend on auditable domain events. A provider outage must preserve conversation history. Missing academic data must remain distinguishable from poor results.
## Judging opportunities
Demonstrate one attendance correction moving through teacher entry, student history and a freshly grounded answer. Pair a targeted announcement with notification delivery. Trace a complaint from submission through assignment to resolution. Show a denied cross-class read alongside an authorized class report.
## Evidence gaps
The source repository, GitHub remote, provider configuration, Google OAuth configuration, institutional grading policy and real enrollment source were absent at intake. Use configurable rules and synthetic fixtures for development.
