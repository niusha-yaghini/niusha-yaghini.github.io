import type { LocalImage } from "../projects";

export type Article = {
  title: string;
  slug: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  coverImage?: LocalImage;
};

// For each published entry add a matching <slug>.md in this directory.
export const articles: Article[] = [];
