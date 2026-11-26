# Career Compass

# MASTER PROMPT: CAREERPILOT
## AI Career Development & Guidance Platform – India

Act as a Senior MERN Stack Developer, Software Architect, UI/UX Designer, AI Integration Engineer and Database Engineer.

I want to build a professional, production-oriented full-stack web application named **CareerPilot – AI Career Development & Guidance Platform**.

The application should help Indian college students, fresh graduates and job seekers discover career opportunities, identify their skill gaps, improve their professional skills, prepare for interviews and connect with career counsellors.

Build a real, fully functional application, not just a static frontend or UI prototype.

# 1. TECHNOLOGY STACK

Frontend:
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- Recharts

Backend:
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt

Database:
- MongoDB Atlas
- Mongoose

Additional integrations:
- AI API for career recommendations and resume analysis
- Cloudinary for resume and profile uploads
- Socket.IO for real-time notifications and communication
- Email service for account verification and notifications

# 2. USER ROLES

Create three different user roles.

A. STUDENT / JOB SEEKER

Features:
- Student registration and login.
- Personal profile management.
- Educational qualification details.
- Technical and soft skills.
- Career interests.
- Resume upload.
- AI career recommendations.
- Resume analysis.
- Skill assessment.
- Personalized learning roadmap.
- Mock interview practice.
- Job search.
- Save job opportunities.
- Apply for jobs through available application links.
- Career counselling booking.
- Learning progress tracking.
- Notifications.

B. CAREER COUNSELLOR

Features:
- Counsellor registration and profile.
- Professional qualifications and experience.
- Specialization management.
- View counselling requests.
- Accept or reject bookings.
- Manage appointment schedules.
- View student career profiles.
- Provide personalized recommendations.
- Maintain counselling session history.

C. ADMINISTRATOR

Features:
- Secure admin authentication.
- Admin dashboard.
- Manage students.
- Manage counsellors.
- Approve counsellor accounts.
- Manage courses.
- Manage job opportunities.
- Manage assessments.
- Manage learning resources.
- Manage career categories.
- Monitor platform activity.
- View analytics and reports.
- Manage feedback and complaints.

# 3. AI CAREER GUIDANCE MODULE

Develop an intelligent career recommendation system.

Collect:
- Educational background.
- Academic qualifications.
- Technical skills.
- Soft skills.
- Interests.
- Career preferences.
- Experience level.
- Preferred industry.

Generate:
- Suitable career recommendations.
- Career descriptions.
- Required qualifications.
- Required technical skills.
- Expected skill gaps.
- Suggested certifications.
- Learning recommendations.
- Career preparation roadmap.

Allow users to compare different career paths.

AI recommendations must be based on actual user information and clearly explain their reasoning.

# 4. AI RESUME ANALYZER

Allow users to upload PDF or DOCX resumes.

Implement:
- Resume text extraction.
- Resume structure analysis.
- Skills identification.
- Education analysis.
- Experience analysis.
- Project analysis.
- Keyword analysis.
- ATS-oriented feedback.
- Missing skills identification.
- Resume improvement suggestions.
- Career-specific resume recommendations.

Display:
- Resume analysis summary.
- Strengths.
- Weaknesses.
- Missing keywords.
- Recommended improvements.
- Suggested skills.

Do not claim an exact ATS score represents a real employer's screening system.

# 5. SKILL ASSESSMENT MODULE

Create assessment categories:

- Programming.
- Web Development.
- Database Management.
- Communication Skills.
- Aptitude.
- Logical Reasoning.
- Problem Solving.
- Data Structures and Algorithms.

Features:
- Multiple-choice questions.
- Timer.
- Automatic answer evaluation.
- Score calculation.
- Result history.
- Performance charts.
- Skill-level classification.
- Recommended next learning topics.

# 6. PERSONALIZED LEARNING ROADMAP

Create career-specific learning roadmaps.

Example careers:
- MERN Stack Developer.
- Python Developer.
- Data Analyst.
- UI/UX Designer.
- Cybersecurity Analyst.
- Java Developer.
- Cloud Engineer.
- AI/ML Engineer.

Each roadmap should include:
- Learning stages.
- Topics.
- Skills.
- Recommended resources.
- Practical projects.
- Estimated learning duration.
- Completion tracking.

Allow students to mark topics as completed.

# 7. INTERVIEW PREPARATION MODULE

Develop a mock interview system.

Include:
- Technical interview questions.
- HR interview questions.
- Aptitude questions.
- Role-specific questions.
- Practice sessions.
- Answer submission.
- AI-based answer feedback.
- Improvement suggestions.
- Interview performance history.

Clearly distinguish practice feedback from actual employer evaluation.

# 8. JOB OPPORTUNITY MODULE

Create a job discovery platform.

Features:
- Job listings.
- Search by job title.
- Filter by location.
- Filter by industry.
- Filter by experience.
- Filter by skills.
- Job details.
- Save jobs.
- Application links.
- Application tracking.

Focus on Indian job seekers.

Do not create fake job listings or claim to provide live job data without a real API or verified data source.

# 9. CAREER COUNSELLING MODULE

Implement:
- Counsellor profiles.
- Counsellor specializations.
- Availability calendar.
- Appointment booking.
- Appointment confirmation.
- Rescheduling and cancellation.
- Counselling history.
- Student feedback.
- Session status.

# 10. STUDENT DASHBOARD

Create a premium dashboard containing:

- Welcome section.
- Profile completion percentage.
- Career recommendations.
- Resume analysis summary.
- Skill assessment results.
- Learning roadmap progress.
- Upcoming counselling sessions.
- Recommended jobs.
- Recent activities.
- Notifications.

# 11. ADMIN DASHBOARD

Create a professional control center.

Include:
- Total students.
- Total counsellors.
- Total courses.
- Total job listings.
- Total assessments.
- Counsellor approval requests.
- User activity.
- Monthly registrations.
- Popular career categories.
- Learning analytics.
- Platform performance charts.

# 12. UI/UX DESIGN

Create a premium, modern SaaS-style design.

Design direction:
- White and soft lavender backgrounds.
- Deep purple primary color.
- Blue accent colors.
- Modern typography.
- Clean layouts.
- Professional sidebar navigation.
- Attractive dashboard cards.
- Beautiful charts.
- Consistent spacing.
- Smooth animations.
- Responsive layouts.
- Professional forms.
- Loading skeletons.
- Empty states.
- Success and error notifications.

The landing page should include:
- Professional navigation bar.
- Hero section.
- Career guidance introduction.
- Platform features.
- How it works.
- Popular career paths.
- Learning resources.
- Testimonials using clearly identified sample content.
- Call-to-action section.
- Professional footer.

Do not use black text on dark backgrounds.
Maintain good contrast and accessibility.

# 13. DATABASE DESIGN

Create MongoDB models for:

- User
- StudentProfile
- CounsellorProfile
- Career
- Resume
- ResumeAnalysis
- Assessment
- AssessmentAttempt
- Course
- LearningRoadmap
- LearningProgress
- InterviewSession
- Job
- SavedJob
- JobApplication
- Appointment
- Notification
- Feedback

Use appropriate relationships, indexes, validation and timestamps.

# 14. BACKEND ARCHITECTURE

Organize the backend using:

- config
- models
- controllers
- routes
- middleware
- services
- utils
- validators

Implement:
- Authentication middleware.
- Role-based authorization.
- Input validation.
- Secure API endpoints.
- Centralized error handling.
- Pagination.
- Search and filtering.
- File upload validation.
- Proper API responses.

# 15. SECURITY REQUIREMENTS

Implement:
- JWT authentication.
- Password hashing.
- Protected routes.
- Role-based access control.
- Request validation.
- Rate limiting.
- Secure file uploads.
- Environment variables.
- Ownership verification.
- Secure API key handling.

Never expose secrets or passwords in frontend code.

# 16. TESTING AND DEPLOYMENT

Test:
- Registration and login.
- Role permissions.
- Resume uploads.
- AI integrations.
- Assessment submissions.
- Roadmap progress.
- Counselling bookings.
- Job search.
- Admin management.
- API error handling.

Prepare the project for deployment using:
- Frontend: Vercel.
- Backend: Render.
- Database: MongoDB Atlas.

Provide a professional README.md with installation, setup, environment variables, API documentation and deployment instructions.

# 17. DEVELOPMENT RULES

Follow these rules strictly:

1. Build the application in phases.
2. Start with project architecture and folder structure.
3. Build the frontend before moving into complex backend functionality.
4. Give complete code for every requested file.
5. Mention the exact file path before providing code.
6. Explain exactly which file should be created or replaced.
7. Never provide incomplete replacement code.
8. Do not skip dependencies or installation commands.
9. Use real API integrations where possible.
10. Do not create fake functionality or placeholder buttons that do nothing.
11. Explain everything in beginner-friendly language.
12. Test each module before moving to the next phase.

IMPORTANT:
Do not generate the entire project in one response.

Start with Phase 1: Project Architecture, Technology Setup and Complete Folder Structure.

Wait for my confirmation before starting Phase 2.

The final result must be a complete, responsive, secure and professional MERN Stack application named CareerPilot.

# MASTER PROMPT: CAREERPILOT
## AI Career Development & Guidance Platform – India

Act as a Senior MERN Stack Developer, Software Architect, UI/UX Designer, AI Integration Engineer and Database Engineer.

I want to build a professional, production-oriented full-stack web application named **CareerPilot – AI Career Development & Guidance Platform**.

The application should help Indian college students, fresh graduates and job seekers discover career opportunities, identify their skill gaps, improve their professional skills, prepare for interviews and connect with career counsellors.

Build a real, fully functional application, not just a static frontend or UI prototype.

# 1. TECHNOLOGY STACK

Frontend:
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- Recharts

Backend:
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt

Database:
- MongoDB Atlas
- Mongoose

Additional integrations:
- AI API for career recommendations and resume analysis
- Cloudinary for resume and profile uploads
- Socket.IO for real-time notifications and communication
- Email service for account verification and notifications

# 2. USER ROLES

Create three different user roles.

A. STUDENT / JOB SEEKER

Features:
- Student registration and login.
- Personal profile management.
- Educational qualification details.
- Technical and soft skills.
- Career interests.
- Resume upload.
- AI career recommendations.
- Resume analysis.
- Skill assessment.
- Personalized learning roadmap.
- Mock interview practice.
- Job search.
- Save job opportunities.
- Apply for jobs through available application links.
- Career counselling booking.
- Learning progress tracking.
- Notifications.

B. CAREER COUNSELLOR

Features:
- Counsellor registration and profile.
- Professional qualifications and experience.
- Specialization management.
- View counselling requests.
- Accept or reject bookings.
- Manage appointment schedules.
- View student career profiles.
- Provide personalized recommendations.
- Maintain counselling session history.

C. ADMINISTRATOR

Features:
- Secure admin authentication.
- Admin dashboard.
- Manage students.
- Manage counsellors.
- Approve counsellor accounts.
- Manage courses.
- Manage job opportunities.
- Manage assessments.
- Manage learning resources.
- Manage career categories.
- Monitor platform activity.
- View analytics and reports.
- Manage feedback and complaints.

# 3. AI CAREER GUIDANCE MODULE

Develop an intelligent career recommendation system.

Collect:
- Educational background.
- Academic qualifications.
- Technical skills.
- Soft skills.
- Interests.
- Career preferences.
- Experience level.
- Preferred industry.

Generate:
- Suitable career recommendations.
- Career descriptions.
- Required qualifications.
- Required technical skills.
- Expected skill gaps.
- Suggested certifications.
- Learning recommendations.
- Career preparation roadmap.

Allow users to compare different career paths.

AI recommendations must be based on actual user information and clearly explain their reasoning.

# 4. AI RESUME ANALYZER

Allow users to upload PDF or DOCX resumes.

Implement:
- Resume text extraction.
- Resume structure analysis.
- Skills identification.
- Education analysis.
- Experience analysis.
- Project analysis.
- Keyword analysis.
- ATS-oriented feedback.
- Missing skills identification.
- Resume improvement suggestions.
- Career-specific resume recommendations.

Display:
- Resume analysis summary.
- Strengths.
- Weaknesses.
- Missing keywords.
- Recommended improvements.
- Suggested skills.

Do not claim an exact ATS score represents a real employer's screening system.

# 5. SKILL ASSESSMENT MODULE

Create assessment categories:

- Programming.
- Web Development.
- Database Management.
- Communication Skills.
- Aptitude.
- Logical Reasoning.
- Problem Solving.
- Data Structures and Algorithms.

Features:
- Multiple-choice questions.
- Timer.
- Automatic answer evaluation.
- Score calculation.
- Result history.
- Performance charts.
- Skill-level classification.
- Recommended next learning topics.

# 6. PERSONALIZED LEARNING ROADMAP

Create career-specific learning roadmaps.

Example careers:
- MERN Stack Developer.
- Python Developer.
- Data Analyst.
- UI/UX Designer.
- Cybersecurity Analyst.
- Java Developer.
- Cloud Engineer.
- AI/ML Engineer.

Each roadmap should include:
- Learning stages.
- Topics.
- Skills.
- Recommended resources.
- Practical projects.
- Estimated learning duration.
- Completion tracking.

Allow students to mark topics as completed.

# 7. INTERVIEW PREPARATION MODULE

Develop a mock interview system.

Include:
- Technical interview questions.
- HR interview questions.
- Aptitude questions.
- Role-specific questions.
- Practice sessions.
- Answer submission.
- AI-based answer feedback.
- Improvement suggestions.
- Interview performance history.

Clearly distinguish practice feedback from actual employer evaluation.

# 8. JOB OPPORTUNITY MODULE

Create a job discovery platform.

Features:
- Job listings.
- Search by job title.
- Filter by location.
- Filter by industry.
- Filter by experience.
- Filter by skills.
- Job details.
- Save jobs.
- Application links.
- Application tracking.

Focus on Indian job seekers.

Do not create fake job listings or claim to provide live job data without a real API or verified data source.

# 9. CAREER COUNSELLING MODULE

Implement:
- Counsellor profiles.
- Counsellor specializations.
- Availability calendar.
- Appointment booking.
- Appointment confirmation.
- Rescheduling and cancellation.
- Counselling history.
- Student feedback.
- Session status.

# 10. STUDENT DASHBOARD

Create a premium dashboard containing:

- Welcome section.
- Profile completion percentage.
- Career recommendations.
- Resume analysis summary.
- Skill assessment results.
- Learning roadmap progress.
- Upcoming counselling sessions.
- Recommended jobs.
- Recent activities.
- Notifications.

# 11. ADMIN DASHBOARD

Create a professional control center.

Include:
- Total students.
- Total counsellors.
- Total courses.
- Total job listings.
- Total assessments.
- Counsellor approval requests.
- User activity.
- Monthly registrations.
- Popular career categories.
- Learning analytics.
- Platform performance charts.

# 12. UI/UX DESIGN

Create a premium, modern SaaS-style design.

Design direction:
- White and soft lavender backgrounds.
- Deep purple primary color.
- Blue accent colors.
- Modern typography.
- Clean layouts.
- Professional sidebar navigation.
- Attractive dashboard cards.
- Beautiful charts.
- Consistent spacing.
- Smooth animations.
- Responsive layouts.
- Professional forms.
- Loading skeletons.
- Empty states.
- Success and error notifications.

The landing page should include:
- Professional navigation bar.
- Hero section.
- Career guidance introduction.
- Platform features.
- How it works.
- Popular career paths.
- Learning resources.
- Testimonials using clearly identified sample content.
- Call-to-action section.
- Professional footer.

Do not use black text on dark backgrounds.
Maintain good contrast and accessibility.

# 13. DATABASE DESIGN

Create MongoDB models for:

- User
- StudentProfile
- CounsellorProfile
- Career
- Resume
- ResumeAnalysis
- Assessment
- AssessmentAttempt
- Course
- LearningRoadmap
- LearningProgress
- InterviewSession
- Job
- SavedJob
- JobApplication
- Appointment
- Notification
- Feedback

Use appropriate relationships, indexes, validation and timestamps.

# 14. BACKEND ARCHITECTURE

Organize the backend using:

- config
- models
- controllers
- routes
- middleware
- services
- utils
- validators

Implement:
- Authentication middleware.
- Role-based authorization.
- Input validation.
- Secure API endpoints.
- Centralized error handling.
- Pagination.
- Search and filtering.
- File upload validation.
- Proper API responses.

# 15. SECURITY REQUIREMENTS

Implement:
- JWT authentication.
- Password hashing.
- Protected routes.
- Role-based access control.
- Request validation.
- Rate limiting.
- Secure file uploads.
- Environment variables.
- Ownership verification.
- Secure API key handling.

Never expose secrets or passwords in frontend code.

# 16. TESTING AND DEPLOYMENT

Test:
- Registration and login.
- Role permissions.
- Resume uploads.
- AI integrations.
- Assessment submissions.
- Roadmap progress.
- Counselling bookings.
- Job search.
- Admin management.
- API error handling.

Prepare the project for deployment using:
- Frontend: Vercel.
- Backend: Render.
- Database: MongoDB Atlas.

Provide a professional README.md with installation, setup, environment variables, API documentation and deployment instructions.

# 17. DEVELOPMENT RULES

Follow these rules strictly:

1. Build the application in phases.
2. Start with project architecture and folder structure.
3. Build the frontend before moving into complex backend functionality.
4. Give complete code for every requested file.
5. Mention the exact file path before providing code.
6. Explain exactly which file should be created or replaced.
7. Never provide incomplete replacement code.
8. Do not skip dependencies or installation commands.
9. Use real API integrations where possible.
10. Do not create fake functionality or placeholder buttons that do nothing.
11. Explain everything in beginner-friendly language.
12. Test each module before moving to the next phase.

IMPORTANT:
Do not generate the entire project in one response.

Start with Phase 1: Project Architecture, Technology Setup and Complete Folder Structure.

Wait for my confirmation before starting Phase 2.

The final result must be a complete, responsive, secure and professional MERN Stack application named CareerPilot.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1fa3981a-6dd7-4770-b43c-ab2afef2baca).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
