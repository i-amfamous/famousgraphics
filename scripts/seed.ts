import "./load-env";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { eq, sql } from "drizzle-orm";
import sharp from "sharp";

import { db, turso } from "../src/lib/db";
import {
  adminUsers,
  categories,
  projects,
  projectImages,
  siteSettings,
} from "../src/lib/db/schema";
import { hashPassword } from "../src/lib/auth";
import { processImage } from "../src/lib/image-processor";
import { putObject } from "../src/lib/storage";
import { DEFAULT_SETTINGS } from "../src/lib/settings";

const fontFiles = [
  "/System/Library/Fonts/Supplemental/Arial.ttf",
  "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
  "/System/Library/Fonts/Supplemental/Arial Black.ttf",
  "/System/Library/Fonts/Supplemental/Georgia.ttf",
  "/System/Library/Fonts/Supplemental/Georgia Bold.ttf",
];

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function txt(
  x: number,
  y: number,
  value: string,
  size: number,
  color: string,
  options: {
    weight?: number;
    anchor?: "start" | "middle" | "end";
    family?: "Arial" | "Georgia";
    spacing?: number;
    opacity?: number;
    italic?: boolean;
  } = {},
) {
  const {
    weight = 400,
    anchor = "start",
    family = "Arial",
    spacing = 0,
    opacity = 1,
    italic = false,
  } = options;
  return `<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" letter-spacing="${spacing}" opacity="${opacity}"${italic ? ' font-style="italic"' : ""}>${esc(value)}</text>`;
}

function frame(width: number, height: number, content: string, background: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${background}"/>${content}</svg>`;
}

const GOLD = "#d4af70";
const CREAM = "#f0ebe0";
const INK = "#0c0c0c";

function noirPoster() {
  return frame(
    1000,
    1400,
    `
    <rect x="55" y="55" width="890" height="1290" fill="none" stroke="${GOLD}" stroke-opacity="0.4" stroke-width="2"/>
    <circle cx="500" cy="610" r="330" fill="none" stroke="${GOLD}" stroke-opacity="0.12" stroke-width="1"/>
    <circle cx="500" cy="610" r="250" fill="none" stroke="${GOLD}" stroke-opacity="0.18" stroke-width="1"/>
    ${txt(500, 150, "PRESENTED BY FAMOUS GRAPHICS", 22, GOLD, { anchor: "middle", spacing: 8 })}
    ${txt(500, 560, "NOIR", 210, "#ffffff", { anchor: "middle", weight: 900, family: "Arial", spacing: 6 })}
    ${txt(500, 745, "NIGHT", 210, GOLD, { anchor: "middle", weight: 900, family: "Arial", spacing: 12 })}
    <line x1="210" y1="810" x2="790" y2="810" stroke="${GOLD}" stroke-opacity="0.6"/>
    ${txt(500, 875, "A NIGHT OF DESIGN, MUSIC & CULTURE", 30, "#b9b5ae", { anchor: "middle", spacing: 3 })}
    ${txt(500, 1150, "FRIDAY · 21 NOVEMBER 2026", 34, "#ffffff", { anchor: "middle", weight: 700, spacing: 4 })}
    ${txt(500, 1210, "THE GALLERY, LAGOS · 8PM", 24, "#8f8b85", { anchor: "middle", spacing: 5 })}
    ${txt(500, 1300, "NOIRNIGHT.EVENT", 22, GOLD, { anchor: "middle", spacing: 6 })}
    `,
    "#080808",
  );
}

function aureliaBoard() {
  return frame(
    1200,
    900,
    `
    <rect x="0" y="0" width="480" height="900" fill="${CREAM}"/>
    <circle cx="240" cy="380" r="145" fill="none" stroke="#121212" stroke-width="3"/>
    ${txt(240, 455, "A", 230, "#121212", { anchor: "middle", family: "Georgia", italic: true })}
    ${txt(240, 620, "AURELIA", 42, "#121212", { anchor: "middle", weight: 700, spacing: 12, family: "Georgia" })}
    ${txt(240, 665, "BEAUTY · WELLNESS", 18, "#6a6258", { anchor: "middle", spacing: 6 })}
    <rect x="540" y="90" width="560" height="300" rx="14" fill="#171717" stroke="#292929"/>
    ${txt(590, 180, "BRAND IDENTITY", 18, GOLD, { spacing: 5 })}
    ${txt(590, 255, "AURELIA", 62, "#ffffff", { family: "Georgia", weight: 700, spacing: 3 })}
    ${txt(590, 305, "Quiet luxury, made tangible.", 24, "#9b978f", { family: "Georgia" })}
    <rect x="540" y="430" width="265" height="360" rx="10" fill="#1c1c1c" stroke="#292929"/>
    <rect x="835" y="430" width="265" height="360" rx="10" fill="#1c1c1c" stroke="#292929"/>
    ${txt(672, 560, "A", 120, GOLD, { anchor: "middle", family: "Georgia", italic: true })}
    ${txt(672, 690, "AURELIA", 24, "#ffffff", { anchor: "middle", family: "Georgia", spacing: 2 })}
    ${txt(967, 560, "A", 110, "#ffffff", { anchor: "middle", family: "Georgia" })}
    ${txt(967, 690, "AURELIA", 22, GOLD, { anchor: "middle", spacing: 4 })}
    ${txt(967, 730, "EST. 2026", 15, "#8f8b85", { anchor: "middle", spacing: 4 })}
    `,
    "#101010",
  );
}

function glowLabPack() {
  const card = (x: number, bg: string, label: string, sub: string, accent: string) => `
    <rect x="${x}" y="180" width="340" height="640" rx="18" fill="${bg}"/>
    <circle cx="${x + 170}" cy="420" r="105" fill="${accent}" opacity="0.16"/>
    <rect x="${x + 125}" y="335" width="90" height="170" rx="40" fill="${accent}" opacity="0.85"/>
    ${txt(x + 170, 585, label, 34, "#1e1b18", { anchor: "middle", weight: 700, spacing: 2 })}
    ${txt(x + 170, 630, sub, 17, "#6f675e", { anchor: "middle", spacing: 4 })}
    <line x1="${x + 110}" y1="665" x2="${x + 230}" y2="665" stroke="${accent}" stroke-width="2"/>
  `;
  return frame(
    1200,
    1000,
    `
    ${txt(600, 95, "GLOW LAB", 52, "#ffffff", { anchor: "middle", weight: 700, spacing: 10 })}
    ${txt(600, 135, "SOCIAL MEDIA CAMPAIGN · 2026", 18, GOLD, { anchor: "middle", spacing: 6 })}
    ${card(70, "#efe6da", "DAILY GLOW", "SKINCARE ESSENTIALS", "#b08b62")}
    ${card(430, "#e8ddd4", "SOFT TOUCH", "HYDRATING SERUM", "#a9776b")}
    ${card(790, "#1d1b19", "NIGHT RESET", "RESTORE & RENEW", GOLD)}
    ${txt(600, 910, "CONSISTENT VISUALS · MEASURABLE IMPACT", 17, "#7d7871", { anchor: "middle", spacing: 5 })}
    `,
    "#111111",
  );
}

function cafeFlyer() {
  return frame(
    1000,
    1400,
    `
    <rect x="0" y="0" width="1000" height="420" fill="#8b3f2e"/>
    <circle cx="500" cy="215" r="120" fill="#f2e5d2" opacity="0.12"/>
    <path d="M420 150 h140 v90 a70 70 0 0 1 -140 0 z" fill="#f3e7d4"/>
    <path d="M560 175 h35 a35 35 0 0 1 0 70 h-35" fill="none" stroke="#f3e7d4" stroke-width="16"/>
    ${txt(500, 660, "BREW & CO", 96, "#2b1b14", { anchor: "middle", weight: 900, spacing: 2 })}
    ${txt(500, 735, "FRESH COFFEE. SLOW MORNINGS.", 30, "#8b3f2e", { anchor: "middle", weight: 700, spacing: 2 })}
    <line x1="200" y1="800" x2="800" y2="800" stroke="#cbbda9" stroke-width="2"/>
    ${txt(500, 890, "Single-origin beans, baked pastries and a little room to breathe.", 27, "#5a4b41", { anchor: "middle" })}
    ${txt(500, 1040, "OPEN DAILY · 7AM - 6PM", 34, "#2b1b14", { anchor: "middle", weight: 700, spacing: 3 })}
    ${txt(500, 1100, "14 WILLIAMS STREET · LAGOS", 24, "#7a6659", { anchor: "middle", spacing: 4 })}
    <rect x="290" y="1200" width="420" height="70" rx="35" fill="#8b3f2e"/>
    ${txt(500, 1245, "COME AS YOU ARE", 24, "#fff8ee", { anchor: "middle", weight: 700, spacing: 5 })}
    `,
    "#f4ead9",
  );
}

function summitPoster() {
  return frame(
    1000,
    1400,
    `
    ${Array.from({ length: 9 }, (_, i) => `<line x1="${100 + i * 100}" y1="80" x2="${100 + i * 100}" y2="1320" stroke="${GOLD}" stroke-opacity="0.07"/>`).join("")}
    ${txt(100, 170, "FAMOUS GRAPHICS PRESENTS", 20, GOLD, { spacing: 6 })}
    ${txt(100, 520, "SUMMIT", 150, "#ffffff", { weight: 900, spacing: -2 })}
    ${txt(100, 670, "2026", 150, GOLD, { weight: 900 })}
    ${txt(100, 770, "IDEAS  /  DESIGN  /  FUTURE", 30, "#9aa3b2", { spacing: 4 })}
    <rect x="100" y="840" width="800" height="2" fill="${GOLD}" opacity="0.5"/>
    ${txt(100, 930, "A ONE-DAY CREATIVE CONFERENCE", 28, "#ffffff", { weight: 700, spacing: 2 })}
    ${txt(100, 990, "12 SEPTEMBER 2026 · THE ARTS CENTRE", 22, "#8d95a3", { spacing: 3 })}
    ${txt(100, 1250, "REGISTER NOW", 24, GOLD, { weight: 700, spacing: 6 })}
    `,
    "#0b1220",
  );
}

function logoSheet() {
  return frame(
    1200,
    900,
    `
    ${txt(90, 100, "STUDIO MARK", 46, "#111111", { weight: 700, spacing: 4 })}
    ${txt(90, 140, "LOGO SYSTEM · PRIMARY & SECONDARY MARKS", 17, "#77716a", { spacing: 4 })}
    <rect x="70" y="200" width="320" height="280" rx="12" fill="#ffffff" stroke="#ded8cf"/>
    ${txt(230, 360, "SM", 110, "#111111", { anchor: "middle", weight: 900 })}
    <rect x="440" y="200" width="320" height="280" rx="12" fill="#111111"/>
    ${txt(600, 360, "SM", 110, GOLD, { anchor: "middle", weight: 900 })}
    <rect x="810" y="200" width="320" height="280" rx="12" fill="#f3efe8" stroke="#ded8cf"/>
    <circle cx="970" cy="330" r="72" fill="none" stroke="#111111" stroke-width="4"/>
    ${txt(970, 352, "SM", 48, "#111111", { anchor: "middle", weight: 900 })}
    <line x1="70" y1="550" x2="1130" y2="550" stroke="#d5cec3"/>
    ${txt(90, 620, "STUDIO MARK", 34, "#111111", { weight: 700, spacing: 8 })}
    ${txt(90, 660, "CREATIVE DIRECTION · VISUAL IDENTITY", 17, "#77716a", { spacing: 4 })}
    <rect x="70" y="720" width="480" height="100" rx="8" fill="#111111"/>
    ${txt(310, 782, "STUDIO MARK", 28, "#ffffff", { anchor: "middle", spacing: 6 })}
    `,
    "#f7f4ee",
  );
}

function fashionBanner() {
  return frame(
    1600,
    900,
    `
    <rect x="0" y="0" width="700" height="900" fill="#d9d3c8"/>
    <rect x="90" y="90" width="520" height="720" rx="260" fill="#b9ae9d"/>
    <circle cx="350" cy="350" r="150" fill="#8c8071" opacity="0.5"/>
    <path d="M120 810 Q350 520 580 810 Z" fill="#7e7365" opacity="0.6"/>
    ${txt(820, 250, "FRAME", 170, "#111111", { weight: 900, spacing: -4 })}
    ${txt(820, 340, "SPRING / SUMMER 2026", 27, "#5d564d", { spacing: 8 })}
    <line x1="820" y1="400" x2="1480" y2="400" stroke="#a89f92" stroke-width="2"/>
    ${txt(820, 500, "Clothes that hold their shape.", 46, "#111111", { family: "Georgia" })}
    ${txt(820, 575, "And yours.", 46, GOLD, { family: "Georgia", italic: true })}
    <rect x="820" y="680" width="330" height="76" rx="38" fill="#111111"/>
    ${txt(985, 728, "EXPLORE COLLECTION", 20, "#ffffff", { anchor: "middle", weight: 700, spacing: 3 })}
    `,
    "#f0ece5",
  );
}

function youtubeThumbnail() {
  return frame(
    1280,
    720,
    `
    <path d="M0 0 L360 0 L150 720 L0 720 Z" fill="#f2cf55" opacity="0.12"/>
    <rect x="60" y="60" width="1160" height="600" rx="20" fill="none" stroke="#f2cf55" stroke-opacity="0.35" stroke-width="3"/>
    ${txt(110, 260, "DESIGN LIKE", 108, "#ffffff", { weight: 900 })}
    ${txt(110, 390, "A PRO", 150, "#f2cf55", { weight: 900 })}
    ${txt(115, 470, "5 RULES THAT CHANGE EVERYTHING", 27, "#d8d4cb", { spacing: 4 })}
    <rect x="920" y="210" width="240" height="240" rx="24" fill="#f2cf55" opacity="0.15"/>
    ${txt(1040, 375, "05", 150, "#f2cf55", { anchor: "middle", weight: 900 })}
    `,
    "#0d0d0d",
  );
}

function businessCards() {
  return frame(
    1200,
    900,
    `
    <g transform="rotate(-9 480 430)">
      <rect x="180" y="230" width="600" height="350" rx="18" fill="#0d0d0d" stroke="#333"/>
      <rect x="225" y="275" width="510" height="260" rx="10" fill="none" stroke="${GOLD}" stroke-opacity="0.5"/>
      ${txt(275, 390, "MERIDIAN", 54, "#ffffff", { weight: 700, spacing: 8 })}
      ${txt(277, 435, "CREATIVE STUDIO", 20, GOLD, { spacing: 6 })}
    </g>
    <g transform="rotate(8 760 580)">
      <rect x="500" y="470" width="600" height="350" rx="18" fill="#161616" stroke="#333"/>
      ${txt(570, 600, "M", 110, GOLD, { family: "Georgia", italic: true })}
      ${txt(570, 690, "hello@meridian.studio", 22, "#b2ada5")}
    </g>
    `,
    "#111111",
  );
}

function propertyFlyer() {
  return frame(
    1000,
    1400,
    `
    <rect x="70" y="70" width="860" height="520" fill="#2b2f2c"/>
    <rect x="120" y="130" width="760" height="400" fill="#3f4742"/>
    <path d="M120 530 L400 280 L600 460 L760 330 L880 530 Z" fill="#59635c" opacity="0.7"/>
    <circle cx="720" cy="220" r="55" fill="${GOLD}" opacity="0.7"/>
    ${txt(70, 700, "THE RESIDENCE", 68, "#151515", { family: "Georgia", weight: 700 })}
    ${txt(70, 755, "A NEW STANDARD OF CITY LIVING", 22, GOLD, { spacing: 6 })}
    <line x1="70" y1="810" x2="930" y2="810" stroke="#d5cec3" stroke-width="2"/>
    ${txt(70, 890, "3 BEDROOMS  ·  2 BATHROOMS  ·  1,840 SQ FT", 26, "#333", { spacing: 2 })}
    ${txt(70, 960, "Private terrace, concierge service and a view that never gets old.", 25, "#6a655e")}
    <rect x="70" y="1050" width="860" height="180" rx="12" fill="#151515"/>
    ${txt(110, 1125, "PRIVATE VIEWINGS", 22, GOLD, { spacing: 6 })}
    ${txt(110, 1180, "BY APPOINTMENT · +234 801 234 5678", 26, "#ffffff", { weight: 700 })}
    `,
    "#f6f4f0",
  );
}

function solaceSocial() {
  const bottle = (x: number, height: number, color: string) => `
    <rect x="${x}" y="${620 - height}" width="130" height="${height}" rx="35" fill="${color}"/>
    <rect x="${x + 40}" y="${620 - height - 45}" width="50" height="50" rx="8" fill="#3c352e"/>
  `;
  return frame(
    1200,
    1200,
    `
    ${txt(600, 150, "SOLACE", 76, "#2d2823", { anchor: "middle", family: "Georgia", spacing: 14 })}
    ${txt(600, 205, "SKINCARE WITH INTENTION", 20, "#8a7e70", { anchor: "middle", spacing: 7 })}
    ${bottle(290, 330, "#c7b39b")}
    ${bottle(540, 430, "#a99074")}
    ${bottle(790, 280, "#d9cbb8")}
    <line x1="330" y1="700" x2="870" y2="700" stroke="#c6bba9"/>
    ${txt(600, 800, "SIMPLE ROUTINE. VISIBLE RESULTS.", 30, "#2d2823", { anchor: "middle", weight: 700, spacing: 3 })}
    ${txt(600, 860, "CLEAN FORMULAS · NO COMPROMISES", 18, "#8a7e70", { anchor: "middle", spacing: 5 })}
    <rect x="430" y="950" width="340" height="76" rx="38" fill="#2d2823"/>
    ${txt(600, 998, "DISCOVER THE RANGE", 19, "#f5efe5", { anchor: "middle", weight: 700, spacing: 3 })}
    `,
    "#eee7db",
  );
}

function tasteFest() {
  return frame(
    1000,
    1400,
    `
    <circle cx="500" cy="520" r="300" fill="#e07a3f" opacity="0.14"/>
    <circle cx="500" cy="520" r="220" fill="none" stroke="#e07a3f" stroke-opacity="0.5" stroke-width="2"/>
    ${txt(500, 130, "FAMOUS GRAPHICS · EVENT SERIES", 19, GOLD, { anchor: "middle", spacing: 6 })}
    ${txt(500, 500, "TASTE", 150, "#ffffff", { anchor: "middle", weight: 900 })}
    ${txt(500, 650, "FEST", 150, "#e07a3f", { anchor: "middle", weight: 900, spacing: 8 })}
    ${txt(500, 740, "A CELEBRATION OF FOOD & CULTURE", 26, "#c9b6a5", { anchor: "middle", spacing: 3 })}
    <line x1="200" y1="820" x2="800" y2="820" stroke="${GOLD}" stroke-opacity="0.6"/>
    ${txt(500, 930, "18 - 19 OCTOBER 2026", 38, "#ffffff", { anchor: "middle", weight: 700 })}
    ${txt(500, 995, "CIVIC GARDENS · FREE ENTRY", 24, "#a89688", { anchor: "middle", spacing: 4 })}
    `,
    "#1a0f0a",
  );
}

const artwork = [
  { file: "noir-night.png", svg: noirPoster },
  { file: "aurelia-brand.png", svg: aureliaBoard },
  { file: "glow-lab-social.png", svg: glowLabPack },
  { file: "brew-co-flyer.png", svg: cafeFlyer },
  { file: "summit-poster.png", svg: summitPoster },
  { file: "studio-mark-logo.png", svg: logoSheet },
  { file: "frame-fashion-banner.png", svg: fashionBanner },
  { file: "design-like-a-pro.png", svg: youtubeThumbnail },
  { file: "meridian-cards.png", svg: businessCards },
  { file: "the-residence.png", svg: propertyFlyer },
  { file: "solace-skincare.png", svg: solaceSocial },
  { file: "taste-fest.png", svg: tasteFest },
];

const schemaSql = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at INTEGER DEFAULT (unixepoch()) NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS categories_slug_unique ON categories (slug);
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  featured INTEGER DEFAULT 0 NOT NULL,
  status TEXT DEFAULT 'draft' NOT NULL,
  tags TEXT NOT NULL DEFAULT '[]',
  views INTEGER DEFAULT 0 NOT NULL,
  created_at INTEGER DEFAULT (unixepoch()) NOT NULL,
  updated_at INTEGER DEFAULT (unixepoch()) NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS projects_slug_unique ON projects (slug);
CREATE INDEX IF NOT EXISTS projects_status_created_idx ON projects (status, created_at);
CREATE INDEX IF NOT EXISTS projects_category_idx ON projects (category_id);
CREATE INDEX IF NOT EXISTS projects_featured_idx ON projects (featured);
CREATE TABLE IF NOT EXISTS project_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  original_filename TEXT NOT NULL,
  image_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  preview_url TEXT NOT NULL,
  blur_data_url TEXT NOT NULL DEFAULT '',
  mime_type TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER DEFAULT (unixepoch()) NOT NULL
);
CREATE INDEX IF NOT EXISTS project_images_project_idx ON project_images (project_id);
CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY NOT NULL,
  brand_name TEXT NOT NULL DEFAULT 'FAMOUS GRAPHICS',
  logo_url TEXT NOT NULL DEFAULT '',
  brand_description TEXT NOT NULL DEFAULT '',
  hero_title TEXT NOT NULL DEFAULT 'WE TURN IDEAS INTO VISUAL IMPACT.',
  hero_description TEXT NOT NULL DEFAULT '',
  whatsapp_number TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  social_links TEXT NOT NULL DEFAULT '{}',
  updated_at INTEGER DEFAULT (unixepoch()) NOT NULL
);
CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  email TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at INTEGER DEFAULT (unixepoch()) NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS admin_users_email_unique ON admin_users (email);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY NOT NULL,
  admin_id INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  created_at INTEGER DEFAULT (unixepoch()) NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_admin_idx ON sessions (admin_id);
CREATE TABLE IF NOT EXISTS analytics (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL DEFAULT 'view',
  created_at INTEGER DEFAULT (unixepoch()) NOT NULL
);
CREATE INDEX IF NOT EXISTS analytics_project_idx ON analytics (project_id);
`;

const categoryData = [
  ["Flyer Design", "Promotional flyers that turn attention into action."],
  ["Poster Design", "Statement posters with visual impact."],
  ["Logo Design", "Memorable marks built to represent a brand."],
  ["Brand Identity", "Complete visual systems for consistent brands."],
  ["Social Media Design", "Scroll-stopping content for every platform."],
  ["Business Cards", "Printed introductions that leave an impression."],
  ["Event Graphics", "Bold visuals for events, launches and experiences."],
  ["Banner Design", "Web and print banners with a clear message."],
  ["YouTube Thumbnails", "Thumbnails designed to earn the click."],
  ["Other Creative Designs", "Everything else that needs a creative touch."],
] as const;

type SeedProject = {
  art: string;
  secondary?: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  featured: boolean;
  status: "published" | "draft";
  daysAgo: number;
};

const projectData: SeedProject[] = [
  {
    art: "noir-night.png",
    secondary: "summit-poster.png",
    title: "Noir Night - Event Poster",
    description:
      "A premium event poster built around contrast and restraint. Oversized editorial typography, a fine gold frame and a disciplined monochrome palette give the campaign an unmistakable presence.",
    category: "Event Graphics",
    tags: ["poster", "event", "luxury", "typography"],
    featured: true,
    status: "published" as const,
    daysAgo: 1,
  },
  {
    art: "aurelia-brand.png",
    secondary: "studio-mark-logo.png",
    title: "Aurelia - Brand Identity",
    description:
      "A complete identity system for a beauty brand: a serif monogram, stationery, packaging language and a quiet luxury palette that feels both modern and timeless.",
    category: "Brand Identity",
    tags: ["branding", "luxury", "identity", "logo"],
    featured: true,
    status: "published" as const,
    daysAgo: 2,
  },
  {
    art: "glow-lab-social.png",
    title: "Glow Lab - Social Media Campaign",
    description:
      "A flexible set of social templates with a warm, natural palette. Each layout keeps the product at the centre while making the message clear at a glance.",
    category: "Social Media Design",
    tags: ["social media", "skincare", "campaign"],
    featured: false,
    status: "published" as const,
    daysAgo: 3,
  },
  {
    art: "brew-co-flyer.png",
    title: "Brew & Co - Cafe Flyer",
    description:
      "A friendly, tactile flyer for a neighbourhood coffee shop. Warm paper tones and a simple cup illustration keep the design grounded and approachable.",
    category: "Flyer Design",
    tags: ["flyer", "cafe", "print", "illustration"],
    featured: true,
    status: "published" as const,
    daysAgo: 5,
  },
  {
    art: "summit-poster.png",
    title: "Summit 2026 - Conference Poster",
    description:
      "A confident conference poster using a dark blue field, precise grid and metallic gold accents to communicate a serious creative gathering.",
    category: "Poster Design",
    tags: ["poster", "conference", "typography"],
    featured: false,
    status: "published" as const,
    daysAgo: 7,
  },
  {
    art: "studio-mark-logo.png",
    title: "Studio Mark - Logo System",
    description:
      "A modular monogram with primary, reversed and emblem variations - designed to stay recognisable from a favicon to a storefront sign.",
    category: "Logo Design",
    tags: ["logo", "monogram", "identity"],
    featured: false,
    status: "published" as const,
    daysAgo: 9,
  },
  {
    art: "frame-fashion-banner.png",
    title: "Frame - Fashion Campaign Banner",
    description:
      "An editorial web banner pairing generous negative space with a restrained type system, built to showcase a seasonal collection.",
    category: "Banner Design",
    tags: ["banner", "fashion", "editorial", "web"],
    featured: false,
    status: "published" as const,
    daysAgo: 12,
  },
  {
    art: "design-like-a-pro.png",
    title: "Design Like a Pro - Thumbnail",
    description:
      "A high-contrast YouTube thumbnail designed for a crowded feed: three words, one clear focal point and instant recognition at small sizes.",
    category: "YouTube Thumbnails",
    tags: ["youtube", "thumbnail", "video"],
    featured: false,
    status: "published" as const,
    daysAgo: 15,
  },
  {
    art: "meridian-cards.png",
    title: "Meridian - Business Cards",
    description:
      "Premium business cards with a soft-touch black finish and minimal gold detailing. A small detail that makes a memorable first impression.",
    category: "Business Cards",
    tags: ["business cards", "print", "corporate"],
    featured: false,
    status: "published" as const,
    daysAgo: 18,
  },
  {
    art: "the-residence.png",
    title: "The Residence - Property Flyer",
    description:
      "A refined property flyer that balances architectural imagery with clear, scannable details for prospective buyers.",
    category: "Flyer Design",
    tags: ["flyer", "real estate", "print"],
    featured: false,
    status: "published" as const,
    daysAgo: 22,
  },
  {
    art: "solace-skincare.png",
    title: "Solace - Product Social Post",
    description:
      "A calm product-focused social post for a skincare launch, with a neutral palette and a layout that lets the range speak for itself.",
    category: "Social Media Design",
    tags: ["social media", "product", "beauty"],
    featured: false,
    status: "draft" as const,
    daysAgo: 26,
  },
  {
    art: "taste-fest.png",
    title: "Taste Fest - Festival Poster",
    description:
      "A warm, energetic poster for a food and culture festival. Bold type and a circular motif create a sense of celebration.",
    category: "Event Graphics",
    tags: ["event", "festival", "poster"],
    featured: false,
    status: "draft" as const,
    daysAgo: 30,
  },
];

async function main() {
  console.log("Initializing database...");
  await turso.executeMultiple(schemaSql);

  const [existingAdmin] = await db.select().from(adminUsers).limit(1);
  if (!existingAdmin) {
    const email = (process.env.ADMIN_EMAIL ?? "admin@famousgraphics.example").toLowerCase();
    const password = process.env.ADMIN_PASSWORD ?? "FamousGraphics2026!";
    await db.insert(adminUsers).values({ email, passwordHash: hashPassword(password) });
    console.log(`Admin created: ${email}`);
  } else {
    console.log("Admin account already exists - keeping current credentials.");
  }

  const [existingSettings] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  if (!existingSettings) {
    await db.insert(siteSettings).values({
      id: 1,
      ...DEFAULT_SETTINGS,
      whatsappNumber: process.env.WHATSAPP_NUMBER ?? "",
      email: process.env.SITE_EMAIL ?? DEFAULT_SETTINGS.email,
    });
  }

  // Prepare the supplied brand logo for web (transparent WebP + favicon).
  try {
    const logoPath = path.join(process.cwd(), "FAMOUS GRAPHICS LOGO.png");
    const source = await readFile(logoPath);
    const trimmed = sharp(source, { failOn: "error" }).trim();
    const metadata = await sharp(source).metadata();
    const size = Math.min(metadata.width ?? 512, metadata.height ?? 512);
    const logo = await trimmed
      .resize({ width: 512, height: Math.round((512 * (metadata.height ?? 1)) / (metadata.width ?? 1)), fit: "inside", withoutEnlargement: false })
      .webp({ quality: 92 })
      .toBuffer();
    const favicon = await sharp(source)
      .trim()
      .resize(128, 128, { fit: "inside", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    const logoUrl = await putObject("brand/logo.webp", logo, "image/webp");
    await putObject("brand/favicon.png", favicon, "image/png");
    await db
      .update(siteSettings)
      .set({ logoUrl, updatedAt: new Date() })
      .where(eq(siteSettings.id, 1));
    console.log(`Brand logo optimized (${size}px source → 512px WebP).`);
  } catch (error) {
    console.warn("Logo preparation skipped:", error instanceof Error ? error.message : error);
  }

  const existingCategories = await db.select().from(categories);
  if (!existingCategories.length) {
    await db.insert(categories).values(
      categoryData.map(([name, description]) => ({
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        description,
      })),
    );
    console.log(`Created ${categoryData.length} categories.`);
  }

  const [projectCount] = await db.select({ value: sql<number>`count(*)` }).from(projects);
  if (Number(projectCount?.value ?? 0) > 0) {
    console.log("Projects already exist - skipping sample generation.");
    return;
  }

  console.log("Rendering and optimizing sample designs...");
  const categoryRows = await db.select().from(categories);
  const categoryByName = new Map(categoryRows.map((row) => [row.name, row.id]));

  for (const [index, spec] of projectData.entries()) {
    const png = new Resvg(artwork.find((item) => item.file === spec.art)!.svg(), {
      font: { loadSystemFonts: false, fontFiles, defaultFontFamily: "Arial" },
    })
      .render()
      .asPng();
    const image = await processImage(
      new File([new Uint8Array(png)], spec.art, { type: "image/png" }),
      "projects",
    );

    const secondarySpec = spec.secondary
      ? projectData.find((item) => item.art === spec.secondary)
      : undefined;
    const secondaryPng = secondarySpec
      ? new Resvg(artwork.find((item) => item.file === secondarySpec.art)!.svg(), {
          font: { loadSystemFonts: false, fontFiles, defaultFontFamily: "Arial" },
        })
          .render()
          .asPng()
      : null;
    const secondary = secondaryPng
      ? await processImage(
          new File([new Uint8Array(secondaryPng)], secondarySpec!.art, { type: "image/png" }),
          "projects",
        )
      : null;

    const createdAt = new Date(Date.now() - spec.daysAgo * 24 * 60 * 60 * 1000);
    const slug = spec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const [project] = await db
      .insert(projects)
      .values({
        title: spec.title,
        slug,
        description: spec.description,
        categoryId: categoryByName.get(spec.category) ?? null,
        tags: JSON.stringify(spec.tags),
        featured: spec.featured,
        status: spec.status,
        views: 20 + ((index * 37) % 180),
        createdAt,
        updatedAt: createdAt,
      })
      .returning();

    await db.insert(projectImages).values([
      {
        projectId: project.id,
        originalFilename: image.originalFilename,
        imageUrl: image.imageUrl,
        thumbnailUrl: image.thumbnailUrl,
        previewUrl: image.previewUrl,
        blurDataUrl: image.blurDataUrl,
        mimeType: image.mimeType,
        fileSize: image.fileSize,
        width: image.width,
        height: image.height,
        displayOrder: 0,
      },
      ...(secondary
        ? [
            {
              projectId: project.id,
              originalFilename: secondary.originalFilename,
              imageUrl: secondary.imageUrl,
              thumbnailUrl: secondary.thumbnailUrl,
              previewUrl: secondary.previewUrl,
              blurDataUrl: secondary.blurDataUrl,
              mimeType: secondary.mimeType,
              fileSize: secondary.fileSize,
              width: secondary.width,
              height: secondary.height,
              displayOrder: 1,
            },
          ]
        : []),
    ]);
    console.log(`  ${index + 1}/${projectData.length}: ${spec.title}`);
  }

  console.log("Seed complete.");
  console.log(`Admin login: ${process.env.ADMIN_EMAIL ?? "admin@famousgraphics.example"}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
