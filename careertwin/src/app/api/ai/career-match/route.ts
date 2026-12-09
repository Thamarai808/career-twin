import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    const pythonRes = await fetch("http://localhost:8000/api/ai/career-match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!pythonRes.ok) {
      throw new Error("Failed to get response from AI service");
    }

    const data = await pythonRes.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
