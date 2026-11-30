import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

import { isLocalStorage } from "@/lib/storage";

const types: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  if (!isLocalStorage()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  let key: string;
  try {
    key = (await params).path.map((segment) => decodeURIComponent(segment)).join("/");
  } catch {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  if (key.includes("..") || key.startsWith("/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  const root = process.env.STORAGE_LOCAL_DIR ?? path.join(process.cwd(), "storage", "uploads");
  try {
    const data = await readFile(
      /*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ root, key),
    );
    return new NextResponse(new Uint8Array(data), {
      headers: {
        "Content-Type": types[path.extname(key).toLowerCase()] ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
