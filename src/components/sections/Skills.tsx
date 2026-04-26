"use client";

import FadeIn from "../motion/FadeIn";
import SkillBadge from "../ui/SkillBadge";
import type { Dictionary } from "@/lib/dictionaries/types";

interface SkillsProps {
  dict: Dictionary;
}

export default function Skills({ dict }: SkillsProps) {
  const { skillCategories, common } = dict;

  return (
    <section id="skills" className="py-16 md:py-42 border-t border-[var(--border-color)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-12 md:mb-16">
            {common.technicalSkills}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {skillCategories.map((category, catIdx) => (
            <div key={category.category} className="flex flex-col gap-6">
              <FadeIn delay={0.1 * catIdx}>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
                  {category.category}
                </h3>
              </FadeIn>
              <div className="flex flex-col gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <FadeIn key={skill.name} delay={0.1 * catIdx + 0.05 * skillIdx}>
                    <SkillBadge skill={skill} />
                  </FadeIn>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
