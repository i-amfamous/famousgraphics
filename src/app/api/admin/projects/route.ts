import { NextResponse } from "next/server";

import { createProject } from "@/lib/admin-service";
import { isAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = projectSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid project data" },
      { status: 400 },
    );
  }

  try {
    const project = await createProject(parsed.data);
    return NextResponse.json({ ok: true, project }, { status: 201 });
  } catch (error) {
    console.error("Create project failed", error);
    return NextResponse.json({ error: "Could not save the project" }, { status: 500 });
  }
}
