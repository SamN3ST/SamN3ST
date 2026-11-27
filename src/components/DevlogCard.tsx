import { Calendar, CheckCircle2, GitCommit, Gauge } from 'lucide-react';
import type { DevlogCategory, DevlogEntry } from '../types/portfolio';

interface DevlogCardProps {
  entry: DevlogEntry;
}

const CATEGORY_STYLES: Record<
  DevlogCategory,
  { label: string; className: string }
> = {
  architecture: {
    label: 'ARCHITECTURE',
    className: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  },
  feature: {
    label: 'FEATURE',
    className: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  performance: {
    label: 'PERFORMANCE',
    className: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  security: {
    label: 'SECURITY',
    className: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
  devops: {
    label: 'DEVOPS & CI/CD',
    className: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  testing: {
    label: 'QA & TESTING',
    className: 'border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300',
  },
};

export function DevlogCard({ entry }: DevlogCardProps) {
  const categoryStyle = CATEGORY_STYLES[entry.category];
  const hasMetrics = Boolean(entry.metrics && entry.metrics.length > 0);

  return (
    <article className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/85 p-6 shadow-sm transition-all hover:border-sky-500/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-800/80 pb-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
            <Calendar className="h-3.5 w-3.5 text-sky-500" />
            {entry.date}
          </span>

          <span className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
            {entry.projectName}
          </span>

          <span
            className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${categoryStyle.className}`}
          >
            {categoryStyle.label}
          </span>
        </div>

        {entry.commitRef ? (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            <GitCommit className="h-3.5 w-3.5 text-sky-500" />
            {entry.commitRef}
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
        {entry.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {entry.summary}
      </p>

      <ul className="mt-4 space-y-2">
        {entry.highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 dark:border-slate-800/80 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {entry.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:text-slate-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {hasMetrics ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {entry.metrics?.map((metric) => (
              <span
                key={metric}
                className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <Gauge className="h-3 w-3" />
                {metric}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
