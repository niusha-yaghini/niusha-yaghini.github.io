import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { BrandIcon } from "../Brand";
import type { ProjectPreview } from "@/content/projects";
import { Reveal } from "../Reveal";

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ProjectCover({
  project: { coverImage },
  variant,
}: {
  project: ProjectPreview;
  variant: "card" | "hero";
}) {
  return (
    <div className="cover">
      <Image
        src={coverImage.src}
        alt={coverImage.alt}
        fill
        loading={variant === "hero" ? "eager" : "lazy"}
      />
      {variant === "card" && (
        <span>
          <ArrowUpRight size={20} />
        </span>
      )}
    </div>
  );
}

export function ProjectCard({ project: p }: { project: ProjectPreview }) {
  return (
    <article className="project">
      <ProjectCover project={p} variant="card" />
      <div className="meta">{p.category}</div>
      <h3>{p.shortTitle}</h3>
      <p>{p.description}</p>
      <Tags items={p.highlights} />
      <div className="project-actions">
        <Link className="text-link" href={"/projects/" + p.slug}>
          View Case Study <span className="sr-only">for {p.shortTitle}</span>
          <ArrowRight size={16} />
        </Link>
        <a
          className="repository"
          href={p.repository}
          aria-label={p.shortTitle + " on GitHub"}
          title="GitHub repository"
        >
          <BrandIcon network="github" size={18} />
        </a>
      </div>
    </article>
  );
}

export function ProjectGrid({ items }: { items: ProjectPreview[] }) {
  return (
    <div className="project-grid">
      {items.map((p, i) => (
        <Reveal index={i % 3} key={p.slug}>
          <ProjectCard project={p} />
        </Reveal>
      ))}
    </div>
  );
}
