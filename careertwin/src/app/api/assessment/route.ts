import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import StudentProfile from "@/models/StudentProfile";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const profile = await StudentProfile.findOne({ userId: session.user.id });

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    return NextResponse.json({ 
      status: profile.assessmentStatus, 
      answers: profile.assessmentAnswers || {},
      score: profile.assessmentScore || 0
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { action, answers, score } = await req.json();

    await connectDB();
    const profile = await StudentProfile.findOne({ userId: session.user.id });

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    if (action === "save") {
      profile.assessmentAnswers = answers;
      profile.assessmentStatus = "IN_PROGRESS";
    } else if (action === "submit") {
      profile.assessmentAnswers = answers;
      profile.assessmentScore = score || 0;
      profile.assessmentStatus = "COMPLETED";
      // Update profile readiness slightly when completed
      if (profile.profileCompletion < 100) {
        profile.profileCompletion = Math.min(100, profile.profileCompletion + 10);
      }
    }

    // Inform mongoose that the mixed type changed
    profile.markModified('assessmentAnswers');
    await profile.save();

    return NextResponse.json({ success: true, status: profile.assessmentStatus });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
