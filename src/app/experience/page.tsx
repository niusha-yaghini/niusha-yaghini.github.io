import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { meta } from "@/lib/metadata";
import {
  Connect,
  PageIntro,
  SectionTitle,
  ResumeLink,
  SocialLinks,
} from "@/components/Ui";
import { Expertise, Journey, Publication } from "@/components/Background";

export const metadata = meta(
  "/experience",
  "Experience & Resume",
  "Professional experience in AI engineering and teaching, education, technical expertise, and published research.",
);

export default function Experience() {
  return (
    <div className="resume">
      <div className="wrap">
        <PageIntro title={profile.name} eyebrow="Experience & Resume">
          <p>
            {profile.role} · Computer Engineering graduate · Published
            researcher
          </p>
          <div className="mt-6 flex items-center flex-wrap gap-x-7 gap-y-3">
            <div className="flex items-center gap-4 print:hidden">
              <ResumeLink />
              <a
                className="text-link min-w-10"
                href={profile.resume.url}
                download={profile.resume.filename}
                aria-label="Download Resume (PDF)"
                title="Download Resume (PDF)"
              >
                <Download size={17} aria-hidden="true" />
                <span className="min-[500px]:max-[875px]:hidden">
                  Download<span className="max-[365px]:hidden"> Resume</span>
                </span>
              </a>
            </div>
            <SocialLinks />
            <a className="text-link" href={"mailto:" + profile.email}>
              {profile.email}
            </a>
          </div>
        </PageIntro>
        <section className="block-section">
          <SectionTitle>Experience & Education</SectionTitle>
          <Journey />
        </section>
        <Expertise />
        <section className="block-section">
          <SectionTitle>Published Research</SectionTitle>
          <Publication />
        </section>
      </div>
      <Connect />
    </div>
  );
}
