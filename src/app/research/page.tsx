import { ArrowUpRight } from "lucide-react";
import { meta } from "@/lib/metadata";
import { education, interests, paper } from "@/data/background";
import { Connect, PageIntro, SectionTitle } from "@/components/Ui";
import { Publication } from "@/components/Background";
import { Tags } from "@/components/projects/Grid";
import { BrandIcon } from "@/components/Brand";

export const metadata = meta(
  "/research",
  "Research",
  "Research on combinatorial optimization, artificial bee colony algorithms, and multi-agent reinforcement learning for edge-cloud computing.",
);

export default function Research() {
  return (
    <>
      <div className="wrap">
        <PageIntro eyebrow="Academic work" title="Research">
          <p>
            How can algorithms choose between competing demands on limited
            resources? My research explores this question in optimization and
            edge computing.
          </p>
        </PageIntro>
        <section className="pb-14">
          <h2 className="sr-only">Published research in {paper.year}</h2>
          <Publication />
        </section>
        <section className="split" id="thesis">
          <div>
            <h2>Bachelor’s Thesis</h2>
            <p>{education.university}</p>
          </div>
          <div className="space-y-5">
            <h3 className="font-serif text-3xl font-medium">
              {education.thesis}
            </h3>
            <p>{education.description}</p>
            <div className="meta">Evaluation criteria</div>
            <Tags items={education.criteria} />
            <a href={education.repository} className="text-link">
              <BrandIcon network="github" size={18} />
              View on GitHub
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
        <section className="block-section">
          <SectionTitle>Research Interests</SectionTitle>
          <Tags items={interests} />
        </section>
      </div>
      <Connect />
    </>
  );
}
