import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MessageCircle } from "lucide-react";

import { InquiryForm } from "@/components/site/inquiry-form";
import { getSettings, socialLinksOf, generalInquiryLink, whatsappLink } from "@/lib/settings";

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
    <div className="contact-page container-shell pb-16 pt-36 md:pb-24 md:pt-40">
      <div className="mb-14 max-w-3xl">
        <h1 className="heading-font text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl">
          Let&apos;s talk about <span className="text-gold">your next design.</span>
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
          The fastest way to reach us is WhatsApp. Send a message and we&apos;ll get back
          to you with next steps and a quote.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="space-y-5">
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface group flex items-start gap-5 p-7 transition-colors hover:border-gold-deep"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-gold-deep/30 bg-gold/5 text-gold">
                <MessageCircle className="size-5" />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">WhatsApp Business</span>
                <span className="mt-1.5 block text-sm text-muted">{settings.whatsappNumber}</span>
                <span className="mt-3 block text-xs text-gold">Start a chat →</span>
              </span>
            </a>
          )}

          {settings.email && (
            <a
              href={`mailto:${settings.email}`}
              className="card-surface flex items-start gap-5 p-7 transition-colors hover:border-gold-deep"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-gold-deep/30 bg-gold/5 text-gold">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">Email</span>
                <span className="mt-1.5 block text-sm break-all text-muted">{settings.email}</span>
              </span>
            </a>
          )}

          {timelineLink ? (
            <a
              href={timelineLink}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface flex items-start gap-5 p-7 transition-colors hover:border-gold-deep"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-gold-deep/30 bg-gold/5 text-gold">
                <Clock3 className="size-5" />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">Response time</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                  Usually within a few hours during working days.
                </span>
                <span className="mt-3 block text-xs text-gold">Ask about timing →</span>
              </span>
            </a>
          ) : (
            <div className="card-surface flex items-start gap-5 p-7">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-gold-deep/30 bg-gold/5 text-gold">
                <Clock3 className="size-5" />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">Response time</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                  Usually within a few hours during working days.
                </span>
              </span>
            </div>
          )}

          {socialList.length > 0 && (
            <div className="card-surface p-7">
              <p className="font-display text-sm font-semibold text-white">Follow the work</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialList.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-line px-4 py-2 text-xs text-muted transition-colors hover:border-gold hover:text-gold"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <InquiryForm whatsappNumber={settings.whatsappNumber} initialService={initialService} />
      </div>

      <p className="mt-12 text-xs text-muted">
        Before starting a project, please read our{" "}
        <Link href="/terms" className="text-gold hover:underline">
          terms &amp; conditions
        </Link>{" "}
        - including our 60% upfront payment policy and no-refund terms once work begins or is delivered.
      </p>
    </div>
  );
}
