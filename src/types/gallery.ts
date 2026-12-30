export type GalleryMediaType = "image" | "video";

export interface GalleryItem {
  id: string;
  type: GalleryMediaType;
  category: "Nightlife" | "Interior" | "Reels";
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  caption?: string;
  aspectClassName: string;
  instagramUrl: string;
  permissionStatus: "authorized" | "pending";
  verificationStatus: "verified" | "pending";
}
