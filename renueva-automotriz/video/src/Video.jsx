import React from 'react';
import { AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, Easing, spring, useVideoConfig } from 'remotion';

const FPS = 60, s = x => Math.round(x * FPS);
const ACC = '#FF3B30', INK = '#F5F5F7', SOFT = 'rgba(245,245,247,.68)';
const FONT = '"Inter Display","Inter",-apple-system,"SF Pro Display",system-ui,sans-serif';
const out = Easing.bezier(.16, 1, .3, 1), io = Easing.bezier(.65, 0, .35, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const ease = (f, a, b, from, to, e = out) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });

/* ---------- fondo con luz ambiental que respira ---------- */
const Fondo = ({ hue = ACC }) => {
  const f = useCurrentFrame(), t = f / FPS;
  return <AbsoluteFill style={{ background: '#07080A' }}>
    <div style={{ position: 'absolute', width: 1500, height: 1500, left: -300 + Math.sin(t * .35) * 120, top: -500 + Math.cos(t * .3) * 90, borderRadius: '50%', background: `radial-gradient(circle, ${hue}55, transparent 62%)`, filter: 'blur(30px)' }} />
    <div style={{ position: 'absolute', width: 1300, height: 1300, left: 300 + Math.cos(t * .28) * 140, top: 900 + Math.sin(t * .33) * 100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(61,123,255,.30), transparent 62%)', filter: 'blur(30px)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.55))' }} />
  </AbsoluteFill>;
};

/* ---------- texto de cada escena ---------- */
const Titulo = ({ kicker, l1, l2, at = 0, y = 120 }) => {
  const f = useCurrentFrame() - at;
  const row = (txt, d, big = true) => <div style={{ overflow: 'hidden', height: big ? 104 : 104 }}>
    <div style={{ transform: `translateY(${ease(f, d, d + 34, 112, 0)}px)`, opacity: ease(f, d, d + 20, 0, 1), font: `700 92px/104px ${FONT}`, letterSpacing: '-.035em', color: INK, whiteSpace: 'nowrap' }}>{txt}</div></div>;
  return <div style={{ position: 'absolute', left: 80, right: 80, top: y }}>
    {kicker && <div style={{ transform: `translateY(${ease(f, 0, 30, 24, 0)}px)`, opacity: ease(f, 0, 22, 0, 1), font: `600 30px ${FONT}`, letterSpacing: '.14em', textTransform: 'uppercase', color: ACC, marginBottom: 22 }}>{kicker}</div>}
    {row(l1, 4)}{l2 && row(l2, 12)}
  </div>;
};
const Sub = ({ children, at = 0, y = 410 }) => { const f = useCurrentFrame() - at; return <div style={{ position: 'absolute', left: 80, right: 80, top: y, font: `500 34px/1.36 ${FONT}`, color: SOFT, opacity: ease(f, 0, 24, 0, 1), transform: `translateY(${ease(f, 0, 30, 20, 0)}px)` }}>{children}</div>; };

/* ---------- teléfono ---------- */
const PW = 760, PH = 1640, BZ = 14, R = 112, SB = 70;
const Telefono = ({ src, scroll = 0, imgH = 2532, x = 160, y = 560, rot = 0, scale = 1, opacity = 1, children, tilt = 0 }) => {
  const k = (PW - BZ * 2) / 1170, travel = Math.max(0, imgH * k - (PH - BZ * 2 - SB));
  return <div style={{ position: 'absolute', left: x, top: y, width: PW, height: PH, opacity, transform: `perspective(2400px) rotateY(${tilt}deg) rotate(${rot}deg) scale(${scale})`, transformOrigin: '50% 30%' }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: R, background: 'linear-gradient(145deg,#3a3d44,#0e0f12 40%,#2a2c32)', boxShadow: '0 80px 140px -30px rgba(0,0,0,.85), 0 0 0 2px rgba(255,255,255,.08) inset, 0 0 80px rgba(255,59,48,.10)' }} />
    <div style={{ position: 'absolute', inset: BZ, borderRadius: R - BZ, overflow: 'hidden', background: '#0a0b0d' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: SB, bottom: 0, overflow: 'hidden' }}>
        <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateY(${-travel * scroll}px)` }} />
        {children}
      </div>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: SB, background: '#0a0b0d' }} />
      <div style={{ position: 'absolute', top: 18, left: 54, font: `600 28px ${FONT}`, color: '#fff' }}>9:41</div>
      <div style={{ position: 'absolute', top: 24, right: 52, display: 'flex', gap: 10, alignItems: 'center' }}><div style={{ width: 34, height: 18, borderRadius: 4, background: '#fff', opacity: .9 }} /><div style={{ width: 44, height: 20, borderRadius: 7, border: '3px solid #fff', position: 'relative' }}><div style={{ position: 'absolute', inset: 2, background: '#fff', borderRadius: 3, width: '78%' }} /></div></div>
      <div style={{ position: 'absolute', top: 14, left: '50%', width: 180, height: 46, marginLeft: -90, borderRadius: 40, background: '#000' }} />
    </div>
  </div>;
};
/* capa de pantalla que aparece sobre otra (cambio de pantalla) */
const Pantalla = ({ src, at, dur = 26, dir = 1, scroll = 0, imgH }) => {
  const f = useCurrentFrame() - at, k = (PW - BZ * 2) / 1170, travel = Math.max(0, imgH * k - (PH - BZ * 2 - SB));
  if (f < 0) return null;
  const p = ease(f, 0, dur, 0, 1);
  return <div style={{ position: 'absolute', inset: 0, opacity: ease(f, 0, 14, 0, 1), transform: `translateX(${(1 - p) * 80 * dir}px) scale(${.97 + p * .03})` }}>
    <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateY(${-travel * scroll}px)` }} /></div>;
};
/* toque del dedo */
const Toque = ({ x, y, at }) => { const f = useCurrentFrame() - at; if (f < 0 || f > 46) return null; const r = ease(f, 0, 40, 20, 150), o = ease(f, 6, 46, .7, 0);
  return <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: 'rgba(255,255,255,.35)', border: '3px solid rgba(255,255,255,.7)', opacity: o * (f < 6 ? f / 6 : 1) }} />; };

/* ---------- tarjetas de publicaciones ---------- */
const Cartel = ({ src, w, h, x, y, rot = 0, at = 0, label, z = 0, fl = 0 }) => {
  const f = useCurrentFrame() - at, t = useCurrentFrame() / FPS;
  const p = ease(f, 0, 40, 0, 1);
  return <div style={{ position: 'absolute', left: x, top: y + (1 - p) * 140 + Math.sin(t * 1.1 + fl) * 8, width: w, height: h, opacity: ease(f, 0, 18, 0, 1), transform: `rotate(${rot * (.4 + p * .6)}deg) scale(${.9 + p * .1})`, zIndex: z, borderRadius: 34, overflow: 'hidden', boxShadow: '0 50px 90px -20px rgba(0,0,0,.8), 0 0 0 2px rgba(255,255,255,.09)' }}>
    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    {label && <div style={{ position: 'absolute', left: 20, bottom: 20, padding: '10px 22px', borderRadius: 99, background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(10px)', font: `600 26px ${FONT}`, color: '#fff' }}>{label}</div>}
  </div>;
};
const Chip = ({ children, at = 0, x, y }) => { const f = useCurrentFrame() - at; return <div style={{ position: 'absolute', left: x, top: y, padding: '16px 34px', borderRadius: 99, background: 'rgba(255,255,255,.12)', border: '2px solid rgba(255,255,255,.18)', font: `600 34px ${FONT}`, color: INK, opacity: ease(f, 0, 16, 0, 1), transform: `translateY(${ease(f, 0, 26, 30, 0)}px) scale(${ease(f, 0, 26, .9, 1)})` }}>{children}</div>; };

/* ---------- escenas ---------- */
const Escena = ({ dur, children, fin = 14 }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: ease(f, dur - fin, dur, 1, 0, io) }}>{children}</AbsoluteFill>; };

const Hook = () => { const f = useCurrentFrame();
  return <AbsoluteFill>
    <Cartel src="pubs/story-vitrina.jpg" w={380} h={676} x={90} y={1040} rot={-9} at={30} fl={0} z={1} />
    <Cartel src="pubs/post-ficha.jpg" w={460} h={575} x={560} y={1010} rot={7} at={44} fl={2} z={2} />
    <Cartel src="pubs/col-azul.jpg" w={430} h={538} x={330} y={1210} rot={-2} at={58} fl={4} z={3} />
    <div style={{ position: 'absolute', left: 80, top: 250 }}>
      <div style={{ opacity: ease(f, 0, 20, 0, 1), transform: `translateY(${ease(f, 0, 34, 20, 0)}px)`, display: 'flex', alignItems: 'center', gap: 18, marginBottom: 40 }}>
        <div style={{ width: 70, height: 70, borderRadius: 22, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 40px ${FONT}`, color: '#fff' }}>g</div>
        <div style={{ font: `700 44px ${FONT}`, color: INK, letterSpacing: '-.02em' }}>gestix</div></div>
      {[['Vende más', 8], ['autos, con', 16], ['menos esfuerzo.', 24]].map(([t, d], i) => <div key={i} style={{ overflow: 'hidden', height: 120 }}><div style={{ transform: `translateY(${ease(f, d, d + 36, 130, 0)}px)`, font: `700 108px/120px ${FONT}`, letterSpacing: '-.04em', color: i === 2 ? ACC : INK }}>{t}</div></div>)}
    </div>
  </AbsoluteFill>; };

const Mundos = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Titulo kicker="Para tu negocio" l1="Cada negocio," l2="su propio mundo." />
    <Sub at={20}>Autos, propiedades o tienda. Inventario, caja y equipo separados.</Sub>
    <Telefono src="cap/lobby.png" y={ease(f, 0, 50, 820, 560)} tilt={ease(f, 0, 70, 14, 0)}>
      <Toque x={540} y={470} at={s(2.6)} />
      <Pantalla src="cap/panel-s.png" at={s(2.9)} /></Telefono>
  </AbsoluteFill>; };

const Panel = () => { const f = useCurrentFrame(); const sc = ease(f, s(.6), s(3.6), 0, 1, io);
  return <AbsoluteFill><Titulo kicker="Tu panel" l1="Tu ganancia," l2="en una mirada." />
    <Sub at={20}>Utilidad, ventas y comisiones del mes, al instante.</Sub>
    <Telefono src="cap/panel.png" imgH={6300} scroll={sc * .62} y={560} /></AbsoluteFill>; };

const Stock = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Titulo kicker="Tu stock" l1="Ingresa un auto" l2="en segundos." />
    <Sub at={20}>Fotos, precio y datos. Todo ordenado y a un toque.</Sub>
    <Telefono src="cap/stock-s.png" y={560}>
      <Toque x={600} y={95} at={s(1.6)} />
      <Pantalla src="cap/nuevo.png" at={s(1.9)} dir={0} /></Telefono></AbsoluteFill>; };

const Ficha = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Titulo kicker="Cada auto" l1="Su ficha y su" l2="estudio de mercado." />
    <Sub at={20}>Compara con avisos parecidos y fija el precio correcto.</Sub>
    <Telefono src="cap/item.png" y={560}><Toque x={380} y={1015} at={s(1.6)} /><Pantalla src="cap/mercado.png" at={s(1.9)} /></Telefono></AbsoluteFill>; };

/* ---- publicaciones: el corazón del video ---- */
const PubIntro = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Titulo kicker="Publicaciones" l1="Crea posts, historias" l2="y hojas en un toque." />
    <Sub at={24}>Con tu logo, tus colores y tus datos. Listas para Instagram y WhatsApp.</Sub>
    <Telefono src="cap/ed-post.png" y={ease(f, 0, 50, 820, 580)} /></AbsoluteFill>; };

const PubDisenos = () => { const f = useCurrentFrame(); const T = ['vitrina', 'ficha', 'oferta', 'galeria', 'premium']; const per = s(1.5), i = Math.min(4, Math.floor(f / per)), lf = f - i * per;
  return <AbsoluteFill><Titulo kicker="Diseños" l1="5 diseños" l2="por cada auto." />
    <div style={{ position: 'absolute', left: 130, top: 520, width: 820, height: 1025 }}>
      {T.map((t, k) => { const ff = f - k * per, show = ease(ff, 0, 22, 0, 1), gone = k < i ? ease(f - (k + 1) * per, 0, 22, 1, 0) : 1; const o = k === i ? show : (k === i - 1 ? gone : 0);
        return <div key={t} style={{ position: 'absolute', inset: 0, opacity: o, transform: `translateX(${k === i ? ease(ff, 0, 34, 120, 0) : (k === i - 1 ? ease(f - (k + 1) * per, 0, 34, 0, -120) : 0)}px) scale(${k === i ? ease(ff, 0, 34, .94, 1) : 1})`, borderRadius: 38, overflow: 'hidden', boxShadow: '0 70px 120px -30px rgba(0,0,0,.85), 0 0 0 2px rgba(255,255,255,.1)' }}><Img src={staticFile(`pubs/post-${t}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>; })}
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1610, display: 'flex', justifyContent: 'center', gap: 14 }}>{T.map((t, k) => <div key={k} style={{ width: k === i ? 54 : 14, height: 14, borderRadius: 9, background: k === i ? ACC : 'rgba(255,255,255,.28)', transition: 'none' }} />)}</div>
  </AbsoluteFill>; };

const PubColores = () => { const f = useCurrentFrame(); const C = [['lime', '#FF3B30'], ['azul', '#3D7BFF'], ['coral', '#FFC93C'], ['violeta', '#FFFFFF']]; const per = s(1.25), i = Math.min(3, Math.floor(f / per));
  return <AbsoluteFill><Titulo kicker="Tu marca" l1="Tus colores," l2="tu estilo." />
    <div style={{ position: 'absolute', left: 130, top: 520, width: 820, height: 1025, borderRadius: 38, overflow: 'hidden', boxShadow: '0 70px 120px -30px rgba(0,0,0,.85), 0 0 0 2px rgba(255,255,255,.1)' }}>
      {C.map(([k], j) => <Img key={k} src={staticFile(`pubs/col-${k}.jpg`)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: j <= i ? 1 : 0, clipPath: j === i && j > 0 ? `circle(${ease(f - j * per, 0, 28, 0, 1300)}px at 50% 88%)` : undefined }} />)}
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1610, display: 'flex', justifyContent: 'center', gap: 34 }}>{C.map(([k, c], j) => <div key={k} style={{ width: j === i ? 84 : 64, height: j === i ? 84 : 64, borderRadius: '50%', background: c, boxShadow: j === i ? `0 0 0 6px #07080A, 0 0 0 10px ${c}` : 'none', opacity: j <= i ? 1 : .45 }} />)}</div>
  </AbsoluteFill>; };

const PubHistoria = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Titulo kicker="Historias" l1="Historias que" l2="venden solas." />
    <Cartel src="pubs/story-vitrina.jpg" w={520} h={924} x={90} y={560} rot={-4} at={4} fl={0} z={2} />
    <Cartel src="pubs/story-premium.jpg" w={520} h={924} x={470} y={680} rot={5} at={20} fl={2} z={1} />
    <Chip x={90} y={1620} at={44}>Con tu logo</Chip><Chip x={420} y={1620} at={56}>Tu precio</Chip><Chip x={700} y={1620} at={68}>Tu contacto</Chip></AbsoluteFill>; };

const PubVidrio = () => { const f = useCurrentFrame(); const cam = ease(f, 0, s(3.2), 0, 1, io);
  return <AbsoluteFill><Titulo kicker="Para el vidrio" l1="La ficha para el" l2="vidrio, con QR." />
    <Sub at={20}>Imprímela y pégala en el auto. El QR lleva a su página.</Sub>
    <div style={{ position: 'absolute', left: 190, top: 560, width: 700, height: 990, transform: `perspective(2000px) rotateX(${ease(f, 0, 50, 24, 0)}deg) rotateZ(${-3 + cam * 2}deg)`, borderRadius: 14, overflow: 'hidden', boxShadow: '0 70px 120px -20px rgba(0,0,0,.85)', background: '#fff' }}><Img src={staticFile('pubs/vidrio-a4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
    <div style={{ position: 'absolute', left: 560 - ease(f, s(1.6), s(2.4), 0, 0), top: 1420, opacity: ease(f, s(1.8), s(2.3), 0, 1), transform: `translateY(${ease(f, s(1.8), s(2.5), 30, 0)}px)` }}>
      <div style={{ padding: '18px 34px', borderRadius: 99, background: 'rgba(255,255,255,.14)', border: '2px solid rgba(255,255,255,.22)', font: `600 34px ${FONT}`, color: INK }}>Escanea y ve el auto</div></div>
  </AbsoluteFill>; };

const PubMarca = () => { const f = useCurrentFrame(); const on = f < s(2.2);
  return <AbsoluteFill><Titulo kicker="Tú decides" l1="¿Con tu logo?" l2="Tú eliges." />
    <Sub at={20}>Muestra u oculta el logo y el nombre de tu empresa.</Sub>
    <div style={{ position: 'absolute', left: 150, top: 560, width: 780, height: 975, borderRadius: 38, overflow: 'hidden', boxShadow: '0 70px 120px -30px rgba(0,0,0,.85), 0 0 0 2px rgba(255,255,255,.1)' }}>
      <Img src={staticFile('pubs/col-lime.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <Img src={staticFile('pubs/sinmarca.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: ease(f, s(2.2), s(2.6), 0, 1) }} /></div>
    <div style={{ position: 'absolute', left: 190, top: 1590, width: 700, height: 120, borderRadius: 60, background: 'rgba(255,255,255,.1)', border: '2px solid rgba(255,255,255,.18)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px', font: `600 36px ${FONT}`, color: INK }}>
      Logo y nombre
      <div style={{ width: 130, height: 76, borderRadius: 40, background: on ? ACC : 'rgba(255,255,255,.25)', position: 'relative', transition: 'none' }}><div style={{ position: 'absolute', top: 7, left: ease(f, s(2.0), s(2.3), 61, 7), width: 62, height: 62, borderRadius: '50%', background: '#fff' }} /></div></div>
  </AbsoluteFill>; };

const Propuesta = () => { const f = useCurrentFrame(); const sc = ease(f, s(.8), s(4), 0, 1, io);
  return <AbsoluteFill><Titulo kicker="Propuesta" l1="Cotiza y cierra" l2="con crédito." />
    <Sub at={20}>Precio, pie y cuotas con tu logo, listo para WhatsApp.</Sub>
    <Telefono src="cap/propuesta-l.png" imgH={7200} scroll={sc * .5} y={560} /></AbsoluteFill>; };

const Ventas = () => { const f = useCurrentFrame(); const sc = ease(f, s(.6), s(3.4), 0, 1, io);
  return <AbsoluteFill><Titulo kicker="Tu dinero" l1="Ventas, caja y" l2="comisiones al día." />
    <Sub at={20}>Cada venta con su utilidad. Cada gasto registrado.</Sub>
    <Telefono src="cap/ventas.png" imgH={6300} scroll={sc * .4} y={560}>
      <Pantalla src="cap/caja.png" at={s(2.4)} imgH={6300} scroll={0} /></Telefono></AbsoluteFill>; };

const Equipo = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Titulo kicker="Tu equipo" l1="Vendedores con" l2="su propio perfil." />
    <Sub at={20}>Sus ventas, su meta y su comisión. Cada uno ve lo suyo.</Sub>
    <Telefono src="cap/equipo.png" imgH={6300} scroll={ease(f, s(.6), s(3.4), 0, .2, io)} y={560} /></AbsoluteFill>; };

const Catalogo = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Titulo kicker="Catálogo en línea" l1="Todo tu stock," l2="en un enlace." />
    <Sub at={20}>Compártelo por WhatsApp. Se actualiza solo cuando vendes.</Sub>
    <Telefono src="cap/catalogo.png" y={560} /></AbsoluteFill>; };

const Cierre = () => { const f = useCurrentFrame();
  return <AbsoluteFill>
    <Cartel src="pubs/story-vitrina.jpg" w={300} h={533} x={60} y={1160} rot={-8} at={10} fl={0} z={1} />
    <Cartel src="pubs/post-oferta.jpg" w={360} h={450} x={360} y={1120} rot={3} at={22} fl={2} z={2} />
    <Cartel src="pubs/vidrio-a4.jpg" w={300} h={425} x={720} y={1180} rot={9} at={34} fl={4} z={1} />
    <div style={{ position: 'absolute', left: 80, right: 80, top: 330 }}>
      <div style={{ opacity: ease(f, 0, 20, 0, 1), display: 'flex', alignItems: 'center', gap: 20, marginBottom: 50 }}><div style={{ width: 90, height: 90, borderRadius: 28, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 52px ${FONT}`, color: '#fff' }}>g</div><div style={{ font: `700 64px ${FONT}`, letterSpacing: '-.02em', color: INK }}>gestix</div></div>
      {[['Todo tu negocio', 6], ['en tu bolsillo.', 14]].map(([t, d], i) => <div key={i} style={{ overflow: 'hidden', height: 118 }}><div style={{ transform: `translateY(${ease(f, d, d + 36, 130, 0)}px)`, font: `700 100px/118px ${FONT}`, letterSpacing: '-.04em', color: i ? ACC : INK }}>{t}</div></div>)}
      <div style={{ marginTop: 40, font: `500 40px/1.35 ${FONT}`, color: SOFT, opacity: ease(f, 30, 54, 0, 1) }}>Stock, publicaciones, ventas y equipo.<br />Todo en una sola app.</div>
      <div style={{ marginTop: 50, display: 'inline-block', padding: '28px 56px', borderRadius: 99, background: ACC, font: `700 44px ${FONT}`, color: '#fff', opacity: ease(f, 48, 70, 0, 1), transform: `scale(${ease(f, 48, 80, .85, 1)})`, boxShadow: '0 30px 70px -20px rgba(255,59,48,.7)' }}>Pruébalo gratis</div>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', font: `600 34px ${FONT}`, color: SOFT, opacity: ease(f, 70, 94, 0, 1) }}>renueva-weld.vercel.app</div>
  </AbsoluteFill>; };

const PLAN = [['Hook', Hook, 3.6], ['Mundos', Mundos, 5], ['Panel', Panel, 5], ['Stock', Stock, 5], ['Ficha', Ficha, 5], ['PubIntro', PubIntro, 4], ['PubDisenos', PubDisenos, 7.5], ['PubColores', PubColores, 5], ['PubHistoria', PubHistoria, 4.5], ['PubVidrio', PubVidrio, 5], ['PubMarca', PubMarca, 4.6], ['Propuesta', Propuesta, 5], ['Ventas', Ventas, 5], ['Equipo', Equipo, 4.4], ['Catalogo', Catalogo, 4], ['Cierre', Cierre, 5.2]];
const OV = 10; // frames que se solapan entre escenas
let acc = 0; const SEQ = PLAN.map(([n, C, d]) => { const dur = s(d), from = acc; acc += dur - OV; return { n, C, dur, from }; });
export const DURACION = acc + OV;
export const Video = () => <AbsoluteFill style={{ background: '#07080A' }}>
  <Fondo />
  {SEQ.map(({ n, C, dur, from }, i) => <Sequence key={n} from={from} durationInFrames={dur}><Escena dur={dur} fin={i === SEQ.length - 1 ? 1 : OV + 6}><C /></Escena></Sequence>)}
</AbsoluteFill>;
