import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import type { DevlogEntry, Profile } from '../types/portfolio';

interface HeroSectionProps {
  profile: Profile;
  latestEntry: DevlogEntry;
  totalProjects: number;
}

function renderArrayTokens(items: string[]) {
  return items.map((item, idx) => (
    <span key={item}>
      <span className="text-emerald-600 dark:text-emerald-300">&quot;{item}&quot;</span>
      {idx < items.length - 1 ? <span className="text-slate-400">, </span> : null}
    </span>
  ));
}

export function HeroSection({ profile, latestEntry, totalProjects }: HeroSectionProps) {
  const { codeProfile, links } = profile;

  return (
    <section id="top" className="relative pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-sky-500" />
              <span>{profile.availability}</span>
            </div>

            <div className="space-y-2.5">
              <p className="text-base font-semibold text-sky-600 dark:text-sky-400 sm:text-lg">
                {profile.greeting}
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl sm:leading-[1.12]">
                {profile.role}
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#stack"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 dark:bg-sky-500 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-sm transition-colors hover:bg-sky-500 dark:hover:bg-sky-400"
              >
                <span>Ver Stack</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400"
              >
                <span>Projetos ({totalProjects})</span>
              </a>

              <a
                href={links.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${links.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <Mail className="h-4 w-4 text-emerald-500" />
                <span>E-mail</span>
              </a>

              <a
                href={links.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-slate-500"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  stack.ts
                </span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-[13px]">
                <code>
                  <span className="text-indigo-600 dark:text-indigo-400">const</span>{' '}
                  <span className="text-sky-700 dark:text-sky-300">samuel</span> = {'{\n'}
                  {'  '}
                  <span className="text-slate-500 dark:text-slate-400">role:</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-300">
                    &quot;{codeProfile.role}&quot;
                  </span>
                  ,{'\n'}
                  {'  '}
                  <span className="text-slate-500 dark:text-slate-400">experience:</span> {'{\n'}
                  {'    '}
                  <span className="text-slate-500 dark:text-slate-400">backend:</span> [
                  {renderArrayTokens(codeProfile.experience.backend)}],{'\n'}
                  {'    '}
                  <span className="text-slate-500 dark:text-slate-400">database:</span> [
                  {renderArrayTokens(codeProfile.experience.database)}],{'\n'}
                  {'    '}
                  <span className="text-slate-500 dark:text-slate-400">frontend:</span> [
                  {renderArrayTokens(codeProfile.experience.frontend)}],{'\n'}
                  {'    '}
                  <span className="text-slate-500 dark:text-slate-400">versioningAndInfra:</span> [
                  {renderArrayTokens(codeProfile.experience.versioningAndInfra)}],{'\n'}
                  {'  },\n'}
                  {'  '}
                  <span className="text-slate-500 dark:text-slate-400">currentProjects:</span> [
                  {renderArrayTokens(codeProfile.currentProjects)}],{'\n'}
                  {'};'}
                </code>
              </pre>
            </div>

            <a
              href="#devlog"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/75 px-4 py-3.5 transition-colors hover:border-sky-500/40"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-sky-700 dark:text-sky-300">
                    {latestEntry.date}
                  </span>
                  <span>•</span>
                  <span>{latestEntry.projectName}</span>
                </div>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {latestEntry.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-500" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
