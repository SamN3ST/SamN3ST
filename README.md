<!-- ARQUIVO GERADO AUTOMATICAMENTE POR scripts/generate-readme.mjs -->
<!-- Edite data/profile.json, data/projects.json ou data/updates.json e rode: node scripts/generate-readme.mjs -->

## Samuel Ernest

**Desenvolvedor Backend PHP / Full-Stack** — Trabalho principalmente com PHP, CodeIgniter, PostgreSQL, APIs REST e otimização de consultas SQL, além de manutenção de sistemas web e versionamento com Git. Abaixo registro de forma direta o que venho construindo nos meus projetos privados, como abordo cada problema técnico e quais limitações ainda existem.

<p>
  <a href="https://www.linkedin.com/in/siernest/" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-siernest-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="mailto:samuel.i.ernest@gmail.com">
    <img src="https://img.shields.io/badge/E--mail-Contato-10B981?style=for-the-badge&logo=gmail&logoColor=white" alt="E-mail" />
  </a>
  <a href="https://github.com/SamN3ST" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-SamN3ST-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
</p>

---

### Stack & Versionamento

```ts
const stack = {
  experience: {
    backend: ["PHP", "CodeIgniter", "APIs REST", "Processos em background"],
    database: ["PostgreSQL", "SQL Tuning", "Modelagem de dados", "JasperReports"],
    frontend: ["JavaScript", "Vue.js", "jQuery", "HTML5", "CSS3"],
    versioningAndInfra: ["Git", "GitHub", "Docker", "Linux"],
  },
  currentProjects: ["Laravel", "React", "TypeScript", "Flutter", "Dart", "Riverpod", "SQLite (Drift)", "Supabase", "GitHub Actions", "Playwright"],
};
```

**Base prática**

![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white) ![CodeIgniter](https://img.shields.io/badge/CodeIgniter-EF4223?style=for-the-badge&logo=codeigniter&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white) ![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

**Versionamento & ambiente**

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)

**Em uso nos projetos atuais**

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Flutter](https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

---

### O que estou construindo (projetos privados)

Os repositórios abaixo são privados, mas registro aqui o problema que cada um resolve, como está sendo construído, como é testado e quais limitações ainda existem.

#### CECI — Controle de Inventário e Eventos
_Repositório privado · Em desenvolvimento (Etapa 1 do MVP concluída)_

**Problema:** Operações de estoque e eventos em campo falham quando a internet oscila, perdendo registros ou travando o uso em sistemas web comuns.

**Como está sendo construído:**
- API em Laravel com autenticação Sanctum, validação de entrada e regras de negócio separadas da camada HTTP.
- PostgreSQL para persistência relacional (com migrations) e Redis para processamento assíncrono em fila.
- Frontend React PWA com Service Worker e armazenamento local no IndexedDB (Dexie.js) para registrar ações offline e sincronizar quando a rede volta.
- Ambiente local padronizado em Docker Compose com proxy reverso Nginx em HTTPS.

**Validação e testes:**
- Testes automatizados no backend cobrindo autenticação e endpoints iniciais.
- Testes E2E com Playwright cobrindo login, dashboard e operação em modo offline.
- Fluxo em feature branches com commits semânticos e revisão via Pull Requests.

**Limitações conhecidas:**
- Ainda não possui testes automatizados de concorrência para movimentações simultâneas do mesmo item de estoque.
- A sincronização offline ainda usa fila simples; resolução de conflitos entre múltiplos dispositivos editando o mesmo registro simultaneamente ainda será implementada.
- O módulo completo de movimentações e relatórios ainda está nas próximas etapas do backlog.

**Stack:** `PHP` `Laravel` `PostgreSQL` `Redis` `React` `TypeScript` `Dexie.js` `Docker` `Playwright`

---

#### Prévio — Planejamento Financeiro Mobile
_Repositório privado · v2 concluída na main (pronta para Teste Fechado na Google Play Store)_

**Problema:** Muitos apps financeiros exigem acesso a contas bancárias e não deixam claro como metas, parcelamentos e dívidas impactam o planejamento multi-meses e a aposentadoria, além de falharem sem internet.

**Como está sendo construído:**
- Aplicativo Flutter (Android) Feature-First com Riverpod, Material 3 nativo (paletas Branco Saca e Preto Botânico, sem temas Pixel Art, zero cores hardcoded fora do tema e UX clean em 4 abas com Modo Privacidade e Bottom Sheet guiado Lançar/Simular).
- Persistência Offline-First em SQLite via Drift com migração incremental v1 -> v12 (workspaces para até 2 usuários com isLocalOnly e UUID v7, categorias com exclusão segura/destaque na Home, orçamentos mensais, regras temporais, parcelas exatas, recorrências com end_month e recurring_exceptions, financiamentos SAC/Price, planos com Histórico de Conquistas, convites 2FA e entitlements) estritamente em centavos inteiros (int).
- Backend Supabase com 11 migrations PostgreSQL usando Row Level Security (ENABLE e FORCE ROW LEVEL SECURITY) anti-recursão via funções SECURITY DEFINER por workspace_id (10 aplicadas no ambiente remoto e 1 de recorrências/exceções RLS versionada), Edge Functions TypeScript (delete-account LGPD e validate-trial) e zero integração bancária.
- Segurança, onboarding e monetização prontos para loja: Auth Gate obrigatório (E-mail/Senha, Google Sign-In ou Acesso Anônimo Local isolado), confirmação de e-mail e recuperação de senha com deep links Android, onboarding inicial guiado (4 passos ou início em branco) com destaque de renda líquida prevista, MFA TOTP nativo (AAL2 exigido no compartilhamento bloqueado no anônimo), biometria local opcional, exportação LGPD JSON/CSV RFC 4180, trial de 72h (servidor ou local com guarda monotônica anti-retrocesso), AdMob discreto e compra única remove_ads_lifetime via Google Play Billing.

**Validação e testes:**
- Pipeline de CI no GitHub Actions verde em todos os merges até a main (v1, v2, PR #65, Onda 1: PRs #78, #79 e #81, Onda 2: PRs #82, #83 e #84 e hotfix PR #85), validado em Docker Flutter e GitHub Actions (dart format --set-exit-if-changed . em 203 arquivos, dart analyze --fatal-infos com 0 issues e 181/181 testes aprovados sem skips).
- Cobertura unitária e de widgets para aritmética exata em centavos, migrações SQLite reais (v1 até v12), Auth Gate + Acesso Anônimo Local, callbacks de confirmação de e-mail e recuperação de senha, regressão anti-loop entre MfaController e tokenRefreshed, bootstrap seguro do Supabase, identidade oficial Degraus e Broto, splash Light/Dark, fundo PrevioAuthBackground com feature_graphic, UX 4 abas + Modo Privacidade, logo clicável + destaque fora do mês atual, CRUD/exclusão segura de categorias, Bottom Sheet guiado em tertiary, exclusividade e exclusão com escopo de recorrências + eventos de alívio na projeção, parcelas futuras SAC/Price no previsto mensal e projeção multi-meses, onboarding guiado e início em branco com destaque de renda prevista, Planos Ativos/Conquistas, bloqueio anônimo no compartilhamento 2FA, trial local/remoto protegido + AdMob, configuração release Android (INTERNET e applicationId) e conformidade LGPD.
- Checagem sintática das Edge Functions TypeScript (delete-account e validate-trial), 10 migrations PostgreSQL RLS e 2 Edge Functions ativas no ambiente Supabase (com a 11ª migration RLS de recorrências pronta para aplicação) e geração prévia do pacote Android release (flutter build appbundle --release -> app-release.aab).

**Limitações conhecidas:**
- Publicação efetiva na Google Play Store aguarda geração local da keystore de produção fora do Git e execução do Teste Fechado (12 testadores por 14 dias corridos).
- Publicação na Apple App Store (iOS) permanece fora do escopo.

**Stack:** `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `Supabase Auth + MFA TOTP` `Supabase Edge Functions` `Google Play Billing / AdMob` `GitHub Actions`

---

### Atualizações recentes

- **2026-12-19 — Prévio:** Hotfix de autenticação/MFA mesclado na main (PR #85): eliminação do loop infinito de refreshSession após login (MfaController observando o objeto inteiro de sessão combinado ao refresh interno de listFactors no gotrue) e proteção contra eventos initialSession nulos tardios.
  - _Como:_ Igualdade por valor (@immutable, == e hashCode) em AuthUser, AuthFailure e AuthSessionState, seletores Riverpod granulares em MfaController/workspace/onboarding, guarda idempotente de tokenRefreshed e testes de regressão em Docker Flutter e GitHub Actions (203 arquivos formatados, dart analyze --fatal-infos com 0 issues e 181/181 testes aprovados), além de validação ponta a ponta no ambiente web.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Supabase Auth + MFA TOTP` `GitHub Actions`
- **2026-12-19 — Prévio:** Conclusão e merge na main da Onda 2 de evolução do Prévio (Issues #80 / PR #82, #75 / PR #83 e #73 / PR #84): fluxo pós-confirmação de e-mail com deep links Android (login-callback e reset-callback), tela de confirmação pendente com reenvio, tratamento de links expirados e tela de redefinição de senha em recuperação (#80); exclusividade mútua entre lançamentos Únicos, Parcelados e Fixos/Recorrentes com exclusão com escopo (somente este mês, este e próximos ou todos), evolução Drift v12 (end_month e recurring_exceptions), 11ª migration PostgreSQL RLS e eventos de alívio de fim de recorrência na projeção multi-meses (#75); fluxo de boas-vindas com cadastro de nome, assistente guiado de 4 passos ou início em branco, banner dispensável de primeiros passos, destaque de Renda líquida prevista com ajuda contextual e edição de nome nas Configurações (#73).
  - _Como:_ Merges sequenciais via Pull Request com CI verde no GitHub Actions e validação integrada em Docker Flutter (dart format --set-exit-if-changed . em 203 arquivos sem alterações, dart analyze --fatal-infos com 0 issues, 179/179 testes aprovados sem skips e auditoria estática sem else nem cores hardcoded fora do tema), cobrindo callbacks de autenticação, migração SQLite v11 -> v12, resolução/exclusão de recorrências e jornada de onboarding em Light e Dark Mode.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `Supabase Auth + MFA TOTP` `Supabase Edge Functions` `Google Play Billing / AdMob` `GitHub Actions`
- **2026-12-19 — Prévio:** Conclusão e merge na main da Onda 1 de evolução e preparação de release do Prévio (Issues #67 / PR #78, #72 / PR #79 e #74 / PR #81), além da ativação do backend Supabase: adição da permissão INTERNET no AndroidManifest, definição do applicationId final (com.samn3st.previo) e exibição de link de política de privacidade na seção LGPD (#67); logotipo clicável na barra superior retornando à Home com destaque visual e banner quando fora do mês atual (#72); inclusão das parcelas futuras de financiamentos SAC/Price no previsto mensal e na projeção multi-meses (#74); aplicação das 10 migrations PostgreSQL RLS, deploy das 2 Edge Functions (delete-account e validate-trial) e ajuste das URLs de redirecionamento no Supabase Auth.
  - _Como:_ Merges sequenciais via Pull Request com CI verde no GitHub Actions e validação integrada em Docker Flutter (dart format --set-exit-if-changed em 190 arquivos sem alterações, dart analyze --fatal-infos com 0 issues e 164/164 testes aprovados cobrindo configuração release Android, cabeçalho/destaque de mês e integração SAC/Price na projeção mensal). Migrations e Edge Functions aplicadas remotamente via Supabase CLI sem credenciais versionadas.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `Supabase Auth + MFA TOTP` `Supabase Edge Functions` `Google Play Billing / AdMob` `GitHub Actions`
- **2026-12-19 — Prévio:** Conclusão e merge na main das melhorias de autenticação e identidade visual (Issues #55 a #58 e #63, incluindo PR #65 aprovado e mesclado na main): bootstrap seguro do Supabase no startup (app e preview) com diagnóstico offline/falha e suporte opcional a .env, adoção definitiva do emblema oficial Degraus e Broto (logo_option_3) em todo o sistema com exclusão das opções experimentais anteriores, logo vetorial PrevioLogo redesenhado com splash screen nativa Light/Dark e ícones Android/Web PWA, fundo PrevioAuthBackground integrando feature_graphic.png com scrim adaptativo Light/Dark e halo de legibilidade no topo e redesenho completo da tela de abertura/login com seletor em 2 abas, Bottom Sheet de recuperação, requisitos em tempo real, botão Google vetorial e hierarquia 60-30-10.
  - _Como:_ Inicialização assíncrona resiliente do cliente Supabase injetada no ProviderScope com fallback offline-first preservado, regeneração dos lançadores Android (mipmap-*), favicon/ícones Web e splash_mark transparente em safe zone Android 12, camada raster feature_graphic sobreposta por CustomPainter com gradientes exclusivamente derivados dos tokens do ColorScheme (Branco Saca / Preto Botânico) em RepaintBoundary e validações completas em Docker Flutter e GitHub Actions (dart format --set-exit-if-changed em 185 arquivos, dart analyze --fatal-infos com 0 issues, 151/151 testes aprovados e auditoria estática sem else nem cores hex hardcoded).
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `Supabase Auth + MFA TOTP` `Google Play Billing / AdMob` `GitHub Actions`
- **2026-12-14 — Prévio:** Conclusão e merge integral da v2 do Prévio na main (Issues #38 a #45): Design System Material 3 nativo (Branco Saca e Preto Botânico), Auth Gate obrigatório com Acesso Anônimo Local isolado, UX clean em 4 abas com Modo Privacidade, CRUD e exclusão segura de categorias com destaque na Home, Bottom Sheet guiado Lançar/Simular em tertiary, Orçamento segmentado com Financiamentos SAC/Price e Projeção Multi-Meses, Planos com Histórico de Conquistas, bloqueio estrito de compartilhamento no anônimo e monetização limpa com trial protegido de 72h.
  - _Como:_ Evolução incremental Drift v1 -> v11 (com guarda _addColumnIfMissing) e 10 migrations PostgreSQL RLS, validação integral em Docker Flutter sobre a main limpa (dart format --set-exit-if-changed em 177 arquivos, dart analyze sem issues e 137/137 testes aprovados), auditoria estática sem blocos else/else if e build Android release verificado (flutter build appbundle --release -> app-release.aab).
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `MFA TOTP (AAL2)` `Edge Functions (TypeScript)` `Google Play Billing / AdMob` `GitHub Actions`
- **2026-12-13 — Prévio:** Remoção definitiva de temas Pixel Art e packs pagos de temas, mantendo monetização limpa (trial de 3 dias, AdMob discreto e compra única remove_ads_lifetime) e consolidando o escopo v2 para acesso obrigatório (Conta Autenticada 2FA ou Acesso Anônimo Local), CRUD completo de categorias, UX clean (4 abas + revelação progressiva) e Planos com Histórico de Conquistas (Draft PR).
  - _Como:_ Limpeza ponta a ponta de assets, widgets, catálogo, SKUs, Edge Function validate-trial e exportação LGPD mantendo compatibilidade do schema SQLite v8 e migrations RLS, validada em Docker Flutter com dart format --set-exit-if-changed . (170 arquivos), dart analyze (0 issues) e 116/116 testes aprovados, além de auditoria grep sem referências residuais nem blocos else.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `MFA TOTP (AAL2)` `Edge Functions (TypeScript)` `Google Play Billing / AdMob` `GitHub Actions`
- **2026-12-11 — Prévio:** Conclusão e merge integral da v1 do Prévio na main: Design System 60-30-10 offline, Controle Mensal Previsto vs. Realizado, Lançamentos/Simulação com parcelas exatas, Financiamentos SAC/Price com amortização, Projeção Multi-Meses (12-48m), Planos & Aposentadoria com juros compostos, Compartilhamento 2FA (AAL2), Trial 3 dias validado no servidor + Billing + Temas Estáticos, LGPD end-to-end e build Android release (.aab).
  - _Como:_ Migrações incrementais Drift v1 -> v8 e 7 migrations SQL com RLS estrito por workspace_id e centavos inteiros (bigint/int), validação integral em Docker Flutter (dart format --set-exit-if-changed em 174 arquivos, dart analyze zerado, 121/121 testes aprovados e flutter build appbundle --release gerando o .aab de release), checagem de sintaxe Node nas Edge Functions TypeScript e merges sequenciais com CI verde no GitHub Actions.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `MFA TOTP (AAL2)` `Edge Functions (TypeScript)` `Google Play Billing / AdMob` `GitHub Actions`
- **2026-12-11 — Prévio:** Evolução da fundação Drift v2 e Supabase RLS para workspaces de até 2 usuários, gerador UUID v7, consolidação modular no AppShell, remoção total de temas animados e cobertura LGPD de workspaces (Draft PR).
  - _Como:_ Migração SQLite v1 -> v2 preservando dados locais e adicionando Workspaces/WorkspaceMembers com limite de 2 usuários, migration PostgreSQL com funções SECURITY DEFINER anti-recursão e RLS estrito, remoção integral de sprite sheets e animações mantendo apenas fundos estáticos com FilterQuality.none, e expansão da exportação JSON/CSV + exclusão remota LGPD — validados em Docker Flutter (64/64 testes, dart analyze zerado) e checagem TypeScript.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `Edge Functions (TypeScript)` `GitHub Actions`
