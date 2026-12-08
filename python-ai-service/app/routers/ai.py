from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import google.generativeai as genai
import os
import json

router = APIRouter(prefix="/api/ai", tags=["AI"])

# Initialize API Key
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
if GEMINI_API_KEY and GEMINI_API_KEY != "your_gemini_api_key_here":
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel("gemini-1.5-flash")
else:
    model = None

class ProfileData(BaseModel):
    skills: List[str]
    projects: List[dict]
    careerGoal: Optional[str]
    education: Optional[dict]

def get_mock_career_match(profile: ProfileData):
    return {
        "career": profile.careerGoal if profile.careerGoal else "Software Engineer (Demo Mode)",
        "matchScore": 85,
        "strengths": ["JavaScript", "React"],
        "skillGaps": [{"skill": "System Design", "priority": "HIGH", "gap": 40}],
        "recommendations": ["Set a valid GEMINI_API_KEY in python-ai-service/.env to get real AI analysis!"]
    }

@router.post("/career-match")
async def get_career_match(profile: ProfileData):
    if not model:
        return get_mock_career_match(profile)
        
    prompt = f"""
    You are an expert career counselor. Analyze the following profile and determine their best career match.
    Profile: Skills: {profile.skills}, Goal: {profile.careerGoal}, Education: {profile.education}
    
    Return EXACTLY this JSON format and nothing else:
    {{
      "career": "string (the target job title)",
      "matchScore": number (0-100),
      "strengths": ["string"],
      "skillGaps": [{{"skill": "string", "priority": "HIGH|MEDIUM|LOW", "gap": number (0-100)}}],
      "recommendations": ["string"]
    }}
    """
    try:
        response = model.generate_content(prompt, generation_config={"response_mime_type": "application/json"})
        return json.loads(response.text)
    except Exception as e:
        print(f"Error in career-match: {e}")
        return get_mock_career_match()

def get_mock_skill_gap(profile: ProfileData):
    target = profile.careerGoal if profile.careerGoal else "Software Engineer (Demo Mode)"
    return {
        "target": target,
        "highPriority": [{"skill": "Backend Framework", "currentLevel": "None", "requiredLevel": "Intermediate", "gap": 80, "estimatedTime": "4 weeks"}],
        "mediumPriority": [],
        "lowPriority": []
    }

@router.post("/skill-gap")
async def analyze_skill_gap(profile: ProfileData):
    if not model:
        return get_mock_skill_gap(profile)
        
    prompt = f"""
    You are a technical recruiter. Analyze the skill gap for this candidate aiming for {profile.careerGoal}.
    Profile: Skills: {profile.skills}, Education: {profile.education}
    
    Return EXACTLY this JSON format and nothing else:
    {{
      "target": "string (the target job title)",
      "highPriority": [{{"skill": "string", "currentLevel": "string", "requiredLevel": "string", "gap": number, "estimatedTime": "string"}}],
      "mediumPriority": [],
      "lowPriority": []
    }}
    """
    try:
        response = model.generate_content(prompt, generation_config={"response_mime_type": "application/json"})
        return json.loads(response.text)
    except Exception as e:
        print(f"Error in skill-gap: {e}")
        return get_mock_skill_gap()

def get_mock_roadmap(profile: ProfileData):
    target = profile.careerGoal if profile.careerGoal else "Software Engineer"
    return {
        "phases": [
            {
                "name": f"Phase 1 - Basics for {target} (Demo Mode)",
                "weeks": "Week 1",
                "items": [{"topic": "Set API Key", "description": "Configure GEMINI_API_KEY to see real AI roadmaps", "priority": "High", "status": "Not Started"}]
            }
        ]
    }

@router.post("/roadmap")
async def generate_roadmap(profile: ProfileData):
    if not model:
        return get_mock_roadmap(profile)
        
    prompt = f"""
    Create a personalized learning roadmap for someone aiming to become a {profile.careerGoal}.
    Their current skills: {profile.skills}. Education: {profile.education}.
    
    Return EXACTLY this JSON format and nothing else:
    {{
      "phases": [
        {{
          "name": "string",
          "weeks": "string (e.g. Week 1-2)",
          "items": [{{"topic": "string", "description": "string", "priority": "High|Medium|Low", "status": "Not Started"}}]
        }}
      ]
    }}
    """
    try:
        response = model.generate_content(prompt, generation_config={"response_mime_type": "application/json"})
        return json.loads(response.text)
    except Exception as e:
        print(f"Error in roadmap: {e}")
        return get_mock_roadmap()

class AdvisorRequest(BaseModel):
    message: str
    profile: ProfileData
    history: Optional[List[dict]] = []

@router.post("/advisor")
async def advisor_chat(req: AdvisorRequest):
    if not model:
        return {"reply": "I am operating in mock mode because no GEMINI_API_KEY was found in the python-ai-service/.env file. Please add one to unlock my full potential!"}
        
    prompt = f"""
    You are an AI Career Advisor named CareerTwin.
    User's Profile: Goal={req.profile.careerGoal}, Skills={req.profile.skills}, Education={req.profile.education}.
    
    Answer their question helpfully and concisely using the context of their profile. Do not give generic answers.
    
    Question: {req.message}
    
    Return EXACTLY this JSON format:
    {{ "reply": "string (your helpful response)" }}
    """
    try:
        response = model.generate_content(prompt, generation_config={"response_mime_type": "application/json"})
        return json.loads(response.text)
    except Exception as e:
        print(f"Error in advisor: {e}")
        return {"reply": f"Sorry, I encountered an error: {str(e)}"}
