import { Award, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS, INTERNSHIPS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-800">
            Experience &amp; Credentials
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl [text-wrap:balance]">
            Industry Internships and Verified Technical Learning
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Internships Column */}
          <div>
            <div className="mb-5 flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-blue-800" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-stone-900">
                Internships
              </h3>
            </div>

            <div className="space-y-4">
              {INTERNSHIPS.map((item) => (
                <div
                  key={item.id}
                  className="glass-surface glass-surface-hover rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-stone-950">
                      {item.role}
                    </h4>
                    <span className="text-xs font-medium text-blue-800">
                      {item.organization}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <div className="mb-5 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-indigo-800" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-stone-900">
                Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((item) => (
                <div
                  key={item.id}
                  className="glass-surface glass-surface-hover rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-stone-950">
                      {item.role}
                    </h4>
                    <span className="text-xs font-medium text-indigo-800">
                      {item.organization}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
