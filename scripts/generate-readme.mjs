import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const readmePath = resolve(rootDir, 'README.md');

function readJson(relativePath) {
  const fullPath = resolve(rootDir, relativePath);
  const content = readFileSync(fullPath, 'utf8');
  return JSON.parse(content);
}

function formatBadge(badge) {
  const encodedLabel = encodeURIComponent(badge.label).replace(/-/g, '--');
  const logoColor = badge.logoColor ?? 'white';
  const url = `https://img.shields.io/badge/${encodedLabel}-${badge.color}?style=for-the-badge&logo=${badge.logo}&logoColor=${logoColor}`;
  return `![${badge.label}](${url})`;
}

function renderBadgeRow(badges) {
  return badges.map(formatBadge).join(' ');
}

function formatCodeList(items) {
  return items.map((item) => `"${item}"`).join(', ');
}

function renderBulletList(items) {
  return items.map((item) => `- ${item}`);
}

function renderInlineCodeList(items) {
  return items.map((item) => `\`${item}\``).join(' ');
}

function buildStackCodeBlock(profile) {
  const { experience, currentProjects } = profile.stack;
  return [
    '```ts',
    'const stack = {',
    '  experience: {',
    `    backend: [${formatCodeList(experience.backend)}],`,
    `    database: [${formatCodeList(experience.database)}],`,
    `    frontend: [${formatCodeList(experience.frontend)}],`,
    `    versioningAndInfra: [${formatCodeList(experience.versioningAndInfra)}],`,
    '  },',
    `  currentProjects: [${formatCodeList(currentProjects)}],`,
    '};',
    '```',
  ].join('\n');
}

function buildProjectSection(project) {
  return [
    `#### ${project.name}`,
    `_${project.visibility} · ${project.status}_`,
    '',
    `**Problema:** ${project.problem}`,
    '',
    '**Como está sendo construído:**',
    ...renderBulletList(project.approach),
    '',
    '**Validação e testes:**',
    ...renderBulletList(project.validation),
    '',
    '**Limitações conhecidas:**',
    ...renderBulletList(project.knownLimitations),
    '',
    `**Stack:** ${renderInlineCodeList(project.stack)}`,
  ].join('\n');
}

function buildUpdateItem(update) {
  return [
    `- **${update.date} — ${update.project}:** ${update.what}`,
    `  - _Como:_ ${update.how}`,
    `  - _Stack:_ ${renderInlineCodeList(update.stack)}`,
  ].join('\n');
}

function buildReadme(profile, projects, updates) {
  const { links, badges } = profile;
  const recentUpdates = updates.slice(0, 8);

  return [
    '<!-- ARQUIVO GERADO AUTOMATICAMENTE POR scripts/generate-readme.mjs -->',
    '<!-- Edite data/profile.json, data/projects.json ou data/updates.json e rode: node scripts/generate-readme.mjs -->',
    '',
    `## ${profile.name}`,
    '',
    `**${profile.role}** — ${profile.bio}`,
    '',
    '<p>',
    `  <a href="${links.linkedinUrl}" target="_blank">`,
    `    <img src="https://img.shields.io/badge/LinkedIn-${links.linkedinHandle}-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />`,
    '  </a>',
    `  <a href="mailto:${links.email}">`,
    '    <img src="https://img.shields.io/badge/E--mail-Contato-10B981?style=for-the-badge&logo=gmail&logoColor=white" alt="E-mail" />',
    '  </a>',
    `  <a href="${links.githubUrl}" target="_blank">`,
    `    <img src="https://img.shields.io/badge/GitHub-${links.githubHandle}-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />`,
    '  </a>',
    '</p>',
    '',
    '---',
    '',
    '### Stack & Versionamento',
    '',
    buildStackCodeBlock(profile),
    '',
    '**Base prática**',
    '',
    renderBadgeRow(badges.experience),
    '',
    '**Versionamento & ambiente**',
    '',
    renderBadgeRow(badges.versioningAndInfra),
    '',
    '**Em uso nos projetos atuais**',
    '',
    renderBadgeRow(badges.currentProjects),
    '',
    '---',
    '',
    '### O que estou construindo (projetos privados)',
    '',
    'Os repositórios abaixo são privados, mas registro aqui o problema que cada um resolve, como está sendo construído, como é testado e quais limitações ainda existem.',
    '',
    projects.map(buildProjectSection).join('\n\n---\n\n'),
    '',
    '---',
    '',
    '### Atualizações recentes',
    '',
    ...recentUpdates.map(buildUpdateItem),
    '',
    '<details>',
    '<summary>Como atualizar este README</summary>',
    '',
    'Edite os arquivos em `data/` e execute:',
    '',
    '```bash',
    'node scripts/generate-readme.mjs',
    'node scripts/generate-readme.mjs --check',
    '```',
    '',
    '</details>',
    '',
  ].join('\n');
}

function main() {
  const profile = readJson('data/profile.json');
  const projects = readJson('data/projects.json');
  const updates = readJson('data/updates.json');
  const generatedContent = buildReadme(profile, projects, updates);
  const isCheckMode = process.argv.includes('--check');

  if (isCheckMode) {
    const currentContent = readFileSync(readmePath, 'utf8');
    if (currentContent !== generatedContent) {
      console.error('README.md está desatualizado. Rode: node scripts/generate-readme.mjs');
      process.exit(1);
    }
    console.log('README.md está sincronizado com data/*.json.');
    return;
  }

  writeFileSync(readmePath, generatedContent, 'utf8');
  console.log('README.md atualizado com sucesso a partir de data/*.json.');
}

main();
