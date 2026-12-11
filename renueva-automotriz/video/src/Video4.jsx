import React from 'react';
import { AbsoluteFill, Sequence, Img, Audio, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import PLAN from './plan4.json';

/* =====================================================================
   GESTIX · video v4 (1080×1920, 60 fps)
   Todo sale de una grabación real de la app (cap4.cjs): cada toque y cada
   recuadro usan la posición medida del botón en la pantalla.
   ===================================================================== */
const FPS = PLAN.fps, OV = PLAN.ov, s = x => Math.round(x * FPS);
const ACC = '#FF3B30', INK = '#F5F5F7', SOFT = 'rgba(245,245,247,.72)';
const FONT = '"Inter Display","Inter",-apple-system,"SF Pro Display",system-ui,sans-serif';
const out = Easing.bezier(.16, 1, .3, 1), io = Easing.bezier(.65, 0, .35, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const ease = (f, a, b, from, to, e = out) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });
const img = n => staticFile(/\.(png|jpe?g)$/.test(n) ? n : n + '.png');

/* teléfono completo a la vista */
const K = 1.47, BZ = 12, SBH = 50, R = 86;
const PW = Math.round(390 * K) + BZ * 2, PH = Math.round(844 * K) + SBH + BZ * 2;
const PX = Math.round((1080 - PW) / 2), PY = 584;
const WEBBAR = 52;                                   // barra del navegador (px de la app)
const travelOf = h => Math.max(0, (h / 3 - 844) * K);

const Fondo = () => {
  const t = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{ background: '#07080A' }}>
    <div style={{ position: 'absolute', width: 1500, height: 1500, left: -300 + Math.sin(t * .35) * 120, top: -600 + Math.cos(t * .3) * 90, borderRadius: '50%', background: `radial-gradient(circle, ${ACC}48, transparent 62%)`, filter: 'blur(30px)' }} />
    <div style={{ position: 'absolute', width: 1300, height: 1300, left: 300 + Math.cos(t * .28) * 140, top: 950 + Math.sin(t * .33) * 100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(61,123,255,.26), transparent 62%)', filter: 'blur(30px)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.55))' }} />
  </AbsoluteFill>;
};

/* ---------- textos ---------- */
const Titulo = ({ k, l1, l2, quieto, size = 80 }) => {
  const fr = useCurrentFrame(), f = quieto ? 999 : fr; const lh = Math.round(size * 1.14);
  const row = (txt, d) => <div style={{ overflow: 'hidden', height: lh }}>
    <div style={{ transform: `translateY(${ease(f, d, d + 34, lh + 8, 0)}px)`, opacity: ease(f, d, d + 18, 0, 1), font: `700 ${size}px/${lh}px ${FONT}`, letterSpacing: '-.035em', color: INK, whiteSpace: 'nowrap' }}>{txt}</div></div>;
  return <div style={{ position: 'absolute', left: 72, right: 40, top: 92 }}>
    {k && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, opacity: ease(f, 0, 20, 0, 1), font: `700 26px ${FONT}`, letterSpacing: '.12em', textTransform: 'uppercase', color: ACC, marginBottom: 14 }}><span style={{ width: 10, height: 10, borderRadius: 5, background: ACC }} />{k}</div>}
    {row(l1, 4)}{l2 && row(l2, 11)}
  </div>;
};
const Sub = ({ children, quieto }) => { const fr = useCurrentFrame(), f = quieto ? 999 : fr; return children ? <div style={{ position: 'absolute', left: 72, right: 72, top: 352, font: `500 31px/1.34 ${FONT}`, color: SOFT, opacity: ease(f, 6, 30, 0, 1) }}>{children}</div> : null; };

/* aviso: una cápsula que cambia de texto; nunca desaparece entre avisos */
const Aviso = ({ caps, fin, y = 470 }) => {
  const f = useCurrentFrame(); const cs = (caps || []).filter(c => c[0]); if (!cs.length) return null;
  const first = cs[0][1]; if (f < first) return null;
  let i = 0; cs.forEach(([, a], k) => { if (f >= a) i = k; });
  const lf = f - cs[i][1], a = ease(f, first, first + 22, 0, 1), b = ease(f, fin - 16, fin - 2, 1, 0);
  const txt = ease(lf, 0, 12, 0, 1), prev = i > 0 && lf < 10 ? cs[i - 1][0] : null;
  const fs = Math.min(33, Math.floor(880 / (cs[i][0].length * .52)));
  return <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', zIndex: 30, opacity: a * b, transform: `translateY(${(1 - a) * 20}px)` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, maxWidth: 1000, padding: '17px 32px 17px 18px', borderRadius: 99, background: 'rgba(20,21,25,.95)', boxShadow: '0 24px 50px -10px rgba(0,0,0,.75), inset 0 1px 0 rgba(255,255,255,.14), 0 0 0 1.5px rgba(255,255,255,.08)' }}>
      <span style={{ width: 42, height: 42, borderRadius: 21, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      <span style={{ position: 'relative', font: `600 ${fs}px ${FONT}`, color: INK, whiteSpace: 'nowrap' }}>
        {prev && <span style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - txt }}>{prev}</span>}
        <span style={{ display: 'inline-block', opacity: txt }}>{cs[i][0]}</span>
      </span>
    </div></div>;
};

/* ---------- teléfono ---------- */
const Marco = ({ children, x = PX, y = PY, scale = 1, opacity = 1, tilt = 0, origin = '50% 30%' }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: PW, height: PH, opacity, transform: `${Math.abs(tilt) > .01 ? `perspective(2600px) rotateY(${tilt}deg) ` : ''}scale(${scale})`, transformOrigin: origin }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: R, background: 'linear-gradient(145deg,#3a3d44,#0e0f12 40%,#2a2c32)', boxShadow: '0 70px 120px -30px rgba(0,0,0,.85), inset 0 0 0 2px rgba(255,255,255,.08), 0 0 80px rgba(255,59,48,.10)' }} />
    <div style={{ position: 'absolute', inset: BZ, borderRadius: R - BZ, overflow: 'hidden', background: '#0a0b0d' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: SBH, bottom: 0, overflow: 'hidden' }}>{children}</div>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: SBH, background: '#0a0b0d' }} />
      <div style={{ position: 'absolute', top: 13, left: 42, font: `600 21px ${FONT}`, color: '#fff' }}>9:41</div>
      <div style={{ position: 'absolute', top: 17, right: 40, display: 'flex', gap: 8, alignItems: 'center' }}><div style={{ width: 26, height: 14, borderRadius: 3, background: '#fff', opacity: .9 }} /><div style={{ width: 34, height: 16, borderRadius: 5, border: '2.5px solid #fff', position: 'relative' }}><div style={{ position: 'absolute', inset: 2, background: '#fff', borderRadius: 2, width: '78%' }} /></div></div>
      <div style={{ position: 'absolute', top: 10, left: '50%', width: 136, height: 36, marginLeft: -68, borderRadius: 30, background: '#000' }} />
    </div>
  </div>;

const Toque = ({ x, y, at }) => {
  const f = useCurrentFrame() - at; if (f < -12 || f > 40) return null;
  const pre = ease(f, -12, 0, 0, 1), r = ease(f, 0, 34, 20, 90), o = ease(f, 4, 40, .85, 0);
  return <>
    <div style={{ position: 'absolute', left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: 26, background: 'rgba(255,255,255,.92)', boxShadow: '0 0 0 3px rgba(255,59,48,.9), 0 6px 18px rgba(0,0,0,.45)', opacity: f < 0 ? pre * .95 : ease(f, 0, 18, .95, 0), transform: `scale(${f < 0 ? 1.25 - pre * .25 : ease(f, 0, 7, 1, .8)})`, zIndex: 8 }} />
    {f >= 0 && <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '4px solid rgba(255,255,255,.9)', opacity: o, zIndex: 8 }} />}
  </>;
};
/* recuadro exacto sobre lo que se quiere mostrar */
const Marca = ({ box, from, to, dy = 0 }) => {
  const f = useCurrentFrame(); if (!box || f < from || f > to + 8) return null;
  const a = ease(f, from, from + 12, 0, 1) * ease(f, to - 6, to + 6, 1, 0), p = .5 + .5 * Math.sin((f - from) / 8);
  const [x, y, w, h] = box;
  return <div style={{ position: 'absolute', left: x * K, top: (y + dy) * K, width: w * K, height: h * K, borderRadius: 14, border: `5px solid ${ACC}`, boxShadow: `0 0 ${18 + 18 * p}px ${ACC}aa, inset 0 0 0 2px rgba(255,255,255,.25)`, opacity: a, transform: `scale(${1 + .03 * p})`, zIndex: 7 }} />;
};

/* barra de navegador (al abrir una página web desde la app) */
const BarraWeb = ({ dominio }) => <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: WEBBAR * K, background: '#F2F2F7', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #ddd', zIndex: 3 }}>
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 26px', borderRadius: 14, background: '#E3E3E8', font: `500 24px ${FONT}`, color: '#111' }}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.4"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>{dominio}</div>
</div>;

/* cámara del celular: visor, obturador, destello y miniatura */
const Visor = ({ from, to }) => {
  const f = useCurrentFrame(); if (f < from - 2 || f > to + 20) return null;
  const shots = [s(.9), s(1.7), s(2.5)].map(x => from + x);
  const inn = ease(f, from, from + 20, 1, 0), outY = ease(f, to, to + 18, 0, 1, io);
  const hechos = shots.filter(t => f >= t + 4).length;
  const flash = Math.max(0, ...shots.map(t => { const d = f - t; return d >= 0 && d < 10 ? 1 - d / 10 : 0; }));
  const press = Math.max(0, ...shots.map(t => { const d = f - t; return d >= -6 && d < 8 ? 1 - Math.abs(d) / 8 : 0; }));
  const enc = [[0, 0], [-30, 10], [25, -8]][Math.min(2, hechos)];
  return <div style={{ position: 'absolute', inset: 0, background: '#000', transform: `translateY(${(inn + outY) * 100}%)`, zIndex: 9 }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 70, height: 760, overflow: 'hidden' }}>
      <Img src={staticFile('montero.jpg')} style={{ position: 'absolute', height: '100%', left: '50%', transform: `translateX(-50%) translate(${enc[0]}px,${enc[1]}px) scale(${1.15 + (f - from) / 2000})` }} />
      {[1, 2].map(k => <div key={'v' + k} style={{ position: 'absolute', top: 0, bottom: 0, left: `${k * 33.33}%`, width: 1.5, background: 'rgba(255,255,255,.3)' }} />)}
      {[1, 2].map(k => <div key={'h' + k} style={{ position: 'absolute', left: 0, right: 0, top: `${k * 33.33}%`, height: 1.5, background: 'rgba(255,255,255,.3)' }} />)}
      <div style={{ position: 'absolute', left: '50%', top: '52%', width: 120, height: 120, marginLeft: -60, marginTop: -60, border: '3px solid #FFD60A', opacity: ease(f, from + 20, from + 30, 0, 1) * ease(f, from + 50, from + 70, 1, 0) }} />
    </div>
    <div style={{ position: 'absolute', top: 18, left: 0, right: 0, textAlign: 'center', font: `600 22px ${FONT}`, color: '#FFD60A', letterSpacing: '.08em' }}>FOTO</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 60px' }}>
      <div style={{ width: 86, height: 86, borderRadius: 14, overflow: 'hidden', border: '3px solid #fff', background: '#222' }}>{hechos > 0 && <Img src={staticFile('montero.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}</div>
      <div style={{ width: 132, height: 132, borderRadius: 66, border: '7px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 104, height: 104, borderRadius: 52, background: '#fff', transform: `scale(${1 - press * .14})` }} /></div>
      <div style={{ width: 86, textAlign: 'center', font: `700 30px ${FONT}`, color: '#fff' }}>{hechos}/3</div>
    </div>
    <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * .85 }} />
  </div>;
};

/* pantallas de un segmento: se encadenan con un fundido corto; la web entra desde abajo */
const Pasos = ({ steps, scan }) => {
  const f = useCurrentFrame();
  return <>{steps.map((st, i) => {
    const at = s(st.at), lf = f - at, nxt = steps[i + 1];
    if (lf < -1) return null; if (nxt && f > s(nxt.at) + 14) return null;
    const esWeb = !!st.web, prevWeb = i > 0 && !!steps[i - 1].web, cambiaMundo = i > 0 && esWeb !== prevWeb;
    const p = i === 0 ? 1 : ease(lf, 0, cambiaMundo ? 22 : 9, 0, 1, cambiaMundo ? io : Easing.linear);
    const st0 = st.scroll ? s(st.at + st.scroll[0] * st.d) : 0, st1 = st.scroll ? s(st.at + st.scroll[1] * st.d) : 0;
    const sc = st.scroll ? ease(f, st0, st1, st.scroll[2], st.scroll[3], io) : 0, tr = st.h ? travelOf(st.h) : 0;
    const dy = esWeb ? WEBBAR : 0;
    const estilo = cambiaMundo ? (esWeb ? { transform: `translateY(${(1 - p) * 100}%)` } : { opacity: p }) : { opacity: p };
    return <div key={i} style={{ position: 'absolute', inset: 0, ...estilo, zIndex: esWeb ? 2 : 1 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: dy * K, bottom: 0, overflow: 'hidden', background: esWeb ? '#fff' : 'transparent' }}>
        <Img src={img(esWeb ? `web/${st.web}` : st.src)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateY(${-tr * sc}px)` }} />
        {st.pie && st.h ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: st.pie * K, overflow: 'hidden' }}><Img src={img(st.src)} style={{ position: 'absolute', left: 0, top: -(st.h / 3 - st.pie) * K, width: '100%' }} /></div> : null}
      </div>
      {esWeb && <BarraWeb dominio="chileautos.cl" />}
      <Marca box={st.box} dy={dy} from={at + 8} to={at + s(st.d)} />
      {st.cam && <Visor from={at + s(st.cam[0])} to={at + s(st.cam[1])} />}
    </div>;
  })}
    {steps.map((st, i) => st.tap ? <Toque key={'t' + i} x={st.tap[0] * K} y={st.tap[1] * K} at={s(st.at + (st.cam ? st.cam[0] : st.d)) - 14} /> : null)}
    {scan && f < s(1.3) && <div style={{ position: 'absolute', inset: 0, background: '#000', opacity: ease(f, s(1.0), s(1.3), 1, 0), zIndex: 10 }}>
      <Img src={staticFile('car-a4.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(6px) brightness(.55)' }} />
      <Img src={staticFile('pubs/vidrio-a4.jpg')} style={{ position: 'absolute', left: 36, top: 267, width: 500, height: 707, borderRadius: 6, boxShadow: '0 20px 50px rgba(0,0,0,.6)' }} />
      <div style={{ position: 'absolute', left: 56, top: 792, width: 170, height: 170, border: '6px solid #FFD60A', borderRadius: 22, transform: `scale(${ease(f, 0, 30, 1.25, 1)})` }} />
    </div>}
  </>;
};

/* tarjeta flotante */
const Tarjeta = ({ src, w, h, x, y, rot = 0, at = 0, z = 0, fl = 0, r = 30 }) => {
  const f = useCurrentFrame() - at, t = useCurrentFrame() / FPS; const p = ease(f, 0, 40, 0, 1);
  if (f < 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y + (1 - p) * 120 + Math.sin(t * 1.1 + fl) * 7, width: w, height: h, opacity: ease(f, 0, 16, 0, 1), transform: `rotate(${rot * (.4 + p * .6)}deg) scale(${.9 + p * .1})`, zIndex: z, borderRadius: r, overflow: 'hidden', boxShadow: '0 50px 90px -20px rgba(0,0,0,.8), 0 0 0 2px rgba(255,255,255,.08)' }}>
    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>;
};

/* ---------- segmentos ---------- */
const SegPhone = ({ g, primero }) => {
  const f = useCurrentFrame(), fin = s(g.dur);
  const caps = g.steps.map(st => [st.cap, s(st.at)]);
  return <AbsoluteFill>
    <Marco y={primero ? ease(f, 0, 44, PY + 200, PY) : PY} tilt={primero ? ease(f, 0, 60, 10, 0) : 0}><Pasos steps={g.steps} scan={g.scan} /></Marco>
    <Aviso caps={caps} fin={fin + 30} />
  </AbsoluteFill>;
};
const SegIG = ({ g }) => {
  const f = useCurrentFrame(); const grid = ['post-vitrina', 'post-ficha', 'post-oferta', 'col-azul', 'post-premium', 'post-galeria', 'col-coral', 'a6-ficha', 'a9-oferta'];
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 90, right: 90, top: 560, borderRadius: 40, background: '#0F1013', boxShadow: '0 60px 120px -30px rgba(0,0,0,.9), 0 0 0 2px rgba(255,255,255,.07)', padding: 26, opacity: ease(f, 0, 20, 0, 1), transform: `translateY(${ease(f, 0, 40, 80, 0)}px)` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '10px 6px 26px' }}>
        <div style={{ width: 96, height: 96, borderRadius: 48, padding: 5, background: `conic-gradient(${ACC},#FF9F0A,#FF2D55,${ACC})` }}><div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#16171B', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 30px ${FONT}`, color: INK, border: '4px solid #0F1013' }}>LA</div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}><span style={{ font: `700 32px ${FONT}`, color: INK }}>automotoralosandes</span><span style={{ font: `500 25px ${FONT}`, color: SOFT }}>Autos seminuevos · Santiago</span></div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
        {grid.map((gg, i) => { const d = 14 + i * 7; return <div key={gg} style={{ aspectRatio: '4/5', overflow: 'hidden', borderRadius: 6, opacity: ease(f, d, d + 14, 0, 1), transform: `scale(${ease(f, d, d + 30, .7, 1)})` }}><Img src={staticFile(`pubs/${gg}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>; })}
      </div>
    </div>
    <Aviso caps={[[g.cap, s(.8)]]} fin={s(g.dur) + 30} y={440} />
  </AbsoluteFill>;
};
const SegStories = ({ g }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    {[['pubs/story-vitrina.jpg', 70, 600, -5, 6], ['pubs/story-premium.jpg', 560, 660, 5, 18]].map(([sr, x, y, rot, d], i) => { const p = ease(f, d, d + 40, 0, 1), barra = ease(f, d + 20, d + s(3.6), 0, 1, Easing.linear);
      return <div key={i} style={{ position: 'absolute', left: x, top: y + (1 - p) * 140, width: 450, height: 800, borderRadius: 34, overflow: 'hidden', opacity: ease(f, d, d + 16, 0, 1), transform: `rotate(${rot * p}deg)`, boxShadow: '0 60px 100px -20px rgba(0,0,0,.85)' }}>
        <Img src={staticFile(sr)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', left: 16, right: 16, top: 14, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.35)' }}><div style={{ width: `${barra * 100}%`, height: '100%', borderRadius: 3, background: '#fff' }} /></div>
      </div>; })}
    <Aviso caps={[[g.cap, s(.9)]]} fin={s(g.dur) + 30} />
  </AbsoluteFill>;
};
const SegSign = ({ g }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 60, right: 60, top: 584, height: 1060, borderRadius: 44, overflow: 'hidden', opacity: ease(f, 0, 20, 0, 1), boxShadow: '0 60px 120px -30px rgba(0,0,0,.9)' }}>
      <Img src={staticFile('car-a4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${ease(f, 0, s(g.dur), 1.04, 1.12, Easing.linear)})` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.45))' }} />
    </div>
    <div style={{ position: 'absolute', left: 300, top: 720, width: 470, height: 665, opacity: ease(f, 14, 34, 0, 1) }}>
      <div style={{ width: '100%', height: '100%', transform: `translateY(${ease(f, 14, 58, 60, 0)}px) rotate(${ease(f, 14, 58, -8, -3)}deg) skewY(-2deg) scale(${ease(f, 14, 58, .9, 1)})`, borderRadius: 10, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,.6)' }}>
        <Img src={staticFile('pubs/vidrio-a4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(255,255,255,.22),rgba(255,255,255,0) 40%)' }} />
      </div>
    </div>
    <Aviso caps={[[g.cap, s(.6)]]} fin={s(g.dur) + 30} />
  </AbsoluteFill>;
};
const SegCompare = ({ g }) => {
  const f = useCurrentFrame(), mini = .68, mw = PW * mini, gap = 40, lx = (1080 - mw * 2 - gap) / 2;
  return <AbsoluteFill>
    {[[lx, g.izq, 0], [lx + mw + gap, g.der, 12]].map(([x, lado, d], i) => { const p = ease(f, d, d + 40, 0, 1);
      return <React.Fragment key={i}>
        <div style={{ position: 'absolute', left: x, width: mw, top: 600 + (1 - p) * 120, opacity: p, textAlign: 'center' }}><span style={{ display: 'inline-block', padding: '12px 26px', borderRadius: 99, background: i === 0 ? ACC : 'rgba(255,255,255,.14)', font: `700 28px ${FONT}`, color: '#fff' }}>{lado.label}</span></div>
        <Marco x={x - (PW - mw) / 2} y={690 + (1 - p) * 160 - (PH - PH * mini) / 2} scale={mini} opacity={p} origin="50% 50%">
          <Img src={img(lado.src)} style={{ position: 'absolute', left: 0, top: 0, width: '100%' }} />
          <Marca box={lado.box} from={s(i === 0 ? 1.0 : 3.6)} to={s(g.dur)} />
        </Marco>
      </React.Fragment>; })}
    <Aviso caps={g.caps.map(([t, a]) => [t, s(a)])} fin={s(g.dur) + 30} y={1735} />
  </AbsoluteFill>;
};
const Hook = () => {
  const f = useCurrentFrame(); const q = ['¿Tu automotora', 'todavía vive en', 'planillas y WhatsApp?'], f2 = s(2.7);
  return <AbsoluteFill>
    {f < f2 + 10 && <div style={{ position: 'absolute', left: 72, right: 40, top: 600, opacity: ease(f, f2 - 8, f2 + 6, 1, 0) }}>
      {q.map((t, i) => <div key={i} style={{ overflow: 'hidden', height: 112 }}><div style={{ transform: `translateY(${ease(f, 4 + i * 7, 40 + i * 7, 116, 0)}px)`, font: `700 92px/112px ${FONT}`, letterSpacing: '-.04em', color: i === 2 ? ACC : INK, whiteSpace: 'nowrap' }}>{t}</div></div>)}
    </div>}
    {f >= f2 && <>
      <Tarjeta src="pubs/story-vitrina.jpg" w={330} h={586} x={60} y={1150} rot={-9} at={f2 + 10} z={1} />
      <Tarjeta src="cap2/panel-s.png" w={330} h={714} x={375} y={1030} at={f2 + 4} fl={2} z={3} r={42} />
      <Tarjeta src="pubs/post-ficha.jpg" w={380} h={475} x={650} y={1210} rot={8} at={f2 + 16} fl={4} z={2} />
      <div style={{ position: 'absolute', left: 72, right: 40, top: 300 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, opacity: ease(f, f2, f2 + 20, 0, 1), marginBottom: 36 }}>
          <div style={{ width: 96, height: 96, borderRadius: 30, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 56px ${FONT}`, color: '#fff' }}>g</div>
          <div style={{ font: `700 72px ${FONT}`, letterSpacing: '-.03em', color: INK }}>gestix</div></div>
        {[['Ordena tu negocio.', INK, 6], ['Vende más autos.', ACC, 13]].map(([t, c, d], i) => <div key={i} style={{ overflow: 'hidden', height: 116 }}><div style={{ transform: `translateY(${ease(f, f2 + d, f2 + d + 34, 120, 0)}px)`, font: `700 100px/116px ${FONT}`, letterSpacing: '-.04em', color: c, whiteSpace: 'nowrap' }}>{t}</div></div>)}
      </div>
    </>}
  </AbsoluteFill>;
};
const CTA = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <Tarjeta src="pubs/story-vitrina.jpg" w={300} h={533} x={40} y={1190} rot={-9} at={10} z={1} />
    <Tarjeta src="cap3/cat-vend.png" w={320} h={692} x={380} y={1100} at={4} fl={2} z={3} r={42} />
    <Tarjeta src="pubs/vidrio-a4.jpg" w={300} h={425} x={740} y={1230} rot={9} at={16} fl={4} z={2} />
    <div style={{ position: 'absolute', left: 72, right: 40, top: 250 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22, opacity: ease(f, 0, 20, 0, 1), marginBottom: 48 }}>
        <div style={{ width: 100, height: 100, borderRadius: 32, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 58px ${FONT}`, color: '#fff' }}>g</div>
        <div style={{ font: `700 76px ${FONT}`, letterSpacing: '-.03em', color: INK }}>gestix</div></div>
      {[['Stock, clientes,', INK, 6], ['publicaciones y caja.', INK, 12], ['Todo en tu bolsillo.', ACC, 18]].map(([t, c, d], i) => <div key={i} style={{ overflow: 'hidden', height: 108 }}><div style={{ transform: `translateY(${ease(f, d, d + 34, 112, 0)}px)`, font: `700 88px/108px ${FONT}`, letterSpacing: '-.04em', color: c, whiteSpace: 'nowrap' }}>{t}</div></div>)}
      <div style={{ marginTop: 50, display: 'inline-block', padding: '30px 60px', borderRadius: 99, background: ACC, font: `700 46px ${FONT}`, color: '#fff', opacity: ease(f, 40, 60, 0, 1), transform: `scale(${ease(f, 40, 76, .85, 1)})` }}>Pruébalo gratis</div>
      <div style={{ marginTop: 28, font: `600 36px ${FONT}`, color: SOFT, opacity: ease(f, 56, 80, 0, 1) }}>renueva-weld.vercel.app</div>
    </div>
  </AbsoluteFill>;
};
const SEG = { phone: SegPhone, ig: SegIG, stories: SegStories, sign: SegSign, compare: SegCompare, hook: Hook, cta: CTA };

/* escena: sus segmentos uno tras otro; el título solo se anima si cambia */
const Escena = ({ e, last }) => {
  const f = useCurrentFrame(), dur = s(e.dur);
  const fade = last ? ease(f, dur - s(2.4), dur, 1, 0, io) : ease(f, dur - OV - 8, dur, 1, 0, io);
  return <AbsoluteFill style={{ opacity: fade }}>
    {e.segs.map((g, i) => {
      const C = SEG[g.tipo], from = s(g.start), len = s(g.dur), prev = e.segs[i - 1], next = e.segs[i + 1];
      const mismoTit = prev && prev.t1 === g.t1, mismoSig = next && next.t1 === g.t1;
      return <Sequence key={i} from={from} durationInFrames={len + (next ? 14 : 0)}>
        <SegFade first={i === 0} len={len} hasNext={!!next}>
          {g.t1 && <TitWrap quieto={mismoTit} len={len} sigue={mismoSig} g={g} />}
          <C g={g} primero={i === 0} />
        </SegFade>
      </Sequence>;
    })}
  </AbsoluteFill>;
};
const SegFade = ({ first, len, hasNext, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: (first ? 1 : ease(f, 0, 14, 0, 1)) * (hasNext ? ease(f, len, len + 14, 1, 0) : 1) }}>{children}</AbsoluteFill>; };
const TitWrap = ({ g, quieto }) => <><Titulo k={g.k} l1={g.t1} l2={g.t2} quieto={quieto} /><Sub quieto={quieto}>{g.sub}</Sub></>;

let acc = 0; const SEQ = PLAN.scenes.map(e => { const dur = s(e.dur), from = acc; acc += dur - OV; return { e, dur, from }; });
export const DURACION4 = acc + OV;
export const Video4 = () => <AbsoluteFill style={{ background: '#07080A' }}>
  <Fondo />
  {SEQ.map(({ e, dur, from }, i) => <Sequence key={e.id} from={from} durationInFrames={dur}><Escena e={e} last={i === SEQ.length - 1} /></Sequence>)}
  <Audio src={staticFile('musica4.wav')} />
</AbsoluteFill>;
