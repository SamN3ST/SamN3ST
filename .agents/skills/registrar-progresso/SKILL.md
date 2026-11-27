---
name: registrar-progresso
description: Registra um novo avanço técnico, entrega de feature ou decisão arquitetural no Devlog público do Portfólio (src/data/devlog.json) e atualiza o status do projeto quando aplicável.
---

# Skill: Registrar Progresso no Devlog (`registrar-progresso`)

Use esta skill sempre que o usuário ou o Tech Lead Orquestrador solicitar a publicação de um novo avanço técnico de qualquer projeto do workspace (ex.: **CECI**) no Portfólio.

## Passo a Passo de Execução

1. **Coleta e Sanitização de Contexto**
   - Identifique o projeto (`projectSlug`, `projectName`), a categoria (`architecture`, `feature`, `performance`, `security`, `devops`, `testing`), o título técnico conciso, o resumo executivo e os destaques técnicos (`highlights`).
   - Certifique-se de que nenhuma credencial, token, variável `.env` ou dado sensível esteja presente no texto.

2. **Inserção em `src/data/devlog.json`**
   - Leia `src/data/devlog.json` e `src/types/portfolio.ts`.
   - Crie um novo objeto `DevlogEntry` com:
     - `id`: identificador único em kebab-case (ex.: `2026-11-27-ceci-offline-sync-engine`).
     - `date`: data no formato `YYYY-MM-DD`.
     - `projectSlug`: slug correspondente ao projeto em `src/data/projects.json` (ex.: `ceci`).
     - `projectName`: nome de exibição do projeto.
     - `category`: uma das categorias válidas de `DevlogCategory`.
     - `title`: título técnico claro e orientado a engenharia.
     - `summary`: resumo de 1 a 2 frases focando no problema resolvido e impacto.
     - `highlights`: lista de 3 a 4 bullets objetivos detalhando a implementação e validação.
     - `stack`: array com as tecnologias envolvidas na entrega.
     - `commitRef` (opcional) e `metrics` (opcional).
   - Insira a nova entrada no **início (índice 0)** da lista em `src/data/devlog.json`.

3. **Atualização de `src/data/projects.json` (Quando Aplicável)**
   - Se a entrega alterar métricas, camadas arquiteturais ou destaques do projeto, atualize o registro correspondente em `src/data/projects.json`.

4. **Validação Obrigatória**
   - Execute `npm run typecheck`.
   - Execute `! grep -rnE "\belse(\s+if)?\b" src/`.
   - Execute `npm run build` para garantir que o bundle de produção compila sem erros.

5. **Gate de Autorização Git**
   - Apresente o resumo da nova entrada adicionada ao Devlog e aguarde autorização explícita antes de executar `git commit` e `git push`.
