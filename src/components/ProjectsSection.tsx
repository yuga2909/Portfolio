import { ArrowUpRight, Layers, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-800">Selected Projects</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl [text-wrap:balance]">
            Applied Systems Across Robotics, Healthcare AI, and Transit ML
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const imgFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="glass-surface glass-surface-hover flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Project Visual Header */}
                <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
                  {!imgFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-stone-900 via-slate-900 to-indigo-950 p-6 text-center">
                      <Layers className="h-8 w-8 text-cyan-300" aria-hidden="true" />
                      <span className="mt-2 text-xs font-medium text-stone-200">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/55 via-transparent to-transparent"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-blue-800">
                    <span className="font-mono tabular-nums text-stone-500">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true" className="text-stone-400">
                      ·
                    </span>
                    <span className="font-medium">{project.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-stone-950">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
                    {project.summary}
                  </p>

                  {/* Unboxed technology metadata with middot separators */}
                  <p className="mt-5 border-t border-stone-300/70 pt-4 text-xs leading-relaxed text-stone-700">
                    {project.technologies.join(' · ')}
                  </p>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-[#faf7f0] transition-colors hover:bg-blue-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                    >
                      <span>Project Overview</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View Yugachandran R S GitHub profile for ${project.title}`}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-[#faf7f0] px-3.5 py-2 text-xs font-medium text-stone-800 transition-colors hover:border-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </motion.div>

      {/* Project Overview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-300 bg-[#faf7f0] p-6 sm:p-8 text-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-300 bg-[#f4efe6]/95 text-stone-800 transition-colors hover:border-stone-500 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-video w-full overflow-hidden rounded-xl bg-stone-900">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-stone-900">
                  <Layers className="h-10 w-10 text-cyan-300" aria-hidden="true" />
                </div>
              )}
            </div>

            <p className="mt-6 text-xs font-medium text-blue-800">
              {selectedProject.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-stone-950"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              {selectedProject.summary}
            </p>

            <div className="mt-6 border-t border-stone-300 pt-5">
              <h4 className="text-xs font-semibold tracking-wide text-stone-500">
                Core Implementation Focus
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-stone-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-stone-300 pt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-stone-600">
                {selectedProject.technologies.join(' · ')}
              </p>

              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-[#faf7f0] transition-colors hover:bg-blue-800 whitespace-nowrap"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Explore GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
