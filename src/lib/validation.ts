import { z } from "zod";

export const imageInputSchema = z.object({
  originalFilename: z.string().min(1).max(255),
  imageUrl: z.string().min(1),
  thumbnailUrl: z.string().min(1),
  previewUrl: z.string().min(1),
  blurDataUrl: z.string().default(""),
  mimeType: z.string().default("image/webp"),
  fileSize: z.number().int().nonnegative(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  displayOrder: z.number().int().nonnegative().default(0),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title is too short").max(140),
  description: z.string().trim().max(4000).default(""),
  categoryId: z.number().int().positive().nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(16).default([]),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]).default("draft"),
  images: z.array(imageInputSchema).min(1, "Add at least one image"),
});

export const projectPatchSchema = projectSchema.partial().extend({
  images: z.array(imageInputSchema.extend({ id: z.number().int().optional() })).optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(500).default(""),
  slug: z.string().trim().min(1).max(80).optional(),
});

export const settingsSchema = z.object({
  brandName: z.string().trim().min(2).max(100),
  logoUrl: z.string().max(1000).default(""),
  brandDescription: z.string().max(1000).default(""),
  heroTitle: z.string().max(200).default(""),
  heroDescription: z.string().max(1000).default(""),
  whatsappNumber: z.string().max(40).default(""),
  email: z.string().max(120).default(""),
  socialLinks: z.record(z.string(), z.string().max(1000)).default({}),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});
