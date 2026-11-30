const { chromium } = require('playwright'); const fs = require('fs');
const du = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.route('https://renueva-weld.vercel.app/**', async r => { try { const u = new URL(r.request().url()); const x = await fetch('http://localhost:4192' + u.pathname); r.fulfill({ status: x.status, headers: { 'content-type': x.headers.get('content-type') || 'text/plain' }, body: Buffer.from(await x.arrayBuffer()) }); } catch (e) { r.abort(); } });
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message)); p.ev = s => p.evaluate(x => window.__eval(x), s);
  const F = {}; for (let n = 1; n <= 12; n++) F['a' + n] = [0, 1, 2].map(v => du(`photos/a${n}-${v}.jpg`));
  await p.goto('https://renueva-weld.vercel.app/'); await p.waitForTimeout(900);
  await p.evaluate(F => window.__eval(`(()=>{const F=${JSON.stringify(F)};STOCK.forEach(i=>{if(F[i.id])i.fotos=F[i.id]});const R={a2:['Toyota Hilux 2021','Toyota','Hilux'],a3:['Ford Focus 2018','Ford','Focus'],a4:['Toyota RAV4 2020','Toyota','RAV4'],a6:['Land Rover Evoque 2019','Land Rover','Evoque'],a9:['Jeep Wrangler 2018','Jeep','Wrangler']};STOCK.forEach(i=>{const r=R[i.id];if(r){i.nombre=r[0];i.specs.marca=r[1];i.specs.modelo=r[2];i.specs.color=({a2:'Gris',a3:'Gris',a4:'Plata',a6:'Blanco',a9:'Rojo'})[i.id]}});})()`), F);
  await p.ev("enterWorld('auto',200,400)"); await p.waitForTimeout(900); await p.ev("setAccent('#FF3B30');PREFS.accent.auto='#FF3B30'"); await p.waitForTimeout(600);
  const render = async (id, fmt, tpl, color, name, extra = '') => {
    const js = `(async()=>{const it=getItem(${JSON.stringify(id)});const cv=document.createElement('canvas');await pubRender(cv,it,Object.assign({fmt:${JSON.stringify(fmt)},tpl:${JSON.stringify(tpl)},foto:0,precio:true,tag:PUB_TAGS.auto[0],color:${JSON.stringify(color)},vend:'Sebastián Sánchez',fono:'+56 9 7000 1122',marca:true},${extra || '{}'}));return cv.toDataURL('image/jpeg',.92)})()`;
    const d = await p.evaluate(x => window.__eval(x), js);
    fs.writeFileSync(`pubs/${name}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  };
  const cols = { lime: '#FF3B30', azul: '#3D7BFF', coral: '#FFC93C', violeta: '#FFFFFF' };
  const T = ['vitrina', 'ficha', 'oferta', 'galeria', 'premium'];
  for (const t of T) { await render('a2', 'post', t, cols.lime, `post-${t}`); await render('a4', 'story', t, cols.lime, `story-${t}`); }
  for (const [k, c] of Object.entries(cols)) { await render('a4', 'post', 'vitrina', c, `col-${k}`); await render('a4', 'story', 'vitrina', c, `scol-${k}`); }
  await render('a6', 'post', 'ficha', cols.azul, 'a6-ficha'); await render('a9', 'post', 'oferta', cols.coral, 'a9-oferta'); await render('a2', 'story', 'vitrina', cols.lime, 'a2-story');
  await render('a6', 'story', 'premium', cols.azul, 'a6-spremium');
  await render('a2', 'hoja', 'vitrina', cols.lime, 'hoja-a2'); await render('a4', 'vidrio', 'vitrina', cols.lime, 'vidrio-a4'); await render('a4', 'vidrio', 'vitrina', cols.azul, 'vidrio-a4-azul');
  await render('a4', 'post', 'vitrina', cols.lime, 'sinmarca', '{"marca":false}');
  // editor: capturas del flujo
  await p.ev("openPublicar('a4')"); await p.waitForTimeout(1600);
  await p.screenshot({ path: 'cap/ed-post.png' });
  await p.click('[data-act=pubFmt][data-k=story]'); await p.waitForTimeout(1200); await p.screenshot({ path: 'cap/ed-story.png' });
  await p.click('[data-act=pubFmt][data-k=hoja]'); await p.waitForTimeout(1400); await p.screenshot({ path: 'cap/ed-hoja.png' });
  await p.click('[data-act=pubFmt][data-k=vidrio]'); await p.waitForTimeout(1400); await p.screenshot({ path: 'cap/ed-vidrio.png' });
  await p.click('[data-act=pubFmt][data-k=post]'); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelector('.screen.pushed, #stack, body').scrollBy?.(0, 0)); 
  const sc = await p.evaluate(() => { const s = [...document.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 200 && getComputedStyle(e).overflowY !== 'visible' && e.querySelector('#pub-c')); if (s) { s.scrollTop = 640; return 'ok'; } return 'no'; }); console.log('scroll', sc);
  await p.waitForTimeout(700); await p.screenshot({ path: 'cap/ed-opts.png' });
  await b.close(); console.log('ok');
})();
