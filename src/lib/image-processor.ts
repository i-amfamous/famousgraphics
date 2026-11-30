import { randomUUID } from "node:crypto";
import sharp, { type Sharp } from "sharp";

import { putObject } from "./storage";

const MAX_FILE_SIZE = 12 * 1024 * 1024;
const MAX_DIMENSION = 2600;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const ALLOWED_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "avif"]);

export type ProcessedImage = {
  originalFilename: string;
  imageUrl: string;
  thumbnailUrl: string;
  previewUrl: string;
  blurDataUrl: string;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  storageKeys: string[];
};

function extensionOf(filename: string) {
  return filename.split(".").pop()?.toLowerCase() ?? "";
}

export function validateFile(file: File) {
  // Some clients omit the MIME type; the real format is verified below with Sharp.
  if (file.type && !ALLOWED_TYPES.has(file.type) && file.type !== "application/octet-stream") {
    throw new Error("Only JPG, PNG, WebP and AVIF images are allowed");
  }
  if (!ALLOWED_EXTENSIONS.has(extensionOf(file.name))) {
    throw new Error("The file extension does not match a supported image type");
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Images must be smaller than 12 MB");
  }
  if (file.size === 0) throw new Error("The image is empty");
}

async function makeVariant(
  input: Sharp,
  maxWidth: number,
  quality: number,
) {
  return input
    .clone()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality, effort: 4 })
    .toBuffer({ resolveWithObject: true });
}

export async function processImage(
  file: File,
  folder = "projects",
): Promise<ProcessedImage> {
  validateFile(file);

  const input = Buffer.from(await file.arrayBuffer());
  const metadata = await sharp(input, { failOn: "error" }).metadata();
  if (
    !metadata.width ||
    !metadata.height ||
    metadata.width > 20000 ||
    metadata.height > 20000
  ) {
    throw new Error("Image dimensions could not be verified");
  }
  if (!metadata.format || !["jpeg", "png", "webp", "avif"].includes(metadata.format)) {
    throw new Error("Only JPG, PNG, WebP and AVIF images are allowed");
  }

  const pipeline = sharp(input, { failOn: "error" }).rotate();
  const full = await makeVariant(pipeline, MAX_DIMENSION, 88);
  const preview = await makeVariant(pipeline, 1200, 84);
  const thumbnail = await makeVariant(pipeline, 640, 80);
  const blur = await pipeline
    .clone()
    .resize({ width: 16, withoutEnlargement: true })
    .webp({ quality: 35 })
    .toBuffer();

  const id = randomUUID();
  const keys = {
    full: `${folder}/${id}-full.webp`,
    preview: `${folder}/${id}-preview.webp`,
    thumbnail: `${folder}/${id}-thumb.webp`,
  };

  const [imageUrl, previewUrl, thumbnailUrl] = await Promise.all([
    putObject(keys.full, full.data, "image/webp"),
    putObject(keys.preview, preview.data, "image/webp"),
    putObject(keys.thumbnail, thumbnail.data, "image/webp"),
  ]);

  return {
    originalFilename: file.name,
    imageUrl,
    previewUrl,
    thumbnailUrl,
    blurDataUrl: `data:image/webp;base64,${blur.toString("base64")}`,
    mimeType: "image/webp",
    fileSize: full.data.length + preview.data.length + thumbnail.data.length,
    width: Math.min(metadata.width, MAX_DIMENSION),
    height: Math.round(
      Math.min(metadata.width, MAX_DIMENSION) * (metadata.height / metadata.width),
    ),
    storageKeys: Object.values(keys),
  };
}

export async function removeProcessedImage(image: {
  imageUrl: string;
  previewUrl: string;
  thumbnailUrl: string;
}) {
  const { deleteObject } = await import("./storage");
  await Promise.all([
    deleteObject(image.imageUrl),
    deleteObject(image.previewUrl),
    deleteObject(image.thumbnailUrl),
  ]);
}
