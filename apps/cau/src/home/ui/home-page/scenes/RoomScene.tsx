/* One-point perspective on the same 1600 × 1200 units as the street, with the vanishing point behind the door.
   depth = 1 at the back wall and grows towards the viewer. It's drawn past the edges of the canvas, so the room
   still fills the screen while its layers are scaled down. */
const VANISHING = { x: 800, y: 745 };
const HALF_WIDTH = 220;
const CEILING = -205;
const FLOOR = 115;
const NEAREST = 8;

const project = (x: number, y: number, depth: number) =>
  `${Math.round(VANISHING.x + x * depth)} ${Math.round(VANISHING.y + y * depth)}`;

const quad = (...points: [x: number, y: number, depth: number][]) =>
  `M${points.map((point) => project(...point)).join("L")}Z`;

/** Evenly spaced in the room, so they bunch up towards the back as real ones do. */
const depths = (count: number) =>
  Array.from({ length: count + 1 }, (_, i) => 1 / (1 - (i / count) * (1 - 1 / NEAREST)));

const FLOOR_ROWS = depths(14);
const FLOOR_COLUMNS = 8;
const tiles = FLOOR_ROWS.slice(1).flatMap((near, row) =>
  Array.from({ length: FLOOR_COLUMNS }, (_, column) => {
    const width = (HALF_WIDTH * 2) / FLOOR_COLUMNS;
    const left = column * width - HALF_WIDTH;
    const far = FLOOR_ROWS[row];
    return (row + column) % 2
      ? quad([left, FLOOR, far], [left + width, FLOOR, far], [left + width, FLOOR, near], [left, FLOOR, near])
      : "";
  }),
).join("");

const beams = depths(8)
  .slice(0, -1)
  .map((depth) =>
    quad(
      [-HALF_WIDTH, CEILING, depth],
      [HALF_WIDTH, CEILING, depth],
      [HALF_WIDTH, CEILING + 16, depth],
      [-HALF_WIDTH, CEILING + 16, depth],
    ),
  )
  .join("");

const frameDepths: [near: number, far: number][] = [
  [1.32, 1.14],
  [1.8, 1.5],
  [2.7, 2.1],
];

function wallFrames(inset: number): string {
  return [-HALF_WIDTH, HALF_WIDTH]
    .flatMap((x) =>
      frameDepths.map(([near, far]) => {
        const shrink = (near - far) * inset;
        return quad(
          [x, -95 + inset * 55, far + shrink],
          [x, -95 + inset * 55, near - shrink],
          [x, 5 - inset * 55, near - shrink],
          [x, 5 - inset * 55, far + shrink],
        );
      }),
    )
    .join("");
}

const frames = wallFrames(0);
const pictures = wallFrames(0.16);

/** The room's shell: red walls, beams, tiles and the bar at the back. */
export function RoomShell() {
  return (
    <svg viewBox="0 0 1600 1200" aria-hidden>
      <path d={quad([-HALF_WIDTH, FLOOR, 1], [HALF_WIDTH, FLOOR, 1], [HALF_WIDTH, FLOOR, NEAREST], [-HALF_WIDTH, FLOOR, NEAREST])} fill="#4b1512" />
      <path d={quad([-HALF_WIDTH, CEILING, NEAREST], [-HALF_WIDTH, CEILING, 1], [-HALF_WIDTH, FLOOR, 1], [-HALF_WIDTH, FLOOR, NEAREST])} fill="#a8261f" />
      <path d={quad([HALF_WIDTH, CEILING, NEAREST], [HALF_WIDTH, CEILING, 1], [HALF_WIDTH, FLOOR, 1], [HALF_WIDTH, FLOOR, NEAREST])} fill="#8f1d1a" />
      <path d={quad([-HALF_WIDTH, CEILING, NEAREST], [HALF_WIDTH, CEILING, NEAREST], [HALF_WIDTH, CEILING, 1], [-HALF_WIDTH, CEILING, 1])} fill="#3b1013" />
      <path d={beams} fill="#220709" />
      <path d={tiles} fill="#6d2a1a" />
      <path d={quad([-HALF_WIDTH, CEILING, 1], [HALF_WIDTH, CEILING, 1], [HALF_WIDTH, FLOOR, 1], [-HALF_WIDTH, FLOOR, 1])} fill="#c23327" />
      <path d={frames} fill="#220709" />
      <path d={pictures} fill="#f3dfc0" />

      <Bar />
    </svg>
  );
}

function Bar() {
  return (
    <g>
      <g className="room-emblem">
        <circle cx="800" cy="650" r="66" fill="#4a0d13" stroke="#f0b541" strokeWidth="5" />
        <text x="800" y="640" textAnchor="middle" className="room-seal" fontSize="30">
          El
        </text>
        <text x="800" y="682" textAnchor="middle" className="room-seal" fontSize="54">
          Cau
        </text>
      </g>

      <g fill="#220709">
        <rect x="610" y="700" width="96" height="6" />
        <rect x="894" y="700" width="96" height="6" />
      </g>
      {[618, 636, 654, 672, 690, 902, 920, 938, 956, 974].map((x, i) => (
        <path key={x} d={`M${x} 700v-26l3-6v-12h5v12l3 6v26Z`} fill={["#5a7a35", "#f0b541", "#e0452b"][i % 3]} />
      ))}

      <rect x="640" y="782" width="320" height="78" fill="#4b2214" />
      <rect x="630" y="774" width="340" height="12" fill="#7b4224" />
      <path d="M690 790v66M745 790v66M800 790v66M855 790v66M910 790v66" stroke="#341509" strokeWidth="4" />
      {[766, 757, 748, 739].map((y) => (
        <rect key={y} x="880" y={y} width="62" height="8" fill="#d2ab7e" stroke="#8c6238" strokeWidth="1.5" />
      ))}
    </g>
  );
}

/** Two tables across the aisle, each with its lamp. A layer of its own, so it moves faster than the walls. */
export function RoomTables({ depth }: { depth: number }) {
  return (
    <svg viewBox="0 0 1600 1200" aria-hidden>
      {[-145, 145].map((x) => (
        <g key={x}>
          <g transform={`translate(${project(x, FLOOR, depth)}) scale(${depth})`}>
            <Chair x={-44} />
            <Chair x={44} />
            <path d="M-4-60H4V-6H18V0H-18V-6H-4Z" fill="#16060a" />
            <rect x="-38" y="-68" width="76" height="8" rx="2" fill="#2a0d10" />
            <path d="M-20-72H20L14-69H-14Z" fill="#e79a3c" />
            <path d="M-18-74q18-7 36 0Z" fill="#f7d27a" />
          </g>
          <g transform={`translate(${project(x, CEILING, depth)}) scale(${depth})`}>
            <path d="M-20 116L-62 260H62L20 116Z" fill="#f0b541" opacity=".13" />
            <path d="M0 0V96" stroke="#16060a" strokeWidth="2.5" />
            <path d="M-24 116Q-22 92 0 92T24 116Z" fill="#16060a" />
            <ellipse cy="116" rx="13" ry="5" fill="#ffe3a1" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Bentwood chair, like the ones in the restaurant. */
function Chair({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`} fill="none" stroke="#16060a" strokeWidth="4" strokeLinecap="round">
      <path d="M-14-38V-68Q-14-88 0-88T14-68V-38M-6-40V-64Q-6-76 0-76T6-64V-40" />
      <path d="M-15-38H15" strokeWidth="7" />
      <path d="M-12-36L-16-1M12-36L16-1M-7-18H7" />
    </g>
  );
}
