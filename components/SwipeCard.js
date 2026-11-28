"use client";

import { useRef, useState, forwardRef, useImperativeHandle } from "react";

const THRESHOLD = 110; // px drag distance to commit a swipe
const FLY = 700;

// Top card. Drag with pointer (touch/mouse) or call ref.swipe("like" | "pass").
const SwipeCard = forwardRef(function SwipeCard({ profile, onSwiped }, ref) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const start = useRef(null);

  const commit = (direction) => {
    if (leaving) return;
    setLeaving(true);
    setDragging(false);
    setPos({ x: direction === "like" ? FLY : -FLY, y: pos.y + 40 });
    setTimeout(() => onSwiped(direction), 260);
  };

  useImperativeHandle(ref, () => ({ swipe: commit }));

  const down = (e) => {
    if (leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };
  const move = (e) => {
    if (!dragging || !start.current) return;
    setPos({ x: e.clientX - start.current.x, y: (e.clientY - start.current.y) * 0.4 });
  };
  const up = () => {
    if (!dragging) return;
    start.current = null;
    if (pos.x > THRESHOLD) commit("like");
    else if (pos.x < -THRESHOLD) commit("pass");
    else {
      setDragging(false);
      setPos({ x: 0, y: 0 });
    }
  };

  const rot = pos.x / 18;
  const likeOpacity = Math.min(Math.max(pos.x / THRESHOLD, 0), 1);
  const passOpacity = Math.min(Math.max(-pos.x / THRESHOLD, 0), 1);

  return (
    <div
      className="card top"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px) rotate(${rot}deg)`,
        transition: dragging ? "none" : "transform .26s ease-out, opacity .26s",
        opacity: leaving ? 0 : 1,
      }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <CardBody profile={profile} />
      <div className="stamp like" style={{ opacity: likeOpacity }}>LIKE</div>
      <div className="stamp nope" style={{ opacity: passOpacity }}>NOPE</div>
    </div>
  );
});

export function CardBody({ profile }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={profile.photo} alt={`${profile.name}`} draggable={false} />
      <div className="info">
        <h2>
          {profile.name}, <span>{profile.age}</span>
        </h2>
        <p className="place">📍 {profile.place}</p>
        <p className="bio">{profile.bio}</p>
        <div className="chips">
          {profile.interests.map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      </div>
    </>
  );
}

export default SwipeCard;
