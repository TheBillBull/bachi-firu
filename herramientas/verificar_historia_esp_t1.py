#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 1 (hasta 711).
Las fechas de referencia están en la tabla HECHOS (no se comparte código con la web).
Comprueba: cronología coherente, fechas de teoría/ficha/ejercicios/tarjetas/quiz sin contradicciones,
orden de los ejercicios «ordenar», reinados encajados, y una única respuesta correcta por ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t1.py /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t1.py --hechos      (imprime HECHOS en JSON)

Plantilla para otros temas de la asignatura: cambiar ASIG/TEMA, HECHOS (con kw = patrón de búsqueda del hecho en los textos)
y los bloques de «ejercicios con respuesta de hecho».
"""
import json, re, sys

ASIG, TEMA = 'historia_esp', 't1'

# (clave, año o fecha ISO (a. C. = negativo), hecho, nota de fuente, patrón del hecho en los textos)
HECHOS = [
    ('neolitico',      -6000, 'Inicio del Neolítico peninsular (aprox.)',          'Manuales PAU (varía 5500–6000)',       r'Neolítico|revolución neolítica'),
    ('gadir',          -1100, 'Fundación tradicional de Gadir por fenicios',        'Tradición clásica; arqueología s. VIII', r'Gadir'),
    ('emporion',        -575, 'Foceos fundan Emporion',                             'Manuales',                             r'Emporion'),
    ('amilcar',         -237, 'Amílcar Barca desembarca en Hispania',               'Polibio',                              r'Amílcar'),
    ('qart',            -227, 'Asdrúbal funda Qart Hadasht',                        'Polibio',                              r'Qart Hadasht'),
    ('tratado_ebro',    -226, 'Tratado del Ebro',                                   'Polibio',                              r'Tratado del Ebro'),
    ('sagunto',         -219, 'Aníbal toma Sagunto',                                'Livio',                                r'toma Sagunto|toma <b>Sagunto'),
    ('desembarco',      -218, 'Escipión desembarca en Emporion; empieza la conquista', 'Livio',                             r'desembarc(ó|a) en Emporion|Escipión desembarca'),
    ('ilipa',           -206, 'Batalla de Ilipa; fundación de Itálica',             'Livio',                                r'Ilipa'),
    ('provincias',      -197, 'Citerior y Ulterior',                                'Livio',                                r'Citerior'),
    ('viriato',         -139, 'Muerte de Viriato',                                  'Apiano',                               r'Viriato'),
    ('numancia',        -133, 'Caída de Numancia',                                  'Apiano',                               r'(cae|caída de|cayó en el|resistió.*hasta el|caída de) <?b?>?Numancia|Numancia (cayó|resistió|\(|cae)'),
    ('sertorio',         -72, 'Muerte de Sertorio',                                 'Plutarco',                             r'Sertorio'),
    ('munda',            -45, 'Batalla de Munda',                                   'César',                                r'Munda'),
    ('cantabras_ini',    -29, 'Inicio de las Guerras Cántabras',                    'Manuales',                             r'29–19'),
    ('cantabras_fin',    -19, 'Fin de las Guerras Cántabras',                       'Manuales',                             r'19 a\. C\.'),
    ('provincias_aug',   -27, 'Augusto organiza Tarraconense, Bética y Lusitania',  'Manuales',                             r'27 a\. C\.'),
    ('emerita',          -25, 'Fundación de Emerita Augusta',                       'Manuales',                             r'25 a\. C\.'),
    ('vespasiano',        74, 'Derecho latino de Vespasiano',                       'Plinio / manuales',                    r'Vespasiano'),
    ('caracalla',        212, 'Ciudadanía de Caracalla',                            'Constitutio Antoniniana',              r'Caracalla'),
    ('crisis',           235, 'Comienzo de la crisis del siglo III',                'Manuales',                             r'235'),
    ('francos',          260, 'Incursión de francos y alamanes (aprox.)',           'Manuales',                             r'260'),
    ('diocleciano',      284, 'Diocleciano',                                        'Manuales',                             r'284'),
    ('milan',            313, 'Edicto de Milán',                                    'Manuales',                             r'Edicto de Milán'),
    ('tesalonica',       380, 'Edicto de Tesalónica',                               'Manuales',                             r'380'),
    ('invasion',         409, 'Suevos, vándalos y alanos',                          'Hidacio',                              r'409'),
    ('foedus',           418, 'Foedus de Roma con los visigodos',                   'Hidacio',                              r'418'),
    ('imperio_occ',      476, 'Fin del Imperio romano de Occidente',                'Manuales',                             r'476'),
    ('vouille',          507, 'Batalla de Vouillé',                                 'Gregorio de Tours',                    r'Vouillé'),
    ('leovigildo',       568, 'Inicio del reinado de Leovigildo',                   'Manuales',                             r'568'),
    ('suevos',           585, 'Leovigildo vence a los suevos; muere Hermenegildo',  'Manuales',                             r'585'),
    ('recaredo',         587, 'Conversión de Recaredo',                             'Juan de Biclaro',                      r'587'),
    ('concilio3',        589, 'III Concilio de Toledo',                             'Actas conciliares',                    r'589'),
    ('suintila',         625, 'Expulsión de los bizantinos por Suintila (aprox.)',  'Manuales',                             r'625'),
    ('concilio4',        633, 'IV Concilio de Toledo',                              'Actas conciliares',                    r'633'),
    ('liber',            654, 'Liber Iudiciorum de Recesvinto',                     'Manuales',                             r'654'),
    ('guadalete',        711, 'Guadalete; fin del reino visigodo',                  'Crónicas',                             r'711'),
]
# reinados: (rey, inicio, fin)
REINADOS = [('Leovigildo', 568, 586), ('Recaredo', 586, 601), ('Chindasvinto', 642, 653), ('Recesvinto', 653, 672),
            ('Wamba', 672, 680), ('Witiza', 702, 710), ('Rodrigo', 710, 711), ('Suintila', 621, 631), ('Sisebuto', 612, 621)]
PERSONAJES = {'Isidoro': (560, 636)}

if '--hechos' in sys.argv:
    print(json.dumps([{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS], ensure_ascii=False, indent=1))
    sys.exit(0)

ok, fallos = 0, []


def cierto(nombre, cond):
    global ok
    if cond:
        ok += 1
    else:
        fallos.append(nombre)


FECHA = {h[0]: h[1] for h in HECHOS}


def txt(x):
    return re.sub(r'<[^>]+>', '', x if isinstance(x, str) else json.dumps(x, ensure_ascii=False))


def forma(a):
    """Cómo aparece un año en el texto: «218 a. C.» o «711»."""
    return f'{-a} a. C.' if a < 0 else str(a)


datos = json.load(open(sys.argv[1]))
T = datos['ampl'][ASIG][TEMA]
EJ = {e['id']: e for e in T['ejercicios']}
teoria = ' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas'])
vz = T['vistazo']
vz_txt = txt(vz)
todo_ej = txt(T['ejercicios'])
todo_dat = txt(T['datos'])
lam = txt(T.get('lamina', ''))

# --- cronología interna de los hechos
orden_esperado = ['gadir', 'emporion', 'amilcar', 'qart', 'tratado_ebro', 'sagunto', 'desembarco', 'ilipa', 'provincias', 'viriato',
                  'numancia', 'sertorio', 'munda', 'provincias_aug', 'emerita', 'cantabras_fin', 'vespasiano', 'caracalla', 'crisis',
                  'francos', 'diocleciano', 'milan', 'tesalonica', 'invasion', 'foedus', 'imperio_occ', 'vouille', 'leovigildo',
                  'suevos', 'recaredo', 'concilio3', 'suintila', 'concilio4', 'liber', 'guadalete']
fechas = [FECHA[k] for k in orden_esperado]
cierto('HECHOS: orden cronológico interno estricto o igual', all(a <= b for a, b in zip(fechas, fechas[1:])))
cierto('HECHOS: claves únicas', len({h[0] for h in HECHOS}) == len(HECHOS))
cierto('Guerras Cántabras: 29 a. C. empieza antes de 19 a. C.', FECHA['cantabras_ini'] < FECHA['cantabras_fin'])
cierto('Duración de la conquista = 199 años (sin año 0)', -FECHA['desembarco'] - (-FECHA['cantabras_fin']) == 199)
cierto('Recaredo se convierte antes del III Concilio', FECHA['recaredo'] < FECHA['concilio3'])
cierto('Isidoro (560–636) vive en el reinado de Recaredo y en el IV Concilio (633)', PERSONAJES['Isidoro'][0] < 586 and PERSONAJES['Isidoro'][1] > 633)
cierto('Edicto de Milán (313) anterior a Tesalónica (380)', FECHA['milan'] < FECHA['tesalonica'])

# --- reinados: no se solapan más que en el empalme y encajan con los hechos
rs = sorted(REINADOS, key=lambda r: r[1])
for (n1, a1, b1), (n2, a2, b2) in zip(rs, rs[1:]):
    cierto(f'reinados: {n1} termina antes o cuando empieza {n2}', b1 <= a2 or n1 in ('Recaredo',))
cierto('Leovigildo reina en 585 (vence a los suevos) y empieza en 568', 568 <= FECHA['suevos'] <= 586)
cierto('Recaredo reina en 587 y 589', 586 <= FECHA['recaredo'] <= FECHA['concilio3'] <= 601)
cierto('Recesvinto reina en 654', 653 <= FECHA['liber'] <= 672)
cierto('Rodrigo reina en 711', 710 <= FECHA['guadalete'] <= 711)
cierto('Suintila reina en 625', 621 <= FECHA['suintila'] <= 631)

# --- cada hecho aparece en la teoría con su fecha
for k, a, hecho, _, pat in HECHOS:
    f = forma(a)
    # ventana de 160 caracteres alrededor de cada aparición del patrón
    hallazgos = [teoria[max(0, m.start() - 160): m.end() + 160] for m in re.finditer(pat, teoria)]
    usable = [v for v in hallazgos if re.search(r'(?<![\d])' + re.escape(f).replace(r'\ ', ' ') + r'(?!\d)', v) or re.search(re.escape(str(abs(a))) + r'(?!\d)', v)]
    # los hechos aproximados (neolítico, Gadir, Emporion, francos, Suintila) basta con que aparezcan con su cifra
    cierto(f'teoría: «{hecho}» con la fecha {f}', bool(hallazgos) and bool(usable))

# --- ninguna fecha de los textos (ejercicios, tarjetas, ficha, lámina) contradice a HECHOS:
#     en cada frase que contiene el patrón, si hay un año de 3–4 cifras junto al patrón, debe ser el de HECHOS
def hojas(x):
    """Todas las cadenas (enunciados, opciones, pasos, tarjetas…) de una estructura, una a una."""
    if isinstance(x, str):
        yield re.sub(r'<[^>]+>', '', x)
    elif isinstance(x, dict):
        for v in x.values():
            yield from hojas(v)
    elif isinstance(x, (list, tuple)):
        for v in x:
            yield from hojas(v)

CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)), 'lámina': list(hojas(T.get('lamina', [])))}
PRECISOS = {'desembarco', 'numancia', 'cantabras_fin', 'recaredo', 'concilio3', 'liber', 'guadalete', 'vouille', 'milan', 'invasion', 'foedus', 'viriato', 'ilipa', 'provincias'}
CONOCIDOS = set(FECHA.values()) | {601, 586, 568, 653, 672, 680, 702, 710, 631, 621, 636, 560, 552}
for k, a, hecho, _, pat in HECHOS:
    if k not in PRECISOS:
        continue
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not re.search(r'\d\s*[−-]\s*\d+\s*=', fr):   # se saltan las cuentas (218 − 19 = 199)
                anyos_ac = {-int(x) for x in re.findall(r'(\d{1,3}) a\. C\.', fr)}
                anyos = {int(x) for x in re.findall(r'(?<![\d–-])(\d{3,4})(?!\d| a\. C\.| años)', fr)}
                ajenos = {x for x in anyos | anyos_ac if x not in CONOCIDOS}
                if ajenos:
                    mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin fechas ajenas junto a «{hecho}»', not mal)
    if mal:
        fallos.append('   detalle: ' + str(mal[:2]))

# --- la ficha: coherente con la teoría y con HECHOS
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6–10 palabras clave con definición', 6 <= len(vz['claves']) <= 10 and all(len(c) == 2 and c[1].strip() for c in vz['claves']))
for k in ('desembarco', 'numancia', 'cantabras_fin', 'vouille', 'recaredo', 'concilio3', 'liber', 'guadalete'):
    cierto(f'ficha: aparece la fecha de {k} ({forma(FECHA[k])})', forma(FECHA[k]) in vz_txt)
filas_cron = [f for b in vz['bloques'] if b.get('tabla') and b['tabla'].get('cab') and b['tabla']['cab'][0] == 'Fecha' for f in b['tabla']['filas']]
cierto('ficha: cronología con ≥ 6 fechas', len(filas_cron) + len(re.findall(r'\b\d{3,4}\b', txt(vz['bloques'][0]['frases']))) >= 6)
cierto('ficha: cronología en orden', [f[0] for f in filas_cron if re.match(r'\d+ a\. C\.', f[0])] == sorted([f[0] for f in filas_cron if re.match(r'\d+ a\. C\.', f[0])], key=lambda x: -int(x.split()[0])))
cierto('ficha: cita de Isidoro de Sevilla', vz['cita']['autor'] == 'Isidoro de Sevilla')
cierto('ficha y teoría usan los mismos términos clave', all(t.lower() in teoria.lower() for t in ['romanización', 'foedus', 'arrianismo', 'monarquía electiva', 'Concilio de Toledo', 'Liber Iudiciorum', 'Guadalete']))
cierto('ficha: Leovigildo 568–586, Recaredo 586–601, Rodrigo 710–711',
       all(x in txt(vz['autores']) for x in ['568–586', '586–601', '710–711']))

# --- ejercicios con respuesta de hecho
def correcta(id_, campo=0):
    c = EJ[id_]['check']
    c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]

cierto('he6: 218 a. C.', correcta('he6') == forma(FECHA['desembarco']))
cierto('he12: 589', correcta('he12') == str(FECHA['concilio3']))
cierto('he13: 654', correcta('he13') == str(FECHA['liber']))
cierto('he10: Milán = tolerancia', 'Tolerancia' in correcta('he10'))
def orden_de(claves):
    return ' → '.join(sorted(claves, key=lambda c: FECHA[c]))
cierto('he21: orden de hitos', correcta('he21') == 'Emporion → Numancia → Cántabras → Guadalete')
cierto('he22: orden de hitos', correcta('he22') == 'Vouillé → III Concilio → Liber Iudiciorum → Guadalete')
cierto('he23: orden de hitos', correcta('he23') == 'Milán → invasión → foedus → caída')
mapa21 = {'Emporion': 'desembarco', 'Numancia': 'numancia', 'Cántabras': 'cantabras_fin', 'Guadalete': 'guadalete'}
cierto('he21 verificado con HECHOS', [mapa21[x] for x in correcta('he21').split(' → ')] == sorted(mapa21.values(), key=lambda c: FECHA[c]))
mapa22 = {'Vouillé': 'vouille', 'III Concilio': 'concilio3', 'Liber Iudiciorum': 'liber', 'Guadalete': 'guadalete'}
cierto('he22 verificado con HECHOS', [mapa22[x] for x in correcta('he22').split(' → ')] == sorted(mapa22.values(), key=lambda c: FECHA[c]))
mapa23 = {'Milán': 'milan', 'invasión': 'invasion', 'foedus': 'foedus', 'caída': 'imperio_occ'}
cierto('he23 verificado con HECHOS', [mapa23[x] for x in correcta('he23').split(' → ')] == sorted(mapa23.values(), key=lambda c: FECHA[c]))
cierto('he30: 199 años', EJ['he30']['check']['valor'] == 199 == -FECHA['desembarco'] + FECHA['cantabras_fin'])
cierto('he31: 57', EJ['he31']['check']['valor'] == FECHA['guadalete'] - FECHA['liber'])
cierto('he32: 122', EJ['he32']['check']['valor'] == FECHA['guadalete'] - FECHA['concilio3'])
cierto('he33: 10', EJ['he33']['check']['valor'] == -FECHA['cantabras_ini'] - (-FECHA['cantabras_fin']))
cierto('he5: Ulterior', EJ['he5']['check']['valores'] == ['Ulterior'])
cierto('he8: Numancia', EJ['he8']['check']['valores'] == ['Numancia'])
cierto('he9: Vía de la Plata', correcta('he9') == 'La Vía de la Plata')
cierto('he11: Toledo', correcta('he11') == 'Toledo')
cierto('he14: Guadalete', correcta('he14') == 'Guadalete')
cierto('he24: reyes y hechos', [correcta('he24', i) for i in range(4)] == ['Unifica el reino y vence a los suevos', 'Se convierte al catolicismo', 'Promulga el Liber Iudiciorum', 'Es derrotado en Guadalete'])
cierto('he4: colonizadores', [correcta('he4', i) for i in range(3)] == ['Gadir', 'Emporion', 'Qart Hadasht'])
# quiz «errores»: pregunta 3 (Numancia 133 / conquista 19) y 4 (589 / 654)
q = T['datos']['errores']['preguntas']
cierto('errores 3: «terminó en 133» es falsa (la conquista terminó en 19)', '133 a. C. con la caída' in q[2]['op'][q[2]['ok']] and FECHA['numancia'] != FECHA['cantabras_fin'])
cierto('errores 4: «concilio en 654» es falsa', '654' in q[3]['op'][q[3]['ok']] and 'Concilio' in q[3]['op'][q[3]['ok']] and FECHA['concilio3'] != FECHA['liber'])
cierto('errores 4: las otras tres son verdaderas', q[3]['op'][1].endswith('587') or '587' in q[3]['op'][1] and '589' in q[3]['op'][2] and '654' in q[3]['op'][3])
# ordenar «orden1»
O1 = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden1']['items']]
def anyo_de(t):
    m = re.search(r'\((\d+)( a\. C\.)?\)', t)
    return -int(m.group(1)) if m.group(2) else int(m.group(1))
cierto('orden1: items en orden cronológico y con fechas de HECHOS', [anyo_de(t) for t in O1] == sorted(anyo_de(t) for t in O1) and set(anyo_de(t) for t in O1) <= set(FECHA.values()))
# emparejar «colonizadores»
par = dict(T['datos']['colonizadores']['pares'])
cierto('colonizadores: fechas coinciden con HECHOS', '1100 a. C.' in par['Fenicios'] and '575 a. C.' in par['Griegos'] and '227 a. C.' in par['Cartagineses'] and '237 a. C.' in par['Amílcar Barca'])

# --- estructura de todos los ejercicios y actividades
niveles = [e['nivel'] for e in T['ejercicios']]
cierto('≥ 40 ejercicios', len(EJ) >= 40 and len(EJ) == len(T['ejercicios']))
cierto('hay ejercicios de los tres niveles', set(niveles) == {1, 2, 3})
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    cierto(f"{e['id']}: pasos y resultado", e.get('pasos') and e.get('resultado'))
    for c in cs:
        if c['tipo'] == 'opcion':
            ops = c['opciones']
            cierto(f"{e['id']}: opciones distintas y ok en rango", len(set(ops)) == len(ops) and 0 <= c['ok'] < len(ops))
        if c['tipo'] == 'rubrica':
            tot = round(sum(i['p'] for i in c['items']), 2)
            cierto(f"{e['id']}: rúbrica suma 2 puntos", tot == 2.0)
for k, d in T['datos'].items():
    for p in d.get('preguntas', []):
        cierto(f'{k}: una respuesta correcta válida y opciones distintas', 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))
    for it in d.get('items', []):
        if 'c' in it:
            cierto(f'{k}: categoría válida', 0 <= it['c'] < len(d['categorias']))

if fallos:
    print('FALLOS:')
    for f in fallos:
        print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
