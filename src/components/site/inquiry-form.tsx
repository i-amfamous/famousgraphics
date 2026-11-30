"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";

import { buildWhatsappLink } from "@/lib/whatsapp";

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
      className="card-surface space-y-5 p-7 sm:p-9"
    >
      <div>
        <h2 className="heading-font text-2xl font-bold text-white">Tell us about your idea</h2>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          We&apos;ll open WhatsApp with your details ready to send.
        </p>
      </div>
      <label className="block">
        <span className="mb-2 block text-xs font-medium text-muted">Your name</span>
        <input
          className="field"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Jane Doe"
          required
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-medium text-muted">What do you need?</span>
        <select
          className="field"
          value={projectType}
          onChange={(event) => setProjectType(event.target.value)}
        >
          {projectTypes.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-medium text-muted">A few details</span>
        <textarea
          className="field min-h-32 resize-y"
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Tell us about your brand, timeline and what you have in mind..."
        />
      </label>
      {href ? (
        <button type="submit" className="gold-button w-full">
          <Send className="size-4" />
          Send inquiry on WhatsApp
        </button>
      ) : (
        <p className="text-xs text-muted">WhatsApp contact is not configured yet.</p>
      )}
      <p className="flex items-center justify-center gap-1.5 text-[0.68rem] text-muted/70">
        <MessageCircle className="size-3" />
        No forms, no waiting, just a quick chat.
      </p>
    </form>
  );
}
