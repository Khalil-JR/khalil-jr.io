import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { construire, lireFiche } from './build.mjs';

const ici = import.meta.dirname;
const essai = (faire) => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
  for (const x of ['articles', 'pages', 'design', 'reglages.json']) fs.cpSync(path.join(ici, x), path.join(d, x), { recursive: true });
  fs.writeFileSync(path.join(d, 'reglages.json'), JSON.stringify({ nom: 'Essai', linkedin: '', github: '', formulaire: '', rendezvous: '', cv: '' }));
  for (const L of ['fr', 'en']) for (const n of fs.readdirSync(path.join(d, 'articles', L))) fs.rmSync(path.join(d, 'articles', L, n));
  try { return faire(d, (n, t) => fs.writeFileSync(path.join(d, n), t), () => construire(d, path.join(d, '_site')), (n) => fs.readFileSync(path.join(d, '_site', n), 'utf8')); } finally { fs.rmSync(d, { recursive: true, force: true }); }
};
const tete = (x = '') => `---\ntitre: Essai : un <test>\nsujet: Méthodes\ndate: 2027-01-10\n${x}---\n`;

test('un article complet est mis en forme', () => essai((d, ecrire, faire, voir) => {
  ecrire('articles/images/f.png', 'x');
  ecrire('articles/fr/a.md', tete('image: f.png\n') + '> Citation\n\n![Alt](images/f.png "Légende")\n\n::: barres\nA | 4 | quatre\nB | 2 | deux\n:::\n\n::: retenir\nUne **idée**.\n:::\n\n| a | b |\n|---|---|\n| **1** | 2 |\n');
  assert.equal(faire().fr, 1);
  assert.ok(voir('fr/a.html').includes('Essai\u00a0: un'));
  const h = voir('fr/a.html').replaceAll('\u00a0', ' ');
  for (const x of ['<blockquote>', '<figure><img src="../images/f.png"', '<figcaption>Légende', 'width:50.0%', 'class="take"', '<strong>idée</strong>', '<td><strong>1</strong></td>', 'Essai : un &lt;test&gt;', '10 janvier 2027', 'href="../en/insights.html"']) assert.ok(h.includes(x), x);
  assert.ok(voir('fr/index.html').includes('href="a.html"'));
  assert.ok(!voir('en/insights.html').includes('a.html'));
}));
test('un brouillon et un modèle restent invisibles', () => essai((d, ecrire, faire) => { ecrire('articles/fr/a.md', tete('brouillon: oui\n')); ecrire('articles/fr/_m.md', 'x'); assert.equal(faire().fr, 0); }));
test('les fins de ligne Windows sont acceptées', () => assert.equal(lireFiche(tete().replace(/\n/g, '\r\n'), 'x').date, '2027-01-10'));
test('les erreurs sont claires et ne touchent pas le site existant', () => essai((d, ecrire, faire, voir) => {
  ecrire('articles/fr/a.md', tete()); faire();
  for (const [t, m] of [['bonjour', /en-tête manque/], ['---\ntitre: x\n---\n', /il manque « sujet »/], [tete().replace('01-10', '02-30'), /doit s'écrire année-mois-jour/], [tete() + '![a](images/non.png)', /introuvable/], [tete() + '::: truc\nx\n:::', /n'existe pas/], [tete() + '::: barres\nx\n:::', /libellé/]]) { ecrire('articles/fr/a.md', t); assert.throws(faire, m); assert.ok(voir('fr/a.html')); }
  ecrire('articles/fr/a.md', tete()); ecrire('articles/fr/work.md', tete()); assert.throws(faire, /déjà pris/);
}));
test('la page contact suit les réglages', () => essai((d, ecrire, faire, voir) => {
  faire(); assert.ok(!voir('fr/contact.html').includes('<form'));
  const r = JSON.parse(fs.readFileSync(path.join(d, 'reglages.json'))); ecrire('reglages.json', JSON.stringify({ ...r, formulaire: 'https://formspree.io/f/x', linkedin: 'https://www.linkedin.com/in/x' })); faire();
  assert.ok(voir('fr/contact.html').includes('action="https://formspree.io/f/x"')); assert.ok(voir('en/contact.html').includes('linkedin.com/in/x')); assert.ok(!/\{\{/.test(voir('fr/contact.html')));
}));
