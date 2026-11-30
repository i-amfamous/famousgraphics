import { and, eq, ne } from "drizzle-orm";

import { db } from "./db";
import { categories, projects, projectImages, siteSettings } from "./db/schema";
import { removeProcessedImage } from "./image-processor";
import { slugify } from "./utils";
import type { z } from "zod";
import type {
  categorySchema,
  imageInputSchema,
  projectPatchSchema,
  projectSchema,
  settingsSchema,
} from "./validation";

type ImageInput = z.infer<typeof imageInputSchema> & { id?: number };
type ProjectInput = z.infer<typeof projectSchema>;
type ProjectPatch = z.infer<typeof projectPatchSchema>;

async function uniqueSlug(title: string, excludeId?: number) {
  const base = slugify(title) || "design";
  let candidate = base;
  let suffix = 2;
  while (true) {
    const rows = await db
      .select({ id: projects.id })
      .from(projects)
      .where(
        excludeId
          ? and(eq(projects.slug, candidate), ne(projects.id, excludeId))
          : eq(projects.slug, candidate),
      )
      .limit(1);
    if (!rows.length) return candidate;
    candidate = `${base}-${suffix++}`;
  }
}

function imageValues(projectId: number, images: ImageInput[]) {
  return images.map((image, index) => ({
    projectId,
    originalFilename: image.originalFilename,
    imageUrl: image.imageUrl,
    thumbnailUrl: image.thumbnailUrl,
    previewUrl: image.previewUrl,
    blurDataUrl: image.blurDataUrl ?? "",
    mimeType: image.mimeType || "image/webp",
    fileSize: image.fileSize,
    width: image.width,
    height: image.height,
    displayOrder: image.displayOrder ?? index,
  }));
}

export async function createProject(input: ProjectInput) {
  const slug = await uniqueSlug(input.title);
  return db.transaction(async (tx) => {
    const [project] = await tx
      .insert(projects)
      .values({
        title: input.title,
        slug,
        description: input.description,
        categoryId: input.categoryId ?? null,
        tags: JSON.stringify(input.tags),
        featured: input.featured,
        status: input.status,
      })
      .returning();
    await tx.insert(projectImages).values(imageValues(project.id, input.images));
    return project;
  });
}

export async function updateProject(id: number, input: ProjectPatch) {
  const slug = input.title ? await uniqueSlug(input.title, id) : undefined;
  return db.transaction(async (tx) => {
    const [project] = await tx
      .update(projects)
      .set({
        ...(input.title !== undefined ? { title: input.title } : {}),
        ...(slug ? { slug } : {}),
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.categoryId !== undefined ? { categoryId: input.categoryId } : {}),
        ...(input.tags !== undefined ? { tags: JSON.stringify(input.tags) } : {}),
        ...(input.featured !== undefined ? { featured: input.featured } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();
    if (!project) return null;

    if (input.images !== undefined) {
      const keptIds = input.images
        .map((image) => image.id)
        .filter((value): value is number => Boolean(value));
      const existing = await tx
        .select()
        .from(projectImages)
        .where(eq(projectImages.projectId, id));
      const toRemove = existing.filter((image) => !keptIds.includes(image.id));
      for (const image of toRemove) {
        await tx.delete(projectImages).where(eq(projectImages.id, image.id));
      }

      const newImages = input.images.filter((image) => !image.id);
      if (newImages.length) {
        await tx.insert(projectImages).values(imageValues(id, newImages));
      }
      for (const image of toRemove) {
        await removeProcessedImage(image).catch(() => {});
      }
    }

    return project;
  });
}

export async function deleteProject(id: number) {
  const images = await db
    .select()
    .from(projectImages)
    .where(eq(projectImages.projectId, id));
  const [deleted] = await db.delete(projects).where(eq(projects.id, id)).returning();
  if (deleted) {
    await Promise.all(images.map((image) => removeProcessedImage(image).catch(() => {})));
  }
  return deleted ?? null;
}

export async function createCategory(input: z.infer<typeof categorySchema>) {
  const base = slugify(input.slug || input.name) || "category";
  let slug = base;
  let suffix = 2;
  while ((await db.select().from(categories).where(eq(categories.slug, slug)).limit(1)).length) {
    slug = `${base}-${suffix++}`;
  }
  const [category] = await db
    .insert(categories)
    .values({ name: input.name, slug, description: input.description })
    .returning();
  return category;
}

export async function updateCategory(
  id: number,
  input: z.infer<typeof categorySchema>,
) {
  const [category] = await db
    .update(categories)
    .set({
      name: input.name,
      description: input.description,
      ...(input.slug ? { slug: slugify(input.slug) } : {}),
    })
    .where(eq(categories.id, id))
    .returning();
  return category ?? null;
}

export async function deleteCategory(id: number) {
  // Projects keep their data; the FK sets category_id to NULL on delete.
  const [deleted] = await db.delete(categories).where(eq(categories.id, id)).returning();
  return deleted ?? null;
}

export async function updateSettings(input: z.infer<typeof settingsSchema>) {
  const [settings] = await db
    .insert(siteSettings)
    .values({
      id: 1,
      ...input,
      socialLinks: JSON.stringify(input.socialLinks),
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: {
        ...input,
        socialLinks: JSON.stringify(input.socialLinks),
        updatedAt: new Date(),
      },
    })
    .returning();
  return settings;
}
