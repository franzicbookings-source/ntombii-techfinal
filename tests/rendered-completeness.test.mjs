import assert from "node:assert/strict";
import test from "node:test";

let worker;
async function render(path) {
  worker ??= (await import(new URL("../dist/server/index.js", import.meta.url))).default;
  const response = await worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  return { response, html: await response.text() };
}

test("missing pages keep a 404 response and offer branded recovery links", async () => {
  const { response, html } = await render("/an-unavailable-page");
  assert.equal(response.status, 404);
  assert.match(html, /We can’t find that page/);
  assert.match(html, /Back to home/);
  assert.match(html, /Explore our work/);
});

test("all twelve reviews have a crawlable reading page without duplicated marquee copies", async () => {
  const { response, html } = await render("/reviews");
  assert.equal(response.status, 200);
  assert.equal((html.match(/class="review-card"/g) ?? []).length, 12);
  assert.match(html, /Thandeka Nkosi/);
  assert.match(html, /Anele Mbatha/);
  assert.match(html, /Nokwanda Cele/);
  assert.match(html, /Snenhlahla Precious/);
  assert.match(html, /Bluu Page/);
  assert.match(html, /rel="canonical" href="https:\/\/ntombii.tech\/reviews"/);
});

test("the homepage includes its hero and quote form in main and links to privacy and all reviews", async () => {
  const { html } = await render("/");
  const main = html.slice(html.indexOf('<main id="main">'), html.indexOf('</main>'));
  assert.match(main, /<h1/);
  assert.match(main, /class="quote-form"/);
  assert.match(main, /<h2>Request a quote<\/h2>/);
  for (const section of ["work", "pricing"]) {
    assert.ok(main.includes(`href="#${section}"`));
    assert.ok(main.includes(`id="${section}"`));
  }
  assert.equal((main.match(/class="pricing-comparison-scope"/g) ?? []).length, 3);
  assert.equal((html.match(/id="contact"/g) ?? []).length, 1);
  assert.match(html, /href="\/reviews"/);
  assert.match(html, /href="\/privacy"/);
  const { response, html: privacy } = await render("/privacy");
  assert.equal(response.status, 200);
  assert.match(privacy, /ntombii_cookie_choice/);
  assert.match(privacy, /180 days/);
  assert.match(privacy, /Optional analytics/);
  assert.match(privacy, /Analytics only starts after you choose/);
  assert.match(privacy, /Advertising tracking is disabled/);
});

test("the project questions page renders, stays out of search and out of the sitemap", async () => {
  const { response, html } = await render("/start");
  assert.equal(response.status, 200);
  assert.match(html, /Let’s plan your website/);
  assert.match(html, /<meta name="robots" content="noindex, follow"/);
  assert.match(html, /rel="canonical" href="https:\/\/ntombii.tech\/start"/);
  const { html: sitemap } = await render("/sitemap.xml");
  assert.doesNotMatch(sitemap, /ntombii.tech\/start</);
  const { html: contact } = await render("/contact");
  assert.match(contact, /href="\/start"/);
});

test("the Mkhosomuhle brief and the briefs dashboard stay private", async () => {
  const { response, html } = await render("/start/mkhosomuhle");
  assert.equal(response.status, 200);
  assert.match(html, /<h1[^>]*>Sawubona, Mkhosomuhle\.<\/h1>/);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  const { html: dashboard } = await render("/briefs");
  assert.match(dashboard, /<meta name="robots" content="noindex, nofollow"/);
  assert.doesNotMatch(dashboard, /brief-entry/);
  const { html: sitemap } = await render("/sitemap.xml");
  assert.doesNotMatch(sitemap, /briefs|mkhosomuhle/);
});
