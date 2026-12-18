import { MetadataRoute } from "next";
import { projects } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXTAUTH_URL || "https://iamabubakar.site";

  const staticRoutes = [
    "",
    "/projects",
    "/services",
    "/certificates",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/trademarks",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "daily" : route === "/projects" ? "weekly" : "monthly") as
      | "daily"
      | "weekly"
      | "monthly",
    priority: route === "" ? 1 : route === "/projects" ? 0.9 : 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}
