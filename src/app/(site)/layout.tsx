import { Footer } from "@/components/site/footer";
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
    <div className="site-shell">
      <Navbar
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        whatsappHref={whatsappHref}
      />
      <main>{children}</main>
      <Footer settings={settings} categories={categories} />
    </div>
  );
}
