---
trigger: always_on
description: "Padrões obrigatórios de copy humana, foco em RH e Tech Leads, README auto-atualizável, Early Return e governança Git para o Portfólio."
---

# Padrões Obrigatórios — Portfólio

## Comunicação, RH e Recrutadores Técnicos
- **Texto humano, claro e direto:** evite jargões pomposos, rótulos falsos (como "telemetria fake" ou "BUILD: PASSING" hardcoded) e paredes de texto. Quem entra no GitHub ou no site deve entender em poucos segundos quem é o Samuel Ernest, em que tecnologias já trabalhou e o que está construindo.
- **Zero barreira para RH:** o `README.md` deve ser visual, acolhedor, destacar o link direto do site publicado (`https://samn3st.github.io/portifolio/`) e nunca exigir que recrutadores rodem `npm install` para ver o portfólio.
- **Veracidade estrita:** nunca invente métricas falsas, empresas ou tecnologias não confirmadas pelo usuário.
- **Privacidade:** nunca exponha segredos, credenciais, IPs privados ou código proprietário.

## Fonte Única de Verdade e README Automático
- Toda alteração de perfil, projetos ou entregas deve acontecer em `src/data/profile.json`, `src/data/projects.json` e `src/data/devlog.json` (novas entradas no **topo** de `devlog.json`).
- Sempre execute `npm run sync:readme` após editar qualquer JSON em `src/data/` para manter o `README.md` sincronizado automaticamente.

## Código e Performance
- Aplique Clean Code, SOLID, DRY e **Early Return obrigatório (zero `else` e `else if` em `src/` e `scripts/`)**.
- Tipagem TypeScript estrita (sem `any`), suporte completo a Dark e Light Mode, HTML semântico e carregamento leve.

## Validação e Governança Git
- Antes de abrir ou atualizar qualquer Draft PR, valide obrigatoriamente:
  1. `npm run sync:readme`
  2. `npm run typecheck`
  3. `! grep -rnE "\belse(\s+if)?\b" src/ scripts/`
  4. `npm run build`
- **Branch `main` proibida para agentes:** nunca faça commit, push ou merge direto na `main`.
- **Autonomia em branch + Draft PR:** crie branch própria, use Conventional Commits (`feat:`, `docs:`, `fix:`, `chore:`) e abra **Draft PR** para `main` (o merge final e o deploy público no GitHub Pages ficam sob controle do usuário).
