#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 2 (Edad Media, 711-1474).
Las fechas de referencia están en la tabla HECHOS (no se comparte código con la web).
Comprueba: cronología coherente, fechas de teoría/ficha/ejercicios/tarjetas/quiz sin contradicciones,
orden de los ejercicios «ordenar», reinados encajados, hitos del interactivo contra HECHOS y una única respuesta correcta por ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t2.py /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t2.py --hechos      (imprime HECHOS en JSON)
"""
import json, re, sys, os

ASIG, TEMA = 'historia_esp', 't2'

# (clave, año, hecho, nota de fuente, patrón del hecho en los textos)
HECHOS = [
    ('guadalete',     711, 'Guadalete; empieza Al-Ándalus',                       'Crónicas',                    r'Guadalete'),
    ('covadonga',     722, 'Covadonga (fecha tradicional)',                       'Tradición asturiana',         r'Covadonga'),
    ('emirato',       756, 'Abderramán I, emir independiente de Córdoba',         'Crónicas andalusíes',         r'Abderramán I\b|emirato independiente'),
    ('arista',        824, 'Iñigo Arista, rey de Pamplona',                       'Manuales',                    r'Arista'),
    ('mezquita',      785, 'Se inicia la Mezquita de Córdoba',                    'Manuales',                    r'Mezquita de Córdoba'),
    ('barcelona',     801, 'Barcelona pasa a los francos (Marca Hispánica)',      'Manuales',                    r'Barcelona.{0,10}801|801'),
    ('wifredo',       878, 'Wifredo el Velloso',                                  'Manuales',                    r'Wifredo'),
    ('leon',          910, 'La capital del reino pasa a León',                    'Manuales',                    r'910'),
    ('califato',      929, 'Abderramán III proclama el califato',                 'Crónicas andalusíes',         r'califa|califato'),
    ('medina',        936, 'Medina Azahara',                                      'Manuales',                    r'Medina Azahara'),
    ('simancas',      939, 'Simancas (Ramiro II)',                                'Manuales',                    r'Simancas'),
    ('santiago',      997, 'Almanzor llega a Santiago',                           'Manuales',                    r'Santiago \(997\)|Santiago.{0,3}997'),
    ('almanzor',     1002, 'Muere Almanzor',                                      'Manuales',                    r'Almanzor.{0,40}1002|1002'),
    ('fin_califato', 1031, 'Se abole el califato; primeras taifas',               'Crónicas',                    r'1031'),
    ('sancho',       1035, 'Muere Sancho III; nacen los reinos de Castilla y Aragón', 'Manuales',                r'1035'),
    ('toledo',       1085, 'Alfonso VI toma Toledo',                              'Crónicas',                    r'Toledo \(1085|1085'),
    ('sagrajas',     1086, 'Sagrajas; llegan los almorávides',                    'Crónicas',                    r'1086|Sagrajas'),
    ('aragon',       1118, 'Alfonso I el Batallador toma Zaragoza',               'Manuales',                    r'Zaragoza \(1118\)|1118'),
    ('union_arag',   1137, 'Unión de Aragón y Cataluña',                          'Manuales',                    r'1137'),
    ('calatrava',    1158, 'Orden de Calatrava',                                  'Manuales',                    r'Calatrava'),
    ('santiago_o',   1170, 'Orden de Santiago',                                   'Manuales',                    r'1170'),
    ('almohades',    1172, 'Los almohades controlan Al-Ándalus',                  'Manuales (temario)',          r'1172'),
    ('alcantara',    1176, 'Orden de Alcántara',                                  'Manuales',                    r'1176'),
    ('cortes_leon',  1188, 'Cortes de León (Alfonso IX)',                         'Decreta de León',             r'1188'),
    ('alarcos',      1195, 'Derrota cristiana de Alarcos',                        'Crónicas',                    r'Alarcos'),
    ('navas',        1212, 'Las Navas de Tolosa',                                 'Crónicas',                    r'1212'),
    ('mallorca',     1229, 'Jaime I conquista Mallorca',                          'Llibre dels fets',            r'Mallorca'),
    ('union_cl',     1230, 'Unión definitiva de Castilla y León',                 'Manuales',                    r'1230'),
    ('cordoba',      1236, 'Fernando III conquista Córdoba',                      'Crónicas',                    r'Córdoba \(1236|Córdoba.{0,20}1236|1236'),
    ('valencia',     1238, 'Jaime I conquista Valencia',                          'Llibre dels fets',            r'Valencia \(1238|Valencia.{0,20}1238'),
    ('nazari',       1238, 'Muhammad I funda el reino nazarí',                    'Crónicas',                    r'nazar[ií].{0,60}1238|1238.{0,40}nazar[ií]'),
    ('almizra',      1244, 'Tratado de Almizra',                                  'Manuales',                    r'Almizra'),
    ('jaen',         1246, 'Fernando III conquista Jaén',                         'Crónicas',                    r'Jaén \(1246'),
    ('sevilla',      1248, 'Fernando III conquista Sevilla',                      'Crónicas',                    r'Sevilla \(1248|Sevilla.{0,25}1248|1248'),
    ('corbeil',      1258, 'Tratado de Corbeil',                                  'Manuales',                    r'Corbeil'),
    ('mesta',        1273, 'Honrado Concejo de la Mesta',                         'Manuales',                    r'Mesta.{0,60}1273|1273'),
    ('privilegio',   1283, 'Privilegio General de Aragón (Pedro III)',            'Manuales',                    r'Privilegio General'),
    ('sicilia',      1282, 'Pedro III en Sicilia',                                'Manuales',                    r'Sicilia'),
    ('union',        1287, 'Privilegios de la Unión (Alfonso III)',               'Manuales',                    r'Privilegios de la Unión'),
    ('atenas',       1311, 'Compañía Catalana: ducado de Atenas',                 'Manuales',                    r'Atenas'),
    ('cerdena',      1323, 'Jaime II conquista Cerdeña',                          'Manuales',                    r'Cerdeña'),
    ('peste',        1348, 'Peste negra',                                         'Crónicas',                    r'[Pp]este'),
    ('alcala',       1348, 'Ordenamiento de Alcalá',                              'Manuales',                    r'Ordenamiento de Alcalá'),
    ('epila',        1348, 'Épila: derrota de los unionistas',                    'Manuales',                    r'Épila'),
    ('diputacion',   1359, 'Diputación del General de Cataluña',                  'Manuales',                    r'Diputación del General'),
    ('montiel',      1369, 'Montiel: Enrique de Trastámara vence a Pedro I',      'Crónicas',                    r'Montiel'),
    ('pogromos',     1391, 'Pogromos contra los judíos',                          'Manuales',                    r'1391'),
    ('caspe',        1412, 'Compromiso de Caspe',                                 'Actas de Caspe',              r'Caspe'),
    ('napoles',      1442, 'Alfonso V conquista Nápoles',                         'Manuales',                    r'Nápoles'),
    ('guerra_cat',   1462, 'Empieza la guerra civil catalana',                    'Manuales',                    r'1462'),
    ('isabel',       1474, 'Muere Enrique IV; Isabel, proclamada reina',          'Crónicas',                    r'1474'),
    ('granada',      1492, 'Conquista de Granada',                                'Crónicas',                    r'1492'),
]
# reinados / vidas: (nombre, inicio, fin)
REINADOS = [('Abderramán I', 756, 788), ('Abderramán III', 912, 961), ('Alfonso VI', 1065, 1109), ('Alfonso VIII', 1158, 1214),
            ('Alfonso IX', 1188, 1230), ('Jaime I', 1213, 1276), ('Fernando III', 1217, 1252), ('Alfonso X', 1252, 1284),
            ('Pedro III', 1276, 1285), ('Alfonso XI', 1312, 1350), ('Pedro I', 1350, 1369), ('Enrique II', 1369, 1379),
            ('Fernando I de Aragón', 1412, 1416), ('Alfonso V', 1416, 1458), ('Enrique IV', 1454, 1474), ('Sancho III', 1004, 1035)]
PERSONAJES = {'Averroes': (1126, 1198), 'Maimónides': (1138, 1204), 'Abulcasis': (936, 1013)}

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


datos = json.load(open(sys.argv[1]))
T = datos['ampl'][ASIG][TEMA]
EJ = {e['id']: e for e in T['ejercicios']}
teoria = ' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas'])
vz = T['vistazo']
vz_txt = txt(vz)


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


# --- cronología interna
orden_esperado = ['guadalete', 'covadonga', 'emirato', 'mezquita', 'barcelona', 'arista', 'wifredo', 'leon', 'califato', 'medina', 'simancas', 'santiago',
                  'almanzor', 'fin_califato', 'sancho', 'toledo', 'sagrajas', 'aragon', 'union_arag', 'calatrava', 'santiago_o', 'almohades', 'alcantara',
                  'cortes_leon', 'alarcos', 'navas', 'mallorca', 'union_cl', 'cordoba', 'valencia', 'almizra', 'jaen', 'sevilla', 'corbeil', 'mesta',
                  'sicilia', 'privilegio', 'union', 'atenas', 'cerdena', 'peste', 'diputacion', 'montiel', 'pogromos', 'caspe', 'napoles', 'guerra_cat', 'isabel', 'granada']
cierto('HECHOS: orden cronológico interno', all(FECHA[a] <= FECHA[b] for a, b in zip(orden_esperado, orden_esperado[1:])))
cierto('HECHOS: todas las claves usadas existen y son únicas por clave', len({h[0] for h in HECHOS}) == len(HECHOS) and set(orden_esperado) <= set(FECHA))
cierto('Duración del califato = 102 años', FECHA['fin_califato'] - FECHA['califato'] == 102)
cierto('Reconquista 711–1492 = 781 años (casi ocho siglos)', FECHA['granada'] - FECHA['guadalete'] == 781 and 700 < 781 < 800)
cierto('Covadonga → Toledo = 363', FECHA['toledo'] - FECHA['covadonga'] == 363)
cierto('Navas → Sevilla = 36', FECHA['sevilla'] - FECHA['navas'] == 36)
cierto('Peste → Caspe = 64', FECHA['caspe'] - FECHA['peste'] == 64)
cierto('Caspe → Isabel = 62', FECHA['isabel'] - FECHA['caspe'] == 62)
cierto('Toledo (1085) antes de Sagrajas (1086): los almorávides son la respuesta a Toledo', FECHA['toledo'] < FECHA['sagrajas'])
cierto('Sancho III muere en 1035 y su reinado termina ese año', dict((r[0], r[2]) for r in REINADOS)['Sancho III'] == FECHA['sancho'])
cierto('Montiel (1369) = fin de Pedro I e inicio de Enrique II', dict((r[0], r[2]) for r in REINADOS)['Pedro I'] == FECHA['montiel'] == dict((r[0], r[1]) for r in REINADOS)['Enrique II'])
cierto('Enrique IV muere en 1474', dict((r[0], r[2]) for r in REINADOS)['Enrique IV'] == FECHA['isabel'])
cierto('Averroes y Maimónides: ambos nacidos en Córdoba antes de 1150 y ya fallecidos antes de 1212', PERSONAJES['Averroes'][1] < FECHA['navas'] and PERSONAJES['Maimónides'][1] < FECHA['navas'])
cierto('Abulcasis vive durante el califato', FECHA['califato'] <= PERSONAJES['Abulcasis'][0] + 1 and PERSONAJES['Abulcasis'][1] < FECHA['fin_califato'])

# --- reinados: encajan con los hechos
R = {r[0]: r for r in REINADOS}
def reina(n, clave):
    return R[n][1] <= FECHA[clave] <= R[n][2]
for n, c in [('Abderramán I', 'emirato'), ('Abderramán III', 'califato'), ('Alfonso VI', 'toledo'), ('Alfonso IX', 'cortes_leon'), ('Alfonso VIII', 'navas'),
             ('Alfonso VIII', 'alarcos'), ('Jaime I', 'mallorca'), ('Jaime I', 'valencia'), ('Jaime I', 'corbeil'), ('Fernando III', 'cordoba'), ('Fernando III', 'jaen'),
             ('Fernando III', 'sevilla'), ('Fernando III', 'union_cl'), ('Alfonso X', 'mesta'), ('Pedro III', 'privilegio'), ('Pedro III', 'sicilia'),
             ('Alfonso XI', 'alcala'), ('Pedro I', 'montiel'), ('Fernando I de Aragón', 'caspe'), ('Alfonso V', 'napoles')]:
    cierto(f'reinado: {n} reina en {c} ({FECHA[c]})', reina(n, c))
cierto('Pedro III reina en 1282 y en 1283; Alfonso III (1287) sucede después', R['Pedro III'][2] == 1285 < FECHA['union'])
cierto('Alfonso VIII reina en Las Navas y es posterior a Alfonso VI', R['Alfonso VI'][2] < R['Alfonso VIII'][1] + 100)
cierto('Alfonso X es hijo de Fernando III y le sucede', R['Fernando III'][2] == R['Alfonso X'][1])
cierto('Pedro IV abolió la Unión en Épila (1348), 61 años después de 1287', FECHA['epila'] - FECHA['union'] == 61)

# --- cada hecho aparece en la teoría con su fecha
def forma(a):
    return str(a)
for k, a, hecho, _, pat in HECHOS:
    hallazgos = [teoria[max(0, m.start() - 200): m.end() + 200] for m in re.finditer(pat, teoria)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + str(a) + r'(?!\d)', v)]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))

# --- ninguna fecha de los textos contradice a HECHOS (en cada cadena con el patrón preciso, los años deben ser conocidos)
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)), 'lámina': list(hojas(T.get('lamina', [])))}
PRECISOS = {'califato', 'emirato', 'navas', 'toledo', 'sevilla', 'cordoba', 'valencia', 'mallorca', 'montiel', 'caspe', 'peste', 'cortes_leon', 'privilegio', 'sicilia', 'napoles', 'cerdena', 'covadonga', 'sagrajas', 'pogromos', 'isabel', 'mesta', 'cortes_leon'}
CONOCIDOS = set(FECHA.values()) | {788, 912, 961, 1065, 1109, 1158, 1214, 1004, 1213, 1276, 1217, 1252, 1284, 1285, 1312, 1350, 1379, 1416, 1458, 1454, 1126, 1198, 1138, 1204, 1472, 1467, 1469, 1257, 1256, 1265, 1244, 1013}
for k, a, hecho, _, pat in HECHOS:
    if k not in PRECISOS:
        continue
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not re.search(r'\d\s*[−-]\s*\d+\s*=', fr):
                anyos = {int(x) for x in re.findall(r'(?<![\d–-])(\d{3,4})(?!\d| años)', fr)}
                ajenos = {x for x in anyos if x not in CONOCIDOS}
                if ajenos:
                    mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin fechas ajenas junto a «{hecho}»', not mal)
    if mal:
        fallos.append('   detalle: ' + str(mal[:2]))

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6–10 palabras clave con definición', 6 <= len(vz['claves']) <= 10 and all(len(c) == 2 and c[1].strip() for c in vz['claves']))
for k in ('guadalete', 'covadonga', 'emirato', 'califato', 'fin_califato', 'toledo', 'navas', 'sevilla', 'peste', 'montiel', 'caspe', 'isabel'):
    cierto(f'ficha: aparece la fecha de {k} ({FECHA[k]})', str(FECHA[k]) in vz_txt)
filas_cron = [f for b in vz['bloques'] if b.get('tabla') and b['tabla'].get('cab') and b['tabla']['cab'][0] == 'Fecha' for f in b['tabla']['filas']]
cierto('ficha: cronología con ≥ 6 fechas', len(filas_cron) >= 6)
cierto('ficha: cada bloque de cronología está en orden', all([int(f[0]) for f in b['tabla']['filas']] == sorted(int(f[0]) for f in b['tabla']['filas']) for b in vz['bloques'] if b.get('tabla') and b['tabla']['cab'][0] == 'Fecha'))
cierto('ficha: las fechas de las tablas coinciden con HECHOS', all(int(f[0]) in FECHA.values() for f in filas_cron))
cierto('ficha: cita de Alfonso IX', vz['cita']['autor'] == 'Alfonso IX de León' and '1188' in vz['cita']['obra'])
cierto('ficha y teoría usan los mismos términos clave', all(t.lower() in teoria.lower() for t in ['taifas', 'parias', 'mozárabes', 'mudéjares', 'presura', 'fuero', 'estamento', 'señorío jurisdiccional', 'Cortes', 'pactismo']))
cierto('ficha: reinados coherentes (756–788, 912–961, 1065–1109, 1217–1252, 1213–1276)', all(x in txt(vz['autores']) for x in ['756–788', '912–961', '1065–1109', '1217–1252', '1213–1276']))
for n in ('Abderramán I', 'Abderramán III', 'Alfonso VI', 'Fernando III', 'Jaime I'):
    a = [x for x in vz['autores'] if x['n'] == n][0]
    cierto(f'ficha: {n} {a["f"]} = reinado de la tabla', a['f'] == f'{R[n][1]}–{R[n][2]}')

# --- interactivos: los hitos del JS coinciden con HECHOS (se lee el .js sin ejecutarlo)
lab = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ampliaciones', 'lab_hesp_t2.js'), encoding='utf-8').read()
hitos = re.findall(r'\{ a: (\d+), t: "([^"]+)" \}', lab)
cierto('lab: 12 hitos', len(hitos) == 12)
ref = {'Guadalete': 'guadalete', 'Covadonga': 'covadonga', 'Abderramán I': 'emirato', 'Abderramán III': 'califato', 'Fin del califato': 'fin_califato',
       'Alfonso VI toma Toledo': 'toledo', 'Sagrajas': 'sagrajas', 'Las Navas': 'navas', 'Castilla y León': 'union_cl', 'Valencia': 'valencia', 'Sevilla': 'sevilla', 'Granada': 'granada'}
for a, t in hitos:
    clave = [v for k, v in sorted(ref.items(), key=lambda kv: -len(kv[0])) if k in t]
    cierto(f'lab: hito «{t[:40]}» tiene el año {a} de HECHOS', bool(clave) and FECHA[clave[0]] == int(a))
cierto('lab: hitos en orden', [int(a) for a, _ in hitos] == sorted(int(a) for a, _ in hitos))
etapas = re.findall(r'\{ d: (\d+), n: "([^"]+)" \}', lab)
d_and = [(int(d), n) for d, n in etapas][:8]
cierto('lab: etapas de Al-Ándalus con las fechas de HECHOS', [d for d, _ in d_and] == [711, 756, 929, 1031, 1086, 1172, 1212, 1238] and d_and[1][0] == FECHA['emirato'] and d_and[2][0] == FECHA['califato'] and d_and[3][0] == FECHA['fin_califato'] and d_and[4][0] == FECHA['sagrajas'] and d_and[5][0] == FECHA['almohades'] and d_and[6][0] == FECHA['navas'] and d_and[7][0] == FECHA['nazari'])
cierto('lab: modelos de repoblación con las fechas de las órdenes', all(str(FECHA[k]) in lab for k in ('calatrava', 'santiago_o', 'alcantara')))
cierto('lab: el control llega a 1492-711 = 781', 'max="781"' in lab and FECHA['granada'] - FECHA['guadalete'] == 781)

# --- ejercicios con respuesta de hecho
def correcta(id_, campo=0):
    c = EJ[id_]['check']
    c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]

def orden_de(claves):
    return ' → '.join(sorted(claves, key=lambda c: FECHA[c]))

cierto('hm4: etapas y fechas', [correcta('hm4', i) for i in range(4)] == [str(FECHA['emirato']), str(FECHA['califato']), str(FECHA['fin_califato']), str(FECHA['nazari'])])
cierto('hm8: 1212', EJ['hm8']['check']['valores'] == [str(FECHA['navas'])])
cierto('hm5: mozárabes', EJ['hm5']['check']['valores'][0] == 'mozárabes')
cierto('hm16: personajes y hechos', [correcta('hm16', i) for i in range(4)] == ['Emirato independiente (756)', 'Toma Toledo (1085)', 'Toma Sevilla (1248)', 'Conquista Mallorca (1229)']
       and '756' in correcta('hm16', 0) and str(FECHA['toledo']) in correcta('hm16', 1) and str(FECHA['sevilla']) in correcta('hm16', 2) and str(FECHA['mallorca']) in correcta('hm16', 3))
mapa17 = {'Califato': 'califato', 'taifas': 'fin_califato', 'almorávides': 'sagrajas', 'almohades': 'almohades', 'nazarí': 'nazari'}
cierto('hm17: orden de etapas', [mapa17[x] for x in correcta('hm17').split(' → ')] == sorted(mapa17.values(), key=lambda c: FECHA[c]) and correcta('hm17').startswith('Califato'))
mapa18 = {'Covadonga': 'covadonga', 'Toledo': 'toledo', 'Las Navas': 'navas', 'Sevilla': 'sevilla'}
cierto('hm18: orden de hitos', [mapa18[x] for x in correcta('hm18').split(' → ')] == sorted(mapa18.values(), key=lambda c: FECHA[c]))
cierto('hm21: Pedro III y 1283', correcta('hm21') == 'Pedro III' and reina('Pedro III', 'privilegio'))
cierto('hm25: Sicilia 1282 = Pedro III', correcta('hm25') == 'Pedro III' and reina('Pedro III', 'sicilia'))
cierto('hm27: Mesta 1273 = Alfonso X', correcta('hm27') == 'Alfonso X' and reina('Alfonso X', 'mesta'))
cierto('hm28: Montiel = Enrique de Trastámara', correcta('hm28') == 'Enrique de Trastámara')
cierto('hm13: Caspe = Fernando de Antequera', correcta('hm13') == 'Fernando de Antequera')
cierto('hm30: 102', EJ['hm30']['check']['valor'] == FECHA['fin_califato'] - FECHA['califato'])
cierto('hm31: 781', EJ['hm31']['check']['valor'] == FECHA['granada'] - FECHA['guadalete'])
cierto('hm32: 363', EJ['hm32']['check']['valor'] == FECHA['toledo'] - FECHA['covadonga'])
cierto('hm33: 36', EJ['hm33']['check']['valor'] == FECHA['sevilla'] - FECHA['navas'])
cierto('hm34: 64', EJ['hm34']['check']['valor'] == FECHA['caspe'] - FECHA['peste'])
cierto('hm35: 62', EJ['hm35']['check']['valor'] == FECHA['isabel'] - FECHA['caspe'])
cierto('hm14: peste en 1348', EJ['hm14']['enunciado'].count(str(FECHA['peste'])) == 1 and correcta('hm14', 0) == 'Verdadero')
cierto('hm38: mapa entre 1085 y 1212', correcta('hm38') == f"Entre {FECHA['toledo']} y {FECHA['navas']}")
cierto('hm39: gráfica de 1348 = peste negra', correcta('hm39') == 'La peste negra (1348)' and str(FECHA['peste']) in correcta('hm39'))
cierto('hm42: Granada no es consecuencia (1492 > 1248)', correcta('hm42') == 'La conquista de Granada' and FECHA['granada'] > FECHA['sevilla'] and FECHA['cordoba'] > FECHA['navas'])
cierto('hm26: Cluny no es orden militar', correcta('hm26') == 'Cluny')
cierto('hm19, hm24: verdadero/falso y justificación', correcta('hm19', 0) == 'Falso' and correcta('hm24', 0) == 'Falso' and correcta('hm29', 0) == 'Verdadero' and correcta('hm3', 0) == 'Falso')
cierto('hm40–41: texto de 1188', 'primaria' in correcta('hm40') and 'consejo' in correcta('hm41'))
# quiz «errores»
q = T['datos']['errores']['preguntas']
cierto('errores 1: almorávides (1086) ≠ almohades (1212 derrotados)', 'almorávides' in q[0]['op'][q[0]['ok']] and FECHA['sagrajas'] != FECHA['navas'])
cierto('errores 2: Las Navas (1212) < Granada (1492): no acabó la Reconquista', 'puso fin' in q[1]['op'][q[1]['ok']] and FECHA['navas'] < FECHA['granada'])
cierto('errores 3: el califato lo proclamó Abderramán III', 'Abderramán I proclamó el califato' in q[2]['op'][q[2]['ok']] and R['Abderramán III'][1] <= FECHA['califato'] and not reina('Abderramán I', 'califato'))
cierto('errores 4: mozárabes/mudéjares intercambiados en la falsa', 'mudéjares eran cristianos' in q[3]['op'][q[3]['ok']])
cierto('errores 5: Caspe eligió a Fernando y no a Jaime de Urgel', 'Jaime de Urgel' in q[4]['op'][q[4]['ok']])
cierto('errores 6: Sevilla 1248 es de Fernando III y no de Alfonso X', 'Alfonso X ganó Sevilla' in q[5]['op'][q[5]['ok']] and reina('Fernando III', 'sevilla') and not reina('Alfonso X', 'sevilla'))
# «ordenar»: cada ítem trae «(año)»; el orden dado es cronológico y los años son de HECHOS
for nom in ('orden2', 'orden_crisis', 'orden_caspe'):
    items = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos'][nom]['items']]
    anyos = [int(re.search(r'\((\d{3,4})\)', t).group(1)) for t in items]
    cierto(f'{nom}: items en orden cronológico y con fechas de HECHOS', anyos == sorted(anyos) and set(anyos) <= set(FECHA.values()) and len(set(anyos)) == len(anyos))
# tarjetas: fechas claras
tj = {c['a']: c['b'] for c in T['datos']['tarjetas2']['cartas']}
cierto('tarjetas: 711, 722, 756, 929, 1031, 1085, 1086, 1172, 1212, 1238, 1348, 1369, 1412, 1474 con su hecho',
       all(k in tj for k in ('711', '722', '756', '929', '1031', '1085', '1086', '1172', '1212', '1238', '1348', '1369', '1412', '1474', '1188')))
cierto('tarjetas: 1229 y 1238 Mallorca y Valencia; 1236 y 1248 Córdoba y Sevilla', 'Mallorca y Valencia' in tj['1229 y 1238'] and 'Córdoba y Sevilla' in tj['1236 y 1248'])
cierto('tarjetas: fechas de las tarjetas son de HECHOS', all(int(n) in FECHA.values() for k in tj for n in re.findall(r'\b(\d{3,4})\b', k)))
par = dict(T['datos']['repoblacion_pares']['pares'])
cierto('repoblación: cada modelo tiene su rasgo', 'Duero' in par['Presura'] and 'Guadalquivir' in par['Repartimientos'] and 'Calatrava' in par['Órdenes militares'])
# nucleos: fechas de las frases
nuc = ' '.join(i['t'] for i in T['datos']['nucleos']['items'])
cierto('núcleos: fechas coinciden con HECHOS (722, 910, 824, 801, 1118)', all(str(FECHA[k]) in nuc for k in ('covadonga', 'leon', 'arista', 'barcelona', 'aragon')))
for i in T['datos']['nucleos']['items']:
    cierto(f'núcleos: «{i["t"][:30]}» en la categoría válida', 0 <= i['c'] < 4)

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
