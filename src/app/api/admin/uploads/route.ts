import { NextResponse } from "next/server";

import { isAdmin } from "@/lib/auth";
import { processImage } from "@/lib/image-processor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILES = 12;

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload request" }, { status: 400 });
  }

  const folder = form.get("folder") === "brand" ? "brand" : "projects";
  const files = form.getAll("files").filter((item): item is File => item instanceof File);
  if (!files.length) return NextResponse.json({ error: "No files were selected" }, { status: 400 });
  if (files.length > MAX_FILES) {
    return NextResponse.json({ error: `Maximum ${MAX_FILES} images per upload` }, { status: 400 });
  }

  const uploaded: Awaited<ReturnType<typeof processImage>>[] = [];
  const errors: string[] = [];

  for (const file of files) {
    try {
      const processed = await processImage(file, folder);
      uploaded.push(processed);
    } catch (error) {
      errors.push(
        `${file.name}: ${error instanceof Error ? error.message : "Processing failed"}`,
      );
    }
  }

  if (!uploaded.length) {
    return NextResponse.json(
      { error: errors[0] ?? "No images could be processed", errors },
      { status: 400 },
    );
  }

  return NextResponse.json({ images: uploaded, errors });
}
