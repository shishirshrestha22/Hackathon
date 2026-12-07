# Detailed acceptance inventory

Use these original brief items when expanding the module-level feature matrix and writing acceptance tests. They describe required scope. Delivery status belongs to FEATURE_MATRIX.md.
# 5. USER ROLES AND AUTHENTICATION
## A. Student
- Register and log in using Google OAuth.
- Complete student onboarding.
- Access their personalized dashboard.
- View their academic and personal profile.
- Access their own attendance and academic records.
- Use their personalized AI assistant.
- Access learning materials and AI learning tools.
- View notices and notifications.
- View their timetable.
- Submit and track complaints.
- Discover and register for events.
- Participate in student discussions.
- View assignments, marks, examinations, and academic progress.
## B. Teacher
- Register and log in using Google OAuth.
- Complete faculty onboarding.
- Submit faculty identification and department information.
- Access their personalized faculty dashboard.
- View assigned classes and subjects.
- Access students assigned to them.
- Record and manage attendance.
- View attendance history and reports.
- Manage examinations and marks.
- Create assignments and evaluate submissions.
- Access timetable information.
- Publish authorized class announcements.
- Use their personalized AI faculty assistant.
- Generate student and class academic reports.
- Manage assigned complaints where authorized.
- Manage relevant academic materials and events.
- Receive notifications.
## C. Administrator
- Campus overview and analytics.
- Student management.
- Teacher management.
- Teacher approval and verification.
- Department management.
- Course and subject management.
- Class and enrollment management.
- Attendance monitoring.
- Notice management.
- Complaint assignment and resolution.
- Timetable and classroom management.
- Event management.
- Notification management.
- Academic records oversight.
- AI campus intelligence.
- Audit logs.
- System configuration.
### Authentication and authorization rules
- Use Google OAuth through Supabase Auth.
- Verify authentication on the backend.
- Create a role-selection and onboarding process after first login.
- Do not allow users to choose the administrator role.
- Admin accounts must be provisioned or approved through a secure administrative process.
- Do not trust role values supplied by the frontend.
- Store user profiles and role assignments securely.
- Use database-level Row Level Security.
- Verify every protected operation on the backend.
# 6. STUDENT DASHBOARD
### Dashboard overview
- Student profile and identification.
- Department, course, and semester.
- Overall attendance percentage.
- Subject-wise attendance.
- Upcoming classes.
- Today's timetable.
- Upcoming examinations.
- Pending assignments.
- Recent marks and academic performance.
- Important notices.
- Upcoming campus events.
- Recent notifications.
- Academic progress overview.
- AI-generated academic insights.
### Student modules
1. My Profile.
2. Academic Overview.
3. Attendance.
4. Timetable.
5. Assignments.
6. Examination Results.
7. Academic Progress.
8. Notices.
9. Notifications.
10. AI Student Assistant.
11. AI Learning Assistant.
12. Learning Materials.
13. Events and Registration.
14. Complaints.
15. Student Community.
16. Conversation History.
# 7. TEACHER DASHBOARD
### Dashboard overview
- Teacher profile.
- Department and designation.
- Assigned courses and subjects.
- Assigned classes.
- Total assigned students.
- Today's classes.
- Upcoming classes.
- Attendance overview.
- Pending assignments to evaluate.
- Upcoming examinations.
- Recent notices.
- Student performance overview.
- Students requiring attention.
- Notifications.
### Teacher modules
1. Faculty Profile.
2. Assigned Classes.
3. Assigned Subjects.
4. Student Management.
5. Attendance Management.
6. Attendance Reports.
7. Examination Management.
8. Marks and Grades.
9. Assignment Creation.
10. Assignment Evaluation.
11. Student Academic Progress.
12. Timetable.
13. Notices and Announcements.
14. AI Faculty Assistant.
15. AI Teaching Assistant.
16. Academic Materials.
17. Events.
18. Assigned Complaints.
19. Notifications.
20. AI Report Generation.
21. Conversation History.
# 8. ADMIN DASHBOARD
### Dashboard overview
- Total students.
- Total teachers.
- Total departments.
- Active courses.
- Attendance statistics.
- Pending complaints.
- Resolved complaints.
- Recent notices.
- Upcoming events.
- Academic activity.
- Teacher approval requests.
- System activity.
- Relevant campus analytics.
### Admin modules
1. Campus Overview.
2. Student Management.
3. Teacher Management.
4. Teacher Verification.
5. Department Management.
6. Course Management.
7. Subject Management.
8. Enrollment Management.
9. Class Management.
10. Attendance Monitoring.
11. Examination Oversight.
12. Academic Records.
13. Notice Management.
14. Complaint Management.
15. Complaint Assignment.
16. Complaint Resolution.
17. Timetable Management.
18. Classroom Management.
19. Event Management.
20. Notification Management.
21. AI Campus Intelligence.
22. User Permissions.
23. Audit Logs.
24. System Settings.
# 9. CENTRAL AI ACADEMIC INTELLIGENCE SYSTEM
## A. Personalized AI Student Assistant
### Student profile
- Student name.
- Student ID.
- Department.
- Course.
- Semester.
- Enrollment information.
- Relevant academic profile details.
### Attendance intelligence
- Overall attendance.
- Subject-wise attendance.
- Attendance history.
- Present and absent records.
- Attendance trends.
- Configurable attendance eligibility thresholds.
- Subjects where attendance is below the required threshold.
### Academic intelligence
- Examination results.
- Subject-wise marks.
- Grades.
- Assignment records.
- Pending assignments.
- Submitted assignments.
- Assignment evaluation results.
- Academic progress history.
- Learning materials.
- Academic performance trends.
### Schedule intelligence
- Daily timetable.
- Weekly timetable.
- Upcoming classes.
- Classroom information.
- Upcoming examinations.
- Important academic dates.
### Campus information
- Relevant notices.
- Campus events.
- Event registrations.
- Complaint status.
- Relevant notifications.
- Authorized campus information.
### Example student questions
- What is my overall attendance?
- What is my DBMS attendance?
- Which subjects have low attendance?
- How many classes have I missed?
- Am I meeting the attendance requirement?
- How am I performing academically?
- What are my latest examination results?
- Which assignments are pending?
- What classes do I have tomorrow?
- What examinations are approaching?
- Summarize my academic performance this semester.
- Which subjects should I focus on?
- Generate my academic progress report.
- Explain my recent academic performance.
- Show my academic strengths and areas for improvement.
## B. Personalized AI Faculty Assistant
### Student information
- Student profiles.
- Student IDs.
- Departments.
- Courses.
- Semesters.
- Enrollment information.
- Assigned classes and subjects.
### Attendance information
- Individual attendance.
- Subject-wise attendance.
- Class attendance percentages.
- Attendance history.
- Absence records.
- Low-attendance identification.
- Attendance trends.
### Academic performance
- Examination marks.
- Grades.
- Subject-wise performance.
- Assignment submissions.
- Missing assignments.
- Assignment evaluation.
- Academic progress history.
- Improvement or declining trends.
### Teaching information
- Assigned classes.
- Assigned subjects.
- Class timetable.
- Teaching materials.
- Examination schedules.
- Assignments.
- Class announcements.
### Example faculty questions
- Show all students assigned to me.
- Who has attendance below 75%?
- Who was absent in today's class?
- Which students have the lowest attendance?
- Which students performed poorly in the last examination?
- Who has not submitted assignments?
- Which students are improving?
- Which students are showing declining academic performance?
- Compare student performance in my subject.
- Summarize the performance of my entire class.
- Generate an individual report for a student.
- Generate a complete academic progress report for my class.
- Identify students who require additional academic support.
- Show the top-performing students.
- Show students who need immediate attention.
- Compare current and previous examination performance.
### Faculty AI academic reports
1. Class overview.
2. Student enrollment.
3. Attendance statistics.
4. Subject-wise attendance.
5. Low-attendance students.
6. Examination performance.
7. Subject-wise marks and grades.
8. Assignment completion statistics.
9. Missing assignment information.
10. Individual student progress.
11. Top-performing students.
12. Students with declining performance.
13. Students requiring academic support.
14. Actionable teaching recommendations.
## C. AI Campus Intelligence for Administrators
- How many students are registered?
- How many teachers are active?
- Which departments have the most students?
- What is the overall campus attendance?
- Which classes have attendance problems?
- How many complaints are pending?
- Which complaints are overdue?
- How many notices were published this month?
- What events are upcoming?
- Summarize current campus activity.
- Generate an administrative overview report.
## D. AI tool architecture
- `get_complete_student_profile`
- `get_student_attendance`
- `get_student_academic_progress`
- `get_student_exam_results`
- `get_student_assignments`
- `get_student_timetable`
- `get_student_notices`
- `get_student_events`
- `get_student_complaints`
- `get_teacher_assigned_classes`
- `get_teacher_assigned_students`
- `get_class_attendance_report`
- `get_low_attendance_students`
- `get_low_performing_students`
- `get_missing_assignments`
- `get_student_progress`
- `compare_student_progress`
- `generate_individual_progress_report`
- `generate_class_academic_report`
- `get_campus_statistics`
- `get_campus_attendance_overview`
- `get_pending_complaints`
- `get_teacher_approval_requests`
- `get_campus_activity_summary`
## E. AI accuracy and safety
- Retrieve actual database records before answering data-specific questions.
- Clearly state when information is unavailable.
- Distinguish missing data from poor performance.
- Do not assume a missing examination result is a failed examination.
- Do not fabricate assignment submissions or attendance.
- Use configurable attendance thresholds and grading rules.
- Support date ranges and academic periods.
- Show relevant dates and reporting periods.
- Keep factual data separate from AI-generated recommendations.
- Do not allow AI to modify marks, attendance, or academic records without an authorized action and explicit confirmation.
- Log sensitive AI actions where appropriate.
# 10. AI LEARNING ASSISTANT
- Explain difficult academic topics.
- Summarize uploaded notes.
- Generate study notes.
- Generate quizzes.
- Generate practice questions.
- Explain concepts step by step.
- Create revision plans.
- Help students prepare for examinations.
- Answer questions based on authorized learning materials.
- Support document upload and processing.
- Provide subject-aware assistance.
# 11. SMART ATTENDANCE MANAGEMENT
### Teacher capabilities
- Select an assigned class.
- Select a subject.
- Select a date and attendance session.
- View enrolled students.
- Mark present or absent.
- Update attendance with proper authorization.
- Submit attendance.
- View attendance history.
- Generate attendance reports.
### Student capabilities
- View overall attendance.
- View subject-wise attendance.
- View attendance history.
- Identify low-attendance subjects.
- Receive relevant notifications.
### Admin capabilities
- Monitor campus attendance.
- View department and class reports.
- Monitor attendance trends.
- Manage attendance policies.
# 12. SMART NOTICE AND ANNOUNCEMENT SYSTEM
### Admin
- Create notices.
- Edit notices.
- Publish notices.
- Schedule notices where supported.
- Select target audiences.
- Target departments, courses, classes, students, or teachers.
- Pin important notices.
- Archive notices.
### Teacher
- Publish authorized class announcements.
- Share academic updates.
- Notify assigned students.
### Student
- View relevant notices.
- Filter notices.
- Search notices.
- Receive notifications for important announcements.
# 13. SMART TIMETABLE MANAGEMENT
- Create class schedules.
- Assign subjects.
- Assign teachers.
- Assign classrooms.
- Manage time slots.
- Avoid scheduling conflicts.
- Display daily schedules.
- Display weekly schedules.
- Support timetable updates.
- Notify affected users about relevant changes.
# 14. SMART COMPLAINT MANAGEMENT
### Student
- Submit complaints.
- Select complaint category.
- Provide description.
- Attach supporting files where supported.
- Track complaint status.
- View complaint updates.
- Receive resolution notifications.
### Admin
- View complaints.
- Filter complaints.
- Assign complaints to responsible staff.
- Change complaint status.
- Add updates.
- Resolve or reject complaints with appropriate reasons.
- Monitor overdue complaints.
### Teacher or assigned staff
- View complaints assigned to them.
- Update progress.
- Add resolution notes.
- Mark tasks completed where authorized.
- Submitted.
- Under Review.
- Assigned.
- In Progress.
- Resolved.
- Rejected.
# 15. EVENT MANAGEMENT
- Create events.
- Edit events.
- Publish events.
- Display upcoming events.
- Display event details.
- Register students.
- Manage registrations.
- Track participation.
- Send event notifications.
- Manage event status.
# 16. STUDENT COMMUNITY
- Create discussion posts.
- View posts.
- Comment on posts.
- Reply to discussions.
- Like or react where implemented.
- Categorize discussions.
- Search discussions.
- Report inappropriate content.
- Moderate content through authorized administrators.
# 17. CENTRAL NOTIFICATION ENGINE
- New notices.
- Attendance updates.
- Low-attendance warnings.
- Timetable changes.
- Upcoming examinations.
- Assignment deadlines.
- Assignment evaluations.
- New marks and results.
- Complaint updates.
- Event announcements.
- Event registrations.
- Teacher approvals.
- Important administrative announcements.
- In-app notifications.
- Read/unread status.
- Notification history.
- Relevant recipient targeting.
- Real-time updates through Supabase Realtime where appropriate.
- Secure notification delivery.
- Avoid duplicate notifications.
- Support notification preferences where practical.
# 18. ACADEMIC MANAGEMENT SYSTEM
- Departments.
- Courses.
- Subjects.
- Semesters.
- Academic sessions.
- Student enrollments.
- Teacher assignments.
- Classes.
- Examinations.
- Examination results.
- Assignments.
- Assignment submissions.
- Grades.
- Attendance.
- Academic progress.
# 19. AI CONVERSATION MEMORY AND CONTINUITY
- Save conversations in Supabase.
- Generate unique conversation IDs.
- Store messages with timestamps.
- Associate conversations with their authenticated owners.
- Allow users to create new conversations.
- Allow users to reopen previous conversations.
- Preserve conversation history after logout and login.
- Support conversation titles.
- Support appropriate context summarization.
- Retrieve relevant previous context securely.
- Prevent users from accessing other users' conversations.
### Provider limit handling
- Preserve all existing conversation messages.
- Do not lose the user's question.
- Display a clear error.
- Keep the conversation available.
- Allow continuation when service becomes available.
- Support switching to another configured provider where available.
- Never claim that provider limits can be bypassed without another available provider.
