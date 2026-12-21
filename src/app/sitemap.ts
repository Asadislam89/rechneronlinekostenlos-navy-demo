import type { MetadataRoute } from "next";
import { CALCULATORS, SITE } from "@/lib/data";

// RLK-05: lastModified = asal content date har page ki, build date nahi.
const STATIC_PAGES = [
  { path: "", priority: 1, changeFrequency: "weekly" as const, lastModified: "2026-12-21" },
  { path: "/alle-rechner", priority: 0.9, changeFrequency: "weekly" as const, lastModified: "2026-12-16" },
  { path: "/kategorien", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-16" },
  { path: "/ratgeber", priority: 0.7, changeFrequency: "monthly" as const, lastModified: "2026-12-13" },
  { path: "/ueber-uns", priority: 0.5, changeFrequency: "yearly" as const, lastModified: "2026-12-13" },
  { path: "/kontakt", priority: 0.5, changeFrequency: "yearly" as const, lastModified: "2026-12-21" },
  { path: "/impressum", priority: 0.3, changeFrequency: "yearly" as const, lastModified: "2026-12-21" },
  { path: "/datenschutzerklaerung", priority: 0.3, changeFrequency: "yearly" as const, lastModified: "2026-12-13" },
];

const CALC_DATES: Record<string, string> = {
  "brutto-netto-rechner": "2026-12-21",
  "wunschnetto-rechner": "2026-12-21",
  teilzeitrechner: "2026-12-21",
  einkommensteuerrechner: "2026-12-21",
  "urlaubsanspruch-teilzeit": "2026-12-21",
  prozentrechner: "2026-12-13",
  "mehrwertsteuer-rechner": "2026-12-13",
  arbeitszeitrechner: "2026-12-13",
  taschenrechner: "2026-12-13",
  "taschenrechner-online": "2026-12-13",
  stundenlohnrechner: "2026-12-13",
  rentenrechner: "2026-12-13",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_PAGES.map((p) => ({
      url: `${SITE.url}${p.path}`,
      lastModified: new Date(`${p.lastModified}T00:00:00+01:00`),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...CALCULATORS.map((c) => ({
      url: `${SITE.url}/rechner/${c.slug}`,
      lastModified: new Date(`${CALC_DATES[c.slug] ?? "2026-12-13"}T00:00:00+01:00`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
