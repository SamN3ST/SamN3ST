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
_Repositório privado · v2.1, Espaço Conjunto, compatibilidade Flutter Web, aba Mais redesenhada e canal Reportar um problema consolidados na main (pronto para Teste Fechado na Google Play Store)_

**Problema:** Muitos apps financeiros exigem acesso a contas bancárias e não deixam claro como metas, parcelamentos e dívidas impactam o planejamento multi-meses e a aposentadoria, além de falharem sem internet.

**Como está sendo construído:**
- Aplicativo Flutter (Android) Feature-First com Riverpod, Material 3 nativo (paletas Branco Saca e Preto Botânico com contraste WCAG AA >= 4,5:1 via separação entre tokens *Container para blocos preenchidos de marca/CTA e tokens de texto/ícone de alto contraste sobre superfícies escuras, zero cores hardcoded fora do tema, UX clean em 4 abas com Modo Privacidade, aba Mais responsiva com maxWidth 640, cabeçalho contextual, SegmentedButton de tema, Bottom Sheets de backup/privacidade e rodapé discreto, Bottom Sheet guiado Lançar/Simular e sinalização visual clara de Privado (só você) vs Espaço Conjunto · Visível para 2).
- Persistência Offline-First via Drift (schemaVersion = 12, migração incremental v1 -> v12) com SQLite no Android e IndexedDB persistente no navegador via imports condicionais (exportação LGPD em memória, SharingRemoteGateway sem dart:io e AdMob no-op no Web, executando lib/main.dart em paridade 1:1 no ambiente Docker Web), sincronização bidirecional Drift <-> Supabase para todas as 14 entidades (push em ordem de FK, pull incremental por cursor updated_at UTC, resolução determinística de conflitos e isolamento total do modo local anônimo), workspaces pessoais e Espaço Conjunto isolado (is_personal = false, limite de 2 usuários) com assistente de importação seletiva em opt-in estrito (checkboxes desmarcados por padrão, unificação por nome normalizado e revisão final obrigatória de privacidade), categorias, orçamentos mensais, parcelas exatas, recorrências com end_month e recurring_exceptions, financiamentos SAC/Price, planos com Histórico de Conquistas, convites 2FA e entitlements estritamente em centavos inteiros (int).
- Backend Supabase com 13 migrations PostgreSQL usando Row Level Security (ENABLE e FORCE ROW LEVEL SECURITY) anti-recursão via funções SECURITY DEFINER por workspace_id (10 aplicadas no ambiente remoto e migrations #11 a #13 versionadas cobrindo recorrências/exceções, RLS endurecido contra enumeração de convites com RPC accept_workspace_invite + validação 2FA TOTP AAL2 no servidor e limite de 2 usuários, e isolamento do Espaço Conjunto is_personal = false), Edge Functions TypeScript (delete-account LGPD e validate-trial) e zero integração bancária.
- Segurança, onboarding, LGPD, diagnóstico e monetização: Auth Gate obrigatório (E-mail/Senha, Google Sign-In ou conta local anônima limpa com persistência determinística ao reabrir), upgrade transacional e idempotente de conta local anônima para nuvem com proteção contra conta pré-existente e zero perda de dados, confirmação de e-mail e recuperação de senha com deep links Android, onboarding inicial guiado, MFA TOTP nativo (AAL2 exigido no servidor no compartilhamento remoto), biometria local opcional, exportação LGPD JSON/CSV RFC 4180 e restauração atômica validada de backup JSON (schema/tipos/FKs, centavos inteiros, confirmação dupla e rollback automático), canal Reportar um problema com coleta automática de diagnóstico técnico seguro LGPD sem PII (package_info_plus: 9.0.1, device_info_plus: 12.4.0, url_launcher: 6.3.3), preview Markdown, envio mailto: e cópia para área de transferência, trial de 72h e SDKs nativos Google Play Billing (in_app_purchase: 3.3.2) e AdMob (google_mobile_ads: 9.3.0) com IDs via --dart-define e fallback offline seguro.

**Validação e testes:**
- Consolidação na main (e1215cc) com merges sequenciais da v1, v2, PR #65, Onda 1 (PRs #78, #79 e #81), Onda 2 (PRs #82, #83 e #84), hotfix PR #85, entregas v2.1 / Espaço Conjunto (PRs #87 a #93), compatibilidade Flutter Web nativa (PR #94, 9e159e2), redesign responsivo da aba Mais (PR #97 / #95, e882ef2) e canal Reportar um problema (PR #98 / #96, e1215cc), com suíte ampliada para 263/263 testes automatizados aprovados.
- Cobertura unitária e de widgets para aritmética exata em centavos, migrações SQLite reais (v1 até v12), compatibilidade Flutter Web via imports condicionais (Drift/IndexedDB, exportação LGPD em memória, SharingRemoteGateway sem dart:io e AdMob no-op), redesign responsivo da aba Mais (ConstrainedBox maxWidth 640, cabeçalho contextual, SegmentedButton de tema e Bottom Sheets de backup/privacidade), canal Reportar um problema com diagnóstico técnico seguro LGPD sem PII (preview Markdown, mailto: e cópia para área de transferência), contraste WCAG AA no Modo Escuro, sincronização bidirecional Drift <-> Supabase das 14 entidades (com isolamento do modo anônimo), restauração atômica de backup JSON com rollback, Auth Gate + persistência determinística anônima + upgrade idempotente local -> nuvem, callbacks de confirmação de e-mail e recuperação de senha, regressão anti-loop entre MfaController e tokenRefreshed, bootstrap seguro do Supabase, identidade oficial Degraus e Broto, UX 4 abas + Modo Privacidade, CRUD/exclusão segura de categorias, recorrências com escopo e alívio na projeção, parcelas futuras SAC/Price, onboarding guiado, Planos Ativos/Conquistas, compartilhamento remoto 2FA/RPC com limite de 2 usuários, Espaço Conjunto com importação seletiva opt-in e SDKs Google Play Billing/AdMob com fallback offline.
- Build Web validado em ambiente Docker Web (flutter build web e Wasm dry run OK), checagem sintática das Edge Functions TypeScript (delete-account e validate-trial), 10 migrations PostgreSQL RLS e 2 Edge Functions ativas no ambiente Supabase (migrations #11 a #13 versionadas e prontas para aplicação) e geração prévia do pacote Android release (flutter build appbundle --release -> app-release.aab).

**Limitações conhecidas:**
- As migrations PostgreSQL #11 a #13 (recorrências/exceções, RLS endurecido com RPC de convites 2FA e isolamento do Espaço Conjunto) ainda aguardam aplicação no banco Supabase de produção.
- O disparo automático de sincronização com debounce após alterações em tempo real ainda será implementado.
- Configuração das chaves e IDs reais de Google Play Billing e AdMob via --dart-define, geração local da keystore de produção fora do Git e execução do Teste Fechado (12 testadores por 14 dias corridos) ainda precedem a publicação efetiva na Google Play Store.
- Publicação na Apple App Store (iOS) permanece fora do escopo.

**Stack:** `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `Supabase Auth + MFA TOTP` `Supabase Edge Functions` `Google Play Billing / AdMob` `GitHub Actions`

---

### Atualizações recentes

- **2026-12-20 — Prévio:** Compatibilidade Flutter Web nativa, redesign responsivo da aba Mais e canal Reportar um problema mesclados na main do Prévio (e1215cc): PR #94 (9e159e2) adiciona imports condicionais para Drift com IndexedDB persistente no navegador, exportação LGPD em memória, SharingRemoteGateway sem dart:io e AdMob no-op no Web, permitindo executar lib/main.dart em paridade 1:1 no ambiente Docker Web; PR #97 (#95, e882ef2) implementa redesign responsivo da aba Mais (ConstrainedBox com maxWidth 640, cabeçalho contextual, SegmentedButton de tema, agrupamento sem jargões técnicos, Bottom Sheets de backup/exportação e privacidade e rodapé discreto de exclusão); PR #98 (#96, e1215cc) adiciona o recurso Reportar um problema com coleta automática de diagnóstico técnico (package_info_plus: 9.0.1, device_info_plus: 12.4.0, url_launcher: 6.3.3) sob privacidade LGPD estrita (zero dados financeiros ou pessoais), preview transparente em Markdown, envio mailto: configurável e fallback de cópia para área de transferência.
  - _Como:_ Merges sequenciais na main (9e159e2, e882ef2 e e1215cc) validados com 263/263 testes automatizados aprovados e flutter build web + Wasm dry run OK em ambiente Docker Web.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite / IndexedDB)` `Flutter Web` `Supabase (PostgreSQL + RLS)` `GitHub Actions`
- **2026-12-20 — Prévio:** Consolidação na main (2c537b6) da v2.1 e Espaço Conjunto do Prévio (Issues #86 / PR #87, #68 / PR #88, #71 / PR #89, #70 / PR #90, #69 / PR #91, #77 / PR #92 e #76 / PR #93): contraste WCAG AA (>= 4,5:1) no Modo Escuro (Preto Botânico) separando tokens *Container (#2E664E / #C8372D / #3A6B7C idênticos nos dois modos) de tokens de texto/ícone de alto contraste e correção do botão + Entrada extra (#86); sincronização bidirecional Drift <-> Supabase para todas as 14 entidades com push em ordem de FK, pull incremental por cursor updated_at UTC, resolução determinística de conflitos e isolamento do modo local anônimo (#68); importação e restauração atômica validada de backup JSON (LGPD, validação prévia de schema/tipos/FKs e centavos inteiros int, confirmação dupla e rollback automático) (#71); integração nativa de Google Play Billing (in_app_purchase: 3.3.2) e AdMob (google_mobile_ads: 9.3.0) via --dart-define com trial de 72h e fallback offline seguro (#70); compartilhamento remoto via Supabase PostgREST/RPC (accept_workspace_invite) com validação obrigatória 2FA TOTP (AAL2) no servidor, RLS endurecido contra enumeração de convites e limite de 2 usuários na 12ª migration (#69); conta local anônima limpa com persistência determinística ao reabrir e upgrade transacional/idempotente para nuvem (E-mail/Senha e Google Sign-In) com proteção contra conta pré-existente e zero perda de dados (#77); e Espaço Conjunto isolado (is_personal = false, 13ª migration) com assistente de importação seletiva em opt-in estrito (checkboxes desmarcados por padrão, unificação por nome normalizado e revisão final obrigatória de privacidade) e sinalização visual clara (Espaço Conjunto · Visível para 2 e seletor Privado (só você) vs Conjunto (visível para 2)) (#76).
  - _Como:_ Merges sequenciais na main (2c537b6) mantendo schemaVersion = 12 no Drift, evolução para 13 migrations PostgreSQL com RLS estrito e suíte ampliada para 250 testes automatizados aprovados cobrindo contraste WCAG AA, sincronização bidirecional das 14 entidades, restauração JSON atômica, SDKs de billing/AdMob com fallback offline, compartilhamento remoto 2FA/RPC, upgrade local -> nuvem e isolamento/opt-in do Espaço Conjunto.
  - _Stack:_ `Flutter` `Dart` `Riverpod` `Material 3` `Drift (SQLite)` `Supabase (PostgreSQL + RLS)` `Supabase Auth + MFA TOTP` `Supabase Edge Functions` `Google Play Billing / AdMob` `GitHub Actions`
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
