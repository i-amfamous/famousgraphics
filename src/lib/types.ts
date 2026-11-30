export type CardImage = {
  id?: number;
  imageUrl: string;
  thumbnailUrl: string;
  previewUrl: string;
  blurDataUrl?: string | null;
  width?: number;
  height?: number;
};

export type ProjectCardData = {
  id: number;
  title: string;
  slug: string;
  description: string;
  tags?: string | null;
  createdAt: Date | string;
  category: { name: string; slug: string } | null;
  images: CardImage[];
};

export type UploadedImage = {
  id?: number;
  originalFilename: string;
  imageUrl: string;
  thumbnailUrl: string;
  previewUrl: string;
  blurDataUrl: string;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  displayOrder?: number;
};

export type AdminProjectRow = {
  id: number;
  title: string;
  slug: string;
  status: "draft" | "published";
  featured: boolean;
  views: number;
  updatedAt: Date | string;
  category: { name: string } | null;
  images: { thumbnailUrl: string }[];
};

export type CategoryCardData = {
  id: number;
  name: string;
  slug: string;
  description: string;
  projectCount: number;
};
