import { ArrowUpRight, Code2, Github, Linkedin, Mail, Terminal } from 'lucide-react';

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-950/90 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/90 p-8 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <Code2 className="h-4 w-4" />
                <span>04 // CONTATO DIRETO PARA RECRUTADORES &amp; TECH LEADS</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
                Vamos conversar sobre Arquitetura Full-Stack, Sistemas Offline-First ou Oportunidades?
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Disponível para discussões técnicas sobre engenharia de produto, demonstrações ao vivo
                da arquitetura do <strong>CECI (Laravel 12 + React 18 + PostgreSQL 18)</strong> e
                posições de Engenharia de Software.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href="https://github.com/SamN3ST"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 dark:bg-sky-500 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 transition-all hover:bg-sky-500 dark:hover:bg-sky-400"
              >
                <Github className="h-4 w-4" />
                <span>GitHub (@SamN3ST)</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/siernest/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-sky-500/50"
              >
                <Linkedin className="h-4 w-4 text-sky-500" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="mailto:samuel.i.ernest@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-sky-500/50"
              >
                <Mail className="h-4 w-4 text-emerald-500" />
                <span>E-mail</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 dark:border-slate-800/70 pt-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2 font-mono">
            <Terminal className="h-4 w-4 text-sky-500" />
            <span>ERNEST.DEV // TECHNICAL BLUEPRINT &amp; AUTOMATED DEVLOG</span>
          </div>
          <p className="font-mono">
            React 18 • TypeScript 5 • Tailwind CSS • Early Return Standard
          </p>
        </div>
      </div>
    </footer>
  );
}
