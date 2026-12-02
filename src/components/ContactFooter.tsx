import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import type { Profile } from '../types/portfolio';

interface ContactFooterProps {
  profile: Profile;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const { links } = profile;

  return (
    <footer
      id="contact"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-950/90 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/90 p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                Vamos conversar?
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Se quiser saber mais sobre minha experiência, ver algum projeto em detalhe ou falar
                sobre uma oportunidade como <strong>{profile.role}</strong>, fique à vontade para
                chamar.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={links.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 dark:bg-sky-500 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 transition-colors hover:bg-sky-500 dark:hover:bg-sky-400"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${links.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-emerald-500/50"
              >
                <Mail className="h-4 w-4 text-emerald-500" />
                <span>E-mail</span>
              </a>

              <a
                href={links.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-sky-500/50"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <span>
            {profile.name} — {profile.role}
          </span>
          <span className="font-mono">
            Publicado via GitHub Actions • README sincronizado automaticamente
          </span>
        </div>
      </div>
    </footer>
  );
}
