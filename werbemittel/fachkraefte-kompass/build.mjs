/* =====================================================================
   CREATIVE-GENERATOR · Absender FACHKRÄFTE KOMPASS
   Stelle: Monteur (m/w/d) Tribünen & Bühnen · Raum Karlsruhe
   ---------------------------------------------------------------------
   Die Anzeigen laufen im Namen von Fachkräfte Kompass – kein Logo und
   kein Name des Arbeitgebers, der Betrieb wird nur umschrieben
   („Tribünenbau-Fachbetrieb aus Karlsruhe“). Keine Lohnangaben.
   Bildmaterial: Tribünenfotos von der Firmenwebsite aus ../../bilder/
   (Foto-Seite-3b so beschnitten, dass das Gemeindewappen nicht im Bild ist).

   Design wie die übrigen Fachkräfte-Kompass-Creatives:
     - Nachtblau #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0
     - Plus Jakarta Sans, Headline 800
     - Original-Logo (logo-fachkraefte-kompass.svg, einfarbig, unverändert)
     - Bahn-Kreise, „Neuer Treffer“ mit Punkt, weiße Benefit-Karte,
       Haken-Fakten, runder Störer (Nachtblau, Hellblau-Ring)
   Jedes Motiv stapelt mehrere Gründe zur Bewerbung: Headline-Benefit,
   Störer-Benefit, Benefit-Karte und Haken-Fakten.

     node werbemittel/fachkraefte-kompass/build.mjs           alles rendern
     node werbemittel/fachkraefte-kompass/build.mjs --check   + Safe-Zone-Vorschau
                                                              in .check/ (nicht im Repo)
   ===================================================================== */

import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import { readFileSync, existsSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE  = dirname(fileURLToPath(import.meta.url));
const ROOT  = join(HERE, '..', '..');
const META  = join(HERE, 'meta');
const TMP   = join(HERE, '.render.html');
const CHECK = process.argv.includes('--check');
const CHECK_DIR = join(HERE, '.check');

/* ---------- Marke ---------- */
const FK = {
  nacht: '#0F1B2D', blau: '#2B59C3', hellblau: '#7FA2F0', hellblauTxt: '#A9C0F6',
  blauHell: '#C9D8FA', text2: '#4A5568', weiss: '#FFFFFF'
};
const FONT = `@font-face{font-family:'Plus Jakarta Sans';font-weight:400 800;font-display:block;src:url(data:font/woff2;base64,${readFileSync(join(HERE, 'fonts', 'plus-jakarta-sans-var.woff2')).toString('base64')}) format('woff2')}`;
const LOGO_SVG = readFileSync(join(HERE, 'logo-fachkraefte-kompass.svg'), 'utf8').replace(/<!--.*?-->\s*/s, '').replace('<svg ', '<svg class="logo" ');
const LOGO_RATIO = 9674 / 990;

function bild(name){
  if (!existsSync(join(ROOT, 'bilder', name))) throw new Error(`Bild fehlt: ${name}`);
  return '../../bilder/' + encodeURIComponent(name);
}

/* ---------- Icons ---------- */
const ICON = {
  geschenk: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C9 3 12 8 12 8s3-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  transporter: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  orden:  '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  haken:  '<path d="M20 6 9 17l-5-5"/>',
  pfeil:  '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
};
const svg = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</svg>`;
const HAKEN_KREIS = `<svg class="hk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>`;

/* ---------- Motive ----------
   Hochformat-Aufbau: Foto randlos über die volle Breite von oben, darauf
   nur das Logo. Unten schwebt die Text-Karte (Stelle + Botschaft + CTA);
   direkt darüber links die weiße Benefit-Karte, rechts der Störer.
   pos/size je Format: Bildausschnitt (size leer = cover). */
const JOB = 'Tribünen-Monteur <span class="mwd">(m/w/d)</span>';
const ORT = 'Raum Karlsruhe';
const MOTIVE = [
  {
    datei: '01-jede-ueberstunde-bezahlt', theme: 'nacht',
    /* Wappen sitzt oben links im Original – durch Zoom + Ausschnitt unten aus dem Bild */
    foto: 'Foto-Seite-3b.jpg',
    pos:  { '4x5': '0% 100%', '9x16': '8% 100%', quer: '0% 100%' },
    size: { '4x5': '168% auto', '9x16': 'auto 140%', quer: 'auto 140%' },
    karte: { icon: 'geschenk', titel: 'Weihnachtsgeld', text: 'zusätzlich zum Lohn' },
    stoerer: { b: 'Extra-<br>Prämie', small: 'vom Umsatz' },
    head: 'Jede Überstunde<br><span class="hl">wird bezahlt.</span>',
    sub: 'Lange Touren lohnen sich: Bei einem Tribünenbau-Fachbetrieb aus Karlsruhe zählt jede Stunde.',
    fakten: ['Montagefahrzeug', 'Hotel nach Wahl', 'Quereinstieg']
  },
  {
    datei: '02-dein-hotel-deine-wahl', theme: 'blau',
    foto: 'Foto-Seite-6b.jpg',
    pos:  { '4x5': '40% 60%', '9x16': '42% 60%', quer: '42% 60%' },
    karte: { icon: 'transporter', titel: 'Montagefahrzeug', text: 'wird dir gestellt' },
    stoerer: { b: 'Über-<br>stunden', small: 'alle bezahlt' },
    head: 'Dein Hotel.<br><span class="hl">Deine Wahl.</span>',
    sub: 'Wo du unterwegs übernachtest, suchst du selbst aus – das&nbsp;Budget wird gestellt.',
    fakten: ['Weihnachtsgeld', 'Umsatzprämie', 'Klarer Tourenplan']
  },
  {
    datei: '03-das-bekommst-du', theme: 'nacht',
    foto: 'Foto-Seite-5.jpg',
    pos:  { '4x5': '40% 50%', '9x16': '40% 50%', quer: '38% 50%' },
    karte: { icon: 'orden', titel: 'Über 40 Jahre Tribünenbau', text: 'mehr als 3.000 Hallen ausgestattet' },
    stoerer: { b: 'Quer-<br>einstieg', small: 'möglich' },
    head: '<span class="hl">Das bekommst du:</span>',
    liste: ['Überstunden bezahlt', 'Weihnachtsgeld', 'Umsatzprämie', 'Hotel nach Wahl', 'Montagefahrzeug', 'Klarer Tourenplan']
  }
];

/* ---------- Formate ----------
   9:16: oben 250 px / unten 330 px überdecken Stories/Reels – dort nur
   Foto bzw. Fläche, kein Text. In Reels liegt das Overlay (Profil, Caption,
   Button) zusätzlich ab ca. y 1250: Stelle und Headline enden darüber,
   darunter nur Unterzeile, Fakten und CTA. */
const FORMATE = {
  '4x5':  { w:1080, h:1350, suffix:'4x5_1080x1350',  rand:36, oben:40,  unten:36,  logoH:34, headPx:82, jobPx:46, subPx:28, faktPx:24, ctaPx:29, listePx:26, pad:44, karteTitel:23, stoerer:236, mitSub:false, fotoMinTop:560 },
  '9x16': { w:1080, h:1920, suffix:'9x16_1080x1920', rand:36, oben:272, unten:330, logoH:38, headPx:84, jobPx:48, subPx:30, faktPx:26, ctaPx:31, listePx:28, pad:48, karteTitel:25, stoerer:256, mitSub:true,  fotoMinTop:820, reels:1250 },
  /* Querformat 1,91 : 1 für Facebook- und Instagram-Feed: Text links, Foto randlos rechts */
  'quer': { w:1920, h:1005, suffix:'quer_1920x1005', quer:true, fotoBreite:1000, padX:80, padY:64, rand:80, oben:64, unten:64, logoH:40, headPx:100, jobPx:48, subPx:28, faktPx:24, ctaPx:29, listePx:26, pad:50, karteTitel:24, stoerer:250, mitSub:true }
};

/* ---------- Template ---------- */
function creativeHtml(m, fk, f, headPx){
  const blau = m.theme === 'blau';
  const T = blau
    ? { bg: FK.blau, hl: FK.nacht, sub: '#E4EBFB', label: FK.weiss, rand: 'rgba(255,255,255,.28)', bahnen: 'rgba(255,255,255,.16)',
        ctaBg: FK.weiss, ctaTxt: FK.blau, faktIcon: FK.weiss, fakt: FK.weiss, mwd: FK.blauHell }
    : { bg: FK.nacht, hl: FK.hellblau, sub: '#D3DBE8', label: FK.hellblauTxt, rand: 'rgba(127,162,240,.35)', bahnen: 'rgba(127,162,240,.2)',
        ctaBg: FK.hellblau, ctaTxt: FK.nacht, faktIcon: FK.hellblau, fakt: '#C9D3E3', mwd: FK.hellblauTxt };
  const S = f.stoerer;
  const size = (m.size && m.size[fk]) || 'cover';

  const karte  = `<div class="karte"><span class="k-icon">${svg(m.karte.icon)}</span><span class="k-text"><strong>${m.karte.titel}</strong><span>${m.karte.text}</span></span></div>`;
  const fakten = m.fakten ? `<div class="fakten">${m.fakten.map(x => `<span>${HAKEN_KREIS}${x}</span>`).join('')}</div>` : '';
  const liste  = m.liste ? `<ol class="liste">${m.liste.map(x => `<li><span class="nr">${svg('haken')}</span><span>${x}</span></li>`).join('')}</ol>` : '';
  /* Begriffe mit Bindestrich nicht umbrechen */
  const sub    = f.mitSub && m.sub ? `<p class="sub">${m.sub.replace(/(Tribünenbau-Fachbetrieb)/g, '<span class="nw">$1</span>')}</p>` : '';

  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONT}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.w}px;height:${f.h}px}
body{font-family:'Plus Jakarta Sans',sans-serif;color:${FK.weiss};background:${T.bg};position:relative;overflow:hidden}
.bahnen2{position:absolute;width:${Math.round(f.w*1.1)}px;height:${Math.round(f.w*1.1)}px;left:-${Math.round(f.w*.6)}px;bottom:-${Math.round(f.w*.62)}px;color:${T.bahnen};z-index:0}

/* Foto randlos, volle Breite, von oben bis hinter die Text-Karte */
.foto{position:absolute;left:0;right:0;top:0;height:900px;z-index:1;
  background:url('${bild(m.foto)}') ${m.pos[fk]}/${size} no-repeat;
  filter:brightness(${m.hell || 1.04}) saturate(1.08) contrast(1.04)}

.logo-pill{position:absolute;z-index:4;left:${f.rand}px;top:${f.oben}px;background:${FK.nacht};border-radius:16px;
  padding:${Math.round(f.logoH*.5)}px ${Math.round(f.logoH*.72)}px;box-shadow:0 18px 40px -18px rgba(0,0,0,.55)}
.logo{display:block;height:${f.logoH}px;width:${Math.round(f.logoH*LOGO_RATIO)}px;color:#fff}

.karte{position:absolute;z-index:4;left:${f.rand + 20}px;top:0;display:flex;gap:16px;align-items:center;background:#fff;color:${FK.nacht};
  padding:16px 26px 16px 16px;border-radius:18px;box-shadow:0 24px 50px -18px rgba(0,0,0,.5)}
.k-icon{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:14px;background:${FK.blau};color:#fff}
.k-icon svg{width:29px;height:29px}
.k-text{display:flex;flex-direction:column;line-height:1.25}
.k-text strong{font-size:${f.karteTitel}px;font-weight:800;white-space:nowrap}
.k-text span{font-size:${Math.round(f.karteTitel*.76)}px;color:${FK.text2};font-weight:500;white-space:nowrap}

.stoerer{position:absolute;z-index:5;right:${f.rand - 10}px;top:0;width:${S}px;height:${S}px;border-radius:50%;
  background:${FK.nacht};color:#fff;border:${Math.round(S*.018)}px solid ${FK.hellblau};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  box-shadow:0 0 0 ${Math.round(S*.04)}px rgba(127,162,240,.3),0 30px 60px -22px rgba(0,0,0,.65)}
.stoerer b{font-weight:800;font-size:${Math.round(S*.19)}px;line-height:.98;letter-spacing:-.04em}
.stoerer small{margin-top:${Math.round(S*.05)}px;font-weight:800;font-size:${Math.round(S*.088)}px;letter-spacing:.02em;white-space:nowrap;
  background:${FK.hellblau};color:${FK.nacht};padding:${Math.round(S*.024)}px ${Math.round(S*.065)}px;border-radius:999px}

/* Text-Karte */
.panel{position:absolute;z-index:3;left:${f.rand}px;right:${f.rand}px;bottom:${f.unten}px;background:${T.bg};border:1.5px solid ${T.rand};
  border-radius:34px;padding:${f.pad}px ${f.pad}px ${f.pad}px;overflow:hidden;box-shadow:0 40px 90px -30px rgba(0,0,0,.55)}
.panel > *{position:relative;z-index:1}
.panel .bahnen{position:absolute;z-index:0;width:700px;height:700px;right:-300px;top:-330px;color:${T.bahnen}}
.panel .bahnen .p{fill:${blau ? FK.weiss : FK.hellblau}}
.treffer{display:flex;align-items:center;gap:12px;font-weight:800;font-size:${Math.round(f.faktPx*.8)}px;letter-spacing:.1em;text-transform:uppercase;color:${T.label}}
.punkt{width:13px;height:13px;border-radius:50%;background:${blau ? FK.weiss : FK.hellblau};box-shadow:0 0 0 6px ${blau ? 'rgba(255,255,255,.22)' : 'rgba(127,162,240,.25)'};flex:none}
.job{margin-top:${Math.round(f.pad*.36)}px;font-weight:800;font-size:${f.jobPx}px;line-height:1.08;letter-spacing:-.03em;white-space:nowrap}
.job .mwd{font-size:.6em;font-weight:700;letter-spacing:-.01em;color:${T.mwd}}
/* Großbuchstaben mit Umlaut in der ersten Headline-Zeile: Abstand, damit die Punkte die Stellenzeile nicht berühren */
h1{margin-top:calc(${Math.round(f.pad*.16)}px + ${/[ÄÖÜ]/.test(m.head.split('<br>')[0].replace(/<[^>]+>/g, '')) ? '.12em' : '0px'});font-weight:800;font-size:${headPx}px;line-height:1.02;letter-spacing:-.035em}
h1 .hl{color:${T.hl}}
.nw{white-space:nowrap}
.sub{margin-top:${Math.round(f.pad*.4)}px;font-weight:500;font-size:${f.subPx}px;line-height:1.4;color:${T.sub}}
.fakten{display:flex;flex-wrap:wrap;gap:10px 26px;margin-top:${Math.round(f.pad*.5)}px;font-weight:600;font-size:${f.faktPx}px;color:${T.fakt}}
.fakten span{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}
.hk{width:${f.faktPx+6}px;height:${f.faktPx+6}px;color:${T.faktIcon};flex:none}
.liste{list-style:none;margin-top:${Math.round(f.pad*.45)}px;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px}
.liste li{display:grid;grid-template-columns:${f.listePx+14}px minmax(0,1fr);gap:14px;align-items:center;padding:7px 0;font-weight:700;font-size:${f.listePx}px;line-height:1.25;white-space:nowrap}
.nr{display:grid;place-items:center;width:${f.listePx+14}px;height:${f.listePx+14}px;border-radius:50%;background:#fff;color:${FK.blau}}
.nr svg{width:${Math.round(f.listePx*.75)}px;height:${Math.round(f.listePx*.75)}px;stroke-width:3}
.fuss{margin-top:${Math.round(f.pad*.62)}px;display:flex;align-items:center;gap:24px}
.cta{display:inline-flex;align-items:center;gap:16px;background:${T.ctaBg};color:${T.ctaTxt};font-weight:800;font-size:${f.ctaPx}px;letter-spacing:-.01em;
  padding:24px 36px;border-radius:18px;box-shadow:0 18px 40px -16px ${blau ? 'rgba(0,0,0,.45)' : 'rgba(127,162,240,.55)'}}
.cta svg{width:${f.ctaPx+2}px;height:${f.ctaPx+2}px;stroke-width:2.6}
.notiz{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:${f.faktPx}px;color:${T.fakt}}
${f.quer ? `/* Querformat: Foto randlos rechts über die volle Höhe, Text links direkt auf der Fläche */
.foto{left:auto;right:0;bottom:0;height:auto;width:${f.fotoBreite}px}
.logo-pill{left:${f.padX}px;top:${f.padY}px;background:none;padding:0;box-shadow:none;border-radius:0}
.panel{left:${f.padX}px;right:auto;bottom:${f.padY}px;width:${f.w - f.fotoBreite - f.padX - 56}px;background:none;border:0;border-radius:0;padding:0;overflow:visible;box-shadow:none}
.panel .bahnen{display:none}
.bahnen-q{position:absolute;z-index:0;width:1100px;height:1100px;left:${f.w - f.fotoBreite - 760}px;top:-560px;color:${T.bahnen}}
.karte{left:${f.w - f.fotoBreite + 44}px;top:auto;bottom:${f.padY}px}
.stoerer{right:auto;left:${f.w - f.fotoBreite - Math.round(S*.4)}px;top:${f.padY - 10}px}` : ''}
</style></head><body>
${f.quer ? '<svg class="bahnen-q" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="400" cy="400" r="170"/><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g></svg>' : ''}
<svg class="bahnen2" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g></svg>
<div class="foto"></div>
<div class="logo-pill">${LOGO_SVG}</div>
${karte}
<div class="stoerer"><b>${m.stoerer.b}</b><small>${m.stoerer.small}</small></div>
<div class="panel">
  <svg class="bahnen" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="400" cy="400" r="170"/><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g><circle class="p" cx="139" cy="470" r="9"/></svg>
  <div class="treffer"><span class="punkt"></span>Neuer Treffer · ${ORT}</div>
  <div class="job">${JOB}</div>
  <h1>${m.head}</h1>${sub}${liste}${fakten}
  <div class="fuss"><div class="cta">In 60 Sek. bewerben${svg('pfeil')}</div><div class="notiz">${HAKEN_KREIS}Ohne Lebenslauf</div></div>
</div>
</body></html>`;
}

/* ---------- Rendern ---------- */
/* Sicherheitsnetz: keine Lohnbeträge und kein Firmenname in den Motiven */
const VERBOTEN = /€|euro|\b\d+\s*(?:€|eur)\b|stundenlohn|maier|mmm\b/i;
for (const m of MOTIVE) {
  const text = JSON.stringify(m);
  if (VERBOTEN.test(text.replace(/"foto":"[^"]*"/, ''))) throw new Error(`Verbotener Inhalt in ${m.datei}`);
}

mkdirSync(META, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
if (CHECK) mkdirSync(CHECK_DIR, { recursive: true });
let fehler = 0;

async function laden(html, w, h){
  if (html.includes('undefined')) throw new Error('"undefined" im HTML');
  writeFileSync(TMP, html);
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + TMP);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(120);
}

for (const m of MOTIVE) for (const [fk, f] of Object.entries(FORMATE)) {
  const name = `${m.datei}_${f.suffix}.png`;
  let r, headPx = f.headPx;
  /* Headline so groß wie möglich: verkleinern, bis alles sauber passt. */
  for (;;) {
    await laden(creativeHtml(m, fk, f, headPx), f.w, f.h);
    r = await page.evaluate(({ reels, fotoMinTop, quer }) => {
      const $ = s => document.querySelector(s), box = s => $(s).getBoundingClientRect();
      const h1El = $('h1'), rng = document.createRange(); rng.selectNodeContents(h1El);
      const h1Zeilen = new Set([...rng.getClientRects()].filter(b => b.width > 2).map(b => Math.round(b.top / 10))).size;
      const umbruch = h1Zeilen > h1El.querySelectorAll('br').length + 1;
      if (quer) {
        /* Textblock mittig zwischen Logo und Unterkante */
        const lg = box('.logo-pill'), p0 = box('.panel'), unten = parseFloat(getComputedStyle($('.panel')).bottom);
        const frei = (innerHeight - unten) - (lg.bottom + 44) - p0.height;
        if (frei > 0) $('.panel').style.bottom = Math.round(unten + frei / 2) + 'px';
        const panel = box('.panel'), logo = box('.logo-pill'), stoerer = box('.stoerer'), h1 = box('h1'), karte = box('.karte');
        const zeilen = [...document.querySelectorAll('.treffer, .job, h1, .sub, .fakten span, .liste li, .fuss > *')].flatMap(e => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()]; });
        const breit = zeilen.some(b => b.right > panel.right + 1) || [...document.querySelectorAll('.fuss > *, .fakten span, .liste li')].some(e => e.getBoundingClientRect().right > panel.right + 1);
        const stoererUeber = zeilen.some(b => b.right > stoerer.left + 10 && b.top < stoerer.bottom - 10 && b.bottom > stoerer.top);
        return { panelTop: Math.round(panel.top), h1unten: Math.round(h1.bottom), breit: breit || umbruch, stoererUeber, karteKollision: karte.right > innerWidth - 20,
                 zuHoch: panel.top < logo.bottom + 44, reelsZuTief: false, font: document.fonts.check('800 20px "Plus Jakarta Sans"') };
      }
      /* Reels: Text-Karte so weit anheben, dass die Headline über dem Overlay endet */
      if (reels) {
        const ueber = $('h1').getBoundingClientRect().bottom - (reels - 10);
        if (ueber > 0) $('.panel').style.bottom = (parseFloat(getComputedStyle($('.panel')).bottom) + ueber) + 'px';
      }
      const panel = box('.panel');
      /* Foto endet 140 px hinter der Oberkante der Text-Karte */
      $('.foto').style.height = Math.round(panel.top + 140) + 'px';
      /* Benefit-Karte links und Störer rechts sitzen direkt über der Text-Karte */
      const k = $('.karte'); k.style.top = Math.round(panel.top - k.offsetHeight - 24) + 'px';
      const st = $('.stoerer'); st.style.top = Math.round(panel.top - st.offsetHeight * .72) + 'px';
      const logo = box('.logo-pill'), karte = box('.karte'), stoerer = box('.stoerer'), h1 = box('h1');
      const innenRechts = panel.right - 40;
      const breit = [...document.querySelectorAll('.panel *')].filter(e => !e.closest('svg') || e.classList.contains('hk')).some(e => e.getBoundingClientRect().right > innenRechts + 1);
      /* tatsächliche Textzeilen (nicht die Blockbreite) gegen den Störer prüfen */
      const zeilen = [...document.querySelectorAll('.treffer, .job, h1, .sub')].flatMap(e => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()]; });
      const stoererUeber = zeilen.some(b => b.right > stoerer.left + 10 && b.top < stoerer.bottom - 10 && b.bottom > stoerer.top);
      const karteKollision = karte.right > stoerer.left - 10 || karte.top < logo.bottom + 30;
      return { panelTop: Math.round(panel.top), h1unten: Math.round(h1.bottom), breit: breit || umbruch, stoererUeber, karteKollision,
               zuHoch: panel.top < fotoMinTop, reelsZuTief: reels ? h1.bottom > reels : false,
               font: document.fonts.check('800 20px "Plus Jakarta Sans"') };
    }, { reels: f.reels || 0, fotoMinTop: f.fotoMinTop || 0, quer: !!f.quer });
    if ((r.breit || r.zuHoch || r.reelsZuTief || r.stoererUeber) && headPx > 58) { headPx -= 2; continue; }
    break;
  }
  /* Störer: Text muss in den Kreis passen */
  const stoererOk = await page.evaluate(() => {
    const s = document.querySelector('.stoerer').getBoundingClientRect();
    return [...document.querySelectorAll('.stoerer b, .stoerer small')].every(e => { const b = e.getBoundingClientRect(); return b.left >= s.left + 12 && b.right <= s.right - 12; });
  });
  if (r.breit || r.zuHoch || r.reelsZuTief || r.stoererUeber || r.karteKollision || !r.font || !stoererOk) {
    console.error(`✗ ${name}: zu breit ${r.breit} · Karte zu hoch ${r.zuHoch} (Oberkante ${r.panelTop}) · Headline im Reels-Overlay ${r.reelsZuTief} (y ${r.h1unten}) · Störer über Text ${r.stoererUeber} · Karten-Kollision ${r.karteKollision} · Störer-Text passt ${stoererOk} · Schrift ${r.font}`);
    fehler++;
  }
  await page.screenshot({ path: join(META, name) });
  console.log(`✓ meta/${name}  Headline ${headPx}px · Text-Oberkante y ${r.panelTop}`);
  if (CHECK && fk === '9x16') {
    await page.evaluate(() => {
      const z = css => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;right:0;z-index:99;background:rgba(255,0,0,.28);' + css; document.body.appendChild(d); };
      z('top:0;height:250px'); z('bottom:0;height:330px');
      const l = document.createElement('div'); l.style.cssText = 'position:absolute;left:0;right:0;top:1250px;border-top:3px dashed red;z-index:99'; document.body.appendChild(l);
    });
    await page.screenshot({ path: join(CHECK_DIR, name) });
  }
}

await browser.close();
rmSync(TMP, { force: true });
if (fehler) { console.error(`\n${fehler} Datei(en) mit Layout-Fehler.`); process.exit(1); }
console.log('\nFertig.');
