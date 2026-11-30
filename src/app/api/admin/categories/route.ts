import { NextResponse } from "next/server";

import { createCategory } from "@/lib/admin-service";
import { isAdmin } from "@/lib/auth";
import { categorySchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = categorySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid category" },
      { status: 400 },
    );
  }
  const category = await createCategory(parsed.data);
  return NextResponse.json({ ok: true, category }, { status: 201 });
}
