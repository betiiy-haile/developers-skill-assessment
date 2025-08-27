// lib/gemini.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export async function classifyPostWithGemini(text: string) {
  try {
    // const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent([
      `You are a content moderator for a blood donation platform.

Classify this post as "positive", "neutral", or "negative":

Rules:
- If it's about blood donation, helping others, donation station informations, blood donation events, asking for help or voluntarism → "positive".
- If it's irrelevant or not related to blood donation, donation events, voluntarism but not harmful → "neutral".
- If it contains hate, discouragement, or negative energy → "negative".

Return only a JSON object with:
{
  "category": "positive" | "neutral" | "negative",
  "explanation": "..."
}

Post:
"""${text}"""`,
    ]);

    const response = await result.response.text();
    return JSON.parse(
      response
        .replace(/^\s*```(?:json)?\s*/, "")
        .replace(/\s*```\s*$/, "")
        .trim()
    );
  } catch (error) {
    console.error("Gemini error:", error);
    throw error;
  }
}
