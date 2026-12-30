import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/background";
import { projects } from "@/content/projects";
import { meta, origin } from "@/lib/metadata";
import { Manifold } from "@/components/Manifold";
import {
  Connect,
  ResumeLink,
  SectionTitle,
  SocialLinks,
} from "@/components/Ui";
import { ProjectGrid } from "@/components/projects/Grid";
import { Bloom } from "@/components/Brand";
import { Expertise, Publication, Journey } from "@/components/Background";
import { Writing } from "@/components/Writing";

const ENABLE_HERO_INTERACTION = true;

export const metadata = meta(
  "/",
  "AI Engineering Portfolio",
  "Explore my AI engineering projects, technical case studies, and academic research in LLMs, RAG, Speech AI, and Machine Learning.",
);

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    sameAs: [profile.github, profile.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: education.university },
    url: origin + "/",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <div className="wrap">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <Bloom size={24} />
              AI Engineering <span>·</span> Research <span>·</span> Software
            </div>
            <h1>
              Building <span>intelligent systems.</span>
              <br />
              <em>
                Turning research <span>into reality.</span>
              </em>
            </h1>
            <p>
              I’m <strong>{profile.name}</strong>, {profile.introduction}
            </p>
            <div className="hero-actions">
              <Link href="#projects" className="action primary">
                Explore My Work <ArrowDown size={17} />
              </Link>
              <ResumeLink />
              <SocialLinks compact />
            </div>
          </div>
          <Manifold interactive={ENABLE_HERO_INTERACTION} />
        </section>
        <section className="block-section" id="projects">
          <SectionTitle href="/projects" action="View All Projects">
            Selected Projects
          </SectionTitle>
          <ProjectGrid items={projects.filter((p) => p.featured).slice(0, 3)} />
        </section>
        <Expertise />
        <section className="block-section">
          <SectionTitle href="/research" action="All Research">
            Research Highlight
          </SectionTitle>
          <Publication />
        </section>
        <section className="block-section">
          <SectionTitle href="/experience" action="Full Experience">
            Professional Journey
          </SectionTitle>
          <Journey />
        </section>
        <section className="block-section">
          <SectionTitle href="/blog" action="Visit Blog">
            Latest Writing
          </SectionTitle>
          <Writing limit={3} />
        </section>
      </div>
      <Connect />
    </>
  );
}
