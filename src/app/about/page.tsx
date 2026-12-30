import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { education, paper } from "@/data/background";
import { meta } from "@/lib/metadata";
import { Manifold } from "@/components/Manifold";
import { Connect, SocialLinks, ResumeLink } from "@/components/Ui";
import { Expertise } from "@/components/Background";

export const metadata = meta(
  "/about",
  "About",
  "Meet " + profile.name + ", " + profile.introduction,
);
export default function About() {
  return (
    <>
      <div className="wrap">
        <section className="hero bio">
          <div className="hero-copy">
            <span className="eyebrow">About me</span>
            <h1>
              I’m <em>{profile.name}.</em>
            </h1>
            <p>
              I’m an {profile.role} and Computer Engineering graduate from{" "}
              {education.university}.
            </p>
            <p>
              I enjoy working on the engineering questions that come up when a
              model becomes part of an application. How do you trace an answer
              back to a document? How do you carry context from one spoken
              exchange to the next?
            </p>
            <div className="hero-actions">
              <ResumeLink />
              <SocialLinks compact />
            </div>
          </div>
          <Manifold />
        </section>
        <section className="split">
          <h2>Engineering</h2>
          <div>
            <p>
              I build software that integrates machine learning models, from
              retrieval-augmented language applications to speech systems and
              deep learning for image recognition.
            </p>
            <Link className="text-link mt-2" href="/projects">
              Explore Projects <ArrowRight size={16} />
            </Link>
          </div>
          <h2>Research</h2>
          <div>
            <p>
              My bachelor’s thesis explored multi-agent reinforcement learning
              for task offloading between edge and cloud resources. I also
              co-authored a paper on tuning an artificial bee colony algorithm,
              published in the {paper.journal} in {paper.year}.
            </p>
            <Link className="text-link mt-2" href="/research">
              View Research <ArrowRight size={16} />
            </Link>
          </div>
          <h2>Teaching</h2>
          <div>
            <p>
              Alongside engineering and research, I’ve taught Python and worked
              as a teaching assistant for computer science courses.
            </p>
            <Link className="text-link mt-2" href="/experience">
              Experience & Education <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        <Expertise />
      </div>
      <Connect />
    </>
  );
}
