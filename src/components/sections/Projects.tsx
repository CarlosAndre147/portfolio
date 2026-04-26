"use client";

import FadeIn from "../motion/FadeIn";
import ProjectCard from "../ui/ProjectCard";
import type { Dictionary } from "@/lib/dictionaries/types";

interface ProjectsProps {
  dict: Dictionary;
}

export default function Projects({ dict }: ProjectsProps) {
  const { projects, common } = dict;

  return (
    <section id="projects" className="py-20 md:py-32 border-t border-[var(--border-color)] bg-[var(--surface)]/30 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-12 md:mb-16">
            {common.selectedProjects}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <FadeIn key={project.id} delay={0.1 * idx}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
