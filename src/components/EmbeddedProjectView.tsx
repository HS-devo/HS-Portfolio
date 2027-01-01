import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import type { FeaturedProject } from '../data/portfolio';

interface EmbeddedProjectViewProps {
  project: FeaturedProject;
  onBack: () => void;
}

export function EmbeddedProjectView({ project, onBack }: EmbeddedProjectViewProps) {
  const baseUrl = import.meta.env.BASE_URL;
  const embedSrc = `${baseUrl}${project.embedPath}`;
  const standaloneHref = `${baseUrl}${project.standalonePath}`;

  return (
    <div className="h-screen w-screen bg-[var(--bg)] text-[var(--text-main)] flex flex-col overflow-hidden">
      <header className="h-16 shrink-0 bg-[#0d0d12] border-b border-[var(--border)] px-4 md:px-8 flex items-center justify-between gap-4 z-50">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-2 bg-black text-[var(--crane-yellow)] border-2 border-[var(--border)] hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)] font-mono text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <span className="hidden sm:inline text-[var(--border)]" aria-hidden="true">
            |
          </span>

          <h1 className="hidden sm:block font-bold text-sm md:text-base uppercase tracking-wide truncate text-[var(--text-main)]">
            {project.title}
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-black text-[var(--text-main)] border border-white/15 hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <Github size={14} aria-hidden="true" />
              <span className="hidden md:inline">GitHub</span>
            </a>
          )}

          <a
            href={standaloneHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-black text-[var(--text-main)] border border-white/15 hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)] font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <span className="hidden md:inline">Open Standalone</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="flex-1 w-full min-h-0">
        <iframe
          src={embedSrc}
          title={project.iframeTitle}
          className={`w-full h-full border-0 ${project.iframeBgClass}`}
          allow={project.allow}
        />
      </main>
    </div>
  );
}
