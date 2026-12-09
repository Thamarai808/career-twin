import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import StudentProfile from "@/models/StudentProfile";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, password, college, degree, graduationYear } = body;

    if (!name || !email || !password || !college || !degree || !graduationYear) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      passwordHash: hashedPassword,
      role: "student",
    });

    await StudentProfile.create({
      userId: user._id,
      personalInfo: { fullName: name },
      education: {
        college,
        degree,
        graduationYear: parseInt(graduationYear),
        university: "N/A", // Filled in later during onboarding
        department: "N/A", // Filled in later
      },
    });

    return NextResponse.json({ message: "User registered successfully" }, { status: 201 });
  } catch (error: any) {
    console.error("Registration error:", error);
    try {
      fs.writeFileSync(path.join(process.cwd(), "error_log.txt"), (error.stack || error.message || String(error)));
    } catch(e) {}
    return NextResponse.json({ error: error?.message || "Internal server error" }, { status: 500 });
  }
}
