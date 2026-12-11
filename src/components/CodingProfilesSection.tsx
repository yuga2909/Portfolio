import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CODING_PROFILES } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons';

interface GitHubPublicData {
  public_repos?: number;
  followers?: number;
}

export function CodingProfilesSection() {
  const [githubData, setGithubData] = useState<GitHubPublicData | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/yuga2909', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) return null;
        return res.json() as Promise<GitHubPublicData>;
      })
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGithubData(data);
        }
      })
      .catch(() => {
        // Silently omit live stats if GitHub API is unreachable or rate-limited
      });

    return () => controller.abort();
  }, []);

  return (
    <section
      id="profiles"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-800">Coding Presence</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl [text-wrap:balance]">
            Verified Developer &amp; Problem-Solving Profiles
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CODING_PROFILES.map((profile) => {
            const Icon =
              profile.id === 'github'
                ? GitHubIcon
                : profile.id === 'leetcode'
                  ? LeetCodeIcon
                  : LinkedInIcon;

            const showGitHubRepos =
              profile.id === 'github' &&
              githubData !== null &&
              typeof githubData.public_repos === 'number';

            return (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-300/80 bg-[#f4efe6] text-stone-900 transition-colors group-hover:border-blue-700/40 group-hover:text-blue-800">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-stone-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-800"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-stone-950">
                    {profile.platform}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-blue-800">
                    {profile.handle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {profile.focus}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-stone-300/70 pt-4 text-xs">
                  <span className="font-medium text-stone-900 group-hover:text-blue-800 transition-colors">
                    {profile.actionLabel}
                  </span>
                  {showGitHubRepos ? (
                    <span className="font-mono text-stone-600 tabular-nums">
                      {githubData.public_repos} public repos
                    </span>
                  ) : (
                    <span className="text-stone-500">External Profile</span>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
