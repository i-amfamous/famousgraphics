import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "FAMOUS GRAPHICS, Premium Graphic Design Studio",
    template: "%s | FAMOUS GRAPHICS",
  },
  description:
    "Explore premium graphic design: branding, posters, flyers, social media and identity design by FAMOUS GRAPHICS.",
  icons: { icon: "/api/media/brand/favicon.png" },
  openGraph: {
    type: "website",
    siteName: "FAMOUS GRAPHICS",
    title: "FAMOUS GRAPHICS, Premium Graphic Design Studio",
    description: "We turn ideas into visual impact.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen bg-surface text-ink antialiased">{children}</body>
    </html>
  );
}
