import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { activeSteps, answerText, cleanLinks, type Flow } from "@/components/brief/engine";
import { flows } from "@/components/brief/flows";
import {
  adminReady, isSignedIn, listBriefs, passwordMatches, signIn, signOut, storageReady, type StoredBrief,
} from "@/components/brief/server";
import "./briefs.css";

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

  if (!adminReady()) {
    return <main className="briefs briefs-gate"><div className="briefs-card">
      <h1>Client briefs</h1>
      <p>This page needs its own password before it opens. Add one called ADMIN_PASSWORD (at least 8 characters) in Vercel, under Settings, Environment Variables, then redeploy.</p>
    </div></main>;
  }

  if (!(await isSignedIn())) {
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
  return <main className="briefs">
    <header className="briefs-top">
      <img src="/brand/ntombii-logo-dark.svg" alt="Ntombii Tech" width="1200" height="200" className="briefs-logo" />
      <form action={logout}><button type="submit" className="briefs-link">Sign out</button></form>
    </header>
    <h1>Client briefs <span>{briefs.length}</span></h1>
    {!storageReady() && <p className="briefs-warning">Saving isn’t switched on yet, so new briefs only arrive on WhatsApp. Connect a Blob store to this project in Vercel to keep them here.</p>}
    {storageReady() && !briefs.length && <p className="briefs-empty">No briefs yet. Share ntombii.tech/start with a client and their answers land here.</p>}
    <div className="briefs-list">
      {briefs.map((brief, position) => <Brief key={brief.id} brief={brief} open={position === 0} />)}
    </div>
  </main>;
}

function Brief({ brief, open }: { brief: StoredBrief; open: boolean }) {
  const flow: Flow | undefined = flows[brief.flow];
  const name = String(brief.answers.name ?? "").trim() || "No name";
  const business = String(brief.answers.business ?? "").trim() || (flow && flow.id !== "general" ? flow.intro.logo?.alt ?? "" : "");
  const phone = String(brief.answers.phone ?? "").trim();
  const email = String(brief.answers.email ?? "").trim();
  return <details className="brief-entry" open={open}>
    <summary>
      <span className="brief-entry-name">{business ? `${business} · ${name}` : name}</span>
      <span className="brief-entry-meta">{when(brief.createdAt)}{brief.pictures.length ? ` · ${brief.pictures.length} pictures` : ""}</span>
    </summary>
    <div className="brief-entry-body">
      <p className="brief-entry-actions">
        {phone && <a href={waLink(phone)} target="_blank" rel="noreferrer">WhatsApp {phone}</a>}
        {email && <a href={`mailto:${email}`}>{email}</a>}
      </p>
      {flow ? flow.sections.map(section => {
        const steps = activeSteps(flow, brief.answers).filter(step => step.section === section.id && step.kind !== "contact");
        if (!steps.length) return null;
        return <section key={section.id}>
          <h2>{section.title}</h2>
          <dl>
            {steps.map(step => {
              if (step.kind === "uploads") {
                return <div key={step.id}><dt>{step.label}</dt><dd>{brief.pictures.length ? <span className="brief-entry-pictures">
                  {brief.pictures.map((pathname, index) => <a key={pathname} href={`/briefs/picture?p=${encodeURIComponent(pathname)}`} target="_blank" rel="noreferrer">
                    <img src={`/briefs/picture?p=${encodeURIComponent(pathname)}`} alt={`Picture ${index + 1}`} loading="lazy" />
                  </a>)}
                </span> : <span className="briefs-muted">None</span>}</dd></div>;
              }
              if (step.kind === "links") {
                const links = cleanLinks(brief.answers[step.id]);
                return <div key={step.id}><dt>{step.label}</dt><dd>{links.length ? links.map(link => <a key={link} href={link} target="_blank" rel="noreferrer nofollow">{link.replace(/^https?:\/\//, "")}</a>) : <span className="briefs-muted">None</span>}</dd></div>;
              }
              const value = answerText(step, brief.answers);
              return <div key={step.id}><dt>{step.label}</dt><dd>{value || <span className="briefs-muted">Skipped</span>}</dd></div>;
            })}
          </dl>
        </section>;
      }) : <pre>{JSON.stringify(brief.answers, null, 2)}</pre>}
    </div>
  </details>;
}
