# Development tracker
Status values are Not Started, In Progress, Implemented, Tested and Verified. Local tests and hosted acceptance are recorded separately.
| Phase | Status | Exit condition |
|---|---|---|
|1. Repository and problem analysis|In Progress|Theme text mapped, matrix and plans written; compare the separate reference image when supplied.|
|2. Foundation|Tested|Frontend builds and API health passes.|
|3. Database and security|In Progress|Identity, academic and conversation migrations pass local PostgreSQL scenarios. Extend tests as further tables land.|
|4. Authentication and onboarding|In Progress|Complete live Google student, teacher, pending and admin acceptance in the development tenant.|
|5. Core dashboards|In Progress|Role shells and attendance flow exist; finish cross-module overviews with empty states.|
|6. Academics|In Progress|Complete normalized catalog, enrollment periods, assignments, submissions, examinations, results and progress.|
|7. Operations|In Progress|Verify manual attendance and inbox live. Add notices, timetable, complaints, events, community and recipient preferences.|
|8. AI intelligence|In Progress|Attendance summaries and persistent threads exist. Extend scoped tools, add provider handling, materials, faculty reports and exports.|
|9. Integration|In Progress|Run two-account corrections and recipient delivery in real browsers; exercise all six demo journeys.|
|10. QA and refinement|In Progress|Run full permission matrix, browser accessibility, mobile and failure recovery checks.|
|11. Hackathon preparation|Not Started|Rehearse all journeys and finalize presentation with measured results.|
## Next work items
1. Run live OAuth, onboarding and attendance acceptance against a development project.
2. Add normalized catalog IDs and period-bound teaching assignments with a backfill that preserves existing offering keys.
3. Implement exam creation, result validation and publication with recipient-isolated reads and notifications.
4. Add assignment lifecycle and use published results and submissions in the same report tools.
5. Deliver remaining campus workflows in small reviewed slices using the feature matrix.
