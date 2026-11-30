import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Sparkles } from "lucide-react";

import { ImageFrame } from "./image-frame";
import {
  generalInquiryLink,
  socialLinksOf,
  whatsappLink,
  type SiteSettingsExt,
} from "@/lib/settings";
import type { CategoryCardData, ProjectCardData } from "@/lib/types";

function SectionTitle({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: { href: string; label: string };
}) {
  return (
    <div className="dean-section-head">
      <h2 className="dean-display dean-section-title">{children}</h2>
      {action && (
        <Link href={action.href} className="dean-btn dean-btn-light">
          {action.label}
          <ArrowUpRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

function PortfolioTile({ project }: { project: ProjectCardData }) {
  const image = project.images[0];
  return (
    <Link href={`/portfolio/${project.slug}`} className="dean-project group">
      {image ? (
        <ImageFrame
          src={image.thumbnailUrl || image.previewUrl || image.imageUrl}
          alt={project.title}
          blurDataUrl={image.blurDataUrl ?? undefined}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="absolute inset-0 size-full"
          imageClassName="transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <span className="absolute inset-0 grid place-items-center bg-[#f2f2f2] text-sm text-muted">
          Image coming soon
        </span>
      )}
      <span className="dean-project-info">
        <span>{project.category?.name ?? "Design project"}</span>
        <h3>{project.title}</h3>
      </span>
    </Link>
  );
}

export function ProjectsSection({ projects }: { projects: ProjectCardData[] }) {
  if (!projects.length) return null;
  return (
    <section className="dean-section">
      <div className="container-shell">
        <SectionTitle action={{ href: "/portfolio", label: "View all projects" }}>
          Projects
        </SectionTitle>
        <div className="dean-projects-grid">
          {projects.slice(0, 4).map((project) => (
            <PortfolioTile key={project.id} project={project} />
          ))}
        </div>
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
  const stats = [
    { number: `${projects.length || 0}+`, label: "Projects completed" },
    { number: `${categories.length || 0}+`, label: "Design categories" },
    { number: "100%", label: "Custom-designed" },
  ];

  return (
    <section id="studio-work" className="dean-section dean-section-muted">
      <div className="container-shell">
        <SectionTitle action={{ href: "/about", label: "More about us" }}>
          About us
        </SectionTitle>
        <div className="dean-split">
          <div>
            <p className="dean-lead">Let me introduce myself</p>
            <p className="dean-body mt-5 max-w-xl">{settings.brandDescription}</p>
            <Link href="/about" className="dean-btn dean-btn-outline mt-8">
              Our story
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div>
            <div className="dean-stat-grid">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="dean-stat-number">{stat.number}</p>
                  <p className="dean-stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="dean-stack">
              <p className="dean-stack-title">My stack</p>
              <div className="dean-stack-list">
                {categories.slice(0, 8).map((category) => (
                  <Link key={category.id} href={`/categories/${category.slug}`} className="dean-stack-item">
                    {category.name}
                    <span>{category.projectCount}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    slug: "brand-identity",
    title: "Brand Identity",
    text: "Distinctive visual systems that make businesses memorable.",
    number: "01",
  },
  {
    slug: "marketing-design",
    title: "Marketing Design",
    text: "Flyers, posters and banners built to stop the scroll.",
    number: "02",
  },
  {
    slug: "social-content",
    title: "Social Content",
    text: "Scroll-stopping posts and campaigns for every platform.",
    number: "03",
  },
  {
    slug: "digital-assets",
    title: "Digital Assets",
    text: "Thumbnails, covers and web graphics with real impact.",
    number: "04",
  },
];

export function ServicesSection({ settings }: { settings: SiteSettingsExt }) {
  const whatsapp = generalInquiryLink(settings);
  return (
    <section className="dean-section">
      <div className="container-shell">
        <SectionTitle action={{ href: "/contact", label: "Get a quote" }}>
          Services
        </SectionTitle>
        <p className="dean-section-sub">what i offer</p>
        <div className="dean-service-list">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/contact?service=${encodeURIComponent(service.slug)}`}
              className="dean-service-row group"
            >
              <span className="dean-service-num">{service.number}</span>
              <h3 className="dean-service-title">{service.title}</h3>
              <p className="dean-service-text">{service.text}</p>
              <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
            </Link>
          ))}
        </div>
        {whatsapp && (
          <div className="mt-10">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="dean-btn">
              <MessageCircle className="size-4" />
              Discuss your project
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Let's Talk",
    text: "We start with a conversation about your project, goals and vision to understand exactly what you need.",
  },
  {
    number: "02",
    title: "Create & Refine",
    text: "I design concepts and share them with you. We collaborate, refine and iterate until everything feels perfect.",
  },
  {
    number: "03",
    title: "Deliver & Launch",
    text: "I hand over final files, guide you through everything and stay available for any questions or support.",
  },
];

export function ProcessSection() {
  return (
    <section className="dean-section dean-section-muted">
      <div className="container-shell">
        <SectionTitle>Process</SectionTitle>
        <div className="dean-steps">
          {steps.map((step) => (
            <div key={step.number} className="dean-step">
              <span className="dean-step-num">{step.number}</span>
              <h3 className="dean-step-title">{step.title}</h3>
              <p className="dean-body">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="dean-section">
      <div className="container-shell">
        <SectionTitle>Testimonial</SectionTitle>
        <div className="dean-testimonial">
          <p className="dean-quote">
            “Best designer I&apos;ve worked with! Fast, professional, and the website looks
            incredible. Highly recommend!”
          </p>
          <div className="dean-testimonial-meta">
            <span className="dean-avatar">SM</span>
            <div>
              <p className="font-semibold">Sarah Mitchell</p>
              <p className="text-sm opacity-70">Founder of Bloom Studio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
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
    <section className="dean-section dean-section-muted">
      <div className="container-shell">
        <SectionTitle>FAQ</SectionTitle>
        <div className="dean-faq">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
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
    <section id="contact" className="dean-section">
      <div className="container-shell">
        <SectionTitle>Contact me</SectionTitle>
        <h3 className="dean-contact-title">Let&apos;s Work Together</h3>
        <p className="dean-section-sub max-w-2xl">
          Have a project in mind? I&apos;d love to hear about it. Drop me a message and I&apos;ll
          get back to you within 24 hours.
        </p>

        <div className="dean-contact-grid">
          <div className="dean-contact-cards">
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="dean-contact-card">
                <MessageCircle className="size-5" />
                <span>
                  <b>WhatsApp</b>
                  <small>{settings.whatsappNumber}</small>
                </span>
              </a>
            )}
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="dean-contact-card">
                <Mail className="size-5" />
                <span>
                  <b>Email</b>
                  <small>{settings.email}</small>
                </span>
              </a>
            )}
            {timingLink && (
              <a href={timingLink} target="_blank" rel="noopener noreferrer" className="dean-contact-card">
                <Sparkles className="size-5" />
                <span>
                  <b>Response time</b>
                  <small>Usually within a few hours</small>
                </span>
              </a>
            )}
          </div>

          <div className="dean-contact-panel">
            <p className="dean-stack-title">Socials</p>
            <div className="dean-socials">
              {socialList.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dean-social"
                >
                  {social.label}
                  <ArrowUpRight className="size-4" />
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="dean-btn">
                  <MessageCircle className="size-4" />
                  i Want to Chat
                </a>
              )}
              <Link href="/contact" className="dean-btn dean-btn-outline">
                Contact details
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
