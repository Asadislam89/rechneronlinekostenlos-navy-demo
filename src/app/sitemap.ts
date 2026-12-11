import type { MetadataRoute } from "next";
import { CALCULATORS, SITE } from "@/lib/data";

const STATIC_PAGES = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/alle-rechner", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/kategorien", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/ratgeber", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/ueber-uns", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/kontakt", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/impressum", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/datenschutzerklaerung", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-11T00:00:00+01:00");
  return [
    ...STATIC_PAGES.map((p) => ({
      url: `${SITE.url}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...CALCULATORS.map((c) => ({
      url: `${SITE.url}/rechner/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
