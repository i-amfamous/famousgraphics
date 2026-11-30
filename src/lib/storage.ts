import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const driver = process.env.STORAGE_DRIVER === "supabase" ? "supabase" : "local";
const localRoot =
  process.env.STORAGE_LOCAL_DIR ?? path.join(process.cwd(), "storage", "uploads");

function safeName(name: string) {
  const cleaned = path
    .normalize(name)
    .replace(/^(\.\.(\/|\\|$))+/, "")
    .replace(/^[/\\]+/, "")
    .replace(/\\/g, "/");
  if (cleaned.includes("..") || !cleaned) throw new Error("Invalid storage key");
  return cleaned;
}

export function isLocalStorage() {
  return driver === "local";
}

export function publicUrl(key: string) {
  if (driver === "supabase") {
    const base = (process.env.SUPABASE_URL ?? "").replace(/\/$/, "");
    const bucket = process.env.SUPABASE_BUCKET ?? "famous-graphics";
    return `${base}/storage/v1/object/public/${bucket}/${key}`;
  }
  return `/api/media/${key}`;
}

export async function putObject(
  key: string,
  data: Buffer,
  contentType: string,
): Promise<string> {
  const name = safeName(key);
  if (driver === "supabase") {
    const url = (process.env.SUPABASE_URL ?? "").replace(/\/$/, "");
    const bucket = process.env.SUPABASE_BUCKET ?? "famous-graphics";
    const token = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !token) {
      throw new Error("Supabase storage is not configured");
    }
    const response = await fetch(
      `${url}/storage/v1/object/${bucket}/${name}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": contentType,
          "x-upsert": "true",
        },
        body: new Uint8Array(data),
        cache: "no-store",
      },
    );
    if (!response.ok) {
      throw new Error(`Storage upload failed (${response.status})`);
    }
    return publicUrl(name);
  }

  const destination = path.join(/*turbopackIgnore: true*/ localRoot, name);
  await mkdir(/*turbopackIgnore: true*/ path.dirname(destination), { recursive: true });
  await writeFile(/*turbopackIgnore: true*/ destination, data);
  return publicUrl(name);
}

export async function getObject(key: string) {
  const destination = path.join(/*turbopackIgnore: true*/ localRoot, safeName(key));
  return readFile(/*turbopackIgnore: true*/ destination);
}

export async function deleteObject(urlOrKey: string) {
  if (driver === "supabase") {
    const url = (process.env.SUPABASE_URL ?? "").replace(/\/$/, "");
    const bucket = process.env.SUPABASE_BUCKET ?? "famous-graphics";
    const token = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const key = urlOrKey.split(`/object/public/${bucket}/`)[1] ?? urlOrKey;
    if (!url || !token) return;
    await fetch(`${url}/storage/v1/object/${bucket}/${key}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    return;
  }

  const key = urlOrKey.includes("/api/media/")
    ? decodeURIComponent(urlOrKey.split("/api/media/")[1] ?? "")
    : urlOrKey;
  try {
    await unlink(
      /*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ localRoot, safeName(key)),
    );
  } catch {
    // Missing files are not a reason to fail a delete operation.
  }
}
