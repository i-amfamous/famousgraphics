import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle } from "lucide-react";

import { generalInquiryLink, getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Payment, refund, revision and delivery terms for design projects with FAMOUS GRAPHICS.",
};

const sections = [
  {
    title: "1. Engagement and scope",
    paragraphs: [
      "These terms apply to all graphic design services provided by FAMOUS GRAPHICS (\"the studio\", \"we\", \"us\"). By requesting a quote, paying a deposit or approving a brief, you agree to these terms.",
      "Each project is defined by the brief, deliverables, timeline and price agreed in writing before work begins. Anything outside that agreed scope is treated as an additional request and will be quoted separately.",
    ],
  },
  {
    title: "2. Payment terms - 60% upfront",
    paragraphs: [
      "A non-refundable deposit of 60% of the total project fee is required before any design work starts. Work is scheduled and commenced only after this deposit has been received and confirmed.",
      "The remaining 40% balance is due on completion, before the final high-resolution files are released. We accept payment through the methods agreed with you at the time of booking.",
    ],
    highlight: "60% upfront payment is required before work begins.",
  },
  {
    title: "3. No refunds once work starts or is delivered",
    paragraphs: [
      "Because design work involves reserved studio time, research, concepts and original creative work, all payments are final. We do not offer refunds after work has commenced or after a project has been delivered.",
      "This applies to the initial 60% deposit and the final balance. Please make sure you are ready to proceed and that the brief is accurate before confirming your project.",
    ],
    highlight: "No refunds after the project starts or after delivery.",
  },
  {
    title: "4. Revisions and changes",
    paragraphs: [
      "Reasonable revisions within the agreed scope are included as stated in your quote or brief. Requests that change the direction, add new deliverables or require substantial rework will be quoted separately before we proceed.",
      "We aim to accommodate feedback quickly, but large changes after approval of a concept may affect the delivery timeline.",
    ],
  },
  {
    title: "5. Delivery",
    paragraphs: [
      "Estimated delivery dates are shared before the project begins and depend on timely feedback, approved assets and payment of the deposit. Final files are delivered after the remaining balance is settled.",
      "If you need an urgent turnaround, let us know in advance so we can confirm availability and any rush fee.",
    ],
  },
  {
    title: "6. Ownership and use of work",
    paragraphs: [
      "Full usage rights to the final approved designs are transferred once the project is paid in full. Until then, all concepts and working files remain the property of FAMOUS GRAPHICS.",
      "We may display completed work in our portfolio and on social media as an example of our services. If you need your project kept private, tell us before the work begins.",
    ],
  },
  {
    title: "7. Client responsibilities",
    paragraphs: [
      "You agree to provide accurate briefs, required content and timely feedback. Delays caused by missing information or late approvals may shift delivery dates and do not qualify for a refund.",
    ],
  },
  {
    title: "8. Contact",
    paragraphs: [
      "Questions about these terms or your project can be sent by WhatsApp or email. We are happy to clarify anything before you confirm a booking.",
    ],
  },
];

export default async function TermsPage() {
  const settings = await getSettings();
  const whatsapp = generalInquiryLink(settings);

  return (
    <div className="container-shell py-16 md:py-24">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-gold"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>

      <div className="max-w-3xl">
        <p className="eyebrow mb-5">The details</p>
        <h1 className="heading-font text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl">
          Terms &amp; <span className="text-gold">Conditions</span>
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
          Clear terms keep great work moving. Please read them before starting a project
          with FAMOUS GRAPHICS.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-start">
        <div className="card-surface divide-y divide-line px-6 sm:px-9">
          {sections.map((section) => (
            <section key={section.title} className="py-8 first:pt-9 last:pb-9">
              <h2 className="heading-font text-lg font-semibold text-white">{section.title}</h2>
              {section.highlight && (
                <p className="mt-4 rounded-lg border border-gold-deep/30 bg-gold/10 px-4 py-3 text-sm font-semibold text-gold">
                  {section.highlight}
                </p>
              )}
              <div className="mt-4 space-y-4 text-sm leading-[1.9] text-muted">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28">
          <div className="card-surface p-7">
            <h2 className="font-display text-sm font-semibold text-white">Ready to begin?</h2>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Confirm your brief and pay the 60% deposit to reserve your place in our studio schedule.
            </p>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="gold-button mt-6 w-full">
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
            )}
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="ghost-button mt-3 w-full">
                <Mail className="size-4" />
                Email us
              </a>
            )}
            <Link href="/contact" className="mt-5 block text-center text-xs text-gold hover:underline">
              See all contact options
            </Link>
          </div>
          <p className="px-2 text-[0.7rem] leading-relaxed text-muted/70">
            These terms are effective for all projects accepted from this date forward and may be
            updated without notice. The version shared with your quote applies to your project.
          </p>
        </aside>
      </div>
    </div>
  );
}
