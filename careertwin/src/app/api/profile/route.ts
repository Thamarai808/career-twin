import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import StudentProfile from "@/models/StudentProfile";
import Skill from "@/models/Skill";

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();
    const { 
      fullName, location, bio, 
      college, university, degree, department, graduationYear, cgpa, currentSemester, 
      careerGoal, interests, skills, profileCompletion 
    } = body;

    const profile = await StudentProfile.findOne({ userId: (session.user as any).id });
    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    if (fullName) profile.personalInfo.fullName = fullName;
    if (location !== undefined) profile.personalInfo.location = location;
    
    if (college) profile.education.college = college;
    if (university) profile.education.university = university;
    if (degree) profile.education.degree = degree;
    if (department) profile.education.department = department;
    if (graduationYear) profile.education.graduationYear = parseInt(graduationYear, 10);
    if (cgpa !== undefined && cgpa !== "") profile.education.cgpa = parseFloat(cgpa);
    if (currentSemester !== undefined && currentSemester !== "") profile.education.currentSemester = parseInt(currentSemester, 10);
    
    if (bio !== undefined) profile.bio = bio;
    if (careerGoal !== undefined) profile.careerGoal = careerGoal;
    if (interests !== undefined) profile.interests = Array.isArray(interests) ? interests : interests.split(',').map((i: string) => i.trim());
    
    // Automatically calculate profile completion
    let filledFields = 0;
    const totalFields = 10;
    
    if (profile.personalInfo.fullName) filledFields++;
    if (profile.personalInfo.location) filledFields++;
    if (profile.education.college) filledFields++;
    if (profile.education.university) filledFields++;
    if (profile.education.degree) filledFields++;
    if (profile.education.department) filledFields++;
    if (profile.education.graduationYear) filledFields++;
    if (profile.education.cgpa) filledFields++;
    if (profile.careerGoal) filledFields++;
    if (profile.bio) filledFields++;
    
    profile.profileCompletion = Math.round((filledFields / totalFields) * 100);

    await profile.save();

    // Add skills
    if (skills && Array.isArray(skills)) {
      for (const skillName of skills) {
        const existingSkill = await Skill.findOne({ userId: (session.user as any).id, name: skillName });
        if (!existingSkill) {
          await Skill.create({
            userId: (session.user as any).id,
            name: skillName,
            category: "Technical",
            proficiency: "Beginner",
          });
        }
      }
    }

    return NextResponse.json({ message: "Profile updated successfully", profile });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const profile = await StudentProfile.findOne({ userId: (session.user as any).id });
    return NextResponse.json({ profile });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
