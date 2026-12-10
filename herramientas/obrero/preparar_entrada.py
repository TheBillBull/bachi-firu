#!/usr/bin/env python3
"""Prepara la entrada de la segunda revisión con «obrero» (IA local de Nodriza).
Uso: python3 herramientas/obrero/preparar_entrada.py <ampl.json> [--asig fisica2] t1 t2 ...   (por defecto historia_esp)
Escribe herramientas/obrero/entrada/historia_esp_tN.json con: texto del tema (sin HTML), ejercicios autocorregibles
(sin decir la solución en el texto) y la tabla HECHOS del verificador del tema."""
import json, re, subprocess, sys, html, os
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def limpio(s):
    s = re.sub(r'</(p|div|li|tr|h\d)>', '\n', str(s)); s = re.sub(r'<(br|td|th)[^>]*>', ' ', s)
    s = re.sub(r'<sup[^>]*>(.*?)</sup>', r'^(\1)', s); s = re.sub(r'<sub[^>]*>(.*?)</sub>', r'_\1', s)
    s = re.sub(r'<[^>]+>', '', s); s = html.unescape(s)
    return re.sub(r'[ \t]+', ' ', re.sub(r'\n\s*\n+', '\n', s)).strip()
def textos(o, out):
    if isinstance(o, str): out.append(limpio(o))
    elif isinstance(o, list): [textos(x, out) for x in o]
    elif isinstance(o, dict): [textos(v, out) for k, v in o.items() if k not in ('ejercicios',)]
ARGS = sys.argv[2:]
ASIG = 'historia_esp'
if ARGS[:1] == ['--asig']: ASIG = ARGS[1]; ARGS = ARGS[2:]
ampl = json.load(open(sys.argv[1]))['ampl'][ASIG]
for t in ARGS:
    d = ampl[t]; n = t[1:]
    sec = []
    for k in sorted(d.get('secciones', {}), key=int): sec.append(limpio(d['secciones'][k]))
    for s in d.get('nuevas', []): sec.append(limpio(s.get('h', '')) + '\n' + limpio(s.get('html', '')))
    otros = []; textos({k: v for k, v in d.items() if k not in ('secciones', 'nuevas', 'ejercicios')}, otros)
    ej = []
    for e in d.get('ejercicios', []):
        chs = e['check'] if isinstance(e['check'], list) else [e['check']]
        for i, c in enumerate(chs):
            if not isinstance(c, dict) or c.get('tipo') not in ('opcion', 'texto', 'num'): continue
            item = {'id': e['id'] + ('' if len(chs) == 1 else f'.{i+1}'), 'enunciado': limpio(e['enunciado']),
                    'etiqueta': limpio(c.get('etiqueta', '')), 'tipo': c['tipo']}
            if c['tipo'] == 'opcion': item['opciones'] = [limpio(x) for x in c['opciones']]; item['ok'] = c['ok']
            elif c['tipo'] == 'texto': item['ok'] = c['valores']
            else: item['ok'] = c['valor']; item['tol'] = c.get('tol'); item['unidad'] = limpio(c.get('unidad', ''))
            ej.append(item)
    v = os.path.join(RAIZ, 'herramientas', f'verificar_{ASIG}_t{n}.py')
    hechos = []
    if os.path.exists(v) and ASIG == 'historia_esp':
        r = subprocess.run([sys.executable, v, '--hechos'], capture_output=True, text=True, cwd=RAIZ)
        try:
            hechos = json.loads(r.stdout)
            if isinstance(hechos, dict):
                extra = {k: v for k, v in hechos.items() if k != 'hechos'}
                hechos = hechos.get('hechos', []) + ([{'fecha': 'cifras', 'hecho': json.dumps(extra, ensure_ascii=False)}] if extra else [])
        except Exception: hechos = []
    sal = {'asig': ASIG, 'tema': t, 'secciones': sec, 'otros': '\n'.join(x for x in otros if x),
           'ejercicios': ej, 'hechos': hechos}
    p = os.path.join(RAIZ, 'herramientas', 'obrero', 'entrada', f'{ASIG}_{t}.json')
    json.dump(sal, open(p, 'w'), ensure_ascii=False, indent=0)
    print(t, len(sec), 'secciones,', sum(len(s.split()) for s in sec), 'palabras,', len(ej), 'preguntas,', len(hechos), 'hechos')
