# Portfólio de Engenharia & Devlog Técnico (`~/Projetos/portifolio`)

Repositório da vitrine técnica pública para recrutadores, Tech Leads e engenheiros, integrado a um **Devlog Técnico Automatizado** que documenta decisões arquiteturais, entregas e métricas reais dos projetos em `~/Projetos` (como o **CECI**).

## Stack & Arquitetura
- **Frontend:** React 18 + TypeScript 5 + Vite 5
- **Estilização:** Tailwind CSS 3.4 com identidade *Technical Blueprint & Editorial* e suporte nativo a Light/Dark Mode
- **Ícones:** `lucide-react`
- **Dados Estruturados:** Catálogo estático tipado em `src/data/projects.json` e `src/data/devlog.json` (contratos em `src/types/portfolio.ts`)
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) com publicação automatizada no GitHub Pages (`base: '/portifolio/'`)

## Estrutura de Diretórios
- `.agents/rules/padroes-portifolio.md`: Regras estritas de código, design, acessibilidade e fluxo Git.
- `.agents/skills/registrar-progresso/SKILL.md`: Skill utilizada pelo agente para registrar novos avanços técnicos no Devlog.
- `src/types/portfolio.ts`: Contratos TypeScript (`Project`, `ArchitectureLayer`, `DevlogEntry`, `DevlogCategory`, `ProjectStatus`).
- `src/data/projects.json`: Projetos em destaque com Raio-X de arquitetura em camadas e decisões técnicas.
- `src/data/devlog.json`: Histórico cronológico de entregas e engenharia real.
- `src/components/`: Seções modulares da aplicação (`Navbar`, `HeroSection`, `StackMatrixSection`, `FeaturedProjectsSection`, `DevlogSection`, `DevlogCard`, `ContactFooter`).

## Comandos Oficiais
- `npm install`: Instala dependências.
- `npm run dev`: Inicia servidor de desenvolvimento local.
- `npm run typecheck`: Executa verificação estrita de tipos (`tsc --noEmit`).
- `npm run build`: Executa `tsc -b && vite build` gerando artefato estático em `dist/`.

## Gate Obrigatório de Governança
1. **Zero `else` / `else if`**: Todo código em `src/` deve utilizar *Early Return* (Guard Clauses), mapas de lookup ou operadores ternários concisos.
2. **Validação Pré-Entrega**: Sempre validar `npm run typecheck`, `! grep -rnE "\belse(\s+if)?\b" src/` e `npm run build`.
3. **Autorização para Git**: Nunca executar `git commit` ou `git push` sem apresentar o resumo/diff e obter aprovação explícita do usuário.
