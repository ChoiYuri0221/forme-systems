import type { MetadataRoute } from "next";
import { formeProducts, formeProjects } from "@/data/forme";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://forme-systems.vercel.app";
  const routes = ["", "/products", "/projects", "/quote"];
  return [
    ...routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: route === "" ? 1 : .8 })),
    ...formeProducts.map((item) => ({ url: `${base}/products/${item.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .7 })),
    ...formeProjects.map((item) => ({ url: `${base}/projects/${item.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .7 }))
  ];
}
