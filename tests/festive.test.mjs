import test from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";

const { default: worker } = await import(new URL("../dist/server/index.js", import.meta.url));
async function page(path) {
  const response = await worker.fetch(new Request(`https://ntombii.tech${path}`, { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  return { status: response.status, html: await response.text() };
}

// The season is decided in the browser by the head script, from the visitor's own date.
async function festiveModeFor() {
  const { html } = await page("/");
  const source = html.match(/var modeFor=([\s\S]*?);\nvar q=/)?.[1];
  assert.ok(source, "the festive head script is in the page");
  return new Function(`return (${source});`)();
}

test("the festive season runs from 1 December to 6 January, Christmas first and then the new year", async () => {
  const modeFor = await festiveModeFor();
  const on = (month, day) => modeFor(new Date(2026, month - 1, day, 12));
  assert.equal(on(11, 30), null);
  assert.equal(on(12, 1), "christmas");
  assert.equal(on(12, 25), "christmas");
  assert.equal(on(12, 26), "christmas");
  assert.equal(on(12, 27), "new-year");
  assert.equal(on(1, 1), "new-year");
  assert.equal(on(1, 6), "new-year");
  assert.equal(on(1, 7), null);
  assert.equal(on(7, 15), null);
});

test("the festive pieces are in the page but stay hidden until the head script marks the season", async () => {
  const { status, html } = await page("/");
  assert.equal(status, 200);
  const head = html.slice(0, html.indexOf("</head>"));
  assert.match(head, /root\.dataset\.festive=mode/, "the season flag is set in <head>, before the page paints");
  assert.doesNotMatch(html, /<html[^>]*data-festive/, "the server never turns the season on by itself");
  assert.match(html, /class="festive-banner" role="region" aria-label="Season’s greetings"/);
  assert.match(html, /aria-label="Hide the holiday message"/);
  assert.match(html, /class="festive-snow-toggle" aria-pressed="true" aria-label="Falling snow"/);
  assert.match(html, /class="festive-lights" aria-hidden="true"/);
  assert.match(html, /class="festive-card-section" aria-labelledby="festive-card-title"/);
  assert.match(html, /aria-controls="festive-card-message"/);
  assert.match(html, /class="festive-greeting"/);
  for (const file of ["brand/festive/logo-hat.svg", "brand/festive/favicon.svg", "brand/festive/lights.svg", "brand/festive/lights-glow-a.svg", "brand/festive/lights-glow-b.svg", "images/festive/sabelo-intro-poster-hat.webp"]) {
    await access(new URL(`../public/${file}`, import.meta.url));
  }
});

test("inner pages get the greeting bar and lights from the shared header", async () => {
  for (const path of ["/pricing", "/about", "/contact"]) {
    const { html } = await page(path);
    assert.match(html, /class="festive-banner"/, path);
    assert.match(html, /class="festive-lights"/, path);
    assert.doesNotMatch(html, /festive-card-section/, `${path} has no greeting card`);
  }
});
