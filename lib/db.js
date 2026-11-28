import fs from "fs";
import path from "path";
import { buildSeed } from "./seed";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

export function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    writeDb(buildSeed());
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

export function writeDb(db) {
  fs.mkdirSync(DB_DIR, { recursive: true });
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE); // atomic replace so a crash can't corrupt the file
}

// Strip server-only fields. `likesMe` must never leave the server.
export function publicProfile(p) {
  const { likesMe, ...rest } = p; // eslint-disable-line no-unused-vars
  return rest;
}

// Deterministic shuffle so feed order is stable across reloads and unrelated to likesMe.
export function stableOrder(profiles) {
  const hash = (s) => {
    let h = 2166136261;
    for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  };
  return [...profiles].sort((a, b) => hash("coy" + a.id) - hash("coy" + b.id));
}
