// Captura la búsqueda real que abre la app (Toyota Hilux en Chileautos), sin anuncios,
// y guarda dónde está el precio de cada aviso para marcarlo exacto en el video.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'es-CL', userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  const p = await ctx.newPage();
  await p.goto('https://www.chileautos.cl/vehiculos/toyota/hilux/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(6000);
  const limpiar = () => p.evaluate(() => {
    document.querySelectorAll('iframe, ins, [id^="google_ads"], [id*="div-gpt"], [class*="advert" i], [class*="Advert"], [data-google-query-id], [class*="banner" i]').forEach(e => { const c = e.closest('div'); (c || e).style.display = 'none'; });
    document.querySelectorAll('[class*="cookie" i], [id*="cookie" i], [class*="consent" i]').forEach(e => e.style.display = 'none');
    for (const e of document.querySelectorAll('body *')) { const cs = getComputedStyle(e); if ((cs.position === 'fixed' || cs.position === 'sticky') && e.getBoundingClientRect().top > 500) e.style.display = 'none'; }
  });
  await limpiar(); await p.waitForTimeout(800); await limpiar();
  // avisos: tarjetas con un precio "$xx.xxx.xxx"
  for (let k = 0; k < 8; k++) { await p.evaluate(() => scrollBy(0, 1200)); await p.waitForTimeout(900); await limpiar(); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
  const todos = await p.evaluate(() => {
    const out = []; const seen = new Set();
    for (const el of document.querySelectorAll('body *')) {
      if (el.children.length) continue; const t = (el.textContent || '').trim();
      if (!/^\$\s?\d{1,3}(\.\d{3}){2}$/.test(t)) continue;
      let card = el; for (let k = 0; k < 8 && card; k++) { if ((card.innerText || '').match(/\d{4}\s+Toyota/i) && (card.innerText || '').match(/km/i)) break; card = card.parentElement; }
      if (!card || seen.has(card)) continue; seen.add(card);
      const tx = card.innerText; const anio = (tx.match(/(\d{4})\s+Toyota/i) || [])[1]; const km = (tx.match(/([\d.]+)\s*km/i) || [])[1];
      const r = el.getBoundingClientRect(); const cr = card.getBoundingClientRect();
      out.push({ precio: t.replace(/\s/g, ''), anio, km, py: r.top + scrollY, px: r.left, pw: r.width, ph: r.height, cy: cr.top + scrollY, ch: cr.height });
    }
    return out;
  });
  const num = x => Number(String(x || '').replace(/\D/g, ''));
  console.log('avisos', todos.length, todos.map(a => a.anio + ' ' + a.km + ' ' + a.precio).join(' | '));
  const avisos = todos.filter(a => num(a.anio) >= 2020 && num(a.anio) <= 2023 && num(a.km) <= 100000 && num(a.precio) >= 23000000).slice(0, 3);
  console.log('elegidos', JSON.stringify(avisos.map(a => [a.anio, a.km, a.precio])));
  fs.mkdirSync('web/shots', { recursive: true });
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600); await p.screenshot({ path: 'web/shots/ca-top.png' });
  const marcas = [];
  for (let i = 0; i < Math.min(3, avisos.length); i++) {
    const a = avisos[i]; const y = Math.max(0, a.cy - 120); await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(700); await limpiar();
    const r = await p.evaluate(t => { for (const el of document.querySelectorAll('body *')) { if (!el.children.length && (el.textContent || '').trim().replace(/\s/g, '') === t) { const q = el.getBoundingClientRect(); if (q.top > 0 && q.bottom < innerHeight) return [q.left, q.top, q.width, q.height]; } } return null; }, a.precio);
    await p.screenshot({ path: `web/shots/ca-${i + 1}.png` });
    marcas.push({ ...a, shot: `ca-${i + 1}`, box: r && [r[0] - 6, r[1] - 6, r[2] + 12, r[3] + 12] });
  }
  fs.writeFileSync('web/avisos.json', JSON.stringify(marcas, null, 1));
  await b.close(); console.log('LISTO');
})();
