import type { MetadataRoute } from "next";
import { origin } from "@/lib/metadata";
import { navigation } from "@/data/profile";
import { articles } from "@/content/blog";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigation.map((link) => link.href),
    "/experience",
    ...projects.map((project) => "/projects/" + project.slug),
    ...articles.map((article) => "/blog/" + article.slug),
  ].map((path) => ({ url: origin + path + (path === "/" ? "" : "/") }));
}
