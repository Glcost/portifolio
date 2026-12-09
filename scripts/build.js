import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects, featuredProject } from '../src/data/projects.js';
import { escapeHtml, renderProjectCard } from '../src/components/project-card.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFile(`${root}${path}`, 'utf8');
const fill = (template, values) => template.replace(/{{(\w+)}}/g, (_, key) => {
  if (!(key in values)) throw new Error(`Variável ausente no template: ${key}`);
  return values[key];
});

const featured = fill(await read('src/components/featured-project.html'),
  Object.fromEntries(Object.entries(featuredProject).map(([key, value]) => [key, escapeHtml(value)])));
const sections = {};
for (const name of ['header', 'hero', 'about', 'projects', 'contact', 'footer']) {
  sections[name] = fill(await read(`src/sections/${name}.html`), {
    featuredProject: featured,
    projectCards: projects.map(renderProjectCard).join('\n'),
    projectCount: String(projects.length + 1).padStart(2, '0'),
  });
}
await mkdir(`${root}dist`, { recursive: true });
await writeFile(`${root}dist/index.html`, fill(await read('src/template.html'), sections));
await cp(`${root}src/styles`, `${root}dist/styles`, { recursive: true });
await cp(`${root}src/assets`, `${root}dist/assets`, { recursive: true });
console.log(`Portfólio gerado em dist/ com ${projects.length + 1} projetos.`);
