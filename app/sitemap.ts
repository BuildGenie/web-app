import type { MetadataRoute } from "next";
import { getPublicBlogPosts } from "@/lib/public-api";

const siteUrl = "https://buildgenielabs.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/about",
    "/blog",
    "/work",
    "/work/prokem",
    "/ventures",
    "/ventures/maigie",
    "/ventures/cakkie",
    "/services",
    "/services/validate",
    "/services/strategy",
    "/services/marketing",
    "/services/specialist",
    "/services/technology",
    "/services/support",
    "/contact",
    "/privacy",
    "/cookies",
    "/terms",
  ];

  const staticRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" || route === "/services" ? 0.9 : 0.7,
  }));
  try {
    const articles = await getPublicBlogPosts();
    return [...staticRoutes, ...articles.map((article) => ({
      url: `${siteUrl}/blog/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))];
  } catch (error) {
    console.error("Could not include blog articles in sitemap:", error);
    return staticRoutes;
  }
}
