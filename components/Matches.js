"use client";

import { useEffect, useState } from "react";

export default function Matches() {
  const [matches, setMatches] = useState(null);

  useEffect(() => {
    fetch("/matches", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setMatches(d.matches))
      .catch(() => setMatches([]));
  }, []);

  if (matches === null) return <div className="empty">Loading…</div>;
  if (matches.length === 0)
    return (
      <div className="empty">
        <div className="big">💌</div>
        <h2>No matches yet</h2>
        <p>Matches appear here only when you both like each other.</p>
      </div>
    );

  return (
    <ul className="matches">
      {matches.map((m) => (
        <li key={m.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.photo} alt={m.name} />
          <div>
            <h3>{m.name}, {m.age}</h3>
            <p>📍 {m.place}</p>
            <p className="bio">{m.bio}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
