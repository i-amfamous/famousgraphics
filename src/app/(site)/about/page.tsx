import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Gem, Layers3, MessageCircle } from "lucide-react";

import { ContactCTA } from "@/components/site/home-sections";
import { generalInquiryLink, getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description: "The story and creative philosophy behind FAMOUS GRAPHICS.",
};

const principles = [
  {
    Icon: Compass,
    title: "Purpose first",
    text: "Every design decision starts with the job it needs to do, not a trend or a template.",
  },
  {
    Icon: Gem,
    title: "Quality always",
    text: "Clean files, considered details and work we are happy to put our name on.",
  },
  {
    Icon: Layers3,
    title: "Versatile by design",
    text: "From print to pixels, we adapt the craft to the medium without losing the message.",
  },
];

export default async function AboutPage() {
  const settings = await getSettings();
  const whatsapp = generalInquiryLink(settings);

  return (
    <>
      <div className="about-page container-shell pb-16 pt-36 md:pb-24 md:pt-40">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div>
            <h1 className="heading-font text-4xl leading-[1.08] font-bold text-white sm:text-5xl md:text-6xl">
              Built for brands that <span className="text-gold">refuse to blend in.</span>
            </h1>
            <div className="mt-9 max-w-2xl space-y-5 text-sm leading-[1.95] text-muted md:text-base">
              <p>
                FAMOUS GRAPHICS is an independent creative studio dedicated to making
                ideas visible. We work with founders, businesses and teams who understand
                that good design is an investment, not an afterthought.
              </p>
              <p>
                Our process is straightforward: listen carefully, think deeply, design
                boldly, then refine until every element earns its place. The result is work
                that feels considered, looks effortless and communicates instantly.
              </p>
              <p>
                {settings.brandDescription}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/portfolio" className="gold-button">
                See our work
                <ArrowRight className="size-4" />
              </Link>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ghost-button">
                  <MessageCircle className="size-4" />
                  Start a conversation
                </a>
              )}
            </div>
          </div>

          <aside className="card-surface p-8 sm:p-10">
            <p className="heading-font text-2xl leading-snug font-semibold text-white">
              &ldquo;Make it clear. Make it beautiful. Make it matter.&rdquo;
            </p>
            <div className="mt-10 space-y-7">
              {principles.map(({ Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gold-deep/30 bg-gold/5 text-gold">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <section className="mt-24 border-t border-line pt-16">
          <h2 className="heading-font max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            One studio, every visual touchpoint.
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Logo & brand identity",
              "Flyers, posters & banners",
              "Social media design",
              "Business cards & stationery",
              "Event graphics",
              "YouTube thumbnails",
              "Marketing campaigns",
              "Custom creative work",
            ].map((service) => (
              <div key={service} className="card-surface flex items-center gap-3 px-5 py-6">
                <span className="size-1.5 rounded-full bg-gold" />
                <span className="font-display text-sm text-white">{service}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <ContactCTA settings={settings} />
    </>
  );
}
