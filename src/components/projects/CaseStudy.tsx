import { ArrowRight, Check } from "lucide-react";
import type { Project, Video } from "@/content/projects";
import { SectionTitle } from "../Ui";
import { Tags } from "./Grid";
import { ScreenshotFigure } from "./Screenshots";

export function Architecture({ steps }: { steps: Project["architecture"] }) {
  return (
    <figure className="architecture">
      <figcaption className="meta">Conceptual architecture diagram</figcaption>
      <ol>
        {steps.map(({ stage, detail }, index) => (
          <li key={stage}>
            <span className="meta">{String(index + 1).padStart(2, "0")}</span>
            <strong>{stage}</strong>
            <p>{detail}</p>
            {index < steps.length - 1 && (
              <ArrowRight size={17} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function Workflow({ project }: { project: Project }) {
  const { workflow, features, screenshots } = project;
  const views = screenshots.workflow;
  return (
    <section className="block-section">
      <SectionTitle>Application Workflow</SectionTitle>
      <div
        className={
          views?.length
            ? "grid items-start gap-7 md:grid-cols-2 md:gap-12"
            : undefined
        }
      >
        <div className="space-y-6">
          <p className="max-w-prose">{workflow}</p>
          <div>
            <h3 className="mb-3">Key Features</h3>
            <ul
              className={
                views?.length ? "space-y-4" : "grid gap-5 sm:grid-cols-2"
              }
            >
              {features.map(({ title, detail }) => (
                <li key={title} className="flex gap-3">
                  <Check
                    size={18}
                    aria-hidden="true"
                    className="mt-1 text-accent shrink-0"
                  />
                  <p>
                    <strong className="block">{title}</strong>
                    {detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {!!views?.length && (
          <div className="space-y-6">
            {views.map((image) => (
              <ScreenshotFigure key={image.src} image={image} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function TechnologyStack({ stack }: { stack: Project["stack"] }) {
  return (
    <dl className="space-y-4">
      {Object.entries(stack).map(([category, items]) => (
        <div
          key={category}
          className="grid items-start gap-2 lg:grid-cols-[11rem_1fr]"
        >
          <dt className="text-sm font-semibold lg:pt-1">{category}</dt>
          <dd>
            <Tags items={items} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Walkthrough({ video }: { video: Video }) {
  return (
    <section className="block-section">
      <SectionTitle>Project Walkthrough</SectionTitle>
      {video.kind === "embed" ? (
        <iframe
          title={video.title}
          src={video.src}
          loading="lazy"
          className="w-full aspect-video rounded-2xl"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <video
          aria-label={video.title}
          controls
          preload="metadata"
          poster={video.poster}
          className="w-full rounded-2xl"
        >
          <source src={video.src} type="video/mp4" />
          {video.captions && (
            <track
              kind="captions"
              src={video.captions}
              srcLang="en"
              label="English"
              default
            />
          )}
        </video>
      )}
    </section>
  );
}
