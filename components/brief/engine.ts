// The questionnaire engine behind ntombii.tech/start. A flow is a list of sections and one-screen steps.
// Flows live in ./flows; the form, the WhatsApp message, the saved brief and the dashboard all read from them.
import type { IllustrationKind } from "../content-illustration";

export type Option = {
  label: string;
  detail?: string;
  /** Colour chips drawn inside the option, for palette questions. */
  swatch?: string[];
  /** A font stack used to draw a sample word, for lettering questions. */
  sample?: { font: string; weight?: number; upper?: boolean; italic?: boolean };
  /** A small drawn picture of the idea (see components/brief/art.tsx). */
  art?: string;
  /** A short fun reply shown once this option is picked. */
  cheer?: string;
};
export type Answers = Record<string, string | string[]>;
export type Section = { id: string; title: string; blurb: string; icon: IllustrationKind };

type Base = {
  id: string;
  /** Short name used in the summary, the WhatsApp message and the dashboard. */
  label: string;
  section: string;
  question: string | ((answers: Answers) => string);
  optional?: boolean;
  /** Only ask this step when the earlier answers call for it. */
  when?: (answers: Answers) => boolean;
  note?: string;
  /** A picture shown above the options, such as a screen from the proposal. Tap to see it full size. */
  media?: Media;
  /** A link to open in a new tab, such as a reference store. */
  link?: { href: string; label: string };
  /** Show the live mini store under this question. */
  preview?: boolean;
  /** A short line under the question in a different voice, often a joke. */
  aside?: string;
};

export type Media = { src: string; alt: string; width: number; height: number; frame: "phone" | "wide" | "logo"; caption?: string };

/** A small text field under the options, kept under `${id}_extra`. */
export type Extra = { label: string; placeholder: string; showWhen?: (answers: Answers) => boolean; required?: boolean; long?: boolean };

export type Step =
  | (Base & { kind: "text"; placeholder: string; inputMode?: "text" | "url"; autoComplete?: string; skipLabel?: string })
  | (Base & { kind: "longtext"; placeholder: string })
  | (Base & { kind: "single"; options: Option[]; extra?: Extra; layout?: "versus" | "react" })
  | (Base & { kind: "scale"; stops: Option[] })
  | (Base & { kind: "multi"; options: Option[]; max?: number; exclusive?: string; extra?: Extra })
  | (Base & { kind: "links"; max: number; placeholder: string })
  | (Base & { kind: "uploads"; max: number })
  | (Base & { kind: "contact" });

export type Flow = {
  id: string;
  storageKey: string;
  /** The page people open, used in the WhatsApp message. */
  path: string;
  intro: { title: string; lead: string; start: string; logo?: { src: string; alt: string; width: number; height: number } };
  sections: Section[];
  steps: Step[];
  /** First line of the WhatsApp message. */
  messageIntro: (answers: Answers) => string;
  sheetTitle: (answers: Answers) => string;
  /** Turns on the mood board and live store preview. */
  board?: Board;
  sheetNote?: string;
  reviewNote: string;
  consent: string;
  sent: { title: string; lead: string };
};

/** What the mood board and mini store read from the answers. */
export type Board = {
  title: string;
  brand: string;
  /** Answer ids that feed the mini store. */
  colours: string;
  lettering: string;
  headline?: { id: string; fallback: string };
  categories?: string;
  words?: string;
  /** Multi-choice steps whose picks show as chips on the board. */
  chips?: string[];
  /** Steps whose loved answers pin their picture on the board. */
  loves: string[];
  love: string;
  products: { name: string; price: string }[];
  topBar: string;
  fallbackSwatch: string[];
  fallbackFont: string;
};

export const limits = { uploads: 6, uploadBytes: 1_500_000, totalBytes: 4_000_000, links: 5, payloadBytes: 60_000 };

export const firstName = (answers: Answers) => String(answers.name ?? "").trim().split(/\s+/)[0] ?? "";
export const picked = (answers: Answers, id: string, value: string) => {
  const answer = answers[id];
  return Array.isArray(answer) ? answer.includes(value) : answer === value;
};

export function questionText(step: Step, answers: Answers) {
  return typeof step.question === "function" ? step.question(answers) : step.question;
}

export function activeSteps(flow: Flow, answers: Answers) {
  return flow.steps.filter(step => !step.when || step.when(answers));
}

/** Links typed by the visitor, cleaned and given https:// when they left it off. */
export function cleanLinks(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.map(item => String(item ?? "").trim()).filter(Boolean)
    .map(item => (/^https?:\/\//i.test(item) ? item : `https://${item.replace(/^\/+/, "")}`));
}

/** The answer as one line of text, or "" when nothing was given. */
export function answerText(step: Step, answers: Answers, uploads = 0) {
  if (step.kind === "contact") {
    return [answers.phone, answers.email].map(value => String(value ?? "").trim()).filter(Boolean).join(" · ");
  }
  if (step.kind === "uploads") return uploads ? `${uploads} ${uploads === 1 ? "picture" : "pictures"}` : "";
  if (step.kind === "links") return cleanLinks(answers[step.id]).join(", ");
  const raw = answers[step.id];
  let main = Array.isArray(raw) ? raw.join(", ") : String(raw ?? "").trim();
  if ((step.kind === "single" || step.kind === "multi") && step.extra && (!step.extra.showWhen || step.extra.showWhen(answers))) {
    const extra = String(answers[`${step.id}_extra`] ?? "").trim();
    if (extra) main = main ? `${main} (${extra})` : extra;
  }
  return main;
}

export function isAnswered(step: Step, answers: Answers, uploads = 0) {
  if (step.kind === "contact") return phoneLooksValid(String(answers.phone ?? ""));
  if (step.kind === "uploads") return uploads > 0;
  if (step.kind === "links") return cleanLinks(answers[step.id]).length > 0;
  const raw = answers[step.id];
  const main = step.kind === "multi" ? Array.isArray(raw) && raw.length > 0 : String(raw ?? "").trim().length > 0;
  if (main && (step.kind === "single" || step.kind === "multi") && step.extra?.required && (!step.extra.showWhen || step.extra.showWhen(answers))
    && !String(answers[`${step.id}_extra`] ?? "").trim()) return false;
  return main;
}

export function phoneLooksValid(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

/** Rough minutes left: taps are quick, typing takes longer. */
export function minutesLeft(steps: Step[]) {
  const seconds = steps.reduce((total, step) => total + (step.kind === "single" || step.kind === "multi" || step.kind === "scale" ? 9 : step.kind === "uploads" ? 30 : 22), 0);
  return Math.max(1, Math.round(seconds / 60));
}

export function briefMessage(flow: Flow, answers: Answers, uploads = 0, saved = false) {
  const lines = [flow.messageIntro(answers)];
  if (saved) lines.push("I’ve also sent it through the form" + (uploads ? `, with ${uploads} ${uploads === 1 ? "picture" : "pictures"}.` : "."));
  else if (uploads) lines.push(`I have ${uploads} ${uploads === 1 ? "picture" : "pictures"} to send you here too.`);
  let section = "";
  for (const step of activeSteps(flow, answers)) {
    if (step.kind === "uploads") continue;
    const value = answerText(step, answers);
    if (!value) continue;
    if (step.section !== section) {
      section = step.section;
      lines.push("", `*${flow.sections.find(item => item.id === section)?.title ?? section}*`);
    }
    lines.push(`${step.label}: ${value}`);
  }
  return lines.join("\n");
}

/** Keeps only answers the flow asks for, so stored briefs stay small and predictable. */
export function cleanAnswers(flow: Flow, input: unknown): Answers {
  const source = input && typeof input === "object" ? input as Record<string, unknown> : {};
  const allowed = new Set<string>(["phone", "email"]);
  for (const step of flow.steps) { allowed.add(step.id); allowed.add(`${step.id}_extra`); }
  const result: Answers = {};
  for (const [key, value] of Object.entries(source)) {
    if (!allowed.has(key)) continue;
    if (Array.isArray(value)) result[key] = value.slice(0, 20).map(item => String(item ?? "").slice(0, 300));
    else if (value !== undefined && value !== null) result[key] = String(value).slice(0, 1200);
  }
  return result;
}
