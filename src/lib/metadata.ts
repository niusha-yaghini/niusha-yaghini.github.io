import type { Metadata } from "next";
import { profile } from "@/data/profile";

// Static exports bake these URLs into the HTML, even when built for preview.
const site = new URL("https://niusha-yaghini.github.io/");

if (
  !["http:", "https:"].includes(site.protocol) ||
  site.username ||
  site.password ||
  site.pathname !== "/" ||
  site.search ||
  site.hash
) {
  throw new Error(
    "SITE_URL must be an HTTP(S) origin with no credentials, path, query or fragment.",
  );
}

export const origin = site.origin + "/portfolio";

const socialImage = {
  url: new URL("/portfolio/images/brand/social-portfolio-v2.png", site).href,
  width: 1200,
  height: 627,
  type: "image/png",
  alt: `${profile.name}, AI Engineer & Published Researcher, beside a lavender and sage manifold.`,
};

export function meta(
  path: string,
  title: string,
  description: string,
  image?: string,
): Metadata {
  const fullTitle =
    path === "/" ? profile.name + " | " + title : title + " — " + profile.name;
  // Keep SVG artwork on the site and use the branded PNG for social previews.
  const preview =
    image && /\.(png|jpe?g)$/i.test(image)
      ? { url: new URL(image, site).href }
      : socialImage;
  return {
    metadataBase: site,
    title: fullTitle,
    description,
    alternates: { canonical: origin + path + (path === "/" ? "" : "/") },
    openGraph: {
      title: fullTitle,
      description,
      siteName: profile.name,
      type: path.startsWith("/blog/") ? "article" : "website",
      url: origin + path + (path === "/" ? "" : "/"),
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [preview],
    },
  };
}
