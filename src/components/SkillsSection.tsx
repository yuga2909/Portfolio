import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Database',
  'Tools',
  'Interests',
];

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const iconClass = 'h-5 w-5';
  switch (iconKey) {
    case 'python':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'java':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'html':
      return <FileCode2 className={iconClass} aria-hidden="true" />;
    case 'css':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'javascript':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'sql':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'github':
      return <GitHubIcon className={iconClass} />;
    case 'vscode':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'ai':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
    case 'ml':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'datascience':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'software':
      return <Code2 className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [activeSkillName, setActiveSkillName] = useState<string>('Python');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  const activeSkill =
    filteredSkills.find((s) => s.name === activeSkillName) ?? filteredSkills[0];

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-800">Technical Skills</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl [text-wrap:balance]">
              Languages, Tools, and Core Engineering Focus
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-stone-300 bg-[#ebe4d6]/80 p-1"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextList =
                      category === 'All'
                        ? SKILLS
                        : SKILLS.filter((s) => s.category === category);
                    if (nextList[0]) {
                      setActiveSkillName(nextList[0].name);
                    }
                  }}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    isSelected
                      ? 'bg-stone-900 text-[#faf7f0] shadow-sm'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSkills.map((skill) => {
            const isActive = activeSkill?.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setActiveSkillName(skill.name)}
                className={`group glass-surface glass-surface-hover flex flex-col items-start rounded-2xl p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  isActive
                    ? 'border-blue-700/45 bg-[#fcfaf5] shadow-[0_10px_28px_-12px_rgba(29,78,216,0.22)]'
                    : ''
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? 'border-blue-700/30 bg-blue-700/10 text-blue-800'
                        : 'border-stone-300/80 bg-[#f4efe6] text-stone-700 group-hover:border-blue-700/30 group-hover:text-blue-800'
                    }`}
                  >
                    <SkillIcon iconKey={skill.iconKey} />
                  </div>
                  <span className="text-xs font-medium text-stone-500">
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold text-stone-900">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                  {skill.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Skill Detail Strip */}
        {activeSkill && (
          <div className="mt-6 flex flex-col gap-2 rounded-xl border border-stone-300/80 bg-[#fcfaf5]/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-display font-semibold text-blue-800">
                {activeSkill.name}
              </span>
              <span className="text-stone-400" aria-hidden="true">
                ·
              </span>
              <span className="text-stone-600">{activeSkill.category}</span>
            </div>
            <p className="text-sm text-stone-700">{activeSkill.description}</p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
