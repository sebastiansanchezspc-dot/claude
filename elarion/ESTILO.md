# Crónicas de Elarion — Guía de estilo

Referencia para todo lo que creemos: personajes, equipo, trajes, auras, monstruos, mapas y mazmorras.
La sensación buscada es la de los MMORPG anime "tiernos" clásicos (cámara alta, personajes compactos, mundo colorido),
pero **todos los diseños, modelos, texturas y nombres son nuestros**. No se usan archivos, modelos ni arte de otros juegos.

Regla de oro: **lo que brilla se gana jugando; lo que se compra solo cambia cómo te ves.**

---

## 1. Proporciones del personaje

| Medida | Valor |
|---|---|
| Altura total | **≈ 5 cabezas** (todas las clases iguales; la diferencia la da el equipo) |
| Cabeza | grande y redondeada; ojos ≈ 1/4 del alto de la cara |
| Torso + cadera | ≈ 2 cabezas |
| Piernas | ≈ 2 cabezas (cortas y firmes, pies algo grandes) |
| Manos | algo grandes, para que el arma se lea |

En VRoid Studio (base Masc o Fem): **Cabeza (Head Size) = 0,40**, **Altura (Masc/Fem Height) ≈ −0,66**, resto en 0.
Todas las clases parten de esta misma plantilla para que la armadura generada en el taller encaje igual en todas.

## 2. Lectura desde la cámara de MMO

La cámara está alta y lejos. Lo que no se ve a 10 metros no existe.

- **Siluetas exageradas:** hombreras, yelmos, escudos y capas un 20–40 % más grandes que lo "realista".
- **Colores planos y saturados** con sombra en 2 tonos (toon). Contorno oscuro fino en personajes y monstruos.
- **Cada clase tiene una forma reconocible:** Guardián = escudo grande; Arcanista = sombrero y orbe; Rastreador = capucha y arco largo;
  Clérigo = libro y halo; Luchador = cinta en la frente, vendas y puños.
- **Detalle pequeño (costuras, grabados) solo en la textura**, nunca en geometría.

## 3. Equipo: cómo se ve el progreso

| Rareza | Color | Efecto visual |
|---|---|---|
| Común | gris claro | sin brillo |
| Raro | azul `#4aa8ff` | filo/borde de color |
| Épico | morado `#b55cff` | borde de color + resplandor suave |
| Legendario | naranja `#ff9a1f` | resplandor + partículas |

Refinado del arma: **+7 resplandor**, **+9 chispas**, **+10 llamarada**. Se suma a la rareza.

Escalones de material (cambian forma y color base, no solo el número): Bronce → Hierro → Acero → Mithril → Adamantio.
Cada escalón agrega una pieza visible (más placas, bordes dorados, gemas).

## 4. Auras (solo por logros)

- Se dibujan **a los pies** (anillo o runa) y **alrededor del cuerpo** (partículas). Nunca tapan la cara ni el equipo.
- Máximo una aura activa. Máximo **40 partículas** por aura.
- Actuales: Cazador de Jefes (rojo, brasas), Maestro Forjador (runa naranja), Leyenda de Elarion (pilar y alas doradas), Señor del Abismo (turquesa).

## 5. Trajes (costumes)

- Van **encima** del equipo: reemplazan el aspecto, no las estadísticas. El brillo de rareza y refinado del arma **sigue visible**.
- Trajes de tienda: sin brillo, sin partículas, sin aura.
- Trajes de evento (por ejemplo, Kimono de Luna): se ganan jugando durante el evento y pueden tener un detalle animado pequeño.

## 6. Mundo y mazmorras

Cada zona tiene **un color dominante** para que el jugador sepa dónde está sin mirar el mapa (paletas en `data.js → ZONAS / MAZMORRAS`).

| Lugar | Nivel | Paleta | Idea |
|---|---|---|---|
| Praderas de Lumen | 1–6 | celeste, verde, amarillo | pueblo inicial, huertos |
| Bosque Umbrío | 5–12 | verde oscuro, niebla, violeta | hongos que brillan, ruinas |
| Cripta de Varkh | 12 | morado y negro | velas moradas, huesos |
| Dunas de Sal-Ámbar | 14–20 | dorado, arena, naranja | cristales de sal, día/noche |
| Gruta Cristalina | 20 | azul profundo, cian | cristales que suenan, puzle de prismas |
| Costa de las Mareas | 22–30 | celeste, turquesa, lila | faros, acantilados |
| Templo Sumergido | 28 | verde azulado oscuro | agua que sube por fases |

Mazmorras: 3–4 salas + jefe, con **una mecánica propia** cada una (muro secreto, pilares que romper, agua que sube).

## 7. Fluidez (prioridad número 1)

Meta: **60 fps en un celular medio**, nunca menos de 30.

- Materiales compartidos (ya se cachean en el taller) y texturas en atlas.
- Personaje en pantalla: ≤ 15 000 triángulos con equipo; monstruo común ≤ 5 000; jefe ≤ 20 000.
- Partículas con tope por efecto (aura ≤ 40, habilidad ≤ 60).
- Sombra solo del personaje propio y jefes; el resto usa una mancha circular.
- **Calidad automática:** si los fps bajan de ~45, se reduce la resolución por pasos (ya activo en el taller).
- Los modelos VRM de VRoid se exportan con texturas de 1024 px como máximo y sin huesos de pelo sobrantes.

## 8. Lista para crear algo nuevo

1. ¿Se reconoce su forma a 10 metros?
2. ¿Usa la paleta de su zona o su clase?
3. ¿Respeta la regla de oro (el brillo se gana jugando)?
4. ¿Cabe en el presupuesto de triángulos y partículas?
5. ¿Es 100 % diseño nuestro?
