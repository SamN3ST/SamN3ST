import { Database, Layers, Server, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';

interface StackPillar {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  accentClass: string;
  technologies: string[];
  practicalApplication: string;
  architecturalProof: string;
}

const STACK_PILLARS: StackPillar[] = [
  {
    id: 'backend',
    title: 'Backend & Arquitetura de Domínio',
    subtitle: 'APIs idempotentes, alta coesão e isolamento de regras de negócio',
    icon: <Server className="h-5 w-5 text-sky-500" />,
    accentClass: 'border-sky-500/30 bg-sky-500/10',
    technologies: ['PHP 8.4', 'Laravel 12', 'RESTful APIs', 'Sanctum', 'Actions Pattern', 'SOLID'],
    practicalApplication:
      'Construção do core backend do CECI com endpoints de sincronização em lote, validação rigorosa via FormRequests, Early Return (Guard Clauses) e contratos previsíveis.',
    architecturalProof:
      'Reconciliação segura de mutações criadas offline sem duplicação de estoque em cenários de retry de rede.',
  },
  {
    id: 'frontend',
    title: 'Frontend & Offline-First PWA',
    subtitle: 'Interfaces reativas que continuam operando 100% sem internet',
    icon: <Layers className="h-5 w-5 text-indigo-500" />,
    accentClass: 'border-indigo-500/30 bg-indigo-500/10',
    technologies: [
      'React 18',
      'TypeScript 5',
      'Dexie.js (IndexedDB)',
      'Service Workers',
      'Tailwind CSS',
      'Vite 5',
    ],
    practicalApplication:
      'Persistência transacional no navegador com Dexie.js e fila Outbox assíncrona no CECI, além desta vitrine Technical Blueprint com tipagem estrita em tempo de build.',
    architecturalProof:
      'Operação em campo com latência local < 5ms e sincronização automática transparente ao restabelecer conexão.',
  },
  {
    id: 'data',
    title: 'Dados, Identidade & Mensageria',
    subtitle: 'Modelagem relacional de alta performance e processamento assíncrono',
    icon: <Database className="h-5 w-5 text-emerald-500" />,
    accentClass: 'border-emerald-500/30 bg-emerald-500/10',
    technologies: [
      'PostgreSQL 18',
      'UUID v7',
      'JSONB Indexing',
      'Redis 7',
      'Laravel Horizon',
      'Outbox Pattern',
    ],
    practicalApplication:
      'Adoção nativa de UUID v7 para permitir geração distribuída de IDs no cliente PWA mantendo ordenação temporal e evitando fragmentação de índice B-Tree no PostgreSQL 18.',
    architecturalProof:
      'Filas dedicadas no Redis/Horizon para processamento pesado fora do ciclo de requisição HTTP.',
  },
  {
    id: 'devops',
    title: 'DevOps, Infra HTTPS & Qualidade',
    subtitle: 'Paridade de ambiente local/produção e testes automatizados ponta a ponta',
    icon: <ShieldCheck className="h-5 w-5 text-amber-500" />,
    accentClass: 'border-amber-500/30 bg-amber-500/10',
    technologies: [
      'Docker Compose',
      'Nginx TLS/HTTPS',
      'GitHub Actions',
      'Playwright E2E',
      'Pest PHP',
      'Git Governance',
    ],
    practicalApplication:
      'Infraestrutura containerizada com proxy Nginx HTTPS local (indispensável para Service Workers e IndexedDB reais) e pipelines CI/CD automatizados no GitHub Actions.',
    architecturalProof:
      'Validação obrigatória de build, checagem estrita de tipos e testes automatizados antes de qualquer entrega.',
  },
];

export function StackMatrixSection() {
  return (
    <section
      id="stack"
      className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <span>01 // MATRIZ DE COMPETÊNCIAS &amp; ARQUITETURA</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Stack Aplicada em Problemas Reais de Engenharia
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Sem barras de porcentagem arbitrárias. Cada tecnologia abaixo é utilizada em produção ou
            desenvolvimento ativo com responsabilidade clara dentro da arquitetura dos sistemas.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STACK_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-6 shadow-sm transition-all hover:border-sky-500/40"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${pillar.accentClass}`}
                  >
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{pillar.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pillar.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/70 px-2.5 py-1 font-mono text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 space-y-2.5 border-t border-slate-200/70 dark:border-slate-800/80 pt-4 text-xs sm:text-sm">
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      Aplicação Prática:{' '}
                    </span>
                    {pillar.practicalApplication}
                  </p>
                  <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                    <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                      [Evidência Arquitetural]{' '}
                    </span>
                    {pillar.architecturalProof}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
