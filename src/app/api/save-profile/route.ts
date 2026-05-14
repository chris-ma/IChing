import { NextRequest, NextResponse } from "next/server";
import { verifyIdToken, extractBearerToken } from "@/lib/firebase/auth";
import { saveReading } from "@/lib/firebase/firestore";
import { FullReading } from "@/types/reading";

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("Authorization");
    const token = extractBearerToken(authHeader);

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const uid = await verifyIdToken(token);
    if (!uid) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await req.json();
    const { reading, profileName } = body as {
      reading: FullReading;
      profileName: string;
    };

    if (!reading || !profileName) {
      return NextResponse.json(
        { error: "reading and profileName are required" },
        { status: 400 }
      );
    }

    const readingId = await saveReading(uid, profileName, reading);
    return NextResponse.json({ readingId });
  } catch (error) {
    console.error("Save profile error:", error);
    return NextResponse.json({ error: "Failed to save profile" }, { status: 500 });
  }
}
