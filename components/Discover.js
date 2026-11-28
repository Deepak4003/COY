"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SwipeCard, { CardBody } from "./SwipeCard";
import Matches from "./Matches";

export default function Discover() {
  const [queue, setQueue] = useState(null); // null = loading
  const [view, setView] = useState("swipe"); // "swipe" | "matches"
  const [matchProfile, setMatchProfile] = useState(null);
  const [toast, setToast] = useState(null);
  const [matchCount, setMatchCount] = useState(0);
  const cardRef = useRef(null);
  const busy = useRef(false);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const loadFeed = useCallback(async () => {
    try {
      const res = await fetch("/feed", { cache: "no-store" });
      const data = await res.json();
      setQueue(data.profiles);
    } catch {
      setQueue([]);
      flash("Couldn't load profiles");
    }
  }, []);

  const loadMatchCount = useCallback(async () => {
    try {
      const res = await fetch("/matches", { cache: "no-store" });
      const data = await res.json();
      setMatchCount(data.matches.length);
    } catch {}
  }, []);

  useEffect(() => {
    loadFeed();
    loadMatchCount();
  }, [loadFeed, loadMatchCount]);

  const current = queue?.[0];

  const handleSwiped = async (direction) => {
    const profile = queue[0];
    // Remove immediately so the card can never be shown twice.
    setQueue((q) => q.slice(1));
    try {
      const res = await fetch("/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId: profile.id, direction }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (data.match) {
        setMatchProfile(data.profile);
        setMatchCount((n) => n + 1);
      }
    } catch {
      // Save failed: put the card back so the swipe isn't silently lost.
      setQueue((q) => [profile, ...q]);
      flash("Swipe failed, try again");
    }
  };

  const trigger = useCallback((direction) => {
    if (matchProfile || view !== "swipe" || busy.current) return;
    cardRef.current?.swipe(direction);
  }, [matchProfile, view]);

  // Desktop keyboard: ← pass, → like
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") trigger("like");
      if (e.key === "ArrowLeft") trigger("pass");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [trigger]);

  const reset = async () => {
    await fetch("/api/reset", { method: "POST" });
    setMatchCount(0);
    loadFeed();
  };

  return (
    <section className="discover">
      <header className="top-bar">
        <h1>coy</h1>
        <div className="seg">
          <button className={view === "swipe" ? "on" : ""} onClick={() => setView("swipe")}>Swipe</button>
          <button
            className={view === "matches" ? "on" : ""}
            onClick={() => setView("matches")}
          >
            Matches{matchCount > 0 && <b className="badge">{matchCount}</b>}
          </button>
        </div>
      </header>

      {view === "matches" ? (
        <Matches active />
      ) : queue === null ? (
        <div className="empty">Loading…</div>
      ) : !current ? (
        <div className="empty">
          <div className="big">✨</div>
          <h2>You're all caught up</h2>
          <p>No more profiles right now. Check your matches or come back later.</p>
          <button className="primary" onClick={() => setView("matches")}>View matches</button>
          <button className="ghost" onClick={reset}>Reset demo data</button>
        </div>
      ) : (
        <>
          <div className="stack">
            {queue[1] && (
              <div className="card behind">
                <CardBody profile={queue[1]} />
              </div>
            )}
            <SwipeCard key={current.id} ref={cardRef} profile={current} onSwiped={handleSwiped} />
          </div>
          <div className="actions">
            <button className="round pass" aria-label="Pass" onClick={() => trigger("pass")}>✕</button>
            <button className="round like" aria-label="Like" onClick={() => trigger("like")}>♥</button>
          </div>
          <p className="hint">Drag the card or use ← / → keys</p>
        </>
      )}

      {matchProfile && (
        <div className="match-overlay" role="dialog" aria-modal="true">
          <h1>It's a match!</h1>
          <p>You and {matchProfile.name} liked each other.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={matchProfile.photo} alt={matchProfile.name} />
          <button className="primary" onClick={() => { setMatchProfile(null); setView("matches"); }}>
            See matches
          </button>
          <button className="ghost light" onClick={() => setMatchProfile(null)}>Keep swiping</button>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </section>
  );
}
