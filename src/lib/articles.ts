import { readFileSync } from "node:fs";
import path from "node:path";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js";
import type { Article } from "@/content/blog";

export function articleBody(article: Article) {
  return readFileSync(
    path.join(process.cwd(), "src/content/blog", article.slug + ".md"),
    "utf8",
  );
}

export function readingTime(body: string) {
  return (
    Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220)) + " min read"
  );
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

export function renderMarkdown(body: string) {
  const md = new MarkdownIt({
    html: false,
    highlight(code, lang) {
      if (!lang || !hljs.getLanguage(lang)) return "";
      return hljs.highlight(code, { language: lang, ignoreIllegals: true })
        .value;
    },
  });
  const tokens = md.parse(body, {});
  const headings: { id: string; text: string }[] = [];
  tokens.forEach((token, index) => {
    if (token.type === "heading_open" && token.tag === "h2") {
      const text = tokens[index + 1].content;
      const id = "section-" + (headings.length + 1);
      token.attrSet("id", id);
      headings.push({ id, text });
    }
    for (const child of token.children ?? []) {
      if (child.type === "image") child.attrSet("loading", "lazy");
    }
  });
  return { headings, html: md.renderer.render(tokens, md.options, {}) };
}
