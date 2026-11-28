"use client";

import { useState } from "react";
import Discover from "@/components/Discover";

export default function App() {
  const [tab, setTab] = useState("discover");

  return (
    <div className="app">
      <main className="content">
        {tab === "home" && <div className="home" aria-label="Home (blank placeholder)" />}
        {/* Kept mounted so state survives tab switches */}
        <div style={{ display: tab === "discover" ? "contents" : "none" }}>
          <Discover />
        </div>
      </main>
      <nav className="tabbar" role="tablist">
        <button role="tab" aria-selected={tab === "home"} className={tab === "home" ? "on" : ""} onClick={() => setTab("home")}>
          <span>🏠</span>Home
        </button>
        <button role="tab" aria-selected={tab === "discover"} className={tab === "discover" ? "on" : ""} onClick={() => setTab("discover")}>
          <span>🔥</span>Discover
        </button>
      </nav>
    </div>
  );
}
