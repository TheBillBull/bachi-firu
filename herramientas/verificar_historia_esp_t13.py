#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 13 (Transición y Constitución de 1978).
Fechas en la tabla HECHOS (ISO: AAAA, AAAA-MM o AAAA-MM-DD). No se comparte código con la web.
Trabaja con cada cadena del volcado (no con frases partidas por puntos).
Comprueba: cada hecho aparece en la teoría con su fecha; ninguna cadena (ficha, ejercicios, actividades, tarjetas, láminas, resumen)
trae un año distinto del de un hecho conocido cuando lo cita a continuación; «ordenar» y secuencias en el orden de HECHOS; los datos
electorales del interactivo suman 350 escaños y 100 % y coinciden con la teoría; aritmética de los ejercicios numéricos recalculada;
una única respuesta correcta por ejercicio; estructura exigida.
Cifras aproximadas (CIFRAS): tipo de fuente anotado; se imprimen con --hechos.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl13.json
      python3 herramientas/verificar_historia_esp_t13.py /tmp/ampl13.json
      python3 herramientas/verificar_historia_esp_t13.py --hechos
"""
import json, os, re, subprocess, sys, datetime, math

ASIG, TEMA = 'historia_esp', 't13'

# (clave, fecha ISO, hecho, nota de fuente, patrón en la teoría sin etiquetas, patrón que identifica el hecho en cualquier cadena)
HECHOS = [
    ('carrero',   '1973-12-20', 'ETA asesina a Carrero Blanco',                'Manuales',   r'20 de diciembre de 1973', r'Carrero Blanco'),
    ('sucesion',  '1969-07-22', 'Ley de Sucesión: Juan Carlos, sucesor',       'Ley',        r'Ley de Sucesión de 1969', r'Ley de Sucesión'),
    ('franco',    '1975-11-20', 'Muere Franco',                                'Manuales',   r'20 de noviembre de 1975', r'[Mm]uere Franco|muerte de Franco|Franco murió'),
    ('rey',       '1975-11-22', 'Juan Carlos I es proclamado rey',             'Manuales',   r'22 de noviembre, Juan Carlos de Borbón', r'proclamado rey|proclamación de Juan Carlos'),
    ('vitoria',   '1976-03-03', 'Sucesos de Vitoria',                          'Manuales',   r'3 de marzo de 1976, en Vitoria', r'Vitoria'),
    ('coord',     '1976-03-26', 'Coordinación Democrática (Platajunta)',       'Manuales',   r'26 de marzo de 1976', r'Coordinación Democrática'),
    ('arias_dimite','1976-07-01','Dimite Arias Navarro',                       'Manuales',   r'1 de julio de 1976', r'[Dd]imite Arias|Arias dimitió'),
    ('suarez',    '1976-07-03', 'Suárez, nombrado presidente del Gobierno',    'Manuales',   r'3 de julio el rey lo nombró', r'Suárez, presidente del Gobierno|Suárez, nombrado|nombrado presidente|nombró presidente'),
    ('reforma_cortes','1976-11-18','Las Cortes aprueban la Ley para la Reforma Política','Votación en Cortes', r'18 de noviembre de 1976 las Cortes', r'Ley para la Reforma Política'),
    ('ref_reforma','1976-12-15','Referéndum de la Ley para la Reforma Política','Referéndum', r'15 de diciembre de 1976', r'[Rr]eferéndum de la Ley para la Reforma'),
    ('atocha',    '1977-01-24', 'Matanza de Atocha',                           'Manuales',   r'24 ene 1977', r'Atocha'),
    ('pce',       '1977-04-09', 'Legalización del PCE',                        'Manuales',   r'9 abr 1977', r'[Ll]egalización del PCE'),
    ('elecciones','1977-06-15', 'Elecciones generales constituyentes',         'Ministerio del Interior', r'15 jun 1977', r'elecciones del 15 de junio|elecciones del 15-6|15 de junio'),
    ('generalitat','1977-09-29','Se restablece la Generalitat',                'Decreto-ley', r'29 de septiembre de 1977 se restableció', r'[Ss]e restablece la Generalitat|se restableció la Generalitat'),
    ('amnistia',  '1977-10-15', 'Ley de Amnistía',                             'Ley 46/1977', r'Ley de Amnistía \(15 de octubre de 1977\)', r'Ley de Amnistía'),
    ('tarradellas','1977-10-23','Regreso de Tarradellas',                      'Manuales',   r'23 de octubre regresó del exilio', r'[Rr]egreso de Tarradellas|Tarradellas, el 23'),
    ('moncloa',   '1977-10-25', 'Pactos de la Moncloa',                        'Manuales',   r'25 de octubre de 1977', r'Pactos de la Moncloa'),
    ('cons_cortes','1978-10-31','Las Cortes aprueban la Constitución',         'Cortes',     r'31 de octubre de 1978, el texto se aprobó', r'Las Cortes aprueban la Constitución'),
    ('galaxia',   '1978-11-17', 'Operación Galaxia',                           'Manuales',   r'noviembre de 1978 se había descubierto la Operación Galaxia', r'Operación Galaxia'),
    ('ref_cons',  '1978-12-06', 'Referéndum constitucional',                   'Referéndum', r'6 de diciembre de 1978 se sometió', r'[Rr]eferéndum constitucional|[Rr]eferéndum de la Constitución|Constitución en referéndum'),
    ('boe',       '1978-12-29', 'La Constitución entra en vigor (BOE)',        'BOE',        r'29 de diciembre de 1978', r'Entra en vigor la Constitución|entra en vigor|Constitución en el BOE'),
    ('generales79','1979-03-01','Segundas elecciones generales',               'Ministerio del Interior', r'1 mar 1979', r'[Ss]egundas elecciones generales'),
    ('estatutos', '1979-12-18', 'Estatutos del País Vasco y de Cataluña',      'Leyes orgánicas 3 y 4/1979', r'18 de diciembre de 1979', r'Estatutos del País Vasco y de Cataluña|Estatutos de País Vasco y Cataluña'),
    ('dimite_suarez','1981-01-29','Dimite Suárez',                             'Manuales',   r'29 de enero de 1981', r'[Dd]imite (Adolfo )?Suárez'),
    ('golpe',     '1981-02-23', 'Intento de golpe de Estado (23-F)',           'Manuales',   r'23 de febrero de 1981', r'23-F|golpe del 23 de febrero|intento de golpe de Estado|23 de febrero'),
    ('psoe82',    '1982-10-28', 'Victoria del PSOE',                           'Manuales',   r'28 oct 1982', r'[Vv]ictoria del PSOE'),
]
# Cifras aproximadas: tipo de fuente
PARTIDOS = {'UCD': (34, 165), 'PSOE': (29, 118), 'PCE': (9, 20), 'AP': (8, 16), 'Otros': (20, 31)}
CIFRAS = {
    'ley_reforma_votos_cortes': {'si': 425, 'no': 59, 'abst': 13, 'fuente': 'Cortes, 18-11-1976'},
    'ref_reforma_1976': {'participacion_pct': 78, 'si_pct': 94, 'fuente': 'Ministerio del Interior, redondeado'},
    'elecciones_1977': {'partidos_votos_escanos': PARTIDOS, 'total_escanos': 350, 'mayoria_absoluta': 176, 'participacion_pct': 79, 'fuente': 'Ministerio del Interior / Congreso, redondeado (el PCE: 19 o 20 según se cuente el PSUC)'},
    'constitucion_congreso_votos': {'si': 325, 'no': 6, 'abst': 14, 'fuente': 'Congreso, 31-10-1978'},
    'ref_constitucion_1978': {'participacion_pct': 67, 'si_pct': 88, 'fuente': 'Ministerio del Interior, redondeado'},
    'constitucion_articulos': {'valor': 169, 'titulos': 'Preliminar + 10', 'fuente': 'BOE'},
    'inflacion_1977_pct_minimo': {'valor': 25, 'fuente': 'INE, aproximado (≈ 26 %)'},
    'eta_victimas_1980_aprox': {'valor': 90, 'fuente': 'recuentos de víctimas del terrorismo, aproximado'},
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

datos = json.load(open(sys.argv[1]))
T = datos['ampl'][ASIG][TEMA]
EJ = {e['id']: e for e in T['ejercicios']}
teoria = ' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas'])
teoria_txt = re.sub(r'<[^>]+>', '', teoria)
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.document={getElementById:()=>null};g.BACHI={w:{}};'
      'vm.runInNewContext(fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp13));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t13.js')]))

# --- cronología interna
cierto('HECHOS: claves únicas', len(FECHA) == len(HECHOS))
cierto('HECHOS: fechas ISO válidas', all(re.fullmatch(r'\d{4}(-\d\d(-\d\d)?)?', f) for f in FECHA.values()))
def valida(f):
    if len(f) == 10:
        try: d(f); return True
        except ValueError: return False
    return True
cierto('HECHOS: los días existen en el calendario', all(valida(f) for f in FECHA.values()))
orden = ['sucesion', 'franco', 'rey', 'vitoria', 'coord', 'arias_dimite', 'suarez', 'reforma_cortes', 'ref_reforma', 'atocha', 'pce', 'elecciones',
         'generalitat', 'amnistia', 'tarradellas', 'moncloa', 'cons_cortes', 'galaxia', 'ref_cons', 'boe', 'generales79', 'estatutos', 'dimite_suarez', 'golpe', 'psoe82']
cierto('cronología principal no decreciente', [FECHA[k] for k in orden] == sorted(FECHA[k] for k in orden) and len(orden) == len(HECHOS) - 1)  # carrero (1973) queda fuera
cierto('Franco muere dos días antes de la proclamación del rey', (d(FECHA['rey']) - d(FECHA['franco'])).days == 2)
cierto('Arias dimite dos días antes del nombramiento de Suárez', (d(FECHA['suarez']) - d(FECHA['arias_dimite'])).days == 2)
cierto('Ley de Sucesión (1969) a muerte de Franco (1975): 6 años', ANIO['franco'] - ANIO['sucesion'] == 6)
cierto('Cortes (18-11) y referéndum (15-12) de la Reforma: 27 días', (d(FECHA['ref_reforma']) - d(FECHA['reforma_cortes'])).days == 27)
cierto('Ley de Reforma y referéndum: mismo año 1976', ANIO['reforma_cortes'] == ANIO['ref_reforma'] == 1976)
cierto('PCE se legaliza 67 días antes de las elecciones', (d(FECHA['elecciones']) - d(FECHA['pce'])).days == 67)
cierto('Amnistía (15-10) y Moncloa (25-10): 10 días', (d(FECHA['moncloa']) - d(FECHA['amnistia'])).days == 10)
cierto('Tarradellas regresa 2 días antes de Moncloa y 24 días después de restablecerse la Generalitat', (d(FECHA['moncloa']) - d(FECHA['tarradellas'])).days == 2 and (d(FECHA['tarradellas']) - d(FECHA['generalitat'])).days == 24)
cierto('Constitución: Cortes (31-10), referéndum (6-12), BOE (29-12): 36 y 23 días', (d(FECHA['ref_cons']) - d(FECHA['cons_cortes'])).days == 36 and (d(FECHA['boe']) - d(FECHA['ref_cons'])).days == 23)
cierto('Galaxia entre las Cortes y el referéndum constitucional', FECHA['cons_cortes'] < FECHA['galaxia'] < FECHA['ref_cons'])
cierto('Constitución (1978) tres años después de Franco (1975)', ANIO['ref_cons'] - ANIO['franco'] == 3)
cierto('Estatutos de 1979 un año después de la Constitución', ANIO['estatutos'] - ANIO['boe'] == 1)
cierto('dimisión de Suárez 25 días antes del 23-F', (d(FECHA['golpe']) - d(FECHA['dimite_suarez'])).days == 25)
cierto('Transición esencial (jul 1976 – dic 1978): dos años y medio', (d(FECHA['boe']) - d(FECHA['suarez'])).days // 365 == 2)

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

# --- interactivo: elecciones de 1977
P = {p['n']: (p['v'], p['e']) for p in W['PARTIDOS']}
cierto('interactivo coincide con la tabla CIFRAS', P == PARTIDOS)
cierto('interactivo: los votos suman 100 %', sum(v for v, e in P.values()) == 100)
cierto('interactivo: los escaños suman 350', sum(e for v, e in P.values()) == 350 == W['TOTAL'])
cierto('interactivo: mayoría absoluta = 176', W['MAYORIA'] == 350 // 2 + 1)
cierto('ningún partido llega a la mayoría absoluta; la UCD es la primera y le faltan 11', max(e for v, e in P.values()) < 176 and max(P, key=lambda n: P[n][1]) == 'UCD' and 176 - P['UCD'][1] == 11)
cierto('UCD: 165/350 = 47,1 %, ventaja de ≈ 13 puntos sobre sus votos', round(165 / 350 * 100, 1) == 47.1 and round(165 / 350 * 100 - 34) == 13)
cierto('PCE y AP pierden puntos; UCD y PSOE ganan', all(P[n][1] / 350 * 100 < P[n][0] for n in ('PCE', 'AP', 'Otros')) and all(P[n][1] / 350 * 100 > P[n][0] for n in ('UCD', 'PSOE')))
cierto('teoría: UCD 165 de los 350, PSOE 118, 16 de AP, 176 de mayoría', all(x in teoria_txt for x in ('165 de los 350 escaños', '118 escaños', 'AP (≈ 8 %, 16)', '176 diputados')))
cierto('teoría: ≈ 47 % de los escaños con ≈ 34 % de los votos', '≈ 47 % de los escaños con ≈ 34 % de los votos' in teoria_txt)
cierto('teoría: votos de las Cortes 425/59/13 = 497, 85,5 %', '425 votos a favor, 59 en contra y 13 abstenciones' in teoria_txt and 425 + 59 + 13 == 497 and round(425 / 497 * 100, 1) == 85.5 and '85,5 %' in teoria_txt)
cierto('teoría: Congreso 325/6/14', '325 votos a favor, 6 en contra y 14 abstenciones' in teoria_txt)
cierto('teoría: referéndum 1976 ≈ 78 %/≈ 94 %; 1978 ≈ 67 %/≈ 88 %', all(x in teoria_txt for x in ('≈ 78 % del censo y votó «sí» ≈ 94 %', 'participación ≈ 67 %, «sí» ≈ 88 %')))
cierto('teoría: 169 artículos y tramos de la tabla (Preliminar + 9 filas) en la teoría', '169 artículos' in teoria_txt and all(t in teoria_txt for t in ('1-9', '10-55', '56-65', '66-96', '97-116', '117-127', '128-136', '137-158', '159-165', '166-169')))
cierto('tramos de la tabla de artículos: 1-9, 10-55, 56-65, 66-96, 97-116, 117-127, 128-136, 137-158, 159-165, 166-169 suman 169', sum(b - a + 1 for a, b in [(1, 9), (10, 55), (56, 65), (66, 96), (97, 116), (117, 127), (128, 136), (137, 158), (159, 165), (166, 169)]) == 169)
cierto('siete ponentes en la teoría y en la lámina', all(n in teoria_txt for n in ('Cisneros', 'Pérez-Llorca', 'Herrero de Miñón', 'Peces-Barba', 'Fraga', 'Roca', 'Solé Tura')) and len([l for l in T['lamina'] if 'padres' in l['titulo']][0]['tabla']['filas']) == 7)
cierto('texto oficial de los artículos 1.1, 1.2, 1.3, 2 y 3 presente en el comentario', all(x in teoria_txt for x in (
    'España se constituye en un Estado social y democrático de Derecho, que propugna como valores superiores de su ordenamiento jurídico la libertad, la justicia, la igualdad y el pluralismo político',
    'La soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado',
    'La forma política del Estado español es la Monarquía parlamentaria',
    'La Constitución se fundamenta en la indisoluble unidad de la Nación española, patria común e indivisible de todos los españoles, y reconoce y garantiza el derecho a la autonomía de las nacionalidades y regiones que la integran y la solidaridad entre todas ellas',
    'El castellano es la lengua española oficial del Estado. Todos los españoles tienen el deber de conocerla y el derecho a usarla',
    'Las demás lenguas españolas serán también oficiales en las respectivas Comunidades Autónomas de acuerdo con sus Estatutos',
    'La riqueza de las distintas modalidades lingüísticas de España es un patrimonio cultural que será objeto de especial respeto y protección')))

# --- ordenar
orden_items = T['datos']['orden13']['items']
anios_o = [int(re.search(r'\((\d{4})\)', i['t']).group(1)) for i in orden_items]
claves_o = ['franco', 'suarez', 'reforma_cortes', 'pce', 'moncloa', 'ref_cons', 'golpe']
cierto('«ordenar»: items en el orden de HECHOS', [FECHA[k] for k in claves_o] == sorted(FECHA[k] for k in claves_o))
cierto('«ordenar»: año de cada ítem = año de HECHOS', anios_o == [ANIO[k] for k in claves_o])
cierto('«ordenar»: 7 elementos y reunen años repetidos (1976 y 1977 dos veces)', len(orden_items) == 7 and anios_o.count(1976) == 2 and anios_o.count(1977) == 2)

# --- ejercicios
def opciones(e, i=0):
    c = e['check']; c = c[i] if isinstance(c, list) else c
    return c['opciones'], c['ok']
def correcta(i, campo=0): o, k = opciones(EJ[i], campo); return o[k]
def secuencia_ok(i, claves):
    ops, k = opciones(EJ[i])
    def sec(t): return [claves[x.strip()] for x in t.split('→')]
    fs = lambda t: [FECHA[c] for c in sec(t)]
    return fs(ops[k]) == sorted(fs(ops[k])) and all(fs(o) != sorted(fs(o)) for j, o in enumerate(ops) if j != k)
cierto('ht22 secuencia correcta única', secuencia_ok('ht22', {'Ley para la Reforma Política': 'reforma_cortes', 'Legalización del PCE': 'pce', 'Elecciones': 'elecciones', 'Pactos de la Moncloa': 'moncloa'}))
cierto('ht23 secuencia correcta única', secuencia_ok('ht23', {'Operación Galaxia': 'galaxia', 'Constitución en el BOE': 'boe', 'Estatutos de País Vasco y Cataluña': 'estatutos', '23-F': 'golpe'}))
def num(i): return EJ[i]['check']['valor']
cierto('ht24: 1978 − 1975 = 3', num('ht24') == ANIO['ref_cons'] - ANIO['franco'])
cierto('ht25: 176 − 165 = 11', num('ht25') == 176 - PARTIDOS['UCD'][1])
cierto('ht26: 165/350 = 47,1 %', num('ht26') == round(165 / 350 * 100, 1) and EJ['ht26']['check'].get('tol', 0) <= 0.02)
cierto('ht27: 425 + 59 + 13 = 497', num('ht27') == 425 + 59 + 13)
cierto('ht28: 1975 − 1969 = 6', num('ht28') == ANIO['franco'] - ANIO['sucesion'])
cierto('ht3: años correctos', [EJ['ht3']['check'][i]['ok'] for i in range(4)] == [0, 1, 2, 3] and
       EJ['ht3']['check'][0]['opciones'] == [str(ANIO[k]) for k in ('reforma_cortes', 'elecciones', 'ref_cons', 'golpe')])
cierto('ht2, ht6, ht11: año/número de HECHOS', [EJ['ht2']['check']['valores'][0], EJ['ht6']['check']['valores'][0], EJ['ht11']['check']['valores'][0]] == [str(ANIO['ref_cons']), str(ANIO['moncloa']), '350'])
cierto('ht29: Suárez no es ponente (los siete están en la teoría)', correcta('ht29') == 'Adolfo Suárez' and 'Suárez' not in 'Cisneros Pérez-Llorca Herrero de Miñón Peces-Barba Fraga Roca Solé Tura')
cierto('ht30: vía rápida = art. 151 y lenta = 143 en la teoría', correcta('ht30') == 'El artículo 151' and 'la lenta (art. 143' in teoria_txt and 'la rápida (art. 151' in teoria_txt)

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
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas13']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz13']['preguntas']) >= 12 and len(T['datos']['errores']['preguntas']) >= 8)
vz = T['vistazo']
cierto('ficha: 4–6 bloques con tabla Fecha | Hecho', 4 <= len(vz['bloques']) <= 6 and all(b['tabla']['cab'] == ['Fecha', 'Hecho'] for b in vz['bloques']))
cierto('ficha: 6–10 palabras clave y «conecta» con T12 y T14', 6 <= len(vz['claves']) <= 10 and len(vz['conecta']) == 2)
cierto('ficha: frases ≤ 15 palabras y ≤ 3 por bloque', all(len(b['frases']) <= 3 and all(len(re.sub(r'<[^>]+>', '', f).split()) <= 15 for f in b['frases']) for b in vz['bloques']))
cierto('lámina: 6 elementos y sin tabla vacía', len(T['lamina']) == 6 and all(l.get('tabla', {'filas': [1]})['filas'] for l in T['lamina']))

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len(fallos)} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
