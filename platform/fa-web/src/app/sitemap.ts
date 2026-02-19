import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://foundationarchitect.org";
  const now = new Date();

  return [
    { url: `${baseUrl}/`, lastModified: now },
    { url: `${baseUrl}/about/`, lastModified: now },
    { url: `${baseUrl}/canon/`, lastModified: now },
    { url: `${baseUrl}/research/`, lastModified: now },
    { url: `${baseUrl}/contact/`, lastModified: now },
  ];
}
