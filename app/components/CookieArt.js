// Simple original illustrations, one per dessert shape. No Crumbl photos are used.
const RAINBOW = ["#e4473c", "#f29a2e", "#f4d03f", "#3fae6a", "#3d7bd9", "#8e5bd6"];

function bitsFor(color, n, seed) {
  const out = [];
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2;
    const r = 8 + rand() * 26;
    out.push({
      x: 60 + Math.cos(a) * r,
      y: 60 + Math.sin(a) * r * 0.9,
      w: 4 + rand() * 4,
      rot: rand() * 180,
      c: color === "rainbow" ? RAINBOW[i % RAINBOW.length] : color,
    });
  }
  return out;
}

function hash(str) {
  let h = 7;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100000;
  return h;
}

export default function CookieArt({ art, name, size = 120 }) {
  const a = art || { shape: "cookie", base: "#d9a565", top: null, bits: "#5a3720" };
  const seed = hash(name || "x");
  const bits = bitsFor(a.bits, a.shape === "thin" ? 9 : 14, seed);

  if (a.shape === "cup" || a.shape === "cake") {
    const isCup = a.shape === "cup";
    return (
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
        <ellipse cx="60" cy="104" rx="40" ry="6" fill="#000" opacity="0.08" />
        {isCup ? (
          <>
            <path d="M28 40 L92 40 L86 100 Q60 106 34 100 Z" fill="#fff" stroke="#eadbc4" strokeWidth="2" />
            <path d="M31 62 L89 62 L87 76 L33 76 Z" fill={a.base} />
            <path d="M33 76 L87 76 L86 88 L34 88 Z" fill={a.bits} opacity="0.85" />
            <path d="M30 48 L90 48 L89 62 L31 62 Z" fill={a.top} />
            <circle cx="60" cy="38" r="10" fill="#f9efe2" stroke="#d9a565" strokeWidth="3" />
          </>
        ) : (
          <>
            <rect x="22" y="44" width="76" height="54" rx="10" fill={a.base} />
            <rect x="22" y="62" width="76" height="8" fill="#fff" opacity="0.7" />
            <rect x="22" y="80" width="76" height="6" fill={a.bits} opacity="0.5" />
            <path d="M20 46 Q30 32 40 44 Q50 32 60 44 Q70 32 80 44 Q90 32 100 46 L100 52 L20 52 Z" fill={a.top} />
            <circle cx="60" cy="34" r="6" fill={a.bits} />
          </>
        )}
      </svg>
    );
  }

  const thin = a.shape === "thin";
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <ellipse cx="60" cy="102" rx="42" ry="6" fill="#000" opacity="0.08" />
      <circle cx="60" cy="60" r={thin ? 46 : 44} fill={a.base} />
      {thin && <circle cx="60" cy="60" r="46" fill="none" stroke="#9b6633" strokeWidth="4" opacity="0.5" />}
      {a.top && (
        <path
          d="M60 24 C78 24 94 34 94 54 C94 76 80 92 60 92 C40 92 26 78 26 58 C26 38 42 24 60 24 Z"
          fill={a.top}
          transform="rotate(12 60 60) scale(0.86) translate(10 10)"
        />
      )}
      {bits.map((b, i) => (
        <rect
          key={i}
          x={b.x - b.w / 2}
          y={b.y - b.w / 2}
          width={b.w}
          height={a.bits === "rainbow" ? b.w / 2.2 : b.w}
          rx={a.bits === "rainbow" ? 1 : 1.5}
          fill={b.c}
          transform={`rotate(${b.rot} ${b.x} ${b.y})`}
        />
      ))}
    </svg>
  );
}
