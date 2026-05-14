import { NextRequest, NextResponse } from "next/server";
import { verifyIdToken, extractBearerToken } from "@/lib/firebase/auth";
import { getReading, listUserReadings, deleteReading } from "@/lib/firebase/firestore";

export async function GET(req: NextRequest) {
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

    const { searchParams } = new URL(req.url);
    const readingId = searchParams.get("readingId");

    if (readingId) {
      const reading = await getReading(readingId, uid);
      if (!reading) {
        return NextResponse.json({ error: "Reading not found" }, { status: 404 });
      }
      return NextResponse.json(reading);
    }

    // Return list of all user readings
    const readings = await listUserReadings(uid);
    return NextResponse.json(readings);
  } catch (error) {
    console.error("Get profile error:", error);
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const authHeader = req.headers.get("Authorization");
    const token = extractBearerToken(authHeader);
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const uid = await verifyIdToken(token);
    if (!uid) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const readingId = searchParams.get("readingId");
    if (!readingId) return NextResponse.json({ error: "readingId required" }, { status: 400 });

    const deleted = await deleteReading(readingId, uid);
    if (!deleted) return NextResponse.json({ error: "Reading not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete reading error:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
