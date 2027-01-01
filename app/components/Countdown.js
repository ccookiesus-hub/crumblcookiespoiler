"use client";

import { useEffect, useState } from "react";

// Crumbl posts the new lineup on Sunday at 6 PM Mountain time.
// Works out the next Sunday 6 PM in America/Denver, with daylight saving handled.
function denverOffsetMinutes(date) {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  const p = Object.fromEntries(f.formatToParts(date).map((x) => [x.type, x.value]));
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute);
  return Math.round((asUTC - date.getTime()) / 60000);
}

function nextReveal(now) {
  const off = denverOffsetMinutes(now);
  const local = new Date(now.getTime() + off * 60000); // Denver wall clock, read with UTC getters
  const day = local.getUTCDay(); // 0 = Sunday
  let add = (7 - day) % 7;
  const target = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + add, 18, 0));
  if (add === 0 && local.getTime() >= target.getTime()) target.setUTCDate(target.getUTCDate() + 7);
  const guess = new Date(target.getTime() - off * 60000);
  const fix = denverOffsetMinutes(guess);
  return new Date(target.getTime() - fix * 60000);
}

export default function Countdown() {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setLeft(Math.max(0, nextReveal(now).getTime() - now.getTime()));
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  if (left === null) {
    return (
      <p className="countdown" aria-live="polite">
        <span className="countdown-label">Next menu reveal</span>
        <span className="countdown-time">Sunday, 6 PM Mountain</span>
      </p>
    );
  }
  const d = Math.floor(left / 86400000);
  const h = Math.floor((left % 86400000) / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  return (
    <p className="countdown" aria-live="polite">
      <span className="countdown-label">Next menu reveal in</span>
      <span className="countdown-time">
        <b>{d}</b>d <b>{h}</b>h <b>{m}</b>m
      </span>
      <span className="countdown-note">Sunday, 6 PM MT · 5 PM PT · 8 PM ET</span>
    </p>
  );
}
