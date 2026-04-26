import { FiExternalLink, FiGithub } from "react-icons/fi";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div 
      className={`group flex flex-col h-full bg-[var(--surface)] border ${
        project.isPersonal 
          ? "border-[var(--text-secondary)] hover:border-[var(--text-primary)]" 
          : "border-[var(--border-color)] hover:border-[var(--border-hover)]"
      } rounded-xl p-6 transition-colors`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          {project.badge && (
            <span className="inline-block px-2 py-1 mb-3 text-xs font-mono font-medium bg-[var(--background)] border border-[var(--border-color)] rounded text-[var(--text-secondary)]">
              {project.badge}
            </span>
          )}
          <h3 className="text-xl font-bold text-[var(--text-primary)]">
            {project.title}
          </h3>
        </div>
        
        <div className="flex items-center gap-3 text-[var(--text-secondary)]">
          {project.githubUrl && (
            <a 
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
              aria-label={`Ver repositório do ${project.title} no GitHub`}
            >
              <FiGithub size={20} />
            </a>
          )}
          {project.liveUrl && (
            <a 
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
              aria-label={`Acessar ${project.title}`}
            >
              <FiExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.stack.map((tech) => (
          <span 
            key={tech}
            className="text-xs font-mono px-2 py-1 bg-[var(--background)] border border-[var(--border-color)] text-[var(--text-secondary)] rounded"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
