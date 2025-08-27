// app/api/classify/route.ts
import { NextResponse } from "next/server";
import { classifyPostWithGemini } from "@/lib/gemini";

export async function POST(req: Request) {
  const { text } = await req.json();
  if (!text)
    return NextResponse.json({ error: "Missing text." }, { status: 400 });

  try {
    const result = await classifyPostWithGemini(text);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Classification failed:", error);
    return NextResponse.json(
      { error: "Failed to classify post." },
      { status: 500 }
    );
  }
}
