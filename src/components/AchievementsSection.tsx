import { Award, Compass, Flag, Trophy, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export function AchievementsSection() {
  const firstPrizes = ACHIEVEMENTS.filter((item) => item.featured);
  const otherAchievements = ACHIEVEMENTS.filter((item) => !item.featured);

  return (
    <section
      id="achievements"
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
            Achievements &amp; Leadership
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl [text-wrap:balance]">
            Competition Wins, Student Leadership, and Hackathon Milestones
          </h2>
        </div>

        {/* Visually Prominent First-Prize Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {firstPrizes.map((prize) => (
            <div
              key={prize.id}
              className="relative overflow-hidden rounded-2xl border border-amber-700/30 bg-gradient-to-br from-[#fdfbf6] via-[#f7f0e0] to-[#efe4cc] p-7 shadow-[0_12px_34px_-14px_rgba(146,64,14,0.18)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-700/25 text-amber-900">
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-semibold tracking-wide text-amber-900">
                  First Place
                </span>
              </div>

              <h3 className="relative mt-5 font-display text-xl font-bold tracking-tight text-stone-950 sm:text-2xl">
                {prize.title}
              </h3>

              <p className="relative mt-2 text-sm text-stone-700">
                <span>{prize.event}</span>
                {prize.institution && (
                  <>
                    <span className="mx-2 text-stone-400" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-stone-900 font-medium">
                      {prize.institution}
                    </span>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>

        {/* Leadership & Hackathon Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherAchievements.map((item) => {
            const Icon =
              item.category === 'Leadership'
                ? item.id === 'ecell-secretary'
                  ? Compass
                  : Users
                : item.id === 'sih-internal'
                  ? Flag
                  : Award;

            return (
              <div
                key={item.id}
                className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300/80 bg-[#f4efe6] text-blue-800">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-stone-500">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-800">
                    {item.event}
                  </p>
                </div>

                {item.institution && (
                  <p className="mt-4 border-t border-stone-300/70 pt-3 text-xs text-stone-600">
                    {item.institution}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
