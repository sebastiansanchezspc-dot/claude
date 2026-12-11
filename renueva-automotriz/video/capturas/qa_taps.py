# Dibuja cada toque (círculo) y cada recuadro sobre su captura, para revisar que calcen.
import json, sys, subprocess, os
m = json.load(open('cap4/manifest.json'))
os.makedirs('qa-taps', exist_ok=True)
flows = sys.argv[1:] or list(m)
for fl in flows:
    outs = []
    for i, st in enumerate(m[fl]):
        src = st.get('src') and st['src'].replace('cap4/', 'cap4/') + '.png'
        if st.get('web'): src = f"web/shots/{st['web']}.png"
        if not src or not os.path.exists(src): continue
        vf = []
        if st.get('tap'):
            x, y = [v * 3 for v in st['tap']]
            vf.append(f"drawbox=x={x-36}:y={y-36}:w=72:h=72:color=yellow@0.9:t=10")
        if st.get('box'):
            x, y, w, h = [int(v * 3) for v in st['box']]
            vf.append(f"drawbox=x={x}:y={y}:w={w}:h={h}:color=red:t=10")
        cap = (st.get('cap') or '').replace(':', ' ').replace("'", '')
        vf.append("scale=260:-1")
        vf.append(f"drawtext=text='{i} {cap[:28]}':x=4:y=4:fontsize=13:fontcolor=white:box=1:boxcolor=black@0.7")
        o = f'qa-taps/{fl}-{i:02d}.png'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-vf', ','.join(vf), o]); outs.append(o)
    cols = 8
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-pattern_type', 'glob', '-i', f'qa-taps/{fl}-*.png', '-vf', f'tile={cols}x{(len(outs)+cols-1)//cols}:color=0x333333', f'qa-taps-{fl}.jpg'])
    print(fl, len(outs))
