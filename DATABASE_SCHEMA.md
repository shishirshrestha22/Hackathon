# Database plan
Use UUID keys, timestamptz instants and explicit academic periods. Migration files define the current schema. The following relationships describe the target.
| Domain | Relationships and integrity |
|---|---|
|Identity|profiles.id references auth.users. One authoritative role per profile. Student is active on onboarding. Teacher remains pending until an admin approves. Trusted provisioning creates the first admin.|
|Catalog|departments → courses → classes. subjects belong to courses. semesters and academic_sessions define periods. offerings join class, subject and period. Enrollment and teacher assignment have unique person/offering pairs.|
|Attendance|attendance_sessions unique by offering, date and slot. attendance_records unique by session and student. Require an enrolled student and a valid status. Exclude unrecorded classes from percentages.|
|Academics|examinations and assignments reference offerings. exam_results and assignment_submissions unique per assessment/student. Validate points against maxima. Derive progress by subject and term from published results.|
|Timetable|classrooms and timetable_entries. Disallow overlapping teacher, classroom or class bookings in an effective period.|
|Communication|notices have publication state and audience rows. notifications index recipient and unread state. Unique source-event/recipient keys prevent duplicate delivery. notification_preferences apply by category.|
|Complaints|complaints track submitter, assignee, due date and state. Append complaint_updates with actor and reason in the same transaction as each transition.|
|Events and discussions|events have registration windows and unique event_registrations. community_posts have authored replies and moderation reports. Preserve moderation audit history.|
|Learning|academic_materials hold private object paths and offering membership. Authorize download before signing a short-lived URL.|
|AI and oversight|ai_conversations belong to a user. ai_messages retain request ID, timestamp and provider status. ai_conversation_summaries preserve covered message ranges. audit_logs capture actor, target and action.|
Index foreign keys and access-policy predicates. Test RLS using real authenticated roles, including direct PostgREST access. Avoid a service-role connection on interactive request paths.
