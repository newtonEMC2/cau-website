import type { ReactNode } from "react";

/** Each one drawn flat on 100 × 100 units. */
export const toppingArt = {
  artichoke: (
    <>
      <path d="M50 92C18 84 8 52 22 24 32 34 38 22 50 8 62 22 68 34 78 24 92 52 82 84 50 92Z" fill="#a9ad5a" />
      <path d="M50 92C30 80 28 52 50 30 72 52 70 80 50 92Z" fill="#dcd596" />
      <path d="M50 88V48M36 76Q32 58 40 44M64 76Q68 58 60 44" fill="none" stroke="#7d8440" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  onion: (
    <g fill="none" strokeLinecap="round">
      <path d="M14 66A38 38 0 0 1 86 58" stroke="#a84f7c" strokeWidth="9" />
      <path d="M28 72A25 25 0 0 1 74 64" stroke="#f6e3ec" strokeWidth="9" />
      <path d="M41 77A12 12 0 0 1 61 72" stroke="#cf86ab" strokeWidth="8" />
    </g>
  ),
  olive: (
    <>
      <circle cx="50" cy="50" r="33" fill="#24131a" />
      <circle cx="50" cy="50" r="13" fill="#f3c767" />
      <path d="M29 42A24 24 0 0 1 43 28" fill="none" stroke="#6b4a57" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  mushroom: (
    <>
      <path d="M8 54C8 24 28 12 50 12S92 24 92 54C92 64 78 66 62 62V84Q50 94 38 84V62C22 66 8 64 8 54Z" fill="#f2e2c6" />
      <path d="M22 50Q50 28 78 50 64 56 60 54 50 46 40 54 36 56 22 50Z" fill="#a57c56" />
    </>
  ),
  tuna: (
    <>
      <path d="M12 56L30 22 68 14 90 42 78 78 40 88Z" fill="#dba489" />
      <path d="M26 58L44 30M44 74L66 26M62 78L80 44" stroke="#b87a60" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  mince: (
    <>
      <path d="M20 40Q26 18 46 26 66 12 76 34 94 44 80 62 78 84 56 78 36 90 28 70 8 60 20 40Z" fill="#7d3a20" />
      <path d="M36 42h.1M58 38h.1M50 60h.1M68 58h.1" stroke="#a75a37" strokeWidth="13" strokeLinecap="round" />
    </>
  ),
  bacon: (
    <g fill="none" strokeLinecap="round">
      <path d="M12 58Q26 26 42 50T74 44 90 34" stroke="#b8342a" strokeWidth="27" />
      <path d="M12 58Q26 26 42 50T74 44 90 34" stroke="#f3c9a8" strokeWidth="7" />
    </g>
  ),
  sobrassada: (
    <>
      <path d="M16 46Q22 20 48 22 76 12 84 40 96 66 68 76 44 92 26 74 8 66 16 46Z" fill="#d8461f" />
      <path d="M38 42h.1M62 38h.1M52 62h.1" stroke="#f08a4a" strokeWidth="11" strokeLinecap="round" />
    </>
  ),
  parmesan: (
    <>
      <path d="M8 66L58 14 92 46 40 84Z" fill="#fff0bf" />
      <path d="M24 66L60 30" stroke="#e8cb7d" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  ham: (
    <>
      <path d="M10 62Q14 24 44 30 60 8 84 26 98 50 76 62 70 88 42 78 16 88 10 62Z" fill="#b22f41" />
      <path d="M22 60Q36 40 48 54T80 38" fill="none" stroke="#f4c6bd" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  blackSausage: (
    <>
      <circle cx="50" cy="50" r="38" fill="#34151b" />
      <path d="M36 38h.1M60 34h.1M48 56h.1M66 58h.1M36 66h.1" stroke="#8d5b5b" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  egg: (
    <>
      <path d="M12 48Q10 18 42 20 62 4 80 28 100 50 80 70 66 98 40 84 12 80 12 48Z" fill="#fffaf0" />
      <circle cx="50" cy="50" r="19" fill="#f5a81c" />
      <path d="M40 44A12 12 0 0 1 50 38" fill="none" stroke="#ffd778" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
} as const satisfies Record<string, ReactNode>;

export type Topping = keyof typeof toppingArt;
