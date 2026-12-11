import React from 'react';
import { AbsoluteFill, Sequence, Img, Audio, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import PLAN from './plan.json';

/* =====================================================================
   GESTIX · video (1080×1920, 60 fps) — versión 3
   - el teléfono se ve completo: ningún botón queda fuera de cuadro
   - la cámara se acerca llevando el punto tocado al centro del cuadro
   - un solo aviso por escena que cambia de texto (sin parpadeo)
   - escena de cámara al ingresar el auto; páginas públicas por vendedor
   ===================================================================== */
const FPS = PLAN.fps, OV = PLAN.ov, s = x => Math.round(x * FPS);
const ACC = '#FF3B30', INK = '#F5F5F7', SOFT = 'rgba(245,245,247,.72)';
const FONT = '"Inter Display","Inter",-apple-system,"SF Pro Display",system-ui,sans-serif';
const out = Easing.bezier(.16, 1, .3, 1), io = Easing.bezier(.65, 0, .35, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const ease = (f, a, b, from, to, e = out) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });
const src = n => staticFile(/\.(png|jpe?g)$/.test(n) ? n : n + '.png');

/* ---------- geometría del teléfono (se ve entero) ---------- */
const K = 1.47, BZ = 12, SBH = 50, R = 86;
const PW = Math.round(390 * K) + BZ * 2, PH = Math.round(844 * K) + SBH + BZ * 2;
const PX = Math.round((1080 - PW) / 2), PY = 584;
const travelOf = h => Math.max(0, (h / 3 - 844) * K);
const puntoEnCuadro = (x, y, px = PX, py = PY) => [px + BZ + x * K, py + BZ + SBH + y * K];

/* ---------- fondo ---------- */
const Fondo = () => {
  const t = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{ background: '#07080A' }}>
    <div style={{ position: 'absolute', width: 1500, height: 1500, left: -300 + Math.sin(t * .35) * 120, top: -600 + Math.cos(t * .3) * 90, borderRadius: '50%', background: `radial-gradient(circle, ${ACC}48, transparent 62%)`, filter: 'blur(30px)' }} />
    <div style={{ position: 'absolute', width: 1300, height: 1300, left: 300 + Math.cos(t * .28) * 140, top: 950 + Math.sin(t * .33) * 100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(61,123,255,.26), transparent 62%)', filter: 'blur(30px)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.55))' }} />
  </AbsoluteFill>;
};

/* ---------- textos ---------- */
const Titulo = ({ k, l1, l2, at = 0, y = 92, size = 80, op = 1 }) => {
  const f = useCurrentFrame() - at; const lh = Math.round(size * 1.14);
  const row = (txt, d) => <div style={{ overflow: 'hidden', height: lh }}>
    <div style={{ transform: `translateY(${ease(f, d, d + 34, lh + 8, 0)}px)`, opacity: ease(f, d, d + 18, 0, 1), font: `700 ${size}px/${lh}px ${FONT}`, letterSpacing: '-.035em', color: INK, whiteSpace: 'nowrap' }}>{txt}</div></div>;
  return <div style={{ position: 'absolute', left: 72, right: 50, top: y, opacity: op }}>
    {k && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, transform: `translateY(${ease(f, 0, 30, 20, 0)}px)`, opacity: ease(f, 0, 20, 0, 1), font: `700 26px ${FONT}`, letterSpacing: '.12em', textTransform: 'uppercase', color: ACC, marginBottom: 14 }}><span style={{ width: 10, height: 10, borderRadius: 5, background: ACC }} />{k}</div>}
    {row(l1, 4)}{l2 && row(l2, 11)}
  </div>;
};
const Sub = ({ children, at = 0, y = 352, op = 1 }) => { const f = useCurrentFrame() - at; return <div style={{ position: 'absolute', left: 72, right: 72, top: y, font: `500 31px/1.34 ${FONT}`, color: SOFT, opacity: ease(f, 6, 30, 0, 1) * op, transform: `translateY(${ease(f, 6, 36, 16, 0)}px)` }}>{children}</div>; };

/* aviso: una sola cápsula por escena; cambia el texto con un fundido corto, nunca desaparece entre avisos */
const Aviso = ({ calls, dur, y = 470 }) => {
  const f = useCurrentFrame(); if (!calls || !calls.length) return null;
  const first = s(calls[0][1]); if (f < first) return null;
  let i = 0; calls.forEach(([, a], k) => { if (f >= s(a)) i = k; });
  const lf = f - s(calls[i][1]);
  const a = ease(f, first, first + 24, 0, 1), b = ease(f, dur - 18, dur - 4, 1, 0);
  const txt = ease(lf, 0, 14, 0, 1), sl = ease(lf, 0, 18, 18, 0);
  const prev = i > 0 && lf < 10 ? calls[i - 1][0] : null;
  return <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', zIndex: 30, opacity: a * b, transform: `translateY(${(1 - a) * 24}px)` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 34px 18px 20px', borderRadius: 99, background: 'rgba(20,21,25,.94)', boxShadow: '0 24px 50px -10px rgba(0,0,0,.75), inset 0 1px 0 rgba(255,255,255,.14), 0 0 0 1.5px rgba(255,255,255,.08)' }}>
      <span style={{ width: 42, height: 42, borderRadius: 21, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      <span style={{ position: 'relative', font: `600 33px ${FONT}`, color: INK, whiteSpace: 'nowrap' }}>
        {prev && <span style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - txt }}>{prev}</span>}
        <span style={{ display: 'inline-block', opacity: txt, transform: `translateY(${sl}px)` }}>{calls[i][0]}</span>
      </span>
    </div></div>;
};

/* ---------- teléfono ---------- */
const Marco = ({ children, x = PX, y = PY, scale = 1, opacity = 1, tilt = 0, rot = 0, origin = '50% 30%' }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: PW, height: PH, opacity, transform: `${Math.abs(tilt) > .01 ? `perspective(2600px) rotateY(${tilt}deg) ` : ''}rotate(${rot}deg) scale(${scale})`, transformOrigin: origin }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: R, background: 'linear-gradient(145deg,#3a3d44,#0e0f12 40%,#2a2c32)', boxShadow: '0 70px 120px -30px rgba(0,0,0,.85), inset 0 0 0 2px rgba(255,255,255,.08), 0 0 80px rgba(255,59,48,.10)' }} />
    <div style={{ position: 'absolute', inset: BZ, borderRadius: R - BZ, overflow: 'hidden', background: '#0a0b0d' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: SBH, bottom: 0, overflow: 'hidden' }}>{children}</div>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: SBH, background: '#0a0b0d' }} />
      <div style={{ position: 'absolute', top: 13, left: 42, font: `600 21px ${FONT}`, color: '#fff' }}>9:41</div>
      <div style={{ position: 'absolute', top: 17, right: 40, display: 'flex', gap: 8, alignItems: 'center' }}><div style={{ width: 26, height: 14, borderRadius: 3, background: '#fff', opacity: .9 }} /><div style={{ width: 34, height: 16, borderRadius: 5, border: '2.5px solid #fff', position: 'relative' }}><div style={{ position: 'absolute', inset: 2, background: '#fff', borderRadius: 2, width: '78%' }} /></div></div>
      <div style={{ position: 'absolute', top: 10, left: '50%', width: 136, height: 36, marginLeft: -68, borderRadius: 30, background: '#000' }} />
    </div>
  </div>;

/* pasos: cada captura entra sobre la anterior; el toque marca dónde se apretó */
const Pasos = ({ steps }) => {
  const f = useCurrentFrame();
  return <>{steps.map((st, i) => {
    const at = s(st.at), lf = f - at; if (lf < 0) return null;
    const nxt = steps[i + 1]; if (nxt && f > s(nxt.at) + 24) return null;
    const p = i === 0 ? 1 : ease(lf, 0, 20, 0, 1);
    let sc = 0; if (st.scroll) { const [a, b, x0, x1] = st.scroll; sc = ease(f, s(a), s(b), x0, x1, io); }
    const tr = st.h ? travelOf(st.h) : 0;
    return <div key={i} style={{ position: 'absolute', inset: 0, opacity: i === 0 ? 1 : ease(lf, 0, 10, 0, 1), transform: `translateX(${(1 - p) * 40}px)` }}>
      <Img src={src(st.src)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateY(${-tr * sc}px)` }} />
      {st.pie && st.h ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: st.pie * K, overflow: 'hidden' }}>
        <Img src={src(st.src)} style={{ position: 'absolute', left: 0, top: -(st.h / 3 - st.pie) * K, width: '100%' }} /></div> : null}
    </div>;
  })}{steps.map((st, i) => st.tap ? <Toque key={'t' + i} x={st.tap[0] * K} y={st.tap[1] * K} at={s(st.at) - 14} /> : null)}</>;
};
const Toque = ({ x, y, at }) => {
  const f = useCurrentFrame() - at; if (f < -12 || f > 40) return null;
  const pre = ease(f, -12, 0, 0, 1), r = ease(f, 0, 34, 20, 96), o = ease(f, 4, 40, .8, 0);
  return <>
    <div style={{ position: 'absolute', left: x - 28, top: y - 28, width: 56, height: 56, borderRadius: 28, background: 'rgba(255,255,255,.92)', boxShadow: '0 6px 18px rgba(0,0,0,.4)', opacity: f < 0 ? pre * .92 : ease(f, 0, 18, .92, 0), transform: `scale(${f < 0 ? 1.25 - pre * .25 : ease(f, 0, 7, 1, .8)})` }} />
    {f >= 0 && <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '4px solid rgba(255,255,255,.85)', opacity: o }} />}
  </>;
};
/* cámara: lleva el punto tocado al centro del cuadro y se acerca; los textos se apartan */
const zoomK = (f, zooms) => { for (const [a, b, x, y, z] of zooms || []) { const A = s(a), B = s(b); if (f >= A && f <= B + 36) return { k: f < B ? ease(f, A, A + 36, 0, 1, io) : ease(f, B, B + 36, 1, 0, io), x, y, z }; } return { k: 0 }; };
const Camara = ({ zooms, children }) => {
  const f = useCurrentFrame(), Z = zoomK(f, zooms); if (!Z.k) return <AbsoluteFill>{children}</AbsoluteFill>;
  const [px, py] = puntoEnCuadro(Z.x, Z.y), sc = 1 + (Z.z - 1) * Z.k;
  const dx = (540 - px) * Z.k * .85, dy = (1230 - py) * Z.k;
  return <AbsoluteFill style={{ transform: `translate(${dx}px,${dy}px) scale(${sc})`, transformOrigin: `${px}px ${py}px` }}>{children}</AbsoluteFill>;
};

/* cámara del celular: visor, obturador, destello y miniatura */
const Visor = ({ c }) => {
  const f = useCurrentFrame(), A = s(c.from), B = s(c.to); if (f < A - 2 || f > B + 20) return null;
  const inn = ease(f, A, A + 22, 1, 0), outY = ease(f, B, B + 20, 0, 1, io);
  const hechos = c.shots.filter(t => f >= s(t) + 4).length;
  const flash = Math.max(0, ...c.shots.map(t => { const d = f - s(t); return d >= 0 && d < 10 ? 1 - d / 10 : 0; }));
  const press = Math.max(0, ...c.shots.map(t => { const d = f - s(t); return d >= -6 && d < 8 ? 1 - Math.abs(d) / 8 : 0; }));
  const encuadre = [[0, 0], [-30, 10], [25, -8]][Math.min(2, hechos)];
  return <div style={{ position: 'absolute', inset: 0, background: '#000', transform: `translateY(${(inn + outY) * 100}%)`, zIndex: 5 }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 70, height: 760, overflow: 'hidden' }}>
      <Img src={staticFile('montero.jpg')} style={{ position: 'absolute', height: '100%', left: '50%', transform: `translateX(-50%) translate(${ease(f, A, B, encuadre[0], encuadre[0] + 10)}px,${encuadre[1]}px) scale(${1.15 + (f - A) / 2000})` }} />
      {[1, 2].map(k => <div key={'v' + k} style={{ position: 'absolute', top: 0, bottom: 0, left: `${k * 33.33}%`, width: 1.5, background: 'rgba(255,255,255,.3)' }} />)}
      {[1, 2].map(k => <div key={'h' + k} style={{ position: 'absolute', left: 0, right: 0, top: `${k * 33.33}%`, height: 1.5, background: 'rgba(255,255,255,.3)' }} />)}
      <div style={{ position: 'absolute', left: '50%', top: '52%', width: 120, height: 120, marginLeft: -60, marginTop: -60, border: '3px solid #FFD60A', opacity: ease(f, A + 20, A + 30, 0, 1) * ease(f, A + 50, A + 70, 1, 0) }} />
    </div>
    <div style={{ position: 'absolute', top: 18, left: 0, right: 0, textAlign: 'center', font: `600 22px ${FONT}`, color: '#FFD60A', letterSpacing: '.08em' }}>FOTO</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 60px' }}>
      <div style={{ width: 86, height: 86, borderRadius: 14, overflow: 'hidden', border: '3px solid #fff', background: '#222' }}>{hechos > 0 && <Img src={staticFile('montero.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + hechos * .2})` }} />}</div>
      <div style={{ width: 132, height: 132, borderRadius: 66, border: '7px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 104, height: 104, borderRadius: 52, background: '#fff', transform: `scale(${1 - press * .14})` }} /></div>
      <div style={{ width: 86, textAlign: 'center', font: `700 30px ${FONT}`, color: '#fff' }}>{hechos}/3</div>
    </div>
    <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * .85 }} />
  </div>;
};

/* escena estándar */
const EscenaApp = ({ sc }) => {
  const f = useCurrentFrame(), dur = s(sc.dur), Z = zoomK(f, sc.zoom), op = 1 - Z.k * .9;
  const cam = sc.camara;
  return <AbsoluteFill>
    <Titulo k={sc.k} l1={sc.t1} l2={sc.t2} op={op} />
    <Sub op={op}>{sc.sub}</Sub>
    <Camara zooms={sc.zoom}>
      <Marco y={ease(f, 0, 44, PY + 200, PY)} tilt={ease(f, 0, 60, 10, 0)}>
        <Pasos steps={sc.steps} />
        {cam && <Toque x={cam.tap[0] * K} y={cam.tap[1] * K} at={s(cam.from) - 16} />}
        {cam && <Visor c={cam} />}
      </Marco>
    </Camara>
    <Aviso calls={sc.calls} dur={dur} />
  </AbsoluteFill>;
};

/* tarjeta flotante */
const Tarjeta = ({ src: sr, w, h, x, y, rot = 0, at = 0, z = 0, fl = 0, r = 30 }) => {
  const f = useCurrentFrame() - at, t = useCurrentFrame() / FPS; const p = ease(f, 0, 40, 0, 1);
  if (f < 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y + (1 - p) * 120 + Math.sin(t * 1.1 + fl) * 7, width: w, height: h, opacity: ease(f, 0, 16, 0, 1), transform: `rotate(${rot * (.4 + p * .6)}deg) scale(${.9 + p * .1})`, zIndex: z, borderRadius: r, overflow: 'hidden', boxShadow: '0 50px 90px -20px rgba(0,0,0,.8), 0 0 0 2px rgba(255,255,255,.08)' }}>
    <Img src={staticFile(sr)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>;
};

/* ---------- escenas especiales ---------- */
const Hook = () => {
  const f = useCurrentFrame(); const q = ['¿Tu automotora', 'todavía vive en', 'planillas y WhatsApp?'], f2 = s(2.7);
  return <AbsoluteFill>
    {f < f2 + 10 && <div style={{ position: 'absolute', left: 72, right: 50, top: 600, opacity: ease(f, f2 - 8, f2 + 6, 1, 0) }}>
      {q.map((t, i) => <div key={i} style={{ overflow: 'hidden', height: 112 }}><div style={{ transform: `translateY(${ease(f, 4 + i * 7, 40 + i * 7, 116, 0)}px)`, font: `700 96px/112px ${FONT}`, letterSpacing: '-.04em', color: i === 2 ? ACC : INK }}>{t}</div></div>)}
    </div>}
    {f >= f2 && <>
      <Tarjeta src="pubs/story-vitrina.jpg" w={330} h={586} x={60} y={1150} rot={-9} at={f2 + 10} z={1} />
      <Tarjeta src="cap2/panel-s.png" w={330} h={714} x={375} y={1030} at={f2 + 4} fl={2} z={3} r={42} />
      <Tarjeta src="pubs/post-ficha.jpg" w={380} h={475} x={650} y={1210} rot={8} at={f2 + 16} fl={4} z={2} />
      <div style={{ position: 'absolute', left: 72, right: 50, top: 300 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, opacity: ease(f, f2, f2 + 20, 0, 1), transform: `scale(${ease(f, f2, f2 + 40, .8, 1)})`, transformOrigin: 'left center', marginBottom: 36 }}>
          <div style={{ width: 96, height: 96, borderRadius: 30, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 56px ${FONT}`, color: '#fff', boxShadow: '0 20px 50px -10px rgba(255,59,48,.6)' }}>g</div>
          <div style={{ font: `700 72px ${FONT}`, letterSpacing: '-.03em', color: INK }}>gestix</div></div>
        {[['Ordena tu negocio.', INK, 6], ['Vende más autos.', ACC, 13]].map(([t, c, d], i) => <div key={i} style={{ overflow: 'hidden', height: 116 }}><div style={{ transform: `translateY(${ease(f, f2 + d, f2 + d + 34, 120, 0)}px)`, font: `700 100px/116px ${FONT}`, letterSpacing: '-.04em', color: c }}>{t}</div></div>)}
      </div>
    </>}
  </AbsoluteFill>;
};

const Publicaciones = () => {
  const f = useCurrentFrame(); const A = s(5.6), B = s(10.6), dur = s(15.5);
  const grid = ['post-vitrina', 'post-ficha', 'post-oferta', 'col-azul', 'post-premium', 'post-galeria', 'col-coral', 'a6-ficha', 'a9-oferta'];
  const Z = [[1.0, 4.2, 225, 690, 1.3]], z = zoomK(f, Z);
  return <AbsoluteFill>
    {f < A + 20 && <AbsoluteFill style={{ opacity: ease(f, A - 6, A + 14, 1, 0) }}>
      <Titulo k="04 · Publicaciones" l1="Posts para Instagram" l2="en un toque." op={1 - z.k * .9} />
      <Sub op={1 - z.k * .9}>Elige el diseño y la app arma la imagen con tu logo y tus datos.</Sub>
      <Camara zooms={Z}><Marco y={ease(f, 0, 44, PY + 200, PY)}><Pasos steps={[{ src: 'cap2/ed-post', at: 0 }, { src: 'cap2/ed-ficha', at: 1.85, tap: [172, 770] }, { src: 'cap2/ed-oferta', at: 3.25, tap: [278, 770] }, { src: 'cap2/ed-premium', at: 4.4 }]} /></Marco></Camara>
      <Aviso calls={[['5 diseños para cada auto', 0.6], ['Cambia el diseño con un toque', 1.8]]} dur={A + 10} />
    </AbsoluteFill>}
    {f >= A && f < B + 20 && <AbsoluteFill style={{ opacity: ease(f, B - 6, B + 14, 1, 0) }}>
      <Titulo k="04 · Publicaciones" l1="Tu Instagram," l2="siempre al día." at={A} />
      <div style={{ position: 'absolute', left: 90, right: 90, top: 560, borderRadius: 40, background: '#0F1013', boxShadow: '0 60px 120px -30px rgba(0,0,0,.9), 0 0 0 2px rgba(255,255,255,.07)', padding: 26, opacity: ease(f, A, A + 20, 0, 1), transform: `translateY(${ease(f, A, A + 40, 80, 0)}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '10px 6px 26px' }}>
          <div style={{ width: 96, height: 96, borderRadius: 48, padding: 5, background: `conic-gradient(${ACC},#FF9F0A,#FF2D55,${ACC})` }}><div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#16171B', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 30px ${FONT}`, color: INK, border: '4px solid #0F1013' }}>LA</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><span style={{ font: `700 34px ${FONT}`, color: INK }}>automotoralosandes</span><span style={{ font: `500 26px ${FONT}`, color: SOFT }}>Autos seminuevos · Santiago</span></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
          {grid.map((g, i) => { const d = A + 14 + i * 7; return <div key={g} style={{ aspectRatio: '4/5', overflow: 'hidden', borderRadius: 6, opacity: ease(f, d, d + 14, 0, 1), transform: `scale(${ease(f, d, d + 30, .7, 1)})` }}><Img src={staticFile(`pubs/${g}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>; })}
        </div>
      </div>
      <Aviso calls={[['Listas para compartir o descargar', 6.6]]} dur={B + 10} y={440} />
    </AbsoluteFill>}
    {f >= B && <AbsoluteFill>
      <Titulo k="04 · Publicaciones" l1="Y también" l2="historias." at={B} />
      <Sub at={B}>Con el formato justo para estados de WhatsApp e Instagram.</Sub>
      {[['pubs/story-vitrina.jpg', 70, 600, -5, 6], ['pubs/story-premium.jpg', 560, 660, 5, 18]].map(([sr, x, y, rot, d], i) => { const st = B + d; const p = ease(f, st, st + 40, 0, 1), barra = ease(f, st + 20, st + s(4), 0, 1, Easing.linear);
        return <div key={i} style={{ position: 'absolute', left: x, top: y + (1 - p) * 140, width: 450, height: 800, borderRadius: 34, overflow: 'hidden', opacity: ease(f, st, st + 16, 0, 1), transform: `rotate(${rot * p}deg)`, boxShadow: '0 60px 100px -20px rgba(0,0,0,.85)' }}>
          <Img src={staticFile(sr)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', left: 16, right: 16, top: 14, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.35)' }}><div style={{ width: `${barra * 100}%`, height: '100%', borderRadius: 3, background: '#fff' }} /></div>
        </div>; })}
      <Aviso calls={[['Muestra u oculta tu logo cuando quieras', 11.8]]} dur={dur} y={470} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

const Letreros = () => {
  const f = useCurrentFrame(); const A = s(3.4), B = s(7.4), dur = s(13);
  return <AbsoluteFill>
    {f < B + 20 && <AbsoluteFill style={{ opacity: ease(f, B - 6, B + 14, 1, 0) }}>
      <Titulo k="05 · Letreros" l1="Letreros para el" l2="vidrio, con QR." />
      <Sub>Imprímelo y pégalo en el auto. También una hoja tamaño carta.</Sub>
      <Marco y={ease(f, 0, 44, PY + 200, PY)} x={ease(f, A, A + 40, PX, -900, io)} tilt={ease(f, A, A + 40, 0, -18, io)}>
        <Pasos steps={[{ src: 'cap2/ed-hoja', at: 0 }, { src: 'cap2/ed-vidrio', at: 1.8, tap: [311, 540] }]} />
      </Marco>
      {f >= A - 10 && <>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 584, height: 1060, borderRadius: 44, overflow: 'hidden', opacity: ease(f, A - 10, A + 20, 0, 1), transform: `scale(${ease(f, A - 10, A + 50, 1.08, 1)})`, boxShadow: '0 60px 120px -30px rgba(0,0,0,.9)' }}>
          <Img src={staticFile('car-a4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${ease(f, A, B, 1.05, 1.14, Easing.linear)})` }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.45))' }} />
        </div>
        <div style={{ position: 'absolute', left: 300, top: 720, width: 470, height: 665, opacity: ease(f, A + 16, A + 36, 0, 1) }}>
          {/* sin 3D: la rotación en perspectiva hacía parpadear la imagen al renderizar */}
          <div style={{ width: '100%', height: '100%', transform: `translateY(${ease(f, A + 16, A + 60, 60, 0)}px) rotate(${ease(f, A + 16, A + 60, -8, -3)}deg) skewY(-2deg) scale(${ease(f, A + 16, A + 60, .9, 1)})`, borderRadius: 10, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,.6)' }}>
            <Img src={staticFile('pubs/vidrio-a4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(255,255,255,.22),rgba(255,255,255,0) 40%)' }} />
          </div>
        </div>
      </>}
      <Aviso calls={[['Elige: para el vidrio u hoja con QR', 1.2], ['Pégalo en el auto', 3.7]]} dur={B + 10} />
    </AbsoluteFill>}
    {f >= B && <AbsoluteFill>
      <Titulo k="05 · Letreros" l1="Escanean el QR" l2="y ven todo el auto." at={B} />
      <Sub at={B}>Fotos, ficha completa y el WhatsApp del vendedor.</Sub>
      <Marco y={ease(f, B, B + 44, PY + 260, PY)} tilt={ease(f, B, B + 60, -10, 0)}>
        <Pasos steps={[{ src: 'cap3/qr-ficha-l', at: 7.4, h: 6600, scroll: [8.8, 12.6, 0, 0.55] }]} />
        {/* visor del escáner antes de abrir la página */}
        {f < B + s(1.2) && <div style={{ position: 'absolute', inset: 0, background: '#000', opacity: ease(f, B + s(.9), B + s(1.2), 1, 0) }}>
          <Img src={staticFile('pubs/vidrio-a4.jpg')} style={{ position: 'absolute', width: '220%', left: '-6%', top: '-75%', filter: 'blur(1px)' }} />
          <div style={{ position: 'absolute', left: '22%', top: '34%', width: '56%', aspectRatio: '1', border: '6px solid #FFD60A', borderRadius: 24, transform: `scale(${ease(f, B, B + 30, 1.2, 1)})` }} />
        </div>}
      </Marco>
      <Aviso calls={[['Se abre la página del auto', 8.6], ['Te escriben directo por WhatsApp', 10.8]]} dur={dur} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

/* catálogo: cada vendedor tiene su propia página */
const Catalogo = () => {
  const f = useCurrentFrame(); const A = s(5.4), dur = s(15.5);
  const Z = [[2.6, 5.0, 195, 690, 1.32]], z = zoomK(f, Z);
  const mini = .68, mw = PW * mini, gap = 40, lx = (1080 - mw * 2 - gap) / 2;
  const Aro = ({ y, at }) => { const g = f - at; if (g < 0) return null; const p = .5 + .5 * Math.sin(g / 9); return <div style={{ position: 'absolute', left: 14 * K, right: 14 * K, top: y * K, height: 88 * K, borderRadius: 22 * K, border: `${6}px solid ${ACC}`, opacity: ease(g, 0, 14, 0, 1) * (.6 + .4 * p), boxShadow: `0 0 ${30 * p}px ${ACC}` }} />; };
  return <AbsoluteFill>
    {f < A + 20 && <AbsoluteFill style={{ opacity: ease(f, A - 6, A + 14, 1, 0) }}>
      <Titulo k="06 · Catálogo" l1="Cada vendedor," l2="su propia página." op={1 - z.k * .9} />
      <Sub op={1 - z.k * .9}>Su catálogo en línea con todos los autos publicados.</Sub>
      <Camara zooms={Z}><Marco y={ease(f, 0, 44, PY + 200, PY)}><Pasos steps={[{ src: 'cap2/vend-stock', at: 0 }, { src: 'cap2/catapp-vend', at: 1.45, tap: [195, 266] }]} /></Marco></Camara>
      <Aviso calls={[['Sesión de Marcela, vendedora', 0.3], ['Su enlace lleva su nombre y su WhatsApp', 2.7]]} dur={A + 10} />
    </AbsoluteFill>}
    {f >= A && <AbsoluteFill>
      <Titulo k="06 · Catálogo" l1="Cada enlace muestra" l2="sus propios datos." at={A} />
      <Sub at={A}>Comparte un vendedor: sale él. Comparte la empresa: sale la empresa.</Sub>
      {[[lx, 'Enlace de Marcela', [{ src: 'cap3/cat-vend-l', at: 5.4, h: 7800, scroll: [9.6, 12.2, 0, 0.18] }, { src: 'cap3/cat-det', at: 12.6 }], 498, 0],
        [lx + mw + gap, 'Enlace de la empresa', [{ src: 'cap3/cat-emp', at: 5.4 }], 510, 12]].map(([x, lab, st, ry, d], i) => {
        const p = ease(f, A + d, A + d + 40, 0, 1);
        return <React.Fragment key={i}>
          <div style={{ position: 'absolute', left: x, width: mw, top: 600 + (1 - p) * 120, opacity: p, textAlign: 'center' }}><span style={{ display: 'inline-block', padding: '12px 26px', borderRadius: 99, background: i === 0 ? ACC : 'rgba(255,255,255,.14)', font: `700 28px ${FONT}`, color: '#fff' }}>{lab}</span></div>
          <Marco x={x - (PW - mw) / 2} y={690 + (1 - p) * 160 - (PH - PH * mini) / 2} scale={mini} opacity={p} origin="50% 50%">
            <Pasos steps={st} />
            {f < A + s(6.9) && <Aro y={ry} at={A + s(1.6) + d} />}
          </Marco>
        </React.Fragment>; })}
      <Aviso calls={[['Marcela: su nombre y su WhatsApp', 6.8], ['Empresa: los datos de la empresa', 8.6], ['Las consultas le llegan a quien compartió', 12.6]]} dur={dur} y={1735} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

const CTA = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <Tarjeta src="pubs/story-vitrina.jpg" w={300} h={533} x={40} y={1190} rot={-9} at={10} z={1} />
    <Tarjeta src="cap3/cat-vend.png" w={320} h={692} x={380} y={1100} at={4} fl={2} z={3} r={42} />
    <Tarjeta src="pubs/vidrio-a4.jpg" w={300} h={425} x={740} y={1230} rot={9} at={16} fl={4} z={2} />
    <div style={{ position: 'absolute', left: 72, right: 50, top: 250 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22, opacity: ease(f, 0, 20, 0, 1), marginBottom: 48 }}>
        <div style={{ width: 100, height: 100, borderRadius: 32, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 58px ${FONT}`, color: '#fff', boxShadow: '0 20px 50px -10px rgba(255,59,48,.6)' }}>g</div>
        <div style={{ font: `700 76px ${FONT}`, letterSpacing: '-.03em', color: INK }}>gestix</div></div>
      {[['Stock, clientes,', INK, 6], ['publicaciones y caja.', INK, 12], ['Todo en tu bolsillo.', ACC, 18]].map(([t, c, d], i) => <div key={i} style={{ overflow: 'hidden', height: 108 }}><div style={{ transform: `translateY(${ease(f, d, d + 34, 112, 0)}px)`, font: `700 90px/108px ${FONT}`, letterSpacing: '-.04em', color: c }}>{t}</div></div>)}
      <div style={{ marginTop: 50, display: 'inline-block', padding: '30px 60px', borderRadius: 99, background: ACC, font: `700 46px ${FONT}`, color: '#fff', opacity: ease(f, 40, 60, 0, 1), transform: `scale(${ease(f, 40, 76, .85, 1)})`, boxShadow: '0 30px 70px -20px rgba(255,59,48,.7)' }}>Pruébalo gratis</div>
      <div style={{ marginTop: 28, font: `600 36px ${FONT}`, color: SOFT, opacity: ease(f, 56, 80, 0, 1) }}>renueva-weld.vercel.app</div>
    </div>
  </AbsoluteFill>;
};

/* ---------- montaje ---------- */
const Escena = ({ dur, children, last }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: last ? ease(f, dur - s(2.4), dur, 1, 0, io) : ease(f, dur - OV - 8, dur, 1, 0, io) }}>{children}</AbsoluteFill>; };
const ESPECIAL = { hook: Hook, pub: Publicaciones, letreros: Letreros, catalogo: Catalogo, cta: CTA };
let acc = 0; const SEQ = PLAN.scenes.map(sc => { const dur = s(sc.dur), from = acc; acc += dur - OV; return { sc, dur, from }; });
export const DURACION3 = acc + OV;
export const Video3 = () => <AbsoluteFill style={{ background: '#07080A' }}>
  <Fondo />
  {SEQ.map(({ sc, dur, from }, i) => { const C = ESPECIAL[sc.id]; return <Sequence key={sc.id} from={from} durationInFrames={dur}><Escena dur={dur} last={i === SEQ.length - 1}>{C ? <C /> : <EscenaApp sc={sc} />}</Escena></Sequence>; })}
  <Audio src={staticFile('musica.wav')} />
</AbsoluteFill>;
