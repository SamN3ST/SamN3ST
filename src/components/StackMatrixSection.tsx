import {
  Code2,
  Database,
  GitBranch,
  Layers,
  TestTube2,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { SkillGroup } from '../types/portfolio';

interface StackMatrixSectionProps {
  skillGroups: SkillGroup[];
}

const GROUP_ICONS: Record<string, { icon: ReactNode; accent: string }> = {
  languages: {
    icon: <Code2 className="h-5 w-5 text-sky-500" />,
    accent: 'border-sky-500/25 bg-sky-500/10',
  },
  'web-mobile': {
    icon: <Layers className="h-5 w-5 text-indigo-500" />,
    accent: 'border-indigo-500/25 bg-indigo-500/10',
  },
  'data-backend': {
    icon: <Database className="h-5 w-5 text-emerald-500" />,
    accent: 'border-emerald-500/25 bg-emerald-500/10',
  },
  testing: {
    icon: <TestTube2 className="h-5 w-5 text-amber-500" />,
    accent: 'border-amber-500/25 bg-amber-500/10',
  },
  'cicd-versioning': {
    icon: <GitBranch className="h-5 w-5 text-rose-500" />,
    accent: 'border-rose-500/25 bg-rose-500/10',
  },
};

export function StackMatrixSection({ skillGroups }: StackMatrixSectionProps) {
  return (
    <section
      id="stack"
      className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Stack, Testes, CI/CD e Versionamento
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Tecnologias e práticas que utilizo no dia a dia nos meus projetos — da escrita do código
            aos testes automatizados, pipelines e controle de versão.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const visual = GROUP_ICONS[group.id] ?? GROUP_ICONS.languages;
            const spanClass = group.id === 'cicd-versioning' ? 'md:col-span-2 lg:col-span-2' : '';

            return (
              <article
                key={group.id}
                className={`rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/80 p-5 shadow-sm transition-colors hover:border-sky-500/40 ${spanClass}`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${visual.accent}`}
                  >
                    {visual.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/70 px-2.5 py-1 font-mono text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
