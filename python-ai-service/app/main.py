from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from app.routers import ai

load_dotenv()

app = FastAPI(title="CareerTwin AI Service", description="AI service for CareerTwin platform", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ai.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to CareerTwin AI Service API"}

