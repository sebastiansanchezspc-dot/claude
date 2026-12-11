# Busca parpadeos: un cuadro que cambia mucho respecto al anterior y al siguiente,
# pero el anterior y el siguiente se parecen entre sí (algo apareció y desapareció).
# También lista saltos bruscos (cambios grandes en un solo cuadro).
import subprocess, sys, numpy as np
vid = sys.argv[1]; W, H = 108, 192
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', vid, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
fps = 60 if '--fps30' not in sys.argv else 30
n = len(fr); print('cuadros', n)
d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))           # d[i] = cambio de i a i+1
d2 = np.abs(fr[2:] - fr[:-2]).mean(axis=(1, 2))               # salto de i a i+2
hall = []
for i in range(1, n - 1):
    a, b, c = d[i - 1], d[i], d2[i - 1]
    if a > 2.0 and b > 2.0 and c < 0.45 * min(a, b):
        hall.append(('PARPADEO', i, a, b, c))
for i in range(n - 1):
    if d[i] > 9: hall.append(('SALTO', i + 1, d[i], 0, 0))
# localizar regiones con parpadeo: diferencias por zona para decir dónde
for tipo, i, a, b, c in hall[:80]:
    t = i / fps
    if tipo == 'PARPADEO':
        m = np.abs(fr[i] - fr[i - 1]); ys, xs = np.nonzero(m > 25)
        zona = f'y {ys.min()*1920//H}-{ys.max()*1920//H} x {xs.min()*1080//W}-{xs.max()*1080//W}' if len(ys) else ''
        print(f'{tipo} t={t:6.2f}s cuadro {i}  cambio {a:.1f}/{b:.1f}  ida-vuelta {c:.1f}  {zona}')
    else:
        print(f'{tipo}   t={t:6.2f}s cuadro {i}  cambio {a:.1f}')
print('total', len(hall))
