"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { consentEvent } from "./analytics-consent";
import "./chat-bubble.css";

const dismissedKey = "ntombii-chat-dismissed";
const scrollShare = 0.2;
const delayMs = 5000;

function whatsappLink(pathname: string, title: string) {
  const page = title.replace(/\s*\|\s*Ntombii Tech\s*$/, "").trim();
  const message = pathname === "/" || !page
    ? "Hi Sabelo, I'm on your website and I have a question about a website."
    : `Hi Sabelo, I'm on your "${page}" page and I have a question.`;
  return `https://wa.me/27812360230?text=${encodeURIComponent(message)}`;
}

function cookieChoiceMade() {
  const choice = document.documentElement.dataset.cookieChoice;
  return choice !== undefined && choice !== "unset";
}

export function ChatBubble() {
  const pathname = usePathname() ?? "/";
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The homepage hero already has two WhatsApp actions. Leave its form clear.
    if (pathname === "/") {
      setOpen(false);
      const hero = document.querySelector(".landing .hero");
      if (!hero || !("IntersectionObserver" in window)) {
        setReady(true);
        return;
      }
      setReady(false);
      const observer = new IntersectionObserver(([entry]) => {
        setReady(!entry.isIntersecting);
        if (entry.isIntersecting) setOpen(false);
      });
      observer.observe(hero);
      return () => observer.disconnect();
    }
    setReady(true);
    let shown = false;
    let waited = false;
    const show = () => {
      if (shown || !cookieChoiceMade()) return;
      shown = true;
      let dismissed = false;
      try { dismissed = window.sessionStorage.getItem(dismissedKey) === "1"; } catch { /* storage blocked */ }
      if (!dismissed) setOpen(true);
    };
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (room <= 0 || window.scrollY / room >= scrollShare) show();
    };
    const onConsent = () => { if (waited) show(); else onScroll(); };
    const timer = window.setTimeout(() => { waited = true; show(); }, delayMs);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(consentEvent, onConsent);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(consentEvent, onConsent);
    };
  }, [pathname]);

  function close() {
    setOpen(false);
    try { window.sessionStorage.setItem(dismissedKey, "1"); } catch { /* storage blocked */ }
  }

  // The project questions fill the screen and have their own WhatsApp step.
  if (!ready || pathname.startsWith("/start") || pathname.startsWith("/briefs")) return null;
  const href = whatsappLink(pathname, "");

  return <div className="chat-bubble" data-open={open ? "true" : "false"}>
    {open && <div className="chat-bubble-card" role="dialog" aria-label="Chat with Sabelo">
      <button type="button" className="chat-bubble-close" aria-label="Close chat message" onClick={close}>×</button>
      <div className="chat-bubble-person">
        <img src="/videos/sabelo-intro-poster.webp" alt="" width={44} height={44} />
        <div><strong>Sabelo, Ntombii Tech</strong><span>Usually replies within working hours</span></div>
      </div>
      <p>Hi there! 👋 Thinking about a website, or have a question about prices? Send me a WhatsApp and I&apos;ll help you get started.</p>
      <a className="chat-bubble-action" href={href} target="_blank" rel="noreferrer" onClick={event => { event.currentTarget.href = whatsappLink(pathname, document.title); }}>Chat on WhatsApp</a>
    </div>}
    <button type="button" className="chat-bubble-toggle" aria-label={open ? "Hide chat message" : "Chat with Sabelo on WhatsApp"} aria-expanded={open}
      onClick={() => open ? close() : setOpen(true)}>
      <img src="/videos/sabelo-intro-poster.webp" alt="" width={56} height={56} />
      {!open && <span className="chat-bubble-badge" aria-hidden="true">1</span>}
    </button>
  </div>;
}
