import { PORTFOLIO_PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-stone-300/80 bg-[#ebe4d6]/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-stone-950">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="mt-1 text-sm text-stone-600">
            {PORTFOLIO_PROFILE.footerTagline}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-2 text-sm text-stone-700 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <span className="text-stone-400" aria-hidden="true">
            ·
          </span>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-2 text-sm text-stone-700 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <span className="text-stone-400" aria-hidden="true">
            ·
          </span>
          <a
            href={SOCIAL_LINKS.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="inline-flex items-center gap-2 text-sm text-stone-700 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
          >
            <LeetCodeIcon className="h-4 w-4" />
            <span>LeetCode</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
