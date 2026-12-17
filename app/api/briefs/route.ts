import { BriefError, saveBrief } from "@/components/brief/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const brief = await saveBrief(await request.formData());
    return Response.json({ ok: true, id: brief.id });
  } catch (error) {
    const status = error instanceof BriefError ? error.status : 500;
    if (status === 500) console.error("Brief could not be saved", error);
    return Response.json({ ok: false }, { status });
  }
}
