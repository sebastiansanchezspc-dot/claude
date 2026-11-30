# Video de Gestix (Remotion, 1080x1920 a 60 fps)

- `src/Video.jsx`: escenas y animaciones (textos, teléfono, tarjetas).
- `capturas/`: guiones de Playwright que fotografían la app demo (`capture.cjs`) y renderizan las publicaciones (`pubs.cjs`).
- Fotos de autos: Pexels (licencia libre), guardadas en `photos/` al generar.
- Render: `npx remotion render src/index.jsx gestix salida.mp4 --codec=h264 --crf=16`
