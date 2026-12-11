// GRABADOR: recorre la app de verdad con clics reales. Antes de cada clic guarda la pantalla
// y la posición exacta del botón (su caja en la pantalla), para que el toque del video calce.
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'https://renueva-weld.vercel.app/';
const OUT = 'cap4'; fs.mkdirSync(OUT, { recursive: true });
const du = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
const F = {}; for (let n = 1; n <= 12; n++) F['a' + n] = [0, 1, 2].map(v => du(`photos/a${n}-${v}.jpg`));
F.a7 = F.a10;
const REN = "const R={a2:['Toyota Hilux 2021','Toyota','Hilux','Gris'],a3:['Ford Focus 2018','Ford','Focus','Gris'],a4:['Toyota RAV4 2020','Toyota','RAV4','Plata'],a6:['Land Rover Evoque 2019','Land Rover','Evoque','Blanco'],a7:['Audi A4 2022','Audi','A4','Azul'],a9:['Jeep Wrangler 2018','Jeep','Wrangler','Rojo'],a5:['Audi A3 2018','Audi','A3','Gris'],a8:['BMW Serie 3 2020','BMW','Serie 3','Azul']};STOCK.forEach(i=>{const r=R[i.id];if(r){i.nombre=r[0];i.specs.marca=r[1];i.specs.modelo=r[2];i.specs.color=r[3]}});";
const AVISOS = JSON.parse(fs.readFileSync('web/avisos.json'));
const MAN = {};
(async () => {
  const b = await chromium.launch();
  const mk = async () => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
    await ctx.route(BASE + '**', async r => { try { const u = new URL(r.request().url()); const x = await fetch('http://localhost:4198' + u.pathname); r.fulfill({ status: x.status, headers: { 'content-type': x.headers.get('content-type') || 'text/plain' }, body: Buffer.from(await x.arrayBuffer()) }); } catch (e) { r.abort(); } });
    const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.clock.setFixedTime(new Date('2026-11-28T11:20:00'));
    p.ev = s => p.evaluate(x => window.__eval(x), s);
    await p.goto(BASE); await p.waitForTimeout(900);
    await p.ev("notify = () => {}; document.querySelectorAll('.notif').forEach(n => n.remove())");
    await p.evaluate(([F, REN]) => window.__eval(`(()=>{const F=${JSON.stringify(F)};STOCK.forEach(i=>{if(F[i.id])i.fotos=F[i.id]});${REN}})()`), [F, REN]);
    return p;
  };
  const entrar = async p => { await p.ev("enterWorld('auto',200,400)"); await p.waitForTimeout(900); await p.ev("setAccent('#FF3B30');PREFS.accent.auto='#FF3B30'"); await p.waitForTimeout(900); };

  class Rec {
    constructor(p, name) { this.p = p; this.name = name; this.steps = []; MAN[name] = this.steps; }
    async shot(cap, d = 1.2, extra = {}) { const n = `${this.name}-${String(this.steps.length).padStart(2, '0')}`; await this.p.screenshot({ path: `${OUT}/${n}.png` }); const st = { src: `cap4/${n}`, d, ...extra }; if (cap) st.cap = cap; this.steps.push(st); console.log('·', n, cap || ''); return st; }
    // el elemento que de verdad se ve y se puede tocar: visible, quieto y encima de todo en su centro
    async box(sel) {
      const loc = this.p.locator(sel); await loc.first().waitFor({ state: 'attached', timeout: 8000 });
      const n = await loc.count();
      for (let i = 0; i < n; i++) {
        const el = loc.nth(i); if (!(await el.isVisible())) continue;
        let bb = await el.boundingBox();
        // si queda fuera o debajo de la barra fija de abajo, se centra en la pantalla (como haría una persona al desplazar)
        if (!bb || bb.y < 70 || bb.y + bb.height > 720) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); bb = await el.boundingBox(); }
        for (let k = 0; k < 12; k++) { await this.p.waitForTimeout(150); const b2 = await el.boundingBox(); if (b2 && bb && Math.abs(b2.x - bb.x) < .5 && Math.abs(b2.y - bb.y) < .5) break; bb = b2; }
        if (!bb || bb.y < 0 || bb.y + bb.height > 844 || bb.x < 0 || bb.x + bb.width > 390.5) continue;
        const encima = await el.evaluate((e, [x, y]) => { const t = document.elementFromPoint(x, y); return !!t && (e === t || e.contains(t)); }, [bb.x + bb.width / 2, bb.y + bb.height / 2]);
        if (!encima) continue;
        return { el, bb };
      }
      throw new Error('no hay un elemento visible y tocable para ' + sel);
    }
    // toca un elemento: guarda la pantalla con el punto exacto y luego hace el clic real
    async tap(sel, cap, { d = 1.1, wait = 900, click = true } = {}) {
      const { el, bb } = await this.box(sel);
      await this.shot(cap, d, { tap: [Math.round(bb.x + bb.width / 2), Math.round(bb.y + bb.height / 2)] });
      if (click) { await el.click(); await this.p.waitForTimeout(wait); }
    }
    // marca un elemento con un recuadro exacto (sin tocarlo)
    async marca(sel, cap, d = 1.6) { const { bb } = await this.box(sel); return this.shot(cap, d, { box: [bb.x - 6, bb.y - 6, bb.width + 12, bb.height + 12].map(Math.round) }); }
    // escribe por partes: cada parte es una pantalla
    async escribe(sel, partes, cap, d = .55) { await this.tap(sel, cap, { wait: 300 }); for (const t of partes) { await this.p.keyboard.type(t, { delay: 15 }); await this.p.waitForTimeout(250); await this.shot(null, d); } }
    web(shot, cap, d = 1.6, box) { const st = { web: shot, d, cap }; if (box) st.box = box; this.steps.push(st); }
  }
  const paso = async (n, fn) => { if (process.env.SOLO && process.env.SOLO !== n) return; try { await fn(); } catch (e) { console.log('FALLO', n, e.message.split('\n')[0]); } };

  // 1) entrar y panel
  await paso('inicio', async () => {
    const p = await mk(), r = new Rec(p, 'inicio');
    await r.tap('[data-act=enter][data-world=auto]', 'Elige tu negocio', { wait: 1800 });
    await r.shot('Tu panel del mes', 1.6); await p.context().close();
  });

  // 2) ingresar un auto
  await paso('alta', async () => {
    const p = await mk(), r = new Rec(p, 'alta'); await entrar(p);
    await r.tap('#dock [data-tab=stock]', 'Ve a tu stock', { wait: 1000 });
    await r.tap('#scr-stock [data-act=nuevoItem]', 'Toca + para ingresar un auto', { wait: 1000 });
    await r.tap('#sb .addshot', 'Toca Fotos', { click: false, d: .9 });
    await p.setInputFiles('#sb input[data-change=niFotos]', ['photos/a7-0.jpg', 'photos/a7-1.jpg', 'photos/a7-2.jpg']); await p.waitForTimeout(1200);
    r.steps[r.steps.length - 1].camara = true;  // el video muestra la cámara después de este toque
    await r.shot('3 fotos listas', 1.2);
    await r.tap('#sb [data-act=qOtra][data-k=marca]', 'Elige la marca', { wait: 400 });
    for (const t of ['Mitsu', 'bishi']) { await p.keyboard.type(t, { delay: 15 }); await p.waitForTimeout(200); await r.shot(null, .55); }
    await p.dispatchEvent('#sb input.ni-f[data-k=marca]', 'change'); await p.waitForTimeout(600);
    await r.tap('#sb [data-act=qFill][data-k=modelo][data-v="Montero Sport"]', 'El modelo con un toque', { wait: 500 });
    await r.tap('#sb [data-act=qFill][data-k=anio][data-v="2021"]', 'Y el año', { wait: 500 });
    await r.escribe('#ni-s', ['LKT', 'R82'], 'Patente');
    await r.escribe('#sb input.ni-f[data-k=km]', ['54', '000'], 'Kilometraje');
    await r.escribe('#ni-p', ['2199', '0000'], 'Precio de venta');
    if (await p.$('#ni-c')) await r.escribe('#ni-c', ['1850', '0000'], 'Lo que pagaste por él');
    await r.tap('#sb [data-act=saveItem]', 'Guarda', { wait: 1300 });
    await r.shot('¡Listo! Ya está en tu stock', 2.0); await p.context().close();
  });

  // 3) estudio de mercado con la página real de Chileautos
  await paso('mercado', async () => {
    const p = await mk(), r = new Rec(p, 'mercado'); await entrar(p);
    await p.ev("openItem('a2')"); await p.waitForTimeout(1000);
    await r.tap('[data-act=mercado]', 'Abre el estudio de mercado', { wait: 1000 });
    await p.ev('window.__toastOk = toast; toast = () => {}');
    for (let i = 0; i < AVISOS.length; i++) {
      const a = AVISOS[i];
      if (i === 0) { await r.tap('a:has-text("Chileautos")', 'Toca Chileautos', { click: false, d: 1.0 }); r.web('ca-top', 'Se abre la búsqueda en Chileautos', 1.5); }
      else r.steps.push({ volverWeb: true, d: .01 });
      r.web(a.shot, `Mira el precio de un aviso parecido`, 1.7, a.box.map(Math.round));
      r.steps.push({ volverApp: true, d: .01 });
      await r.escribe('#mk-p', [a.precio.replace(/\D/g, '').slice(0, 4), a.precio.replace(/\D/g, '').slice(4)], 'Anota el precio', .5);
      await p.fill('#mk-a', a.anio); await p.fill('#mk-k', a.km.replace(/\D/g, '')); await p.waitForTimeout(200);
      await r.shot('Año y kilometraje', .9);
      await r.tap('[data-act=mkAdd]', 'Agrega el aviso', { wait: 700 });
    }
    await r.marca('[data-act=mkUsar]', 'Te dice el precio de mercado', 2.0);
    await p.ev('toast = window.__toastOk || toast'); await r.tap('[data-act=mkUsar]', 'Úsalo como referencia', { wait: 1200 });
    await r.shot('Tu auto ya compara con el mercado', 1.8); await p.context().close();
  });

  // 4) clientes
  await paso('crm', async () => {
    const p = await mk(), r = new Rec(p, 'crm'); await entrar(p);
    await r.tap('#scr-panel .qa button:has-text("Clientes")', 'Abre tus clientes', { wait: 1000 });
    await r.tap('[data-act=lead]', 'Cada consulta con su etapa', { wait: 1000 });
    await r.marca('[data-act=leadWa]', 'Escríbele por WhatsApp en un toque', 1.6);
    await r.tap('[data-act=leadStage] >> nth=1', 'Avanza la etapa', { wait: 700 });
    await r.shot(null, 1.0);
    await r.tap('[data-act=back] >> nth=-1', null, { wait: 900 });
    await r.tap('[data-act=nuevaConsulta]', 'Registra una consulta nueva', { wait: 900 });  // el grabador elige el que de verdad se ve
    await r.escribe('#nq-n', ['Carolina ', 'Muñoz'], 'Nombre del cliente');
    await r.escribe('#nq-f', ['9 6123 ', '4567'], 'Su teléfono');
    await r.tap('[data-act=ncOrigen] >> nth=1', '¿Por dónde llegó?', { wait: 400 });
    await r.tap('[data-act=saveConsulta]', 'Guarda', { wait: 1100 });
    await r.shot('Queda en tu lista', 1.4);
    await r.tap('button:has-text("Recordatorios")', 'Recordatorios', { wait: 900 });
    await r.tap('[data-act=nuevoRecordatorio]', 'Crea un recordatorio', { wait: 900 });
    await r.tap('[data-act=nrTpl] >> nth=1', '¿Qué quieres recordar?', { wait: 400 });
    await r.tap('[data-act=nrWhen]:has-text("Mañana")', '¿Cuándo?', { wait: 400 });
    await r.tap('[data-act=saveRecordatorio]', 'Te avisa en tu celular a la hora', { wait: 1100 });
    await r.shot(null, 1.4); await p.context().close();
  });

  // 5) publicaciones
  await paso('pub', async () => {
    const p = await mk(), r = new Rec(p, 'pub'); await entrar(p);
    await p.ev("openItem('a4')"); await p.waitForTimeout(1000);
    await r.tap('[data-act=publicar]', 'Crea la publicación', { wait: 2400 });
    await r.tap('[data-act=pubTpl][data-k=ficha]', 'Elige un diseño', { wait: 1500 });
    await r.tap('[data-act=pubTpl][data-k=oferta]', null, { wait: 1500 });
    await r.tap('.pubcolors button >> nth=5', 'Cambia el color', { wait: 1500 });
    await p.evaluate(() => { const s = [...document.querySelectorAll('.pbody')].pop(); if (s) s.scrollTop = 0; }); await p.waitForTimeout(500); await r.shot('Con tus colores', 1.3);
    await r.tap('[data-act=pubFmt][data-k=story]', 'Formato historia', { wait: 1600 });
    await r.tap('[data-act=pubFmt][data-k=post]', null, { wait: 1400 });
    await r.marca('[data-act=pubEnviar]', 'Envíala o descárgala', 1.6); await p.context().close();
  });

  // 6) letreros
  await paso('letrero', async () => {
    const p = await mk(), r = new Rec(p, 'letrero'); await entrar(p);
    await p.ev("openPublicar('a4')"); await p.waitForTimeout(2400);
    await r.tap('[data-act=pubFmt][data-k=hoja]', 'Hoja con QR', { wait: 1600 });
    await r.tap('[data-act=pubFmt][data-k=vidrio]', 'O letrero para el vidrio', { wait: 1600 });
    await r.marca('[data-act=pubBajar]', 'Descárgalo e imprímelo', 1.4); await p.context().close();
  });

  // 7) propuesta
  await paso('prop', async () => {
    const p = await mk(), r = new Rec(p, 'prop'); await entrar(p);
    await p.ev("openItem('a4')"); await p.waitForTimeout(1000);
    await r.tap('[data-act=propuesta]', 'Prepara una cotización', { wait: 1600 });
    await r.escribe('#pr-cl', ['Carolina ', 'Muñoz'], 'Para quién es');
    await r.marca('#pr-c', 'Con tu logo, precio, pie y cuotas', 1.8);
    await r.marca('.cta-bar button:has-text("Enviar")', 'Se envía por WhatsApp', 1.4); await p.context().close();
  });

  // 8) venta
  await paso('venta', async () => {
    const p = await mk(), r = new Rec(p, 'venta'); await entrar(p);
    await p.ev("openItem('a4')"); await p.waitForTimeout(1000);
    await r.tap('[data-act=nuevaVentaItem]', 'Registra la venta', { wait: 1000 });
    await r.marca('#sb .field:has-text("Comisión"), #sb label:has-text("Comisión")', 'La comisión se calcula sola', 1.6);
    await r.marca('#sb [data-act=saveVenta]', 'Guárdala y queda en tu caja', 1.4); await p.context().close();
  });

  // 9) caja y cierre
  await paso('caja', async () => {
    const p = await mk(), r = new Rec(p, 'caja'); await entrar(p);
    await r.tap('#dock [data-tab=caja]', 'Tu caja del mes', { wait: 1200 });
    await r.shot('Lo que entró por cada medio de pago', 1.5);
    await r.marca('#scr-caja [data-act=cierre]', 'Cierre del mes', 1.2);
    await r.tap('#scr-caja [data-act=cierre]', null, { wait: 1300 });
    await r.shot('Utilidad, caja y stock en una hoja', 1.6);
    await r.marca('button:has-text("Enviar cierre en PDF")', 'Envíalo en PDF a tu contador', 1.6); await p.context().close();
  });

  // 10) equipo
  await paso('equipo', async () => {
    const p = await mk(), r = new Rec(p, 'equipo'); await entrar(p);
    await r.tap('#dock [data-tab=equipo]', 'Tu equipo', { wait: 1200 });
    await r.tap('#scr-equipo [data-act=vendor]', 'Comisión y meta de cada vendedor', { wait: 1100 });
    await r.shot(null, 1.6); await p.context().close();
  });

  // 11) catálogo: la vendedora comparte su enlace
  await paso('catalogo', async () => {
    const p = await mk(), r = new Rec(p, 'catalogo'); await entrar(p);
    await p.ev("PREFS.cat = PREFS.cat || {}; PREFS.cat.auto = { on: true, slug: 'losandes' }; ME.rol = 'vendedor'; ME.nombre = 'Marcela Fuentes'; ME.email = 'marcela@renueva.cl'; renderAll(); go('stock', true)"); await p.waitForTimeout(1000);
    await r.tap('#scr-stock [data-act=catLinea]', 'Marcela abre su catálogo', { wait: 1200 });
    await r.marca('p:has-text("Tu enlace es tuyo"), div:has-text("Tu enlace es tuyo") >> nth=-1', 'Su enlace muestra su nombre y su WhatsApp', 2.0);
    await r.marca('button:has-text("Compartir catálogo")', 'Lo comparte por WhatsApp', 1.2); await p.context().close();
  });

  // 12) alertas
  await paso('alertas', async () => {
    const p = await mk(), r = new Rec(p, 'alertas'); await entrar(p);
    await r.tap('#scr-panel [data-act=alerts]', 'Tus alertas', { wait: 1100 });
    await r.shot('Papeles, autos con muchos días y clientes esperando', 2.0); await p.context().close();
  });

  let prev = {}; try { prev = JSON.parse(fs.readFileSync(`${OUT}/manifest.json`)); } catch (e) { }
  fs.writeFileSync(`${OUT}/manifest.json`, JSON.stringify({ ...prev, ...MAN }, null, 1));
  await b.close(); console.log('LISTO');
})();
