"use client";
import { useState } from "react";
import { motion } from "motion/react";
import type { ProjectPreview } from "@/content/projects";
import { ProjectCard } from "./Grid";

const all = "All Projects";

export function Library({ projects }: { projects: ProjectPreview[] }) {
  const topics = [all, ...new Set(projects.flatMap((p) => p.topics))];
  const [active, setActive] = useState(all);
  const visible = projects.filter(
    (p) => active === all || p.topics.includes(active),
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {topics.map((topic) => (
          <button
            type="button"
            key={topic}
            aria-pressed={topic === active}
            onClick={() => setActive(topic)}
          >
            {topic}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <h2 className="sr-only">Project list</h2>
      <div className="project-grid" key={active}>
        {visible.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ y: 7 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.26, delay: 0.045 * i }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </div>
    </>
  );
}
