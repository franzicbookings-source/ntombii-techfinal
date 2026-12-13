// The questions behind ntombii.tech/start. Each step is one screen.
// Edit wording, options or order here; the form and the WhatsApp summary follow.

export type Option = { label: string; detail?: string };
export type Answers = Record<string, string | string[]>;

type Base = {
  id: string;
  /** Short name used in the summary and the WhatsApp message. */
  label: string;
  group: "You" | "Project" | "Timing and budget" | "Contact";
  question: string | ((answers: Answers) => string);
  optional?: boolean;
  /** Only ask this step when the earlier answers call for it. */
  when?: (answers: Answers) => boolean;
  note?: string;
};

export type Step =
  | (Base & { kind: "text"; placeholder: string; inputMode?: "text" | "url"; autoComplete?: string; skipLabel?: string })
  | (Base & { kind: "longtext"; placeholder: string })
  | (Base & { kind: "single"; options: Option[]; extra?: Extra })
  | (Base & { kind: "multi"; options: Option[]; max?: number; exclusive?: string; extra?: Extra })
  | (Base & { kind: "contact" });

/** A small text field under the options, kept under `${id}_extra`. */
export type Extra = { label: string; placeholder: string; showWhen?: (answers: Answers) => boolean };

const firstName = (answers: Answers) => String(answers.name ?? "").trim().split(/\s+/)[0] ?? "";
const picked = (answers: Answers, id: string, value: string) => {
  const answer = answers[id];
  return Array.isArray(answer) ? answer.includes(value) : answer === value;
};

export const depositNote = "A 20% deposit starts the work. You pay the balance once-off, or monthly from R1,000 a month.";

export const steps: Step[] = [
  { id: "name", label: "Name", group: "You", kind: "text", question: "First things first. What’s your name?", placeholder: "Your name", autoComplete: "name" },
  {
    id: "business", label: "Business", group: "You", kind: "text", optional: true, skipLabel: "No name yet",
    question: answers => firstName(answers) ? `Nice to meet you, ${firstName(answers)}. What’s your business called?` : "What’s your business called?",
    placeholder: "Business name", autoComplete: "organization",
  },
  {
    id: "industry", label: "Industry", group: "You", kind: "single", question: "What kind of business is it?",
    options: [
      { label: "Shop or retail" }, { label: "Food and catering" }, { label: "Beauty and wellness" },
      { label: "Construction and trades" }, { label: "Security" }, { label: "Professional services" },
      { label: "Events and entertainment" }, { label: "Non-profit or community" }, { label: "Something else" },
    ],
    extra: { label: "In one line, what do you do?", placeholder: "We cater weddings and funerals in Newcastle" },
  },
  {
    id: "location", label: "Location", group: "You", kind: "single", question: "Where is the business based?",
    options: [
      { label: "Newcastle" }, { label: "Osizweni or Madadeni" }, { label: "Elsewhere in KZN" },
      { label: "Pretoria or Centurion" }, { label: "Elsewhere in South Africa" },
    ],
    extra: { label: "Town or area", placeholder: "Town or area" },
  },
  {
    id: "type", label: "Building", group: "Project", kind: "single", question: "What are we building?",
    options: [
      { label: "Business website", detail: "Pages about your business and services" },
      { label: "Online store", detail: "Sell products and take payments" },
      { label: "Landing page", detail: "One page for a campaign, event or launch" },
      { label: "Redesign", detail: "Improve the website you already have" },
      { label: "Web app or dashboard", detail: "A custom system for your business" },
      { label: "Not sure yet", detail: "We’ll work it out together" },
    ],
  },
  {
    id: "goals", label: "Goals", group: "Project", kind: "multi", max: 3, question: "What must the website do for you?", note: "Pick up to three.",
    options: [
      { label: "Bring in enquiries on WhatsApp" }, { label: "Sell products online" }, { label: "Take bookings" },
      { label: "Make us look professional" }, { label: "Show off our work" }, { label: "Share news and events" },
      { label: "Show up on Google" },
    ],
  },
  {
    id: "products", label: "Products", group: "Project", kind: "single", question: "How many products will you sell?",
    when: answers => picked(answers, "type", "Online store") || picked(answers, "goals", "Sell products online"),
    options: [{ label: "1 to 10" }, { label: "11 to 50" }, { label: "51 to 200" }, { label: "More than 200" }],
    extra: { label: "What do you sell?", placeholder: "Women’s clothing, sizes S to XXL" },
  },
  {
    id: "features", label: "Features", group: "Project", kind: "multi", optional: true, question: "Which of these do you need?",
    options: [
      { label: "WhatsApp chat button" }, { label: "Online payments" }, { label: "Bookings or appointments" },
      { label: "Photo gallery" }, { label: "Blog or news" }, { label: "Contact form" },
      { label: "Editor to update it myself" }, { label: "Google Maps location" }, { label: "isiZulu and English" },
    ],
    extra: { label: "Anything else?", placeholder: "Something not on the list" },
  },
  {
    id: "assets", label: "Already have", group: "Project", kind: "multi", exclusive: "Nothing yet", question: "What do you already have?",
    options: [
      { label: "A domain name", detail: "Like yourbusiness.co.za" }, { label: "A current website" }, { label: "A logo" },
      { label: "Brand colours" }, { label: "Good photos" }, { label: "Nothing yet" },
    ],
    extra: {
      label: "Your website or domain", placeholder: "yourbusiness.co.za",
      showWhen: answers => picked(answers, "assets", "A current website") || picked(answers, "assets", "A domain name"),
    },
  },
  {
    id: "content", label: "Words and photos", group: "Project", kind: "single", question: "Who’s handling the words and photos?",
    options: [
      { label: "I have them ready" }, { label: "I have some of it" }, { label: "I need help with both" },
    ],
  },
  {
    id: "inspiration", label: "Sites they like", group: "Project", kind: "longtext", optional: true,
    question: "Any websites you love?", placeholder: "Paste a link or two and say what you like about them",
  },
  {
    id: "timeline", label: "Timeline", group: "Timing and budget", kind: "single", question: "When do you need it live?",
    options: [{ label: "As soon as possible" }, { label: "Within a month" }, { label: "In 1 to 3 months" }, { label: "No rush" }],
    extra: { label: "A date it must be live by (if any)", placeholder: "Launch event on 20 February" },
  },
  {
    id: "budget", label: "Budget", group: "Timing and budget", kind: "single", question: "What budget do you have in mind?", note: depositNote,
    options: [
      { label: "R2,500 to R3,500" }, { label: "R3,500 to R5,000" }, { label: "R5,000 to R10,000" },
      { label: "More than R10,000" }, { label: "Not sure yet", detail: "Help me choose" },
    ],
  },
  {
    id: "payment", label: "Paying", group: "Timing and budget", kind: "single", question: "How would you like to pay the balance?",
    options: [{ label: "Once-off" }, { label: "Monthly", detail: "From R1,000 a month" }, { label: "Let’s discuss" }],
  },
  {
    id: "source", label: "Found us through", group: "Contact", kind: "single", question: "How did you hear about Ntombii Tech?",
    options: [
      { label: "Google" }, { label: "Facebook" }, { label: "Instagram" }, { label: "TikTok" },
      { label: "A friend or client" }, { label: "A website you built" }, { label: "An event" }, { label: "Other" },
    ],
  },
  { id: "contact", label: "Contact", group: "Contact", kind: "contact", question: "Where can I reach you?" },
  {
    id: "notes", label: "Notes", group: "Contact", kind: "longtext", optional: true,
    question: "Anything else I should know?", placeholder: "Competitors, must-haves, worries, ideas",
  },
];

export function questionText(step: Step, answers: Answers) {
  return typeof step.question === "function" ? step.question(answers) : step.question;
}

export function activeSteps(answers: Answers) {
  return steps.filter(step => !step.when || step.when(answers));
}

/** The answer as one line of text, or "" when nothing was given. */
export function answerText(step: Step, answers: Answers) {
  if (step.kind === "contact") {
    return [answers.phone, answers.email].map(value => String(value ?? "").trim()).filter(Boolean).join(" · ");
  }
  const raw = answers[step.id];
  let main = Array.isArray(raw) ? raw.join(", ") : String(raw ?? "").trim();
  if ((step.kind === "single" || step.kind === "multi") && step.extra && (!step.extra.showWhen || step.extra.showWhen(answers))) {
    const extra = String(answers[`${step.id}_extra`] ?? "").trim();
    if (extra) main = main ? `${main} (${extra})` : extra;
  }
  return main;
}

export function isAnswered(step: Step, answers: Answers) {
  if (step.kind === "contact") return phoneLooksValid(String(answers.phone ?? ""));
  const raw = answers[step.id];
  if (step.kind === "multi") return Array.isArray(raw) && raw.length > 0;
  return String(raw ?? "").trim().length > 0;
}

export function phoneLooksValid(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export function briefMessage(answers: Answers) {
  const lines = ["Hi Sabelo, here’s my website brief from ntombii.tech/start."];
  let group = "";
  for (const step of activeSteps(answers)) {
    const value = answerText(step, answers);
    if (!value) continue;
    if (step.group !== group) { group = step.group; lines.push("", `*${group}*`); }
    lines.push(`${step.label}: ${value}`);
  }
  return lines.join("\n");
}
