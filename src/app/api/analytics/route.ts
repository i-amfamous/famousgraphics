import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { analytics, projects } from "@/lib/db/schema";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { projectId?: unknown; eventType?: unknown };
    const projectId = Number(body.projectId);
    if (!Number.isInteger(projectId) || projectId <= 0) {
      return NextResponse.json({ error: "Invalid project" }, { status: 400 });
    }
    const eventType = typeof body.eventType === "string" ? body.eventType.slice(0, 40) : "view";

    await Promise.all([
      db.insert(analytics).values({ projectId, eventType }),
      eventType === "view"
        ? db.update(projects).set({ views: sql`${projects.views} + 1` }).where(eq(projects.id, projectId))
        : Promise.resolve(),
    ]);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not record event" }, { status: 500 });
  }
}
