import { meta } from "@/lib/metadata";
import { Library } from "@/components/projects/Library";
import { projects, projectPreview } from "@/content/projects";
import { Connect, PageIntro } from "@/components/Ui";

const description =
  "Case studies in document retrieval, conversational AI, and computer vision, from model inference to the web interface.";
export const metadata = meta("/projects", "Projects", description);

export default function Projects() {
  return (
    <>
      <div className="wrap pb-20">
        <PageIntro eyebrow="Engineering portfolio" title="Projects">
          <p>{description}</p>
        </PageIntro>
        <Library projects={projects.map(projectPreview)} />
      </div>
      <Connect />
    </>
  );
}
