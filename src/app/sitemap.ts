import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/experience",
    "/menu",
    "/events",
    "/gallery",
    "/reservations",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `https://themythvaranasi.example${route}`,
    lastModified: new Date(),
  }));
}
