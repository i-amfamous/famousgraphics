"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";

import { buildWhatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const projectTypes = [
  "Brand identity",
  "Logo design",
  "Flyer or poster",
  "Social media design",
  "Business cards",
  "Event graphics",
  "YouTube thumbnail",
  "Something else",
];

const serviceLabels: Record<string, string> = {
  "brand-identity": "Brand identity",
  "marketing-design": "Flyer or poster",
  "social-content": "Social media design",
  "digital-assets": "YouTube thumbnail",
};

export function InquiryForm({
  whatsappNumber,
  initialService = "",
}: {
  whatsappNumber: string;
  initialService?: string;
}) {
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState(
    serviceLabels[initialService] ?? "Brand identity",
  );
  const [details, setDetails] = useState("");

  const message = `Hello FAMOUS GRAPHICS,\n\nMy name is ${name || "there"} and I would like to request a design.\nProject type: ${projectType}\nDetails: ${details || "I will share more details shortly."}\n\nPlease let me know the next steps.`;
  const href = buildWhatsappLink(whatsappNumber, message);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (href) window.open(href, "_blank", "noopener,noreferrer");
      }}
      className="card-surface space-y-6 p-7 sm:p-9"
    >
      <div>
        <p className="eyebrow mb-2">Project Brief</p>
        <h2 className="heading-font text-2xl font-bold text-ink sm:text-3xl">
          Tell us about your idea
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
          Fill out the essentials below and we&apos;ll open WhatsApp with your brief formatted and ready to send.
        </p>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-ink">Your name</span>
        <input
          className="field"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Jane Doe"
          required
        />
      </label>

      <div>
        <span className="mb-2.5 block text-xs font-semibold text-ink">What do you need?</span>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((option) => {
            const active = projectType === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setProjectType(option)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-all duration-200",
                  active
                    ? "border-ink bg-ink text-card"
                    : "border-line bg-surface text-muted hover:border-ink/40 hover:text-ink",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-ink">A few details</span>
        <textarea
          className="field min-h-32 resize-y"
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Tell us about your brand, preferred dimensions, deadline, and inspiration..."
        />
      </label>

      {href ? (
        <button type="submit" className="btn-primary w-full">
          <Send className="size-4 text-accent" />
          Send inquiry on WhatsApp
        </button>
      ) : (
        <p className="text-xs text-muted">WhatsApp contact is not configured yet.</p>
      )}

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
        <MessageCircle className="size-3.5 text-accent" />
        Direct studio reply, no ticket queues.
      </p>
    </form>
  );
}
