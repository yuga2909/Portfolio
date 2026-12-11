import { ArrowRight, Cpu, Download, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  ABOUT_INFO,
  PORTFOLIO_PROFILE,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons';

function useTypingRole(roles: readonly string[]) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayed(roles[0] ?? '');
      return;
    }

    const currentRole = roles[roleIndex] ?? '';
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = isDeleting
        ? displayed.length - 1
        : displayed.length + 1;
      const delay = isDeleting ? 38 : 68;
      timeoutId = setTimeout(() => {
        setDisplayed(currentRole.slice(0, nextLength));
      }, delay);
    }

    return () => clearTimeout(timeoutId);
  }, [displayed, isDeleting, roleIndex, roles]);

  return displayed;
}

export function HeroSection() {
  const typedRole = useTypingRole(PORTFOLIO_PROFILE.typingRoles);
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Typographic Hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="text-sm font-medium tracking-wide text-blue-800">
            {PORTFOLIO_PROFILE.name}
            <span className="mx-2 text-stone-400" aria-hidden="true">
              ·
            </span>
            <span className="text-stone-600">Coimbatore, India</span>
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-stone-950 [text-wrap:balance]">
            Building{' '}
            <span className="accent-gradient-text">Intelligent Solutions.</span>{' '}
            Creating Digital Experiences.
          </h1>

          <p className="mt-4 text-base font-medium text-stone-700 sm:text-lg">
            {PORTFOLIO_PROFILE.subtitle}
          </p>

          {/* Animated Typing Role */}
          <div className="mt-4 flex min-h-[28px] items-center gap-2 font-mono text-sm text-blue-800">
            <span className="text-stone-500">Focus:</span>
            <span>{typedRole}</span>
            <span
              aria-hidden="true"
              className="inline-block h-4 w-[2px] bg-blue-700 animate-pulse"
            />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-700">
            {PORTFOLIO_PROFILE.introduction}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 via-indigo-700 to-stone-900 px-5 py-2.5 text-sm font-semibold text-[#faf7f0] shadow-[0_8px_24px_-8px_rgba(29,78,216,0.45)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFilename}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-stone-300 bg-[#fcfaf5] px-5 py-2.5 text-sm font-semibold text-stone-900 transition-all duration-200 hover:border-blue-700/50 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <Download className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-stone-300/80 bg-transparent px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors duration-200 hover:border-stone-500 hover:text-stone-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <Mail className="h-4 w-4 text-stone-600" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Direct Social Links */}
          <div className="mt-8 flex items-center gap-5 border-t border-stone-300/80 pt-6">
            <span className="text-xs font-medium text-stone-500">Connect</span>
            <div className="flex items-center gap-4">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 text-sm text-stone-700 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span className="text-stone-400" aria-hidden="true">
                ·
              </span>
              <a
                href={SOCIAL_LINKS.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="inline-flex items-center gap-2 text-sm text-stone-700 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
              >
                <LeetCodeIcon className="h-4 w-4" />
                <span>LeetCode</span>
              </a>
              <span className="text-stone-400" aria-hidden="true">
                ·
              </span>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 text-sm text-stone-700 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Abstract AI Visual framed in warm stone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-surface relative h-full min-h-[300px] overflow-hidden rounded-2xl p-2 shadow-lg">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-stone-900">
              {!imageError ? (
                <img
                  src={PORTFOLIO_PROFILE.heroImage}
                  alt="Abstract 3D neural network geometry representing AI and machine learning systems"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center lg:min-h-[420px]"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-stone-900 via-slate-900 to-indigo-950 p-8 text-center">
                  <Cpu className="h-12 w-12 text-cyan-300" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-stone-100">
                    Artificial Intelligence &amp; Software Systems
                  </p>
                </div>
              )}

              {/* Contrast scrim for caption over dark visual */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-medium text-cyan-200">
                  B.E. CSE (Artificial Intelligence &amp; Machine Learning)
                </p>
                <p className="mt-1 text-sm font-medium text-stone-100">
                  {ABOUT_INFO.college}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-width key credential bar below the split */}
      <div className="mt-10 grid grid-cols-1 gap-4 border-y border-stone-300/80 py-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xs font-medium text-stone-500">Program</p>
          <p className="mt-1 font-display text-base font-semibold text-stone-900">
            B.E. CSE (AIML)
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-stone-500">Timeline</p>
          <p className="mt-1 font-mono text-base font-semibold text-stone-900 tabular-nums">
            2024 – 2028
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-stone-500">Academic Standing</p>
          <p className="mt-1 font-mono text-base font-semibold text-blue-800 tabular-nums">
            CGPA 8.6
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-stone-500">Leadership</p>
          <p className="mt-1 font-display text-base font-semibold text-stone-900">
            Secretary, E-Cell VSBCETC
          </p>
        </div>
      </div>
    </section>
  );
}
