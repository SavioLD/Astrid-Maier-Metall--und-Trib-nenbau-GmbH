/* =====================================================================
   WERBEMITTEL-GENERATOR · Astrid Maier Metall- und Tribünenbau GmbH
   ---------------------------------------------------------------------
   Rendert die Meta-Ads-Creatives und die Facebook-Bilder im CI der
   Karriereseite: blau-grau, Oswald (Überschriften) + Lato (Text), wie
   maier-tribuenen.de.

     node werbemittel/build.mjs            # alle PNGs
     node werbemittel/build.mjs --check    # zusätzlich Safe-Zone-Vorschau in werbemittel/.check/

   Bildmaterial: ausschließlich aus bilder/ (Website-Fotos, Original-Logo).
   Das Logo wird unverändert eingebunden: nicht nachgebaut, nicht
   eingefärbt, Seitenverhältnis bleibt (nur proportional skaliert).
   ===================================================================== */

import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import { readFileSync, existsSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const TMP  = join(HERE, '.render.html');
const CHECK = process.argv.includes('--check');

/* ---------- CI (identisch mit dem :root-Block in index.html) ---------- */
const CI = {
  ink900: '#16212c',   // Anthrazit-Blau
  deep:   '#121b25',
  brand:  '#2c6a9a',   // Stahlblau
  brand7: '#22567f',
  light:  '#9cbcd6',   // helles Blaugrau auf Dunkel
  soft:   '#e6eef5',
  steel:  '#5b6b78'
};

/* ---------- Schriften lokal einbetten (SIL OFL, siehe fonts/) ---------- */
const ff = (fam, w, f) =>
  `@font-face{font-family:${fam};font-style:normal;font-weight:${w};font-display:block;` +
  `src:url(data:font/woff2;base64,${readFileSync(join(HERE, 'fonts', f)).toString('base64')}) format('woff2')}`;
const FONTS = [
  ff('Oswald', 500, 'oswald-latin-500-normal.woff2'),
  ff('Oswald', 600, 'oswald-latin-600-normal.woff2'),
  ff('Oswald', 700, 'oswald-latin-700-normal.woff2'),
  ff('Lato', 400, 'lato-latin-400-normal.woff2'),
  ff('Lato', 700, 'lato-latin-700-normal.woff2'),
  ff('Lato', 900, 'lato-latin-900-normal.woff2')
].join('\n');

/* Bilder relativ referenzieren (die Originale sind mehrere MB groß). */
function bild(rel){
  if (!existsSync(join(ROOT, rel))) throw new Error(`Bild fehlt: ${rel}`);
  return '../' + rel.split('/').map(encodeURIComponent).join('/');
}
const LOGO_WEISS = bild('bilder/logo-light.png');   // Original von der Website, 86 × 70 px
const LOGO_W = 86, LOGO_H = 70;

/* Für große Darstellungen (Profilbild) wird das Original proportional mit
   Lanczos hochgerechnet: schärfere Kanten als die Browser-Skalierung. Es
   wird nichts nachgezeichnet oder eingefärbt. Ohne Python/Pillow bleibt
   es bei der Browser-Skalierung des Originals. */
function logoGross(w, h){
  const py = `import sys,io,base64\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert('RGBA').resize((int(sys.argv[2]),int(sys.argv[3])),Image.LANCZOS)\nb=io.BytesIO(); im.save(b,'PNG'); print(base64.b64encode(b.getvalue()).decode())`;
  const r = spawnSync('python3', ['-I', '-c', py, join(ROOT, 'bilder/logo-light.png'), String(w), String(h)], { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status === 0 && r.stdout.trim()) return 'data:image/png;base64,' + r.stdout.trim();
  console.warn('Hinweis: Pillow nicht verfügbar – Logo wird vom Browser skaliert.');
  return LOGO_WEISS;
}

const pfeil = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
const haken = `<svg viewBox="0 0 24 24" fill="none" stroke="${CI.light}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

/* ---------- Motive ----------
   Drei Motive, je eines pro Ansatz. Alle sprechen die Stelle direkt an
   und filtern über die echten Voraussetzungen (Qualität statt Masse).
   Nur belegte Aussagen: Stellenausschreibung (PDF) + maier-tribuenen.de. */
const MOTIVE = [
  {
    key: '01-monteur-gesucht',
    foto: 'bilder/Foto-Seite-3b.jpg',            // Tribüne in der Montage, Werkzeug, Monteur hinten rechts
    /* Ausschnitt ohne das Gemeindewappen oben links im Foto */
    pos:  { '4x5': '100% 100% / 130% auto', '9x16': '55% 80% / 150% auto' },
    eyebrow: 'Bundesweit · Start ab Karlsruhe',
    head: 'Monteur (m/w/d)<br><span class="akzent">für Tribünen<br>&amp; Bühnen</span>',
    sub:  'Teleskoptribünen montieren, warten und reparieren – in Sport- und Mehrzweckhallen in ganz Deutschland.',
    chips: ['Quereinstieg möglich', 'Montageteam', 'Seit über 40 Jahren'],
    cta: 'In 60 Sekunden bewerben'
  },
  {
    key: '02-passt-das-zu-dir',
    foto: 'bilder/Foto-Seite-6b.jpg',            // Bank-Tribüne aus Stahl und Holz in der Sporthalle
    pos:  { '4x5': '30% 60% / cover', '9x16': '34% 60% / cover' },
    eyebrow: 'Monteur (m/w/d) · Passt das zu dir?',
    head: 'Du packst an<br><span class="akzent">und bist gern unterwegs?</span>',
    liste: ['Handwerklich fit – mit oder ohne Ausbildung',
            'Bundesweite Montage, auch mehrere Tage am Stück',
            'Wohnort max. 50 km um Karlsruhe',
            'Metall oder Wartung? Ein Plus, kein Muss'],
    cta: 'Jetzt Eignung prüfen'
  },
  {
    key: '03-tribuenen-fuer-tausende',
    foto: 'bilder/Foto-Seite-5.jpg',             // große Halle mit Teleskoptribüne
    pos:  { '4x5': '30% 50% / cover', '9x16': '24% 50% / cover' },
    eyebrow: 'Monteur (m/w/d) gesucht',
    head: 'Du baust Tribünen<br><span class="akzent">für Tausende Fans.</span>',
    sub:  'Über 3.000 Hallen hat das Team aus Karlsruhe schon ausgestattet – darunter die <span class="nb">Lanxess Arena Köln</span> und die <span class="nb">Max-Schmeling-Halle Berlin</span>.',
    chips: ['Bundesweite Montage', 'Start ab Karlsruhe', 'Quereinstieg möglich'],
    cta: 'Jetzt bewerben'
  }
];

/* ---------- Formate ----------
   9:16: oben 270 px und unten 340 px bleiben frei von Text (Story-/Reels-UI). */
const FORMATE = {
  '4x5':  { w: 1080, h: 1350, padTop: 70,  padBottom: 84,  padX: 80, headPx: 88,  subPx: 32, logoScale: 1.5, name: '4x5_1080x1350' },
  '9x16': { w: 1080, h: 1920, padTop: 270, padBottom: 340, padX: 80, headPx: 104, subPx: 36, logoScale: 1.6, name: '9x16_1080x1920' }
};

const markeHtml = (scale, nameGr) => `
  <div class="marke">
    <img class="logo" src="${LOGO_WEISS}" alt="" style="width:${Math.round(LOGO_W*scale)}px;height:${Math.round(LOGO_H*scale)}px" />
    <div class="marke__text"><b style="font-size:${nameGr}px">Maier Tribünenbau</b><span>Metall- und Tribünenbau · Karlsruhe</span></div>
  </div>`;

function creative(m, fmt, fmtKey){
  const chips = m.chips ? `<div class="chips">${m.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>` : '';
  const liste = m.liste ? `<ul class="liste">${m.liste.map(l => `<li>${haken}<span>${l}</span></li>`).join('')}</ul>` : '';
  const sub = m.sub ? `<p class="sub">${m.sub}</p>` : '';
  const story = fmtKey === '9x16';
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${fmt.w}px;height:${fmt.h}px}
body{font-family:Lato,sans-serif;color:#fff;position:relative;overflow:hidden;background:${CI.deep};isolation:isolate}
.foto{position:absolute;left:0;right:0;top:0;height:62%;background:url('${bild(m.foto)}') ${m.pos[fmtKey]} no-repeat}
/* Foto oben, läuft weich in die blau-graue Textfläche aus. Die Fotohöhe
   wird unten im Script an den Textblock angepasst. */
.foto::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(46%,300px);
  background:linear-gradient(180deg,rgba(18,27,37,0) 0%,rgba(18,27,37,.72) 55%,${CI.deep} 100%)}
.kopf{position:absolute;left:0;right:0;top:0;height:${fmt.padTop + 260}px;
  background:linear-gradient(180deg,rgba(18,27,37,.9) 0%,rgba(18,27,37,.82) ${Math.round((fmt.padTop + 130) / (fmt.padTop + 260) * 100)}%,rgba(18,27,37,0) 100%)}
.flaeche{position:absolute;inset:0;background:linear-gradient(180deg,${CI.deep} 0%,#17232f 60%,#1b2a38 100%);z-index:-1}
.frame{position:absolute;inset:0;display:flex;flex-direction:column;padding:${fmt.padTop}px ${fmt.padX}px ${fmt.padBottom}px}
.marke{display:flex;align-items:center;gap:26px}
.logo{display:block;flex:0 0 auto}
.marke__text{border-left:3px solid rgba(156,188,214,.55);padding-left:24px}
.marke__text b{display:block;font-family:Oswald,sans-serif;font-weight:600;text-transform:uppercase;letter-spacing:.04em;line-height:1.05}
.marke__text span{display:block;margin-top:8px;font-weight:700;font-size:${story ? 21 : 19}px;letter-spacing:.14em;text-transform:uppercase;color:${CI.light}}
.mitte{margin-top:auto;padding-bottom:${story ? 46 : 40}px}
.eyebrow{display:inline-flex;align-items:center;gap:16px;font-family:Oswald,sans-serif;font-weight:500;font-size:${story ? 32 : 29}px;
  letter-spacing:.08em;text-transform:uppercase;color:${CI.light};margin-bottom:22px}
.eyebrow::before{content:"";width:46px;height:4px;background:${CI.light};border-radius:2px}
h1{font-family:Oswald,sans-serif;font-weight:700;font-size:${fmt.headPx}px;line-height:1.04;text-transform:uppercase;letter-spacing:.005em;
  text-shadow:0 4px 30px rgba(0,0,0,.45)}
h1 .akzent{color:${CI.light}}
.nb{white-space:nowrap}
.sub{margin-top:26px;font-weight:400;font-size:${fmt.subPx}px;line-height:1.42;color:#e3eaf1;max-width:94%}
.liste{list-style:none;margin-top:32px;display:grid;gap:18px}
.liste li{display:flex;align-items:flex-start;gap:18px;font-weight:700;font-size:${fmt.subPx+1}px;line-height:1.3;color:#f1f5f9}
.liste svg{width:${fmt.subPx+8}px;height:${fmt.subPx+8}px;flex:0 0 auto;margin-top:-1px;
  background:rgba(44,106,154,.55);border-radius:50%;padding:7px}
.chips{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.chip{font-weight:700;font-size:${story ? 28 : 26}px;padding:12px 22px;border-radius:999px;
  background:rgba(44,106,154,.42);border:2px solid rgba(156,188,214,.55);color:${CI.soft}}
.cta{display:inline-flex;align-items:center;gap:16px;align-self:flex-start;background:#fff;color:${CI.ink900};
  font-family:Oswald,sans-serif;font-weight:600;font-size:${story ? 40 : 37}px;letter-spacing:.04em;text-transform:uppercase;
  padding:24px 40px;border-radius:12px;box-shadow:0 16px 44px rgba(0,0,0,.4)}
.cta svg{width:34px;height:34px;color:${CI.brand}}
.cta-unter{margin-top:18px;font-weight:700;font-size:${story ? 25 : 23}px;color:${CI.light};letter-spacing:.03em}
.kante{position:absolute;left:0;right:0;bottom:0;height:14px;background:linear-gradient(90deg,${CI.brand7},${CI.brand} 55%,${CI.light})}
</style></head><body>
<div class="flaeche"></div><div class="foto"></div><div class="kopf"></div>
<div class="frame">
  ${markeHtml(fmt.logoScale, story ? 40 : 36)}
  <div class="mitte">
    <div class="eyebrow">${m.eyebrow}</div>
    <h1>${m.head}</h1>
    ${sub}${liste}${chips}
  </div>
  <div class="cta">${m.cta}${pfeil}</div>
  <div class="cta-unter">Ohne Lebenslauf · Astrid Maier Metall- und Tribünenbau GmbH</div>
</div>
<div class="kante"></div>
<script>
/* Headline verkleinern, bis alles sicher in den Rahmen passt. */
(function(){
  var h=document.querySelector('h1'), f=document.querySelector('.frame');
  var px=parseFloat(getComputedStyle(h).fontSize), n=0;
  while(f.scrollHeight>f.clientHeight && px>40 && n++<80){ px-=2; h.style.fontSize=px+'px'; }
  /* Foto bis knapp unter den Textanfang ziehen: Text steht auf ruhiger Fläche. */
  var top=document.querySelector('.mitte').getBoundingClientRect().top + parseFloat(getComputedStyle(document.querySelector('.mitte')).paddingTop);
  var t=document.querySelector('.eyebrow').getBoundingClientRect().top;
  document.querySelector('.foto').style.height=Math.round(t+90)+'px';
  document.documentElement.dataset.ready='1';
})();
</script></body></html>`;
}

/* =====================================================================
   FACEBOOK-SEITE
   Profilbild 1080 × 1080: Original-Logo mittig, sicher für den runden
     Beschnitt (Logo-Diagonale < 60 % des Kreises).
   Titelbild 1640 × 856: Logo und Claim in der mittigen Sicherheitszone
     1092 × 616, unten rechts frei für den Button.
   ===================================================================== */
function fbProfil(){
  const w = 560, h = Math.round(w * LOGO_H / LOGO_W);   // proportional, 560 × 456
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1080px}
body{background:linear-gradient(135deg,${CI.deep} 0%,#1c2d3d 55%,#2f4d66 100%);display:grid;place-items:center;position:relative;overflow:hidden}
.ring{position:absolute;left:50%;top:50%;width:960px;height:960px;transform:translate(-50%,-50%);border-radius:50%;border:6px solid rgba(156,188,214,.28)}
.logo{position:relative;display:block;width:${w}px;height:${h}px}
</style></head><body><div class="ring"></div><img class="logo" src="${logoGross(w, h)}" alt="" />
<script>document.documentElement.dataset.ready='1'</script></body></html>`;
}

function fbTitel(){
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1640px;height:856px}
body{font-family:Lato,sans-serif;color:#fff;position:relative;overflow:hidden;background:${CI.deep}}
.foto{position:absolute;inset:0;background:url('${bild('bilder/Foto-Seite-5.jpg')}') 70% 55%/cover no-repeat}
.schleier{position:absolute;inset:0;background:linear-gradient(90deg,rgba(18,27,37,.97) 0%,rgba(18,27,37,.93) 30%,rgba(22,33,44,.72) 58%,rgba(22,33,44,.28) 82%,rgba(22,33,44,.18) 100%)}
/* Sicherheitszone 1092 × 616 mittig */
.safe{position:absolute;left:274px;top:120px;width:1092px;height:616px;display:flex;flex-direction:column;justify-content:center;gap:30px}
.marke{display:flex;align-items:center;gap:26px}
.logo{display:block;width:${Math.round(LOGO_W*1.6)}px;height:${Math.round(LOGO_H*1.6)}px}
.marke__text{border-left:3px solid rgba(156,188,214,.55);padding-left:24px}
.marke__text b{display:block;font-family:Oswald,sans-serif;font-weight:600;font-size:40px;text-transform:uppercase;letter-spacing:.04em;line-height:1.05}
.marke__text span{display:block;margin-top:8px;font-weight:700;font-size:19px;letter-spacing:.14em;text-transform:uppercase;color:${CI.light}}
.claim{font-family:Oswald,sans-serif;font-weight:700;font-size:66px;line-height:1.06;text-transform:uppercase;max-width:700px}
.claim span{color:${CI.light}}
.unter{font-size:26px;line-height:1.4;color:#e3eaf1;max-width:640px}
.chip{display:inline-block;font-weight:700;font-size:23px;padding:11px 22px;border-radius:999px;background:rgba(44,106,154,.55);border:2px solid rgba(156,188,214,.6);color:${CI.soft}}
.kante{position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,${CI.brand7},${CI.brand} 55%,${CI.light})}
</style></head><body>
<div class="foto"></div><div class="schleier"></div>
<div class="safe">
  ${'<div class="marke"><img class="logo" src="' + LOGO_WEISS + '" alt="" /><div class="marke__text"><b>Maier Tribünenbau</b><span>Metall- und Tribünenbau · Karlsruhe</span></div></div>'}
  <div class="claim">Tribünen für<br><span>über 3.000 Hallen.</span></div>
  <div class="unter">Planung, Montage, Wartung und Reparatur von Teleskoptribünen – bundesweit, seit über 40 Jahren.</div>
  <div><span class="chip">Wir suchen: Monteur (m/w/d)</span></div>
</div>
<div class="kante"></div>
<script>document.documentElement.dataset.ready='1'</script></body></html>`;
}

/* ---------- Safe-Zone-Vorschau (nur mit --check) ---------- */
const OVERLAY = {
  '9x16': `[{"t":0,"h":270},{"t":1580,"h":340}]`,
  'titel': 'titel', 'profil': 'profil'
};
async function overlay(page, art){
  await page.evaluate((art) => {
    const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:99';
    if (art === 'profil') d.innerHTML = '<div style="position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 2000px rgba(255,0,0,.35)"></div>';
    else if (art === 'titel') d.innerHTML = '<div style="position:absolute;left:274px;top:120px;width:1092px;height:616px;outline:4px dashed #f0f"></div><div style="position:absolute;right:274px;bottom:120px;width:420px;height:150px;background:rgba(255,0,0,.35)"></div>';
    else JSON.parse(art).forEach(z => { const s = document.createElement('div'); s.style.cssText = `position:absolute;left:0;right:0;top:${z.t}px;height:${z.h}px;background:rgba(255,0,0,.35)`; d.appendChild(s); });
    document.body.appendChild(d);
  }, art);
}

/* ---------- Rendern ---------- */
const browser = await chromium.launch();
const erzeugt = [];
async function render(datei, html, w, h, check){
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  writeFileSync(TMP, html);
  await page.goto('file://' + TMP, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.documentElement.dataset.ready === '1');
  /* Schutz: Text darf nirgends aus dem Rahmen laufen. */
  const ueberlauf = await page.evaluate(() => { const f = document.querySelector('.frame'); return f ? f.scrollHeight - f.clientHeight : 0; });
  if (ueberlauf > 0) throw new Error(`${datei}: Text läuft ${ueberlauf}px über`);
  mkdirSync(dirname(join(HERE, datei)), { recursive: true });
  await page.screenshot({ path: join(HERE, datei) });
  erzeugt.push(datei);
  if (CHECK && check){
    await overlay(page, check);
    const c = join(HERE, '.check', datei.replace(/\//g, '_'));
    mkdirSync(dirname(c), { recursive: true });
    await page.screenshot({ path: c });
  }
  await ctx.close();
}

for (const m of MOTIVE)
  for (const [k, fmt] of Object.entries(FORMATE))
    await render(`meta/${m.key}_${fmt.name}.png`, creative(m, fmt, k), fmt.w, fmt.h, k === '9x16' ? OVERLAY['9x16'] : null);
await render('facebook/profilbild_1080x1080.png', fbProfil(), 1080, 1080, 'profil');
await render('facebook/titelbild_1640x856.png', fbTitel(), 1640, 856, 'titel');

await browser.close();
rmSync(TMP, { force: true });
console.log(`${erzeugt.length} Dateien gerendert nach werbemittel/`);
erzeugt.forEach(d => console.log('  werbemittel/' + d));
