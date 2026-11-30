import { NextResponse } from "next/server";

import { updateSettings } from "@/lib/admin-service";
import { isAdmin } from "@/lib/auth";
import { settingsSchema } from "@/lib/validation";

export async function PATCH(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = settingsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid settings" },
      { status: 400 },
    );
  }
  const settings = await updateSettings(parsed.data);
  return NextResponse.json({ ok: true, settings });
}
