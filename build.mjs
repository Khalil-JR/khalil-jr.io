// Construit le site dans _site/ à partir de pages/, articles/ et reglages.json. Usage : npm run build
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';

const LANGS = ['fr', 'en'];
const NAV = ['index', 'work', 'insights', 'contact'];
const RESERVED = [...NAV, 'legal'];
const T = {
  fr: { nav: ['Accueil', 'Travaux', 'Analyses', 'Contact'], read: "Lire l'article", see: "Voir l'étude", min: 'min de lecture', all: 'Toutes les analyses', every: 'Tout', views: "Ces propos n'engagent que moi.", swap: 'Switch to English', take: 'Pour les décideurs', soon: 'à venir', legal: 'Mentions légales et confidentialité', sansContact: 'Mes liens de contact arrivent bientôt sur cette page.', main: 'Navigation principale', filter: 'Filtrer par sujet' },
  en: { nav: ['Home', 'Work', 'Insights', 'Contact'], read: 'Read the article', see: 'See the study', min: 'min read', all: 'All insights', every: 'All', views: 'Views are my own.', swap: 'Passer en français', take: 'For decision-makers', soon: 'planned', legal: 'Legal notice and privacy', sansContact: 'My contact links are coming soon to this page.', main: 'Main', filter: 'Filter by topic' },
};
const MOTIFS = {
  barres: '<rect width="400" height="190" fill="var(--dark)"/><rect y="42" width="150" height="38" fill="var(--acc)"/><rect x="150" y="42" width="210" height="38" fill="var(--mid2)"/><rect y="104" width="92" height="38" fill="#fff"/>',
  courbes: '<rect width="400" height="190" fill="var(--acc)"/><path d="M0 30H60V62H130V92H220V120H320V140H400V190H0Z" fill="var(--dark)"/><path d="M0 84H50V120H120V146H230V164H400V190H0Z" fill="#fff"/>',
  cercles: '<rect width="400" height="190" fill="#e6e6e2"/><circle cx="150" cy="95" r="66" fill="var(--dark)"/><circle cx="244" cy="95" r="66" fill="var(--acc)"/><path d="M197 48.6A66 66 0 0 1 197 141.4A66 66 0 0 1 197 48.6Z" fill="#fff"/>',
  grille: '<rect width="400" height="190" fill="var(--mid)"/>' + Array.from({ length: 24 }, (_, k) => { const i = k % 8, j = Math.floor(k / 8); return `<rect x="${28 + i * 44}" y="${36 + j * 44}" width="32" height="32" fill="${(i * 3 + j * 5) % 7 === 0 ? 'var(--acc)' : (i + j) % 3 ? 'var(--mid2)' : '#fff'}"/>`; }).join(''),
  bouclier: '<rect width="400" height="190" fill="#f3f3f1"/><path d="M200 20 296 54V104C296 144 244 166 200 178 156 166 104 144 104 104V54Z" fill="var(--dark)"/><path d="M160 98 190 128 246 68" fill="none" stroke="var(--acc)" stroke-width="14"/>',
};
export const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
class Probleme extends Error {}

export function lireFiche(texte, nom) {
  const m = texte.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Probleme(`${nom} : l'en-tête manque. Le fichier doit commencer par une ligne ---, puis titre, sujet, date, puis une ligne ---.`);
  const f = {};
  for (const l of m[1].split('\n')) {
    if (!l.trim()) continue;
    const i = l.indexOf(':');
    if (i < 1) throw new Probleme(`${nom} : la ligne « ${l} » de l'en-tête doit s'écrire « mot : valeur ».`);
    f[l.slice(0, i).trim().toLowerCase()] = l.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  for (const k of ['titre', 'sujet', 'date']) if (!f[k]) throw new Probleme(`${nom} : il manque « ${k} » dans l'en-tête.`);
  const d = new Date(f.date + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date) || Number.isNaN(+d) || d.toISOString().slice(0, 10) !== f.date) throw new Probleme(`${nom} : la date « ${f.date} » doit s'écrire année-mois-jour, par exemple 2027-01-10.`);
  return { ...f, corps: m[2] };
}

export function construire(racine, sortie) {
  const lire = (...p) => fs.readFileSync(path.join(racine, ...p), 'utf8');
  const cfg = JSON.parse(lire('reglages.json'));
  for (const k of ['linkedin', 'github', 'formulaire', 'rendezvous']) if (cfg[k] && !/^https:\/\//.test(cfg[k])) throw new Probleme(`reglages.json : « ${k} » doit commencer par https://`);
  const imageOk = (n, nom) => { if (!fs.existsSync(path.join(racine, 'articles/images', n))) throw new Probleme(`${nom} : le fichier « ${n} » est introuvable dans articles/images. Vérifiez le nom, majuscules comprises.`); };

  if (cfg.cv && !/^https:\/\//.test(cfg.cv)) { imageOk(cfg.cv, 'reglages.json'); cfg.cv = '../images/' + encodeURI(cfg.cv); }

  const rendre = (corps, L, nom) => {
    const md = new Marked({ gfm: true });
    md.use({ renderer: {
      image({ href, title, text }) {
        if (!/^https?:/.test(href)) { const n = decodeURI(href).replace(/^(\.\.\/)?images\//, ''); imageOk(n, nom); href = '../images/' + encodeURI(n); }
        return `<figure><img src="${esc(href)}" alt="${esc(text)}" loading="lazy">${title ? `<figcaption>${esc(title)}</figcaption>` : ''}</figure>`;
      },
      table(t) { return `<div class="scroll">${tableau(this, t)}</div>`; },
    } });
    const blocs = [];
    const garder = (h) => `\n\n<!--bloc${blocs.push(h) - 1}-->\n\n`;
    const src = corps.replace(/^:::[ \t]*(\S+)[ \t]*\n([\s\S]*?)\n:::[ \t]*$/gm, (_, type, txt) => {
      if (type === 'retenir') return garder(`<div class="take"><h3>${T[L].take}</h3>${md.parse(txt)}</div>`);
      if (type === 'barres') {
        const l = txt.split('\n').filter((x) => x.trim()).map((x) => { const [a, v, e] = x.split('|').map((y) => y.trim()); const n = Number((v || '').replace(',', '.')); if (!a || !v || !(n >= 0)) throw new Probleme(`${nom} : dans un bloc barres, écrivez « libellé | nombre | texte affiché ». Ligne en cause : « ${x} ».`); return [a, n, e || v]; });
        const max = Math.max(...l.map((x) => x[1])) || 1;
        return garder(`<div class="bars">${l.map(([a, n, e]) => `<p><b>${esc(a)}</b></p><div style="width:${Math.max(14, (n / max) * 100).toFixed(1)}%">${esc(e)}</div>`).join('')}</div>`);
      }
      throw new Probleme(`${nom} : le bloc « ::: ${type} » n'existe pas. Blocs possibles : retenir, barres.`);
    });
    return md.parse(src).replace(/<p>\s*(<figure>[\s\S]*?<\/figure>)\s*<\/p>/g, '$1').replace(/<!--bloc(\d+)-->/g, (_, i) => blocs[+i]);
  };

  const articles = {};
  for (const L of LANGS) {
    articles[L] = fs.readdirSync(path.join(racine, 'articles', L)).filter((n) => n.endsWith('.md') && !n.startsWith('_')).map((n) => {
      const nom = `articles/${L}/${n}`, slug = n.slice(0, -3);
      if (!/^[a-z0-9-]+$/.test(slug)) throw new Probleme(`${nom} : le nom du fichier ne doit contenir que des minuscules sans accent, des chiffres et des tirets.`);
      if (RESERVED.includes(slug)) throw new Probleme(`${nom} : ce nom est déjà pris par une page du site. Choisissez-en un autre.`);
      const f = lireFiche(fs.readFileSync(path.join(racine, 'articles', L, n), 'utf8'), nom);
      f.image ||= 'courbes';
      if (!MOTIFS[f.image]) imageOk(f.image, nom);
      return { ...f, slug, nom };
    }).filter((f) => !/^(oui|yes|true)$/i.test(f.brouillon || '')).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  }

  const visuel = (i) => MOTIFS[i] ? `<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MOTIFS[i]}</svg>` : `<img src="../images/${encodeURI(i)}" alt="">`;
  const carte = (a, L) => `<a class="card" data-sujet="${esc(a.sujet)}" href="${esc(a.lien || a.slug + '.html')}">${visuel(a.image)}<div><small>${esc(a.sujet)}${/^(oui|yes|true)$/i.test(a['a venir'] || '') ? `, ${T[L].soon}` : ''}</small><h3>${esc(a.titre)}</h3><p>${esc(a.resume || '')}</p><span>${a.lien ? T[L].see : T[L].read}</span></div></a>`;
  const page = (L, slug, actif, titre, desc, main, autre, script = '') => {
    const o = L === 'fr' ? 'en' : 'fr', t = T[L];
    const nav = NAV.map((f, i) => `<a href="${f}.html"${f === actif ? ' aria-current="page"' : ''}>${t.nav[i]}</a>`).join('');
    const liens = [['LinkedIn', cfg.linkedin], ['GitHub', cfg.github]].filter((x) => x[1]).map((x) => `<a href="${esc(x[1])}">${x[0]}</a>`).join('');
    const alt = autre === slug ? LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="../${x}/${slug}.html">`).join('') : '';
    return `<!DOCTYPE html>
<html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titre ? `${titre} | ${cfg.nom}` : cfg.nom)}</title><meta name="description" content="${esc(desc)}">
<link rel="icon" href="../icon.svg" type="image/svg+xml">${alt}
<link rel="stylesheet" href="../style.css"></head>
<body><header><b>${lire('design/icon.svg').replace('<svg ', '<svg aria-hidden="true" ')}<span>${esc(cfg.nom)}</span></b><nav aria-label="${t.main}">${nav}</nav><a class="lang" lang="${o}" hreflang="${o}" href="../${o}/${autre}.html" aria-label="${t.swap}">${o.toUpperCase()}</a></header>
<main>${main}</main>
<footer class="band dark"><span>${t.views}</span><span>${liens}<a href="legal.html">${t.legal}</a></span></footer>${script}</body></html>
`;
  };

  // Tout est préparé en mémoire : une erreur n'écrase jamais le site existant.
  const pages = {};
  for (const L of LANGS) {
    for (const s of RESERVED) {
      let h = lire('pages', L, s + '.html');
      const contact = cfg.formulaire || cfg.rendezvous || cfg.linkedin;
      h = h.replace('{{SANS CONTACT}}', contact ? '' : `<p class="lead">${T[L].sansContact}</p>`);
      h = h.replace(/\{\{SI (\w+)\}\}([\s\S]*?)\{\{FIN \1\}\}/g, (_, k, x) => (cfg[k] ? x : ''));
      h = h.replace(/\{\{ARTICLES ?(\d*)\}\}/g, (_, n) => articles[L].slice(0, n ? +n : undefined).map((a) => carte(a, L)).join(''));
      const sujets = [...new Set(articles[L].map((a) => a.sujet))];
      h = h.replace('{{SUJETS}}', sujets.length > 2 ? [T[L].every, ...sujets].map((x, i) => `<button type="button" data-s="${i ? esc(x) : ''}" aria-pressed="${!i}">${esc(x)}</button>`).join('') : '');
      h = h.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in cfg)) throw new Probleme(`pages/${L}/${s}.html : repère {{${k}}} inconnu.`); return esc(cfg[k]); });
      const txt = (r) => (h.match(r)?.[1] || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
      const script = s === 'index' ? '<script src="../adn.js"></script>' : s === 'contact' ? '<script src="../contact.js"></script>' : s === 'insights' && sujets.length > 2 ? '<script src="../filtre.js"></script>' : '';
      pages[`${L}/${s}.html`] = page(L, s, s, s === 'index' ? '' : txt(/<h1[^>]*>([\s\S]*?)<\/h1>/), txt(/class="lead"[^>]*>([\s\S]*?)<\/p>/) || `${txt(/<h1[^>]*>([\s\S]*?)<\/h1>/)}, ${cfg.nom}`, h, s, script);
    }
    for (const a of articles[L]) {
      if (a.lien) continue;
      const jumeau = articles[L === 'fr' ? 'en' : 'fr'].some((x) => x.slug === a.slug && !x.lien);
      const min = Math.max(1, Math.round(a.corps.split(/\s+/).length / 200));
      const quand = new Intl.DateTimeFormat(L === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(a.date + 'T00:00:00Z'));
      const main = `<div class="band dark"><article><p style="margin:0">${esc(a.sujet)}, ${quand}, ${min} ${T[L].min}</p><h1 style="margin-top:14px">${esc(a.titre)}</h1>${a.resume ? `<p class="lead">${esc(a.resume)}</p>` : ''}</article></div><div class="band"><article>${rendre(a.corps, L, a.nom)}<div class="row"><a class="btn" href="insights.html">${T[L].all}</a></div></article></div>`;
      pages[`${L}/${a.slug}.html`] = page(L, a.slug, 'insights', a.titre, a.resume || '', main, jumeau ? a.slug : 'insights');
    }
  }
  pages['index.html'] = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(cfg.nom)}</title><link rel="icon" href="icon.svg"><script>location.replace((navigator.language||'').startsWith('fr')?'fr/index.html':'en/index.html')</script></head><body><a href="en/index.html">English</a> <a href="fr/index.html">Français</a></body></html>\n`;
  pages['filtre.js'] = `{const c=document.getElementById('chips');c.onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of c.children)x.setAttribute('aria-pressed',x===b);for(const a of document.querySelectorAll('.card'))a.hidden=!!b.dataset.s&&a.dataset.sujet!==b.dataset.s}}\n`;

  // En français, une espace insécable évite qu'un « ? » se retrouve seul en début de ligne.
  for (const n of Object.keys(pages)) if (n.startsWith('fr/')) pages[n] = pages[n].replace(/ (?=[?!;:»%€](?:[\s<]|$))/g, '\u00a0').replace(/« /g, '«\u00a0');

  fs.rmSync(sortie, { recursive: true, force: true });
  for (const [n, h] of Object.entries(pages)) { const p = path.join(sortie, n); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, h); }
  fs.cpSync(path.join(racine, 'articles/images'), path.join(sortie, 'images'), { recursive: true });
  fs.cpSync(path.join(racine, 'design/fonts'), path.join(sortie, 'fonts'), { recursive: true });
  for (const f of ['style.css', 'adn.js', 'contact.js', 'icon.svg']) fs.copyFileSync(path.join(racine, 'design', f), path.join(sortie, f));
  return { fr: articles.fr.length, en: articles.en.length, seuls: LANGS.flatMap((L) => articles[L].filter((a) => !articles[L === 'fr' ? 'en' : 'fr'].some((x) => x.slug === a.slug)).map((a) => a.nom)) };
}

function tableau(r, t) {
  const c = (x, g) => `<${g}>${r.parser.parseInline(x.tokens)}</${g}>`;
  return `<table><thead><tr>${t.header.map((x) => c(x, 'th')).join('')}</tr></thead><tbody>${t.rows.map((l) => `<tr>${l.map((x) => c(x, 'td')).join('')}</tr>`).join('')}</tbody></table>`;
}

if (process.argv[1] && import.meta.filename === fs.realpathSync(process.argv[1])) {
  try {
    const r = construire(import.meta.dirname, path.join(import.meta.dirname, '_site'));
    console.log(`Site construit : ${r.fr} fiches en français, ${r.en} en anglais.`);
    for (const n of r.seuls) console.log(`::warning::${n} n'a pas encore de traduction.`);
  } catch (e) {
    if (!(e instanceof Probleme)) throw e;
    console.error(`::error::${e.message}`);
    process.exit(1);
  }
}
