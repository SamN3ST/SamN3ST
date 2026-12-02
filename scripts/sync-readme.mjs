import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');

const STATUS_LABELS = {
  production: 'Em produção',
  'active-development': 'Em desenvolvimento',
  mvp: 'MVP validado',
};

function readJson(relativePath) {
  const fullPath = resolve(rootDir, relativePath);
  const rawContent = readFileSync(fullPath, 'utf8');
  return JSON.parse(rawContent);
}

function formatShieldBadge(badge) {
  const encodedLabel = encodeURIComponent(badge.label).replace(/-/g, '--');
  const logoColor = badge.logoColor ?? 'white';
  const url = `https://img.shields.io/badge/${encodedLabel}-${badge.color}?style=for-the-badge&logo=${badge.logo}&logoColor=${logoColor}`;
  return `![${badge.label}](${url})`;
}

function renderBadgeRow(badges) {
  return badges.map(formatShieldBadge).join(' ');
}

function formatCodeList(items) {
  return items.map((item) => `"${item}"`).join(', ');
}

function buildCodeProfileBlock(profile) {
  const data = profile.codeProfile;
  return [
    '```ts',
    'const samuel = {',
    `  role: "${data.role}",`,
    `  languages: [${formatCodeList(data.languages)}],`,
    `  stack: [${formatCodeList(data.stack)}],`,
    `  databases: [${formatCodeList(data.databases)}],`,
    `  testing: [${formatCodeList(data.testing)}],`,
    `  cicdAndInfra: [${formatCodeList(data.cicdAndInfra)}],`,
    `  versioning: [${formatCodeList(data.versioning)}],`,
    `  focus: "${data.focus}",`,
    '};',
    '```',
  ].join('\n');
}

function renderProjectRow(project) {
  const status = STATUS_LABELS[project.status] ?? project.status;
  const topStack = project.stack.slice(0, 5).join(', ');
  const links = [];

  if (project.liveUrl) {
    links.push(`[Site](${project.liveUrl})`);
  }

  if (project.repositoryUrl) {
    links.push(`[Código](${project.repositoryUrl})`);
  }

  const linkColumn = links.length > 0 ? links.join(' · ') : 'Repositório privado';
  return `| **${project.name}** | ${project.tagline} | \`${topStack}\` | ${status} | ${linkColumn} |`;
}

function renderDevlogItem(entry) {
  const stackLine = entry.stack.slice(0, 6).map((item) => `\`${item}\``).join(' ');
  return `- **${entry.date} — ${entry.projectName}:** ${entry.title}<br/>${entry.summary}<br/>${stackLine}`;
}

function buildCoreSections(profile, projects, devlog) {
  const recentEntries = devlog.slice(0, 5);
  const { links, readmeBadges } = profile;

  return [
    '<!-- ARQUIVO GERADO AUTOMATICAMENTE POR scripts/sync-readme.mjs -->',
    '<!-- Edite src/data/profile.json, src/data/projects.json ou src/data/devlog.json e rode npm run sync:readme -->',
    '',
    `<h2>Olá, eu sou o ${profile.name}! 👋</h2>`,
    '',
    `<p><strong>${profile.role}</strong> — ${profile.bio}</p>`,
    '',
    '<p>',
    `  <a href="${links.portfolioUrl}" target="_blank">`,
    '    <img src="https://img.shields.io/badge/Ver_Portf%C3%B3lio_Online-0284C7?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Ver Portfólio Online" />',
    '  </a>',
    `  <a href="${links.linkedinUrl}" target="_blank">`,
    `    <img src="https://img.shields.io/badge/LinkedIn-${links.linkedinHandle}-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />`,
    '  </a>',
    `  <a href="mailto:${links.email}">`,
    '    <img src="https://img.shields.io/badge/E--mail-Contato-10B981?style=for-the-badge&logo=gmail&logoColor=white" alt="Enviar E-mail" />',
    '  </a>',
    `  <a href="${links.githubUrl}" target="_blank">`,
    `    <img src="https://img.shields.io/badge/GitHub-${links.githubHandle}-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />`,
    '  </a>',
    '</p>',
    '',
    `> **Recrutadores e RH:** acesse a versão interativa pronta em **[${links.portfolioUrl}](${links.portfolioUrl})** ou veja o resumo completo logo abaixo — sem precisar baixar nem rodar nada.`,
    '',
    '---',
    '',
    '### Um pouco sobre mim',
    '',
    buildCodeProfileBlock(profile),
    '',
    '---',
    '',
    '### Stack, Testes, CI/CD e Versionamento',
    '',
    '**Linguagens**',
    '',
    renderBadgeRow(readmeBadges.languages),
    '',
    '**Frameworks & Mobile**',
    '',
    renderBadgeRow(readmeBadges.frameworks),
    '',
    '**Bancos de Dados & Backend**',
    '',
    renderBadgeRow(readmeBadges.databases),
    '',
    '**Testes & Qualidade**',
    '',
    renderBadgeRow(readmeBadges.testing),
    '',
    '**CI/CD, Infraestrutura & Versionamento**',
    '',
    renderBadgeRow(readmeBadges.cicdAndVersioning),
    '',
    '---',
    '',
    '### Projetos em Destaque',
    '',
    '| Projeto | O que resolve | Principais tecnologias | Status | Acesso |',
    '| :--- | :--- | :--- | :--- | :--- |',
    ...projects.map(renderProjectRow),
    '',
    '---',
    '',
    '### Últimas Entregas (Devlog Atualizado Automaticamente)',
    '',
    ...recentEntries.map(renderDevlogItem),
    '',
    `Veja o histórico completo e interativo com filtros em **[${links.portfolioUrl}](${links.portfolioUrl})**.`,
    '',
    '---',
    '',
    `💬 *Gosto de trocar ideias sobre tecnologia, arquitetura e oportunidades — fique à vontade para chamar no [LinkedIn](${links.linkedinUrl}) ou por [e-mail](mailto:${links.email})!*`,
  ];
}

function buildRepoReadme(profile, projects, devlog) {
  const sections = [
    ...buildCoreSections(profile, projects, devlog),
    '',
    '<details>',
    '<summary>Para desenvolvedores: como rodar este portfólio localmente</summary>',
    '',
    '```bash',
    'npm install',
    'npm run dev',
    '```',
    '',
    'Para sincronizar `README.md` e `PROFILE_README.md` após alterar `src/data/*.json`:',
    '',
    '```bash',
    'npm run sync:readme',
    'npm run typecheck',
    'npm run build',
    '```',
    '',
    '</details>',
    '',
  ];

  return sections.join('\n');
}

function buildProfileReadme(profile, projects, devlog) {
  const sections = [...buildCoreSections(profile, projects, devlog), ''];
  return sections.join('\n');
}

function main() {
  const profile = readJson('src/data/profile.json');
  const projects = readJson('src/data/projects.json');
  const devlog = readJson('src/data/devlog.json');

  writeFileSync(resolve(rootDir, 'README.md'), buildRepoReadme(profile, projects, devlog), 'utf8');
  writeFileSync(
    resolve(rootDir, 'PROFILE_README.md'),
    buildProfileReadme(profile, projects, devlog),
    'utf8'
  );
  console.log('README.md e PROFILE_README.md sincronizados com sucesso a partir de src/data/*.json');
}

main();
