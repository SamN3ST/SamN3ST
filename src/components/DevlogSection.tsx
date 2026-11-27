import { RotateCcw, Search, TerminalSquare } from 'lucide-react';
import { useState } from 'react';
import type { DevlogCategory, DevlogEntry, Project } from '../types/portfolio';
import { DevlogCard } from './DevlogCard';

interface DevlogSectionProps {
  entries: DevlogEntry[];
  projects: Project[];
  selectedProject: string;
  onSelectProject: (projectSlug: string) => void;
}

const CATEGORY_OPTIONS: Array<{ value: 'all' | DevlogCategory; label: string }> = [
  { value: 'all', label: 'Todas Categorias' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'feature', label: 'Feature' },
  { value: 'performance', label: 'Performance' },
  { value: 'security', label: 'Security' },
  { value: 'devops', label: 'DevOps' },
  { value: 'testing', label: 'Testing' },
];

function matchesEntryFilter(
  entry: DevlogEntry,
  selectedProject: string,
  selectedCategory: 'all' | DevlogCategory,
  searchQuery: string
): boolean {
  if (selectedProject !== 'all' && entry.projectSlug !== selectedProject) {
    return false;
  }

  if (selectedCategory !== 'all' && entry.category !== selectedCategory) {
    return false;
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  const searchableCorpus = [
    entry.title,
    entry.summary,
    entry.projectName,
    ...entry.highlights,
    ...entry.stack,
  ]
    .join(' ')
    .toLowerCase();

  return searchableCorpus.includes(normalizedQuery);
}

export function DevlogSection({
  entries,
  projects,
  selectedProject,
  onSelectProject,
}: DevlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | DevlogCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = entries.filter((entry) =>
    matchesEntryFilter(entry, selectedProject, selectedCategory, searchQuery)
  );

  const hasActiveFilters =
    selectedProject !== 'all' || selectedCategory !== 'all' || searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    onSelectProject('all');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <section
      id="devlog"
      className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <span>03 // DEVLOG TÉCNICO &amp; HISTÓRICO DE ENGENHARIA</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              Rastreabilidade Real de Decisões, Features e Infraestrutura
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Registro contínuo atualizado diretamente a partir das entregas concluídas e validadas
              nos repositórios do workspace.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-600 dark:text-slate-300">
            <TerminalSquare className="h-4 w-4 text-emerald-500" />
            <span>
              Exibindo <strong>{filteredEntries.length}</strong> de{' '}
              <strong>{entries.length}</strong> entregas
            </span>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <label htmlFor="devlog-search" className="sr-only">
                Buscar no Devlog
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="devlog-search"
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Filtrar por tecnologia (ex: UUID v7, Dexie, Laravel 12)..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:col-span-4">
              <button
                type="button"
                onClick={() => onSelectProject('all')}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  selectedProject === 'all'
                    ? 'border-sky-500 bg-sky-500 text-slate-950 font-semibold'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                }`}
              >
                Todos os Projetos
              </button>
              {projects.map((project) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => onSelectProject(project.slug)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    selectedProject === project.slug
                      ? 'border-sky-500 bg-sky-500 text-slate-950 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                  }`}
                >
                  {project.slug.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 lg:col-span-3 lg:justify-end">
              <label htmlFor="devlog-category" className="sr-only">
                Filtrar por Categoria
              </label>
              <select
                id="devlog-category"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value as 'all' | DevlogCategory)
                }
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2.5 font-mono text-xs text-slate-800 dark:text-slate-200 focus:border-sky-500 focus:outline-none"
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-2.5 font-mono text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-sky-500/50"
                  title="Limpar filtros"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Limpar</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center">
            <p className="font-display text-base font-semibold text-slate-800 dark:text-slate-200">
              Nenhuma entrada encontrada para os filtros selecionados.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Experimente limpar os filtros ou buscar por outro termo técnico.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 font-mono text-xs font-semibold text-slate-950"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restaurar Todos os Registros</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {filteredEntries.map((entry) => (
              <DevlogCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
