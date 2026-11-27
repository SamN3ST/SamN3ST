import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  GitCommit,
  Layers,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import type { DevlogEntry, Project } from '../types/portfolio';

interface HeroSectionProps {
  featuredProject: Project;
  latestEntry: DevlogEntry;
  totalProjects: number;
  totalDevlogEntries: number;
}

export function HeroSection({
  featuredProject,
  latestEntry,
  totalProjects,
  totalDevlogEntries,
}: HeroSectionProps) {
  const coreBadges = [
    'Laravel 12 / PHP 8.4',
    'React 18 / TypeScript',
    'PostgreSQL 18 (UUID v7)',
    'Offline-First PWA / Dexie.js',
    'Redis 7 / Horizon',
    'Docker / Nginx TLS',
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono font-semibold">ENGENHARIA DE SOFTWARE ORIENTADA A PRODUTO</span>
              <span className="text-slate-400 dark:text-slate-500">|</span>
              <span>Arquitetura Auditável</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl sm:leading-[1.12]">
              Sistemas Full-Stack Resilientes,{' '}
              <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-500 dark:from-sky-400 dark:via-sky-300 dark:to-indigo-400 bg-clip-text text-transparent">
                Offline-First PWA
              </span>{' '}
              &amp; Engenharia Transparente.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Projetado para recrutadores técnicos e engenheiros que avaliam{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                decisões reais de arquitetura
              </strong>
              : sincronização idempotente em IndexedDB, modelagem PostgreSQL 18 com UUID v7, APIs
              Laravel 12 de alta confiabilidade e histórico contínuo de entregas no Devlog.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {coreBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 dark:bg-sky-500 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-sm transition-all hover:bg-sky-500 dark:hover:bg-sky-400"
              >
                <Layers className="h-4 w-4" />
                <span>Inspecionar Arquitetura dos Projetos</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#devlog"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400"
              >
                <GitCommit className="h-4 w-4 text-sky-500" />
                <span>Explorar Devlog Técnico ({totalDevlogEntries})</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 p-5 sm:p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/40 backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <Activity className="h-4 w-4 text-sky-500" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    QUICK TELEMETRY // WORKSPACE
                  </span>
                </div>
                <span className="rounded-md bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  BUILD: PASSING
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/90 bg-slate-50 dark:bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      PROJETO PRINCIPAL EM FOCO
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-600 dark:text-amber-400">
                      <WifiOff className="h-3.5 w-3.5" />
                      Offline-First PWA
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {featuredProject.name}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {featuredProject.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                      <Database className="h-4 w-4 text-indigo-500" />
                      <span className="font-mono text-[11px] uppercase">Persistência</span>
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      PG 18 + IndexedDB
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      UUID v7 + Outbox Sync
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                      <Cpu className="h-4 w-4 text-sky-500" />
                      <span className="font-mono text-[11px] uppercase">Catálogo Ativo</span>
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {totalProjects} Sistemas + {totalDevlogEntries} Logs
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      Raio-X em camadas
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] font-semibold uppercase text-sky-700 dark:text-sky-300">
                      ÚLTIMA ENTREGA NO DEVLOG
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {latestEntry.date}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {latestEntry.title}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {latestEntry.projectName}
                    </span>
                    <a
                      href="#devlog"
                      className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Ver detalhes &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    SOLID • Early Return • Strict TS
                  </span>
                  <span>CI/CD GitHub Pages</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
