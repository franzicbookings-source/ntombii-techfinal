import { isSignedIn, readPicture } from "@/components/brief/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Streams a client's uploaded picture to the signed-in owner only. */
export async function GET(request: Request) {
  if (!(await isSignedIn())) return new Response("Not found", { status: 404 });
  const pathname = new URL(request.url).searchParams.get("p") ?? "";
  const result = await readPicture(pathname);
  if (!result) return new Response("Not found", { status: 404 });
  return new Response(result.stream, {
    headers: { "Content-Type": result.blob.contentType, "Cache-Control": "private, max-age=3600", "X-Robots-Tag": "noindex" },
  });
}
