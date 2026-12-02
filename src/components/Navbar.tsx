import { Github, Linkedin, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import type { Profile } from '../types/portfolio';

interface NavbarProps {
  profile: Profile;
  theme: ThemeMode;
  onToggleTheme: () => void;
  totalDevlogEntries: number;
}

export function Navbar({ profile, theme, onToggleTheme, totalDevlogEntries }: NavbarProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Início do Portfólio"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 dark:bg-sky-500 font-display text-sm font-bold text-white dark:text-slate-950 transition-transform group-hover:scale-105">
            SE
          </div>
          <div>
            <span className="block font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {profile.name}
            </span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">
              {profile.role}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            href="#stack"
            className="transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Stack &amp; Ferramentas
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Projetos
          </a>
          <a
            href="#devlog"
            className="flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            <span>Entregas</span>
            <span className="rounded-full bg-slate-200/80 dark:bg-slate-800 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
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

        <div className="flex items-center gap-2">
          <a
            href={profile.links.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400"
          >
            <Linkedin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>LinkedIn</span>
          </a>

          <a
            href={profile.links.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400"
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
