// Páginas públicas: catálogo de cada vendedor (o de la empresa) y página del auto (QR)
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'https://renueva-weld.vercel.app';
const OUT = 'cap3'; fs.mkdirSync(OUT, { recursive: true });
const REN = { a2: ['Toyota Hilux 2021', 'Toyota', 'Hilux', 'Gris'], a4: ['Toyota RAV4 2020', 'Toyota', 'RAV4', 'Plata'], a6: ['Land Rover Evoque 2019', 'Land Rover', 'Evoque', 'Blanco'], a7: ['Audi A4 2022', 'Audi', 'A4', 'Azul'], a9: ['Jeep Wrangler 2018', 'Jeep', 'Wrangler', 'Rojo'], a5: ['Audi A3 2019', 'Audi', 'A3', 'Gris'], a8: ['BMW Serie 3 2020', 'BMW', 'Serie 3', 'Azul'] };
const FOTO = { a7: 'a10' };
(async () => {
  const b = await chromium.launch();
  // 1) datos desde la demo de la app
  const c0 = await b.newContext(); const p0 = await c0.newPage(); await p0.goto('http://localhost:4198/'); await p0.waitForTimeout(800);
  const demo = await p0.evaluate(() => window.__eval(`({ logo: DEMO_LOGO, stock: STOCK.filter(i => i.w === 'auto' && ['disponible','reservado'].includes(i.estado)).map(i => ({ id: i.id, nombre: i.nombre, precio: i.precio, estado: i.estado, ingreso: i.ingreso, specs: i.specs })), eq: EQUIPO.filter(e => e.w === 'auto') })`));
  await c0.close();
  const items = demo.stock.filter(i => fs.existsSync(`photos/${FOTO[i.id] || i.id}-0.jpg`)).map(i => { const r = REN[i.id]; const sp = { ...i.specs }; let n = i.nombre; if (r) { n = r[0]; sp.marca = r[1]; sp.modelo = r[2]; sp.color = r[3]; } const f = FOTO[i.id] || i.id; return { id: i.id, w: 'auto', nombre: n, precio: i.precio, op: null, estado: i.estado === 'reservado' ? 'reservado' : 'disponible', specs: { marca: sp.marca, modelo: sp.modelo, anio: sp.anio, km: sp.km, color: sp.color, tipo: sp.tipo, transmision: sp.transmision || 'Automática', combustible: sp.combustible || 'Bencina' }, ingreso: i.ingreso, foto: `${BASE}/fotos/${f}-0.jpg`, fotos: [0, 1, 2].map(k => `${BASE}/fotos/${f}-${k}.jpg`), dis: false, nf: 3 }; });
  const org = { nombre: 'Automotora Los Andes', logo: demo.logo, accent: '#FF3B30' };
  const contactoDe = v => { const e = demo.eq.find(x => x.id === v); return e ? [{ nombre: e.nombre, fono: e.fono, foto: null }, 'vendedor'] : [{ nombre: 'Automotora Los Andes', fono: '+56 2 2345 6789', foto: null }, 'empresa']; };
  const mk = async (h = 844) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: h }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
    await ctx.route(BASE + '/**', async r => {
      const u = new URL(r.request().url()); let path = u.pathname;
      if (path.startsWith('/fotos/')) return r.fulfill({ status: 200, contentType: 'image/jpeg', body: fs.readFileSync('photos/' + path.slice(7)) });
      if (path.startsWith('/c/')) path = '/catalogo.html'; else if (path === '/v') path = '/ficha.html';
      const x = await fetch('http://localhost:4199' + path); r.fulfill({ status: x.status, headers: { 'content-type': x.headers.get('content-type') || 'text/plain' }, body: Buffer.from(await x.arrayBuffer()) });
    });
    await ctx.route('https://demo.supabase.co/**', async r => {
      const u = new URL(r.request().url()), v = u.searchParams.get('v') || '', i = u.searchParams.get('i');
      if (u.pathname.endsWith('/catalogo')) {
        const [contacto, quien] = contactoDe(v);
        if (i) { const it = items.find(x => x.id === i); return r.fulfill({ json: { item: { ...it, notas: 'Único dueño, mantenciones al día en la marca. Recibimos tu auto en parte de pago.' }, vend: contacto } }); }
        return r.fulfill({ json: { org, w: 'auto', contacto, quien, fin: { pie: 30, tasa: 1.6, plazo: 48 }, hero: { id: 'a2', foto: `${BASE}/fotos/a2-0.jpg` }, pp: true, diseno: false, items: items.map(({ fotos, ...x }) => x) } });
      }
      if (u.pathname.endsWith('/ficha')) { const it = items.find(x => x.id === i) || items[0]; const e = demo.eq[0];
        return r.fulfill({ json: { org: { ...org, mundo: 'Autos' }, item: { w: 'auto', nombre: it.nombre, sku: null, precio: it.precio, op: null, estado: it.estado, specs: it.specs, fotos: it.fotos, notas: 'Único dueño, mantenciones al día en la marca. Recibimos tu auto en parte de pago.' }, vend: { nombre: e.nombre, fono: e.fono, foto: null }, cat: 'losandes' } }); }
      r.fulfill({ status: 404, json: { error: 'no' } });
    });
    const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message)); return p;
  };
  const shot = async (p, n, w = 1400) => { await p.waitForTimeout(w); await p.screenshot({ path: `${OUT}/${n}.png` }); console.log('ok', n); };
  const vend = demo.eq[0].id; const BOX = {};
  const tarjeta = async (p, n) => { BOX[n] = await p.evaluate(() => { let mejor = null; for (const el of [...document.querySelectorAll('body *')].reverse()) { const t = (el.textContent || ''); if (el.children.length && /^(Te atiende|Atención directa)/.test((el.innerText || '').trim())) { let c = el; for (let k = 0; k < 6 && c; k++) { if (/WhatsApp/.test(c.innerText || '')) { const r = c.getBoundingClientRect(); return [r.left - 6, r.top - 6, r.width + 12, r.height + 12].map(Math.round); } c = c.parentElement; } } } return null; }); };
  let p = await mk(); await p.goto(`${BASE}/c/losandes?v=${vend}`); await shot(p, 'cat-vend', 2200); await tarjeta(p, 'cat-vend');
  await p.evaluate(() => window.scrollTo(0, 700)); await shot(p, 'cat-vend-2', 900);
  await p.goto(`${BASE}/c/losandes?v=${vend}#i=a2`); await shot(p, 'cat-det', 2200);
  await p.context().close();
  p = await mk(2600); await p.goto(`${BASE}/c/losandes?v=${vend}`); await shot(p, 'cat-vend-l', 2400); await p.context().close();
  p = await mk(); await p.goto(`${BASE}/c/losandes?v=emp`); await shot(p, 'cat-emp', 2200); await tarjeta(p, 'cat-emp'); await p.context().close();
  p = await mk(); await p.goto(`${BASE}/v?o=org1&i=a4`); await shot(p, 'qr-ficha', 2200); await p.context().close();
  p = await mk(2200); await p.goto(`${BASE}/v?o=org1&i=a4`); await shot(p, 'qr-ficha-l', 2400); await p.context().close();
  fs.writeFileSync(`${OUT}/boxes.json`, JSON.stringify(BOX)); console.log(JSON.stringify(BOX));
  await b.close(); console.log('LISTO');
})();
