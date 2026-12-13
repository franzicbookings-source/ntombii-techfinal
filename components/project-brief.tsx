"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { trackQuoteHandoff } from "./analytics";
import { ContentIllustration } from "./content-illustration";
import {
  activeSteps, answerText, briefMessage, firstName, isAnswered, limits, minutesLeft, phoneLooksValid, questionText,
  type Answers, type Flow, type Step,
} from "./brief/engine";
import { flows } from "./brief/flows";
import { generalFlow } from "./brief/flows/general";
import "./project-brief.css";

const whatsappNumber = "27812360230";
type Phase = "intro" | "chapter" | "question" | "review" | "sent";
type Saved = { answers: Answers; index: number; phase: Phase };
type Picture = { key: string; blob: Blob; url: string; name: string };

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

/** Phone screenshots are huge. Shrink them to a sharp 1600px JPEG before they leave the phone. */
async function shrinkImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("No canvas");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  for (const quality of [0.82, 0.7, 0.55]) {
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/jpeg", quality));
    if (blob && blob.size <= limits.uploadBytes) return blob;
  }
  throw new Error("Too large");
}

export function ProjectBrief({ flowId = "general" }: { flowId?: string }) {
  const flow: Flow = flows[flowId] ?? generalFlow;
  const [answers, setAnswers] = useState<Answers>({});
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [returnToReview, setReturnToReview] = useState(false);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [stored, setStored] = useState(false);
  const [trap, setTrap] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const advanceTimer = useRef<number | undefined>(undefined);

  const list = useMemo(() => activeSteps(flow, answers), [flow, answers]);
  const step: Step | undefined = list[Math.min(index, list.length - 1)];
  const message = useMemo(() => briefMessage(flow, answers, pictures.length, stored), [flow, answers, pictures.length, stored]);
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const done = phase === "intro" ? 0 : phase === "review" || phase === "sent" ? list.length : index;
  const progress = list.length ? done / list.length : 0;
  const section = step ? flow.sections.find(item => item.id === step.section) : undefined;
  const parts = flow.sections.filter(item => list.some(entry => entry.section === item.id));
  const sectionIndex = section ? parts.indexOf(section) : 0;
  const left = minutesLeft(list.slice(done));

  // Answers stay on this device until the visitor sends them. Pictures stay in memory only.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(flow.storageKey);
      if (!raw) return;
      const data = JSON.parse(raw) as Saved;
      if (data && typeof data.answers === "object" && Object.keys(data.answers).length) setSaved(data);
    } catch { /* storage blocked or old data */ }
  }, [flow.storageKey]);
  useEffect(() => {
    if (phase !== "question" && phase !== "review" && phase !== "chapter") return;
    try { window.localStorage.setItem(flow.storageKey, JSON.stringify({ answers, index, phase: phase === "chapter" ? "question" : phase })); } catch { /* storage blocked */ }
  }, [flow.storageKey, answers, index, phase]);
  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);
  useEffect(() => () => pictures.forEach(picture => URL.revokeObjectURL(picture.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  // Move focus to the new screen so keyboards and screen readers follow along.
  useEffect(() => {
    if (phase === "intro") return;
    const field = document.querySelector<HTMLElement>("[data-brief-autofocus]");
    const target = field && phase === "question" && window.matchMedia("(min-width: 761px)").matches ? field : headingRef.current;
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
      try { window.localStorage.removeItem(flow.storageKey); } catch { /* storage blocked */ }
    }
    setSaved(null); setDirection("forward");
  }

  /** Moves to step `target`, pausing on a short chapter screen when a new section starts. */
  function goTo(target: number, current: Step[]) {
    const from = current[index];
    const to = current[target];
    setIndex(target);
    setPhase(to && from && to.section !== from.section ? "chapter" : "question");
  }

  function next(from = answers) {
    window.clearTimeout(advanceTimer.current);
    const current = activeSteps(flow, from);
    const here = current[Math.min(index, current.length - 1)];
    if (here && !here.optional && !isAnswered(here, from, pictures.length)) {
      setError(here.kind === "contact" ? "Add a number I can WhatsApp or call." : here.kind === "text" || here.kind === "longtext" ? "Type an answer to carry on." : "Choose an option to carry on.");
      return;
    }
    if (here?.kind === "contact") {
      const email = String(from.email ?? "").trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Check the email address."); return; }
    }
    setError(""); setDirection("forward");
    if (returnToReview || index >= current.length - 1) { setReturnToReview(false); setPhase("review"); return; }
    goTo(index + 1, current);
  }

  function back() {
    window.clearTimeout(advanceTimer.current);
    setError(""); setDirection("back");
    if (phase === "review") { setIndex(list.length - 1); setPhase("question"); return; }
    if (index === 0) { setSaved({ answers, index: 0, phase: "question" }); setPhase("intro"); return; }
    if (phase === "chapter") { setIndex(index - 1); setPhase("question"); return; }
    setIndex(index - 1); setPhase("question");
  }

  function skip() {
    if (!step) return;
    const cleared = { ...answers, [step.id]: step.kind === "multi" || step.kind === "links" ? [] : "" };
    setAnswers(cleared);
    setError(""); setDirection("forward");
    if (returnToReview || index >= list.length - 1) { setReturnToReview(false); setPhase("review"); return; }
    goTo(index + 1, activeSteps(flow, cleared));
  }

  function choose(option: string) {
    if (!step) return;
    if (step.kind === "single") {
      const nextAnswers = { ...answers, [step.id]: option };
      setAnswers(nextAnswers); setError("");
      // Without a follow-up field to fill, a choice moves straight on, like turning a page.
      if (!step.extra || (step.extra.showWhen && !step.extra.showWhen(nextAnswers))) {
        window.clearTimeout(advanceTimer.current);
        advanceTimer.current = window.setTimeout(() => next(nextAnswers), 340);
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

  async function addPictures(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    setError("");
    const room = limits.uploads - pictures.length;
    const added: Picture[] = [];
    let failed = 0;
    for (const file of files.slice(0, room)) {
      if (!file.type.startsWith("image/")) { failed++; continue; }
      try {
        const blob = await shrinkImage(file);
        added.push({ key: `${Date.now()}-${Math.random().toString(36).slice(2)}`, blob, url: URL.createObjectURL(blob), name: file.name });
      } catch { failed++; }
    }
    const total = [...pictures, ...added].reduce((sum, picture) => sum + picture.blob.size, 0);
    if (total > limits.totalBytes) {
      added.forEach(picture => URL.revokeObjectURL(picture.url));
      setError("Those pictures are too big together. Try fewer.");
      return;
    }
    setPictures(current => [...current, ...added]);
    if (files.length > room) setError(`You can add up to ${limits.uploads} pictures.`);
    else if (failed) setError(failed === 1 ? "One picture couldn’t be added. Try a screenshot instead." : "Some pictures couldn’t be added. Try screenshots instead.");
  }

  function removePicture(key: string) {
    setPictures(current => {
      const gone = current.find(picture => picture.key === key);
      if (gone) URL.revokeObjectURL(gone.url);
      return current.filter(picture => picture.key !== key);
    });
  }

  function edit(id: string) {
    const target = list.findIndex(item => item.id === id);
    if (target < 0) return;
    setDirection("back"); setIndex(target); setReturnToReview(true); setPhase("question");
  }

  async function send() {
    if (sending) return;
    setSending(true); setError("");
    const body = new FormData();
    body.set("flow", flow.id);
    body.set("answers", JSON.stringify(answers));
    body.set("website", trap);
    pictures.forEach((picture, position) => body.append("images", picture.blob, `picture-${position + 1}.jpg`));
    let ok = false;
    try {
      const response = await fetch("/api/briefs", { method: "POST", body });
      ok = response.ok;
    } catch { ok = false; }
    setSending(false);
    setStored(ok);
    setDirection("forward");
    setPhase("sent");
    trackQuoteHandoff("project_brief");
    if (ok) try { window.localStorage.removeItem(flow.storageKey); } catch { /* storage blocked */ }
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

  const filled = list.filter(item => answerText(item, answers, pictures.length));
  const name = firstName(answers);
  const showTop = phase !== "intro" && phase !== "sent";
  const countFor = (id: string) => list.filter(item => item.section === id).length;
  const doneIn = (id: string) => list.slice(0, done).filter(item => item.section === id).length;
  const percent = Math.round(progress * 100);
  const cheer = percent >= 85 ? "Nearly there." : percent >= 45 && percent <= 60 ? "Halfway there." : percent > 60 ? "More than halfway." : percent >= 25 ? "Good start." : "";

  return <div className="project-brief" data-phase={phase} data-flow={flow.id}>
    <header className="brief-top">
      <Link href="/" className="brief-logo" aria-label="Ntombii Tech home"><img src="/brand/ntombii-logo-light.svg" width="1200" height="200" alt="Ntombii Tech" /></Link>
      <Link href="/" className="brief-exit" aria-label="Leave the questions and go to the website">×</Link>
    </header>

    {showTop && <div className="brief-rail">
      <div className="brief-rail-bars" role="progressbar" aria-label="Brief completed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        {parts.map(item => {
          const total = countFor(item.id);
          return <span key={item.id} data-current={phase !== "review" && item.id === section?.id ? "true" : undefined}>
            <i style={{ transform: `scaleX(${total ? doneIn(item.id) / total : 0})` }} />
          </span>;
        })}
      </div>
      <p className="brief-rail-label">
        {phase === "review" ? <span>All done</span> : <span>{section?.title}</span>}
        <span>{phase === "review" ? "Ready to send" : `${percent}% · about ${left} min left`}</span>
      </p>
    </div>}

    <main id="main" className="brief-stage">
      <div className="brief-main">
        {phase === "intro" && <section className="brief-step brief-intro" data-direction={direction}>
          {flow.intro.logo && <img className="brief-client-logo" src={flow.intro.logo.src} alt={flow.intro.logo.alt} width={flow.intro.logo.width} height={flow.intro.logo.height} />}
          <h1 tabIndex={-1} ref={headingRef}>{flow.intro.title}</h1>
          <p>{flow.intro.lead}</p>
          <ol className="brief-map" aria-label="What we’ll cover">
            {parts.map(item => <li key={item.id}>
              <ContentIllustration kind={item.icon} className="brief-map-icon" />
              <span>{item.title}</span>
            </li>)}
          </ol>
          <p className="brief-time">{list.length} questions · about {minutesLeft(list)} minutes</p>
          <div className="brief-intro-actions">
            {saved ? <>
              <button type="button" className="brief-primary" onClick={() => begin(false)}>Continue where you left off <Arrow /></button>
              <button type="button" className="brief-ghost" onClick={() => begin(true)}>Start over</button>
            </> : <button type="button" className="brief-primary" onClick={() => begin(true)}>{flow.intro.start} <Arrow /></button>}
          </div>
          <div className="brief-person"><img src="/images/sabelo-portrait-420.webp" alt="" width={44} height={44} /><span>Sabelo<br /><small>Ntombii Tech</small></span></div>
        </section>}

        {phase === "chapter" && section && <section className="brief-screen brief-chapter">
          <div className="brief-step" data-direction={direction}>
            <ContentIllustration kind={section.icon} className="brief-chapter-icon" />
            <p className="brief-chapter-count">Part {sectionIndex + 1} of {parts.length}</p>
            <h1 tabIndex={-1} ref={headingRef}>{section.title}</h1>
            <p>{section.blurb} {countFor(section.id) === 1 ? "One question." : `${countFor(section.id)} questions.`}</p>
            <ol className="brief-map brief-map-progress" aria-label="Your progress">
              {parts.map((item, position) => {
                const state = position < sectionIndex ? "done" : position === sectionIndex ? "current" : "next";
                return <li key={item.id} data-state={state}>
                  <span className="brief-map-dot" aria-hidden="true">{state === "done" && <Tick />}</span>
                  <span>{item.title}{state === "done" && <span className="sr-only"> (done)</span>}</span>
                </li>;
              })}
            </ol>
            {cheer && <p className="brief-cheer">{cheer} {name ? `Keep going, ${name}.` : "Keep going."}</p>}
          </div>
          <div className="brief-actions">
            <button type="button" className="brief-back" onClick={back} aria-label="Previous question"><Arrow back /></button>
            <button type="button" className="brief-primary" onClick={() => { setDirection("forward"); setPhase("question"); }}>Continue <Arrow /></button>
          </div>
        </section>}

        {phase === "question" && step && <form key={step.id} className="brief-screen" onSubmit={submit} noValidate>
          <div className="brief-step" data-direction={direction}>
            <h1 id={`q-${step.id}`} tabIndex={-1} ref={headingRef}>{questionText(step, answers)}</h1>
            {step.note && <p className="brief-note">{step.note}</p>}
            <QuestionField step={step} answers={answers} update={update} choose={choose}
              pictures={pictures} addPictures={addPictures} removePicture={removePicture} brand={flow.id === "general" ? String(answers.business ?? "").trim() || "Your brand" : flow.intro.logo?.alt ?? "Your brand"} />
            {error && <p className="brief-error" role="alert">{error}</p>}
          </div>
          <div className="brief-actions">
            <button type="button" className="brief-back" onClick={back} aria-label="Previous question"><Arrow back /></button>
            {step.optional && !isAnswered(step, answers, pictures.length) && !String(answers[`${step.id}_extra`] ?? "").trim()
              ? <button type="button" className="brief-primary" onClick={skip}>{step.kind === "text" && step.skipLabel ? step.skipLabel : "Skip"} <Arrow /></button>
              : <button type="submit" className="brief-primary">{returnToReview ? "Save" : index >= list.length - 1 ? "Review my answers" : "Continue"} <Arrow /></button>}
          </div>
        </form>}

        {phase === "review" && <section className="brief-screen brief-review">
          <div className="brief-step" data-direction={direction}>
            <h1 tabIndex={-1} ref={headingRef}>Here’s your brief{name ? `, ${name}` : ""}.</h1>
            <p className="brief-note">{flow.reviewNote}</p>
            {flow.sections.map(item => {
              const steps = list.filter(entry => entry.section === item.id);
              if (!steps.length) return null;
              return <div key={item.id} className="brief-summary-group">
                <h2>{item.title}</h2>
                <dl className="brief-summary">
                  {steps.map(entry => {
                    const value = answerText(entry, answers, pictures.length);
                    return <div key={entry.id}>
                      <dt>{entry.label}</dt>
                      <dd>{value || <span className="brief-empty">Skipped</span>}
                        {entry.kind === "uploads" && pictures.length > 0 && <span className="brief-thumbs">{pictures.map(picture => <img key={picture.key} src={picture.url} alt="" />)}</span>}
                      </dd>
                      <button type="button" onClick={() => edit(entry.id)} aria-label={`Change ${entry.label.toLowerCase()}`}>Change</button>
                    </div>;
                  })}
                </dl>
              </div>;
            })}
            <p className="brief-consent">{flow.consent} <Link href="/privacy">Privacy policy</Link></p>
            <label className="brief-trap" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={trap} onChange={event => setTrap(event.target.value)} /></label>
            {error && <p className="brief-error" role="alert">{error}</p>}
          </div>
          <div className="brief-actions brief-actions-review">
            <button type="button" className="brief-back" onClick={back} aria-label="Previous question"><Arrow back /></button>
            <button type="button" className="brief-primary brief-send" onClick={send} disabled={sending} aria-busy={sending}>
              {sending ? (pictures.length ? "Sending your pictures…" : "Sending…") : "Send my brief"} <Arrow />
            </button>
          </div>
        </section>}

        {phase === "sent" && <section className="brief-step brief-sent" data-direction="forward">
          <span className="brief-sent-mark" aria-hidden="true"><Tick /></span>
          <h1 tabIndex={-1} ref={headingRef}>{stored ? flow.sent.title : "Almost there. Send it on WhatsApp."}</h1>
          <p>{stored ? flow.sent.lead : "Your brief couldn’t be saved online just now. Send it on WhatsApp instead so nothing gets lost."}</p>
          <div className="brief-intro-actions">
            <a className="brief-primary" href={whatsappHref} target="_blank" rel="noreferrer">{stored ? "Tell Sabelo on WhatsApp" : "Send on WhatsApp"} <Arrow /></a>
            <button type="button" className="brief-ghost" onClick={copy}>{copied ? "Copied" : "Copy my answers"}</button>
          </div>
          <p className="sr-only" role="status">{copied ? "Your answers are copied." : ""}</p>
          {!stored && pictures.length > 0 && <p className="brief-note">Attach your {pictures.length === 1 ? "picture" : "pictures"} in the chat too.</p>}
          {error && <p className="brief-error" role="alert">{error}</p>}
          <Link className="brief-home" href="/work">See websites I’ve built</Link>
        </section>}
      </div>

      {(phase === "question" || phase === "chapter") && <aside className="brief-sheet" aria-label="Your brief so far">
        <div className="brief-sheet-paper">
          {flow.intro.logo && <img className="brief-sheet-logo" src={flow.intro.logo.src} alt="" width={flow.intro.logo.width} height={flow.intro.logo.height} />}
          <h2>{flow.sheetTitle(answers)}</h2>
          {filled.length ? <dl>
            {filled.map(item => <div key={item.id}><dt>{item.label}</dt><dd>{answerText(item, answers, pictures.length)}</dd></div>)}
          </dl> : <p className="brief-sheet-empty">Your answers will appear here.</p>}
          {pictures.length > 0 && <div className="brief-thumbs brief-sheet-thumbs">{pictures.map(picture => <img key={picture.key} src={picture.url} alt="" />)}</div>}
          {flow.sheetNote && <p className="brief-sheet-terms">{flow.sheetNote}</p>}
        </div>
      </aside>}
    </main>
  </div>;
}

function QuestionField({ step, answers, update, choose, pictures, addPictures, removePicture, brand }: {
  step: Step; answers: Answers;
  update: (id: string, value: string | string[]) => void;
  choose: (option: string) => void;
  pictures: Picture[];
  addPictures: (event: ChangeEvent<HTMLInputElement>) => void;
  removePicture: (key: string) => void;
  brand: string;
}) {
  const labelledBy = `q-${step.id}`;
  if (step.kind === "text") {
    return <input className="brief-input" data-brief-autofocus aria-labelledby={labelledBy} value={String(answers[step.id] ?? "")}
      onChange={event => update(step.id, event.target.value)} placeholder={step.placeholder} autoComplete={step.autoComplete ?? "off"}
      inputMode={step.inputMode} maxLength={120} enterKeyHint="next" />;
  }
  if (step.kind === "longtext") {
    return <textarea className="brief-input brief-textarea" data-brief-autofocus aria-labelledby={labelledBy} value={String(answers[step.id] ?? "")}
      onChange={event => update(step.id, event.target.value)} placeholder={step.placeholder} rows={4} maxLength={900} />;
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
  if (step.kind === "links") {
    const values = Array.isArray(answers[step.id]) ? [...answers[step.id] as string[]] : [];
    const rows = values.length ? values : [""];
    const set = (position: number, value: string) => { const copy = [...rows]; copy[position] = value; update(step.id, copy); };
    return <div className="brief-links">
      {rows.map((value, position) => <div className="brief-link-row" key={position}>
        <input className="brief-input brief-input-small" data-brief-autofocus={position === 0 ? true : undefined} type="url" inputMode="url"
          aria-label={`Link ${position + 1}`} value={value} maxLength={300} placeholder={step.placeholder} autoComplete="off" autoCapitalize="off" spellCheck={false}
          onChange={event => set(position, event.target.value)} />
        {rows.length > 1 && <button type="button" className="brief-remove" aria-label={`Remove link ${position + 1}`} onClick={() => update(step.id, rows.filter((_, item) => item !== position))}>×</button>}
      </div>)}
      {rows.length < step.max && rows[rows.length - 1]?.trim() && <button type="button" className="brief-add" onClick={() => update(step.id, [...rows, ""])}>+ Add another link</button>}
    </div>;
  }
  if (step.kind === "uploads") {
    return <div className="brief-uploads">
      {pictures.length < step.max && <label className="brief-drop">
        <input type="file" accept="image/*" multiple onChange={addPictures} data-brief-autofocus aria-labelledby={labelledBy} />
        <ContentIllustration kind="browser" className="brief-drop-icon" />
        <span>{pictures.length ? "Add more pictures" : "Choose pictures"}</span>
        <small>{pictures.length} of {step.max} added</small>
      </label>}
      {pictures.length > 0 && <ul className="brief-pictures" aria-label="Pictures you added">
        {pictures.map((picture, position) => <li key={picture.key}>
          <img src={picture.url} alt={`Picture ${position + 1}`} />
          <button type="button" aria-label={`Remove picture ${position + 1}`} onClick={() => removePicture(picture.key)}>×</button>
        </li>)}
      </ul>}
    </div>;
  }
  const value = answers[step.id];
  const isChosen = (label: string) => Array.isArray(value) ? value.includes(label) : value === label;
  const multi = step.kind === "multi";
  const showExtra = step.extra && (!step.extra.showWhen || step.extra.showWhen(answers));
  const visual = step.options.some(option => option.swatch || option.sample);
  return <>
    <div className={`brief-options${step.options.length > 6 ? " brief-options-grid" : ""}${visual ? " brief-options-visual" : ""}`} role="group" aria-labelledby={labelledBy}>
      {step.options.map(option => {
        const chosen = isChosen(option.label);
        return <button type="button" key={option.label} className="brief-option" aria-pressed={chosen} data-multi={multi ? "true" : undefined}
          onClick={() => choose(option.label)}>
          <span className="brief-option-text">
            {option.swatch && <span className="brief-swatch" aria-hidden="true">{option.swatch.map(colour => <i key={colour} style={{ background: colour }} />)}</span>}
            {option.sample && <span className="brief-sample" aria-hidden="true" style={{
              fontFamily: option.sample.font, fontWeight: option.sample.weight ?? 400,
              textTransform: option.sample.upper ? "uppercase" : undefined, fontStyle: option.sample.italic ? "italic" : undefined,
            }}>{brand}</span>}
            {option.label}{option.detail && <small>{option.detail}</small>}
          </span>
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
