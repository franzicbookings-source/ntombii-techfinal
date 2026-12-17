// Server side of the questionnaire: saving briefs to Vercel Blob (a private store) and the owner's sign-in.
// Needs two settings in Vercel: BLOB_READ_WRITE_TOKEN (added when a Blob store is connected) and ADMIN_PASSWORD.
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { get, list, put } from "@vercel/blob";
import { cookies } from "next/headers";
import { cleanAnswers, limits, type Answers } from "./engine";
import { flows } from "./flows";

export type StoredBrief = {
  id: string;
  flow: string;
  createdAt: string;
  answers: Answers;
  pictures: string[];
};

const root = "briefs/";
export const sessionCookie = "ntombii_briefs";

export const storageReady = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
export const adminReady = () => (process.env.ADMIN_PASSWORD ?? "").length >= 8;

// Temporary, on Sabelo's request (13 Dec 2026): /briefs opens without a password while Mkhosomuhle answers.
// Set back to false to bring the password back.
export const briefsOpen: boolean = true;

/** JPEG, PNG or WebP, judged by the file's first bytes rather than its name. */
function imageType(bytes: Uint8Array) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { type: "image/jpeg", ext: "jpg" };
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return { type: "image/png", ext: "png" };
  if (String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") return { type: "image/webp", ext: "webp" };
  return null;
}

export class BriefError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}

export async function saveBrief(form: FormData) {
  if (!storageReady()) throw new BriefError("Storage is not connected", 503);
  if (String(form.get("website") ?? "")) throw new BriefError("Rejected");
  const flow = flows[String(form.get("flow") ?? "")];
  if (!flow) throw new BriefError("Unknown questionnaire");
  const raw = String(form.get("answers") ?? "");
  if (!raw || raw.length > limits.payloadBytes) throw new BriefError("Answers missing or too long");
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { throw new BriefError("Answers unreadable"); }
  const answers = cleanAnswers(flow, parsed);
  const phone = String(answers.phone ?? "").replace(/\D/g, "");
  if (phone.length < 9 || phone.length > 15) throw new BriefError("A contact number is needed");

  const files = form.getAll("images").filter((item): item is File => typeof item === "object" && item !== null && "arrayBuffer" in item);
  if (files.length > limits.uploads) throw new BriefError("Too many pictures");
  let total = 0;
  const images: { bytes: Uint8Array; type: string; ext: string }[] = [];
  for (const file of files) {
    if (file.size > limits.uploadBytes) throw new BriefError("A picture is too large");
    total += file.size;
    if (total > limits.totalBytes) throw new BriefError("Pictures are too large together");
    const bytes = new Uint8Array(await file.arrayBuffer());
    const kind = imageType(bytes);
    if (!kind) throw new BriefError("Only pictures can be uploaded");
    images.push({ bytes, ...kind });
  }

  const createdAt = new Date().toISOString();
  const id = `${createdAt.replace(/[:.]/g, "-")}-${randomBytes(4).toString("hex")}`;
  const folder = `${root}${flow.id}/${id}/`;
  const pictures: string[] = [];
  for (const [position, image] of images.entries()) {
    const saved = await put(`${folder}picture-${position + 1}.${image.ext}`, Buffer.from(image.bytes), {
      access: "private", contentType: image.type, addRandomSuffix: true,
    });
    pictures.push(saved.pathname);
  }
  const brief: StoredBrief = { id, flow: flow.id, createdAt, answers, pictures };
  await put(`${folder}brief.json`, JSON.stringify(brief, null, 2), { access: "private", contentType: "application/json", addRandomSuffix: false });
  return brief;
}

export async function listBriefs(): Promise<StoredBrief[]> {
  if (!storageReady()) return [];
  const paths: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: root, cursor, limit: 1000 });
    paths.push(...page.blobs.map(blob => blob.pathname).filter(pathname => pathname.endsWith("/brief.json")));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const briefs = await Promise.all(paths.map(async pathname => {
    try {
      const result = await get(pathname, { access: "private" });
      if (!result || result.statusCode !== 200) return null;
      return JSON.parse(await new Response(result.stream).text()) as StoredBrief;
    } catch { return null; }
  }));
  return briefs.filter((brief): brief is StoredBrief => Boolean(brief)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function readPicture(pathname: string) {
  if (!storageReady() || !pathname.startsWith(root) || pathname.includes("..") || pathname.endsWith(".json")) return null;
  const result = await get(pathname, { access: "private" });
  return result && result.statusCode === 200 ? result : null;
}

// Sign-in: the cookie holds a signature made from the password, never the password itself.
function sessionValue() {
  return createHmac("sha256", process.env.ADMIN_PASSWORD ?? "").update("ntombii-briefs-v1").digest("hex");
}
const digest = (value: string) => createHash("sha256").update(value).digest();

export function passwordMatches(attempt: string) {
  if (!adminReady()) return false;
  return timingSafeEqual(digest(attempt), digest(process.env.ADMIN_PASSWORD ?? ""));
}

export async function isSignedIn() {
  if (!adminReady()) return false;
  const value = (await cookies()).get(sessionCookie)?.value ?? "";
  return value.length > 0 && timingSafeEqual(digest(value), digest(sessionValue()));
}

/** Whether this visitor may see the briefs and their pictures. */
export async function canView() {
  return briefsOpen || isSignedIn();
}

export async function signIn() {
  (await cookies()).set(sessionCookie, sessionValue(), {
    httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 30,
  });
}

export async function signOut() {
  (await cookies()).delete(sessionCookie);
}
