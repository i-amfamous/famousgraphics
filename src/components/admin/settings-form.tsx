"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle } from "lucide-react";

import { ImageUploader } from "./image-uploader";
import { ImageFrame } from "@/components/site/image-frame";
import { parseSocialLinks } from "@/lib/utils";
import type { SiteSettingsExt } from "@/lib/settings";
import type { UploadedImage } from "@/lib/types";

export function SettingsForm({ settings }: { settings: SiteSettingsExt }) {
  const router = useRouter();
  const socials = parseSocialLinks(settings.socialLinks);
  const [form, setForm] = useState({
    brandName: settings.brandName,
    logoUrl: settings.logoUrl,
    brandDescription: settings.brandDescription,
    heroTitle: settings.heroTitle,
    heroDescription: settings.heroDescription,
    whatsappNumber: settings.whatsappNumber,
    email: settings.email,
    ...socials,
  });
  const [uploaded, setUploaded] = useState<UploadedImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function set(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName: form.brandName,
          logoUrl: form.logoUrl,
          brandDescription: form.brandDescription,
          heroTitle: form.heroTitle,
          heroDescription: form.heroDescription,
          whatsappNumber: form.whatsappNumber,
          email: form.email,
          socialLinks: {
            instagram: form.instagram,
            facebook: form.facebook,
            x: form.x,
            linkedin: form.linkedin,
            behance: form.behance,
          },
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Could not save settings");
      setMessage("Settings saved. The public website has been updated.");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save settings");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-7">
      <div className="grid gap-7 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-7">
          <section className="card-surface p-6">
            <h2 className="mb-6 font-display text-sm font-semibold text-white">Brand & hero</h2>
            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">Brand name</span>
                <input className="field" value={form.brandName} onChange={(event) => set("brandName", event.target.value)} required />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">Brand description</span>
                <textarea className="field min-h-24 resize-y" value={form.brandDescription} onChange={(event) => set("brandDescription", event.target.value)} />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">Hero headline</span>
                <input className="field" value={form.heroTitle} onChange={(event) => set("heroTitle", event.target.value)} />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">Hero description</span>
                <textarea className="field min-h-24 resize-y" value={form.heroDescription} onChange={(event) => set("heroDescription", event.target.value)} />
              </label>
            </div>
          </section>

          <section className="card-surface p-6">
            <h2 className="mb-6 font-display text-sm font-semibold text-white">Contact & social</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">WhatsApp number</span>
                <input
                  className="field"
                  value={form.whatsappNumber}
                  onChange={(event) => set("whatsappNumber", event.target.value)}
                  placeholder="+234 801 234 5678"
                />
                <span className="mt-2 block text-[0.68rem] leading-relaxed text-muted/70">
                  Include country code. Used for every WhatsApp inquiry button.
                </span>
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">Email address</span>
                <input className="field" type="email" value={form.email} onChange={(event) => set("email", event.target.value)} />
              </label>
              {(["instagram", "facebook", "x", "linkedin", "behance"] as const).map((key) => (
                <label key={key} className="block">
                  <span className="mb-2 block text-xs font-medium capitalize text-muted">{key} URL</span>
                  <input className="field" value={form[key]} onChange={(event) => set(key, event.target.value)} placeholder="https://..." />
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-7">
          <section className="card-surface p-6">
            <h2 className="mb-5 font-display text-sm font-semibold text-white">Brand logo</h2>
            {form.logoUrl && (
              <div className="relative mb-5 aspect-square overflow-hidden rounded-lg border border-line bg-[#0d0d0d]">
                <ImageFrame src={form.logoUrl} alt="Current brand logo" sizes="260px" className="size-full" imageClassName="object-contain p-4" />
              </div>
            )}
            <ImageUploader
              images={uploaded}
              onChange={(images) => {
                setUploaded(images.slice(-1));
                if (images[0]) set("logoUrl", images[0].imageUrl);
              }}
              folder="brand"
              max={1}
              label="Replace logo"
            />
          </section>

          <section className="card-surface p-6">
            <h2 className="mb-3 font-display text-sm font-semibold text-white">Live preview</h2>
            <p className="text-xs leading-relaxed text-muted">
              Settings take effect immediately across the navigation, homepage, project pages
              and footer after saving.
            </p>
          </section>
        </div>
      </div>

      {message && (
        <p className="flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <Check className="size-4" />
          {message}
        </p>
      )}
      {error && <p className="rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error}</p>}

      <button type="submit" disabled={busy} className="gold-button disabled:opacity-50">
        {busy ? <LoaderCircle className="size-4 animate-spin" /> : null}
        Save settings
      </button>
    </form>
  );
}
