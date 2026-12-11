import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_INFO } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-800">About Me</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl [text-wrap:balance]">
            Combining Machine Learning Foundations with Practical Software Craft
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Biography Column */}
          <div className="space-y-5 lg:col-span-7">
            {ABOUT_INFO.biography.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-stone-700"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <div className="grid grid-cols-1 gap-4 border-t border-stone-300/80 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    Institution
                  </p>
                  <p className="mt-1 text-sm font-medium text-stone-900">
                    VSBCETC, Coimbatore
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    Primary Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-stone-900">
                    AI, ML &amp; Software Engineering
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    Core Languages
                  </p>
                  <p className="mt-1 text-sm font-medium text-stone-900">
                    Python, Java, SQL, JS
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education Cards Column */}
          <div className="space-y-4 lg:col-span-5">
            {ABOUT_INFO.education.map((edu) => (
              <div
                key={edu.title}
                className="glass-surface glass-surface-hover rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700/10 border border-blue-700/20 text-blue-800">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-stone-500">
                        {edu.label}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-stone-900">
                        {edu.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-blue-800 tabular-nums whitespace-nowrap">
                    {edu.score}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-300/70 pt-3 text-xs text-stone-600">
                  <span>{edu.institution}</span>
                  <span className="font-mono tabular-nums text-stone-800">
                    {edu.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
