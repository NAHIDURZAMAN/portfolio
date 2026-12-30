// Builds the public CV (PDF), the social preview image and the sitemap from the
// content files: npm run cv  (needs Google Chrome; set CHROME to override).
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as site from '../src/content/site.js'
import { projects } from '../src/content/projects.js'

const out = (p) => fileURLToPath(new URL(`../public/${p}`, import.meta.url))
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const tmp = mkdtempSync(join(tmpdir(), 'portfolio-'))
const chrome = (html, args) => {
  const file = join(tmp, 'page.html')
  writeFileSync(file, html)
  execFileSync(process.env.CHROME || 'google-chrome', ['--headless=new', '--disable-gpu', `--user-data-dir=${join(tmp, 'profile')}`, ...args, `file://${file}`], { stdio: 'ignore' })
}

const p = site.profile
const URL_ = 'https://portfolio-beta-five-46.vercel.app'
const h2 = (t) => `<h2>${t}</h2>`
const row = (title, right, sub = '') => `<div class="row"><b>${esc(title)}</b><span>${esc(right)}</span></div>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}`

chrome(`<!DOCTYPE html><meta charset="utf-8"><title>${esc(p.name)} - CV</title><style>
@page{size:A4;margin:13mm 15mm} body{font:9.6pt/1.42 Inter,Arial,sans-serif;color:#15191f;margin:0}
h1{font-size:21pt;margin:0;letter-spacing:-.02em} h2{font-size:9pt;letter-spacing:.14em;text-transform:uppercase;color:#b8420e;border-bottom:1px solid #d5d9de;padding-bottom:2px;margin:11px 0 5px}
a{color:#15191f;text-decoration:none} .row{display:flex;justify-content:space-between;gap:12px;margin-top:4px} .row span{color:#525b69;white-space:nowrap}
.sub{color:#525b69} ul{margin:3px 0 0;padding-left:15px} p{margin:3px 0}</style>
<h1>${esc(p.name)}</h1>
<p><b>${esc(p.tagline)}</b> · ${esc(p.location)}</p>
<p><a href="mailto:${p.email}">${p.email}</a> · <a href="https://github.com/${p.github}">github.com/${p.github}</a> · <a href="https://linkedin.com/in/${p.linkedin}">linkedin.com/in/${p.linkedin}</a> · <a href="${URL_}">Portfolio</a></p>
${h2('Profile')}<p>${esc(p.bio)}</p>
${h2('Experience')}${site.experience.map((e) => `${row(e.role, e.period, e.company)}<ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}
${h2('Selected projects')}${projects.filter((x) => x.featured || x.slug === 'goldbach-school').map((x) => `${row(x.title, x.year)}<div>${esc(x.description)} <span class="sub">${esc(x.tech)}</span></div>`).join('')}
${h2('Technical skills')}${site.skills.map((s) => `<p><b>${esc(s.category)}:</b> ${esc(s.items)}</p>`).join('')}
${h2('Education')}${site.education.map((e) => row(e.degree, e.period, `${e.institution}. ${e.note}`)).join('')}
${h2('Achievements')}${site.achievements.map((a) => row(a.title, a.date)).join('')}
${h2('Certifications')}${site.certifications.map((c) => row(`${c.title}, ${c.issuer}`, c.date)).join('')}
${h2('Leadership')}${site.clubs.map((c) => row(`${c.role}, ${c.org}`, c.period)).join('')}
`, ['--no-pdf-header-footer', `--print-to-pdf=${out('cv/Nahidur-Zaman-CV.pdf')}`])

const photo = readFileSync(out('profile.webp')).toString('base64')
chrome(`<!DOCTYPE html><meta charset="utf-8"><style>
html,body{margin:0;width:1200px;height:630px;background:#0b0b0d;color:#eceef2;font-family:Inter,Arial,sans-serif;overflow:hidden}
main{display:flex;align-items:center;gap:64px;padding:0 80px;height:630px} img{width:300px;height:300px;border-radius:32px;object-fit:cover}
h1{font-size:68px;line-height:1.05;margin:0 0 14px;letter-spacing:-.03em} h2{font-size:38px;color:#ff8a4c;margin:0 0 26px} p{font-size:24px;color:#9ea7b5;margin:0;line-height:1.5}</style>
<main><div style="flex:1"><h1>${esc(p.name)}</h1><h2>${esc(p.tagline)}</h2><p>Enterprise, web and mobile software<br>Backend · Databases · Testing · Linux deployment</p></div>
<img src="data:image/webp;base64,${photo}"></main>`, ['--hide-scrollbars', '--window-size=1200,630', `--screenshot=${out('og.png')}`])

const paths = ['/', ...projects.map((x) => `/projects/${x.slug}`)]
writeFileSync(out('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((x) => `  <url><loc>${URL_}${x}</loc></url>`).join('\n')}\n</urlset>\n`)
rmSync(tmp, { recursive: true, force: true })
console.log('CV, og.png and sitemap.xml written')
