import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { routes } from "@/lib/routes";

const pages: { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: routes.home, changeFrequency: "monthly", priority: 1 },
  { path: routes.menu, changeFrequency: "weekly", priority: 0.9 },
  { path: routes.about, changeFrequency: "monthly", priority: 0.6 },
  { path: routes.gallery, changeFrequency: "monthly", priority: 0.6 },
  { path: routes.contact, changeFrequency: "monthly", priority: 0.6 },
  { path: routes.privacy, changeFrequency: "yearly", priority: 0.3 },
  { path: routes.cookies, changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16");

  return pages.map(({ path, changeFrequency, priority }) => ({
    url: path === routes.home ? SITE.url : new URL(path, SITE.url).toString(),
    lastModified,
    changeFrequency,
    priority,
  }));
}
