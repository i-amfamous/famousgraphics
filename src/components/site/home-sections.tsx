import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Sparkles } from "lucide-react";

import { FaqAccordion, type FaqItem } from "./faq-accordion";
import { ImageFrame } from "./image-frame";
import { CountUp, Reveal, StaggerGroup, StaggerItem } from "./motion-primitives";
import { SectionHeading } from "./section-heading";
import { TestimonialCarousel } from "./testimonial-carousel";
import {
  generalInquiryLink,
  socialLinksOf,
  whatsappLink,
  type SiteSettingsExt,
} from "@/lib/settings";
import type { CategoryCardData, ProjectCardData } from "@/lib/types";
import { cn } from "@/lib/utils";

function PortfolioTile({
  project,
  featuredLayout = false,
}: {
  project: ProjectCardData;
  featuredLayout?: boolean;
}) {
  const image = project.images[0];
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-3xl border border-line bg-sand shadow-[0_14px_38px_-22px_rgba(20,22,18,0.2)] transition-shadow duration-300 hover:shadow-[0_22px_52px_-20px_rgba(20,22,18,0.28)]",
        featuredLayout ? "aspect-[16/11]" : "aspect-[4/4.6]",
      )}
    >
      {image ? (
        <ImageFrame
          src={image.thumbnailUrl || image.previewUrl || image.imageUrl}
          alt={project.title}
          blurDataUrl={image.blurDataUrl ?? undefined}
          sizes={
            featuredLayout
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="absolute inset-0 size-full"
          imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <span className="absolute inset-0 grid place-items-center bg-sand text-sm text-muted">
          Image coming soon
        </span>
      )}

      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

      <span className="absolute top-4 right-4 grid size-10 translate-y-1.5 place-items-center rounded-full bg-card/90 text-ink opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:bg-accent group-hover:text-white group-hover:opacity-100">
        <ArrowUpRight className="size-4" />
      </span>

      <span className="absolute inset-x-0 bottom-0 z-10 p-5 text-card sm:p-6">
        <span className="inline-block rounded-full bg-card/16 px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.14em] uppercase backdrop-blur-md">
          {project.category?.name ?? "Design project"}
        </span>
        <h3 className="heading-font mt-2.5 text-lg font-bold tracking-tight sm:text-2xl">
          {project.title}
        </h3>
      </span>
    </Link>
  );
}

export function ProjectsSection({ projects }: { projects: ProjectCardData[] }) {
  if (!projects.length) return null;

  const visible = projects.slice(0, 5);
  const useAsymmetric = visible.length >= 5;

  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects"
            description="Curated branding, campaign graphics, and editorial print crafted with sharp intent."
            href="/portfolio"
            linkLabel="View all projects"
          />
        </Reveal>

        {useAsymmetric ? (
          <StaggerGroup className="grid gap-5 md:grid-cols-6">
            {visible.map((project, index) => (
              <StaggerItem
                key={project.id}
                className={index < 2 ? "md:col-span-3" : "md:col-span-2"}
              >
                <PortfolioTile project={project} featuredLayout={index < 2} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : (
          <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((project) => (
              <StaggerItem key={project.id}>
                <PortfolioTile project={project} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>
    </section>
  );
}

export function IntroSection({
  settings,
  projects,
  categories,
}: {
  settings: SiteSettingsExt;
  projects: ProjectCardData[];
  categories: CategoryCardData[];
}) {
  return (
    <section id="studio-work" className="section-pad border-y border-line bg-sand/70">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="The Studio"
            title="About us"
            href="/about"
            linkLabel="More about us"
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal delay={0.08}>
            <div>
              <p className="heading-font text-2xl leading-snug font-bold text-ink sm:text-3xl">
                Design built to be remembered, not scrolled past.
              </p>
              <p className="mt-5 max-w-xl text-base leading-[1.8] text-muted">
                {settings.brandDescription}
              </p>
              <Link href="/about" className="btn-primary mt-8">
                Our story
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div>
              <div className="grid grid-cols-3 gap-4 border-t border-line pt-7">
                <div>
                  <p className="studio-display text-3xl text-ink sm:text-5xl">
                    <CountUp target={projects.length || 0} suffix="+" />
                  </p>
                  <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                    Projects completed
                  </p>
                </div>
                <div>
                  <p className="studio-display text-3xl text-ink sm:text-5xl">
                    <CountUp target={categories.length || 0} suffix="+" />
                  </p>
                  <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                    Design disciplines
                  </p>
                </div>
                <div>
                  <p className="studio-display text-3xl text-accent-deep sm:text-5xl">
                    <CountUp target={100} suffix="%" />
                  </p>
                  <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                    Custom-crafted
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <p className="eyebrow mb-4">Core Disciplines</p>
                <div className="grid gap-x-8 sm:grid-cols-2">
                  {categories.slice(0, 8).map((category) => (
                    <Link
                      key={category.id}
                      href={`/categories/${category.slug}`}
                      className="group flex items-center justify-between border-b border-line py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                    >
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        {category.name}
                      </span>
                      <span className="rounded-full bg-card px-2.5 py-0.5 text-xs font-medium text-muted transition-colors group-hover:bg-ink group-hover:text-card">
                        {category.projectCount}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    slug: "brand-identity",
    title: "Brand Identity",
    text: "Distinctive logo systems, typography, and brand guidelines that make businesses unmistakable.",
    tags: ["Logos", "Color Systems", "Brand Kits"],
    number: "01",
  },
  {
    slug: "marketing-design",
    title: "Marketing & Print",
    text: "High-impact flyers, posters, banners, and stationery engineered to command attention.",
    tags: ["Posters", "Flyers", "Print Collateral"],
    number: "02",
  },
  {
    slug: "social-content",
    title: "Social Campaigns",
    text: "Scroll-stopping social posts, carousels, and launch visuals tailored for every platform.",
    tags: ["Carousels", "Campaign Kits", "Ad Creatives"],
    number: "03",
  },
  {
    slug: "digital-assets",
    title: "Digital Assets",
    text: "YouTube thumbnails, cover art, and crisp digital graphics built for high click-through.",
    tags: ["Thumbnails", "Cover Art", "Web Graphics"],
    number: "04",
  },
];

export function ServicesSection({ settings }: { settings: SiteSettingsExt }) {
  const whatsapp = generalInquiryLink(settings);
  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Services"
            description="Focused design disciplines tailored to elevate how your audience sees your brand."
            href="/contact"
            linkLabel="Request a quote"
          />
        </Reveal>

        <StaggerGroup className="divide-y divide-line border-y border-line">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <Link
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
                className="group grid items-center gap-4 py-7 transition-all duration-300 hover:bg-sand/55 hover:px-4 sm:grid-cols-[3.5rem_1.1fr_1.4fr_auto] sm:gap-6 sm:rounded-2xl sm:py-8"
              >
                <span className="font-display text-xs font-bold tracking-[0.2em] text-accent-deep">
                  {service.number}
                </span>
                <div>
                  <h3 className="heading-font text-xl font-bold text-ink uppercase sm:text-2xl">
                    {service.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-card px-2.5 py-0.5 text-[0.68rem] font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted">{service.text}</p>
                <span className="grid size-11 place-items-center justify-self-start rounded-full border border-line bg-card text-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-card sm:justify-self-end">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {whatsapp && (
          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="size-4 text-accent" />
                Discuss your project
              </a>
              <Link href="/portfolio" className="btn-outline">
                See examples
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Discovery & Brief",
    text: "We start with a focused conversation about your brand, audience, dimensions, and goals so every visual decision has a clear target.",
  },
  {
    number: "02",
    title: "Concept & Craft",
    text: "I explore bold directions, refine typography and hierarchy, and share previews for collaborative feedback until the layout sings.",
  },
  {
    number: "03",
    title: "Refine & Deliver",
    text: "Final high-resolution print and web-ready files are packaged cleanly and handed over, with ongoing support whenever you expand.",
  },
];

export function ProcessSection() {
  return (
    <section className="section-pad border-y border-line bg-sand/70">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Process"
            description="A transparent, collaborative workflow built to move from initial brief to launch-ready visuals without friction."
          />
        </Reveal>

        <StaggerGroup className="grid gap-5 lg:grid-cols-3">
          {steps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="card-surface flex h-full flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="studio-display text-4xl text-accent sm:text-5xl">
                      {step.number}
                    </span>
                    <span className="h-px flex-1 mx-4 bg-line" />
                  </div>
                  <h3 className="heading-font mt-6 text-xl font-bold text-ink uppercase sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {step.text}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading eyebrow="Client Words" title="Testimonials" />
        </Reveal>
        <Reveal delay={0.1}>
          <TestimonialCarousel />
        </Reveal>
      </div>
    </section>
  );
}

const faqs: FaqItem[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "Most design projects are completed within 5-10 working days, depending on the scope and number of revisions.",
  },
  {
    question: "What do I need to get started?",
    answer:
      "Share your idea, brand details, preferred sizes and any examples you like. We take it from there.",
  },
  {
    question: "Do you offer revisions?",
    answer:
      "Yes. Every project includes revision rounds so we can refine the design until it feels right.",
  },
  {
    question: "What is the payment policy?",
    answer:
      "A 60% upfront payment is required before work begins. No refunds after the project starts or after delivery.",
  },
];

export function FaqSection() {
  return (
    <section className="section-pad border-y border-line bg-sand/70">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Common Questions"
            title="FAQ"
            description="Everything you need to know about timelines, revisions, and studio policies."
          />
        </Reveal>
        <Reveal delay={0.08}>
          <FaqAccordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export function ContactCTA({ settings }: { settings: SiteSettingsExt }) {
  const whatsapp = generalInquiryLink(settings);
  const timingLink = whatsappLink(
    settings.whatsappNumber,
    "Hello FAMOUS GRAPHICS, what is your current response time and project turnaround?",
  );
  const socials = socialLinksOf(settings);
  const socialList = [
    { label: "Instagram", href: socials.instagram },
    { label: "Facebook", href: socials.facebook },
    { label: "X", href: socials.x },
    { label: "LinkedIn", href: socials.linkedin },
    { label: "Behance", href: socials.behance },
  ].filter((item) => item.href);

  return (
    <section id="contact" className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Start a Conversation"
            title="Let's Work Together"
            description="Have a project in mind? Drop a message and get a tailored quote and timeline within 24 hours."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <StaggerGroup className="grid gap-4">
            {whatsapp && (
              <StaggerItem>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface group flex items-center justify-between gap-4 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-deep">
                      <MessageCircle className="size-5" />
                    </span>
                    <div>
                      <b className="block font-display text-sm font-bold text-ink">WhatsApp</b>
                      <small className="mt-0.5 block text-xs text-muted">
                        {settings.whatsappNumber}
                      </small>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </a>
              </StaggerItem>
            )}

            {settings.email && (
              <StaggerItem>
                <a
                  href={`mailto:${settings.email}`}
                  className="card-surface group flex items-center justify-between gap-4 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink sm:p-6"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand text-ink">
                      <Mail className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <b className="block font-display text-sm font-bold text-ink">Email</b>
                      <small className="mt-0.5 block truncate text-xs text-muted">
                        {settings.email}
                      </small>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </a>
              </StaggerItem>
            )}

            {timingLink && (
              <StaggerItem>
                <a
                  href={timingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface group flex items-center justify-between gap-4 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand text-ink">
                      <Sparkles className="size-5 text-accent-deep" />
                    </span>
                    <div>
                      <b className="block font-display text-sm font-bold text-ink">
                        Response time
                      </b>
                      <small className="mt-0.5 block text-xs text-muted">
                        Usually within a few hours
                      </small>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </a>
              </StaggerItem>
            )}
          </StaggerGroup>

          <Reveal delay={0.1}>
            <div className="card-surface flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <p className="eyebrow">Connect &amp; Follow</p>
                <h3 className="heading-font mt-3 text-2xl font-bold text-ink">
                  Ready to craft something standout?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Send your brief directly via WhatsApp or use our structured project inquiry form.
                </p>

                {socialList.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {socialList.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-sand"
                      >
                        {social.label}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {whatsapp && (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="size-4 text-accent" />
                    Let&apos;s Chat
                  </a>
                )}
                <Link href="/contact" className="btn-outline">
                  Project brief form
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
