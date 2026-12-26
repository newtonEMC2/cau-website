import type { CSSProperties } from "react";
import { seededRandom } from "@/shared/lib/seeded-random";
import { toppingArt, type Topping } from "./toppings";

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
/** Fewer of each as there are more kinds, so the pizza is always just as full. */
const PIECES_PER_TOPPING = [0, 15, 11, 8, 7];
const TOPPINGS_RADIUS = 35;

/** A slightly uneven circle, as hand-stretched dough is. */
function doughOutline(radius: number, wobble: number, phase: number): string {
  const steps = 40;
  const point = (i: number) => {
    const angle = (i / steps) * Math.PI * 2;
    const r = radius + wobble * (Math.sin(angle * 3 + phase) + 0.6 * Math.sin(angle * 7 + phase * 2));
    return [200 + r * Math.cos(angle), 200 + r * Math.sin(angle)];
  };
  const middle = (i: number) => {
    const [[x1, y1], [x2, y2]] = [point(i), point(i + 1)];
    return `${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)}`;
  };
  const curves = Array.from({ length: steps }, (_, i) => {
    const [x, y] = point(i + 1);
    return `Q${x.toFixed(1)} ${y.toFixed(1)} ${middle(i + 1)}`;
  });
  return `M${middle(0)}${curves.join("")}Z`;
}

/** Dots of a given size scattered over a ring, as one path of zero-length round strokes. */
function scatter(count: number, from: number, to: number, seed: number): string {
  const random = seededRandom(seed);
  return Array.from({ length: count }, (_, i) => {
    const angle = i * GOLDEN_ANGLE + random(-0.2, 0.2);
    const radius = from + (to - from) * Math.sqrt((i + 0.5) / count);
    return `M${Math.round(200 + radius * Math.cos(angle))} ${Math.round(200 + radius * Math.sin(angle))}h.1`;
  }).join("");
}

const layers = {
  dough: (
    <>
      <path d={doughOutline(192, 2.6, 0.4)} fill="#c8772e" />
      <path d={doughOutline(184, 2.4, 0.6)} fill="#e6a452" />
      <path d={scatter(16, 172, 180, 4)} stroke="#a9561f" strokeWidth="11" strokeLinecap="round" />
    </>
  ),
  sauce: <path d={doughOutline(163, 3.4, 2)} fill="#c22d1b" />,
  cheese: (
    <>
      <path d={doughOutline(152, 5, 3.4)} fill="#f4c65f" />
      <path d={scatter(15, 10, 128, 9)} stroke="#fbe3a0" strokeWidth="42" strokeLinecap="round" />
      <path d={scatter(18, 20, 140, 27)} stroke="#e0953a" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  herbs: <path d={scatter(46, 6, 146, 41)} stroke="#4f7031" strokeWidth="5" strokeLinecap="round" />,
};

type Layer = keyof typeof layers;
const layerNames = Object.keys(layers) as Layer[];

/** Every pizza on the page reuses these drawings. Render it once, before the first pizza. */
export function PizzaArt() {
  return (
    <svg aria-hidden className="absolute size-0">
      {layerNames.map((layer) => (
        <symbol key={layer} id={`pizza-${layer}`} viewBox="0 0 400 400">
          {layers[layer]}
        </symbol>
      ))}
      {Object.entries(toppingArt).map(([topping, art]) => (
        <symbol key={topping} id={`topping-${topping}`} viewBox="0 0 100 100">
          {art}
        </symbol>
      ))}
    </svg>
  );
}

interface Piece {
  topping: Topping;
  kind: number;
  order: number;
  x: number;
  y: number;
  turn: number;
}

/** Spreads the pieces like the seeds of a sunflower: even, never overlapping and never in rows. */
function placePieces(toppings: readonly Topping[]): Piece[] {
  const random = seededRandom(toppings.length * 13);
  const spread = toppings.filter((topping) => topping !== "egg");
  const perTopping = PIECES_PER_TOPPING[toppings.length] ?? 6;
  const total = spread.length * perTopping;
  const hasEgg = spread.length < toppings.length;
  const start = hasEgg ? 0.22 : 0; // leaves the centre free for the egg

  const pieces = Array.from({ length: total }, (_, i): Piece => {
    const topping = spread[i % spread.length];
    const angle = i * GOLDEN_ANGLE;
    const radius = TOPPINGS_RADIUS * Math.sqrt(start + (1 - start) * ((i + 0.5) / total));
    return {
      topping,
      kind: toppings.indexOf(topping),
      order: Math.floor(i / spread.length),
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle),
      turn: random(-170, 170),
    };
  });

  return hasEgg
    ? [...pieces, { topping: "egg", kind: toppings.indexOf("egg"), order: 0, x: 50, y: 50, turn: 0 }]
    : pieces;
}

/** A pizza seen from above. The variables on each piece let a parent animate them (see builder.css). */
export function Pizza({ toppings, className = "" }: { toppings: readonly Topping[]; className?: string }) {
  return (
    <div aria-hidden className={`pizza ${className}`}>
      {layerNames.map((layer) => (
        <svg key={layer} viewBox="0 0 400 400" className={`pizza-layer pizza-${layer}`}>
          <use href={`#pizza-${layer}`} />
        </svg>
      ))}
      {placePieces(toppings).map(({ topping, kind, order, x, y, turn }) => (
        <svg
          key={`${topping}-${order}`}
          viewBox="0 0 100 100"
          className={`pizza-piece ${topping === "egg" ? "pizza-piece-egg" : ""}`}
          style={
            {
              left: `${x.toFixed(1)}%`,
              top: `${y.toFixed(1)}%`,
              "--kind": kind,
              "--order": order,
              "--from-x": ((x - 50) / TOPPINGS_RADIUS).toFixed(2),
              "--from-y": ((y - 50) / TOPPINGS_RADIUS).toFixed(2),
              "--turn": `${Math.round(turn)}deg`,
            } as CSSProperties
          }
        >
          <use href={`#topping-${topping}`} />
        </svg>
      ))}
    </div>
  );
}
