import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are supported" }, { status: 400 });
    }

    // In a real application, you would send this to the Python service.
    // For this demonstration, we simulate parsing a resume and returning extracted fields.
    // Wait slightly to simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Simulated extracted data
    const extractedData = {
      fullName: "Alex Developer",
      location: "San Francisco, CA",
      college: "University of Technology",
      degree: "Bachelor of Science",
      department: "Computer Science",
      graduationYear: 2024,
      cgpa: 3.8,
      skills: ["JavaScript", "React", "TypeScript", "Node.js", "Docker"],
      interests: ["Web Development", "Cloud Architecture"],
      bio: "Passionate software engineering student with experience in full-stack web development.",
    };

    return NextResponse.json(extractedData);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
