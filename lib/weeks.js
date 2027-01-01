import data from "../data/weeks.json";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Crumbl weeks run Monday to Saturday in US time. Use Eastern time to decide "today".
export function todayISO(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function parts(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
}

// "Dec 28 – Jan 2, 2027" / "Jan 4–9, 2027"
export function formatRange(start, end, { long = false } = {}) {
  const a = parts(start);
  const b = parts(end);
  const M = long ? MONTHS_LONG : MONTHS;
  if (a.y !== b.y) return `${M[a.m - 1]} ${a.d}, ${a.y} – ${M[b.m - 1]} ${b.d}, ${b.y}`;
  if (a.m !== b.m) return `${M[a.m - 1]} ${a.d} – ${M[b.m - 1]} ${b.d}, ${b.y}`;
  return `${M[a.m - 1]} ${a.d}–${b.d}, ${b.y}`;
}

// Short form for titles: "Dec 28 – Jan 2"
export function formatRangeShort(start, end) {
  const a = parts(start);
  const b = parts(end);
  if (a.m !== b.m) return `${MONTHS[a.m - 1]} ${a.d} – ${MONTHS[b.m - 1]} ${b.d}`;
  return `${MONTHS[a.m - 1]} ${a.d}–${b.d}`;
}

export function formatDate(iso) {
  const p = parts(iso);
  return `${MONTHS_LONG[p.m - 1]} ${p.d}, ${p.y}`;
}

export function getWeeks(now = new Date()) {
  const today = todayISO(now);
  const weeks = [...data.weeks].sort((x, y) => x.start.localeCompare(y.start));
  // Current week: the latest week that has started (Sunday still shows the week just ended).
  let i = -1;
  weeks.forEach((w, idx) => {
    if (w.start <= today && w.status === "verified") i = idx;
  });
  if (i === -1) i = 0;
  return {
    today,
    updated: data.updated,
    current: weeks[i],
    last: i > 0 ? weeks[i - 1] : null,
    next: weeks[i + 1] || null,
  };
}

export function changes(current, last) {
  if (!last) return { added: [], gone: [] };
  const key = (n) => n.toLowerCase().replace(/[^a-z0-9]/g, "");
  const lastSet = new Set(last.items.map((x) => key(x.name)));
  const curSet = new Set(current.items.map((x) => key(x.name)));
  return {
    added: current.items.filter((x) => !lastSet.has(key(x.name)) && x.slot === "rotating"),
    gone: last.items.filter((x) => !curSet.has(key(x.name)) && x.slot === "rotating"),
  };
}
