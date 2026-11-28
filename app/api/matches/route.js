import { NextResponse } from "next/server";
import { readDb, publicProfile } from "@/lib/db";

export const dynamic = "force-dynamic";

// GET /matches -> mutual matches only, newest first.
export async function GET() {
  const db = readDb();
  const matches = [...db.matches]
    .sort((a, b) => b.matchedAt.localeCompare(a.matchedAt))
    .map((m) => {
      const p = db.profiles.find((x) => x.id === m.profileId);
      return p ? { ...publicProfile(p), matchedAt: m.matchedAt } : null;
    })
    .filter(Boolean);
  return NextResponse.json({ matches });
}
