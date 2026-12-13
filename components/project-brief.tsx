"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { trackQuoteHandoff } from "./analytics";
import {
  activeSteps, answerText, briefMessage, depositNote, isAnswered, phoneLooksValid, questionText,
  type Answers, type Step,
} from "./project-brief-questions";
import "./project-brief.css";

const storageKey = "ntombii-brief-v1";
const whatsappNumber = "27812360230";
type Phase = "intro" | "question" | "review" | "sent";
type Saved = { answers: Answers; index: number; phase: Phase };

function Arrow({ back = false }: { back?: boolean }) {
  return <svg className={`brief-arrow${back ? " brief-arrow-back" : ""}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Tick() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* Fall back below. */ }
  try {
    const area = document.createElement("textarea");
    area.value = text; area.setAttribute("readonly", ""); area.style.position = "fixed"; area.style.opacity = "0";
    document.body.appendChild(area); area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch { return false; }
}

export function ProjectBrief() {
  const [answers, setAnswers] = useState<Answers>({});
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [returnToReview, setReturnToReview] = useState(false);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const advanceTimer = useRef<number | undefined>(undefined);

  const list = useMemo(() => activeSteps(answers), [answers]);
  const step: Step | undefined = list[Math.min(index, list.length - 1)];
  const message = useMemo(() => briefMessage(answers), [answers]);
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const progress = phase === "intro" ? 0 : phase === "question" ? index / list.length : 1;

  // Answers stay on this device until the visitor sends them.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return;
      const data = JSON.parse(raw) as Saved;
      if (data && typeof data.answers === "object" && Object.keys(data.answers).length) setSaved(data);
    } catch { /* storage blocked or old data */ }
  }, []);
  useEffect(() => {
    if (phase !== "question" && phase !== "review") return;
    try { window.localStorage.setItem(storageKey, JSON.stringify({ answers, index, phase })); } catch { /* storage blocked */ }
  }, [answers, index, phase]);
  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  // Move focus to the new question so keyboards and screen readers follow along.
  useEffect(() => {
    if (phase === "intro") return;
    const field = document.querySelector<HTMLElement>("[data-brief-autofocus]");
    const target = field && window.matchMedia("(min-width: 761px)").matches ? field : headingRef.current;
    target?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [phase, index]);

  function update(id: string, value: string | string[]) {
    setError("");
    setAnswers(current => ({ ...current, [id]: value }));
  }

  function begin(fresh: boolean) {
    if (!fresh && saved) {
      setAnswers(saved.answers);
      setIndex(saved.phase === "review" ? 0 : saved.index);
      setPhase(saved.phase === "review" ? "review" : "question");
    } else {
      setAnswers({}); setIndex(0); setPhase("question");
      try { window.localStorage.removeItem(storageKey); } catch { /* storage blocked */ }
    }
    setSaved(null); setDirection("forward");
  }

  function next(from = answers) {
    window.clearTimeout(advanceTimer.current);
    const current = activeSteps(from);
    const here = current[Math.min(index, current.length - 1)];
    if (here && !here.optional && !isAnswered(here, from)) {
      setError(here.kind === "contact" ? "Add a number I can WhatsApp or call." : here.kind === "text" || here.kind === "longtext" ? "Type an answer to carry on." : "Choose an option to carry on.");
      return;
    }
    if (here?.kind === "contact") {
      const email = String(from.email ?? "").trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Check the email address."); return; }
    }
    setError(""); setDirection("forward");
    if (returnToReview || index >= current.length - 1) { setReturnToReview(false); setPhase("review"); return; }
    setIndex(index + 1);
  }

  function back() {
    window.clearTimeout(advanceTimer.current);
    setError(""); setDirection("back");
    if (phase === "review") { setIndex(list.length - 1); setPhase("question"); return; }
    if (index === 0) { setSaved({ answers, index: 0, phase: "question" }); setPhase("intro"); return; }
    setIndex(index - 1);
  }

  function skip() {
    if (!step) return;
    const cleared = { ...answers, [step.id]: step.kind === "multi" ? [] : "" };
    setAnswers(cleared);
    setError(""); setDirection("forward");
    if (returnToReview || index >= list.length - 1) { setReturnToReview(false); setPhase("review"); return; }
    setIndex(index + 1);
  }

  function choose(option: string) {
    if (!step) return;
    if (step.kind === "single") {
      const nextAnswers = { ...answers, [step.id]: option };
      setAnswers(nextAnswers); setError("");
      // Without a follow-up field, a choice moves straight on, like turning a page.
      if (!step.extra) {
        window.clearTimeout(advanceTimer.current);
        advanceTimer.current = window.setTimeout(() => next(nextAnswers), 320);
      }
      return;
    }
    if (step.kind === "multi") {
      const current = Array.isArray(answers[step.id]) ? answers[step.id] as string[] : [];
      let chosen: string[];
      if (current.includes(option)) chosen = current.filter(item => item !== option);
      else if (option === step.exclusive) chosen = [option];
      else {
        chosen = [...current.filter(item => item !== step.exclusive), option];
        if (step.max && chosen.length > step.max) chosen = chosen.slice(chosen.length - step.max);
      }
      update(step.id, chosen);
    }
  }

  function edit(id: string) {
    const target = list.findIndex(item => item.id === id);
    if (target < 0) return;
    setDirection("back"); setIndex(target); setReturnToReview(true); setPhase("question");
  }

  function sent() {
    trackQuoteHandoff("project_brief");
    setPhase("sent");
    try { window.localStorage.removeItem(storageKey); } catch { /* storage blocked */ }
  }

  async function copy() {
    const ok = await copyText(message);
    setCopied(ok);
    if (!ok) setError("Your phone blocked copying. Use the WhatsApp button instead.");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    next();
  }

  const filled = list.filter(item => answerText(item, answers));
  const business = String(answers.business ?? "").trim();

  return <div className="project-brief" data-phase={phase}>
    <div className="brief-progress" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
    <header className="brief-top">
      <Link href="/" className="brief-logo" aria-label="Ntombii Tech home"><img src="/brand/ntombii-logo-light.svg" width="1200" height="200" alt="Ntombii Tech" /></Link>
      {phase === "question" && <span className="brief-count">{index + 1} of {list.length}</span>}
      <Link href="/" className="brief-exit" aria-label="Leave the questions and go to the website">×</Link>
    </header>

    <main id="main" className="brief-stage">
      <div className="brief-main">
        {phase === "intro" && <section className="brief-step brief-intro" data-direction={direction}>
          <div className="brief-person"><img src="/images/sabelo-portrait-420.webp" alt="" width={56} height={56} /><span>Sabelo<br /><small>Ntombii Tech</small></span></div>
          <h1 tabIndex={-1} ref={headingRef}>Let’s plan your website.</h1>
          <p>{list.length} quick questions, about 3 minutes. Your answers come to me on WhatsApp, and I’ll reply with a plan and a quote.</p>
          <div className="brief-intro-actions">
            {saved ? <>
              <button type="button" className="brief-primary" onClick={() => begin(false)}>Continue where you left off <Arrow /></button>
              <button type="button" className="brief-ghost" onClick={() => begin(true)}>Start over</button>
            </> : <button type="button" className="brief-primary" onClick={() => begin(true)}>Let’s start <Arrow /></button>}
          </div>
        </section>}

        {phase === "question" && step && <form key={step.id} className="brief-screen" onSubmit={submit} noValidate>
          <div className="brief-step" data-direction={direction}>
          <h1 id={`q-${step.id}`} tabIndex={-1} ref={headingRef}>{questionText(step, answers)}</h1>
          {step.note && <p className="brief-note">{step.note}</p>}
          <QuestionField step={step} answers={answers} update={update} choose={choose} />
          {error && <p className="brief-error" role="alert">{error}</p>}
          </div>
          <div className="brief-actions">
            <button type="button" className="brief-back" onClick={back} aria-label="Previous question"><Arrow back /></button>
            {step.optional && !isAnswered(step, answers) && !String(answers[`${step.id}_extra`] ?? "").trim()
              ? <button type="button" className="brief-primary" onClick={skip}>{step.kind === "text" && step.skipLabel ? step.skipLabel : "Skip"} <Arrow /></button>
              : <button type="submit" className="brief-primary">{returnToReview ? "Save" : index >= list.length - 1 ? "Review my answers" : "Continue"} <Arrow /></button>}
          </div>
        </form>}

        {phase === "review" && <section className="brief-screen brief-review">
          <div className="brief-step" data-direction={direction}>
          <h1 tabIndex={-1} ref={headingRef}>Here’s your brief{answers.name ? `, ${String(answers.name).trim().split(/\s+/)[0]}` : ""}.</h1>
          <p className="brief-note">Check it, then send it to me on WhatsApp. You’ll see the message before it goes.</p>
          <dl className="brief-summary">
            {list.map(item => {
              const value = answerText(item, answers);
              return <div key={item.id}>
                <dt>{item.label}</dt>
                <dd>{value || <span className="brief-empty">Skipped</span>}</dd>
                <button type="button" onClick={() => edit(item.id)} aria-label={`Change ${item.label.toLowerCase()}`}>Change</button>
              </div>;
            })}
          </dl>
          <p className="brief-consent">By sending, you agree that Ntombii Tech may use these answers to reply to you and prepare a quote. <Link href="/privacy">Privacy policy</Link></p>
          {error && <p className="brief-error" role="alert">{error}</p>}
          </div>
          <div className="brief-actions brief-actions-review">
            <button type="button" className="brief-back" onClick={back} aria-label="Previous question"><Arrow back /></button>
            <a className="brief-primary brief-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer" onClick={sent}>Send on WhatsApp <Arrow /></a>
          </div>
          <button type="button" className="brief-ghost brief-copy" onClick={copy}>{copied ? "Copied" : "Copy my answers"}</button>
          <p className="sr-only" role="status">{copied ? "Your answers are copied." : ""}</p>
        </section>}

        {phase === "sent" && <section className="brief-step brief-sent" data-direction="forward">
          <span className="brief-sent-mark" aria-hidden="true"><Tick /></span>
          <h1 tabIndex={-1} ref={headingRef}>Almost there. Tap Send in WhatsApp.</h1>
          <p>Once your brief reaches me, I’ll reply on WhatsApp with next steps and a quote.</p>
          <div className="brief-intro-actions">
            <a className="brief-primary" href={whatsappHref} target="_blank" rel="noreferrer">Open WhatsApp again <Arrow /></a>
            <button type="button" className="brief-ghost" onClick={copy}>{copied ? "Copied" : "Copy my answers"}</button>
          </div>
          <p className="sr-only" role="status">{copied ? "Your answers are copied." : ""}</p>
          <Link className="brief-home" href="/work">See websites I’ve built</Link>
        </section>}
      </div>

      {(phase === "question" || phase === "review") && <aside className="brief-sheet" aria-label="Your brief so far">
        <div className="brief-sheet-paper">
          <h2>{business ? `${business}: website brief` : "Your website brief"}</h2>
          {filled.length ? <dl>
            {filled.map(item => <div key={item.id}><dt>{item.label}</dt><dd>{answerText(item, answers)}</dd></div>)}
          </dl> : <p className="brief-sheet-empty">Your answers will appear here.</p>}
          <p className="brief-sheet-terms">{depositNote}</p>
        </div>
      </aside>}
    </main>
  </div>;
}

function QuestionField({ step, answers, update, choose }: {
  step: Step; answers: Answers;
  update: (id: string, value: string | string[]) => void;
  choose: (option: string) => void;
}) {
  const labelledBy = `q-${step.id}`;
  if (step.kind === "text") {
    return <input className="brief-input" data-brief-autofocus aria-labelledby={labelledBy} value={String(answers[step.id] ?? "")}
      onChange={event => update(step.id, event.target.value)} placeholder={step.placeholder} autoComplete={step.autoComplete ?? "off"}
      inputMode={step.inputMode} maxLength={120} enterKeyHint="next" />;
  }
  if (step.kind === "longtext") {
    return <textarea className="brief-input brief-textarea" data-brief-autofocus aria-labelledby={labelledBy} value={String(answers[step.id] ?? "")}
      onChange={event => update(step.id, event.target.value)} placeholder={step.placeholder} rows={4} maxLength={700} />;
  }
  if (step.kind === "contact") {
    const phone = String(answers.phone ?? "");
    return <div className="brief-fields">
      <label className="brief-field">WhatsApp number
        <input className="brief-input" data-brief-autofocus type="tel" inputMode="tel" autoComplete="tel" value={phone} maxLength={20}
          onChange={event => update("phone", event.target.value)} placeholder="082 123 4567" aria-invalid={phone.length > 3 && !phoneLooksValid(phone)} />
      </label>
      <label className="brief-field">Email <span>(optional)</span>
        <input className="brief-input" type="email" inputMode="email" autoComplete="email" value={String(answers.email ?? "")} maxLength={120}
          onChange={event => update("email", event.target.value)} placeholder="you@business.co.za" />
      </label>
    </div>;
  }
  const value = answers[step.id];
  const isChosen = (label: string) => Array.isArray(value) ? value.includes(label) : value === label;
  const multi = step.kind === "multi";
  const showExtra = step.extra && (!step.extra.showWhen || step.extra.showWhen(answers));
  return <>
    <div className={`brief-options${step.options.length > 6 ? " brief-options-grid" : ""}`} role="group" aria-labelledby={labelledBy}>
      {step.options.map(option => {
        const chosen = isChosen(option.label);
        return <button type="button" key={option.label} className="brief-option" aria-pressed={chosen} data-multi={multi ? "true" : undefined}
          onClick={() => choose(option.label)}>
          <span className="brief-option-text">{option.label}{option.detail && <small>{option.detail}</small>}</span>
          <span className="brief-option-check" aria-hidden="true"><Tick /></span>
        </button>;
      })}
    </div>
    {step.extra && showExtra && <label className="brief-field brief-extra">{step.extra.label}
      <input className="brief-input brief-input-small" value={String(answers[`${step.id}_extra`] ?? "")} maxLength={160}
        onChange={event => update(`${step.id}_extra`, event.target.value)} placeholder={step.extra.placeholder} enterKeyHint="next" />
    </label>}
  </>;
}
