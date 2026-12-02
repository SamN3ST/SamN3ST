---
name: registrar-progresso
description: "Registra automaticamente no Portfólio qualquer entrega ou avanço técnico subido em outro projeto do workspace (CECI, Prévio ou novos projetos), sincroniza o README visual para RH, valida build/typecheck e abre/atualiza Draft PR."
---

# Skill: Registrar Progresso no Portfólio (Automático via Draft PR)

Use esta skill **sempre que qualquer entrega relevante, nova feature, marco ou Draft PR for subida em outro projeto** do workspace `~/Projetos` (`ceci`, `previo-app` ou novos projetos).

## Passo a Passo
1. **Coleta e Sanitização dos Dados Reais**
   - Reúna: projeto (`projectSlug`, `projectName`), data (`YYYY-MM-DD`), categoria (`architecture`, `feature`, `performance`, `security`, `devops`, `testing`), título claro, resumo objetivo (2 a 3 linhas), destaques técnicos (`highlights`), tecnologias envolvidas (`stack`), referência do commit/PR (`commitRef`) e métricas/testes reais executados (`metrics`).
   - Remova qualquer dado sensível, segredo, token ou informação privada.

2. **Preparar Branch Limpa a partir da `main`**
   - Dentro de `~/Projetos/portifolio`:
     - `git fetch origin`
     - `git checkout -b docs/devlog-<YYYY-MM-DD>-<slug> origin/main`
   - Se já existir uma branch/Draft PR aberto para a mesma entrega ou dia, atualize essa mesma branch em vez de duplicar PRs.

3. **Atualizar a Fonte Única de Verdade (`src/data/`)**
   - Insira a nova entrada no **topo (índice 0)** de `src/data/devlog.json` respeitando `src/types/portfolio.ts`.
   - Atualize `src/data/projects.json` se o projeto for novo, mudou de status ou evoluiu de stack/arquitetura.
   - Atualize `src/data/profile.json` caso uma nova linguagem, framework, ferramenta de teste ou prática de CI/CD real tenha entrado no workspace.

4. **Sincronizar Automaticamente o `README.md` Visual**
   - Execute:
     ```bash
     npm run sync:readme
     ```
   - Isso garante que o `README.md` no GitHub (lido diretamente por RH e recrutadores) reflita instantaneamente os projetos e últimas entregas sem exigir que ninguém rode o projeto local.

5. **Validação Obrigatória**
   - Execute e corrija qualquer falha antes de commitar:
     ```bash
     npm run typecheck
     ! grep -rnE "\belse(\s+if)?\b" src/ scripts/
     npm run build
     ```

6. **Commit, Push e Draft PR**
   - Confirme com `git branch --show-current` que você **não** está na `main`.
   - Faça `git add` apenas dos arquivos modificados e commite com `docs(devlog): <resumo claro da entrega>`.
   - Faça `git push -u origin <branch>` e abra o Draft PR via `gh pr create --draft --base main` contendo resumo da entrega, link para o PR do projeto de origem (quando aplicável) e evidência das validações.
   - Retorne o link do Draft PR ao orquestrador.
