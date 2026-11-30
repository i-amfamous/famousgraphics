import { mkdirSync } from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

import * as schema from "./schema";

function resolveDatabaseUrl() {
  const configured = process.env.DATABASE_URL?.trim();
  if (configured && !configured.startsWith("file:")) return configured;

  const file = (configured ?? "file:./data/famousgraphics.db").replace(
    /^file:/,
    "",
  );
  const absolute = path.isAbsolute(file)
    ? file
    : path.join(/* turbopackIgnore: true */ process.cwd(), file);
  mkdirSync(path.dirname(absolute), { recursive: true });
  return `file:${absolute}`;
}

export const turso = createClient({
  url: resolveDatabaseUrl(),
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});

export const db = drizzle(turso, { schema });
