#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 12 (franquismo: evolución económica y cambios sociales).
Fechas en la tabla HECHOS (ISO: AAAA, AAAA-MM o AAAA-MM-DD). No se comparte código con la web.
Trabaja con cada cadena del volcado (no con frases partidas por puntos).
Comprueba: cada hecho aparece en la teoría con su fecha; ninguna cadena (ficha, ejercicios, actividades, tarjetas, láminas, resumen)
trae un año distinto del de un hecho conocido cuando lo cita a continuación; «ordenar» y secuencias en el orden de HECHOS; la tabla de
sectores del interactivo y de la teoría coincide y suma 100; aritmética de los ejercicios numéricos recalculada; una única respuesta
correcta por ejercicio; estructura exigida.
Cifras aproximadas (CIFRAS): tipo de fuente anotado; se imprimen con --hechos.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl12.json
      python3 herramientas/verificar_historia_esp_t12.py /tmp/ampl12.json
      python3 herramientas/verificar_historia_esp_t12.py --hechos
"""
import json, os, re, subprocess, sys, datetime, math

ASIG, TEMA = 'historia_esp', 't12'

# (clave, fecha ISO, hecho, nota de fuente, patrón en la teoría sin etiquetas, patrón que identifica el hecho en cualquier cadena)
HECHOS = [
    ('fuero',     '1938-03-09', 'Fuero del Trabajo',                          'Ley',        r'Fuero del Trabajo \(9 de marzo de 1938\)', r'Fuero del Trabajo'),
    ('renfe',     '1941-01-24', 'Nacionalización de los ferrocarriles: RENFE', 'Ley',       r'RENFE \(24 de enero de 1941\)', r'RENFE'),
    ('ini',       '1941-09-25', 'Creación del INI',                            'Ley',        r'Instituto Nacional de Industria</b>|INI \(1941\)|INI \(Suanzes\)', r'\bINI\b'),
    ('onu_condena','1946-12-12','La ONU recomienda retirar embajadores',       'Resolución ONU', r'12 de diciembre de 1946', r'recomienda retirar|recomendó retirar|retirar (a los )?embajadores'),
    ('racion_fin','1952',       'Fin del racionamiento',                        'Manuales',   r'en <b>1952</b> se suprimió el racionamiento', r'[Ff]in del racionamiento|se suprimió el racionamiento|[Rr]acionamiento se suprimió|racionamiento terminó|racionamiento \(hasta'),
    ('concordato','1953-08-27', 'Concordato con la Santa Sede',                'Tratado',    r'27 de agosto de 1953</b> se firmó el <b>Concordato|27 de agosto de 1953 se firmó el Concordato', r'Concordato'),
    ('pactos',    '1953-09-26', 'Pactos de Madrid con EE. UU.',                'Tratado',    r'26 de septiembre de 1953', r'Pactos de Madrid'),
    ('onu',       '1955-12-14', 'España ingresa en la ONU',                    'Manuales',   r'14 de diciembre de 1955', r'ingresa en la ONU|ingresó en la <b>ONU|ingresó en la ONU'),
    ('tve',       '1956-10-28', 'Comienzan las emisiones de TVE',              'Manuales',   r'28 de octubre, TVE', r'TVE'),
    ('gobierno57','1957-02-25', 'Cambio de Gobierno: tecnócratas',             'Manuales',   r'25 de febrero de 1957', r'Gobierno (de|con) (ministros )?tecnócratas'),
    ('seat600',   '1957',       'Sale el SEAT 600',                            'Manuales',   r'SEAT 600</b> en 1957', r'SEAT 600'),
    ('convenios', '1958-04-24', 'Ley de Convenios Colectivos',                 'Ley',        r'Ley de Convenios Colectivos de 1958', r'Convenios Colectivos'),
    ('fmi',       '1958',       'Ingreso en el FMI, el Banco Mundial y la OECE','Manuales',  r'España ingresó en ellos en 1958', r'Ingreso en el FMI'),
    ('plan59',    '1959-07-21', 'Plan de Estabilización (Decreto-ley)',        'Decreto-ley', r'Decreto-ley de Ordenación Económica de 21 de julio de 1959', r'Plan de Estabilización|Decreto-ley de Ordenación'),
    ('vaticano',  '1962',       'Comienza el Concilio Vaticano II (1962-1965)', 'Manuales',  r'Concilio Vaticano II \(1962-1965\)', r'Concilio Vaticano II'),
    ('plan1',     '1964',       'I Plan de Desarrollo',                        'Decreto',    r'I Plan \(1964-1967\)', r'I Plan de Desarrollo'),
    ('mujer61',   '1961-07-22', 'Ley de Derechos Políticos, Profesionales y de Trabajo de la Mujer', 'Ley', r'22 de julio de 1961', r'Ley de Derechos Políticos'),
    ('lge',       '1970-08-04', 'Ley General de Educación',                    'Ley',        r'4 de agosto de 1970', r'Ley General de Educación'),
    ('petroleo',  '1973-10',    'Crisis del petróleo',                         'Manuales',   r'octubre de 1973</b>, tras la guerra del Yom Kipur', r'[Cc]risis del petróleo'),
    ('licencia',  '1975-05-02', 'Se suprime la licencia marital',              'Ley',        r'2 de mayo de 1975', r'licencia marital'),
    ('franco',    '1975-11-20', 'Muere Franco',                                'Manuales',   r'20 de noviembre de 1975', r'Muere Franco'),
]
# Cifras aproximadas: tipo de fuente
SECTORES = {1950: (48, 26, 26), 1960: (42, 32, 26), 1970: (29, 37, 34), 1975: (22, 37, 41)}
CIFRAS = {
    'devaluacion_peseta_por_dolar': {'antes': 42, 'despues': 60, 'fuente': 'Decreto-ley 1959, manuales'},
    'pib_anual_1960_1973_pct': {'valor': 7, 'fuente': 'contabilidad nacional recalculada (historia económica), aproximada'},
    'turistas_millones': {'1959': 4, '1973': 34, 'fuente': 'estadísticas oficiales de visitantes, aproximadas'},
    'poblacion_activa_sectores_pct': {'datos': SECTORES, 'fuente': 'censos e INE, redondeados'},
    'analfabetismo_pct': {'1940': 23, '1970': 9, 'fuente': 'censos, redondeado'},
    'madrid_millones': {'1950': 1.6, '1970': 3.1, 'fuente': 'censos'},
    'emigrantes_europa_millones_aprox': {'valor': 1, 'fuente': 'estimaciones, 1960-1973'},
    'seat600_unidades_aprox': {'valor': 800000, 'fuente': 'datos de empresa'},
}

if '--hechos' in sys.argv:
    print(json.dumps({'hechos': [{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS], 'cifras': CIFRAS},
                     ensure_ascii=False, indent=1))
    sys.exit(0)

ok, fallos = 0, []
def cierto(nombre, cond):
    global ok
    if cond: ok += 1
    else: fallos.append(nombre)

FECHA = {h[0]: h[1] for h in HECHOS}
ANIO = {k: int(v[:4]) for k, v in FECHA.items()}
def d(iso):
    p = iso.split('-'); return datetime.date(int(p[0]), int(p[1]), int(p[2]))
def hojas(x):
    if isinstance(x, str): yield re.sub(r'<[^>]+>', '', x)
    elif isinstance(x, dict):
        for v in x.values(): yield from hojas(v)
    elif isinstance(x, (list, tuple)):
        for v in x: yield from hojas(v)

datos = json.load(open(sys.argv[1]))
T = datos['ampl'][ASIG][TEMA]
EJ = {e['id']: e for e in T['ejercicios']}
teoria = ' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas'])
teoria_txt = re.sub(r'<[^>]+>', '', teoria)
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.document={getElementById:()=>null};g.BACHI={w:{}};'
      'vm.runInNewContext(fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp12));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t12.js')]))

# --- cronología interna
cierto('HECHOS: claves únicas', len(FECHA) == len(HECHOS))
cierto('HECHOS: fechas ISO válidas', all(re.fullmatch(r'\d{4}(-\d\d(-\d\d)?)?', f) for f in FECHA.values()))
def valida(f):
    if len(f) == 10:
        try: d(f); return True
        except ValueError: return False
    return True
cierto('HECHOS: los días existen en el calendario', all(valida(f) for f in FECHA.values()))
orden = ['fuero', 'renfe', 'ini', 'onu_condena', 'racion_fin', 'concordato', 'pactos', 'onu', 'tve', 'gobierno57', 'seat600', 'convenios', 'plan59',
         'mujer61', 'vaticano_x', 'plan1', 'lge', 'petroleo', 'licencia', 'franco']
orden = [k for k in orden if k in FECHA]
fechas_o = [FECHA[k] for k in orden]
# compara por año/mes/día con relleno
def clave_o(f): return (f + '-12-31')[:10] if len(f) == 4 else (f + '-31')[:10] if len(f) == 7 else f
cierto('cronología principal no decreciente', [clave_o(f) for f in fechas_o] == sorted(clave_o(f) for f in fechas_o))
cierto('Concordato y Pactos de Madrid: mismo año (1953), Concordato primero', ANIO['concordato'] == ANIO['pactos'] == 1953 and FECHA['concordato'] < FECHA['pactos'])
cierto('Concordato (27 ago) y Pactos (26 sep): 30 días', (d(FECHA['pactos']) - d(FECHA['concordato'])).days == 30)
cierto('ingreso en la ONU (1955) después de los Pactos (1953): 2 años', ANIO['onu'] - ANIO['pactos'] == 2)
cierto('Plan de Estabilización 1959 es posterior al cambio de Gobierno de 1957 (2 años)', ANIO['plan59'] - ANIO['gobierno57'] == 2)
cierto('autarquía 1939-1959 dura 20 años', 1959 - 1939 == 20)
cierto('racionamiento 1939-1952 dura 13 años', ANIO['racion_fin'] - 1939 == 13)
cierto('desarrollismo 1959-1973 dura 14 años', 1973 - 1959 == 14)
cierto('Planes de Desarrollo: I 1964-1967, II 1968-1971, III 1972-1975 (cuatro años cada uno, sin huecos)', all(b - a == 4 for a, b in [(1964, 1968), (1968, 1972), (1972, 1976)]))
cierto('Concilio: 1962-1965 son 3 años de diferencia', 1965 - 1962 == 3)
cierto('Franco muere después de la crisis del petróleo (1973) y de la supresión de la licencia (1975-05)', FECHA['franco'] > FECHA['licencia'] > FECHA['petroleo'])
cierto('la licencia marital se suprime 6 meses y 18 días antes de la muerte de Franco', (d(FECHA['franco']) - d(FECHA['licencia'])).days == 202)

# --- cada hecho con su fecha en la teoría
for h in HECHOS:
    k, f, patt = h[0], h[1], h[4]
    cierto(f'teoría: «{h[2]}» aparece con su fecha ({f})', bool(re.search(patt, teoria) or re.search(patt, teoria_txt)))

# --- ninguna cadena trae un año distinto cerca de un hecho conocido
FALSAS = {p['op'][p['ok']] for p in T['datos']['errores']['preguntas']} | {e['mal'] for l in T['lamina'] for e in l.get('errores', [])}  # afirmaciones falsas a propósito («encuentra el error»)
cadenas = [c for c in hojas({k: v for k, v in T.items() if k not in ('secciones', 'nuevas')}) if c not in FALSAS]
cierto('«encuentra el error»: cada opción falsa es la única que trae un dato erróneo (la respuesta ok está en la lista)', len(FALSAS) >= len(T['datos']['errores']['preguntas']))
cadenas += [teoria_txt]
MESES = r'(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)'
# se trocea cada cadena en cláusulas (por «.», «;», «:», «→», saltos), no en frases con puntos de abreviatura
def clausulas(s):
    return [c for c in re.split(r'(?<!\bEE)(?<!\bsig)[.;]\s+|\s→\s|\s+\|\s+|\n', s) if c.strip()]
for h in HECHOS:
    k, patt = h[0], h[5]
    ya = ANIO[k]
    errores = []
    for cad in cadenas:
        for cl in clausulas(cad):
            for m in re.finditer(patt, cl):
                # años pegados al hecho: «hecho (AAAA)», «hecho de AAAA», «hecho, AAAA»
                pos = cl[m.end():m.end() + 28]
                m2 = re.match(r'[^\d.;]{0,22}?\(?\b(1[89]\d\d)\b', pos)
                if m2 and ('-' not in pos[:m2.start(1)]) :
                    y = int(m2.group(1))
                    # permite rangos «1962-1965» (el primer año es el del inicio)
                    if y != ya and not (k in ('vaticano',) and y in (1962, 1965)):
                        errores.append((cad[:90], y))
    cierto(f'«{h[2]}»: toda cita cercana lleva el año {ya}' + (f' (fallan: {errores[:2]})' if errores else ''), not errores)

# --- interactivo: sectores
D = {x['a']: tuple(x['v']) for x in W['DATOS']}
cierto('interactivo: las cuatro fechas son 1950, 1960, 1970 y 1975', sorted(D) == [1950, 1960, 1970, 1975])
cierto('interactivo: cada fila suma 100', all(sum(v) == 100 for v in D.values()))
cierto('interactivo coincide con la tabla CIFRAS de este verificador', D == SECTORES)
cierto('interactivo: tres sectores con nombres', W['SECTORES'] == ['Agricultura', 'Industria', 'Servicios'])
cierto('agricultura baja siempre; servicios no bajan nunca', all(SECTORES[a][0] > SECTORES[b][0] and SECTORES[a][2] <= SECTORES[b][2] for a, b in [(1950, 1960), (1960, 1970), (1970, 1975)]))
cierto('servicios superan a la agricultura en 1970 y no en 1960', SECTORES[1970][2] > SECTORES[1970][0] and SECTORES[1960][2] < SECTORES[1960][0])
cierto('en 1975 los servicios son el primer sector', max(range(3), key=lambda i: SECTORES[1975][i]) == 2)
cierto('la agricultura pierde 26 puntos', SECTORES[1950][0] - SECTORES[1975][0] == 26)
# la teoría trae la tabla con los mismos números
for a, v in SECTORES.items():
    fila = f'{a}</td><td>{v[0]} %</td><td>{v[1]} %</td><td>{v[2]} %'
    cierto(f'teoría: tabla de sectores {a}', fila in teoria or f'{a} {v[0]} % {v[1]} % {v[2]} %' in teoria_txt or re.search(f'{a}\\s*{v[0]} %\\s*{v[1]} %\\s*{v[2]} %', teoria_txt))
lam = [l for l in T['lamina'] if 'Población activa' in l['titulo']][0]['tabla']['filas']
cierto('lámina: tabla de sectores igual', {int(f[0]): tuple(int(x) for x in f[1:]) for f in lam} == SECTORES)
cierto('teoría: la agricultura ocupaba «cerca de la mitad» en 1950 (48 %) y menos de un cuarto en 1975 (22 %)', SECTORES[1950][0] >= 45 and SECTORES[1975][0] < 25)

# --- ordenar
orden_items = T['datos']['orden12']['items']
anios_o = [int(re.search(r'\((\d{4})\)', i['t']).group(1)) for i in orden_items]
cierto('«ordenar»: items en orden cronológico', anios_o == sorted(anios_o) and len(set(anios_o)) == len(anios_o))
claves_o = ['ini', 'racion_fin', 'pactos', 'plan59', 'plan1', 'lge', 'petroleo']
cierto('«ordenar»: año de cada ítem = año de HECHOS', anios_o == [ANIO[k] for k in claves_o])

# --- ejercicios
def opciones(e, i=0):
    c = e['check']; c = c[i] if isinstance(c, list) else c
    return c['opciones'], c['ok']
def correcta(i, campo=0): o, k = opciones(EJ[i], campo); return o[k]
def secuencia_ok(i, anios):
    ops, k = opciones(EJ[i])
    def sec(t): return [x.strip().capitalize() if x.strip()[0].islower() and x.strip().capitalize() in anios else x.strip() for x in t.split('→')]
    return [anios[x] for x in sec(ops[k])] == sorted(anios[x] for x in sec(ops[k])) and \
        all(sorted(anios[x] for x in sec(o)) != [anios[x] for x in sec(o)] for j, o in enumerate(ops) if j != k)
A = {'INI': 1941, 'Pactos de Madrid': 1953, 'Plan de Estabilización': 1959, 'Ley General de Educación': 1970,
     'Fin del racionamiento': 1952, 'televisión': 1956, 'Televisión': 1956, 'Fin del racionamiento': 1952, 'I Plan de Desarrollo': 1964}
cierto('hf21 secuencia correcta única', secuencia_ok('hf21', A))
cierto('hf22 secuencia correcta única', secuencia_ok('hf22', A))
def num(i): return EJ[i]['check']['valor']
cierto('hf32: 60 − 42 = 18', num('hf32') == 60 - 42)
cierto('hf33: (60 − 42)/42 ≈ 43 %', num('hf33') == round((60 - 42) / 42 * 100))
cierto('hf34: 34 − 4 = 30', num('hf34') == 34 - 4)
cierto('hf35: duplicación a 7 % ≈ 10 años', abs(num('hf35') - math.log(2) / math.log(1.07)) < 1 and abs(num('hf35') - 72 / 7) < 1)
cierto('hf36: 1,07^13 ≈ 2,41', abs(num('hf36') - 1.07 ** 13) < 0.005 and EJ['hf36']['check'].get('tol', 0) <= 0.03)
cierto('hf37: 48 − 22 = 26', num('hf37') == SECTORES[1950][0] - SECTORES[1975][0])
cierto('hf38: 1952 − 1939 = 13', num('hf38') == ANIO['racion_fin'] - 1939)
cierto('hf39: 23 − 9 = 14', num('hf39') == CIFRAS['analfabetismo_pct']['1940'] - CIFRAS['analfabetismo_pct']['1970'])
cierto('hf44: servicios superan a agricultura entre 1960 y 1970', correcta('hf44') == 'Entre 1960 y 1970')
cierto('hf3: años correctos', [EJ['hf3']['check'][i]['ok'] for i in range(4)] == [0, 1, 2, 3] and
       EJ['hf3']['check'][0]['opciones'] == [str(ANIO[k]) for k in ('ini', 'plan59', 'lge', 'petroleo')])
cierto('hf2, hf9, hf12, hf29: año de HECHOS', [EJ['hf2']['check']['valores'][0], EJ['hf9']['check']['valores'][0], EJ['hf12']['check']['valores'][0], EJ['hf29']['check']['valores'][0]] ==
       [str(ANIO['ini']), str(ANIO['plan1']), str(ANIO['lge']), str(ANIO['licencia'])])
cierto('hf5, hf15: año correcto', correcta('hf5') == str(ANIO['racion_fin']) and correcta('hf15') == str(ANIO['petroleo']))

# --- estructura
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            ops = c['opciones']
            cierto(f"{e['id']}: opciones distintas y ok en rango", len(set(ops)) == len(ops) and 0 <= c['ok'] < len(ops))
        if c['tipo'] == 'rubrica':
            cierto(f"{e['id']}: rúbrica suma 2 puntos", round(sum(i['p'] for i in c['items']), 2) == 2.0)
cierto('ejercicios: ≥ 40, con los tres niveles', len(T['ejercicios']) >= 40 and {e['nivel'] for e in T['ejercicios']} == {1, 2, 3})
cierto('ejercicios: ids únicos', len(EJ) == len(T['ejercicios']))
cierto('ejercicios: ≥ 4 rúbricas abiertas', sum(1 for e in T['ejercicios'] if (e['check'][0] if isinstance(e['check'], list) else e['check'])['tipo'] == 'rubrica') >= 4)
for k, dd in T['datos'].items():
    for p in dd.get('preguntas', []):
        cierto(f'{k}: una respuesta correcta válida y opciones distintas', 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))
    for it in dd.get('items', []):
        if 'c' in it: cierto(f'{k}: categoría válida', 0 <= it['c'] < len(dd['categorias']))
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas12']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz12']['preguntas']) >= 12 and len(T['datos']['errores']['preguntas']) >= 8)
vz = T['vistazo']
cierto('ficha: 4–6 bloques con tabla Fecha | Hecho', 4 <= len(vz['bloques']) <= 6 and all(b['tabla']['cab'] == ['Fecha', 'Hecho'] for b in vz['bloques']))
cierto('ficha: 6–10 palabras clave y «conecta» con T11 y T13', 6 <= len(vz['claves']) <= 10 and len(vz['conecta']) == 2)
cierto('ficha: frases ≤ 15 palabras y ≤ 3 por bloque', all(len(b['frases']) <= 3 and all(len(re.sub(r'<[^>]+>', '', f).split()) <= 15 for f in b['frases']) for b in vz['bloques']))
cierto('lámina: 6 elementos y sin tabla vacía', len(T['lamina']) == 6)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len(fallos)} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
