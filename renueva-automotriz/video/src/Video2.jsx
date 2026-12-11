import React from 'react';
import { AbsoluteFill, Sequence, Img, Audio, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import PLAN from './plan.json';

/* =====================================================================
   GESTIX · video de 2 minutos (1080×1920, 60 fps)
   Pantallas reales de la app (capturas paso a paso), cámara que se acerca
   donde se toca (estilo OpenScreen), títulos que entran por líneas,
   avisos flotantes y música original con efectos sincronizados.
   ===================================================================== */
const FPS = PLAN.fps, OV = PLAN.ov, s = x => Math.round(x * FPS);
const ACC = '#FF3B30', INK = '#F5F5F7', SOFT = 'rgba(245,245,247,.7)';
const FONT = '"Inter Display","Inter",-apple-system,"SF Pro Display",system-ui,sans-serif';
const out = Easing.bezier(.16, 1, .3, 1), io = Easing.bezier(.65, 0, .35, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const ease = (f, a, b, from, to, e = out) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });
const img = n => staticFile(n.includes('/') || n.includes('.') ? n : `cap2/${n}.png`);

/* ---------- fondo ---------- */
const Fondo = () => {
  const t = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{ background: '#07080A' }}>
    <div style={{ position: 'absolute', width: 1500, height: 1500, left: -300 + Math.sin(t * .35) * 120, top: -560 + Math.cos(t * .3) * 90, borderRadius: '50%', background: `radial-gradient(circle, ${ACC}50, transparent 62%)`, filter: 'blur(30px)' }} />
    <div style={{ position: 'absolute', width: 1300, height: 1300, left: 300 + Math.cos(t * .28) * 140, top: 900 + Math.sin(t * .33) * 100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(61,123,255,.28), transparent 62%)', filter: 'blur(30px)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.55))' }} />
  </AbsoluteFill>;
};

/* ---------- textos ---------- */
const Titulo = ({ k, l1, l2, at = 0, y = 110, size = 88 }) => {
  const f = useCurrentFrame() - at; const lh = Math.round(size * 1.14);
  const row = (txt, d) => <div style={{ overflow: 'hidden', height: lh }}>
    <div style={{ transform: `translateY(${ease(f, d, d + 34, lh + 8, 0)}px)`, opacity: ease(f, d, d + 18, 0, 1), font: `700 ${size}px/${lh}px ${FONT}`, letterSpacing: '-.035em', color: INK, whiteSpace: 'nowrap' }}>{txt}</div></div>;
  return <div style={{ position: 'absolute', left: 80, right: 60, top: y }}>
    {k && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, transform: `translateY(${ease(f, 0, 30, 20, 0)}px)`, opacity: ease(f, 0, 20, 0, 1), font: `700 28px ${FONT}`, letterSpacing: '.12em', textTransform: 'uppercase', color: ACC, marginBottom: 18 }}><span style={{ width: 10, height: 10, borderRadius: 5, background: ACC }} />{k}</div>}
    {row(l1, 4)}{l2 && row(l2, 11)}
  </div>;
};
const Sub = ({ children, at = 0, y = 400 }) => { const f = useCurrentFrame() - at; return <div style={{ position: 'absolute', left: 80, right: 80, top: y, font: `500 33px/1.36 ${FONT}`, color: SOFT, opacity: ease(f, 6, 30, 0, 1), transform: `translateY(${ease(f, 6, 36, 16, 0)}px)` }}>{children}</div>; };

/* aviso flotante: entra, se queda hasta el siguiente y sale */
const Aviso = ({ text, from, to }) => {
  const f = useCurrentFrame(); if (f < from || f > to + 20) return null;
  const a = ease(f, from, from + 26, 0, 1), b = ease(f, to - 4, to + 14, 1, 0, io);
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1640, display: 'flex', justifyContent: 'center', zIndex: 20 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '22px 36px 22px 24px', borderRadius: 99, background: 'rgba(22,23,27,.86)', boxShadow: '0 30px 60px -10px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.14), 0 0 0 1.5px rgba(255,255,255,.08)', backdropFilter: 'blur(20px)',
      opacity: a * b, transform: `translateY(${(1 - a) * 40}px) scale(${.92 + a * .08})` }}>
      <span style={{ width: 46, height: 46, borderRadius: 23, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      <span style={{ font: `600 36px ${FONT}`, color: INK, whiteSpace: 'nowrap' }}>{text}</span>
    </div></div>;
};

/* ---------- teléfono ---------- */
const PW = 760, PH = 1640, BZ = 14, R = 112, SB = 70, PX = 160, PY = 560;
const K = (PW - BZ * 2) / 390;                 // px del video por px de la app
const VIS = PH - BZ * 2 - SB;
const travelOf = h => Math.max(0, (h / 3) * K - VIS);
const Marco = ({ children, x = PX, y = PY, scale = 1, opacity = 1, tilt = 0, rot = 0 }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: PW, height: PH, opacity, transform: `perspective(2600px) rotateY(${tilt}deg) rotate(${rot}deg) scale(${scale})`, transformOrigin: '50% 30%' }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: R, background: 'linear-gradient(145deg,#3a3d44,#0e0f12 40%,#2a2c32)', boxShadow: '0 80px 140px -30px rgba(0,0,0,.85), inset 0 0 0 2px rgba(255,255,255,.08), 0 0 90px rgba(255,59,48,.10)' }} />
    <div style={{ position: 'absolute', inset: BZ, borderRadius: R - BZ, overflow: 'hidden', background: '#0a0b0d' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: SB, bottom: 0, overflow: 'hidden' }}>{children}</div>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: SB, background: '#0a0b0d' }} />
      <div style={{ position: 'absolute', top: 18, left: 54, font: `600 28px ${FONT}`, color: '#fff' }}>9:41</div>
      <div style={{ position: 'absolute', top: 24, right: 52, display: 'flex', gap: 10, alignItems: 'center' }}><div style={{ width: 34, height: 18, borderRadius: 4, background: '#fff', opacity: .9 }} /><div style={{ width: 44, height: 20, borderRadius: 7, border: '3px solid #fff', position: 'relative' }}><div style={{ position: 'absolute', inset: 2, background: '#fff', borderRadius: 3, width: '78%' }} /></div></div>
      <div style={{ position: 'absolute', top: 14, left: '50%', width: 180, height: 46, marginLeft: -90, borderRadius: 40, background: '#000' }} />
    </div>
  </div>;

/* pasos de una pantalla: cada captura entra sobre la anterior; antes, el toque */
const Pasos = ({ steps }) => {
  const f = useCurrentFrame();
  return <>{steps.map((st, i) => {
    const at = s(st.at), lf = f - at; if (lf < 0) return null;
    const nxt = steps[i + 1]; if (nxt && f > s(nxt.at) + 30) return null;
    const p = i === 0 ? 1 : ease(lf, 0, 22, 0, 1);
    let sc = 0; if (st.scroll) { const [a, b, x0, x1] = st.scroll; sc = ease(f, s(a), s(b), x0, x1, io); }
    const tr = st.h ? travelOf(st.h) : 0;
    return <div key={i} style={{ position: 'absolute', inset: 0, opacity: i === 0 ? 1 : ease(lf, 0, 12, 0, 1), transform: `translateX(${(1 - p) * 60}px) scale(${.975 + p * .025})` }}>
      <Img src={img(st.src)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateY(${-tr * sc}px)` }} />
    </div>;
  })}{steps.map((st, i) => st.tap ? <Toque key={'t' + i} x={st.tap[0] * K} y={st.tap[1] * K} at={s(st.at) - 14} /> : null)}</>;
};
const Toque = ({ x, y, at }) => {
  const f = useCurrentFrame() - at; if (f < -10 || f > 44) return null;
  const pre = ease(f, -10, 0, 0, 1), r = ease(f, 0, 38, 26, 130), o = ease(f, 4, 44, .75, 0);
  return <>
    <div style={{ position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(255,255,255,.9)', boxShadow: '0 6px 20px rgba(0,0,0,.35)', opacity: f < 0 ? pre * .9 : ease(f, 0, 20, .9, 0), transform: `scale(${f < 0 ? 1.2 - pre * .2 : ease(f, 0, 8, 1, .82)})` }} />
    {f >= 0 && <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '4px solid rgba(255,255,255,.8)', opacity: o }} />}
  </>;
};
/* cámara: se acerca al punto tocado y vuelve */
const Camara = ({ zooms = [], children }) => {
  const f = useCurrentFrame(); let sc = 1, ox = 540, oy = 960;
  for (const [a, b, x, y, z] of zooms) {
    const A = s(a), B = s(b);
    if (f >= A - 1 && f <= B + 40) { const k = f < B ? ease(f, A, A + 36, 0, 1, io) : ease(f, B, B + 36, 1, 0, io); sc = 1 + (z - 1) * k; ox = PX + BZ + x * K; oy = PY + 40; }   // crece hacia abajo, sin tapar el título
  }
  return <AbsoluteFill style={{ transform: `scale(${sc})`, transformOrigin: `${ox}px ${oy}px` }}>{children}</AbsoluteFill>;
};

/* escena estándar a partir del plan */
const EscenaApp = ({ sc }) => {
  const f = useCurrentFrame(), dur = s(sc.dur);
  const calls = (sc.calls || []).map(([t, a], i, l) => ({ t, from: s(a), to: i < l.length - 1 ? s(l[i + 1][1]) - 6 : dur - 10 }));
  return <AbsoluteFill>
    <Titulo k={sc.k} l1={sc.t1} l2={sc.t2} />
    <Sub>{sc.sub}</Sub>
    <Camara zooms={sc.zoom}>
      <Marco y={ease(f, 0, 44, PY + 220, PY)} tilt={ease(f, 0, 60, 10, 0)}><Pasos steps={sc.steps} /></Marco>
    </Camara>
    {calls.map((c, i) => <Aviso key={i} text={c.t} from={c.from} to={c.to} />)}
  </AbsoluteFill>;
};

/* tarjeta flotante (publicaciones, letreros) */
const Tarjeta = ({ src, w, h, x, y, rot = 0, at = 0, z = 0, fl = 0, r = 30 }) => {
  const f = useCurrentFrame() - at, t = useCurrentFrame() / FPS; const p = ease(f, 0, 40, 0, 1);
  if (f < 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y + (1 - p) * 120 + Math.sin(t * 1.1 + fl) * 7, width: w, height: h, opacity: ease(f, 0, 16, 0, 1), transform: `rotate(${rot * (.4 + p * .6)}deg) scale(${.9 + p * .1})`, zIndex: z, borderRadius: r, overflow: 'hidden', boxShadow: '0 50px 90px -20px rgba(0,0,0,.8), 0 0 0 2px rgba(255,255,255,.08)' }}>
    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>;
};

/* ---------- escenas especiales ---------- */
const Hook = () => {
  const f = useCurrentFrame();
  const q = ['¿Tu automotora', 'todavía vive en', 'planillas y WhatsApp?'];
  const fase2 = s(2.7);
  return <AbsoluteFill>
    {f < fase2 + 10 && <div style={{ position: 'absolute', left: 80, right: 60, top: 560, opacity: ease(f, fase2 - 8, fase2 + 6, 1, 0) }}>
      {q.map((t, i) => <div key={i} style={{ overflow: 'hidden', height: 112 }}><div style={{ transform: `translateY(${ease(f, 4 + i * 7, 40 + i * 7, 116, 0)}px)`, font: `700 96px/112px ${FONT}`, letterSpacing: '-.04em', color: i === 2 ? ACC : INK }}>{t}</div></div>)}
    </div>}
    {f >= fase2 && <>
      <Tarjeta src="pubs/story-vitrina.jpg" w={330} h={586} x={60} y={1130} rot={-9} at={fase2 + 10} fl={0} z={1} />
      <Tarjeta src="cap2/panel-s.png" w={330} h={714} x={375} y={1010} rot={0} at={fase2 + 4} fl={2} z={3} r={46} />
      <Tarjeta src="pubs/post-ficha.jpg" w={380} h={475} x={650} y={1190} rot={8} at={fase2 + 16} fl={4} z={2} />
      <div style={{ position: 'absolute', left: 80, right: 60, top: 300 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, opacity: ease(f, fase2, fase2 + 20, 0, 1), transform: `scale(${ease(f, fase2, fase2 + 40, .8, 1)})`, transformOrigin: 'left center', marginBottom: 36 }}>
          <div style={{ width: 96, height: 96, borderRadius: 30, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 56px ${FONT}`, color: '#fff', boxShadow: '0 20px 50px -10px rgba(255,59,48,.6)' }}>g</div>
          <div style={{ font: `700 72px ${FONT}`, letterSpacing: '-.03em', color: INK }}>gestix</div></div>
        {[['Ordena tu negocio.', INK, 6], ['Vende más autos.', ACC, 13]].map(([t, c, d], i) => <div key={i} style={{ overflow: 'hidden', height: 116 }}><div style={{ transform: `translateY(${ease(f, fase2 + d, fase2 + d + 34, 120, 0)}px)`, font: `700 100px/116px ${FONT}`, letterSpacing: '-.04em', color: c }}>{t}</div></div>)}
      </div>
    </>}
  </AbsoluteFill>;
};

const PUB_TAPS = [{ src: 'ed-post', at: 0 }, { src: 'ed-ficha', at: 1.85, tap: [172, 770] }, { src: 'ed-oferta', at: 3.25, tap: [278, 770] }, { src: 'ed-premium', at: 4.4 }];
const Publicaciones = () => {
  const f = useCurrentFrame(); const A = s(5.6), B = s(10.6);
  const grid = ['post-vitrina', 'post-ficha', 'post-oferta', 'col-azul', 'post-premium', 'post-galeria', 'col-coral', 'a6-ficha', 'a9-oferta'];
  return <AbsoluteFill>
    {f < A + 20 && <AbsoluteFill style={{ opacity: ease(f, A - 6, A + 14, 1, 0) }}>
      <Titulo k="04 · Publicaciones" l1="Posts para Instagram" l2="en un toque." />
      <Sub>Elige el diseño y la app arma la imagen con tu logo y tus datos.</Sub>
      <Camara zooms={[[1.2, 3.9, 225, 700, 1.25]]}><Marco y={ease(f, 0, 44, PY + 220, PY)}><Pasos steps={PUB_TAPS} /></Marco></Camara>
      <Aviso text="5 diseños, tus colores y tu logo" from={s(1)} to={A - 10} />
    </AbsoluteFill>}
    {f >= A && f < B + 20 && <AbsoluteFill style={{ opacity: ease(f, B - 6, B + 14, 1, 0) }}>
      <Titulo k="04 · Publicaciones" l1="Tu Instagram," l2="siempre al día." at={A} />
      <div style={{ position: 'absolute', left: 90, right: 90, top: 470, borderRadius: 40, background: '#0F1013', boxShadow: '0 60px 120px -30px rgba(0,0,0,.9), 0 0 0 2px rgba(255,255,255,.07)', padding: 26, opacity: ease(f, A, A + 20, 0, 1), transform: `translateY(${ease(f, A, A + 40, 80, 0)}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '10px 6px 26px' }}>
          <div style={{ width: 96, height: 96, borderRadius: 48, padding: 5, background: `conic-gradient(${ACC},#FF9F0A,#FF2D55,${ACC})` }}><div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#16171B', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 30px ${FONT}`, color: INK, border: '4px solid #0F1013' }}>LA</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><span style={{ font: `700 34px ${FONT}`, color: INK }}>automotoralosandes</span><span style={{ font: `500 26px ${FONT}`, color: SOFT }}>Autos seminuevos · Santiago</span></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
          {grid.map((g, i) => { const d = A + 14 + i * 7; return <div key={g} style={{ aspectRatio: '4/5', overflow: 'hidden', borderRadius: 6, opacity: ease(f, d, d + 14, 0, 1), transform: `scale(${ease(f, d, d + 30, .7, 1)})` }}><Img src={staticFile(`pubs/${g}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>; })}
        </div>
      </div>
      <Aviso text="Listas para compartir o descargar" from={A + s(1.6)} to={B - 10} />
    </AbsoluteFill>}
    {f >= B && <AbsoluteFill>
      <Titulo k="04 · Publicaciones" l1="Y también" l2="historias." at={B} />
      <Sub at={B}>Con el formato justo para estados de WhatsApp e Instagram.</Sub>
      {[['pubs/story-vitrina.jpg', 70, 560, -5, 6], ['pubs/story-premium.jpg', 560, 620, 5, 18]].map(([src, x, y, rot, d], i) => { const st = B + d; const p = ease(f, st, st + 40, 0, 1), barra = ease(f, st + 20, st + s(4), 0, 1, Easing.linear);
        return <div key={i} style={{ position: 'absolute', left: x, top: y + (1 - p) * 140, width: 450, height: 800, borderRadius: 34, overflow: 'hidden', opacity: ease(f, st, st + 16, 0, 1), transform: `rotate(${rot * p}deg)`, boxShadow: '0 60px 100px -20px rgba(0,0,0,.85)' }}>
          <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', left: 16, right: 16, top: 14, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.35)' }}><div style={{ width: `${barra * 100}%`, height: '100%', borderRadius: 3, background: '#fff' }} /></div>
        </div>; })}
      <Aviso text="Muestra u oculta tu logo cuando quieras" from={B + s(1.2)} to={s(15.5) - 10} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

const Letreros = () => {
  const f = useCurrentFrame(); const A = s(3.4);
  return <AbsoluteFill>
    <Titulo k="05 · Letreros" l1="Letreros para el" l2="vidrio, con QR." />
    <Sub>Imprímelo y pégalo en el auto: el QR abre sus fotos y su precio.</Sub>
    <Marco y={ease(f, 0, 44, PY + 220, PY)} x={ease(f, A, A + 40, PX, -900, io)} tilt={ease(f, A, A + 40, 0, -18, io)}>
      <Pasos steps={[{ src: 'ed-hoja', at: 0 }, { src: 'ed-vidrio', at: 1.8, tap: [311, 540] }]} />
    </Marco>
    {f >= A - 10 && <>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 560, height: 1040, borderRadius: 44, overflow: 'hidden', opacity: ease(f, A - 10, A + 20, 0, 1), transform: `scale(${ease(f, A - 10, A + 50, 1.08, 1)})`, boxShadow: '0 60px 120px -30px rgba(0,0,0,.9)' }}>
        <Img src={staticFile('car-a4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${ease(f, A, s(8.5), 1.05, 1.15, Easing.linear)})` }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.45))' }} />
      </div>
      <div style={{ position: 'absolute', left: 300, top: 700, width: 470, height: 665, perspective: '1600px', opacity: ease(f, A + 16, A + 36, 0, 1) }}>
        <div style={{ width: '100%', height: '100%', transform: `rotateY(${ease(f, A + 16, A + 60, -40, -14)}deg) rotateX(4deg) rotateZ(-2deg) translateY(${ease(f, A + 16, A + 60, 60, 0)}px)`, borderRadius: 10, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,.6)' }}>
          <Img src={staticFile('pubs/vidrio-a4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(255,255,255,.22),rgba(255,255,255,0) 40%)' }} />
        </div>
      </div>
      <Aviso text="Escanean el QR y ven el auto" from={A + s(1.2)} to={s(8.5) - 10} />
    </>}
  </AbsoluteFill>;
};

const CTA = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <Tarjeta src="pubs/story-vitrina.jpg" w={300} h={533} x={40} y={1190} rot={-9} at={10} fl={0} z={1} />
    <Tarjeta src="cap2/alta8.png" w={320} h={692} x={380} y={1100} rot={0} at={4} fl={2} z={3} r={44} />
    <Tarjeta src="pubs/vidrio-a4.jpg" w={300} h={425} x={740} y={1230} rot={9} at={16} fl={4} z={2} />
    <div style={{ position: 'absolute', left: 80, right: 60, top: 260 }}>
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
const ESPECIAL = { hook: Hook, pub: Publicaciones, letreros: Letreros, cta: CTA };
let acc = 0; const SEQ = PLAN.scenes.map(sc => { const dur = s(sc.dur), from = acc; acc += dur - OV; return { sc, dur, from }; });
export const DURACION2 = acc + OV;
export const Video2 = () => <AbsoluteFill style={{ background: '#07080A' }}>
  <Fondo />
  {SEQ.map(({ sc, dur, from }, i) => { const C = ESPECIAL[sc.id]; return <Sequence key={sc.id} from={from} durationInFrames={dur}><Escena dur={dur} last={i === SEQ.length - 1}>{C ? <C /> : <EscenaApp sc={sc} />}</Escena></Sequence>; })}
  <Audio src={staticFile('musica.wav')} />
</AbsoluteFill>;
