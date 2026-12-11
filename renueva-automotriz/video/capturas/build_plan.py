# Arma el plan del video a partir de lo grabado (cap4/manifest.json): escenas, segmentos,
# pasos con su duración, toques y recuadros exactos, y la lista de eventos para el sonido.
import json
M = json.load(open('cap4/manifest.json'))
CB = json.load(open('cap3/boxes.json'))
OV = 10; FPS = 60
CAMARA = 3.6   # segundos que se ve la cámara del celular

def pasos(flujo, escala=1.0, desde=0, hasta=None, extra=None):
    out = []
    for st in M[flujo][desde:hasta]:
        if st.get('volverWeb') or st.get('volverApp'): continue
        s = dict(st); s['d'] = round(st['d'] * escala, 2)
        if s.get('camara'): s['d'] = round(s['d'] + CAMARA, 2)
        out.append(s)
    return out + (extra or [])

def seg(tipo, dur=None, **kw):
    d = dict(tipo=tipo, **kw)
    if tipo == 'phone': d['dur'] = round(sum(s['d'] for s in d['steps']) + .35, 2)
    else: d['dur'] = dur
    return d

panel_l = {'src': 'cap2/panel-l', 'h': 6300, 'scroll': [0.25, 0.8, 0, 0.62], 'pie': 100, 'd': 4.6, 'cap': 'Utilidad, meta y pendientes del día'}
prop_l = {'src': 'cap2/prop-l', 'h': 7800, 'scroll': [0.2, 0.85, 0, 0.64], 'pie': 92, 'd': 4.2, 'cap': 'Pie, crédito y cuota, todo calculado'}
qr = {'src': 'cap3/qr-ficha-l', 'h': 6600, 'scroll': [0.25, 0.9, 0, 0.55], 'd': 4.8, 'cap': 'Fotos, ficha y WhatsApp del vendedor'}

ESC = [
  dict(id='hook', segs=[seg('hook', 5.5)]),
  dict(id='inicio', segs=[seg('phone', k='Para tu negocio', t1='Todo tu negocio,', t2='en una sola app.', sub='Elige tu negocio y entra a tu panel del mes.', steps=pasos('inicio', extra=[panel_l]))]),
  dict(id='alta', segs=[seg('phone', k='01 · Stock', t1='Ingresa un auto', t2='en segundos.', sub='Desde el celular, con fotos sacadas ahí mismo.', steps=pasos('alta', .95))]),
  dict(id='mercado', segs=[seg('phone', k='02 · Mercado', t1='¿Tu precio está', t2='bien puesto?', sub='Busca autos parecidos en Chileautos y anota sus precios.', steps=pasos('mercado', 1.0, 0, 12) + pasos('mercado', .7, 12))]),
  dict(id='crm', segs=[seg('phone', k='03 · Clientes', t1='Ningún cliente', t2='se te escapa.', sub='Consultas, etapas, WhatsApp y recordatorios.', steps=pasos('crm', .85))]),
  dict(id='pub', segs=[
    seg('phone', k='04 · Publicaciones', t1='Posts para Instagram', t2='en un toque.', sub='Elige el diseño y la app arma la imagen con tu logo y tus datos.', steps=pasos('pub', .95)),
    seg('ig', 4.6, k='04 · Publicaciones', t1='Tu Instagram,', t2='siempre al día.', cap='Listas para compartir o descargar'),
    seg('stories', 4.2, k='04 · Publicaciones', t1='Y también', t2='historias.', sub='Con el formato justo para estados de WhatsApp e Instagram.', cap='Muestra u oculta tu logo cuando quieras')]),
  dict(id='letreros', segs=[
    seg('phone', k='05 · Letreros', t1='Letreros para el', t2='vidrio, con QR.', sub='Hoja con QR o letrero para pegar en el auto.', steps=pasos('letrero')),
    seg('sign', 3.8, k='05 · Letreros', t1='Pégalo en', t2='el auto.', cap='Se imprime en una hoja carta'),
    seg('phone', k='05 · Letreros', t1='Escanean el QR', t2='y ven todo el auto.', sub='Se abre la página del auto, sin instalar nada.', scan=True, steps=[qr])]),
  dict(id='catalogo', segs=[
    seg('phone', k='06 · Catálogo', t1='Cada vendedor,', t2='su propia página.', sub='Su catálogo en línea con todos los autos publicados.', steps=pasos('catalogo')),
    seg('compare', 9.0, k='06 · Catálogo', t1='Cada enlace muestra', t2='sus propios datos.', sub='Comparte un vendedor: sale él. Comparte la empresa: sale la empresa.',
        izq=dict(label='Enlace de Marcela', src='cap3/cat-vend', box=CB['cat-vend']), der=dict(label='Enlace de la empresa', src='cap3/cat-emp', box=CB['cat-emp']),
        caps=[['Marcela: su nombre y su WhatsApp', 1.0], ['Empresa: los datos de la empresa', 3.6], ['Las consultas le llegan a quien compartió', 6.2]])]),
  dict(id='prop', segs=[seg('phone', k='07 · Cotizaciones', t1='Cotiza y cierra', t2='con crédito.', sub='Precio, pie y cuotas con tu logo, lista para enviar.', steps=pasos('prop', .9, 0, 4) + [prop_l] + pasos('prop', .9, 5))]),
  dict(id='venta', segs=[seg('phone', k='08 · Ventas', t1='Registra la venta,', t2='la comisión sale sola.', sub='Medios de pago, auto en parte de pago y comprobantes.', steps=pasos('venta'))]),
  dict(id='caja', segs=[seg('phone', k='09 · Caja', t1='El cierre de mes,', t2='hecho solo.', sub='Lo que entró, lo que salió y lo que ganaste.', steps=pasos('caja', .9))]),
  dict(id='equipo', segs=[seg('phone', k='10 · Equipo', t1='Tus vendedores,', t2='bajo control.', sub='Metas, cierres y comisiones. Cada uno ve solo lo suyo.', steps=pasos('equipo'))]),
  dict(id='alertas', segs=[seg('phone', k='11 · Alertas', t1='Te avisa antes', t2='de que se te pase.', sub='Permisos, revisiones, SOAP y clientes esperando.', steps=pasos('alertas'))]),
  dict(id='mundos2', segs=[seg('phone', k='Y además', t1='También para', t2='corredoras y tiendas.', sub='El mismo orden para propiedades y comercios.', steps=[{'src': 'cap2/mundo-prop', 'd': 2.3, 'cap': 'Propiedades: cartera, visitas y honorarios'}, {'src': 'cap2/mundo-tienda', 'd': 2.3, 'cap': 'Tienda: inventario, reposición y caja'}])]),
  dict(id='cta', segs=[seg('cta', 6.5)]),
]

# tiempos absolutos y eventos de sonido
t = 0; ev = {'taps': [], 'shutters': [], 'cuts': []}
for e in ESC:
    e['start'] = round(t, 3); u = 0
    for g in e['segs']:
        g['start'] = round(u, 3); a = 0
        for st in g.get('steps', []):
            st['at'] = round(a, 3)
            if st.get('tap'): ev['taps'].append(round(t + u + a + st['d'] - (CAMARA if st.get('camara') else 0) - .25, 3))
            if st.get('camara'):
                base = t + u + a + st['d'] - CAMARA
                st['cam'] = [round(st['d'] - CAMARA, 3), round(st['d'] - .1, 3)]
                ev['shutters'] += [round(base + x, 3) for x in (.9, 1.7, 2.5)]
            a += st['d']
        u += g['dur']
    e['dur'] = round(u, 3)
    ev['cuts'].append(round(t, 3))
    t += u - OV / FPS
ev['total'] = round(t + OV / FPS, 3)
json.dump({'fps': FPS, 'ov': OV, 'camara': CAMARA, 'scenes': ESC, 'events': ev}, open('rm/src/plan4.json', 'w'), ensure_ascii=False, indent=1)
print('duración total', ev['total'], 's')
for e in ESC: print(f"  {e['id']:9s} {e['start']:7.2f}s  dura {e['dur']:5.2f}s")
