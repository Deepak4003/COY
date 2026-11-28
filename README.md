# Coy – Discover tab

A swipe-based discovery feature (Tinder/Bumble style) built as a standalone Next.js app. Tab bar has a blank **Home** tab and the **Discover** tab.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

Production: `npm run build && npx next start`.

## Features

- 32 seeded profiles (name, age, generated placeholder photo, bio, city/college, interests). 12 of them have already liked you, server-side only.
- Drag the card (touch or mouse), use the ✕ / ♥ buttons, or press ← / → on desktop. Animated card, LIKE / NOPE stamps.
- Swiped profiles never come back. Empty state when the feed is done.
- "It's a match!" screen on mutual like, and a Matches view.
- Everything persists in `data/db.json` (created on first run), so reloads keep your swipes and matches. "Reset demo data" on the empty state (or `POST /api/reset`) restores the seed.

## API

| Endpoint | Description |
| --- | --- |
| `GET /feed` | Profiles not yet swiped on |
| `POST /swipe` `{ profileId, direction: "like" \| "pass" }` | Records the swipe, returns `{ match, profile? }`. Idempotent per profile. |
| `GET /matches` | Mutual matches, newest first |

(`/feed`, `/swipe`, `/matches` are rewrites of `/api/*`.)

## Privacy: the core promise

The `likesMe` flag lives only in the server-side DB. It is stripped from every API response (`publicProfile`), feed order is a deterministic hash shuffle unrelated to it, and the swipe response only says `match: true` after you also like that person. Passing on someone who liked you reveals nothing.

## Stack

Next.js 14 (App Router), React 18, API routes, JSON-file storage with atomic writes. No external services.
