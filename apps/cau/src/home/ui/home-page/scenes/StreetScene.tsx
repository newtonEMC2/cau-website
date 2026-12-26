import type { ReactNode } from "react";
import { seededRandom } from "@/shared/lib/seeded-random";

/* Drawn on 1600 × 1200 units. The door's box is repeated in door.css as percentages. */
const DOOR = { left: 630, right: 970, spring: 590, floor: 900, radius: 170 };
const RING = 58;

const STONE_SHADES = ["#46292c", "#523235", "#5c3a3c", "#3e2427", "#684548"];
const RING_SHADES = ["#93746b", "#a38379", "#84665f"];

const ARCH = `M${DOOR.left} ${DOOR.floor}V${DOOR.spring}A${DOOR.radius} ${DOOR.radius} 0 0 1 ${DOOR.right} ${DOOR.spring}V${DOOR.floor}Z`;
const WALL_WITH_HOLE = `M0 0H1600V${DOOR.floor}H0Z${ARCH}`;

const stones = buildStones();
const ring = buildRing();
const cobbles = buildCobbles();

function buildStones(): string[] {
  const random = seededRandom(11);
  const paths = STONE_SHADES.map(() => "");
  for (let y = -10; y < DOOR.floor; ) {
    const height = random(46, 84);
    for (let x = random(-90, -10); x < 1610; ) {
      const width = random(64, 176);
      const jitter = () => Math.round(random(-6, 6));
      const [l, r, t, b] = [x + 9, x + width - 9, y + 9, y + height - 9].map(Math.round);
      paths[Math.floor(random(0, paths.length))] +=
        `M${l + jitter()} ${t + jitter()}L${r + jitter()} ${t + jitter()}L${r + jitter()} ${b + jitter()}L${l + jitter()} ${b + jitter()}Z`;
      x += width;
    }
    y += height;
  }
  return paths;
}

function buildRing(): string[] {
  const paths = RING_SHADES.map(() => "");
  const outer = DOOR.radius + RING;
  const wedges = 13;
  const point = (radius: number, angle: number) =>
    `${Math.round(800 - radius * Math.cos(angle))} ${Math.round(DOOR.spring - radius * Math.sin(angle))}`;

  for (let i = 0; i < wedges; i++) {
    const [a, b] = [(i / wedges) * Math.PI + 0.012, ((i + 1) / wedges) * Math.PI - 0.012];
    const reach = i === 6 ? outer + 22 : outer; // the keystone stands out
    paths[i % paths.length] +=
      `M${point(DOOR.radius, a)}L${point(reach, a)}L${point(reach, b)}L${point(DOOR.radius, b)}Z`;
  }

  const blocks = 5;
  const height = (DOOR.floor - DOOR.spring) / blocks;
  for (let i = 0; i < blocks; i++) {
    const width = i % 2 ? RING + 26 : RING;
    const top = Math.round(DOOR.spring + i * height + 3);
    const block = `v${Math.round(height - 5)}h`;
    paths[(i + 1) % paths.length] += `M${DOOR.left} ${top}h${-width}${block}${width}Z`;
    paths[(i + 2) % paths.length] += `M${DOOR.right} ${top}h${width}${block}${-width}Z`;
  }
  return paths;
}

function buildCobbles(): string {
  const random = seededRandom(5);
  let path = "";
  for (let row = 0, y = 916; y < 1200; row++) {
    const height = 18 + row * 7;
    for (let x = -random(0, 60); x < 1600; ) {
      const width = height * random(1.8, 2.8);
      path += `M${Math.round(x)} ${Math.round(y)}h${Math.round(width - 7)}v${height - 6}h${-Math.round(width - 7)}Z`;
      x += width;
    }
    y += height;
  }
  return path;
}

/** The street at night: the stone wall, the arch and the lanterns. The doorway is a real hole. */
export function StreetScene({ sign }: { sign: ReactNode }) {
  return (
    <svg viewBox="0 0 1600 1200" aria-hidden>
      <clipPath id="wall-clip">
        <path d={WALL_WITH_HOLE} clipRule="evenodd" />
      </clipPath>
      <g clipPath="url(#wall-clip)">
        <rect width="1600" height="900" fill="#2a1719" />
        {stones.map((d, i) => (
          <path key={i} d={d} fill={STONE_SHADES[i]} stroke={STONE_SHADES[i]} strokeWidth="9" strokeLinejoin="round" />
        ))}
      </g>

      <rect y="900" width="1600" height="300" fill="#1a090b" />
      <path d={cobbles} fill="#241012" />
      <path className="lit" d="M630 900H970L1180 1200H420Z" fill="#f0b541" opacity=".17" />

      {ring.map((d, i) => (
        <path key={i} d={d} fill={RING_SHADES[i]} stroke={RING_SHADES[i]} strokeWidth="4" strokeLinejoin="round" />
      ))}
      <rect x="560" y="888" width="480" height="24" rx="4" fill="#a38379" />

      {/* Fanlight with the open or closed sign */}
      <path d="M630 590A170 170 0 0 1 970 590Z" fill="#1d0a0c" />
      <path className="lit" d="M646 590A154 154 0 0 1 954 590Z" fill="#7a1c1c" />
      <path d="M638 590A162 162 0 0 1 962 590Z" fill="none" stroke="#5a2a18" strokeWidth="16" />
      <rect x="630" y="582" width="340" height="18" fill="#6b3520" />
      <text x="800" y="556" textAnchor="middle" className="door-sign">
        {sign}
      </text>

      {[455, 1145].map((x) => (
        <Lantern key={x} x={x} />
      ))}
    </svg>
  );
}

function Lantern({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 505)`}>
      <g className="lit" fill="#f0b541">
        <circle r="150" opacity=".1" />
        <circle r="92" opacity=".16" />
      </g>
      <path d="M0-78v26M-26-52H26L18-40H-18Z" stroke="#120506" strokeWidth="6" fill="#120506" strokeLinejoin="round" />
      <path d="M-22-40H22L14 34H-14Z" fill="#3a1a1c" stroke="#120506" strokeWidth="6" strokeLinejoin="round" />
      <path className="lit" d="M-19-37H19L12 31H-12Z" fill="#ffd36b" />
      <path d="M0-40V34M-10 40H10" stroke="#120506" strokeWidth="5" />
    </g>
  );
}

/** One of the two wooden doors. The panes glow when the restaurant is open. */
export function DoorLeaf({ side }: { side: "left" | "right" }) {
  const panes = [22, 92].flatMap((x) => [24, 98, 172].map((y) => ({ x, y })));

  return (
    <svg viewBox="0 0 170 310" preserveAspectRatio="none" aria-hidden className={`door-leaf door-leaf-${side}`}>
      <rect width="170" height="310" fill="#6b3520" />
      <rect x="8" y="8" width="154" height="294" fill="#552716" />
      {panes.map(({ x, y }) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="56" height="62" fill="#1b0b10" />
          <rect x={x} y={y} width="56" height="62" fill="#f0a63c" className="lit" />
          <path d={`M${x + 8} ${y + 40}L${x + 34} ${y + 8}`} stroke="#fff" strokeWidth="3" opacity=".14" />
        </g>
      ))}
      <rect x="22" y="248" width="126" height="42" fill="#6b3520" />
      <rect x={side === "left" ? 152 : 10} y="146" width="8" height="40" rx="4" fill="#f0b541" />
    </svg>
  );
}
