# 6. API Documentation

## Next.js Core APIs
- `POST /api/auth/register` - Registers a new user.
- `GET /api/profile` - Fetches the user's digital twin data.
- `PUT /api/profile` - Updates the user's digital twin data.

## Next.js AI Proxies
- `POST /api/ai/career-match` - Proxies to Python service.
- `POST /api/ai/skill-gap` - Proxies to Python service.
- `POST /api/ai/roadmap` - Proxies to Python service.

## FastAPI Service (Python)
- `POST http://localhost:8000/api/ai/career-match`
- `POST http://localhost:8000/api/ai/skill-gap`
- `POST http://localhost:8000/api/ai/roadmap`
