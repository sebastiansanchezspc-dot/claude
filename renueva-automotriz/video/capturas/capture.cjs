const { chromium } = require('playwright'); const fs = require('fs');
const AUT = JSON.parse(fs.readFileSync('autos.json'));
const du = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
(async () => {
  const b = await chromium.launch();
  const mk = async (h = 844) => { const ctx = await b.newContext({ viewport: { width: 390, height: h }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
    await ctx.route('https://renueva-weld.vercel.app/**', async r => { try { const u = new URL(r.request().url()); const x = await fetch('http://localhost:4192' + u.pathname); r.fulfill({ status: x.status, headers: { 'content-type': x.headers.get('content-type') || 'text/plain' }, body: Buffer.from(await x.arrayBuffer()) }); } catch (e) { r.abort(); } });
    const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message)); p.ev = s => p.evaluate(x => window.__eval(x), s); return p; };
  const fotos = {}; for (const id of Object.keys(AUT)) fotos[id] = [0, 1, 2].map(v => du(`photos/${id}-${v}.jpg`));
  const boot = async (p, h) => {
    await p.goto('https://renueva-weld.vercel.app/'); await p.waitForTimeout(900);
    await p.evaluate(F => window.__eval(`(()=>{const F=${JSON.stringify(F)};STOCK.forEach(i=>{if(F[i.id])i.fotos=F[i.id]});const R={a2:['Toyota Hilux 2021','Toyota','Hilux'],a3:['Ford Focus 2018','Ford','Focus'],a4:['Toyota RAV4 2020','Toyota','RAV4'],a6:['Land Rover Evoque 2019','Land Rover','Evoque'],a9:['Jeep Wrangler 2018','Jeep','Wrangler']};STOCK.forEach(i=>{const r=R[i.id];if(r){i.nombre=r[0];i.specs.marca=r[1];i.specs.modelo=r[2];i.specs.color=({a2:'Gris',a3:'Gris',a4:'Plata',a6:'Blanco',a9:'Rojo'})[i.id]}});})()`), fotos);
    await p.ev("enterWorld('auto',200,400)"); await p.waitForTimeout(900); await p.ev("setAccent('#FF3B30');PREFS.accent.auto='#FF3B30'"); await p.waitForTimeout(700);
  };
  const shot = async (p, name) => { await p.waitForTimeout(900); await p.screenshot({ path: `cap/${name}.png` }); };
  // lobby
  let p = await mk(); await p.goto('https://renueva-weld.vercel.app/'); await p.waitForTimeout(1600); await shot(p, 'lobby');
  // pantallas largas (viewport alto)
  for (const [tab, name] of [['panel', 'panel'], ['stock', 'stock'], ['ventas', 'ventas'], ['caja', 'caja'], ['equipo', 'equipo']]) {
    const q = await mk(2100); await boot(q, 2100); await q.ev(`go('${tab}',true,true)`); await shot(q, name); await q.context().close(); }
  // panel corto (a tamaño iPhone)
  p = await mk(); await boot(p); await shot(p, 'panel-s');
  await p.ev("go('stock',true,true)"); await shot(p, 'stock-s');
  // ficha del auto
  const sheets = [["openItem('a2')", 'item'], ["openMercado('a2')", 'mercado'], ["openPropuesta('a4')", 'propuesta'], ["openNuevoItem()", 'nuevo'], ["openNuevaVenta('a4')", 'nventa'], ["openActa && openActa('a6')", 'acta'], ["openCatLinea()", 'catalogo'], ["openAjustes()", 'ajustes'], ["openAlerts()", 'alertas'], ["openCierre && openCierre('a4')", 'cierre']];
  for (const [js, name] of sheets) { const q = await mk(); await boot(q); try { await q.ev(js); await shot(q, name); } catch (e) { console.log('fallo', name, e.message.slice(0, 80)); } await q.context().close(); }
  // ficha alta (scroll completo)
  const q2 = await mk(2400); await boot(q2, 2400); await q2.ev("openItem('a2')"); await shot(q2, 'item-l'); await q2.context().close();
  const q3 = await mk(2400); await boot(q3, 2400); await q3.ev("openMercado('a2')"); await shot(q3, 'mercado-l'); await q3.context().close();
  const q4 = await mk(2400); await boot(q4, 2400); await q4.ev("openPropuesta('a4')"); await shot(q4, 'propuesta-l'); await q4.context().close();
  await b.close(); console.log('ok');
})();
