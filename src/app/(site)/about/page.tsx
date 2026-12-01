import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Gem, Layers3, MessageCircle } from "lucide-react";

import { ContactCTA } from "@/components/site/home-sections";
import { MaskedReveal, Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion-primitives";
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
      <div className="container-shell py-10 sm:py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.85fr] lg:items-start lg:gap-14">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" />
              Studio Philosophy
            </p>
            <h1 className="studio-display text-[clamp(2.4rem,5.5vw,4.5rem)] text-ink uppercase">
              <MaskedReveal>Built for brands</MaskedReveal>
              <MaskedReveal delay={0.08}>
                that refuse to <span className="text-accent-deep">blend in.</span>
              </MaskedReveal>
            </h1>

            <Reveal delay={0.16}>
              <div className="mt-8 max-w-2xl space-y-5 text-sm leading-[1.9] text-muted md:text-base">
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
                <p>{settings.brandDescription}</p>
              </div>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link href="/portfolio" className="btn-primary">
                  See our work
                  <ArrowRight className="size-4" />
                </Link>
                {whatsapp && (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <MessageCircle className="size-4 text-accent" />
                    Start a conversation
                  </a>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <aside className="card-surface p-7 sm:p-10">
              <p className="heading-font text-2xl leading-snug font-bold text-ink">
                &ldquo;Make it clear. Make it beautiful. Make it matter.&rdquo;
              </p>
              <div className="mt-8 space-y-7">
                {principles.map(({ Icon, title, text }) => (
                  <div key={title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-deep">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-ink">{title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>

        <section className="mt-20 border-t border-line pt-14 sm:mt-24 sm:pt-16">
          <Reveal>
            <p className="eyebrow mb-3">Full-Spectrum Craft</p>
            <h2 className="heading-font max-w-2xl text-3xl font-bold text-ink sm:text-4xl">
              One studio, every visual touchpoint.
            </h2>
          </Reveal>
          <StaggerGroup className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
              <StaggerItem key={service}>
                <div className="card-surface flex items-center gap-3 px-5 py-5 transition-transform duration-200 hover:-translate-y-0.5">
                  <span className="size-2 shrink-0 rounded-full bg-accent" />
                  <span className="font-display text-sm font-semibold text-ink">
                    {service}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      </div>
      <ContactCTA settings={settings} />
    </>
  );
}
