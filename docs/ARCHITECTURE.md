# CareerPilot — Architecture (Phase 1)

CareerPilot is an AI career development and guidance platform for Indian students,
fresh graduates and job seekers. Three roles: **Student**, **Counsellor**, **Admin**.

## 1. Technology mapping

The original brief asked for a MERN stack. This project runs on Lovable's fixed stack,
which covers the same responsibilities:

| Brief asked for            | CareerPilot uses                                   | Why it is equivalent                                   |
|----------------------------|----------------------------------------------------|--------------------------------------------------------|
| React + Vite               | React 19 + Vite (TanStack Start)                   | Same React, same Vite build                            |
| Tailwind CSS               | Tailwind CSS v4 (tokens in `src/styles.css`)       | Same utility classes, theme lives in CSS               |
| React Router DOM           | TanStack Router (file-based routes)                | Type-safe routes, nested layouts, route guards         |
| Axios                      | TanStack Query + typed server functions            | Caching, loading/error states, no hand-written URLs    |
| Lucide React, Recharts     | Lucide React, Recharts                             | Identical                                              |
| Node.js + Express REST API | TanStack Start server functions (`createServerFn`) | Server-side handlers with validation and auth          |
| JWT + bcrypt               | Lovable Cloud Auth (JWT sessions, hashed passwords)| Industry-standard auth, no password handling in our code |
| MongoDB Atlas + Mongoose   | Lovable Cloud PostgreSQL + Row Level Security      | Relational data, foreign keys, per-row ownership rules |
| Cloudinary                 | Lovable Cloud Storage (private buckets)            | Resume & avatar uploads with access policies           |
| AI API                     | Lovable AI Gateway (Gemini / GPT models)           | No separate API key to manage                          |
| Socket.IO                  | Lovable Cloud Realtime                             | Live notifications pushed to the browser               |
| Email service              | Lovable Cloud Auth emails + app emails             | Verification, password reset, notifications            |
| Vercel + Render + Atlas    | Lovable publish (frontend + server on the edge)    | One-click deploy; custom domain supported              |

## 2. Folder structure

```text
src/
├── routes/                       # Every file = a page (file-based routing)
│   ├── __root.tsx                # HTML shell, fonts, global providers
│   ├── index.tsx                 # Landing page            (Phase 1 ✓)
│   ├── careers.$slug.tsx         # Roadmap: video classes, topics, projects (✓, progress on device)
│   ├── auth.tsx                  # Sign in / sign up       (Phase 2)
│   ├── reset-password.tsx        # Password reset          (Phase 2)
│   ├── _authenticated.tsx        # Guard: must be signed in
│   ├── _authenticated/
│   │   ├── student/              # Student area (sidebar layout)
│   │   │   ├── dashboard.tsx
│   │   │   ├── profile.tsx
│   │   │   ├── careers.tsx       # AI recommendations + compare
│   │   │   ├── resume.tsx        # Upload + AI analysis
│   │   │   ├── assessments/      # List, take (timer), results
│   │   │   ├── roadmaps/         # Roadmap list + detail with checkboxes
│   │   │   ├── interviews/       # Mock interview sessions + history
│   │   │   ├── jobs/             # Search, filters, saved, applications
│   │   │   └── counselling/      # Book, reschedule, history, feedback
│   │   ├── counsellor/           # Requests, schedule, students, history
│   │   └── admin/                # Dashboard, users, approvals, content, reports
├── components/
│   ├── ui/                       # shadcn primitives (button, card, dialog…)
│   ├── landing/                  # Landing page sections
│   ├── layout/                   # Sidebar, topbar, page headers
│   ├── charts/                   # Recharts wrappers
│   └── <feature>/                # Feature components (resume, assessment…)
├── server/                       # *.functions.ts — server functions per module
│   ├── careers.functions.ts
│   ├── resume.functions.ts
│   ├── assessments.functions.ts
│   └── …
├── lib/
│   ├── validators/               # zod schemas shared by forms and server
│   ├── ai/                       # Prompt builders + AI gateway helpers
│   └── utils.ts
├── hooks/                        # useAuth, useNotifications…
├── integrations/supabase/        # Generated Cloud client (auto-created)
└── test/                         # Vitest tests for business rules
supabase/migrations/              # Database schema (managed by Lovable)
docs/ARCHITECTURE.md              # This file
```

The brief's backend folders map as: **models → migrations**, **controllers + routes →
server functions**, **middleware → auth middleware + RLS**, **validators → `lib/validators`**,
**services → `lib/ai` and server helpers**.

## 3. Data model (PostgreSQL tables)

| Brief model        | Table                  | Key columns / relations                                         |
|--------------------|------------------------|-----------------------------------------------------------------|
| User               | `auth.users` + `profiles` | name, phone, avatar_url                                      |
| (roles)            | `user_roles`           | user_id, role (`student` / `counsellor` / `admin`) — separate table for security |
| StudentProfile     | `student_profiles`     | education, qualifications, technical/soft skills, interests, experience level, preferred industry |
| CounsellorProfile  | `counsellor_profiles`  | qualifications, experience, specializations, approval_status    |
| Career             | `careers`, `career_categories` | title, description, required skills/qualifications      |
| Resume             | `resumes`              | user_id, file_path, extracted_text                              |
| ResumeAnalysis     | `resume_analyses`      | resume_id, strengths, weaknesses, missing keywords, suggestions |
| Assessment         | `assessments`, `assessment_questions` | category, duration, MCQ options, correct answer  |
| AssessmentAttempt  | `assessment_attempts`  | user_id, score, level, answers, completed_at                    |
| Course             | `courses`              | title, provider, url, career_id                                 |
| LearningRoadmap    | `roadmaps`, `roadmap_stages`, `roadmap_topics` | stages → topics, resources, projects, duration |
| LearningProgress   | `learning_progress`    | user_id, topic_id, completed_at                                 |
| InterviewSession   | `interview_sessions`, `interview_answers` | type, role, answers, AI feedback           |
| Job                | `jobs`                 | title, company, location, industry, experience, skills, apply_url, source, verified |
| SavedJob           | `saved_jobs`           | user_id, job_id (unique pair)                                   |
| JobApplication     | `job_applications`     | user_id, job_id, status, applied_at                             |
| Appointment        | `appointments`, `counsellor_availability` | student, counsellor, slot, status            |
| Notification       | `notifications`        | user_id, type, message, read_at (pushed via Realtime)           |
| Feedback           | `feedback`             | user_id, type (feedback/complaint/session), rating, status      |

Every table has `created_at` / `updated_at`, indexes on foreign keys and search columns,
and Row Level Security so users only reach their own rows; admins are checked through a
`has_role()` database function.

## 4. Security

- Auth sessions are JWTs issued by Lovable Cloud; passwords are hashed by the auth service.
- Roles live in `user_roles`, never on the profile, and are checked server-side.
- Row Level Security enforces ownership on every table.
- Server functions validate all input with zod and require a signed-in user where needed.
- Uploads go to private storage buckets, limited to PDF/DOCX/images and a size cap.
- AI and other API keys stay on the server as managed secrets — never in browser code.
- Counsellors must be approved by an admin before students can book them.

## 5. Honesty rules built into the product

- No invented job listings — only verified, sourced jobs with real application links.
- Resume scores are labelled as practice guidance, not a real employer ATS result.
- Mock interview feedback is labelled as practice, not employer evaluation.
- Sample testimonials are clearly marked as sample content.
- AI career suggestions always show the reasoning based on the user's own profile.

## 6. Build phases

1. **Architecture, design system, landing page** ✓
2. Lovable Cloud, authentication, roles, profiles, app layouts (sidebar)
3. Student profile + AI career recommendations + career comparison
4. Resume upload + AI resume analyzer
5. Skill assessments (timer, scoring, history, charts)
6. Learning roadmaps + progress tracking
7. Mock interviews with AI feedback
8. Jobs: search, filters, saved jobs, application tracking
9. Counselling: availability, booking, reschedule, feedback; counsellor workspace
10. Admin control centre: approvals, content management, analytics
11. Notifications (realtime + email), testing pass, publish
