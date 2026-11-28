import { NextResponse } from "next/server";
import { readDb, publicProfile, stableOrder } from "@/lib/db";

export const dynamic = "force-dynamic";

// GET /feed -> profiles the user has not swiped on yet.
export async function GET() {
  const db = readDb();
  const profiles = stableOrder(db.profiles)
    .filter((p) => !db.swipes[p.id])
    .map(publicProfile);
  return NextResponse.json({ profiles });
}
