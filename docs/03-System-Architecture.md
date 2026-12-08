# 3. System Architecture

The CareerTwin platform follows a decoupled microservice architecture.

## Frontend (Next.js)
- **Framework:** Next.js (App Router)
- **UI:** React, Tailwind CSS, shadcn/ui
- **State/Auth:** React Context, NextAuth.js
- **Role:** Handles user interaction, form validation, routing, and data visualization (Recharts).

## Backend (Next.js API Routes)
- **Role:** Handles standard CRUD operations (managing skills, projects, profile).
- **Database Connection:** Mongoose ODM connects to MongoDB.
- **Security:** Handles password hashing (bcrypt) and session generation.

## AI Service (Python FastAPI)
- **Framework:** FastAPI
- **Role:** Executes heavy computational and AI tasks.
- **LLM Integration:** Connects to the Google Gemini API to analyze JSON payloads of the student's digital twin and return structured career matching and skill gap data.

## Database (MongoDB)
- NoSQL database suitable for unstructured and evolving profile data (Digital Twin).
