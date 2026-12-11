# Música original + efectos para el video de Gestix (todo sintetizado aquí, sin muestras de terceros)
import json, numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
plan = json.load(open('rm/src/plan.json'))
FPS, OV = plan['fps'], plan['ov']
starts, acc = [], 0
for s in plan['scenes']:
    starts.append(acc / FPS); acc += round(s['dur'] * FPS) - OV
T = (acc + OV) / FPS
N = int(T * SR) + SR
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def add(buf, x, t0, g=1.0):
    i = int(t0 * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g
def hz(n): return 440 * 2 ** ((n - 69) / 12)

BPM = 120; beat = 60 / BPM; bar = beat * 4
# Cadd9 - G6 - Am7 - Fmaj7 (luminosa, optimista)
CH = [[48, 60, 64, 67, 74], [43, 59, 62, 67, 64], [45, 60, 64, 67, 69], [41, 57, 60, 64, 65]]

hook_end = starts[1]; cta_start = starts[-1]
brk = (starts[[s['id'] for s in plan['scenes']].index('pub')], starts[[s['id'] for s in plan['scenes']].index('pub')] + 4 * bar * 0.5)  # respiro corto al entrar a publicaciones
def drums_on(t): return hook_end - 0.02 <= t < cta_start + 1.5 and not (brk[0] <= t < brk[1])

pad = np.zeros(N); bass = np.zeros(N); arp = np.zeros(N); kick = np.zeros(N); clap = np.zeros(N); hat = np.zeros(N); fx = np.zeros(N)
nbars = int(T / bar) + 2
for bi in range(nbars):
    t0 = bi * bar; ch = CH[bi % 4]
    # colchón: sierras desafinadas, ataque lento
    L = int((bar + 0.6) * SR); tt = np.arange(L) / SR
    env = np.minimum(1, tt / 0.35) * np.minimum(1, np.maximum(0, (bar + 0.6 - tt) / 0.6))
    p = np.zeros(L)
    for n in ch[1:]:
        for d in (-0.08, 0, 0.08):
            f = hz(n + d * 0.1) * (1 + d * 0.004)
            p += 2 * ((tt * f) % 1) - 1
    add(pad, lp(p, 2200) * env, t0, 0.035)
    # bajo en corcheas
    for k in range(8):
        tb = t0 + k * beat / 2; L = int(0.24 * SR); tt = np.arange(L) / SR
        f = hz(ch[0] - 12 if k % 2 == 0 else ch[0])
        b = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 9)
        if drums_on(tb): add(bass, b, tb, 0.28)
    # arpegio en semicorcheas
    tones = sorted(ch[1:]) + [ch[2] + 12]
    for k in range(16):
        ta = t0 + k * beat / 4
        if ta < 1.0: continue
        n = tones[[0, 2, 1, 3, 4, 3, 1, 2][k % 8]] + 12
        L = int(0.3 * SR); tt = np.arange(L) / SR; f = hz(n)
        a = (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(6 * np.pi * f * tt)) * np.exp(-tt * 16)
        add(arp, a, ta, 0.05 if drums_on(ta) else 0.035)
    # batería
    for k in range(4):
        tk = t0 + k * beat
        if drums_on(tk):
            L = int(0.38 * SR); tt = np.arange(L) / SR
            fr = 45 + 110 * np.exp(-tt * 28); ph = 2 * np.pi * np.cumsum(fr) / SR
            add(kick, np.sin(ph) * np.exp(-tt * 9), tk, 0.6)
            if k in (1, 3):
                L = int(0.18 * SR); tt = np.arange(L) / SR
                add(clap, bp(rng.standard_normal(L), 900, 3500) * np.exp(-tt * 22), tk, 0.22)
            for h in (0.5,):
                L = int(0.05 * SR); tt = np.arange(L) / SR
                add(hat, hp(rng.standard_normal(L), 7000) * np.exp(-tt * 70), tk + h * beat, 0.09)
            L = int(0.03 * SR); tt = np.arange(L) / SR
            add(hat, hp(rng.standard_normal(L), 9000) * np.exp(-tt * 120), tk + 0.75 * beat, 0.04)

# eco del arpegio
d = int(beat * 0.75 * SR); e = arp.copy()
for r in range(1, 4): e[d * r:] += arp[:-d * r] * (0.32 ** r)
arp = lp(e, 6000)
# bombeo del colchón con el bombo
pump = np.ones(N)
for bi in range(int(T / beat) + 1):
    tk = bi * beat
    if drums_on(tk):
        i = int(tk * SR); L = int(0.28 * SR); tt = np.arange(L) / SR
        j = min(N, i + L); pump[i:j] = np.minimum(pump[i:j], (1 - 0.55 * np.exp(-tt * 14))[:j - i])
pad *= pump

# subida antes de que entre la batería y antes del cierre
def riser(t_end, dur, g):
    L = int(dur * SR); tt = np.arange(L) / SR
    n = rng.standard_normal(L); out = np.zeros(L); seg = int(0.05 * SR)
    for i in range(0, L, seg):
        fc = 400 + 7000 * (i / L) ** 2
        out[i:i + seg] = bp(n[i:i + seg], fc * 0.7, min(fc * 1.3, 20000))
    add(fx, out * (tt / dur) ** 2, t_end - dur, g)
riser(hook_end, 2.5, 0.18); riser(brk[1], 2.0, 0.14); riser(cta_start, 3.0, 0.2)
# golpe final
L = int(2.5 * SR); tt = np.arange(L) / SR
fr = 38 + 90 * np.exp(-tt * 10); add(fx, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 2.2), cta_start, 0.55)
add(fx, lp(rng.standard_normal(L), 3000) * np.exp(-tt * 3), cta_start, 0.05)

# efectos: toques y cambios de escena
sfx = np.zeros(N)
def toque(t):
    L = int(0.06 * SR); tt = np.arange(L) / SR
    add(sfx, (np.sin(2 * np.pi * 1850 * tt) * 0.6 + hp(rng.standard_normal(L), 3000) * 0.4) * np.exp(-tt * 90), t, 0.22)
def whoosh(t):
    L = int(0.45 * SR); tt = np.arange(L) / SR
    env = np.sin(np.pi * tt / 0.45) ** 2
    add(sfx, bp(rng.standard_normal(L), 500, 4000) * env, t - 0.2, 0.05)
for i, s in enumerate(plan['scenes']):
    if i: whoosh(starts[i])
    for st in s.get('steps', []):
        if 'tap' in st: toque(starts[i] + st['at'] - 0.22)
def obturador(t):
    L = int(0.12 * SR); tt = np.arange(L) / SR
    add(sfx, (hp(rng.standard_normal(L), 1500) * np.exp(-tt * 45) + np.sin(2 * np.pi * 900 * tt) * np.exp(-tt * 120)), t, 0.3)
    add(sfx, hp(rng.standard_normal(L), 2500) * np.exp(-tt * 70), t + 0.07, 0.18)
ids = [s['id'] for s in plan['scenes']]
for i, s in enumerate(plan['scenes']):
    c = s.get('camara')
    if c:
        toque(starts[i] + c['from'] - 0.27)
        for t in c['shots']: obturador(starts[i] + t)
for rel in (1.85, 3.25): toque(starts[ids.index('pub')] + rel - 0.23)
toque(starts[ids.index('letreros')] + 1.8 - 0.23)
toque(starts[ids.index('catalogo')] + 1.45 - 0.23)

mix = pad + bass + arp + kick + clap + hat + fx
mix = lp(hp(mix, 30), 16000)
# entra y sale suave
fade = np.ones(N); fi = int(0.4 * SR); fo = int(3.0 * SR); endi = int(T * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[endi - fo:endi] = np.linspace(1, 0, fo); fade[endi:] = 0
mix = mix * fade
mix = np.tanh(mix * 1.4) / np.tanh(1.4)
mix = mix / np.max(np.abs(mix)) * 0.8
out = mix + sfx * fade
out = out / max(1, np.max(np.abs(out)) / 0.95)
stereo = np.stack([out, out], 1)
# un poco de anchura: el arpegio levemente corrido a un lado
w = arp / np.max(np.abs(arp) + 1e-9) * 0.03 * fade
stereo[:, 0] += w; stereo[:, 1] -= w
stereo = stereo[:endi]
wavfile.write('rm/public/musica.wav', SR, (np.clip(stereo, -1, 1) * 32767).astype(np.int16))
print('duración', round(T, 2), 's; escenas', [round(x, 2) for x in starts])
