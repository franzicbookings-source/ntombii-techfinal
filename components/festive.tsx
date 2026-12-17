"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { currentFestiveMode, festiveStorage, snowRegions } from "./festive-season";
import "./festive.css";

export const snowEvent = "ntombii-snow";

type Flake = { x: number; y: number; r: number; speed: number; sway: number; phase: number; alpha: number };

// Light snowfall over the dark areas of the page. One animation loop for every snowy area; an area only draws while it is on screen,
// and the loop stops when the tab is hidden. Visitors who ask for less motion, or switch the snow off, get none.
function letItSnow(regions: Element[]) {
  const areas = regions.map(region => {
    const canvas = document.createElement("canvas");
    canvas.className = "festive-snow";
    canvas.setAttribute("aria-hidden", "true");
    region.appendChild(canvas);
    return { region, canvas, context: canvas.getContext("2d"), flakes: [] as Flake[], width: 0, height: 0, visible: false };
  });
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const seed = (width: number, height: number, top = false): Flake => {
    const r = 0.7 + Math.random() ** 2 * 2.1;
    return { x: Math.random() * width, y: top ? -4 : Math.random() * height, r, speed: 12 + r * 14 + Math.random() * 8, sway: 6 + Math.random() * 16, phase: Math.random() * Math.PI * 2, alpha: 0.35 + Math.random() * 0.5 };
  };
  const size = () => areas.forEach(area => {
    const { width, height } = area.region.getBoundingClientRect();
    area.width = width; area.height = height;
    area.canvas.width = Math.round(width * ratio); area.canvas.height = Math.round(height * ratio);
    area.context?.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.round(Math.min(110, Math.max(14, (width * height) / (width < 700 ? 11000 : 8000))));
    area.flakes = Array.from({ length: count }, () => seed(width, height));
  });
  size();
  const resize = new ResizeObserver(size);
  areas.forEach(area => resize.observe(area.region));
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    const area = areas.find(item => item.region === entry.target);
    if (area) area.visible = entry.isIntersecting;
    if (area?.visible) wake();
  }));
  areas.forEach(area => seen.observe(area.region));

  let frame = 0, last = 0, time = 0;
  const draw = (now: number) => {
    frame = 0;
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now; time += dt;
    let any = false;
    for (const area of areas) {
      if (!area.visible || !area.context) continue;
      any = true;
      const { context, width, height } = area;
      context.clearRect(0, 0, width, height);
      for (const flake of area.flakes) {
        flake.y += flake.speed * dt;
        const x = flake.x + Math.sin(time * 0.6 + flake.phase) * flake.sway;
        if (flake.y > height + 4) Object.assign(flake, seed(width, height, true));
        context.globalAlpha = flake.alpha;
        context.fillStyle = "#ffffff";
        context.beginPath();
        context.arc(x, flake.y, flake.r, 0, Math.PI * 2);
        context.fill();
      }
    }
    if (any && !document.hidden) frame = requestAnimationFrame(draw);
    else last = 0;
  };
  const wake = () => { if (!frame && !document.hidden) frame = requestAnimationFrame(draw); };
  document.addEventListener("visibilitychange", wake);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    document.removeEventListener("visibilitychange", wake);
    areas.forEach(area => area.canvas.remove());
  };
}

export function FestiveSnow() {
  const pathname = usePathname();
  useEffect(() => {
    if (!currentFestiveMode()) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};
    const start = () => {
      stop();
      stop = () => {};
      if (calm.matches || document.documentElement.dataset.snow === "off") return;
      stop = letItSnow([...document.querySelectorAll(snowRegions)]);
    };
    start();
    window.addEventListener(snowEvent, start);
    calm.addEventListener("change", start);
    return () => {
      stop();
      window.removeEventListener(snowEvent, start);
      calm.removeEventListener("change", start);
    };
  }, [pathname]);
  return null;
}

// Used by the greeting bar's buttons.
export function setSnow(on: boolean) {
  const root = document.documentElement;
  if (on) delete root.dataset.snow; else root.dataset.snow = "off";
  try { if (on) localStorage.removeItem(festiveStorage.snow); else localStorage.setItem(festiveStorage.snow, "off"); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(snowEvent));
}

export function hideFestiveBanner() {
  const root = document.documentElement;
  root.dataset.festiveBanner = "hidden";
  try { localStorage.setItem(festiveStorage.banner, `${new Date().getFullYear()}${root.dataset.festive ?? ""}`); } catch { /* storage blocked */ }
}
