// One-off, preview-only (13 Dec 2026): removes Sabelo's two test briefs, on his request.
// The folders are fixed here, so calling it again deletes nothing else. Never merged to main.
import { del, list } from "@vercel/blob";

export const dynamic = "force-dynamic";

const folders = [
  "briefs/mkhosomuhle/2026-12-13T05-09-09-071Z-cd43cdf1/",
  "briefs/mkhosomuhle/2026-12-13T04-31-56-578Z-0b7732d3/",
];

export async function GET() {
  if (process.env.VERCEL_ENV === "production") return new Response("Not here", { status: 404 });
  const deleted: string[] = [];
  for (const prefix of folders) {
    const page = await list({ prefix, limit: 100 });
    const paths = page.blobs.map(blob => blob.pathname).filter(path => path.startsWith(prefix));
    if (paths.length) { await del(paths); deleted.push(...paths); }
  }
  const left = await list({ prefix: "briefs/", limit: 1000 });
  return Response.json({ deleted, remaining: left.blobs.map(blob => blob.pathname) });
}
