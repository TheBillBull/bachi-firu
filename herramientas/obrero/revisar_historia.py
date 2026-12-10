#!/usr/bin/env python3
"""Segunda revisión de un tema de Historia de España con «obrero» (gpt-oss:20b en Ollama, en Nodriza).
Solo biblioteca estándar. Se ejecuta EN NODRIZA (Ollama escucha en 127.0.0.1:11434):
    python revisar_historia.py entrada/historia_esp_t1.json [más.json ...]
Hace dos pasadas y escribe salida/<mismo nombre>.json con solo los avisos:
  1. «Alumna»: responde cada pregunta autocorregible leyendo el tema (sin ver la solución). Si no coincide con la
     clave, aviso: la pregunta puede ser ambigua, la clave estar mal o la teoría no cubrirlo.
  2. «Fechas»: lee cada sección con la tabla HECHOS del verificador y señala frases cuya fecha choque con la tabla
     o con lo que sabe.
Los avisos los revisa Claude: obrero se equivoca a menudo; no es una fuente de verdad."""
import json, os, sys, time, urllib.request, unicodedata, re

URL = os.environ.get('OLLAMA_URL', 'http://127.0.0.1:11434') + '/api/chat'
MODELO = os.environ.get('OBRERO_MODELO', 'obrero')

def pedir(sistema, usuario, esquema, intentos=2):
    cuerpo = {'model': MODELO, 'stream': False, 'format': esquema, 'options': {'temperature': 0},
              'messages': [{'role': 'system', 'content': sistema}, {'role': 'user', 'content': usuario}]}
    for i in range(intentos):
        try:
            req = urllib.request.Request(URL, json.dumps(cuerpo).encode(), {'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=600) as r:
                return json.loads(json.loads(r.read())['message']['content'])
        except Exception as e:
            err = e; time.sleep(2)
    return {'_error': str(err)}

def norm(s):
    s = unicodedata.normalize('NFD', str(s).lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))

def alumna(d):
    tema = '\n\n'.join(d['secciones'])
    sistema = ('Eres una alumna de 2.º de Bachillerato que prepara la PAU de Historia de España. Responde usando el '
               'TEMA que te dan y lo que sabes de historia. Contesta solo con el JSON pedido.')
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
        else:
            r = pedir(sistema, pre + 'Devuelve la respuesta (palabra, nombre o número) y por qué (una frase).',
                      {'type': 'object', 'properties': {'respuesta': {'type': 'string'}, 'porque': {'type': 'string'}},
                       'required': ['respuesta', 'porque']})
            dada = r.get('respuesta', '')
            if e['tipo'] == 'num':
                try: bien = abs(float(str(dada).replace(',', '.').split()[0]) - float(e['ok'])) < 1e-6
                except Exception: bien = False
            else: bien = norm(dada) in [norm(v) for v in e['ok']]
            clave = e['ok']
        if not bien:
            avisos.append({'id': e['id'], 'pregunta': e['enunciado'], 'clave': clave, 'obrero': dada,
                           'porque': r.get('porque', r.get('_error', ''))})
        print('.' if bien else 'x', end='', flush=True)
    print()
    return avisos

def fechas(d):
    def f(x):
        return f'{-x} a. C.' if isinstance(x, (int, float)) and x < 0 else str(x)
    tabla = '\n'.join(f'- {f(h.get("fecha", h.get("anio", "")))}: {h.get("hecho", "")}' for h in d['hechos']) or '(sin tabla)'
    sistema = ('Eres un profesor de Historia de España muy riguroso revisando apuntes. Busca SOLO errores de fechas, '
               'datos o atribuciones (quién hizo qué, cuándo, dónde). No comentes estilo ni redacción. Si no hay errores, '
               'devuelve una lista vacía. Contesta solo con el JSON pedido.')
    esquema = {'type': 'object', 'properties': {'errores': {'type': 'array', 'items': {'type': 'object', 'properties': {
        'cita': {'type': 'string'}, 'problema': {'type': 'string'}, 'seguridad': {'type': 'string', 'enum': ['alta', 'media', 'baja']}},
        'required': ['cita', 'problema', 'seguridad']}}}, 'required': ['errores']}
    avisos = []
    trozos = d['secciones'] + ([d['otros']] if d.get('otros') else [])
    for i, s in enumerate(trozos):
        r = pedir(sistema, f'TABLA DE FECHAS DE REFERENCIA (ya comprobada):\n{tabla}\n\nAPUNTES:\n{s}\n\n'
                  'Lista las frases de los APUNTES con un error de fecha o dato (cita literal corta y el problema).', esquema)
        for x in r.get('errores', []):
            x['trozo'] = i; avisos.append(x)
        if '_error' in r: avisos.append({'trozo': i, 'cita': '', 'problema': 'fallo al consultar: ' + r['_error'], 'seguridad': 'baja'})
        print(f'[{i}:{len(r.get("errores", []))}]', end='', flush=True)
    print()
    return avisos

if __name__ == '__main__':
    os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'salida'), exist_ok=True)
    for f in sys.argv[1:]:
        d = json.load(open(f, encoding='utf-8')); t0 = time.time()
        print(d['tema'], len(d['ejercicios']), 'preguntas,', len(d['secciones']), 'secciones')
        sal = {'tema': d['tema'], 'modelo': MODELO, 'alumna': alumna(d), 'fechas': fechas(d)}
        sal['segundos'] = round(time.time() - t0)
        sal['preguntas'] = len(d['ejercicios'])
        p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'salida', os.path.basename(f))
        json.dump(sal, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(f'{d["tema"]}: {len(sal["alumna"])} avisos de preguntas de {sal["preguntas"]}, '
              f'{len(sal["fechas"])} avisos de fechas, {sal["segundos"]} s → {p}')
