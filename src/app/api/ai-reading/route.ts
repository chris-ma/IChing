import { NextRequest, NextResponse } from "next/server";
import { buildReadingPrompt, buildAllPrompts } from "@/lib/ai/prompt-builder";
import { generateReading, generateMultipleReadings } from "@/lib/ai/huggingface";
import { FullReading } from "@/types/reading";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { reading, domain } = body as { reading: FullReading; domain?: string };

    if (!reading) {
      return NextResponse.json({ error: "reading is required" }, { status: 400 });
    }

    // If a specific domain is requested, generate just that one
    if (domain) {
      const prompt = buildReadingPrompt(
        reading,
        domain as Parameters<typeof buildReadingPrompt>[1]
      );
      const text = await generateReading(prompt);
      return NextResponse.json({ domain, text });
    }

    // Otherwise generate all domains
    const prompts = buildAllPrompts(reading);
    const results = await generateMultipleReadings(prompts);
    return NextResponse.json(results);
  } catch (error) {
    console.error("AI reading error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI reading" },
      { status: 500 }
    );
  }
}
