import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Filter,
  GitBranch,
  Layers,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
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
    label: 'EM PRODUÇÃO',
    badgeClass:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    dotClass: 'bg-emerald-500',
  },
  'active-development': {
    label: 'ENGENHARIA ATIVA',
    badgeClass: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    dotClass: 'bg-sky-500 animate-pulse',
  },
  mvp: {
    label: 'MVP VALIDADO',
    badgeClass: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    dotClass: 'bg-amber-500',
  },
};

export function FeaturedProjectsSection({
  projects,
  activeProjectFilter,
  onSelectProjectForDevlog,
}: FeaturedProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <span>02 // PROJETOS EM DESTAQUE &amp; RAIO-X ARQUITETURAL</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              Engenharia em Camadas, Problema Real e Trade-offs Técnicos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Inspeção detalhada de como cada sistema é estruturado do cliente até a persistência e
              infraestrutura containerizada.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {projects.map((project, index) => {
            const statusInfo = STATUS_META[project.status];
            const isFilteredInDevlog = activeProjectFilter === project.slug;

            return (
              <article
                key={project.slug}
                className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/85 shadow-lg shadow-slate-900/5 dark:shadow-black/30"
              >
                <div className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900 px-6 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
                        SYS.0{index + 1} // {project.slug.toUpperCase()}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${statusInfo.badgeClass}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`} />
                        {statusInfo.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.repositoryUrl ? (
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          <span>Repositório</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}

                      <a
                        href="#devlog"
                        onClick={() => onSelectProjectForDevlog(project.slug)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                          isFilteredInDevlog
                            ? 'border-sky-500 bg-sky-500 text-slate-950'
                            : 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20'
                        }`}
                      >
                        <Filter className="h-3.5 w-3.5" />
                        <span>Filtrar Entregas no Devlog</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="max-w-4xl">
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-base font-medium text-slate-600 dark:text-slate-300">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-5">
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                        <ShieldAlert className="h-4 w-4" />
                        <span>Cenário &amp; Gargalo Técnico</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.problem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        <Sparkles className="h-4 w-4" />
                        <span>Solução Arquitetural</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        <Layers className="h-4 w-4 text-sky-500" />
                        <span>Blueprint de Camadas do Sistema</span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {project.architecture.map((arch, layerIdx) => (
                          <div
                            key={arch.layer}
                            className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                                <span className="mr-2 font-mono text-xs text-sky-600 dark:text-sky-400">
                                  L{layerIdx + 1}
                                </span>
                                {arch.layer}
                              </span>
                              <span className="rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300">
                                {arch.tech}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                              {arch.responsibility}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        <Cpu className="h-4 w-4 text-emerald-500" />
                        <span>Decisões de Engenharia &amp; Destaques</span>
                      </div>

                      <ul className="mt-4 space-y-3">
                        {project.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
