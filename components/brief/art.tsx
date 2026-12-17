import type { ReactNode } from "react";
// Little drawn pictures for options, so ideas can be seen before they are read.
// Each one is a tiny phone-store sketch in warm cream, cocoa and ink. They are decorative: the option's words carry the meaning.

const paper = "#f6f1ec";
const sand = "#e6d6ca";
const cocoa = "#8b7d75";
const ink = "#1b1715";

function Frame({ children }: { children: ReactNode }) {
  return <svg className="brief-art" viewBox="0 0 120 84" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="118" height="82" rx="10" fill={paper} />
    {children}
  </svg>;
}

const bar = (y: number, w: number, x = 14, fill = cocoa, h = 3) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;

const sketches: Record<string, ReactNode> = {
  "hero-photo": <>
    <rect x="8" y="8" width="104" height="68" rx="6" fill={sand} />
    <circle cx="60" cy="30" r="9" fill={cocoa} opacity=".55" /><path d="M44 76c2-18 8-28 16-28s14 10 16 28z" fill={cocoa} opacity=".55" />
    {bar(58, 44, 38, ink, 4)}
  </>,
  "hero-slides": <>
    <rect x="8" y="8" width="70" height="68" rx="6" fill={sand} /><rect x="82" y="14" width="30" height="56" rx="5" fill={sand} opacity=".6" />
    <path d="M30 76c2-16 6-24 13-24s11 8 13 24z" fill={cocoa} opacity=".55" /><circle cx="43" cy="38" r="7" fill={cocoa} opacity=".55" />
    <circle cx="36" cy="70" r="2" fill={ink} /><circle cx="43" cy="70" r="2" fill={cocoa} /><circle cx="50" cy="70" r="2" fill={cocoa} />
  </>,
  "hero-video": <>
    <rect x="8" y="8" width="104" height="68" rx="6" fill={ink} />
    <circle cx="60" cy="42" r="14" fill={paper} opacity=".95" /><path d="M56 35v14l12-7z" fill={ink} />
  </>,
  "cat-tiles": <>
    {[[10, 10], [62, 10], [10, 46], [62, 46]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="48" height="30" rx="5" fill={sand} />{bar(y + 22, 22, x + 6, ink, 3)}</g>)}
  </>,
  "cat-row": <>
    {[10, 38, 66, 94].map(x => <g key={x}><circle cx={x + 8} cy="34" r="11" fill={sand} />{bar(50, 16, x, cocoa, 3)}</g>)}
  </>,
  "notes-bar": <>
    <rect x="1" y="1" width="118" height="14" rx="6" fill={ink} />{bar(7, 70, 25, paper, 2.5)}
    <rect x="8" y="22" width="104" height="54" rx="6" fill={sand} />
  </>,
  search: <>
    <rect x="10" y="12" width="100" height="18" rx="9" fill="#fff" stroke={sand} strokeWidth="2" />
    <circle cx="96" cy="21" r="4" fill="none" stroke={ink} strokeWidth="2" /><path d="m99 24 4 4" stroke={ink} strokeWidth="2" strokeLinecap="round" />
    {bar(20, 34, 20, cocoa, 2.5)}
    {[[10, 38], [62, 38]].map(([x, y]) => <rect key={x} x={x} y={y} width="48" height="38" rx="5" fill={sand} />)}
  </>,
  heart: <>
    <rect x="24" y="8" width="72" height="68" rx="6" fill={sand} />
    <path d="M78 18c3-4 9-3 9 2 0 4-9 10-9 10s-9-6-9-10c0-5 6-6 9-2z" fill="#c4574b" />
    {bar(62, 30, 34, ink, 4)}{bar(70, 18, 34, cocoa, 3)}
  </>,
  sets: <>
    <rect x="8" y="8" width="104" height="68" rx="6" fill={sand} />
    <rect x="28" y="20" width="22" height="22" rx="4" fill={cocoa} /><rect x="26" y="44" width="26" height="26" rx="4" fill={cocoa} />
    <rect x="70" y="20" width="22" height="22" rx="4" fill={ink} opacity=".8" /><rect x="68" y="44" width="26" height="26" rx="4" fill={ink} opacity=".8" />
  </>,
  stories: <>
    <rect x="10" y="10" width="44" height="64" rx="5" fill={sand} />
    {bar(16, 46, 62, ink, 4)}{bar(26, 40, 62)}{bar(34, 44, 62)}{bar(42, 30, 62)}{bar(56, 26, 62, ink, 3)}
  </>,
  newsletter: <>
    <rect x="8" y="16" width="104" height="52" rx="6" fill={ink} />
    {bar(28, 56, 32, paper, 4)}{bar(37, 40, 40, sand, 2.5)}
    <rect x="38" y="47" width="44" height="12" rx="6" fill={paper} />
  </>,
  "free-delivery": <>
    <rect x="22" y="30" width="42" height="28" rx="4" fill={cocoa} /><path d="M64 38h16l10 10v10H64z" fill={ink} />
    <circle cx="36" cy="60" r="6" fill={ink} stroke={paper} strokeWidth="2" /><circle cx="80" cy="60" r="6" fill={ink} stroke={paper} strokeWidth="2" />
    {bar(18, 50, 26, ink, 4)}
  </>,
  "sizes-letters": <>
    {["XS", "S", "M", "L", "XL"].map((size, i) => <g key={size}><rect x={10 + i * 21} y="30" width="18" height="18" rx="4" fill={size === "M" ? ink : "#fff"} stroke={sand} strokeWidth="1.5" />
      <text x={19 + i * 21} y="42.5" textAnchor="middle" fontSize="7" fontFamily="Arial" fill={size === "M" ? paper : ink}>{size}</text></g>)}
    <path d="M73 33 88 45" stroke={cocoa} strokeWidth="1.3" />
  </>,
  "sizes-numbers": <>
    {["6", "8", "10", "12", "14"].map((size, i) => <g key={size}><rect x={10 + i * 21} y="30" width="18" height="18" rx="9" fill={size === "10" ? ink : "#fff"} stroke={sand} strokeWidth="1.5" />
      <text x={19 + i * 21} y="42.5" textAnchor="middle" fontSize="7" fontFamily="Arial" fill={size === "10" ? paper : ink}>{size}</text></g>)}
  </>,
  "low-stock": <>
    <rect x="10" y="10" width="44" height="64" rx="5" fill={sand} />
    {bar(18, 40, 62, ink, 4)}
    <rect x="62" y="30" width="46" height="14" rx="7" fill="#f3d9cf" />{bar(35.5, 30, 70, "#9a4a3a", 3)}
  </>,
  reviews: <>
    {[0, 1, 2, 3, 4].map(i => <path key={i} transform={`translate(${24 + i * 15} 20)`} d="M6 0l1.8 4 4.2.4-3.2 2.8 1 4.2L6 9.2 2.2 11.4l1-4.2L0 4.4 4.2 4z" fill="#c99a3d" />)}
    {bar(42, 70, 24, ink, 3)}{bar(50, 56, 24)}{bar(58, 62, 24)}
  </>,
  drawer: <>
    <rect x="8" y="8" width="60" height="68" rx="6" fill={sand} />
    <rect x="52" y="4" width="64" height="76" rx="6" fill="#fff" stroke={sand} strokeWidth="1.5" />
    <rect x="58" y="12" width="16" height="20" rx="3" fill={sand} />{bar(16, 28, 78, ink, 3)}{bar(24, 18, 78)}
    <rect x="58" y="38" width="16" height="20" rx="3" fill={sand} />{bar(42, 28, 78, ink, 3)}{bar(50, 18, 78)}
    <rect x="58" y="64" width="52" height="10" rx="5" fill={ink} />
  </>,
  gallery: <>
    <rect x="22" y="6" width="76" height="56" rx="5" fill={sand} />
    {[22, 42, 62, 82].map(x => <rect key={x} x={x} y="66" width="16" height="12" rx="3" fill={x === 22 ? cocoa : sand} />)}
  </>,
  "one-page": <>
    <rect x="34" y="6" width="52" height="72" rx="6" fill="#fff" stroke={sand} strokeWidth="1.5" />
    {bar(14, 30, 42, ink, 3)}{[24, 34, 44].map(y => <rect key={y} x="42" y={y} width="36" height="7" rx="2" fill={sand} />)}
    <rect x="42" y="62" width="36" height="9" rx="4.5" fill={ink} />
  </>,
};

export function Art({ kind }: { kind: string }) {
  const sketch = sketches[kind];
  return sketch ? <Frame>{sketch}</Frame> : null;
}
