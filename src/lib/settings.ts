import { eq } from "drizzle-orm";

import { db } from "./db";
import { siteSettings, type SiteSettings } from "./db/schema";
import { parseSocialLinks } from "./utils";
import { buildWhatsappLink, generalMessage, inquiryMessage } from "./whatsapp";

export type SiteSettingsExt = SiteSettings;

export const DEFAULT_SETTINGS: Omit<SiteSettings, "id" | "updatedAt"> = {
  brandName: "FAMOUS GRAPHICS",
  logoUrl: "",
  brandDescription:
    "An independent creative studio crafting bold, beautiful and commercially effective graphic design.",
  heroTitle: "WE TURN IDEAS INTO VISUAL IMPACT.",
  heroDescription:
    "Creative visuals. Powerful branding. Designs that speak before words do. Discover the creative world of FAMOUS GRAPHICS.",
  whatsappNumber: "",
  email: "hello@famousgraphics.example",
  socialLinks: "{}",
};

export async function getSettings(): Promise<SiteSettings> {
  const [settings] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  if (settings) return settings;
  await db.insert(siteSettings).values({ id: 1, ...DEFAULT_SETTINGS }).onConflictDoNothing();
  const [created] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  return created ?? { id: 1, updatedAt: new Date(), ...DEFAULT_SETTINGS };
}

export function socialLinksOf(settings: SiteSettings) {
  return parseSocialLinks(settings.socialLinks);
}

export function whatsappLink(number: string, message: string) {
  return buildWhatsappLink(number, message);
}

export function generalInquiryLink(settings: SiteSettings) {
  return whatsappLink(settings.whatsappNumber, generalMessage());
}

export function projectInquiryLink(title: string, settings: SiteSettings) {
  return whatsappLink(settings.whatsappNumber, inquiryMessage(title));
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}
