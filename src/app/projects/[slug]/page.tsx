import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import {
  Architecture,
  TechnologyStack,
  Workflow,
  Walkthrough,
} from "@/components/projects/CaseStudy";
import { ProjectCover, ProjectGrid } from "@/components/projects/Grid";
import {
  ScreenshotFigure,
  ScreenshotGallery,
} from "@/components/projects/Screenshots";
import { BrandIcon } from "@/components/Brand";
import { SectionTitle } from "@/components/Ui";
import { meta } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function current({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}

function fullTitle(p: Project) {
  return [p.title, p.subtitle].filter(Boolean).join(" — ");
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const p = await current(props);
  return meta(
    "/projects/" + p.slug,
    fullTitle(p),
    p.description,
    p.coverImage.src,
  );
}

export default async function ProjectPage(
  props: PageProps<"/projects/[slug]">,
) {
  const p = await current(props);
  const others = projects.filter((item) => item.slug !== p.slug);
  const related = p.related
    ? p.related.flatMap((slug) => others.filter((item) => item.slug === slug))
    : others.slice(0, 3);
  return (
    <div className="wrap">
      <Link href="/projects" className="text-link mt-7">
        <ArrowLeft size={17} />
        Back to Projects
      </Link>
      <article>
        <header className="case-heading">
          <div>
            <p className="meta">Case Study · {p.category}</p>
            <h1>
              {p.title}
              {p.subtitle && <em> — {p.subtitle}</em>}
            </h1>
            {p.overview.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <a href={p.repository} className="action primary">
              <BrandIcon network="github" size={18} />
              View on GitHub
              <ArrowUpRight size={17} />
            </a>
          </div>
          <figure>
            <ProjectCover project={p} variant="hero" />
          </figure>
        </header>
        <ScreenshotGallery screenshots={p.screenshots}>
          <div className="split">
            <h2>The Problem</h2>
            <p>{p.problem}</p>
            <h2>The Solution</h2>
            <div className="space-y-6">
              <p>{p.solution}</p>
              <ScreenshotFigure
                image={p.screenshots.overview}
                frame={p.frame ?? "neutral"}
              />
            </div>
          </div>
          <Workflow project={p} />
          <section className="block-section">
            <SectionTitle>System Architecture</SectionTitle>
            <Architecture steps={p.architecture} />
          </section>
          <section className="block-section">
            <SectionTitle>Technical Implementation</SectionTitle>
            <div className="grid gap-7 md:grid-cols-2 md:gap-x-12 md:gap-y-9">
              {p.implementation.map(({ title, detail }) => (
                <div key={title} className="min-w-0 wrap-anywhere">
                  <h3 className="mb-2">{title}</h3>
                  <p>{detail}</p>
                </div>
              ))}
              {p.screenshots.implementation && (
                <ScreenshotFigure image={p.screenshots.implementation} />
              )}
            </div>
          </section>
        </ScreenshotGallery>
        <div className="split">
          <h2>Engineering Decisions</h2>
          <div className="space-y-3">
            {p.decision.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          {p.evaluation && (
            <>
              <h2>Evaluation</h2>
              <div className="space-y-3">
                {p.evaluation.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </>
          )}
          <h2>Technology Stack</h2>
          <TechnologyStack stack={p.stack} />
        </div>
        {p.video && <Walkthrough video={p.video} />}
      </article>
      {related.length > 0 && (
        <section className="block-section">
          <SectionTitle href="/projects" action="All Projects">
            Related Projects
          </SectionTitle>
          <ProjectGrid items={related} />
        </section>
      )}
    </div>
  );
}
