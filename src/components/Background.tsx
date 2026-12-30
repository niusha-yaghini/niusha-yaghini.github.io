import { ArrowUpRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { expertise } from "@/data/expertise";
import { experience, education, paper } from "@/data/background";
import { SectionTitle } from "./Ui";
import { Reveal } from "./Reveal";

export function Expertise() {
  return (
    <section className="block-section">
      <SectionTitle>Areas of Expertise</SectionTitle>
      <div className="expertise grid sm:grid-cols-2 lg:grid-cols-4">
        {expertise.map(({ icon: Icon, name, detail }, index) => (
          <Reveal index={index % 4} key={name}>
            <Icon size={24} strokeWidth={1.6} className="text-accent" />
            <h3>{name}</h3>
            <p>{detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Publication() {
  return (
    <Reveal className="publication">
      <div>
        <span className="eyebrow">
          <BookOpen size={18} />
          Journal article · {paper.year}
        </span>
        <p>{paper.journal}</p>
        <span className="meta">{paper.category}</span>
      </div>
      <div>
        <h3>{paper.title}</h3>
        <div className="mt-4 text-sm font-medium">{paper.authors}</div>
        <p>{paper.description}</p>
        <a href={paper.url} className="text-link">
          View Publication <ArrowUpRight size={17} />
        </a>
      </div>
    </Reveal>
  );
}

export function Journey() {
  return (
    <ol className="journey">
      {experience.map(({ role, organization, dates, description }) => (
        <li key={role}>
          <div className="meta">{dates || "Teaching"}</div>
          <div>
            <h3>{role}</h3>
            {organization && <div>{organization}</div>}
            {description && <p>{description}</p>}
          </div>
        </li>
      ))}
      <li>
        <div className="meta">Education</div>
        <div>
          <h3>{education.degree}</h3>
          <div>{education.university} (IUST)</div>
          <p>
            Thesis · <Link href="/research#thesis">{education.thesis}</Link>
          </p>
        </div>
      </li>
    </ol>
  );
}
