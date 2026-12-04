#!/usr/bin/env node
// Verificação sem dependências externas da POC e do catálogo estruturado.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('prototypes/portal/index.html', 'utf8');
const catalog = JSON.parse(readFileSync('data/portal/catalogo.json', 'utf8'));
const match = html.match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/);
assert.ok(match, 'O HTML precisa conter script#seed com JSON');
const seed = JSON.parse(match[1]);

for (const key of ['themes', 'items', 'requirements', 'fields']) {
  assert.deepEqual(seed[key], catalog[key], 'Dados divergentes no campo ' + key + ': atualizar HTML e JSON');
}

assert.equal(seed.themes.length, 6, 'A arquitetura deve conter os seis menus definidos');
assert.equal(seed.items.length, 51, 'Revisar a contagem de itens e atualizar a verificação quando o catálogo mudar');
assert.equal(seed.requirements.length, 32, 'Revisar o checklist de requisitos e atualizar a verificação');
const ids = new Set();
const themeMap = new Map(seed.themes.map(t => [t.code, t]));
for (const item of seed.items) {
  assert.ok(item.id && !ids.has(item.id), 'ID ausente ou duplicado: ' + item.id);
  ids.add(item.id);
  const theme = themeMap.get(item.group);
  assert.ok(theme, 'Menu desconhecido: ' + item.id);
  assert.equal(item.groupTitle, theme.title, 'Nome de menu divergente: ' + item.id);
  assert.ok(theme.subs.includes(item.sub), 'Subárea não declarada: ' + item.id + '/' + item.sub);
}
const reqIds = seed.requirements.map(r => r.id);
assert.equal(new Set(reqIds).size, reqIds.length, 'IDs de requisitos duplicados');
assert.ok(!html.includes('docs.google.com/forms/d/e/'), 'Formulário interno não deve integrar a POC');
assert.ok(html.includes('RASCUNHO EM ELABORA%C3%87%C3%83O'), 'A POC deve sinalizar RASCUNHO EM ELABORAÇÃO em todas as telas');
assert.ok(!html.includes('id="requisitos"'), 'A seção interna de requisitos não deve aparecer no portal público');
console.log('POC consistente: ' + seed.themes.length + ' menus, ' + seed.items.length + ' itens, ' + seed.requirements.length + ' requisitos.');
