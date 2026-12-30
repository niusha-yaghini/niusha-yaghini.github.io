import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { articles } from "@/content/blog";
import {
  articleBody,
  readingTime,
  formatDate,
  renderMarkdown,
} from "@/lib/articles";
import { Tags } from "@/components/projects/Grid";
import { meta } from "@/lib/metadata";
import "highlight.js/styles/github.css";
import "../syntax.css";
import { Connect, PageIntro } from "@/components/Ui";
import { Writing } from "@/components/Writing";
import { profile } from "@/data/profile";

export const dynamicParams = false;
export function generateStaticParams() {
  // Include the index so static export works even with no published posts.
  return [{ slug: [] }, ...articles.map(({ slug }) => ({ slug: [slug] }))];
}

async function current({ params }: PageProps<"/blog/[[...slug]]">) {
  const { slug } = await params;
  if (!slug?.length) return null;
  if (slug.length !== 1) notFound();
  return articles.find((a) => a.slug === slug[0]) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/blog/[[...slug]]">) {
  const article = await current(props);
  if (!article)
    return meta(
      "/blog",
      "Blog",
      "Technical writing by " +
        profile.name +
        " on applied AI, software engineering, and research.",
    );
  return meta(
    "/blog/" + article.slug,
    article.title,
    article.description,
    article.coverImage?.src,
  );
}

export default async function Post(props: PageProps<"/blog/[[...slug]]">) {
  const article = await current(props);
  if (!article)
    return (
      <>
        <div className="wrap pb-20">
          <PageIntro eyebrow="Technical writing" title="Blog" />
          <h2 className="sr-only">Articles</h2>
          <Writing />
        </div>
        <Connect />
      </>
    );
  const body = articleBody(article);
  const { headings, html } = renderMarkdown(body);
  return (
    <article className="wrap article">
      <Link href="/blog" className="text-link mt-7">
        <ArrowLeft size={17} />
        Back to Blog
      </Link>
      <header className="intro">
        <div className="meta">
          {article.category} ·{" "}
          <time dateTime={article.date}>{formatDate(article.date)}</time> ·{" "}
          {readingTime(body)}
        </div>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <Tags items={article.tags} />
      </header>
      {article.coverImage && (
        <Image
          {...article.coverImage}
          alt={article.coverImage.alt}
          width={1200}
          height={640}
          className="rounded-2xl w-full h-auto"
        />
      )}
      {headings.length > 1 && (
        <nav
          aria-label="Table of contents"
          className="my-8 p-6 bg-soft rounded-2xl"
        >
          <strong>On this page</strong>
          <ol>
            {headings.map(({ id, text }) => (
              <li key={id}>
                <a className="text-link" href={"#" + id}>
                  {text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
