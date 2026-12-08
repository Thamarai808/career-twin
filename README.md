# CareerTwin: AI-Powered Personal Digital Twin

**"Understand Your Skills. Predict Your Career. Build Your Future."**

CareerTwin is an AI-powered Personal Digital Twin platform designed specifically for final-year college students to analyze their skills, discover skill gaps, and follow personalized learning roadmaps.

## 🚀 Features
- **AI Career Matching:** Matches your profile with the best-suited tech careers.
- **Skill Gap Analysis:** Highlights exact skills you are missing for your target career.
- **Personalized Learning Roadmap:** AI-generated weekly curriculum to bridge your skill gap.
- **Digital Twin Dashboard:** Visual representation of your career readiness and profile health.
- **Resume Analyzer:** Instant ATS-friendly resume review and recommendations.

## 🏗️ Architecture
- **Frontend:** Next.js, React, Tailwind CSS, shadcn/ui
- **Backend (Auth & CRUD):** Next.js API Routes, NextAuth.js
- **Database:** MongoDB (Mongoose for JS, Motor for Python)
- **AI Service:** Python, FastAPI, Google Gemini API

## 🛠️ Installation & Setup

### 1. Database Setup
Ensure you have MongoDB running locally on `mongodb://localhost:27017` or update the `MONGODB_URI` in `.env.local` to point to a MongoDB Atlas cluster.

### 2. Frontend (Next.js)
```bash
cd careertwin
npm install
npm run dev
```

### 3. AI Service (Python FastAPI)
```bash
cd python-ai-service
python -m venv venv
venv\Scripts\activate  # On Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 4. Environment Variables
**careertwin/.env.local:**
```
MONGODB_URI=mongodb://localhost:27017/careertwin
NEXTAUTH_SECRET=your_super_secret_key
NEXTAUTH_URL=http://localhost:3000
```

**python-ai-service/.env:**
```
MONGODB_URI=mongodb://localhost:27017/careertwin
GEMINI_API_KEY=your_gemini_api_key_here
```

## 🧑‍💻 Demo Accounts
- **Student:** test@example.com / password123

## 📚 Documentation
Detailed project documentation is available in the `/docs` folder for final-year academic submission.
