// Capturas paso a paso de la app demo para el video de 2 minutos
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'https://renueva-weld.vercel.app/';
const OUT = 'cap2'; fs.mkdirSync(OUT, { recursive: true });
const du = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
const F = {}; for (let n = 1; n <= 12; n++) F['a' + n] = [0, 1, 2].map(v => du(`photos/a${n}-${v}.jpg`));
F.a7 = F.a10; // el Montero queda para el auto que se ingresa en vivo
const REN = "const R={a2:['Toyota Hilux 2021','Toyota','Hilux','Gris'],a3:['Ford Focus 2018','Ford','Focus','Gris'],a4:['Toyota RAV4 2020','Toyota','RAV4','Plata'],a6:['Land Rover Evoque 2019','Land Rover','Evoque','Blanco'],a7:['Audi A4 2022','Audi','A4','Azul'],a9:['Jeep Wrangler 2018','Jeep','Wrangler','Rojo'],a5:['Audi A3 2018','Audi','A3','Gris'],a8:['BMW Serie 3 2020','BMW','Serie 3','Azul']};STOCK.forEach(i=>{const r=R[i.id];if(r){i.nombre=r[0];i.specs.marca=r[1];i.specs.modelo=r[2];i.specs.color=r[3]}});";
(async () => {
  const b = await chromium.launch();
  const mk = async (h = 844) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: h }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
    await ctx.route(BASE + '**', async r => { try { const u = new URL(r.request().url()); const x = await fetch('http://localhost:4198' + u.pathname); r.fulfill({ status: x.status, headers: { 'content-type': x.headers.get('content-type') || 'text/plain' }, body: Buffer.from(await x.arrayBuffer()) }); } catch (e) { r.abort(); } });
    const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.clock.setFixedTime(new Date('2026-11-28T11:20:00'));
    p.ev = s => p.evaluate(x => window.__eval(x), s);
    await p.goto(BASE); await p.waitForTimeout(900);
    await p.ev("notify = () => {}; document.querySelectorAll('.notif').forEach(n => n.remove())");
    await p.evaluate(([F, REN]) => window.__eval(`(()=>{const F=${JSON.stringify(F)};STOCK.forEach(i=>{if(F[i.id])i.fotos=F[i.id]});${REN}})()`), [F, REN]);
    return p;
  };
  const entrar = async (p, w = 'auto') => { await p.ev(`enterWorld('${w}',200,400)`); await p.waitForTimeout(900); await p.ev("setAccent('#FF3B30');PREFS.accent.auto='#FF3B30'"); await p.waitForTimeout(700); };
  const shot = async (p, n, w = 700) => { await p.waitForTimeout(w); await p.screenshot({ path: `${OUT}/${n}.png` }); console.log('ok', n); };
  const SOLO = process.env.SOLO; const paso = async (n, fn) => { if (SOLO && SOLO !== n) return; try { await fn(); } catch (e) { console.log('FALLO', n, e.message.split('\n')[0]); } };
  const scrollTo = (p, sel, y) => p.evaluate(([s, y]) => { const e = document.querySelector(s); if (e) e.scrollTop = y; }, [sel, y]);

  let p;
  if (!process.env.SOLO) {
  p = await mk(); await shot(p, 'lobby', 1200);
  await entrar(p); await shot(p, 'panel-s');
  await p.context().close();
  for (const [tab, n] of [['panel', 'panel-l'], ['ventas', 'ventas-l'], ['caja', 'caja-l'], ['equipo', 'equipo-l'], ['stock', 'stock-l']]) {
    const q = await mk(2100); await entrar(q); await q.ev(`go('${tab}',true,true)`); await shot(q, n, 1200); await q.context().close();
  }
  }

  // ingresar un auto, paso a paso
  await paso('alta', async () => {
    p = await mk(); await entrar(p); await p.ev("go('stock',true,true)"); await shot(p, 'stock-s');
    await p.ev('openNuevoItem()'); await shot(p, 'alta0', 900);
    await p.setInputFiles('input[data-change=niFotos]', ['photos/a7-0.jpg', 'photos/a7-1.jpg', 'photos/a7-2.jpg']); await shot(p, 'alta1', 1200);
    const chip = async (k, v) => { const c = p.locator(`#sb [data-act=qFill][data-k=${k}][data-v="${v}"]`); if (await c.count()) await c.first().click(); else { await p.click(`#sb [data-act=qOtra][data-k=${k}]`); await p.waitForTimeout(250); await p.type(`#sb input.ni-f[data-k=${k}]`, v, { delay: 40 }); await p.dispatchEvent(`#sb input.ni-f[data-k=${k}]`, 'change'); } };
    await chip('marca', 'Mitsubishi'); await shot(p, 'alta2', 500);
    await chip('modelo', 'Montero Sport'); await shot(p, 'alta3', 500);
    await chip('anio', '2021'); await shot(p, 'alta4', 500);
    await p.click('#ni-s'); await p.type('#ni-s', 'LKTR', { delay: 30 }); await shot(p, 'alta5a', 400); await p.type('#ni-s', '82'); await p.click('#sb input.ni-f[data-k=km]'); await p.type('#sb input.ni-f[data-k=km]', '54000'); await shot(p, 'alta5', 400);
    await scrollTo(p, '#sb .sbody', 400); await p.click('#ni-p'); await p.type('#ni-p', '21990000'); await scrollTo(p, '#sb .sbody', 400); await shot(p, 'alta6a', 500); const c = await p.$('#ni-c'); if (c) { await p.click('#ni-c'); await p.type('#ni-c', '18500000'); } await scrollTo(p, '#sb .sbody', 400); await shot(p, 'alta6', 500);
    await p.click('#sb [data-act=saveItem]'); await shot(p, 'alta7', 700); await shot(p, 'alta8', 1400);
    await p.context().close();
  });

  // ficha y estudio de mercado
  await paso('ficha', async () => {
    p = await mk(); await entrar(p); await p.ev("openItem('a2')"); await shot(p, 'ficha0', 1000);
    const q = await mk(2400); await entrar(q); await q.ev("openItem('a2')"); await shot(q, 'ficha-l', 1200); await q.context().close();
    await p.ev("toast = () => {}"); await p.ev("openMercado('a2')"); await shot(p, 'mercado0', 1000);
    const avisos = [['26900000', '2021', '58000'], ['28500000', '2021', '49000'], ['27400000', '2020', '66000']];
    for (let i = 0; i < avisos.length; i++) { const [pr, an, km] = avisos[i]; await p.fill('#mk-p', ''); await p.type('#mk-p', pr); await p.fill('#mk-a', an); await p.fill('#mk-k', km); await p.click('[data-act=mkAdd]'); await shot(p, 'mercado' + (i + 1), 600); }
    await p.evaluate(() => { const s = [...document.querySelectorAll('.pbody')].pop(); if (s) s.scrollTop = s.scrollHeight; }); await shot(p, 'mercado4', 600);
    await p.context().close();
  });

  // clientes
  await paso('crm', async () => {
    p = await mk(); await entrar(p); await p.ev("openClientes('consultas')"); await shot(p, 'crm0', 1000);
    const lid = await p.ev("LEADS.filter(l=>l.w==='auto')[0] && LEADS.filter(l=>l.w==='auto')[0].id"); if (lid) { await p.ev(`openLead('${lid}')`); await shot(p, 'crm1', 1000); }
    const q = await mk(); await entrar(q); await q.ev('openNuevaConsulta()'); await shot(q, 'crm2', 900); await q.context().close();
    const r = await mk(); await entrar(r); await r.ev('openNuevoRecordatorio()'); await shot(r, 'crm3', 900); await r.context().close();
    const t = await mk(); await entrar(t); await t.ev("openClientes('clientes')"); await shot(t, 'crm4', 1000); await t.context().close();
    await p.context().close();
  });

  // publicaciones (editor)
  await paso('pub', async () => {
    p = await mk(); await entrar(p); await p.ev("openPublicar('a4')"); await shot(p, 'ed-post', 2600);
    for (const k of ['ficha', 'oferta', 'premium']) { await p.click(`[data-act=pubTpl][data-k=${k}]`); await shot(p, 'ed-' + k, 1400); }
    await p.click('[data-act=pubTpl][data-k=vitrina]'); await p.click('[data-act=pubFmt][data-k=story]'); await shot(p, 'ed-story', 1500);
    await p.click('[data-act=pubFmt][data-k=hoja]'); await shot(p, 'ed-hoja', 1500);
    await p.click('[data-act=pubFmt][data-k=vidrio]'); await shot(p, 'ed-vidrio', 1500);
    await p.context().close();
  });

  // cotización, venta, caja y cierre
  await paso('ventas', async () => {
    p = await mk(); await entrar(p); await p.ev("openPropuesta('a4')"); await shot(p, 'prop0', 1500);
    const q = await mk(2600); await entrar(q); await q.ev("openPropuesta('a4')"); await shot(q, 'prop-l', 1800); await q.context().close();
    const v = await mk(); await entrar(v); await v.ev("openNuevaVenta('a4')"); await shot(v, 'venta0', 900); await v.context().close();
    const c = await mk(2600); await entrar(c); await c.ev('openCierre()'); await shot(c, 'cierre-l', 1500); await c.context().close();
    const r = await mk(); await entrar(r); await r.ev('openResultado()'); await shot(r, 'resultado', 1200); await r.context().close();
    await p.context().close();
  });

  // equipo, catálogo, alertas y otros mundos
  await paso('resto', async () => {
    p = await mk(); await entrar(p);
    const vid = await p.ev("EQUIPO.filter(e=>e.w==='auto')[0] && EQUIPO.filter(e=>e.w==='auto')[0].id"); if (vid) { await p.ev(`openVendor('${vid}')`); await shot(p, 'vendedor', 1000); await p.ev('popScreen()'); await p.waitForTimeout(600); }
    await p.ev('openCatLinea()'); await shot(p, 'catalogo', 1000); await p.ev('popScreen()'); await p.waitForTimeout(600);
    await p.ev('openAlerts()'); await shot(p, 'alertas', 1000);
    await p.context().close();
    const pr = await mk(); await pr.ev("enterWorld('prop',200,400)"); await shot(pr, 'mundo-prop', 1600); await pr.context().close();
    const ti = await mk(); await ti.ev("enterWorld('tienda',200,400)"); await shot(ti, 'mundo-tienda', 1600); await ti.context().close();
  });
  await paso('catapp', async () => {
    p = await mk(); await entrar(p); await p.ev("PREFS.cat = PREFS.cat || {}; PREFS.cat.auto = { on: true, slug: 'losandes', quien: 'emp' }"); await p.ev('openCatLinea()'); await shot(p, 'catapp-adm', 1200);
    await p.evaluate(() => { const s = [...document.querySelectorAll('.pbody')].pop(); if (s) s.scrollTop = s.scrollHeight; }); await shot(p, 'catapp-adm2', 700);
    await p.context().close();
    const v = await mk(); await entrar(v); await v.ev("PREFS.cat = PREFS.cat || {}; PREFS.cat.auto = { on: true, slug: 'losandes' }; ME.rol = 'vendedor'; ME.nombre = 'Marcela Fuentes'; ME.email = 'marcela@renueva.cl'; renderAll(); go('stock', true)"); await shot(v, 'vend-stock', 1200);
    await v.ev('openCatLinea()'); await shot(v, 'catapp-vend', 1200); await v.context().close();
  });
  await b.close(); console.log('LISTO');
})();
