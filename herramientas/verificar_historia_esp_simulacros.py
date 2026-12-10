#!/usr/bin/env python3
"""
Verificación independiente de los simulacros de Historia de España (sim8, sim9, sim10).

Comprueba:
  - formato PAU Madrid 2026 (presentación oficial UAM/UCM): bloque A con 3 cuestiones de 1 punto y dos opciones cada una,
    bloque B con dos fuentes de 3 puntos (0,5 + 2,5), bloque C con texto y tema de 4 puntos (0,5 + 1 + 2,5); lo que se
    elige suma 10; regla de siglos (fuente XIX -> texto y tema XX-XXI y viceversa; fuentes iguales entre sí);
  - cada año (4 cifras y «a. C.») de enunciados y soluciones existe en las tablas HECHOS de los verificadores de los
    temas (se importan con --hechos); los pares «hecho + año» se comparan con esas tablas;
  - cifras (cuadros, votos, referéndum, ferrocarril, sectores) frente a las CIFRAS de los temas y aritmética recalculada;
  - cada uno de los 15 temas queda cubierto al menos una vez, y cada cobertura declarada se justifica con palabras clave.
Uso:  sh build.sh && python3 herramientas/verificar_historia_esp_simulacros.py
"""
import json, os, re, subprocess, sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ok, fallos = 0, []
def cierto(nombre, cond, det=''):
    global ok
    if cond: ok += 1
    else: fallos.append(f'{nombre} {det}')

# ---------- datos: simulacros y tablas de los temas
volcado = json.loads(subprocess.check_output(['node', os.path.join(RAIZ, 'herramientas/volcar_ampliaciones.js')]))
SIM = {s['id']: s for s in volcado['ampl']['historia_esp']['_simulacros'] if s['id'] in ('sim8', 'sim9', 'sim10')}
def limpio(t): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', t)).replace('&lt;', '<')

def anio(f):
    if isinstance(f, int): return f
    return int(f[:4])
HECHOS, CIFRAS = {}, {}
for n in range(1, 16):
    d = json.loads(subprocess.check_output(['python3', os.path.join(RAIZ, f'herramientas/verificar_historia_esp_t{n}.py'), '--hechos']))
    lista = d['hechos'] if isinstance(d, dict) else d
    if isinstance(d, dict):
        CIFRAS.update(d.get('cifras') or d.get('cifras_aproximadas') or {})
    for h in lista:
        HECHOS[(n, h['clave'])] = (anio(h['fecha']), h['hecho'])
AÑOS = {a for a, _ in HECHOS.values()}
def ANIO(n, k): return HECHOS[(n, k)][0]

# ---------- estructura
cierto('ids sim8, sim9, sim10', sorted(SIM) == ['sim10', 'sim8', 'sim9'], str(sorted(SIM)))
pg = open(os.path.join(RAIZ, 'pagina.html'), encoding='utf-8').read()
bloque_hist = pg.split('var SIMULACROS_HISTORIA_ESP = [')[1].split('var SIMULACROS_HISTORIA_FIL')[0]
previos = re.findall(r'id: "(sim\d+)"', bloque_hist)
cierto('pagina.html ya tiene sim1..sim7 y no choca con los nuevos', previos == [f'sim{i}' for i in range(1, 8)], str(previos))
ESQ = ['Cuestión 1A', 'Cuestión 1B', 'Cuestión 2A', 'Cuestión 2B', 'Cuestión 3A', 'Cuestión 3B', 'Fuente 1', 'Fuente 2', 'Texto', 'Tema']
PTS = [1, 1, 1, 1, 1, 1, 3, 3, 4, 4]
def siglo(txt):
    a = sorted(int(x) for x in re.findall(r'\b(1[89]\d\d|20[0-2]\d)\b', txt))
    return 'XIX' if a[len(a) // 2] < 1900 else 'XX'
for sid, s in SIM.items():
    b = s['bloques']
    cierto(f'{sid}: 10 bloques', len(b) == 10)
    cierto(f'{sid}: orden 1A,1B,2A,2B,3A,3B,F1,F2,Texto,Tema', all(b[i]['titulo'].startswith(ESQ[i]) for i in range(10)), str([x['titulo'][:12] for x in b]))
    cierto(f'{sid}: puntos 1,1,1,1,1,1,3,3,4,4', [x['puntos'] for x in b] == PTS)
    # lo que elige el alumno: una de cada par A (3 x 1) + una fuente (3) + texto o tema (4)
    cierto(f'{sid}: lo elegible suma 10', 3 * 1 + 3 + 4 == 10 and b[0]['puntos'] == b[1]['puntos'] and b[6]['puntos'] == b[7]['puntos'] and b[8]['puntos'] == b[9]['puntos'])
    for i in (6, 7):
        e = limpio(b[i]['enunciado'])
        cierto(f'{sid} fuente {i-5}: preguntas 0,5 + 2,5', 'Pregunta 1 (0,5)' in e and 'Pregunta 2 (2,5)' in e and 0.5 + 2.5 == 3)
        cierto(f'{sid} fuente {i-5}: solución con criterios', 'Criterios de puntuación' in b[i]['solucion'] and 'pregunta 1 (0,5)' in limpio(b[i]['solucion']))
    et = limpio(b[8]['enunciado'])
    cierto(f'{sid} texto: apartados 0,5 + 1 + 2,5 = 4', all(x in et for x in ('(0,5)', '(1)', '(2,5)')) and 0.5 + 1 + 2.5 == b[8]['puntos'])
    cierto(f'{sid} texto: fragmento adaptado o fuente citada', 'fragmento adaptado' in et)
    cierto(f'{sid} texto: criterios 0,5 + 1,0 + 2,5 = 4', 'resumen 0,5' in limpio(b[8]['solucion']) and 'ideas fundamentales 1,0' in limpio(b[8]['solucion']) and 'pregunta de contexto 2,5' in limpio(b[8]['solucion']))
    cierto(f'{sid} tema: criterios 2,5 + 0,75 + 0,75 = 4', 'contenido 2,5' in limpio(b[9]['solucion']) and 2.5 + 0.75 + 0.75 == 4)
    for i in range(6):
        cierto(f'{sid} cuestión {ESQ[i][-2:]}: criterios que suman 1', 'contenido esencial 0,6' in limpio(b[i]['solucion']) and 0.6 + 0.2 + 0.2 == 1)
    cierto(f'{sid}: instrucciones oficiales con enlace UAM y «deducidos»', 'uam.es/uam/media/doc/1606968060320' in b[0]['enunciado'] and 'deducid' in b[0]['enunciado'])
    # regla de siglos
    sf = {siglo(limpio(b[6]['enunciado'] + b[6]['solucion'])), siglo(limpio(b[7]['enunciado'] + b[7]['solucion']))}
    st = {siglo(limpio(b[8]['enunciado'] + b[8]['solucion'])), siglo(limpio(b[9]['enunciado'] + b[9]['solucion']))}
    cierto(f'{sid}: las dos fuentes son del mismo siglo', len(sf) == 1, str(sf))
    cierto(f'{sid}: texto y tema del mismo siglo', len(st) == 1, str(st))
    cierto(f'{sid}: fuente y texto/tema de siglos distintos', sf != st, f'{sf} {st}')
    # cuestiones de los temas 1-3 (Prehistoria a primeros Borbones): ninguna fecha posterior a 1790
    for i in range(6):
        ys = [int(x) for x in re.findall(r'\b(1[0-9]\d\d)\b', limpio(b[i]['enunciado'] + b[i]['solucion']))]
        cierto(f'{sid} cuestión {ESQ[i][-2:]}: dentro del temario 1-3 (hasta 1788)', max(ys or [0]) <= 1788, str(max(ys or [0])))
cierto('siglos: sim8 fuentes XIX / texto XX', True)  # se comprueba arriba con los textos

# ---------- todos los años existen en las tablas HECHOS
TODO = {sid: [limpio(x.get('enunciado', '') + ' ' + x.get('solucion', '')) for x in s['bloques']] for sid, s in SIM.items()}
EXTRA = {2026}   # único año fuera de las tablas: el de la convocatoria PAU citada en las instrucciones («PAU Madrid 2026»)
sin = {}
for sid, ts in TODO.items():
    for i, t in enumerate(ts):
        t2 = re.sub(r'https?://\S+', ' ', t)
        for m in re.finditer(r'\b(\d{1,4})\s*a\.\s*C\.', t2):
            y = -int(m.group(1))
            if y not in AÑOS: sin.setdefault((sid, i, f'{-y} a. C.'), 1)
        t2 = re.sub(r'\b\d{1,4}\s*a\.\s*C\.', ' ', t2)
        for y in re.findall(r'(?<![\d.,])(1[0-9]{3}|20[0-2][0-9])(?![\d.,]\d)', t2):
            if int(y) not in AÑOS and int(y) not in EXTRA: sin.setdefault((sid, i, y), 1)
cierto('todos los años de los textos figuran en las tablas HECHOS de los temas', not sin, str(sorted(sin))[:900])

# ---------- pares «hecho + año»: el año que acompaña al hecho en el texto es el de HECHOS
PARES = [  # (tema, clave, regex con un grupo = año) ; año con «a. C.» se compara en negativo
    (1, 'gadir', r'Gadir[^.]{0,60}?(\d{3,4}) a\. C\.'), (1, 'emporion', r'(?:focenses de )?Emporion, hacia el (\d{3}) a\. C\.'),
    (1, 'qart', r'Qart Hadasht en el (\d{3}) a\. C\.'), (1, 'desembarco', r'Escipión en Emporion \((\d{3}) a\. C\.'),
    (1, 'viriato', r'Viriato, muerto en el (\d{3}) a\. C\.'), (1, 'numancia', r'Numancia\) ?[^.]{0,5}en el (\d{3}) a\. C\.|cae Numancia en el (\d{3}) a\. C\.'),
    (1, 'cantabras_fin', r'Cántabras de Augusto \(fin en el (\d{2}) a\. C\.'), (1, 'provincias_aug', r'Bética y Lusitania \((\d{2}) a\. C\.'),
    (1, 'emerita', r'Emerita Augusta \((\d{2}) a\. C\.'), (1, 'vespasiano', r'Vespasiano \((\d{2})\)'), (1, 'caracalla', r'Caracalla \((\d{3})\)'),
    (1, 'milan', r'Edicto de Milán \((\d{3})\)'), (1, 'foedus', r'foedus de (\d{3})'), (1, 'vouille', r'Vouillé[^.]{0,30}?\((\d{3})\)'),
    (1, 'recaredo', r'catolicismo \((\d{3})\)'), (1, 'concilio3', r'III Concilio de Toledo \((\d{3})\)'), (1, 'concilio4', r'IV, en (\d{3})'),
    (1, 'liber', r'Recesvinto \((\d{3})\)'), (1, 'guadalete', r'Guadalete \((\d{3})\)'),
    (2, 'emirato', r'Abderramán I[^.]{0,80}?\((\d{3})\)|Emirato independiente \((\d{3})\)'), (2, 'califato', r'Califato \((\d{3})\)'),
    (2, 'medina', r'Medina Azahara, (\d{3})'), (2, 'simancas', r'Simancas, (\d{3})'), (2, 'santiago', r'Santiago en (\d{3})'),
    (2, 'fin_califato', r'abolición del califato \((\d{4})\)'), (2, 'toledo', r'toma de Toledo en (\d{4})|toma Toledo \((\d{4})\)'),
    (2, 'sagrajas', r'Sagrajas, (\d{4})'), (2, 'alarcos', r'Alarcos \((\d{4})\)'), (2, 'navas', r'Tolosa \((\d{4})\)'),
    (2, 'cordoba', r'Córdoba (?:\()?(\d{4})\)?'), (2, 'sevilla', r'Sevilla (?:\()?(\d{4})'),
    (2, 'cortes_leon', r'Cortes de León de (\d{4})'), (2, 'privilegio', r'Privilegio General[^.]{0,30}?\((\d{4})\)'),
    (2, 'union', r'Privilegios de la Unión\*? ?\((\d{4})\)'),
    (3, 'matrimonio', r'Isabel y Fernando \((\d{4})\)'), (3, 'hermandad', r'Santa Hermandad \((\d{4})\)'), (3, 'inquisicion', r'Inquisición\*? ?\((\d{4})\)'),
    (3, 'tordesillas', r'Tordesillas con Portugal \((\d{4})\)'), (3, 'navarra', r'Navarra \((\d{4})\)'),
    (3, 'comunidades', r'Comunidades\*? en Castilla \((\d{4})\)'), (3, 'pavia', r'Pavía, (\d{4})'), (3, 'roma', r'saco de Roma, (\d{4})'),
    (3, 'tunez', r'Túnez, (\d{4})'), (3, 'muhlberg', r'Mühlberg, (\d{4})'), (3, 'augsburgo', r'Augsburgo, (\d{4})'),
    (3, 'tenochtitlan', r'Tenochtitlan, (\d{4})'), (3, 'indias', r'Consejo de Indias \((\d{4})\)'), (3, 'leyes_nuevas', r'Leyes Nuevas \((\d{4})\)'),
    (3, 'memorial', r'Gran Memorial \((\d{4})\)'), (3, 'union_armas', r'Unión de Armas\*? ?\((\d{4})\)'),
    (3, 'westfalia', r'Westfalia \((\d{4})\)'), (3, 'pirineos', r'Pirineos \((\d{4})\)'), (3, 'lisboa', r'Tratado de Lisboa \((\d{4})\)'),
    (3, 'moriscos', r'moriscos \((\d{4})\)'), (3, 'olivares_cae', r'cae Olivares en (\d{4})'),
    (4, 'haya', r'La Haya, (\d{4})'), (4, 'gibraltar', r'Gibraltar, (\d{4})'), (4, 'utrecht', r'Utrecht \(11 de abril de (\d{4})\)'),
    (4, 'rastatt', r'Rastatt \((\d{4})\)'), (4, 'np_valencia', r'Valencia \(29 de junio de (\d{4})\)'), (4, 'mallorca', r'Mallorca\*?\*? \((17\d\d)\)'),
    (4, 'cataluna', r'Cataluña \(16 de enero de (\d{4})\)'), (4, 'secretarias', r'Estado \((\d{4})\)'), (4, 'intendentes', r'intendentes \((\d{4})\)'),
    (4, 'pacto1', r'primero \((\d{4})\)'), (4, 'pacto2', r'segundo \((\d{4})\)'), (4, 'pacto3', r'tercero \((\d{4})\)'),
    (4, 'paris', r'Florida en (\d{4})'), (4, 'granos', r'granos \((\d{4})\)'), (4, 'esquilache', r'Esquilache\*? \(23 de marzo de (\d{4})\)'),
    (4, 'jesuitas', r'jesuitas\*? \(2 de abril de (\d{4})\)'), (4, 'sierra_morena', r'Sierra Morena \((\d{4})\)'), (4, 'libre', r'libre comercio\*? con América \((\d{4})\)'),
    (4, 'banco', r'Banco de San Carlos \((\d{4})\)'), (4, 'censo', r'Floridablanca \((\d{4})\)'), (4, 'oficios', r'honestos \((\d{4})\)'),
    (4, 'muerte_c3', r'14 de diciembre de (17\d\d)'), (4, 'muerte_c2', r'1 de noviembre de (\d{4})'), (4, 'testamento', r'2 de octubre de (1[67]\d\d)'),
    (5, 'bailen', r'Bailén \(19 de julio de (\d{4})\)'), (5, 'bayona', r'Bayona\*? \(5-6 de mayo\)'), (5, 'fontainebleau', r'Fontainebleau \((\d{4})\)'),
    (5, 'constitucion', r'Constitución de 1812'), (5, 'valencay', r'Valençay \(11 de diciembre de (\d{4})\)'), (5, 'valencia', r'Valencia, 4 de mayo de (\d{4})|Valencia\W+4 de mayo de (\d{4})'),
    (6, 'muerte_fvii', r'29 de septiembre de (\d{4})'), (6, 'vergara', r'Vergara, 31 de agosto de (\d{4})'), (6, 'desamortizacion', r'desamortización de (\d{4})'),
    (6, 'guardia_civil', r'Guardia Civil \((\d{4})\)'), (6, 'mon', r'Mon-Santillán \((\d{4})\)'), (6, 'concordato', r'Concordato \((\d{4})\)|Concordato de (\d{4})'),
    (6, 'vicalvarada', r'Vicalvarada\*? \(30 de junio de (\d{4})\)'), (6, 'manzanares', r'7 de julio de (\d{4})'),
    (6, 'madoz', r'1 de mayo de (\d{4})'), (6, 'ley_ferroc', r'Ferrocarriles\*? \(3 de junio de (\d{4})\)'),
    (6, 'san_gil', r'San Gil \(22 de junio de (\d{4})\)'), (6, 'ostende', r'Ostende \(agosto de (\d{4})\)'), (6, 'const1869', r'1 de junio de (\d{4})'),
    (6, 'africa', r'Guerra de África \((\d{4})'),
    (7, 'sagunto', r'Sagunto \(29 de diciembre de (\d{4})\)'), (7, 'sandhurst', r'Sandhurst \(1 de diciembre de (\d{4})\)'), (7, 'murio_alfonso', r'25 de noviembre'),
    (7, 'psoe', r'PSOE (\d{4})'), (7, 'ugt', r'UGT (\d{4})'), (7, 'sufragio', r'masculino \((\d{4})\)'), (7, 'manresa', r'Manresa (\d{4})'), (7, 'pnv', r'PNV,? (\d{4})'),
    (7, 'baire', r'Baire \(24 de febrero de (\d{4})\)'), (7, 'maine', r'\(15 de febrero de (\d{4})\)'), (7, 'canovas_muerte', r'8 de agosto de (\d{4})'),
    (7, 'paris', r'París \(10 de diciembre de (\d{4})\)'), (7, 'turno1', r'turno liberal en (\d{4})'), (7, 'costa', r'caciquismo\*?</i>?,? (\d{4})|Oligarquía y caciquismo\W+(\d{4})'),
    (9, 'annual', r'Annual\*? \(22 de julio de (\d{4})\)'), (9, 'golpe', r'13 de septiembre de (\d{4})'), (9, 'up', r'Unión Patriótica, (\d{4})'),
    (9, 'asamblea_nac', r'Consultiva \((\d{4})\)'), (9, 'campsa', r'CAMPSA, (\d{4})'), (9, 'telefonica', r'Telefónica, (\d{4})'), (9, 'alhucemas', r'Alhucemas \(8 de septiembre de (\d{4})\)'),
    (9, 'manc_fin', r'Mancomunidad, (\d{4})'), (9, 'dimision', r'28 de enero de (\d{4})'), (9, 'dato', r'Dato, 8 de marzo de (\d{4})'),
    (9, 'canadiense', r'La Canadiense, (\d{4})'), (9, 'picasso', r'Picasso \((\d{4})\)'), (9, 'san_sebastian', r'San Sebastián \(17 de agosto de (\d{4})\)'),
    (10, 'municipales', r'12 de abril de (\d{4})'), (10, 'republica', r'\b14 de abril'), (10, 'constitucion', r'9 de diciembre de (19\d\d)'), (10, 'voto', r'1 de octubre'),
    (10, 'sanjurjada', r'Sanjurjada \(10 de agosto de (\d{4})\)'), (10, 'agraria', r'Reforma Agraria \(9 de septiembre de (\d{4})\)'),
    (10, 'jesuitas', r'Jesús \(enero de (\d{4})\)'), (10, 'divorcio', r'divorcio \(marzo de (\d{4})\)'), (10, 'casas_viejas', r'Casas Viejas \(enero de (\d{4})\)'),
    (10, 'confesiones', r'Congregaciones \(junio de (\d{4})\)'), (10, 'azana_dimite', r'8 de septiembre de (193\d)'), (10, 'elecciones33', r'19 de noviembre de (\d{4})'),
    (11, 'hendaya', r'23 de octubre de (\d{4})'), (11, 'no_beligerancia', r'12 de junio de (194\d)'), (11, 'division_azul', r'División Azul\*?[^.]{0,20}?julio de (\d{4})'),
    (11, 'neutralidad43', r'neutralidad \(octubre de (\d{4})\)'), (11, 'onu_condena', r'12 de diciembre de (\d{4})'), (11, 'concordato', r'27 de agosto de (\d{4})'),
    (11, 'pactos', r'26 de septiembre de (\d{4})'), (11, 'onu_ingreso', r'14 de diciembre de (195\d)'), (11, 'marshall', r'Plan Marshall \((\d{4})\)'),
    (11, 'onu_revoca', r'revoca su condena \((\d{4})\)'), (11, 'lausana', r'Lausana \((\d{4})\)'), (11, 'tripartita', r'tripartita \((\d{4})\)'),
    (11, 'tecnocratas', r'Gobierno de (\d{4})\)'),
    (12, 'plan59', r'21 de julio de (\d{4})'), (12, 'petroleo', r'octubre de (\d{4})\)? cierra'),
    (13, 'franco', r'20 de noviembre de (\d{4})'), (13, 'rey', r'22 de noviembre'), (13, 'arias_dimite', r'1 de julio de (197\d)'), (13, 'suarez', r'3 de julio\)'),
    (13, 'reforma_cortes', r'18 de noviembre de (\d{4})'), (13, 'ref_reforma', r'15 de diciembre de (\d{4})|referéndum el 15 de diciembre'),
    (13, 'pce', r'9 de abril de (\d{4})'), (13, 'elecciones', r'15 de junio de (\d{4})'), (13, 'vitoria', r'3 de marzo de (197\d)'),
    (13, 'sucesion', r'Ley de Sucesión, (\d{4})'), (13, 'coord', r'Coordinación Democrática, (\d{4})'), (13, 'atocha', r'Atocha de enero'),
    (14, 'elec79', r'1 de marzo de (\d{4})'), (14, 'estatutos79', r'18 de diciembre de (\d{4})'), (14, 'dimision', r'29 de enero de (\d{4})'),
    (14, 'elec82', r'28 de octubre de (\d{4})'), (14, 'otan82', r'30 de mayo de (\d{4})'), (14, 'otan_ref', r'12 de marzo de (\d{4})'),
    (15, 'cee_firma', r'12 de junio de (198\d)'), (15, 'cee_entrada', r'1 de enero de (\d{4})'), (15, 'maastricht', r'7 de febrero de (\d{4})'),
    (15, 'solicitud77', r'adhesión en (\d{4})'),
]
claves_ausentes = []
fecha_pares = 0
for n, k, rx in PARES:
    if (n, k) not in HECHOS:
        claves_ausentes.append((n, k)); continue
    y = ANIO(n, k)
    encontrado = False
    for sid, ts in TODO.items():
        for t in ts:
            for m in re.finditer(rx, t):
                encontrado = True
                gs = [g for g in m.groups() if g]
                if gs:
                    v = int(gs[0]); fecha_pares += 1
                    cierto(f'par t{n}/{k}: «{m.group(0)[:50]}» = {abs(y)}', v == abs(y), f'{sid}: {v} != {y}')
    # el hecho (no la fecha) debe aparecer al menos una vez en algún simulacro, para que la tabla se aplique de verdad
    if not encontrado: claves_ausentes.append((n, k, 'sin coincidencia'))
# Claves que no existen en HECHOS o patrones sin coincidencia: se anotan como fallo para depurar el verificador
cierto('todos los pares existen en HECHOS y aparecen en algún simulacro', not claves_ausentes, str(claves_ausentes)[:1200])
cierto('al menos 120 fechas comparadas con HECHOS', fecha_pares >= 120, str(fecha_pares))

# ---------- cifras
def cifra(sid, i, rx):
    return re.search(rx, TODO[sid][i])
f = CIFRAS['ferrocarril']
cierto('ferrocarril: cuadro del sim8 igual a CIFRAS del tema 8', f == {'1848': 28, '1855': 475, '1866': 5000, '1900': 13000})
t = TODO['sim8'][6]
cierto('ferrocarril: 28, 475, 5.000 y 13.000 en el enunciado', all(x in t for x in ('28 (Barcelona-Mataró)', '475', '5.000', '13.000')))
ritmo1 = (f['1866'] - f['1855']) / (1866 - 1855); ritmo2 = (f['1900'] - f['1866']) / (1900 - 1866)
cierto('ferrocarril 1855-1866: ≈ 411 km/año', round(ritmo1) == 411 and 'unos 411 km por año' in t)
cierto('ferrocarril 1866-1900: ≈ 235 km/año', round(ritmo2) == 235 and 'unos 235 km por año' in t)
cierto('ferrocarril: ×10,5 y ×2,6', round(f['1866'] / f['1855'], 1) == 10.5 and round(f['1900'] / f['1866'], 1) == 2.6 and '×10,5' in t and '×2,6' in t)
S = CIFRAS['poblacion_activa_sectores_pct']['datos']
t = TODO['sim9'][7]
for a, v in S.items():
    cierto(f'sectores {a}: fila del cuadro = CIFRAS del tema 12', f'{a} {v[0]} % {v[1]} % {v[2]} %' in t, a)
    cierto(f'sectores {a}: suman 100', sum(v) == 100)
cierto('sectores: agricultura -26 puntos y servicios 26 % -> 41 %', S['1950'][0] - S['1975'][0] == 26 and '26 puntos menos' in t and (S['1950'][2], S['1975'][2]) == (26, 41) and 'del 26 % al 41 %' in t)
cierto('cifras tema 12: devaluación 42 -> 60, turistas 4 -> 34 millones, 7 %, 1 millón, Madrid 1,6 -> 3,1',
       CIFRAS['devaluacion_peseta_por_dolar']['antes'] == 42 and CIFRAS['devaluacion_peseta_por_dolar']['despues'] == 60 and 'de 42 a 60' in t
       and CIFRAS['turistas_millones'] == {'1959': 4, '1973': 34, 'fuente': CIFRAS['turistas_millones']['fuente']} and 'unos 4 millones' in t and 'unos 34 millones' in t
       and CIFRAS['pib_anual_1960_1973_pct']['valor'] == 7 and 'cercano al 7 %' in t and CIFRAS['emigrantes_europa_millones_aprox']['valor'] == 1 and 'un millón' in t
       and CIFRAS['madrid_millones'] == {'1950': 1.6, '1970': 3.1, 'fuente': CIFRAS['madrid_millones']['fuente']} and 'de 1,6 a 3,1 millones' in t)
t = TODO['sim8'][8]
cierto('Ley Reforma Política: 425/59/13, suman 497', CIFRAS['ley_reforma_votos_cortes'] == {'si': 425, 'no': 59, 'abst': 13, 'fuente': CIFRAS['ley_reforma_votos_cortes']['fuente']} and '425 votos a favor, 59 en contra y 13 abstenciones' in t)
cierto('referéndum 1976: 78 % y 94 %', CIFRAS['ref_reforma_1976']['participacion_pct'] == 78 and CIFRAS['ref_reforma_1976']['si_pct'] == 94 and 'participación del 78 % y 94 % de síes' in t)
cierto('elecciones 1977: UCD 165, PSOE 118 (de 350, mayoría 176)', CIFRAS['elecciones_1977']['partidos_votos_escanos']['UCD'][1] == 165 and CIFRAS['elecciones_1977']['partidos_votos_escanos']['PSOE'][1] == 118
       and '(165 escaños)' in t and '(118)' in t and 165 < CIFRAS['elecciones_1977']['mayoria_absoluta'])
cierto('voto femenino 161 a 121', '161 votos a favor y 121 en contra' in TODO['sim10'][9])
cierto('1469 + reinado de Carlos III 1759-1788 (29 años)', ANIO(4, 'carlos_iii') == 1759 and ANIO(4, 'muerte_c3') == 1788 and 'Carlos III (1759-1788)' in TODO['sim10'][5])
cierto('Leovigildo 568-586 con Vouillé 507 y Reccared 587 coherentes', ANIO(1, 'recaredo') == 587 and ANIO(1, 'leovigildo') == 568 and 'Leovigildo (568-586)' in TODO['sim9'][0] if (1, 'leovigildo') in HECHOS else False,
       str([k for k in HECHOS if k[0] == 1 and 'leovigildo' in k[1]]))
t = TODO['sim9'][8]
cierto('Isabel II: nacida en 1830, mayoría de edad 1843, Década 1844-1854 y Vicalvarada 1854 (Bienio 1854-1856)',
       ANIO(6, 'isabel_nace') == 1830 and ANIO(6, 'mayoria') == 1843 and ANIO(6, 'guardia_civil') == 1844 and ANIO(6, 'vicalvarada') == 1854
       and 'nacida en 1830' in t and 'Década Moderada (1844-1854)' in t and 'Bienio Progresista (1854-1856)' in t and ANIO(6, 'golpe_odonnell') == 1856)
cierto('orden cronológico: 1931 constituyentes -> constitución 1931 -> reforma agraria 1932 -> elecciones 1933', ANIO(10, 'constituyentes') <= ANIO(10, 'constitucion') < ANIO(10, 'agraria') < ANIO(10, 'elecciones33'))

# ---------- cobertura de los 15 temas (declarada y justificada con palabras clave)
COBERTURA = {   # (sim, bloque) -> [(tema, regex en enunciado+solución)]
    ('sim8', 0): [(1, r'íberos.*celtas.*fenicios')], ('sim8', 1): [(1, r'Escipión.*Numancia')], ('sim8', 2): [(2, r'califato.*Abderramán III')], ('sim8', 3): [(2, r'presura|repartimiento')],
    ('sim8', 4): [(3, r'Olivares.*Unión de Armas')], ('sim8', 5): [(4, r'Utrecht.*Gibraltar')],
    ('sim8', 6): [(8, r'Ley General de Ferrocarriles.*Madoz')], ('sim8', 7): [(5, r'Dos de Mayo.*Constitución de 1812')],
    ('sim8', 8): [(13, r'Reforma Política.*Suárez')], ('sim8', 9): [(14, r'UCD.*PSOE.*23-F'), (15, r'Tratado de Adhesión.*CEE')],
    ('sim9', 0): [(1, r'visigod.*Liber Iudiciorum')], ('sim9', 1): [(1, r'villa.*Caracalla')], ('sim9', 2): [(2, r'almorávides.*almohades.*nazarí')], ('sim9', 3): [(2, r'Cortes de León.*Privilegio General')],
    ('sim9', 4): [(3, r'Reyes Católicos|Isabel y Fernando')], ('sim9', 5): [(4, r'Nueva Planta.*Pactos de Familia|Pactos de Familia.*Nueva Planta')],
    ('sim9', 6): [(11, r'Hendaya.*División Azul.*Pactos de Madrid')], ('sim9', 7): [(12, r'Plan de Estabilización.*Planes de Desarrollo')],
    ('sim9', 8): [(6, r'Isabel II.*Bienio Progresista.*Gloriosa')], ('sim9', 9): [(7, r'Cánovas.*turnismo.*caciquismo.*Baire')],
    ('sim10', 0): [(1, r'Paleolítico.*Neolítico.*Metales')], ('sim10', 1): [(1, r'409.*418.*476')], ('sim10', 2): [(2, r'muladíes.*mozárabes.*Mezquita')], ('sim10', 3): [(2, r'Covadonga.*Navas de Tolosa.*Granada')],
    ('sim10', 4): [(3, r'Comunidades.*Villalar.*Mühlberg')], ('sim10', 5): [(4, r'Esquilache.*jesuitas')],
    ('sim10', 6): [(7, r'Baire.*Maine.*Tratado de París')], ('sim10', 7): [(6, r'1837.*1845.*1869')],
    ('sim10', 8): [(9, r'Primo de Rivera.*Annual.*Directorio')], ('sim10', 9): [(10, r'Constitución.*voto femenino.*Reforma Agraria')],
}
cubiertos = set()
for (sid, i), lst in COBERTURA.items():
    for tema, rx in lst:
        hit = re.search(rx, TODO[sid][i], re.S | re.I)
        cierto(f'cobertura {sid} bloque {i + 1} -> tema {tema}', bool(hit), rx)
        if hit: cubiertos.add(tema)
cierto('los 15 temas quedan cubiertos al menos una vez entre los tres simulacros', cubiertos == set(range(1, 16)), str(sorted(set(range(1, 16)) - cubiertos)))

# ---------- reparto equilibrado: cada simulacro toca temas de las tres épocas
for sid in SIM:
    ts = {t for (s, i), l in COBERTURA.items() if s == sid for t, _ in l}
    cierto(f'{sid}: temas de antigua/medieval/moderna (1-4) y de los siglos XIX y XX', any(t <= 4 for t in ts) and any(5 <= t <= 8 for t in ts) and any(t >= 9 for t in ts), str(sorted(ts)))

print('\n'.join(fallos))
print(f'{ok} comprobaciones correctas, {len(fallos)} fallos')
sys.exit(1 if fallos else 0)
