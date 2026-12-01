import {
  ContactCTA,
  FaqSection,
  IntroSection,
  ProcessSection,
  ProjectsSection,
  ServicesSection,
  TestimonialSection,
} from "@/components/site/home-sections";
import { Hero } from "@/components/site/hero";
import { getCategoriesWithCounts, getFeaturedProjects, getLatestProjects } from "@/lib/queries";
import { generalInquiryLink, getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, featured, latest, categories] = await Promise.all([
    getSettings(),
    getFeaturedProjects(8),
    getLatestProjects(24),
    getCategoriesWithCounts(),
  ]);

  const heroProjects = (featured.length ? featured : latest).slice(0, 3);
  const projects = featured.length >= 4 ? featured : latest;
  const whatsappHref = generalInquiryLink(settings);

  return (
    <>
      <Hero
        brandName={settings.brandName}
        heroTitle={settings.heroTitle}
        heroDescription={settings.heroDescription}
        whatsappHref={whatsappHref}
        projects={heroProjects}
      />
      <ProjectsSection projects={projects} />
      <IntroSection settings={settings} projects={latest} categories={categories} />
      <ServicesSection settings={settings} />
      <ProcessSection />
      <TestimonialSection />
      <FaqSection />
      <ContactCTA settings={settings} />
    </>
  );
}
