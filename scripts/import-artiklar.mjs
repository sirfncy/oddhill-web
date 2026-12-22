// Engångsimport: hämtar artiklarna från den publika Webflow-sajten och skriver dem som
// Markdown i src/content/artiklar/<slug>/index.md med bilderna bredvid.
//
//   node scripts/import-artiklar.mjs            importerar det som saknas
//   node scripts/import-artiklar.mjs --force    skriver över befintliga artiklar
import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'node-html-parser';
import TurndownService from 'turndown';

const SITE = 'https://oddhill.se';
const OUT = path.resolve(import.meta.dirname, '../src/content/artiklar');
const FORCE = process.argv.includes('--force');

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
// HTML-exempel i löptext ska visas som text, inte bli riktiga taggar.
const escapeMarkdown = td.escape.bind(td);
td.escape = (value) => escapeMarkdown(value).replace(/</g, '\\<');

const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
};
const exists = (file) => access(file).then(() => true, () => false);
const text = (el) => el?.textContent.replace(/[\s\u200d\u200b]+/g, ' ').trim() ?? '';
const hidden = (el) => /w-condition-invisible|w-dyn-bind-empty/.test(el.getAttribute('class') ?? '');
const has = (el, name) => (el.getAttribute('class') ?? '').split(/\s+/).includes(name);

/** Webflow-namn är "<24 hex>_<originalnamn>", ofta dubbelkodade. */
function fileName(url) {
  let name = path.basename(new URL(url).pathname);
  for (let i = 0; i < 2; i++) {
    try { name = decodeURIComponent(name); } catch { break; }
  }
  const ext = path.extname(name).toLowerCase();
  const id = name.slice(0, 24);
  const base = path.basename(name, path.extname(name)).replace(/^[0-9a-f]{24}_/, '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
  return `${base || 'bild'}-${id.slice(-6)}${ext}`;
}

// Interna länkar som redan var döda på Webflow-sajten.
const deadLinks = [
  [/href="\/(sv\/)?(kontakta-oss|kontakt)\/?"/g, 'href="/kontakta-oss"'],
  [/href="\/(artiklar\/)?ux-granskning\/?"/g, 'href="/artiklar/ux-granskning-ux-audit"'],
  [/href="\/(hur-skriver-man-en-riskanalys|vad-ar-egentligen-ux|vad-ar-scrum|wcag-och-kraven-om-tillganglighet-pa-webben-offentlig-verksamhet)\/?"/g, 'href="/artiklar/$1"'],
  [/<a [^>]*href="\/hur-vi-arbetar-med-design-del-[^>]*>([\s\S]*?)<\/a>/g, '$1'],
];

function markdown(html) {
  let clean = html
    .replace(/[\u200d\u200b]/g, '')
    .replace(/https?:\/\/(www\.)?oddhill\.se(?=\/)/g, '')
    // Mellanslag och radbrytningar i kanten av fetstil bryter Markdown-syntaxen, så de flyttas ut.
    .replace(/((?:\s|<br\s*\/?>)+)<\/(strong|em)>/g, '</$2>$1')
    .replace(/<(strong|em)>((?:\s|<br\s*\/?>)+)/g, '$2<$1>')
    .replace(/<(h[1-6])([^>]*)>\s*<strong>([\s\S]*?)<\/strong>\s*<\/\1>/g, '<$1$2>$3</$1>');
  for (const [pattern, replacement] of deadLinks) clean = clean.replace(pattern, replacement);
  return td.turndown(clean).trim();
}

async function importArticle(slug, teaserUrl, listText) {
  const dir = path.join(OUT, slug);
  if (!FORCE && (await exists(path.join(dir, 'index.md')))) return 'fanns redan';
  const doc = parse(await (await get(`${SITE}/artiklar/${slug}`)).text());
  await mkdir(dir, { recursive: true });

  const saved = new Map();
  const image = async (url) => {
    if (!url) return undefined;
    if (!saved.has(url)) {
      const name = fileName(url);
      await writeFile(path.join(dir, name), Buffer.from(await (await get(url)).arrayBuffer()));
      saved.set(url, `./${name}`);
    }
    return saved.get(url);
  };

  const body = [];
  let cta;
  const container = doc.querySelector('.w-layout-vflex.full-width');
  for (const el of container.childNodes.filter((n) => n.nodeType === 1)) {
    if (hidden(el)) continue;
    if (has(el, 'rich-text-block')) {
      for (const img of el.querySelectorAll('img')) img.setAttribute('src', await image(img.getAttribute('src')));
      const md = markdown(el.innerHTML);
      if (md) body.push(has(el, 'text-box5') ? `<aside>\n\n${md}\n\n</aside>` : md);
    } else if (has(el, 'case-image-wrapper')) {
      const img = el.querySelector('img');
      const src = await image(img?.getAttribute('src'));
      if (!src) continue;
      const caption = text(el.querySelector('.image-caption'));
      const md = `![${img.getAttribute('alt') ?? ''}](${src})`;
      body.push(caption ? `<figure>\n\n${md}\n\n<figcaption>${caption}</figcaption>\n\n</figure>` : md);
    } else if (has(el, 'quote-wrapper')) {
      const author = text(el.querySelector('.author'));
      body.push(`> ${text(el.querySelector('h2'))}${author ? `\n>\n> — ${author}` : ''}`);
    } else if (has(el, 'selling-block')) {
      const content = el.querySelector('.sellingtext-content');
      const heading = content.querySelector('h1,h2,h3');
      const link = el.querySelector('a.btn');
      cta = {
        title: text(heading),
        text: content.querySelectorAll('p').map(text).filter(Boolean),
        label: text(link.querySelector('.btn-text')),
        href: link.getAttribute('href'),
      };
    } else if (text(el) && !el.querySelector('.relaterade')) {
      console.warn(`  ${slug}: okänt block "${el.getAttribute('class')}"`);
    }
  }

  const ld = doc.querySelectorAll('script[type="application/ld+json"]').map((s) => s.textContent).find((s) => s.includes('BlogPosting')) ?? '';
  const description = text(doc.querySelector('.cl-lede')) || doc.querySelector('meta[name="description"]')?.getAttribute('content') || listText || undefined;
  const data = {
    title: text(doc.querySelector('h1')),
    description,
    excerpt: listText && listText !== description ? listText : undefined,
    date: doc.querySelectorAll('.breads .text-block-26').map(text).find((t) => /^\d{4}-\d\d-\d\d$/.test(t)),
    author: ld.match(/"author":\s*\{[^}]*?"name":\s*"([^"]+)"/)?.[1],
    hero: await image(doc.querySelector('img.other_hero_img')?.getAttribute('src')),
    teaser: await image(teaserUrl),
    cta,
  };
  // JSON är giltig YAML, så värdena behöver ingen egen escaping.
  const front = Object.entries(data).filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${k === 'date' ? v : JSON.stringify(v)}`).join('\n');
  await writeFile(path.join(dir, 'index.md'), `---\n${front}\n---\n\n${body.join('\n\n')}\n`);
  return `${body.length} block, ${saved.size} bilder`;
}

const index = parse(await (await get(`${SITE}/artiklar`)).text());
const queue = index.querySelectorAll('a.artikellist').map((a) => [
  a.getAttribute('href').split('/').pop(),
  a.querySelector('img')?.getAttribute('src'),
  text(a.querySelector('p')),
]);
console.log(`${queue.length} artiklar`);
let failed = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let job; (job = queue.shift()); ) {
    try { console.log(`${job[0]}: ${await importArticle(...job)}`); }
    catch (error) { failed++; console.error(`${job[0]}: MISSLYCKADES ${error.message}`); }
  }
}));
process.exitCode = failed ? 1 : 0;
