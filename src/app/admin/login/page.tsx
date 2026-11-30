import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { LoginForm } from "@/components/admin/login-form";
import { getAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <div className="pointer-events-none absolute top-[-20rem] left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-gold/8 blur-[150px]" />
      <div className="relative w-full max-w-md">
        <div className="mb-9 text-center">
          <span className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl border border-gold-deep/40 bg-gold/5 text-gold">
            <ShieldCheck className="size-6" />
          </span>
          <p className="eyebrow">Famous Graphics</p>
          <h1 className="heading-font mt-3 text-3xl font-bold text-white">Administrator sign in</h1>
          <p className="mt-3 text-sm text-muted">Manage your portfolio, categories and website settings.</p>
        </div>

        <div className="card-surface p-7 sm:p-9">
          <LoginForm />
        </div>

        <p className="mt-7 text-center text-xs text-muted/60">
          Access is restricted to authorized administrators.
        </p>
      </div>
    </div>
  );
}
