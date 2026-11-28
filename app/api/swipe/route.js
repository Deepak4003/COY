import { NextResponse } from "next/server";
import { readDb, writeDb, publicProfile } from "@/lib/db";

export const dynamic = "force-dynamic";

// POST /swipe { profileId, direction: "like" | "pass" } -> { match, profile? }
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const { profileId, direction } = body || {};
  if (typeof profileId !== "string" || !["like", "pass"].includes(direction)) {
    return NextResponse.json(
      { error: "profileId (string) and direction ('like'|'pass') are required" },
      { status: 400 }
    );
  }

  const db = readDb();
  const profile = db.profiles.find((p) => p.id === profileId);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  // Already swiped: never re-record, never create a second match. Idempotent.
  const existing = db.swipes[profileId];
  if (existing) {
    const isMatch = db.matches.some((m) => m.profileId === profileId);
    return NextResponse.json({
      match: isMatch && existing.direction === "like",
      alreadySwiped: true,
      profile: isMatch ? publicProfile(profile) : undefined,
    });
  }

  db.swipes[profileId] = { direction, at: new Date().toISOString() };

  // Match only when BOTH sides liked.
  const isMatch = direction === "like" && profile.likesMe === true;
  if (isMatch) {
    db.matches.push({ profileId, matchedAt: new Date().toISOString() });
  }
  writeDb(db);

  return NextResponse.json({
    match: isMatch,
    profile: isMatch ? publicProfile(profile) : undefined,
  });
}
