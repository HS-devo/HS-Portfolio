import { ArrowUpRight, Github, FlaskConical } from 'lucide-react';
import { ADDITIONAL_RESEARCH, FEATURED_PROJECTS } from '../data/portfolio';

export function FeaturedProjects() {
  return (
    <section
      id="featured-projects"
      className="py-24 px-6 md:px-12 relative bg-[var(--bg)] border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-orange)] mb-3">
            Interactive Showcases
          </p>
          <h2 className="font-bold text-4xl md:text-5xl uppercase text-[var(--text-main)] mb-4">
            Featured Work
          </h2>
          <p className="text-[var(--text-dim)] text-lg max-w-2xl">
            Live, zero-install web applications demonstrating applied OHS data science, predictive modeling, and interactive hazard training.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FEATURED_PROJECTS.map((project) => {
            const isOrange = project.accentColor === 'var(--accent-orange)';
            const borderTopClass = isOrange
              ? 'border-t-4 border-t-[var(--accent-orange)]'
              : 'border-t-4 border-t-[var(--accent-blue)]';
            const badgeColorClass = isOrange
              ? 'border-[var(--accent-orange)]/40 text-[var(--accent-orange)] bg-[var(--accent-orange)]/10'
              : 'border-[var(--accent-blue)]/40 text-[var(--accent-blue)] bg-[var(--accent-blue)]/10';
            const ctaHoverClass = isOrange
              ? 'hover:bg-[var(--accent-orange)] hover:text-black'
              : 'hover:bg-[var(--accent-blue)] hover:text-black';

            return (
              <article
                key={project.id}
                className={`bento-card ${borderTopClass} flex flex-col justify-between gap-6`}
              >
                <div className="relative z-10 space-y-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-dim)] mb-1">
                      {project.subtitle}
                    </p>
                    <h3 className="font-bold text-2xl md:text-3xl uppercase text-[var(--text-main)]">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-[#d6d6e2] text-base leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Verified Metrics */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className={`font-mono text-xs font-bold uppercase tracking-wide px-2.5 py-1 border ${badgeColorClass}`}
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs text-[var(--text-dim)] bg-black/50 border border-white/10 px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="relative z-10 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <a
                    href={project.hash}
                    className={`inline-flex items-center gap-2 px-5 py-3 bg-black text-white border-4 border-[var(--voxel-shadow)] shadow-[4px_4px_0px_var(--voxel-shadow)] font-bold text-sm uppercase tracking-wider transition-all hover:-translate-y-0.5 active:translate-y-0 active:shadow-none ${ctaHoverClass}`}
                  >
                    Launch Live Demo
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-black/60 text-[var(--text-main)] border-2 border-[var(--border)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] font-mono text-xs uppercase tracking-wider transition-colors"
                    >
                      <Github size={16} aria-hidden="true" />
                      View Source &amp; Case Study
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Applied Research */}
        <div className="mt-10 p-6 bg-[var(--card-bg)] border-4 border-[var(--voxel-shadow)] shadow-[4px_4px_0px_0px_var(--voxel-shadow)]">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--crane-yellow)] mb-4">
            <FlaskConical size={16} aria-hidden="true" />
            <span>Additional Applied Research &amp; Prototypes</span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#d6d6e2]">
            {ADDITIONAL_RESEARCH.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[var(--accent-orange)] font-mono" aria-hidden="true">
                  //
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
