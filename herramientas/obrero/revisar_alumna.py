#!/usr/bin/env python3
"""«Alumna» con obrero (gpt-oss:20b en Ollama, en Nodriza) para cualquier asignatura (Física II, Lengua…).
Solo biblioteca estándar. Se ejecuta EN NODRIZA (Ollama escucha en 127.0.0.1:11434):
    python revisar_alumna.py entrada/fisica2_t1.json [más.json ...]
Responde cada pregunta autocorregible leyendo el tema (sin ver la solución) y escribe salida/<mismo nombre>.json con
los avisos: preguntas en que su respuesta no coincide con la clave (posible ambigüedad, dato que falta en el enunciado,
clave mal o teoría que no lo cubre). Los numéricos se comparan con la tolerancia de la web (0,5 % o la `tol` propia).
Los avisos los revisa Claude: obrero se equivoca a menudo; no es una fuente de verdad."""
import json, os, sys, time, urllib.request, unicodedata, re

URL = os.environ.get('OLLAMA_URL', 'http://127.0.0.1:11434') + '/api/chat'
MODELO = os.environ.get('OBRERO_MODELO', 'obrero')
NOMBRES = {'fisica2': 'Física', 'lengua': 'Lengua Castellana y Literatura', 'historia_esp': 'Historia de España',
           'bio2': 'Biología', 'quimica2': 'Química', 'mates2': 'Matemáticas II'}

def pedir(sistema, usuario, esquema, intentos=2):
    cuerpo = {'model': MODELO, 'stream': False, 'format': esquema, 'options': {'temperature': 0},
              'messages': [{'role': 'system', 'content': sistema}, {'role': 'user', 'content': usuario}]}
    err = None
    for i in range(intentos):
        try:
            req = urllib.request.Request(URL, json.dumps(cuerpo).encode(), {'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=900) as r:
                return json.loads(json.loads(r.read())['message']['content'])
        except Exception as e:
            err = e; time.sleep(2)
    return {'_error': str(err)}

def norm(s):
    s = unicodedata.normalize('NFD', str(s).lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))

def numero(s):
    """Lee 6,67*10^-11, 6.67e-11, 6,67·10^(−11), 2304 …"""
    s = str(s).replace('−', '-').replace('·', '*').replace('×', '*').replace(' ', '').replace(',', '.')
    m = re.match(r'^([-+]?\d*\.?\d+)(?:(?:\*10\^\(?([-+]?\d+)\)?)|(?:[eE]([-+]?\d+)))?', s)
    if not m: raise ValueError(s)
    return float(m.group(1)) * 10 ** int(m.group(2) or m.group(3) or 0)

def alumna(d):
    tema = '\n\n'.join(d['secciones'])
    asig = NOMBRES.get(d.get('asig'), d.get('asig', ''))
    sistema = (f'Eres una alumna de 2.º de Bachillerato que prepara la PAU de {asig} en Madrid. Responde usando el TEMA '
               'que te dan y lo que sabes. En problemas numéricos, calcula con cuidado con los datos del enunciado. '
               'Contesta solo con el JSON pedido.')
    avisos = []
    for e in d['ejercicios']:
        pre = f'TEMA:\n{tema}\n\nPREGUNTA: {e["enunciado"]}\n{e["etiqueta"]}\n'
        if e['tipo'] == 'opcion':
            ops = '\n'.join(f'{i}) {o}' for i, o in enumerate(e['opciones']))
            r = pedir(sistema, pre + f'OPCIONES:\n{ops}\nDevuelve el número de la opción correcta y por qué (una frase).',
                      {'type': 'object', 'properties': {'opcion': {'type': 'integer'}, 'porque': {'type': 'string'}},
                       'required': ['opcion', 'porque']})
            bien = r.get('opcion') == e['ok']
            dada = e['opciones'][r['opcion']] if isinstance(r.get('opcion'), int) and 0 <= r['opcion'] < len(e['opciones']) else r.get('opcion')
            clave = e['opciones'][e['ok']]
        elif e['tipo'] == 'num':
            uni = f' en {e["unidad"]}' if e.get('unidad') else ''
            r = pedir(sistema, pre + f'Devuelve solo el número{uni} (usa 6.67e-11 para potencias de 10) y el planteamiento en una frase.',
                      {'type': 'object', 'properties': {'valor': {'type': 'string'}, 'porque': {'type': 'string'}},
                       'required': ['valor', 'porque']})
            dada = r.get('valor', '')
            tol = e.get('tol') or 0.005
            try:
                x, v = numero(dada), float(e['ok'])
                bien = abs(x - v) <= tol * abs(v) if v else abs(x) < 1e-9
            except Exception: bien = False
            clave = e['ok']
        else:
            r = pedir(sistema, pre + 'Devuelve la respuesta (palabra, nombre o número) y por qué (una frase).',
                      {'type': 'object', 'properties': {'respuesta': {'type': 'string'}, 'porque': {'type': 'string'}},
                       'required': ['respuesta', 'porque']})
            dada = r.get('respuesta', '')
            bien = norm(dada) in [norm(v) for v in e['ok']]
            clave = e['ok']
        if not bien:
            avisos.append({'id': e['id'], 'pregunta': e['enunciado'], 'etiqueta': e.get('etiqueta', ''), 'clave': clave,
                           'obrero': dada, 'porque': r.get('porque', r.get('_error', ''))})
        print('.' if bien else 'x', end='', flush=True)
    print()
    return avisos

if __name__ == '__main__':
    aqui = os.path.dirname(os.path.abspath(__file__))
    os.makedirs(os.path.join(aqui, 'salida'), exist_ok=True)
    for f in sys.argv[1:]:
        d = json.load(open(f, encoding='utf-8')); t0 = time.time()
        print(d.get('asig'), d['tema'], len(d['ejercicios']), 'preguntas,', len(d['secciones']), 'secciones')
        sal = {'asig': d.get('asig'), 'tema': d['tema'], 'modelo': MODELO, 'alumna': alumna(d)}
        sal['segundos'] = round(time.time() - t0); sal['preguntas'] = len(d['ejercicios'])
        p = os.path.join(aqui, 'salida', os.path.basename(f))
        json.dump(sal, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(f'{d["tema"]}: {len(sal["alumna"])} avisos de {sal["preguntas"]} preguntas, {sal["segundos"]} s -> {p}')
