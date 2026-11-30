import "./load-env";

import { eq } from "drizzle-orm";

import { db } from "../src/lib/db";
import { adminUsers } from "../src/lib/db/schema";
import { hashPassword } from "../src/lib/auth";

async function main() {
  const email = (process.argv[2] ?? process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = process.argv[3] ?? process.env.ADMIN_PASSWORD ?? "";

  if (!email || !password) {
    console.error("Usage: npm run admin:reset -- <email> <password>");
    console.error("   or set ADMIN_EMAIL and ADMIN_PASSWORD in .env and run: npm run admin:reset");
    process.exit(1);
  }

  const [existing] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);

  if (existing) {
    await db
      .update(adminUsers)
      .set({ passwordHash: hashPassword(password) })
      .where(eq(adminUsers.id, existing.id));
    console.log(`Password updated for ${email}`);
  } else {
    await db.insert(adminUsers).values({ email, passwordHash: hashPassword(password) });
    console.log(`Administrator created: ${email}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
