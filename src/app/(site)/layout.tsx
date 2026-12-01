import { Footer } from "@/components/site/footer";
import { StudioMotionProvider } from "@/components/site/motion-primitives";
import { Navbar } from "@/components/site/navbar";
import { getCategoriesWithCounts } from "@/lib/queries";
import { generalInquiryLink, getSettings } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, categories] = await Promise.all([
    getSettings(),
    getCategoriesWithCounts(),
  ]);
  const whatsappHref = generalInquiryLink(settings);

  return (
    <StudioMotionProvider>
      <div className="site-shell flex min-h-screen flex-col bg-surface text-ink">
        <Navbar
          brandName={settings.brandName}
          logoUrl={settings.logoUrl}
          whatsappHref={whatsappHref}
        />
        <main className="flex-1 pt-24 sm:pt-28">{children}</main>
        <Footer settings={settings} categories={categories} />
      </div>
    </StudioMotionProvider>
  );
}
