import { ArrowUpRight, NotebookPen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/content/blog";
import { articleBody, formatDate, readingTime } from "@/lib/articles";

export function Writing({ limit }: { limit?: number }) {
  const latest = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
  if (!latest.length)
    return (
      <div className="empty">
        <NotebookPen size={26} />
        <div>
          <h3>No articles published yet</h3>
          <p>
            Future notes on AI engineering, machine learning, and research will
            appear here.
          </p>
        </div>
      </div>
    );
  return (
    <ul>
      {latest.map((article) => (
        <li key={article.slug}>
          <Link className="post-link" href={"/blog/" + article.slug}>
            {article.coverImage && (
              <Image
                {...article.coverImage}
                alt={article.coverImage.alt}
                width={200}
                height={130}
              />
            )}
            <div>
              <div className="meta">
                {article.category} · {formatDate(article.date)} ·{" "}
                {readingTime(articleBody(article))}
              </div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
            </div>
            <ArrowUpRight className="shrink-0 ml-auto" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
