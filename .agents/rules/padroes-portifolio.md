---
trigger: always_on
description: Padrões arquiteturais, visuais e de qualidade de código do Portfólio e Devlog Técnico
---

# Padrões do Portfólio (`~/Projetos/portifolio`)

## 1. Qualidade de Código e TypeScript
- **Early Return Obrigatório (Zero `else` / `else if`):** É terminantemente proibido usar blocos `else` ou `else if` em `src/`. Utilize *Guard Clauses* (`if (!condicao) return ...`), dicionários de mapeamento (`Record<Key, Value>`) ou expressões diretas.
- **Tipagem Estrita:** Nunca utilize `any`. Todos os dados de `src/data/projects.json` e `src/data/devlog.json` devem respeitar os contratos exportados por `src/types/portfolio.ts`.
- **Princípios SOLID e DRY:** Componentes devem ter responsabilidade única, props bem tipadas e dados desacoplados da camada de apresentação.

## 2. Identidade Visual (Technical Blueprint & Editorial)
- **Foco em Recrutadores e Engenheiros:** Evite clichês genéricos (como barras de porcentagem de habilidades). Destaque arquitetura real em camadas, decisões técnicas com trade-offs e evidências no Devlog.
- **Temas (Dark & Light Mode):** Todo componente deve suportar ambos os temas usando classes semânticas e utilitários `dark:` do Tailwind CSS (`slate-50`/`slate-900` no Light Mode e `slate-950`/`slate-100` no Dark Mode, com acentos `sky-500`, `indigo-500` e `emerald-500`).
- **Tipografia Técnica:** Títulos em `Space Grotesk`, corpo de leitura em `Plus Jakarta Sans` e metadados/tags/telemetria em `JetBrains Mono`.

## 3. Manutenção do Devlog e Projetos
- Novas entradas em `src/data/devlog.json` devem ser inseridas no **topo do array** (ordem cronológica reversa, mais recente primeiro).
- Nunca exponha segredos, senhas, chaves de API, IPs privados ou dados sensíveis nos registros públicos do Devlog.

## 4. Verificação e Git
- Antes de concluir qualquer alteração, execute:
  1. `npm run typecheck`
  2. `! grep -rnE "\belse(\s+if)?\b" src/`
  3. `npm run build`
- **Gate Obrigatório:** Sempre mostre o diff/resumo das alterações e aguarde autorização explícita do usuário antes de executar `git commit` e `git push`.
