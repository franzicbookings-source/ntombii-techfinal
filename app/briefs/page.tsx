import type { Metadata } from "next";
import { Italiana, Jost } from "next/font/google";
import { redirect } from "next/navigation";
import { StorePreview, boardLook } from "@/components/brief/board";
import { activeSteps, answerText, cleanLinks, type Flow, type Option, type Step } from "@/components/brief/engine";
import { flows } from "@/components/brief/flows";
import {
  adminReady, briefsOpen, isSignedIn, listBriefs, passwordMatches, signIn, signOut, storageReady, type StoredBrief,
} from "@/components/brief/server";
import "./briefs.css";

// Her proposal typefaces, so the mini store and lettering look like her store.
const italiana = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-italiana", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-jost", display: "swap" });

// Sabelo's private list of client briefs. Never indexed, never linked from the site.
export const metadata: Metadata = { title: "Client briefs", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

async function login(form: FormData) {
  "use server";
  if (passwordMatches(String(form.get("password") ?? ""))) {
    await signIn();
    redirect("/briefs");
  }
  await new Promise(resolve => setTimeout(resolve, 800));
  redirect("/briefs?wrong=1");
}

async function logout() {
  "use server";
  await signOut();
  redirect("/briefs");
}

const when = (iso: string) => new Intl.DateTimeFormat("en-ZA", {
  timeZone: "Africa/Johannesburg", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
}).format(new Date(iso));

function waLink(phone: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `27${digits.slice(1)}`;
  return `https://wa.me/${digits}`;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  const { wrong } = await searchParams;

  if (!briefsOpen && !adminReady()) {
    return <main className="briefs briefs-gate"><div className="briefs-card">
      <h1>Client briefs</h1>
      <p>This page isn’t open yet.</p>
    </div></main>;
  }

  if (!briefsOpen && !(await isSignedIn())) {
    return <main className="briefs briefs-gate">
      <form className="briefs-card" action={login}>
        <img src="/brand/ntombii-logo-dark.svg" alt="Ntombii Tech" width="1200" height="200" className="briefs-logo" />
        <h1>Client briefs</h1>
        <label>Password<input type="password" name="password" autoComplete="current-password" required autoFocus /></label>
        {wrong && <p className="briefs-error" role="alert">That password didn’t work.</p>}
        <button type="submit">Open briefs</button>
      </form>
    </main>;
  }

  const briefs = await listBriefs();
  const real = briefs.filter(brief => !isTest(brief));
  const tests = briefs.filter(isTest);
  return <main className={`bx ${italiana.variable} ${jost.variable}`}>
    <header className="bx-top">
      <img src="/brand/ntombii-logo-dark.svg" alt="Ntombii Tech" width="1200" height="200" className="bx-logo" />
      {!briefsOpen && <form action={logout}><button type="submit" className="bx-link">Sign out</button></form>}
    </header>
    <div className="bx-intro">
      <h1>Client briefs</h1>
      <p>{real.length} from clients{tests.length ? ` · ${tests.length} ${tests.length === 1 ? "test" : "tests"} kept apart below` : ""}</p>
    </div>
    {!storageReady() && <p className="bx-note">Saving isn’t switched on yet, so new briefs only arrive on WhatsApp.</p>}
    <div className="bx-list">
      {real.length
        ? real.map((brief, position) => <Brief key={brief.id} brief={brief} open={position === 0} />)
        : <p className="bx-empty">No client briefs yet. When she sends hers, it lands here first.</p>}
    </div>
    {tests.length > 0 && <details className="bx-tests">
      <summary><span>Your tests</span><small>{tests.length} · tap to show</small></summary>
      <p className="bx-tests-note">Anything sent with your name, your numbers, an Ntombii email or “test” in it lands here, so it never mixes with real answers.</p>
      <div className="bx-list">{tests.map(brief => <Brief key={brief.id} brief={brief} open={false} test />)}</div>
    </details>}
  </main>;
}

/** A brief counts as a test when its name or notes say "test". */
function isTest(brief: StoredBrief) {
  const text = ["name", "business", "notes", "anything"].map(key => String(brief.answers[key] ?? "")).join(" ");
  if (/\btest(ing)?\b/i.test(text)) return true;
  // Sabelo's own runs: his name, an Ntombii name, or the studio's own phone or email.
  const name = String(brief.answers.name ?? "").trim();
  if (/^(sabelo|ntombii)\b/i.test(name)) return true;
  let digits = String(brief.answers.phone ?? "").replace(/\D/g, "");
  if (digits.startsWith("27")) digits = "0" + digits.slice(2);
  if (["0812360230", "0643204303", "0820000000"].includes(digits)) return true;
  return /@ntombii\.tech$/i.test(String(brief.answers.email ?? "").trim());
}

function optionFor(step: Step, value: string): Option | undefined {
  return step.kind === "single" || step.kind === "multi" ? step.options.find(option => option.label === value) : undefined;
}

const reactTone = (value: string) => (value.startsWith("Love it,") ? "tweak" : value.startsWith("Love it") ? "love" : "rethink");

function Brief({ brief, open, test = false }: { brief: StoredBrief; open: boolean; test?: boolean }) {
  const flow: Flow | undefined = flows[brief.flow];
  const answers = brief.answers;
  const name = String(answers.name ?? "").trim() || "No name";
  const business = String(answers.business ?? "").trim() || (flow && flow.id !== "general" ? flow.intro.logo?.alt ?? "" : "");
  const phone = String(answers.phone ?? "").trim();
  const email = String(answers.email ?? "").trim();
  const anchor = `b-${brief.id}`;
  const steps = flow ? activeSteps(flow, answers).filter(step => step.kind !== "contact") : [];
  const reacts = steps.filter(step => step.kind === "single" && step.layout === "react" && typeof answers[step.id] === "string" && answers[step.id]);
  const tally = { love: 0, tweak: 0, rethink: 0 };
  reacts.forEach(step => { tally[reactTone(String(answers[step.id]))] += 1; });
  const look = flow?.board ? boardLook(flow, answers) : null;
  const words = flow?.board?.words && Array.isArray(answers[flow.board.words]) ? answers[flow.board.words] as string[] : [];

  return <details className={`bx-brief${test ? " bx-brief-test" : ""}`} open={open} id={anchor}>
    <summary className="bx-head">
      {flow?.intro.logo
        ? <img src={flow.intro.logo.src} alt="" className="bx-head-logo" width={flow.intro.logo.width} height={flow.intro.logo.height} />
        : <span className="bx-head-initial" aria-hidden="true">{(business || name).charAt(0)}</span>}
      <span className="bx-head-text">
        <b>{business || name}</b>
        <small>{business ? `${name} · ` : ""}{when(brief.createdAt)}</small>
      </span>
      {test && <span className="bx-badge">Test</span>}
      <span className="bx-chevron" aria-hidden="true" />
    </summary>

    <div className="bx-body">
      <div className="bx-actions">
        {phone && <a href={waLink(phone)} target="_blank" rel="noreferrer" className="bx-btn">WhatsApp {phone}</a>}
        {email && <a href={`mailto:${email}`} className="bx-btn bx-btn-soft">{email}</a>}
      </div>

      {flow?.board && look && <section className="bx-glance" aria-label="At a glance">
        <div className="bx-glance-store"><StorePreview flow={flow} answers={answers} compact /></div>
        <div className="bx-glance-facts">
          <h2>At a glance</h2>
          <div className="bx-fact"><span>Colours</span><span className="bx-swatch">{look.swatch.map(colour => <i key={colour} style={{ background: colour }} />)}</span></div>
          <div className="bx-fact"><span>Lettering</span><b style={{ fontFamily: look.font, fontWeight: look.weight, fontStyle: look.italic ? "italic" : "normal", textTransform: look.upper ? "uppercase" : "none" }} className="bx-lettering">{flow.board.brand}</b></div>
          {words.length > 0 && <div className="bx-fact"><span>Feel</span><span className="bx-chips">{words.map(word => <em key={word}>{word}</em>)}</span></div>}
          {reacts.length > 0 && <div className="bx-fact"><span>Screens</span><span className="bx-tally">
            <em className="bx-tone-love">{tally.love} loved</em>
            {tally.tweak > 0 && <em className="bx-tone-tweak">{tally.tweak} with tweaks</em>}
            {tally.rethink > 0 && <em className="bx-tone-rethink">{tally.rethink} to rethink</em>}
          </span></div>}
        </div>
      </section>}

      {flow ? <>
        <nav className="bx-jump" aria-label="Jump to a part">
          {flow.sections.filter(section => steps.some(step => step.section === section.id)).map(section => <a key={section.id} href={`#${anchor}-${section.id}`}>{section.title}</a>)}
        </nav>
        {flow.sections.map((section, index) => {
          const own = steps.filter(step => step.section === section.id);
          if (!own.length) return null;
          const answered = own.filter(step => step.kind === "uploads" ? brief.pictures.length > 0 : answerText(step, answers, brief.pictures.length) !== "");
          const skipped = own.filter(step => !answered.includes(step));
          return <section key={section.id} id={`${anchor}-${section.id}`} className="bx-section">
            <h2><span className="bx-num">{String(index + 1).padStart(2, "0")}</span>{section.title}</h2>
            <div className="bx-rows">{answered.map(step => <Row key={step.id} step={step} brief={brief} />)}</div>
            {skipped.length > 0 && <p className="bx-skipped">Skipped: {skipped.map(step => step.label).join(", ")}</p>}
          </section>;
        })}
      </> : <pre className="bx-raw">{JSON.stringify(answers, null, 2)}</pre>}
    </div>
  </details>;
}

function Row({ step, brief }: { step: Step; brief: StoredBrief }) {
  const answers = brief.answers;
  const extra = (step.kind === "single" || step.kind === "multi") && step.extra && (!step.extra.showWhen || step.extra.showWhen(answers))
    ? String(answers[`${step.id}_extra`] ?? "").trim() : "";

  if (step.kind === "uploads") {
    return <div className="bx-row bx-row-wide"><span className="bx-label">{step.label}</span><div className="bx-pictures">
      {brief.pictures.map((pathname, index) => <a key={pathname} href={`/briefs/picture?p=${encodeURIComponent(pathname)}`} target="_blank" rel="noreferrer">
        <img src={`/briefs/picture?p=${encodeURIComponent(pathname)}`} alt={`Picture ${index + 1}`} loading="lazy" />
      </a>)}
    </div></div>;
  }
  if (step.kind === "links") {
    return <div className="bx-row bx-row-wide"><span className="bx-label">{step.label}</span><div className="bx-links">
      {cleanLinks(answers[step.id]).map(link => <a key={link} href={link} target="_blank" rel="noreferrer nofollow">{link.replace(/^https?:\/\//, "").replace(/\/$/, "")}<span aria-hidden="true">↗</span></a>)}
    </div></div>;
  }
  if (step.kind === "single" && step.layout === "react") {
    const value = String(answers[step.id] ?? "");
    return <div className="bx-row bx-row-react">
      {step.media && <img src={step.media.src} alt="" className="bx-thumb" loading="lazy" />}
      <div><span className="bx-label">{step.label}</span><em className={`bx-pill bx-tone-${reactTone(value)}`}>{value}</em>{extra && <q className="bx-quote">{extra}</q>}</div>
    </div>;
  }
  if (step.kind === "multi") {
    const values = Array.isArray(answers[step.id]) ? answers[step.id] as string[] : [];
    return <div className="bx-row"><span className="bx-label">{step.label}</span><div>
      <span className="bx-chips">{values.map(value => <em key={value}>{value}</em>)}</span>{extra && <q className="bx-quote">{extra}</q>}
    </div></div>;
  }
  if (step.kind === "text" || step.kind === "longtext") {
    const value = String(answers[step.id] ?? "").trim();
    return <div className="bx-row"><span className="bx-label">{step.label}</span>{step.kind === "longtext" ? <q className="bx-quote">{value}</q> : <b className="bx-value">{value}</b>}</div>;
  }
  const value = String(answers[step.id] ?? "").trim();
  const option = optionFor(step, value);
  return <div className="bx-row"><span className="bx-label">{step.label}</span><div>
    <b className="bx-value">
      {option?.swatch && <span className="bx-swatch bx-swatch-small">{option.swatch.map(colour => <i key={colour} style={{ background: colour }} />)}</span>}
      {option?.sample ? <span style={{ fontFamily: option.sample.font, fontWeight: option.sample.weight ?? 400, fontStyle: option.sample.italic ? "italic" : "normal" }}>{value}</span> : value}
    </b>
    {extra && <q className="bx-quote">{extra}</q>}
  </div></div>;
}
