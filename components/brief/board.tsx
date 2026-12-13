// The live mini store and the mood board that fill up as she answers.
// They only read the answers, so the brief works the same without them.
import type { CSSProperties } from "react";
import type { Answers, Flow, Option, Step } from "./engine";

const luminance = (hex: string) => {
  const value = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map(start => parseInt(value.slice(start, start + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function optionFor(flow: Flow, id: string, answers: Answers): Option | undefined {
  const step = flow.steps.find(item => item.id === id);
  const value = answers[id];
  if (!step || (step.kind !== "single" && step.kind !== "multi") || typeof value !== "string") return undefined;
  return step.options.find(option => option.label === value);
}

/** The colours and lettering she has picked so far, with the proposal's look as the starting point. */
export function boardLook(flow: Flow, answers: Answers) {
  const board = flow.board!;
  const swatch = optionFor(flow, board.colours, answers)?.swatch ?? board.fallbackSwatch;
  const sorted = [...swatch].sort((a, b) => luminance(b) - luminance(a));
  const sample = optionFor(flow, board.lettering, answers)?.sample;
  return {
    paper: sorted[0], soft: sorted[1] ?? sorted[0], accent: sorted[sorted.length - 2] ?? sorted[0], ink: sorted[sorted.length - 1],
    font: sample?.font ?? board.fallbackFont, weight: sample?.weight ?? 400, upper: sample?.upper ?? true, italic: sample?.italic ?? false,
    swatch,
  };
}

export function StorePreview({ flow, answers, compact = false, strip = false }: { flow: Flow; answers: Answers; compact?: boolean; strip?: boolean }) {
  const board = flow.board;
  if (!board) return null;
  const look = boardLook(flow, answers);
  const own = board.headline && answers[board.headline.id] === "Write my own" ? String(answers[`${board.headline.id}_extra`] ?? "").trim() : "";
  const headline = own || board.headline?.fallback || "";
  const picked = board.categories && Array.isArray(answers[board.categories]) ? (answers[board.categories] as string[]) : [];
  const categories = (picked.length ? picked : ["New in", "Dresses", "Sets"]).slice(0, 4);
  const style = {
    "--store-paper": look.paper, "--store-soft": look.soft, "--store-accent": look.accent, "--store-ink": look.ink,
    "--store-font": look.font, "--store-weight": look.weight, "--store-case": look.upper ? "uppercase" : "none", "--store-style": look.italic ? "italic" : "normal",
  } as CSSProperties;
  return <figure className={`store-preview${compact ? " store-preview-compact" : ""}${strip ? " store-preview-strip" : ""}`} style={style} aria-label={`A live sketch of the ${board.brand} store with your colours and lettering`}>
    <span className="store-preview-sweep" key={`${look.paper}${look.accent}${look.font}${look.weight}${headline}${categories.join()}`} aria-hidden="true" />
    <div className="store-preview-bar">{board.topBar}</div>
    <div className="store-preview-head"><span className="store-preview-menu" aria-hidden="true" /><b>{board.brand}</b><span className="store-preview-bag" aria-hidden="true" /></div>
    <div className="store-preview-hero"><span key={headline}>{headline}</span><i>Shop new in</i></div>
    <div className="store-preview-cats">{categories.map((item, i) => <span key={item} style={{ "--n": i } as CSSProperties}>{item}</span>)}</div>
    {!strip && <div className="store-preview-grid">
      {board.products.slice(0, compact ? 2 : 4).map(product => <div key={product.name}><span className="store-preview-photo" /><small>{product.name}</small><small>{product.price}</small></div>)}
    </div>}
  </figure>;
}

type Pin = { key: string; kind: "word" | "chip" | "screen"; text: string; src?: string };

/** Everything worth pinning: her brand words, the features she wants and the screens she loved. */
export function boardPins(flow: Flow, steps: Step[], answers: Answers): Pin[] {
  const board = flow.board;
  if (!board) return [];
  const pins: Pin[] = [];
  const words = board.words ? answers[board.words] : undefined;
  if (Array.isArray(words)) words.forEach(word => pins.push({ key: `w-${word}`, kind: "word", text: word }));
  for (const id of board.chips ?? []) {
    const value = answers[id];
    if (Array.isArray(value)) value.filter(item => !/^none|^not /i.test(item)).forEach(item => pins.push({ key: `c-${id}-${item}`, kind: "chip", text: item }));
  }
  for (const id of board.loves) {
    const step = steps.find(item => item.id === id);
    if (step?.media && answers[id] === board.love) pins.push({ key: `s-${id}`, kind: "screen", text: step.label, src: step.media.src });
  }
  return pins;
}

export function MoodBoard({ flow, steps, answers }: { flow: Flow; steps: Step[]; answers: Answers }) {
  const board = flow.board;
  if (!board) return null;
  const pins = boardPins(flow, steps, answers);
  const look = boardLook(flow, answers);
  const tilt = (index: number) => ({ "--tilt": `${((index * 37) % 7) - 3}deg` }) as CSSProperties;
  return <div className="mood-board">
    <h2>{board.title}</h2>
    <StorePreview flow={flow} answers={answers} />
    <div className="mood-swatch" aria-label="Your colours">{look.swatch.map(colour => <i key={colour} style={{ background: colour }} />)}</div>
    {pins.length ? <ul className="mood-pins" aria-label="Pinned so far">
      {pins.map((pin, index) => <li key={pin.key} data-kind={pin.kind} style={tilt(index)}>
        {pin.src ? <><img src={pin.src} alt="" loading="lazy" /><span>{pin.text}</span></> : pin.text}
      </li>)}
    </ul> : <p className="mood-empty">Pick, love and react, and your board fills up here.</p>}
  </div>;
}
