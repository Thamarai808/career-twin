# 2. System Requirements

## Functional Requirements
- **User Authentication:** Students and admins can register, log in, and manage their sessions securely using JWT and bcrypt.
- **Profile Management:** Students can build their Digital Twin by adding education, skills, projects, and certifications.
- **AI Career Matching:** The system must suggest career paths based on the student's profile.
- **Skill Gap Analysis:** The system must compare the student's current skills against target career requirements.
- **Roadmap Generation:** The system must generate a step-by-step learning plan based on the skill gaps.

## Non-Functional Requirements
- **Performance:** The web interface should load within 2 seconds. AI responses should return within 5 seconds.
- **Security:** API routes must be protected. Passwords must be hashed.
- **Scalability:** The microservice architecture (Next.js + FastAPI) allows independent scaling of the web and AI components.
- **Responsiveness:** The UI must be fully functional on mobile, tablet, and desktop screens.
