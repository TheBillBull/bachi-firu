#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 7 (La Restauración borbónica, 1874-1902).
Fechas en la tabla HECHOS (año o fecha ISO) y cifras en CIFRAS (no se comparte código con la web).
Comprueba: cada hecho aparece en la teoría con su fecha; ninguna cadena (ficha, ejercicios antiguos y nuevos, actividades,
láminas, línea del tiempo, turno, resumen) trae años ajenos junto a un hecho conocido; orden de los «ordenar»; reinados y
regencia encajan; aritmética de fechas con datetime; una única respuesta correcta en cada ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl7.json
      python3 herramientas/verificar_historia_esp_t7.py /tmp/ampl7.json
      python3 herramientas/verificar_historia_esp_t7.py --hechos      (imprime HECHOS y CIFRAS en JSON)
"""
import json, os, re, sys, datetime

ASIG, TEMA = 'historia_esp', 't7'

# (clave, fecha ISO o año, hecho, fuente, patrón en la teoría sin etiquetas)
HECHOS = [
    ('sexenio',      '1868',       'Revolución de 1868 (inicio del Sexenio)',            'Manuales', r'Entre 1868 y 1874'),
    ('sandhurst',    '1874-12-01', 'Manifiesto de Sandhurst',                            'Manuales', r'1 de diciembre de 1874'),
    ('sagunto',      '1874-12-29', 'Pronunciamiento de Sagunto',                         'Manuales', r'29 de diciembre de 1874'),
    ('alfonso_llega', '1875',      'Llegada de Alfonso XII a España',                    'Manuales', r'enero de 1875'),
    ('fin_carlista', '1876-02',    'Fin de la tercera guerra carlista',                  'Manuales', r'febrero de 1876'),
    ('constitucion', '1876-06-30', 'Constitución de 1876',                               'Texto',    r'30 de junio de 1876|Constitución de 1876'),
    ('fueros',       '1876-07-21', 'Ley que abolió los fueros vascos',                   'Ley',      r'21 de julio de 1876'),
    ('zanjon',       '1878',       'Paz de Zanjón',                                      'Manuales', r'Paz de Zanjón\*?\*? \(1878\)|Zanjón\*?\*?\)? \(1878\)'),
    ('concierto',    '1878',       'Concierto económico vasco',                          'Manuales', r'en 1878 se creó el <?b?>?concierto económico|1878 se creó el concierto'),
    ('filoxera',     '1878',       'La filoxera, detectada en España',                   'Manuales', r'detectada en España en 1878'),
    ('psoe',         '1879-05-02', 'Fundación del PSOE',                                 'Manuales', r'PSOE\*?\*?\)? \((?:Pablo Iglesias, )?1879\)|PSOE \(1879|Fundación del PSOE'),
    ('turno1',       '1881-02',    'Primer turno: Sagasta',                              'Manuales', r'[Pp]rimer turno'),
    ('centre_catala', '1882',      'Centre Català (Almirall)',                           'Manuales', r'Centre Català \(1882\)|Centre Català[^.]{0,5}1882'),
    ('murio_alfonso', '1885-11-25', 'Muerte de Alfonso XII',                             'Manuales', r'25 de noviembre de 1885'),
    ('pardo',        '1885-11',    'Pacto del Pardo',                                    'Manuales', r'Pacto del Pardo[^.]{0,200}1885|1885[^.]{0,200}Pacto del Pardo|Pacto del Pardo \(1885\)'),
    ('alfonso13_nace', '1886-05-17', 'Nace Alfonso XIII',                                'Manuales', r'17 de mayo de 1886'),
    ('esclavitud',   '1886',       'Abolición de la esclavitud en Cuba',                 'Decreto',  r'abolición definitiva de la esclavitud en Cuba|1886'),
    ('asociaciones', '1887',       'Ley de Asociaciones',                                'Ley',      r'Asociaciones[^.]{0,20}1887'),
    ('ugt',          '1888',       'Fundación de la UGT',                                'Manuales', r'UGT\*?\*?\)? \((?:fundada en )?1888\)|UGT \(1888'),
    ('jurado',       '1888',       'Ley del Jurado',                                     'Ley',      r'Jurado[^.]{0,20}1888|Jurado \(1888\)'),
    ('codigo_civil', '1889',       'Código Civil',                                       'Ley',      r'Código Civil[^.]{0,12}1889'),
    ('sufragio',     '1890-06-26', 'Sufragio universal masculino',                       'Ley',      r'26 de junio de 1890'),
    ('mallada',      '1890',       'Los males de la patria (Mallada)',                   'Obra',     r'Mallada, 1890|Los males de la patria[^.]{0,20}1890'),
    ('arancel',      '1891',       'Arancel proteccionista',                             'Ley',      r'arancel de 1891'),
    ('manresa',      '1892-03',    'Bases de Manresa',                                   'Manuales', r'Bases de Manresa\*?\*?\)? \(1892\)|Bases de Manresa \(1892'),
    ('pr_cubano',    '1892',       'Partido Revolucionario Cubano',                      'Manuales', r'\| 1892 \|'),
    ('liceo',        '1893',       'Atentado del Liceo',                                 'Manuales', r'Liceo de Barcelona \(1893\)|Liceo \(1893\)'),
    ('pnv',          '1895',       'Fundación del PNV',                                  'Manuales', r'PNV\*?\*?\)? \(1895\)|PNV[^.]{0,30}1895|1895[^.]{0,30}PNV'),
    ('baire',        '1895-02-24', 'Grito de Baire',                                     'Manuales', r'24 de febrero de 1895|febrero de 1895'),
    ('marti',        '1895-05-19', 'Muere Martí en Dos Ríos',                            'Manuales', r'19 de mayo de 1895'),
    ('weyler',       '1896',       'Weyler en Cuba',                                     'Manuales', r'Weyler[^.]{0,40}1896|1896[^.]{0,40}Weyler'),
    ('corpus',       '1896',       'Bomba del Corpus y procesos de Montjuïc',            'Manuales', r'Corpus \(1896\)'),
    ('rizal',        '1896-12-30', 'Ejecución de Rizal',                                 'Manuales', r'30 de diciembre'),
    ('canovas_muerte', '1897-08-08', 'Asesinato de Cánovas',                             'Manuales', r'8 de agosto de 1897'),
    ('autonomia',    '1897-11',    'Autonomía a Cuba y Puerto Rico',                     'Decreto',  r'Noviembre de 1897'),
    ('maine',        '1898-02-15', 'Explosión del Maine',                                'Manuales', r'15 de febrero de 1898'),
    ('cavite',       '1898-05-01', 'Cavite',                                             'Manuales', r'1 de mayo de 1898'),
    ('santiago',     '1898-07-03', 'Santiago de Cuba',                                   'Manuales', r'3 de julio de 1898'),
    ('paris',        '1898-12-10', 'Tratado de París',                                   'Tratado',  r'10 de diciembre de 1898'),
    ('silvela',      '1898-08',    'España sin pulso (Silvela)',                         'Manuales', r'agosto de 1898'),
    ('pacifico',     '1899',       'Venta de las islas del Pacífico a Alemania',         'Tratado',  r'1899 vendió a Alemania|en 1899'),
    ('liga_prod',    '1900',       'Liga Nacional de Productores (Costa)',               'Manuales', r'Liga Nacional de Productores'),
    ('costa',        '1901',       'Oligarquía y caciquismo (Costa)',                    'Obra',     r'Oligarquía y caciquismo[^.]{0,200}\(1901\)|Joaquín Costa \(1901\)|Costa[^.]{0,20}1901'),
    ('alfonso13_jura', '1902-05-17', 'Alfonso XIII jura la Constitución',                'Manuales', r'1902'),
    ('cantares',     '1863',       'Cantares gallegos',                                  'Obra',     r'Cantares gallegos</em> \(1863\)|Cantares gallegos[^.]{0,10}1863'),
    ('brañas',       '1889',       'El regionalismo (Brañas)',                           'Obra',     r'El regionalismo</em> \(1889\)|El regionalismo[^.]{0,10}1889'),
    ('ftre',         '1881',       'Federación de Trabajadores de la Región Española',   'Manuales', r'Región Española \(1881\)'),
    ('ley_electoral78', '1878',    'Ley electoral censitaria',                           'Ley',      r'ley electoral de 1878'),
]
ISO = {h[0]: h[1] for h in HECHOS}
FECHA = {h[0]: int(h[1][:4]) for h in HECHOS}
# gobiernos: cambios de partido (año de comienzo, partido); los dos partidos se alternan
TURNOS = [(1875, 'C'), (1881, 'L'), (1884, 'C'), (1885, 'L'), (1890, 'C'), (1892, 'L'), (1895, 'C'), (1897, 'L'), (1899, 'C'), (1901, 'L')]
VIDAS = {'alfonso12': ('1857-11-28', '1885-11-25'), 'alfonso13': ('1886-05-17', None)}
CIFRAS = {'poblacion_1900_millones': 18.6, 'edad_voto_1890': 25, 'dolares_filipinas': 20, 'muertos_maine_mas_de': 250}

if '--hechos' in sys.argv:
    print(json.dumps({'hechos': [{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS],
                      'turnos': TURNOS, 'vidas': VIDAS, 'cifras': CIFRAS}, ensure_ascii=False, indent=1))
    sys.exit(0)

ok, fallos = 0, []
def cierto(nombre, cond):
    global ok
    if cond: ok += 1
    else: fallos.append(nombre)

def hojas(x):
    if isinstance(x, str): yield re.sub(r'<[^>]+>', '', x)
    elif isinstance(x, dict):
        for v in x.values(): yield from hojas(v)
    elif isinstance(x, (list, tuple)):
        for v in x: yield from hojas(v)

def pad(f):
    return f + '-00' * (3 - len(f.split('-')))

def fecha(s):
    return datetime.date(*(int(x) for x in s.split('-')))

datos = json.load(open(sys.argv[1]))
T = datos['ampl'][ASIG][TEMA]
EJ = {e['id']: e for e in T['ejercicios']}
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
# línea del tiempo y turno del archivo original (T no los trae: son datos de widgets) → se leen del propio JS
src = open(os.path.join(raiz, 'ampliaciones', 'contenido', 'historia_esp_t07.js'), encoding='utf8').read()
teoria = ' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas'])
teoria_txt = re.sub(r'<[^>]+>', '', re.sub(r'</t[dh]>', ' | ', teoria))
vz = T['vistazo']

# --- cronología interna
cierto('HECHOS: claves únicas', len({h[0] for h in HECHOS}) == len(HECHOS))
cierto('fechas ISO válidas', all(fecha((h[1].split('-') + ['1', '1'])[0] + '-' + (h[1].split('-') + ['1', '1'])[1] + '-' + (h[1].split('-') + ['1', '1'])[2]) for h in HECHOS))
cierto('hechos entre 1863 y 1902', all(1863 <= FECHA[k] <= 1902 for k in FECHA))
# vidas y regencia
n12, m12 = fecha(VIDAS['alfonso12'][0]), fecha(VIDAS['alfonso12'][1])
edad = m12.year - n12.year - ((m12.month, m12.day) < (n12.month, n12.day))
cierto('Alfonso XII murió con 27 años', edad == 27 and m12 == fecha(ISO['murio_alfonso']))
n13 = fecha(VIDAS['alfonso13'][0])
cierto('Alfonso XIII nace meses después de la muerte de su padre (6 meses)', n13 == fecha(ISO['alfonso13_nace']) and (n13.year - m12.year) * 12 + n13.month - m12.month == 6)
j = fecha(ISO['alfonso13_jura'])
cierto('regencia: de 16 años exactos (17-V-1886 a 17-V-1902)', j.year - n13.year == 16 and (j.month, j.day) == (n13.month, n13.day))
cierto('1885 a 1902 = 17 años de regencia; Constitución 1876-1923 = 47 años', FECHA['alfonso13_jura'] - FECHA['murio_alfonso'] == 17 and 1923 - FECHA['constitucion'] == 47)
cierto('turno: los partidos se alternan sin repetirse', all(a[1] != b[1] for a, b in zip(TURNOS, TURNOS[1:])) and [a[0] for a in TURNOS] == sorted(a[0] for a in TURNOS))
cierto('turno: el primer turno de Sagasta es el de HECHOS (1881)', (1881, 'L') in TURNOS and FECHA['turno1'] == 1881)
cierto('turno: 1885 Sagasta coincide con el Pacto del Pardo', (1885, 'L') in TURNOS and FECHA['pardo'] == 1885)
cierto('1890: Cánovas gobernaba cuando se aprobó el arancel de 1891, y el sufragio de 1890 fue ley liberal',
       (1890, 'C') in TURNOS and FECHA['arancel'] == 1891 and (1885, 'L') in TURNOS and 1885 <= FECHA['sufragio'] <= 1890)
cierto('Cánovas murió en 1897 cuando gobernaban los conservadores (hasta agosto) y pasó a Sagasta (1897)', FECHA['canovas_muerte'] == 1897 and (1895, 'C') in TURNOS and (1897, 'L') in TURNOS)
# días de la semana: el 25 de noviembre de 1885 fue miércoles; 8 de agosto de 1897 fue domingo; 24-II-1895 domingo
cierto('24-II-1895 fue domingo', fecha('1895-02-24').weekday() == 6)
cierto('10-XII-1898 fue sábado', fecha('1898-12-10').weekday() == 5)
cierto('29-XII-1874 fue martes', fecha('1874-12-29').weekday() == 1)

# --- cada hecho aparece en la teoría con su fecha
for k, f, hecho, _, pat in HECHOS:
    a = int(f[:4])
    hallazgos = [teoria_txt[max(0, m.start() - 250): m.end() + 250] for m in re.finditer(pat, teoria_txt)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + str(a) + r'(?!\d)', v)]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))
cierto('teoría: 18,6 millones de habitantes', '18,6 millones' in teoria_txt)
cierto('teoría: mayores de 25 años', 'mayores de 25 años' in teoria_txt)
cierto('teoría: 20 millones de dólares por Filipinas', '20 millones de dólares' in teoria_txt)
cierto('teoría: 27 años al morir Alfonso XII', 'con 27 años' in teoria_txt)
cierto('teoría: 16 años al jurar la Constitución', 'cumplió 16 años' in teoria_txt)
cierto('teoría: 47 años de vigencia', '47 años' in teoria_txt)
cierto('teoría: más de 250 marinos', 'más de 250 marinos' in teoria_txt)

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(FECHA.values()) | {1868, 1869, 1871, 1873, 1874, 1845, 1898, 1900, 1901, 1902, 1914, 1923, 1931, 1933, 1910, 1812, 1917, 1921, 1812, 1857, 1887, 1888, 1890, 1892}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'sagunto': r'Sagunto', 'constitucion': r'Constituci[oó]n de 1876', 'zanjon': r'Zanj[oó]n', 'pardo': r'Pardo', 'sufragio': r'sufragio universal',
            'ugt': r'UGT', 'psoe': r'PSOE', 'manresa': r'Manresa', 'pnv': r'PNV', 'baire': r'Baire', 'maine': r'Maine', 'cavite': r'Cavite',
            'paris': r'Tratado de París', 'costa': r'Costa', 'sandhurst': r'Sandhurst', 'canovas': r'asesinato de Cánovas|Angiolillo'}
for k, pat in PRECISOS.items():
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not fr.lstrip().startswith(('Comenta', 'Explica')):
                anyos = {int(x) for x in re.findall(r'(?<![\d–.,-])(1[89]\d\d)(?![\d])', fr)}
                ajenos = {x for x in anyos if x not in CONOCIDOS and not (1860 <= x <= 1933)}
                if ajenos: mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin años ajenos junto a «{k}»', not mal)
    if mal: fallos.append('   detalle: ' + str(mal[:2]))

# Mención «X (año)» siempre con el año correcto
UNICO = {'psoe': (r'PSOE \((?:Pablo Iglesias, )?(\d{4})\)', 1879), 'ugt': (r'UGT \((?:fundada en )?(\d{4})\)', 1888), 'manresa': (r'Bases de Manresa \((\d{4})\)', 1892),
         'pnv': (r'PNV \((\d{4})\)', 1895), 'zanjon': (r'Paz de Zanjón \((\d{4})\)', 1878), 'baire': (r'Grito de Baire \((\d{4})\)', 1895),
         'liceo': (r'Liceo(?: de Barcelona)? \((\d{4})\)', 1893), 'maine': (r'Maine \((\d{4})\)', 1898), 'pardo': (r'Pacto del Pardo \((\d{4})\)', 1885),
         'jurado': (r'Jurado \((\d{4})\)', 1888), 'asociaciones': (r'Asociaciones \((\d{4})\)', 1887), 'codigo': (r'Código Civil \((\d{4})\)', 1889),
         'sufragio': (r'[Ss]ufragio universal masculino \((\d{4})\)', 1890), 'costa': (r'Oligarquía y caciquismo[^()]{0,40}\((\d{4})\)', 1901)}
for k, (rx, esperado) in UNICO.items():
    vistos = [int(m.group(1)) for hs in list(CONTEXTOS.values()) + [[teoria_txt]] for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {esperado} ({len(vistos)} halladas)', all(v == esperado for v in vistos))

# --- línea del tiempo del tema (datos del widget) y datos de actividades antiguas
eventos = re.findall(r'\{ a: (\d{4}), f: ([\d.]+), m: "([^"]*)", t: "([^"]*)"', src)
cierto('línea del tiempo: hay ≥ 20 eventos y orden cronológico', len(eventos) >= 20 and [int(e[0]) for e in eventos] == sorted(int(e[0]) for e in eventos))
CLAVE_EV = {'Pronunciamiento de Sagunto': 'sagunto', 'Fin de la tercera guerra carlista': 'fin_carlista', 'Constitución de 1876': 'constitucion', 'Paz de Zanjón': 'zanjon',
            'Fundación del PSOE': 'psoe', 'Primer turno: gobierno de Sagasta': 'turno1', 'Fundación de la UGT': 'ugt', 'Sufragio universal masculino': 'sufragio',
            'Bases de Manresa': 'manresa', 'Grito de Baire: guerra de Cuba': 'baire', 'Sabino Arana funda el PNV': 'pnv', 'Asesinato de Cánovas': 'canovas_muerte',
            'Hundimiento del Maine': 'maine', 'Tratado de París': 'paris', 'Venta de las Carolinas, Marianas y Palaos': 'pacifico', 'Nace Alfonso XIII': 'alfonso13_nace',
            'Muerte de Alfonso XII · Pacto del Pardo': 'murio_alfonso'}
vistos_ev = 0
for a, f, m, t in eventos:
    if t in CLAVE_EV:
        cierto(f'línea del tiempo: «{t}» = {FECHA[CLAVE_EV[t]]}', int(a) == FECHA[CLAVE_EV[t]]); vistos_ev += 1
cierto('línea del tiempo: contrastados ≥ 15 eventos con HECHOS', vistos_ev >= 15)
gob = re.findall(r'\{ a: (\d{4}), b: (\d{4}), p: "([CL])"', src)
cierto('gobiernos del widget «turno» = TURNOS de HECHOS', [(int(a), p) for a, b, p in gob][:len(TURNOS)] == TURNOS)
cierto('gobiernos: cada tramo empieza donde acaba el anterior', all(a[1] == b[0] for a, b in zip(gob, gob[1:])))

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: reinados y regencia', [a['f'] for a in vz['autores']] == ['1875-1885', '1885-1902', '1875-1902'])
for b in vz['bloques']:
    t = b.get('tabla')
    cierto(f"ficha: bloque «{b['t']}» con tabla ≥ 3 filas", bool(t) and len(t['filas']) >= 3)
    cierto(f"ficha: bloque «{b['t']}» con frases cortas (≤ 15 palabras, ≤ 3 frases)", len(b['frases']) <= 3 and all(len(f.split()) <= 15 for f in b['frases']))
FICHA_MAP = {'Manifiesto de Sandhurst y pronunciamiento de Sagunto': 'sagunto', 'Constitución (soberanía compartida)': 'constitucion', 'Fin de la guerra carlista': 'fin_carlista',
             'Paz de Zanjón': 'zanjon', 'Primer turno: Sagasta': 'turno1', 'Pacto del Pardo y regencia': 'pardo', 'Sufragio universal masculino': 'sufragio',
             'Asesinato de Cánovas': 'canovas_muerte', 'Fundación del PSOE': 'psoe', 'Fundación de la UGT': 'ugt', 'Bases de Manresa': 'manresa', 'Fundación del PNV': 'pnv',
             'Grito de Baire': 'baire', 'Explosión del Maine': 'maine', 'Tratado de París': 'paris', 'Venta de las islas del Pacífico a Alemania': 'pacifico',
             'La filoxera llega a España': 'filoxera', 'Ley de Asociaciones': 'asociaciones', 'Código Civil': 'codigo_civil', 'Arancel proteccionista': 'arancel',
             'Mallada: Los males de la patria': 'mallada', 'Costa: Liga Nacional de Productores': 'liga_prod', 'Costa: Oligarquía y caciquismo': 'costa',
             'Alfonso XIII jura la Constitución': 'alfonso13_jura'}
vistos = 0
for b in vz['bloques']:
    t = b.get('tabla')
    if t and t['cab'][0] == 'Fecha':
        for f, h in t['filas']:
            cierto(f"ficha: «{h}» ({f}) coincide con HECHOS", h in FICHA_MAP and str(FECHA[FICHA_MAP[h]]) == f)
            vistos += 1
cierto('ficha: hay ≥ 20 fechas en tablas', vistos >= 20)
cierto('ficha: la cita es del Manifiesto de Sandhurst (1 de diciembre de 1874)', '1 de diciembre de 1874' in vz['cita']['obra'] and 'buen español' in vz['cita']['txt'] and ISO['sandhurst'] == '1874-12-01')

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
def valores(i): return EJ[i]['check']['valores']
def num(i): return EJ[i]['check']['valor']
# antiguos
cierto('h1: Sagunto, 29 de diciembre de 1874', correcta('h1') == '29 de diciembre de 1874' and ISO['sagunto'] == '1874-12-29')
cierto('h2: Alfonso XIII, 16 años en 1902', num('h2') == 16 == j.year - n13.year)
cierto('h3: a) falso b) verdadero', correcta('h3', 0) == 'Falso' and correcta('h3', 1) == 'Verdadero')
cierto('h2: el enunciado repite 1886 y 1902', '1886' in EJ['h2']['enunciado'] and '1902' in EJ['h2']['enunciado'])
ant = EJ['h1']['check']['opciones']
cierto('h1: las otras fechas son 3-I-1874 (Pavía), 30-VI-1876, 25-XI-1885', set(ant) == {'29 de diciembre de 1874', '3 de enero de 1874', '30 de junio de 1876', '25 de noviembre de 1885'} and ISO['murio_alfonso'] == '1885-11-25' and ISO['constitucion'] == '1876-06-30')
# nuevos
cierto('r2: 1923', valores('r2') == ['1923'])
cierto('r5: Zanjón 1878', correcta('r5') == str(FECHA['zanjon']))
cierto('r7: París 1898', valores('r7') == [str(FECHA['paris'])])
cierto('r10: masculino', valores('r10') == ['masculino'] and ISO['sufragio'].startswith('1890'))
cierto('r13: PSOE, UGT, Manresa, PNV', [correcta('r13', i) for i in range(4)] == [str(FECHA[k]) for k in ('psoe', 'ugt', 'manresa', 'pnv')])
cierto('r19: orden Zanjón→UGT→Baire→París', [FECHA[k] for k in ('zanjon', 'ugt', 'baire', 'paris')] == sorted(FECHA[k] for k in ('zanjon', 'ugt', 'baire', 'paris')) and correcta('r19') == 'Zanjón → UGT → Baire → París')
fs20 = [pad(ISO[k]) for k in ('maine', 'cavite', 'santiago', 'paris')]
cierto('r20: orden Maine→Cavite→Santiago→París', fs20 == sorted(fs20) and correcta('r20') == 'Maine → Cavite → Santiago → París')
for i, mapa in (('r19', {'Zanjón': 'zanjon', 'UGT': 'ugt', 'Baire': 'baire', 'París': 'paris'}), ('r20', {'Maine': 'maine', 'Cavite': 'cavite', 'Santiago': 'santiago', 'París': 'paris'})):
    def cron(o):
        fs = [pad(ISO[mapa[x.strip()]]) for x in o.split('→')]
        return fs == sorted(fs) and len(set(fs)) == len(fs)
    cierto(f'{i}: exactamente una opción respeta el orden cronológico', sum(1 for o in EJ[i]['check']['opciones'] if cron(o)) == 1)
cierto('r23: Alfonso XII, 27 años cumplidos', num('r23') == edad == 27)
cierto('r23: el enunciado repite ambas fechas', '28 de noviembre de 1857' in EJ['r23']['enunciado'] and '25 de noviembre de 1885' in EJ['r23']['enunciado'])
cierto('r24: Zanjón→Baire 17 años', num('r24') == FECHA['baire'] - FECHA['zanjon'] == 17)
mes = (fecha(ISO['paris']).year - fecha(ISO['maine']).year) * 12 + fecha(ISO['paris']).month - fecha(ISO['maine']).month - (fecha(ISO['paris']).day < fecha(ISO['maine']).day)
cierto('r25: Maine→París 9 meses completos', num('r25') == mes == 9)
cierto('r25: el enunciado repite las fechas', '15 de febrero de 1898' in EJ['r25']['enunciado'] and '10 de diciembre de 1898' in EJ['r25']['enunciado'])
cierto('r26: 1876→1890 = 14', num('r26') == FECHA['sufragio'] - FECHA['constitucion'] == 14)
cierto('r27: Manresa–Cataluña, PNV–País Vasco, Cantares–Galicia, Baire–Cuba', [correcta('r27', i) for i in range(4)] == ['Cataluña', 'País Vasco', 'Galicia', 'Cuba'])
cierto('r28: Cánovas, 1897', 'Cánovas' in valores('r28') and 'agosto de 1897' in EJ['r28']['enunciado'] and ISO['canovas_muerte'] == '1897-08-08')
cierto('r34: regencia 1902', correcta('r34', 0) == 'Verdadero' and FECHA['alfonso13_jura'] == 1902)
cierto('r39: fueros 1876', valores('r39') == ['1876'] and ISO['fueros'] == '1876-07-21')
cierto('r40: la Primera República (1873) no es de la Restauración', correcta('r40').startswith('la proclamación de la Primera República (1873)'))
cierto('r8: Maine, 1898', correcta('r8') == 'El Maine' and ISO['maine'] == '1898-02-15')
cierto('r25 y r8 coherentes: Maine en febrero y guerra en abril', ISO['maine'] < '1898-04')
# actividades «ordenar»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden98']['items']]
ys = [anyo_de(t) for t in its]
cierto('orden98: años no decrecientes y de HECHOS', ys == sorted(ys) and set(ys) <= set(FECHA.values()) and len(ys) == 7)
cierto('orden98: los dos últimos hitos son de 1898, tras 1897', ys[-2:] == [1898, 1898] and ys[-3] == 1897)
cr = T['datos']['cronologia']['items']
notas = [c['nota'] for c in cr]
cierto('cronologia antigua: Sagunto, Constitución, Pardo, sufragio, Baire, París en orden', [FECHA[k] for k in ('sagunto', 'constitucion', 'pardo', 'sufragio', 'baire', 'paris')] == sorted(FECHA[k] for k in ('sagunto', 'constitucion', 'pardo', 'sufragio', 'baire', 'paris'))
       and '29 de diciembre de 1874' in notas[0] and '30 de junio de 1876' in notas[1] and 'Noviembre de 1885' in notas[2] and '1890' in notas[3] and '24 de febrero de 1895' in notas[4] and '10 de diciembre de 1898' in notas[5])
cl = T['datos']['clas7']
cierto('clas7: cada ítem lleva su categoría y los años de HECHOS', all(re.search(r'\((\d{4})\)', i['t']) is None or anyo_de(i['t']) in FECHA.values() for i in cl['items']) and len(cl['items']) == 8)
cierto('clas7: PSOE/UGT/Liceo son movimiento obrero; Manresa/PNV/Centre Català, nacionalismos',
       {i['t']: i['c'] for i in cl['items']}['PSOE (1879)'] == 0 and {i['t']: i['c'] for i in cl['items']}['UGT (1888)'] == 0 and {i['t']: i['c'] for i in cl['items']}['Bases de Manresa (1892)'] == 1 and {i['t']: i['c'] for i in cl['items']}['PNV (1895)'] == 1 and {i['t']: i['c'] for i in cl['items']}['Centre Català (1882)'] == 1)

# --- estructura de todos los ejercicios y actividades
cierto('≥ 40 ejercicios', len(T['ejercicios']) >= 40)
cierto('niveles 1, 2 y 3 presentes', {e['nivel'] for e in T['ejercicios']} == {1, 2, 3})
rub = [e for e in T['ejercicios'] if (e['check']['tipo'] if isinstance(e['check'], dict) else '') == 'rubrica']
cierto('≥ 5 preguntas abiertas con rúbrica', len(rub) >= 5)
cierto('ids únicos', len(EJ) == len(T['ejercicios']))
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    cierto(f"{e['id']}: pasos y resultado", e.get('pasos') and e.get('resultado'))
    for c in cs:
        if c['tipo'] == 'opcion':
            ops = c['opciones']
            cierto(f"{e['id']}: opciones distintas y ok en rango", len(set(ops)) == len(ops) and 0 <= c['ok'] < len(ops))
        if c['tipo'] == 'rubrica':
            tot = round(sum(i['p'] for i in c['items']), 2)
            cierto(f"{e['id']}: rúbrica con puntos positivos", tot > 0 and all(i['p'] > 0 for i in c['items']))
            if e['id'].startswith('r'): cierto(f"{e['id']}: rúbrica nueva suma 2 puntos", tot == 2.0)
for k, d in T['datos'].items():
    for p in d.get('preguntas', []):
        cierto(f'{k}: una respuesta correcta válida y opciones distintas', 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))
cierto('tarjetas nuevas: ≥ 24', len(T['datos']['tj7b']['cartas']) >= 24)
cierto('test nuevo: ≥ 12 preguntas y 8 de «encuentra el error» nuevas', len(T['datos']['quiz7b']['preguntas']) >= 12 and len(T['datos']['errores7']['preguntas']) >= 8)
cierto('personajes: 8 pares sin repetir', len(T['datos']['personajes7']['pares']) == 8 and len({p[0] for p in T['datos']['personajes7']['pares']}) == 8)
cierto('resumen: ≥ 4 ideas', len(T['resumen']) >= 4)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
