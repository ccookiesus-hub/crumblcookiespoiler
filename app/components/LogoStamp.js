const INK = "#3B2A1A";
const DOUGH = "#E9B872";
const CREAM = "#FDF6EC";
const ACCENT = "#C2410C";

const CHIPS = [
  [36, 46, 7, 5, -20],
  [28, 74, 6, 5, 15],
  [52, 90, 7, 5, 30],
  [78, 74, 6, 5, -10],
  [58, 58, 5, 4, 40],
  [82, 96, 5, 4, 0],
  [44, 30, 4, 3, 10],
];

// "Spoiler stamp" logo: a bitten cookie inside a round badge with
// "SPOILER ALERT · WEEKLY FLAVORS" around the edge.
// `id` must be unique on the page (the SVG uses it for its path and mask).
export default function LogoStamp({ size = 56, id = "stamp", decorative = false }) {
  const ring = `${id}-ring`;
  const bite = `${id}-bite`;
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      {...(decorative
        ? { "aria-hidden": "true", focusable: "false" }
        : { role: "img", "aria-label": "Crumbl Cookie Spoiler logo" })}
    >
      <defs>
        <path id={ring} d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
        <mask id={bite}>
          <rect width="120" height="120" fill="#fff" />
          <circle cx="80" cy="42" r="9" fill="#000" />
          <circle cx="74" cy="36" r="6" fill="#000" />
        </mask>
      </defs>
      <circle cx="60" cy="60" r="56" fill={CREAM} stroke={INK} strokeWidth="5" />
      <circle cx="60" cy="60" r="33" fill="none" stroke={ACCENT} strokeWidth="2" strokeDasharray="3 4" />
      <text
        fontFamily="'Space Grotesk', Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="11"
        letterSpacing="1"
        fill={INK}
      >
        <textPath href={`#${ring}`} textLength="262" lengthAdjust="spacing">
          SPOILER ALERT · WEEKLY FLAVORS ·
        </textPath>
      </text>
      <g mask={`url(#${bite})`}>
        <g transform="translate(35 34) scale(0.44)">
          <circle cx="58" cy="62" r="50" fill={DOUGH} stroke={INK} strokeWidth="6" />
          {CHIPS.map(([cx, cy, rx, ry, r]) => (
            <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${r} ${cx} ${cy})`} fill={INK} />
          ))}
        </g>
      </g>
    </svg>
  );
}
