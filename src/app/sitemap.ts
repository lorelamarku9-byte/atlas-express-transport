import type { MetadataRoute } from "next";
import { company } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/fleet", "/work", "/industries", "/quote", "/contact", "/privacy"];
  return routes.map((r) => ({
    url: `${company.siteUrl}${r}`,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : r === "/quote" ? 0.9 : 0.7,
  }));
}
