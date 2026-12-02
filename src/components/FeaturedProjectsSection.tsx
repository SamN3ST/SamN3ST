import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Filter,
  GitBranch,
  Globe,
  Layers,
} from 'lucide-react';
import { useState } from 'react';
import type { Project, ProjectStatus } from '../types/portfolio';

interface FeaturedProjectsSectionProps {
  projects: Project[];
  activeProjectFilter: string;
  onSelectProjectForDevlog: (projectSlug: string) => void;
}

const STATUS_META: Record<
  ProjectStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  production: {
    label: 'Em produção',
    badgeClass:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    dotClass: 'bg-emerald-500',
  },
  'active-development': {
    label: 'Em desenvolvimento',
    badgeClass: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    dotClass: 'bg-sky-500',
  },
  mvp: {
    label: 'MVP validado',
    badgeClass: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    dotClass: 'bg-amber-500',
  },
};

export function FeaturedProjectsSection({
  projects,
  activeProjectFilter,
  onSelectProjectForDevlog,
}: FeaturedProjectsSectionProps) {
  const [expandedArchitecture, setExpandedArchitecture] = useState<Record<string, boolean>>({});

  const handleToggleArchitecture = (slug: string) => {
    setExpandedArchitecture((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Projetos em Destaque
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Resumo direto do que cada projeto resolve, tecnologias usadas e — para quem quiser
            aprofundar — o detalhamento da arquitetura em camadas.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {projects.map((project) => {
            const statusInfo = STATUS_META[project.status];
            const isFilteredInDevlog = activeProjectFilter === project.slug;
            const isExpanded = Boolean(expandedArchitecture[project.slug]);

            return (
              <article
                key={project.slug}
                className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/85 p-6 shadow-sm sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusInfo.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`} />
                      {statusInfo.label}
                    </span>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-slate-900 dark:text-slate-50 sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 transition-colors hover:bg-emerald-500/20"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        <span>Online</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}

                    {project.repositoryUrl ? (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-sky-500/50"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        <span>Código</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}

                    <a
                      href="#devlog"
                      onClick={() => onSelectProjectForDevlog(project.slug)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isFilteredInDevlog
                          ? 'border-sky-500 bg-sky-500 text-slate-950'
                          : 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20'
                      }`}
                    >
                      <Filter className="h-3.5 w-3.5" />
                      <span>Ver entregas</span>
                    </a>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Problema
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.problem}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Como foi construído
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 rounded-xl border border-slate-200/70 dark:border-slate-800/80 bg-white dark:bg-slate-950/40 p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-slate-200/80 dark:border-slate-800 pt-4">
                  <button
                    type="button"
                    onClick={() => handleToggleArchitecture(project.slug)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400 transition-colors hover:text-sky-600 dark:hover:text-sky-300"
                    aria-expanded={isExpanded}
                  >
                    <Layers className="h-4 w-4" />
                    <span>
                      {isExpanded
                        ? 'Ocultar arquitetura em camadas'
                        : `Ver arquitetura técnica (${project.architecture.length} camadas)`}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>

                  {isExpanded ? (
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {project.architecture.map((arch) => (
                        <div
                          key={arch.layer}
                          className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                              {arch.layer}
                            </span>
                            <span className="rounded-md bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300">
                              {arch.tech}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {arch.responsibility}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
