/* ---------------- estilo "Pro" (iOS 26) y respuesta inmediata al toque ---------------- */
// el estilo nuevo va por defecto; quien prefiera el anterior lo elige en Ajustes y queda en este equipo
function estiloActual() { try { return localStorage.getItem('gestix_estilo') || 'pro'; } catch (e) { return 'pro'; } }
function aplicarEstilo(k) { document.documentElement.classList.toggle('pro', k !== 'clasico'); try { localStorage.setItem('gestix_estilo', k); } catch (e) { } }
aplicarEstilo(estiloActual());
ACT.estilo = d => {
  aplicarEstilo(d.k);
  $$('[data-act="estilo"]').forEach(b => b.classList.toggle('active', b.dataset.k === d.k));
  if (typeof moveSeg === 'function') moveSeg('seg-estilo');
  toast(d.k === 'clasico' ? 'Estilo clásico' : 'Estilo nuevo');
};
// Safari en iPhone solo pinta :active si alguien escucha el toque: con esto los botones responden al bajar el dedo
document.addEventListener('touchstart', () => { }, { passive: true });
// el ícono de la pestaña elegida da un pequeño salto, como en iOS
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.dock button'); if (!b) return;
  b.classList.toggle('salta', false); void b.offsetWidth; b.classList.add('salta');
  setTimeout(() => b.classList.toggle('salta', false), 520);
});
// resistencia elástica: mientras más se pasa del borde, menos sigue al dedo
const elastico = (d, dim, k = .55) => (d * dim * k) / (dim + k * Math.abs(d));
