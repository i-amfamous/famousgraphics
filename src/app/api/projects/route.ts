import { NextResponse } from "next/server";

import { getAllTags, listProjects, type ProjectFilters } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const params = url.searchParams;
  const sort = params.get("sort");
  const offset = Number(params.get("offset") ?? 0);
  const limit = Number(params.get("limit") ?? 12);

  const filters: ProjectFilters = {
    q: params.get("q") ?? "",
    category: params.get("category") ?? "",
    tag: params.get("tag") ?? "",
    sort: sort === "oldest" ? "oldest" : "newest",
    offset: Number.isFinite(offset) ? offset : 0,
    limit: Number.isFinite(limit) ? limit : 12,
  };

  try {
    const [result, tags] = await Promise.all([
      listProjects(filters),
      getAllTags(),
    ]);
    return NextResponse.json(
      { ...result, tags, hasMore: result.offset + result.items.length < result.total },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to list projects", error);
    return NextResponse.json({ error: "Could not load projects" }, { status: 500 });
  }
}
