import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MessageCircle } from "lucide-react";

import { InquiryForm } from "@/components/site/inquiry-form";
import { MaskedReveal, Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion-primitives";
import { generalInquiryLink, getSettings, socialLinksOf, whatsappLink } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact FAMOUS GRAPHICS for premium graphic design and branding.",
};

type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialService = firstValue(params.service) ?? "";
  const settings = await getSettings();
  const whatsapp = generalInquiryLink(settings);
  const timelineLink = whatsappLink(
    settings.whatsappNumber,
    "Hello FAMOUS GRAPHICS, what is your current response time and project turnaround?",
  );
  const socials = socialLinksOf(settings);
  const socialList = [
    { label: "Instagram", href: socials.instagram },
    { label: "Facebook", href: socials.facebook },
    { label: "X / Twitter", href: socials.x },
    { label: "LinkedIn", href: socials.linkedin },
    { label: "Behance", href: socials.behance },
  ].filter((item) => item.href);

  return (
    <div className="container-shell py-10 sm:py-16 md:py-20">
      <div className="mb-12 max-w-3xl sm:mb-14">
        <p className="eyebrow mb-3 flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          Get In Touch
        </p>
        <h1 className="studio-display text-[clamp(2.4rem,5.5vw,4.5rem)] text-ink uppercase">
          <MaskedReveal>Let&apos;s talk about</MaskedReveal>
          <MaskedReveal delay={0.08}>
            <span className="text-accent-deep">your next design.</span>
          </MaskedReveal>
        </h1>
        <Reveal delay={0.16}>
          <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
            The fastest way to reach us is WhatsApp. Send a message and we&apos;ll get back
            to you with next steps and a quote.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <StaggerGroup className="space-y-4">
          {whatsapp && (
            <StaggerItem>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface group flex items-start gap-5 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink sm:p-7"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-deep">
                  <MessageCircle className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-sm font-bold text-ink">
                    WhatsApp Business
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {settings.whatsappNumber}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-deep">
                    Start a chat <ArrowUpRight className="size-3.5" />
                  </span>
                </span>
              </a>
            </StaggerItem>
          )}

          {settings.email && (
            <StaggerItem>
              <a
                href={`mailto:${settings.email}`}
                className="card-surface group flex items-start gap-5 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink sm:p-7"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-ink">
                  <Mail className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-bold text-ink">Email</span>
                  <span className="mt-1 block text-sm break-all text-muted">
                    {settings.email}
                  </span>
                </span>
              </a>
            </StaggerItem>
          )}

          <StaggerItem>
            {timelineLink ? (
              <a
                href={timelineLink}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface group flex items-start gap-5 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink sm:p-7"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-accent-deep">
                  <Clock3 className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-sm font-bold text-ink">
                    Response time
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    Usually within a few hours during working days.
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-deep">
                    Ask about timing <ArrowUpRight className="size-3.5" />
                  </span>
                </span>
              </a>
            ) : (
              <div className="card-surface flex items-start gap-5 p-6 sm:p-7">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-accent-deep">
                  <Clock3 className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-sm font-bold text-ink">
                    Response time
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    Usually within a few hours during working days.
                  </span>
                </span>
              </div>
            )}
          </StaggerItem>

          {socialList.length > 0 && (
            <StaggerItem>
              <div className="card-surface p-6 sm:p-7">
                <p className="font-display text-sm font-bold text-ink">Follow the work</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {socialList.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-sand"
                    >
                      {item.label}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </StaggerItem>
          )}
        </StaggerGroup>

        <Reveal delay={0.12}>
          <InquiryForm whatsappNumber={settings.whatsappNumber} initialService={initialService} />
        </Reveal>
      </div>

      <p className="mt-12 text-xs text-muted">
        Before starting a project, please read our{" "}
        <Link href="/terms" className="font-semibold text-ink underline decoration-accent underline-offset-4 hover:text-accent-deep">
          terms &amp; conditions
        </Link>{" "}
        — including our 60% upfront payment policy and no-refund terms once work begins or is delivered.
      </p>
    </div>
  );
}
