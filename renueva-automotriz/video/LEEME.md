# Video de Gestix (Remotion, 1080x1920 a 60 fps)

- `src/Video.jsx`: escenas y animaciones (textos, teléfono, tarjetas).
- `capturas/`: guiones de Playwright que fotografían la app demo (`capture.cjs`) y renderizan las publicaciones (`pubs.cjs`).
- Fotos de autos: Pexels (licencia libre), guardadas en `photos/` al generar.
- Render: `npx remotion render src/index.jsx gestix salida.mp4 --codec=h264 --crf=16`

## Video de 2 minutos (gestix2)
- `src/plan.json`: escenas, tiempos, toques y avisos (lo leen la animación y la música).
- `src/Video2.jsx`: animación (pantallas reales paso a paso, cámara que se acerca al toque, avisos flotantes).
- `capturas/cap2.cjs`: capturas de la app demo con fecha fija y fotos de Pexels.
- `capturas/gen_audio.py`: música original y efectos sintetizados (numpy + scipy) → `public/musica.wav`.
- Render: `npx remotion render src/index.jsx gestix2 salida.mp4 --codec=h264 --crf=17`

## Versión 3 (gestix3)
- `src/Video3.jsx`: teléfono completo a la vista, cámara que lleva el toque al centro, un aviso por escena sin parpadeo, escena de cámara al ingresar el auto y catálogo por vendedor.
- `capturas/cap3.cjs`: páginas públicas (catálogo por vendedor o empresa y página del QR) con un backend simulado.
- `capturas/qa_flicker.py`: revisión automática de parpadeos y saltos antes de entregar.

## Versión 4 (actual)

- `capturas/cap4.cjs`: graba cada flujo con clics reales de Playwright sobre la app de prueba. Antes de cada clic guarda la captura y el recuadro exacto del botón (con verificación de que el botón esté visible y sea el que recibe el clic), así el toque del video cae justo donde corresponde. `SOLO=<flujo>` regraba un solo flujo.
- `capturas/chileautos.cjs`: captura la búsqueda real en Chileautos (móvil, sin publicidad) y elige 3 avisos parecidos, midiendo dónde está cada precio.
- `capturas/build_plan.py`: arma `src/plan4.json` (escenas, pasos, tiempos y eventos de sonido).
- `capturas/gen_audio4.py`: música y efectos sincronizados con los eventos del plan.
- `capturas/qa_taps.py` y `capturas/qa_flicker.py`: revisión de toques/recuadros y detección de parpadeos.
- `src/Video4.jsx`: composición `gestix4` (1080×1920, 60 fps).
