import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Bloom, BrandIcon } from "./Brand";

export function ResumeLink() {
  return (
    <a
      href={profile.resume.url}
      className="action"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View Resume (PDF, opens in a new tab)"
    >
      <FileText size={17} aria-hidden="true" />
      View Resume
    </a>
  );
}

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "social compact" : "social"}>
      {(["linkedin", "github"] as const).map((network) => {
        const name = network === "linkedin" ? "LinkedIn" : "GitHub";
        return (
          <a
            key={network}
            href={profile[network]}
            aria-label={name}
            title={name}
          >
            <BrandIcon network={network} />
            {!compact && (
              <>
                {name}
                <ArrowUpRight size={15} />
              </>
            )}
          </a>
        );
      })}
    </div>
  );
}

export function Connect({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section className="connect">
      <div className="wrap">
        <Bloom size={40} />
        <Heading>
          Let’s build something <em>meaningful.</em>
        </Heading>
        <p>{profile.contact}</p>
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
          <a href={"mailto:" + profile.email} className="action primary">
            <Mail size={17} />
            {profile.email}
          </a>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({
  children,
  href,
  action,
}: {
  children: React.ReactNode;
  href?: string;
  action?: string;
}) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {href && (
        <Link href={href} className="text-link">
          {action}
          <ArrowRight size={18} />
        </Link>
      )}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="intro">
      <span className="eyebrow">
        <Bloom size={21} />
        {eyebrow}
      </span>
      <h1>
        {title}
        <span className="text-accent">.</span>
      </h1>
      {children}
    </div>
  );
}
