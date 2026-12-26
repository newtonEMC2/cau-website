import { seededRandom } from "@/shared/lib/seeded-random";

const RIDGES = [
  { base: 430, height: 190, peaks: 7, seed: 3, opacity: 0.22 },
  { base: 520, height: 170, peaks: 9, seed: 8, opacity: 0.38 },
  { base: 610, height: 130, peaks: 11, seed: 21, opacity: 0.62 },
];

const ridgePaths = RIDGES.map(({ base, height, peaks, seed }) => {
  const random = seededRandom(seed);
  const step = 1700 / (peaks * 2);
  const points = Array.from({ length: peaks * 2 + 1 }, (_, i) => {
    const y = i % 2 ? base - height * random(0.45, 1) : base - height * random(0, 0.3);
    return `${Math.round(i * step - 50 + random(-18, 18))} ${Math.round(y)}`;
  });
  return `M-60 900L${points.join("L")}L1660 900Z`;
});

/** Roofs and lit windows, from left to right along the old town. */
const houses = buildHouses();

function buildHouses() {
  const random = seededRandom(17);
  let walls = "";
  let windows = "";
  for (let x = 330; x < 1290; ) {
    const width = Math.round(random(54, 96));
    const top = Math.round(740 - random(0, 74) - 46 * Math.sin(((x - 330) / 960) * Math.PI));
    walls += `M${x} 900V${top}l${width / 2} ${-Math.round(random(14, 26))}l${width / 2} ${26}V900Z`;
    for (let y = top + 30; y < 800; y += 34) {
      for (let column = x + 14; column < x + width - 16; column += 24) {
        if (random() > 0.42) windows += `M${column} ${y}h10v15h-10Z`;
      }
    }
    x += width - 2;
  }
  return { walls, windows };
}

/** The valley, the monastery and the old town. Each ridge is its own layer, so they drift apart. */
export function ValleyScene() {
  return (
    <>
      {ridgePaths.map((d, i) => (
        <svg key={d} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden className={`ridge ridge-${i + 1}`}>
          <path d={d} fill="#2f080c" opacity={RIDGES[i].opacity} />
        </svg>
      ))}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden className="ridge village">
        <g fill="#22060a">
          <path d="M-60 900V760Q400 700 800 706T1660 770V900Z" />
          <path d={houses.walls} />
          <path d="M770 760V520h12v-24h52v24h12v240ZM782 496l26-46 26 46Z" />
        </g>
        <path d="M797 532h22v34h-22Z" fill="#f0b541" className="village-lights" />
        <path d={houses.windows} fill="#f0b541" className="village-lights" />
      </svg>
    </>
  );
}
