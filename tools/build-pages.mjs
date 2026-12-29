/* Writes the static case study and Field Notes pages from tools/content/*.mjs.
   No dependencies. The output is committed, so hosting still needs no build step.
   Usage: node tools/build-pages.mjs */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WORK } from './content/work.mjs';
import { NOTES } from './content/notes.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://softspace-portofolio.vercel.app/';

const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Two sibling elements, one per language. studio.css shows the one that matches <html lang>. */
const both = (tag, [en, id], attrs = '') =>
  `<${tag}${attrs} data-lang="en">${esc(en)}</${tag}><${tag}${attrs} data-lang="id" lang="id">${esc(id)}</${tag}>`;
const inline = (pair) => both('span', pair);

const head = ({ base, path, title, desc, image, type = 'article' }) => `<!doctype html>
<html lang="en" data-title-id="${esc(title[1])}" data-desc-id="${esc(desc[1])}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>try{const l=localStorage.getItem("softspace-language");if(l==="id"||l==="en")document.documentElement.lang=l;sessionStorage.setItem("softspace-home-intro-seen","1")}catch(_){}</script>
<title>${esc(title[0])}</title>
<meta name="description" content="${esc(desc[0])}">
<meta name="theme-color" content="#F5F2EC">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="SoftSpace">
<meta property="og:title" content="${esc(title[0])}">
<meta property="og:description" content="${esc(desc[0])}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/icons/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="${base}assets/icons/favicon-32.png">
<link rel="apple-touch-icon" href="${base}assets/icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@300..700&display=swap">
<link rel="stylesheet" href="${base}style.css">
<link rel="stylesheet" href="${base}studio.css">
</head>`;

const nav = (base, current, dark) => {
  const links = [
    ['Work', 'index.html#projects', 'work'], ['Services', 'index.html#services'], ['Studio', 'index.html#about'],
    ['Founder', 'index.html#founder'], ['Lab', 'lab.html'], ['Notes', 'notes.html', 'notes'], ['Contact', 'index.html#contact']
  ].map(([label, href, key]) => `<a href="${base}${href}"${key === current ? ' class="active"' : ''}>${label}</a>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="nav${dark ? ' nav-on-dark' : ''}" id="nav">
  <div class="wrap nav-in">
    <a class="mark" href="${base}index.html" aria-label="SoftSpace, back to the portfolio">
      <img class="mark-img" src="${base}assets/images/softspace-logo-168.webp" alt="" width="56" height="56" decoding="async">
      <span class="mark-text">Soft<span>Space</span></span>
    </a>
    <nav class="menu" id="menu" aria-label="Primary">${links}</nav>
    <div class="nav-actions">
      <button class="lang-toggle" id="langToggle" type="button" aria-label="Ganti bahasa ke Bahasa Indonesia"><span class="lang-toggle-code" data-lang-label>ID</span></button>
      <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    </div>
  </div>
</header>`;
};

const footer = (base, scripts = []) => `<footer class="foot">
  <div class="wrap foot-in">
    <span class="foot-brand"><img src="${base}assets/images/softspace-logo-168.webp" alt="" width="38" height="38" loading="lazy" decoding="async">&copy; <span id="year">2026</span> SoftSpace</span>
    <p class="foot-note">Independent digital studio by Muhamad Fadil</p>
    <span class="foot-links">
      <a href="https://github.com/s0ftspace-dev" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.instagram.com/softspace.dev/" target="_blank" rel="noopener noreferrer">Instagram</a>
      <a data-channel="whatsapp" hidden>WhatsApp</a>
      <a data-channel="email" hidden>Email</a>
      <a href="https://github.com/SoftFaR/Portofolio-Website" target="_blank" rel="noopener noreferrer">Source</a>
    </span>
  </div>
</footer>
<script src="${base}site-config.js"></script>
<script src="${base}i18n.js"></script>
<script src="${base}cursor.js"></script>
<script src="${base}script.js"></script>
${scripts.map((src) => `<script src="${base}${src}"></script>\n`).join('')}</body>
</html>
`;

const webpSize = (file) => {
  const b = readFileSync(join(ROOT, 'assets/images/work', file));
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  const bits = b.readUInt32LE(21);
  return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
};

const picture = (base, [file, en, id], { sizes, eager = false, transition = '' }) => {
  const mobile = file.endsWith('mobile');
  const large = `${file}-${mobile ? 640 : 1600}.webp`;
  const [w, h] = webpSize(large);
  const dir = `${base}assets/images/work/`;
  const set = mobile ? '' : ` srcset="${dir}${file}-800.webp 800w, ${dir}${large} 1600w" sizes="${sizes}"`;
  return `<img src="${dir}${large}"${set} width="${w}" height="${h}" alt="${esc(en)}" data-alt-id="${esc(id)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${transition ? ` style="view-transition-name:${transition}"` : ''}>`;
};
const figure = (base, shot, cls, sizes) =>
  `<figure class="cs-shot ${cls}">${picture(base, shot, { sizes })}${shot[3] ? `<figcaption>${inline(shot[3])}</figcaption>` : ''}</figure>`;

const SECTIONS = [
  ['overview', ['Overview', 'Ringkasan']], ['challenge', ['Challenge', 'Tantangan']], ['solution', ['Solution', 'Solusi']],
  ['role', ['Role and stack', 'Peran dan teknologi']], ['features', ['Key features', 'Fitur utama']],
  ['process', ['Process', 'Proses']], ['next', ['Limits and next steps', 'Batasan dan langkah berikutnya']]
];

const casePage = (item, next) => {
  const base = '../';
  const { shots } = item;
  const dark = item.tone === 'dark';
  const path = `work/${item.slug}.html`;
  const title = [`${item.name} case study — SoftSpace`, `Studi kasus ${item.name} — SoftSpace`];
  const section = (id, heading, content) =>
    `<section class="cs-section" id="${id}" aria-labelledby="h-${id}">\n<h2 id="h-${id}">${inline(heading)}</h2>\n<div class="cs-body">${content}</div>\n</section>`;
  const list = (rows, cls) => `<ul class="${cls}">${rows.map((row) => `<li>${inline(row)}</li>`).join('')}</ul>`;
  const byId = Object.fromEntries(SECTIONS);

  return `${head({ base, path, title, desc: item.tagline, image: `assets/images/work/${shots.cover[0]}-1600.webp` })}
<body class="page-case" style="--band:${item.colors.band};--band-ink:${item.colors.ink};--band-mark:${item.colors.mark}">
${nav(base, 'work', dark)}
<main id="main">
<article>
  <header class="cs-head">
    <div class="wrap">
      <a class="back-link" href="../index.html#projects">${inline(['All work', 'Semua karya'])}</a>
      <h1>${esc(item.name)}</h1>
      ${both('p', item.tagline, ' class="cs-tagline"')}
      <dl class="cs-facts">
        <div><dt>${inline(['Type', 'Jenis'])}</dt><dd>${inline(item.kind)}</dd></div>
        <div><dt>${inline(['Built', 'Dibuat'])}</dt><dd>${inline(item.date)}</dd></div>
        <div><dt>${inline(['Status', 'Status'])}</dt><dd>${inline(item.status)}</dd></div>
      </dl>
      <div class="cs-actions">
        <a class="btn cs-btn" href="${item.live}" target="_blank" rel="noopener noreferrer">${inline(['Open live demo', 'Buka demo'])}<span class="sr"> ${inline(['(opens in a new tab)', '(dibuka di tab baru)'])}</span></a>
        <a class="text-link cs-link" href="${item.source}" target="_blank" rel="noopener noreferrer">${inline(['View source code', 'Lihat kode sumber'])}<span class="sr"> ${inline(['(opens in a new tab)', '(dibuka di tab baru)'])}</span></a>
      </div>
    </div>
  </header>
  <div class="cs-cover"><div class="wrap">${picture(base, shots.cover, { sizes: '(max-width:1200px) 92vw, 1090px', eager: true, transition: `shot-${item.slug}` })}</div></div>

  <div class="wrap cs-layout">
    <nav class="cs-toc" aria-label="Case study sections">
      <ol>${SECTIONS.map(([id, label]) => `<li><a href="#${id}">${inline(label)}</a></li>`).join('')}</ol>
    </nav>
    <div class="cs-main">
      ${section('overview', byId.overview, item.overview.map((p, i) => both('p', p, i ? '' : ' class="cs-lead"')).join('\n'))}
      ${section('challenge', byId.challenge, `${both('p', item.challenge)}
        <h3>${inline(['Objectives', 'Tujuan'])}</h3>${list(item.objectives, 'cs-goals')}`)}
      ${figure(base, shots.wide, 'cs-shot-wide', '(max-width:980px) 92vw, 860px')}
      ${section('solution', byId.solution, both('p', item.solution))}
      <div class="cs-pair${shots.mobile ? '' : ' cs-pair-single'}">
        ${figure(base, shots.pair, 'cs-shot-pair', '(max-width:760px) 92vw, 620px')}
        ${shots.mobile ? figure(base, shots.mobile, 'cs-shot-mobile', '260px') : ''}
      </div>
      ${section('role', byId.role, `<h3>${inline(['My role', 'Peran saya'])}</h3>
        ${both('p', ['Sole contributor to the public repository, responsible for:', 'Satu-satunya kontributor di repositori publiknya, bertanggung jawab atas:'])}
        ${list(item.role, 'cs-role')}
        <h3>${inline(['Technology', 'Teknologi'])}</h3>
        <dl class="cs-stack">${item.stack.map(([name, use]) => `<div><dt>${esc(name)}</dt><dd>${inline(use)}</dd></div>`).join('')}</dl>`)}
      ${section('features', byId.features, `<dl class="cs-features">${item.features.map(([name, text]) => `<div><dt>${inline(name)}</dt><dd>${inline(text)}</dd></div>`).join('')}</dl>`)}
      ${section('process', byId.process, `<ol class="cs-process">${item.process.map(([name, text]) => `<li><h3>${inline(name)}</h3>${both('p', text)}</li>`).join('')}</ol>`)}
      ${section('next', byId.next, item.honest.map((p) => both('p', p)).join('\n'))}
    </div>
  </div>
</article>

<aside class="cs-end" aria-label="More from SoftSpace">
  <div class="wrap cs-end-in">
    <a class="cs-next" href="${next.slug}.html"><span class="cs-next-label">${inline(['Next project', 'Proyek berikutnya'])}</span><span class="cs-next-name">${esc(next.name)}</span>${both('span', next.tagline, ' class="cs-next-text"')}</a>
    <div class="cs-ask">
      ${both('p', ['Planning something similar?', 'Sedang merencanakan yang serupa?'])}
      <a class="btn primary" href="../index.html#contact">${inline(['Start a project brief', 'Mulai brief proyek'])}</a>
    </div>
  </div>
</aside>
</main>
${footer(base)}`;
};

const block = ([type, value], base) => {
  if (type === 'p') return both('p', value);
  if (type === 'h') return `<h2>${inline(value)}</h2>`;
  if (type === 'quote') return `<blockquote>${both('p', value)}</blockquote>`;
  if (type === 'code') return `<pre tabindex="0"><code>${esc(value)}</code></pre>`;
  if (type === 'list') return `<ul>${value.map((row) => `<li>${inline(row)}</li>`).join('')}</ul>`;
  if (type === 'table') {
    return `<table class="note-weights"><caption class="sr">${inline(['Score weights', 'Bobot skor'])}</caption><tbody>${value.map(([label, n]) =>
      `<tr><th scope="row">${inline(label)}</th><td>${n}</td><td class="note-bar" aria-hidden="true"><i style="width:${n * 3.33}%"></i></td></tr>`).join('')}</tbody></table>`;
  }
  if (type === 'demo') {
    return `<figure class="note-demo"><canvas id="note-waves" tabindex="0" role="button" aria-label="Interactive wave picture. Press Enter to drop a stone at a random place." data-label-id="Gambar gelombang interaktif. Tekan Enter untuk menjatuhkan batu di tempat acak."></canvas><figcaption>${inline(value)}</figcaption></figure>`;
  }
  throw new Error(`Unknown block type: ${type}`);
};

const notePage = (note, next) => {
  const base = '../';
  const path = `notes/${note.slug}.html`;
  const title = [`${note.title[0]} — SoftSpace Field Notes`, `${note.title[1]} — Catatan Lapangan SoftSpace`];
  return `${head({ base, path, title, desc: note.summary, image: 'assets/images/og-image.png' })}
<body class="page-note">
${nav(base, 'notes')}
<main id="main">
<article class="wrap note">
  <header class="note-head">
    <a class="back-link" href="../notes.html">${inline(['All field notes', 'Semua catatan'])}</a>
    <h1>${inline(note.title)}</h1>
    ${both('p', note.summary, ' class="note-summary"')}
    <p class="note-meta">${inline(note.category)}<span>${inline(note.date)}</span><span>${inline([`${note.minutes} minute read`, `${note.minutes} menit baca`])}</span></p>
  </header>
  <div class="note-body">
${note.body.map((entry) => block(entry, base)).join('\n')}
  <p class="note-related"><a href="${base}${note.related[0]}">${inline(note.related[1])}</a></p>
  </div>
</article>
<aside class="note-next" aria-label="Next note"><div class="wrap"><a href="${next.slug}.html"><span>${inline(['Next note', 'Catatan berikutnya'])}</span><strong>${inline(next.title)}</strong></a></div></aside>
</main>
${footer(base, note.script ? [note.script] : [])}`;
};

const notesIndex = () => {
  const title = ['Field Notes — SoftSpace', 'Catatan Lapangan — SoftSpace'];
  const desc = ['Notes on building, designing and experimenting, taken from real SoftSpace projects.', 'Catatan tentang membangun, mendesain, dan bereksperimen, diambil dari proyek nyata SoftSpace.'];
  return `${head({ base: '', path: 'notes.html', title, desc, image: 'assets/images/og-image.png', type: 'website' })}
<body class="page-notes">
${nav('', 'notes')}
<main id="main">
  <header class="wrap notes-head">
    <h1>${inline(['Field Notes', 'Catatan Lapangan'])}</h1>
    ${both('p', ['What the projects taught, written down while it is still fresh. Every note starts from code or a page you can open yourself.', 'Pelajaran dari proyek, ditulis selagi masih segar. Setiap catatan berangkat dari kode atau halaman yang bisa kamu buka sendiri.'], ' class="lead"')}
  </header>
  <ol class="wrap notes-list">
${NOTES.map((note) => `    <li><a href="notes/${note.slug}.html"><span class="nl-cat">${inline(note.category)}</span><span class="nl-title">${inline(note.title)}</span><span class="nl-sum">${inline(note.summary)}</span></a></li>`).join('\n')}
  </ol>
</main>
${footer('')}`;
};

const notFound = () => {
  const title = ['Page not found — SoftSpace', 'Halaman tidak ditemukan — SoftSpace'];
  const desc = ['This page does not exist or has moved.', 'Halaman ini tidak ada atau sudah dipindahkan.'];
  // Root-relative: a 404 can be served from any depth.
  return `${head({ base: '/', path: '404.html', title, desc, image: 'assets/images/og-image.png', type: 'website' }).replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n<link rel="canonical"')}
<body class="page-notes">
${nav('/', '')}
<main id="main">
  <section class="wrap notes-head notes-missing">
    <h1>${inline(['Nothing in this space.', 'Tidak ada apa-apa di ruang ini.'])}</h1>
    ${both('p', ['The address may be mistyped, or the page has moved. The work and the Lab are still where you left them.', 'Alamatnya mungkin salah ketik, atau halamannya sudah pindah. Karya dan Lab masih ada di tempatnya.'], ' class="lead"')}
    <div class="actions"><a class="btn primary" href="/index.html#projects">${inline(['See the work', 'Lihat karya'])}</a><a class="btn" href="/lab.html">${inline(['Open the Lab', 'Buka Lab'])}</a></div>
  </section>
</main>
${footer('/')}`;
};

const write = (path, content) => {
  mkdirSync(dirname(join(ROOT, path)), { recursive: true });
  writeFileSync(join(ROOT, path), content);
};

WORK.forEach((item, i) => write(`work/${item.slug}.html`, casePage(item, WORK[(i + 1) % WORK.length])));
NOTES.forEach((note, i) => write(`notes/${note.slug}.html`, notePage(note, NOTES[(i + 1) % NOTES.length])));
write('notes.html', notesIndex());
write('404.html', notFound());
const urls = ['', 'lab.html', 'notes.html', ...WORK.map((w) => `work/${w.slug}.html`), ...NOTES.map((n) => `notes/${n.slug}.html`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`Wrote ${WORK.length} case studies, ${NOTES.length} notes, index, 404 and sitemap.`);
