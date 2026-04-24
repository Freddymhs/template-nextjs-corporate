import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

const STATIC_ROUTES = ["/", "/nosotros", "/servicios", "/precios", "/contacto"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
