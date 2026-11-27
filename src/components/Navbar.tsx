import { Code2, FileText, Github, Moon, Sun, Terminal } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  totalDevlogEntries: number;
}

export function Navbar({ theme, onToggleTheme, totalDevlogEntries }: NavbarProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/85 dark:bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Início do Portfólio"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400 transition-transform group-hover:scale-105">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
                ERNEST.DEV
              </span>
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                SYS.ONLINE
              </span>
            </div>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Full-Stack &amp; Offline-First Architecture
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            href="#stack"
            className="transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Matriz de Stack
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Projetos &amp; Arquitetura
          </a>
          <a
            href="#devlog"
            className="flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            <span>Devlog Técnico</span>
            <span className="rounded-full bg-sky-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
              {totalDevlogEntries}
            </span>
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Contato
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/SamN3ST"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href="#projects"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-700 dark:text-sky-300 transition-colors hover:bg-sky-500/20"
          >
            <Code2 className="h-4 w-4" />
            <span>Raio-X CECI</span>
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-sky-500 px-3 py-2 text-xs font-semibold text-white dark:text-slate-950 transition-opacity hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Recrutadores</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400"
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Modo Claro (Editorial Paper)' : 'Modo Escuro (Blueprint Slate)'}
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
