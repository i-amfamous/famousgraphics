"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, LoaderCircle, Trash2, UploadCloud } from "lucide-react";

import { ImageFrame } from "@/components/site/image-frame";
import { cn, formatBytes } from "@/lib/utils";
import type { UploadedImage } from "@/lib/types";

function uploadFiles(files: File[], folder: string, onProgress: (percent: number) => void) {
  return new Promise<{ images: UploadedImage[]; errors: string[] }>((resolve, reject) => {
    const form = new FormData();
    form.set("folder", folder);
    files.forEach((file) => form.append("files", file));

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/uploads");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = () => {
      let data: { images?: UploadedImage[]; errors?: string[]; error?: string };
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        reject(new Error("Unexpected server response"));
        return;
      }
      if (xhr.status >= 200 && xhr.status < 300 && data.images) {
        resolve({ images: data.images, errors: data.errors ?? [] });
      } else {
        reject(new Error(data.error ?? "Upload failed"));
      }
    };
    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(form);
  });
}

export function ImageUploader({
  images,
  onChange,
  folder = "projects",
  max = 12,
  label = "Project images",
}: {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  folder?: "projects" | "brand";
  max?: number;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  async function handleFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList).slice(0, max - images.length);
    if (!files.length) return;
    setUploading(true);
    setProgress(0);
    setError("");
    try {
      const result = await uploadFiles(files, folder, setProgress);
      onChange([...images, ...result.images]);
      if (result.errors.length) setError(result.errors.join(" · "));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next.map((image, order) => ({ ...image, displayOrder: order })));
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="text-xs font-medium text-muted">{label}</label>
        <span className="text-[0.68rem] text-muted/60">{images.length} / {max} images</span>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void handleFiles(event.dataTransfer.files);
        }}
        className={cn(
          "relative rounded-xl border border-dashed p-8 text-center transition-colors",
          dragging ? "border-gold bg-gold/5" : "border-line bg-[#0d0d0d]",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple={max > 1}
          className="hidden"
          onChange={(event) => event.target.files && void handleFiles(event.target.files)}
        />
        <UploadCloud className="mx-auto size-7 text-gold/70" />
        <p className="mt-3 font-display text-sm font-semibold text-white">
          Drop images here or click to browse
        </p>
        <p className="mt-1.5 text-xs text-muted">JPG, PNG, WebP or AVIF · up to 12 MB each</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading || images.length >= max}
          className="ghost-button mt-5 !py-2 !text-xs disabled:opacity-40"
        >
          {uploading ? <LoaderCircle className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
          {uploading ? "Optimizing..." : "Choose images"}
        </button>
        {uploading && (
          <div className="mx-auto mt-5 h-1.5 max-w-xs overflow-hidden rounded-full bg-ink/10">
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>

      {error && <p className="mt-3 text-xs text-red-300">{error}</p>}

      {images.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <div key={image.imageUrl} className="group relative overflow-hidden rounded-lg border border-line bg-card">
              <div className="relative aspect-square">
                <ImageFrame
                  src={image.thumbnailUrl || image.imageUrl}
                  alt={image.originalFilename}
                  blurDataUrl={image.blurDataUrl}
                  sizes="180px"
                  className="size-full"
                />
                <span className="absolute top-2 left-2 rounded-full bg-black/70 px-2 py-0.5 font-display text-[0.62rem] font-bold text-gold">
                  {index === 0 ? "Main" : `#${index + 1}`}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 p-2">
                <span className="min-w-0 truncate text-[0.62rem] text-muted" title={image.originalFilename}>
                  {formatBytes(image.fileSize)}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move earlier"
                    disabled={index === 0}
                    onClick={() => move(index, -1)}
                    className="rounded p-1 text-muted hover:text-gold disabled:opacity-30"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move later"
                    disabled={index === images.length - 1}
                    onClick={() => move(index, 1)}
                    className="rounded p-1 text-muted hover:text-gold disabled:opacity-30"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Remove image"
                    onClick={() => onChange(images.filter((_, i) => i !== index))}
                    className="rounded p-1 text-muted hover:text-red-300"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
