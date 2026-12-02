# Portfólio — Samuel Ernest (`~/Projetos/portifolio`)

Repositório da vitrine pública de **Samuel Ernest (Desenvolvedor Full-Stack)**, construída para ser clara e imediata tanto para **RH / Recrutadores** (via `README.md` auto-atualizável no GitHub + site pronto no GitHub Pages em `https://samn3st.github.io/portifolio/`) quanto para **Tech Leads e Engenheiros** (projetos com stack real, arquitetura sob demanda, testes, CI/CD e Devlog técnico).

## Stack & Arquitetura
- **Frontend:** React 18 + TypeScript 5 (strict) + Vite 5 + Tailwind CSS 3.4 + Lucide Icons
- **Fonte Única de Verdade (`src/data/`):**
  - `src/data/profile.json`: perfil, linguagens, stack, testes, CI/CD, versionamento e contatos.
  - `src/data/projects.json`: projetos em destaque com resumo objetivo + detalhes de arquitetura.
  - `src/data/devlog.json`: histórico cronológico de entregas reais dos projetos em `~/Projetos`.
- **Sincronização Automática do `README.md`:** `scripts/sync-readme.mjs` (`npm run sync:readme`) regenera o `README.md` visual do GitHub a partir de `src/data/*.json`, garantindo que recrutadores nunca precisem subir o projeto localmente.
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) publica automaticamente no GitHub Pages (`https://samn3st.github.io/portifolio/`).

## Comandos Oficiais
- `npm install`: instala dependências.
- `npm run sync:readme`: regenera `README.md` a partir de `src/data/*.json`.
- `npm run dev`: inicia servidor local de desenvolvimento.
- `npm run typecheck`: executa checagem estrita de tipos (`tsc --noEmit`).
- `npm run build`: executa `tsc -b && vite build` gerando artefato estático em `dist/`.

## Gate Obrigatório de Governança
1. **Zero `else` / `else if`**: todo código em `src/` e `scripts/` deve usar *Early Return* (Guard Clauses), mapas de lookup ou expressões diretas.
2. **Validação Pré-PR**: sempre rodar `npm run sync:readme`, `npm run typecheck`, `! grep -rnE "\belse(\s+if)?\b" src/ scripts/` e `npm run build`.
3. **Governança Git**: branch `main` exclusiva do usuário; agentes têm autonomia para criar branch (`feat/<slug>`, `feature/issue-<N>-<slug>` ou `docs/devlog-<YYYY-MM-DD>-<slug>`), commitar com Conventional Commits, fazer push e abrir **Draft PR** para `main`.
