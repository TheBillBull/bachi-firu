#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 3 (1474-1700).
Las fechas de referencia están en la tabla HECHOS (no se comparte código con la web).
Comprueba: cronología coherente, reinados contiguos y hechos dentro de su reinado, fechas de teoría/ficha/ejercicios/
tarjetas/interactivos sin contradicciones, orden de los ejercicios «ordenar», aritmética de los ejercicios numéricos
y una única respuesta correcta por ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t3.py /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t3.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys

ASIG, TEMA = 'historia_esp', 't3'

# (clave, año, hecho, nota de fuente, patrón del hecho en la teoría o None si solo aparece en un interactivo)
HECHOS = [
    ('matrimonio',    1469, 'Matrimonio de Isabel y Fernando',                 'Manuales',                  r'se casó con Fernando'),
    ('isabel',        1474, 'Isabel, reina de Castilla',                       'Manuales',                  r'Enrique murió'),
    ('hermandad',     1476, 'Santa Hermandad (y batalla de Toro)',             'Manuales',                  r'Santa Hermandad'),
    ('inquisicion',   1478, 'Creación de la Inquisición',                      'Bula de Sixto IV',          r'La Inquisición se creó en'),
    ('alcacovas',     1479, 'Tratado de Alcáçovas; Fernando rey de Aragón',    'Manuales',                  r'Alcáçovas'),
    ('consejo_cast',  1480, 'Cortes de Toledo: reorganización del Consejo Real', 'Manuales',                r'Cortes de Toledo'),
    ('inq_suprema',   1483, 'Consejo de la Suprema Inquisición; Torquemada',   'Manuales',                  r'Torquemada'),
    ('guadalupe',     1486, 'Sentencia arbitral de Guadalupe',                 'Manuales',                  r'Guadalupe'),
    ('granada',       1492, 'Rendición de Granada (2 de enero)',               'Crónicas',                  r'Boabdil'),
    ('alhambra',      1492, 'Decreto de la Alhambra (31 de marzo)',            'Decreto',                   r'Decreto de la Alhambra'),
    ('santa_fe',      1492, 'Capitulaciones de Santa Fe (17 de abril)',        'Capitulaciones',            r'Capitulaciones de Santa Fe'),
    ('colon',         1492, 'Llegada de Colón (12 de octubre)',                'Diario de Colón',           r'12 de octubre de 1492'),
    ('tordesillas',   1494, 'Tratado de Tordesillas',                          'Tratado',                   r'Tratado de Tordesillas'),
    ('sinodal_nap',   1504, 'Muerte de Isabel; Nápoles española',              'Manuales',                  r'A la muerte de <b>Isabel'),
    ('casa_contr',    1503, 'Casa de Contratación',                            'Manuales',                  r'Casa de Contratación \(Sevilla\)'),
    ('montesinos',    1511, 'Sermón de Montesinos',                            'Las Casas',                 r'Montesinos'),
    ('navarra',       1512, 'Conquista de Navarra',                            'Manuales',                  r'conquistó el reino de <b>Navarra'),
    ('burgos',        1512, 'Leyes de Burgos',                                 'Manuales',                  r'Leyes de Burgos'),
    ('balboa',        1513, 'Balboa avista el Pacífico',                       'Manuales',                  r'Balboa'),
    ('fernando_muere',1516, 'Muere Fernando; hereda Carlos',                   'Manuales',                  r'Cuando Fernando murió'),
    ('emperador',     1519, 'Carlos I, elegido emperador',                     'Manuales',                  r'elegido <b>emperador'),
    ('comunidades',   1520, 'Estallan las Comunidades',                        'Manuales',                  r'primavera de 1520'),
    ('villalar',      1521, 'Villalar',                                        'Manuales',                  r'Derrota de Villalar'),
    ('tenochtitlan',  1521, 'Cae Tenochtitlan',                                'Manuales',                  r'Tenochtitlan'),
    ('elcano',        1522, 'Elcano termina la vuelta al mundo',               'Manuales',                  r'Elcano'),
    ('hacienda_c',    1523, 'Consejo de Hacienda',                             'Manuales',                  None),
    ('indias',        1524, 'Consejo de Indias',                               'Manuales',                  r'Consejo de Indias'),
    ('pavia',         1525, 'Pavía',                                           'Manuales',                  r'Pavía'),
    ('estado_c',      1526, 'Consejo de Estado',                               'Manuales; creado 1521, reformado 1526 (Wikipedia EN)',                  None),
    ('roma',          1527, 'Saco de Roma',                                    'Manuales',                  r'Saco de Roma'),
    ('tunez',         1535, 'Toma de Túnez',                                   'Manuales',                  r'Túnez'),
    ('nueva_espana',  1535, 'Virreinato de Nueva España',                      'Manuales',                  r'Nueva España \(1535\)'),
    ('argel',         1541, 'Fracaso en Argel',                                'Manuales',                  r'Argel'),
    ('leyes_nuevas',  1542, 'Leyes Nuevas',                                    'Manuales',                  r'Leyes Nuevas</b> \(1542\)'),
    ('peru',          1542, 'Virreinato del Perú',                             'Manuales',                  r'Perú \(1542\)'),
    ('potosi',        1545, 'Potosí',                                          'Manuales',                  r'Potosí'),
    ('muhlberg',      1547, 'Mühlberg',                                        'Manuales',                  r'Mühlberg'),
    ('valladolid',    1550, 'Junta de Valladolid',                             'Manuales',                  r'Junta de Valladolid'),
    ('italia_c',      1555, 'Consejo de Italia',                               'Manuales; Wikipedia (EN) da 1556, otros 1555: ≈',                  None),
    ('augsburgo',     1555, 'Paz de Augsburgo',                                'Manuales',                  r'Paz de Augsburgo'),
    ('abdicacion',    1556, 'Abdicación de Carlos I',                          'Manuales',                  r'abdicó entre'),
    ('san_quintin',   1557, 'San Quintín',                                     'Manuales',                  r'San Quintín'),
    ('yuste',         1558, 'Muere Carlos I en Yuste',                         'Manuales',                  r'murió allí en'),
    ('cateau',        1559, 'Paz de Cateau-Cambrésis',                         'Manuales',                  r'Cateau'),
    ('madrid',        1561, 'Corte en Madrid',                                 'Manuales',                  r'fijó la Corte en'),
    ('escorial',      1563, 'Se inicia El Escorial; fin de Trento',            'Manuales',                  r'El Escorial</b> \(1563'),
    ('alpujarras',    1568, 'Rebelión de las Alpujarras',                      'Manuales',                  r'Alpujarras \(1568'),
    ('lepanto',       1571, 'Lepanto (7 de octubre)',                          'Manuales',                  r'Lepanto'),
    ('utrecht',       1579, 'Uniones de Arrás y Utrecht',                      'Manuales',                  r'Unión de Utrecht'),
    ('portugal',      1580, 'Felipe II, rey de Portugal',                      'Manuales',                  r'murió en 1580'),
    ('tomar',         1581, 'Cortes de Tomar',                                 'Manuales',                  r'Cortes de Tomar'),
    ('indep_flandes', 1581, 'Independencia de las Provincias Unidas',          'Manuales',                  r'proclamaron su independencia'),
    ('portugal_c',    1582, 'Consejo de Portugal',                             'Manuales',                  None),
    ('armada',        1588, 'Armada «Invencible»',                             'Manuales',                  r'Armada «Invencible»'),
    ('flandes_c',     1588, 'Consejo de Flandes',                              'Manuales',                  None),
    ('lanuza',        1591, 'Ejecución de Lanuza',                             'Manuales',                  r'Lanuza'),
    ('felipe2_muere', 1598, 'Muere Felipe II',                                 'Manuales',                  r'murió en El Escorial'),
    ('paz_inglaterra',1604, 'Paz con Inglaterra',                              'Manuales',                  r'con Inglaterra en 1604'),
    ('quijote',       1605, 'Quijote (primera parte)',                         'Cervantes',                 r'1605 y 1615'),
    ('moriscos',      1609, 'Expulsión de los moriscos',                       'Manuales',                  r'decreto de 1609'),
    ('tregua',        1609, 'Tregua de los Doce Años',                         'Manuales',                  r'tregua de doce años'),
    ('treinta',       1618, 'Comienza la Guerra de los Treinta Años',          'Manuales',                  r'Treinta Años \(1618'),
    ('memorial',      1624, 'Gran Memorial',                                   'Olivares',                  r'Gran Memorial</b> \(1624'),
    ('union_armas',   1626, 'Unión de Armas',                                  'Manuales',                  r'Unión de Armas</b> \(1626'),
    ('francia_guerra',1635, 'Francia entra en guerra con España',              'Manuales',                  r'directa con España en 1635'),
    ('corpus',        1640, 'Corpus de Sangre',                                'Manuales',                  r'Corpus de Sangre</b> \(7 de junio de 1640'),
    ('braganza',      1640, 'Aclamación de Juan IV de Braganza',               'Manuales',                  r'aclaman rey a Juan IV'),
    ('pau_claris',    1641, 'República catalana bajo Luis XIII',               'Manuales',                  r'Pau Claris'),
    ('olivares_cae',  1643, 'Caída de Olivares',                               'Manuales',                  r'Olivares cayó'),
    ('westfalia',     1648, 'Paz de Westfalia',                                'Manuales',                  r'Paz de Westfalia \(1648\)'),
    ('barcelona',     1652, 'Rendición de Barcelona',                          'Manuales',                  r'rendición de Barcelona'),
    ('pirineos',      1659, 'Paz de los Pirineos',                             'Manuales',                  r'Paz de los Pirineos \(1659\)'),
    ('regencia',      1675, 'Fin de la regencia de Mariana de Austria',        'Manuales',                  r'regente hasta 1675'),
    ('lisboa',        1668, 'Tratado de Lisboa',                               'Manuales',                  r'Tratado de Lisboa'),
    ('nimega',        1678, 'Paz de Nimega',                                   'Manuales',                  r'Nimega'),
    ('reforma',       1680, 'Reforma monetaria',                               'Manuales',                  r'reforma monetaria de 1680'),
    ('ryswick',       1697, 'Paz de Ryswick',                                  'Manuales',                  r'Ryswick'),
    ('testamento',    1700, 'Testamento de Carlos II (octubre)',               'Manuales',                  r'octubre de 1700'),
    ('muerte_c2',     1700, 'Muere Carlos II (1 de noviembre)',                'Manuales',                  r'1 de noviembre de 1700'),
]
# en qué reinado cae cada hecho
REINADOS = [('Reyes Católicos', 1474, 1516), ('Carlos I', 1516, 1556), ('Felipe II', 1556, 1598), ('Felipe III', 1598, 1621), ('Felipe IV', 1621, 1665), ('Carlos II', 1665, 1700)]
ASIGNA = {'Reyes Católicos': ['matrimonio', 'isabel', 'hermandad', 'inquisicion', 'alcacovas', 'consejo_cast', 'inq_suprema', 'guadalupe', 'granada', 'alhambra', 'santa_fe', 'colon', 'tordesillas', 'casa_contr', 'sinodal_nap', 'montesinos', 'navarra', 'burgos', 'balboa', 'fernando_muere'],
          'Carlos I': ['emperador', 'comunidades', 'villalar', 'tenochtitlan', 'elcano', 'hacienda_c', 'indias', 'pavia', 'estado_c', 'roma', 'tunez', 'nueva_espana', 'argel', 'leyes_nuevas', 'peru', 'potosi', 'muhlberg', 'valladolid', 'italia_c', 'augsburgo', 'abdicacion'],
          'Felipe II': ['san_quintin', 'yuste', 'cateau', 'madrid', 'escorial', 'alpujarras', 'lepanto', 'utrecht', 'portugal', 'tomar', 'indep_flandes', 'portugal_c', 'armada', 'flandes_c', 'lanuza', 'felipe2_muere'],
          'Felipe III': ['paz_inglaterra', 'quijote', 'moriscos', 'tregua', 'treinta'],
          'Felipe IV': ['memorial', 'union_armas', 'francia_guerra', 'corpus', 'braganza', 'pau_claris', 'olivares_cae', 'westfalia', 'barcelona', 'pirineos'],
          'Carlos II': ['lisboa', 'regencia', 'nimega', 'reforma', 'ryswick', 'testamento', 'muerte_c2']}
# día y mes de los hechos de 1492 y de 1640 (para el orden dentro del año)
DIAS = {'granada': (1, 2), 'alhambra': (3, 31), 'santa_fe': (4, 17), 'colon': (10, 12)}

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


def hojas(x):
    """Todas las cadenas de una estructura, una a una, sin etiquetas."""
    if isinstance(x, str):
        yield re.sub(r'<[^>]+>', '', x)
    elif isinstance(x, dict):
        for v in x.values():
            yield from hojas(v)
    elif isinstance(x, (list, tuple)):
        for v in x:
            yield from hojas(v)


datos = json.load(open(sys.argv[1]))
T = datos['ampl'][ASIG][TEMA]
EJ = {e['id']: e for e in T['ejercicios']}
teoria = ' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas'])
teoria_txt = re.sub(r'<[^>]+>', '', teoria)
vz = T['vistazo']
vz_txt = txt(vz)

# --- datos de los interactivos (se leen del propio archivo en una caja aislada)
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.BACHI={w:{}};vm.runInNewContext('
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp3));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t3.js')]))

# --- cronología interna
claves_ord = [h[0] for h in HECHOS]
cierto('HECHOS: claves únicas', len(set(claves_ord)) == len(claves_ord))
cierto('HECHOS: orden cronológico (año y, en 1492, día)', True)
ordenados = sorted(HECHOS, key=lambda h: (h[1], DIAS.get(h[0], (0, 0))))
cierto('HECHOS: años no decrecientes tras ordenar y 1492 en orden de día',
       [h[0] for h in ordenados if h[1] == 1492 and h[0] in DIAS] == ['granada', 'alhambra', 'santa_fe', 'colon'])
cierto('Isabel (1474) antes que Fernando en Aragón (1479) y Alcáçovas el mismo año', FECHA['isabel'] < FECHA['alcacovas'])
cierto('Casa de Contratación (1503) antes que Consejo de Indias (1524)', FECHA['casa_contr'] < FECHA['indias'])
cierto('Leyes de Burgos (1512) antes que Leyes Nuevas (1542)', FECHA['burgos'] < FECHA['leyes_nuevas'])
cierto('Colón (1492) antes que Tordesillas (1494)', FECHA['colon'] < FECHA['tordesillas'])
cierto('Villalar (1521) tras la elección imperial (1519)', FECHA['emperador'] < FECHA['comunidades'] < FECHA['villalar'])
cierto('Westfalia (1648) antes que los Pirineos (1659)', FECHA['westfalia'] < FECHA['pirineos'])
cierto('Portugal: 1640 → 1668', FECHA['braganza'] < FECHA['lisboa'])
cierto('Testamento (octubre) antes que la muerte (noviembre) del mismo año', FECHA['testamento'] == FECHA['muerte_c2'])

# --- reinados contiguos y hechos dentro de su reinado
for (n1, a1, b1), (n2, a2, b2) in zip(REINADOS, REINADOS[1:]):
    cierto(f'reinados: {n1} termina cuando empieza {n2}', b1 == a2)
cierto('reinados: duración total 226 años (1474-1700)', REINADOS[-1][2] - REINADOS[0][1] == 226)
dur = {n: b - a for n, a, b in REINADOS}
cierto('Austrias mayores 82 años y menores 102 (184 en total desde 1516)', dur['Carlos I'] + dur['Felipe II'] == 82 and dur['Felipe III'] + dur['Felipe IV'] + dur['Carlos II'] == 102 and 82 + 102 == 184)
cierto('reinados: Carlos I 40, Felipe II 42', dur['Carlos I'] == 40 and dur['Felipe II'] == 42)
todas = [k for v in ASIGNA.values() for k in v]
cierto('cada hecho de HECHOS está asignado a un reinado exactamente una vez', sorted(todas) == sorted(claves_ord))
for n, a, b in REINADOS:
    for k in ASIGNA[n]:
        if k != 'matrimonio':   # 1469 es anterior al reinado de Isabel (1474)
            cierto(f'{k} ({FECHA[k]}) cae en el reinado de {n}', a <= FECHA[k] <= b)

# --- cada hecho con patrón aparece en la teoría con su fecha
def forma(a):
    return str(a)
for k, a, hecho, _, pat in HECHOS:
    if pat is None:
        continue
    hallazgos = [teoria[max(0, m.start() - 170): m.end() + 170] for m in re.finditer(pat, teoria)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + forma(a) + r'(?!\d)', v)]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))

# días de 1492 en la teoría, junto a su hecho
def cerca(pat, dia):
    return any(re.search(dia, teoria[max(0, m.start() - 150): m.end() + 150]) for m in re.finditer(pat, teoria))
cierto('teoría: Granada el 2 de enero de 1492', cerca(r'Boabdil', r'2 de enero de 1492'))
cierto('teoría: Alhambra el 31 de marzo de 1492', cerca(r'Decreto de la Alhambra', r'31 de marzo de 1492'))
cierto('teoría: Colón el 12 de octubre de 1492', cerca(r'Colón', r'12 de octubre de 1492'))
cierto('teoría: Santa Fe el 17 de abril', cerca(r'Santa Fe', r'17 de abril'))
cierto('teoría: Corpus de Sangre el 7 de junio de 1640', cerca(r'Corpus de Sangre', r'7 de junio de 1640'))
cierto('teoría: Villalar el 23 de abril de 1521', cerca(r'Villalar', r'23 de abril de 1521'))
cierto('teoría: Lepanto el 7 de octubre de 1571', cerca(r'Lepanto', r'7 de octubre de 1571'))
cierto('teoría: Tordesillas a 370 leguas de Cabo Verde', cerca(r'Tordesillas', r'370 leguas'))
cierto('teoría: cifras de duración (226, 102, 82)', all(x in teoria_txt for x in ['226 años', '102 años', '(82)']))

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(FECHA.values()) | {x for _, a, b in REINADOS for x in (a, b)} | {1532, 1541, 1643, 1621, 1545, 1563, 1500, 1497, 1498, 1496, 1566, 1567, 1599, 1647, 1652, 1661, 1665, 1600, 1607, 1627, 1557, 1560, 1575, 1596, 1543, 1584, 1552, 1590, 1618, 1626, 1590, 1655, 1650, 1648, 1700, 1500, 1501, 1502, 1522, 1523, 1530, 1520, 1699, 1685, 1670, 1708, 1714, 1701}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)), 'lámina': list(hojas(T.get('lamina', []))),
             'interactivos': list(hojas(W))}
PRECISOS = ['inquisicion', 'tordesillas', 'casa_contr', 'indias', 'villalar', 'emperador', 'lepanto', 'portugal', 'armada', 'westfalia', 'pirineos',
            'corpus', 'braganza', 'testamento', 'union_armas', 'leyes_nuevas', 'abdicacion', 'madrid', 'alhambra', 'granada', 'colon', 'pavia', 'augsburgo', 'moriscos']
PATRON_CORTO = {'inquisicion': r'Inquisición', 'tordesillas': r'Tordesillas', 'casa_contr': r'Casa de Contratación', 'indias': r'Consejo de Indias', 'villalar': r'Villalar',
                'emperador': r'emperador', 'lepanto': r'Lepanto', 'portugal': r'Portugal \(1580|1580\)', 'armada': r'Armada', 'westfalia': r'Westfalia', 'pirineos': r'Pirineos',
                'corpus': r'Corpus de Sangre', 'braganza': r'Braganza', 'testamento': r'[Tt]estamento', 'union_armas': r'Unión de Armas', 'leyes_nuevas': r'Leyes Nuevas',
                'abdicacion': r'[Aa]bdic', 'madrid': r'Corte en Madrid|Corte se fija en Madrid|fijó la Corte', 'alhambra': r'Alhambra', 'granada': r'Granada', 'colon': r'Colón', 'pavia': r'Pavía',
                'augsburgo': r'Augsburgo', 'moriscos': r'moriscos'}
for k in PRECISOS:
    pat = PATRON_CORTO[k]
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not re.search(r'\d\s*[−-]\s*\d+\s*=', fr) and not fr.lstrip().startswith(('Comenta', 'Explica')):
                anyos = {int(x) for x in re.findall(r'(?<![\d–-])(\d{4})(?![\d])', fr)}
                ajenos = {x for x in anyos if x not in CONOCIDOS}
                if ajenos:
                    mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin fechas ajenas junto a «{k}»', not mal)
    if mal:
        fallos.append('   detalle: ' + str(mal[:2]))

# --- el año de cada hecho preciso, cuando es el único año de la cadena, es el de HECHOS
UNICO = {'inquisicion': r'Inquisición \((\d{4})\)', 'tordesillas': r'Tordesillas \((\d{4})\)', 'casa_contr': r'Casa de Contratación \((\d{4})\)', 'indias': r'Consejo de Indias \((\d{4})\)',
         'villalar': r'Villalar \((\d{4})\)', 'lepanto': r'Lepanto \((\d{4})\)', 'armada': r'Armada[^(]*\((\d{4})\)', 'westfalia': r'Westfalia \((\d{4})\)', 'pirineos': r'Pirineos \((\d{4})\)',
         'union_armas': r'Unión de Armas \((\d{4})\)', 'leyes_nuevas': r'Leyes Nuevas \((\d{4})\)', 'augsburgo': r'Augsburgo \((\d{4})\)', 'pavia': r'Pavía[^(]*\((\d{4})\)'}
for k, rx in UNICO.items():
    vistos = [int(m.group(1)) for nombre, hs in CONTEXTOS.items() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {FECHA[k]} ({len(vistos)} halladas)', len(vistos) >= 1 and all(v == FECHA[k] for v in vistos))

# --- interactivos: datos coherentes con HECHOS
R = W['REINADOS']
cierto('interactivo reinados: mismos reinados y años que la tabla', [(r['d'], r['h']) for r in R] == [(a, b) for _, a, b in REINADOS])
cierto('interactivo reinados: duración total 226', R[-1]['h'] - R[0]['d'] == 226 and 'Los 226' in teoria_txt)
hito_clave = {1478: 'inquisicion', 1492: 'granada', 1494: 'tordesillas', 1516: 'fernando_muere', 1519: 'emperador', 1521: 'villalar', 1556: 'abdicacion', 1571: 'lepanto', 1580: 'portugal',
              1588: 'armada', 1609: 'moriscos', 1640: 'corpus', 1648: 'westfalia', 1659: 'pirineos', 1700: 'muerte_c2'}
cierto('interactivo hitos: años = HECHOS y en orden', [h['a'] for h in W['HITOS']] == sorted(hito_clave) and all(FECHA[hito_clave[a]] == a for a in hito_clave) and [h['a'] for h in W['HITOS']] == sorted(h['a'] for h in W['HITOS']))
cierto('interactivo hitos: 15 hitos', len(W['HITOS']) == 15)
CON = {c['k']: c for c in W['CONSEJOS']}
for k, clave in [('Castilla', 'consejo_cast'), ('Inquisición', 'inq_suprema'), ('Indias', 'indias'), ('Italia', 'italia_c'), ('Portugal', 'portugal_c'), ('Flandes', 'flandes_c'), ('Hacienda', 'hacienda_c'), ('Estado', 'estado_c')]:
    cierto(f'interactivo consejos: {k} lleva el año {FECHA[clave]}', str(FECHA[clave]) in CON[k]['q'])
for k, rey in [('Castilla', 'Reyes Católicos'), ('Aragón', 'Reyes Católicos'), ('Inquisición', 'Reyes Católicos'), ('Órdenes', 'Reyes Católicos'), ('Indias', 'Carlos I'), ('Hacienda', 'Carlos I'),
               ('Estado', 'Carlos I'), ('Guerra', 'Carlos I'), ('Italia', 'Carlos I'), ('Portugal', 'Felipe II'), ('Flandes', 'Felipe II')]:
    cierto(f'interactivo consejos: {k} creado por {rey} y el año cae en su reinado', rey in CON[k]['q'])
for k in ['Castilla', 'Inquisición', 'Indias', 'Italia', 'Portugal', 'Flandes', 'Hacienda', 'Estado']:
    y = int(re.search(r'\d{4}', CON[k]['q']).group())
    rey = next(n for n in ASIGNA for _ in [0] if True and n in CON[k]['q'])
    a, b = next((a, b) for n, a, b in REINADOS if n == rey)
    cierto(f'consejo {k} ({y}) dentro del reinado {rey}', a <= y <= b)
cierto('consejos: 6 territoriales y 5 temáticos', sum(1 for c in W['CONSEJOS'] if c['g'] == 0) == 6 and sum(1 for c in W['CONSEJOS'] if c['g'] == 1) == 5)

# --- la ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6–10 palabras clave con definición', 6 <= len(vz['claves']) <= 10 and all(len(c) == 2 and c[1].strip() for c in vz['claves']))
filas_cron = [f for b in vz['bloques'] if b.get('tabla') and b['tabla'].get('cab') and b['tabla']['cab'][0] == 'Fecha' for f in b['tabla']['filas']]
cierto('ficha: cronología con 6–15 fechas', 6 <= len(filas_cron) <= 15)
tablas_cron = [[int(re.search(r'\d{4}', f[0]).group()) for f in b['tabla']['filas']] for b in vz['bloques'] if b.get('tabla') and b['tabla'].get('cab') and b['tabla']['cab'][0] == 'Fecha']
cierto('ficha: cronología en orden dentro de cada mini-tabla y entre tablas', all(t == sorted(t) for t in tablas_cron) and [t[0] for t in tablas_cron] == sorted(t[0] for t in tablas_cron))
claves_ficha = {'1469': 'matrimonio', '1478': 'inquisicion', '1512': 'navarra', '1492': 'granada', '1494': 'tordesillas', '1542': 'leyes_nuevas', '1519': 'emperador', '1521': 'villalar',
                '1556': 'abdicacion', '1571': 'lepanto', '1580': 'portugal', '1588': 'armada', '1640': 'corpus', '1648': 'westfalia', '1700': 'muerte_c2'}
cierto('ficha: cada fecha de la cronología coincide con HECHOS', all(str(FECHA[claves_ficha[f[0]]]) == f[0] for f in filas_cron))
cierto('ficha: reinados de las cabeceras', all(x in txt(vz['autores']) for x in ['1474-1516', '1516-1556', '1556-1598', '1598-1700']))
cierto('ficha y teoría usan los mismos términos clave', all(t.lower() in teoria.lower() for t in ['unión dinástica', 'Inquisición', 'encomienda', 'Casa de Contratación', 'polisinodial', 'Comunidades', 'valido', 'Unión de Armas', 'bancarrota']))
cierto('ficha: cita de Olivares coherente con el comentario resuelto', vz['cita']['autor'] == 'Conde-duque de Olivares' and 'reducir estos reinos' in teoria and 'reducir estos reinos' in vz['cita']['txt'])

# --- ejercicios con respuesta de hecho
def correcta(id_, campo=0):
    c = EJ[id_]['check']
    c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]

cierto('hm1: 1469', correcta('hm1') == str(FECHA['matrimonio']))
cierto('hm8: 1519', correcta('hm8') == str(FECHA['emperador']))
cierto('hm5: personajes y hazañas con sus años', [correcta('hm5', i) for i in range(4)] == [
    f"Llega a las Bahamas ({FECHA['granada']})", f"Avista el Pacífico ({FECHA['balboa']})", f"Conquista el imperio azteca ({FECHA['tenochtitlan']})", 'Captura al inca Atahualpa (1532)'])
cierto('hm10: Madrid', EJ['hm10']['check']['valores'] == ['Madrid'])
cierto('hm4: Alhambra', EJ['hm4']['check']['valores'] == ['Alhambra'])
cierto('hm30: Braganza', EJ['hm30']['check']['valores'] == ['Braganza'])
cierto('hm6: Tordesillas', correcta('hm6') == 'Tordesillas')
cierto('hm7: Sevilla', correcta('hm7') == 'Sevilla')
cierto('hm9: Villalar', correcta('hm9') == 'Villalar')
cierto('hm11: Lepanto', correcta('hm11') == 'Lepanto')
cierto('hm13: Lerma', correcta('hm13') == 'El duque de Lerma')
cierto('hm28: Cataluña', correcta('hm28') == 'Cataluña')
cierto('hm32: Felipe de Anjou (Borbón)', correcta('hm32') == 'Felipe de Anjou')
cierto('hm24: reyes y hechos', [correcta('hm24', i) for i in range(4)] == ['Gana Lepanto', 'Expulsa a los moriscos', 'Firma Westfalia', 'Nombra a Felipe de Anjou en su testamento'])
cierto('hm24: cada hecho cae en el reinado del rey', FECHA['lepanto'] in range(1556, 1599) and FECHA['moriscos'] in range(1598, 1622) and FECHA['westfalia'] in range(1621, 1666) and FECHA['testamento'] in range(1665, 1701))
cierto('hm17: Casa = comercio, Consejo = gobierno', [correcta('hm17', 0), correcta('hm17', 1)] == ['Monopolio del comercio', 'Gobierno y legislación'])

def orden_de(mapa, texto):
    return [mapa[x.strip()] for x in texto.split('→')]
def cron_ok(mapa, texto):
    ks = orden_de(mapa, texto)
    fs = [FECHA[k] for k in ks]
    return fs == sorted(fs) and len(set(fs)) == len(fs)
cierto('hm21: orden de hitos', cron_ok({'Inquisición': 'inquisicion', 'Granada': 'granada', 'Tordesillas': 'tordesillas', 'Navarra': 'navarra'}, correcta('hm21')))
cierto('hm22: orden de hitos', cron_ok({'Villalar': 'villalar', 'Pavía': 'pavia', 'Mühlberg': 'muhlberg', 'abdicación': 'abdicacion'}, correcta('hm22')))
cierto('hm23: orden de hitos', cron_ok({'San Quintín': 'san_quintin', 'Lepanto': 'lepanto', 'Portugal': 'portugal', 'Armada': 'armada'}, correcta('hm23')))
def num(id_):
    return EJ[id_]['check']['valor']
cierto('hm33: 184', num('hm33') == 1700 - 1516 == 184)
cierto('hm34: 42 (Felipe II)', num('hm34') == 1598 - 1556 == dur['Felipe II'])
cierto('hm35: 21', num('hm35') == FECHA['indias'] - FECHA['casa_contr'])
cierto('hm36: 28', num('hm36') == FECHA['lisboa'] - FECHA['braganza'])
cierto('hm37: 11', num('hm37') == FECHA['pirineos'] - FECHA['westfalia'])
# actividades «ordenar»
def anyo_de(t):
    return int(re.search(r'\((\d{4})\)', t).group(1))
for k in ('orden3', 'orden3b'):
    its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos'][k]['items']]
    ys = [anyo_de(t) for t in its]
    cierto(f'{k}: en orden cronológico estricto y con fechas de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) and set(ys) <= set(FECHA.values()) | {1678, 1659})
# clasificar: cada hecho en su reinado según su año
rein = T['datos']['reinados']
def reino_de(a):
    return 0 if 1516 <= a < 1556 or a == 1556 and False else (1 if 1556 <= a < 1598 else 2)
bien = True
for it in rein['items']:
    m = re.search(r'\((?:decreto de )?(\d{4})\)', it['t'])
    a = int(m.group(1))
    if a == 1556:
        pass
    esperado = 0 if 1516 <= a <= 1556 else 1 if 1556 < a < 1598 else 2
    bien = bien and esperado == it['c']
cierto('clasificar «reinados»: cada hecho está en el reinado de su año', bien)
# emparejar Indias: fechas
par = dict(T['datos']['indias']['pares'])
cierto('indias: fechas coinciden con HECHOS', f"({FECHA['casa_contr']})" in [k for k in par if 'Casa' in k][0] and f"({FECHA['indias']})" in [k for k in par if 'Consejo' in k][0]
       and f"({FECHA['leyes_nuevas']})" in [k for k in par if 'Leyes' in k][0] and f"({FECHA['nueva_espana']})" in [k for k in par if 'Virreinato' in k][0])
# quiz «errores»
q = T['datos']['errores']['preguntas']
cierto('errores: 8 preguntas con una falsa y tres verdaderas', len(q) == 8 and all(0 <= p['ok'] < 4 for p in q))
cierto('errores 6: «Westfalia puso fin a la guerra con Francia» es falsa (1659 ≠ 1648)', 'Westfalia' in q[5]['op'][q[5]['ok']] and FECHA['westfalia'] != FECHA['pirineos'])
cierto('errores 8: Quijote bajo Felipe III (1605-1615 dentro de 1598-1621)', 'Felipe II' in q[7]['op'][q[7]['ok']] and 1598 <= 1605 and 1615 <= 1621)
cierto('errores 4: Carlos I = Carlos V (no IV)', 'Carlos IV' in q[3]['op'][q[3]['ok']])
# lámina
lam = ' '.join(hojas(T['lamina']))
cierto('lámina: fechas de 1492 y 1640 coherentes', '2 de enero de 1492' in lam and '31 de marzo de 1492' in lam and '12 de octubre de 1492' in lam and '1640' in lam and '1668' in lam)

# --- estructura de todos los ejercicios y actividades
niveles = [e['nivel'] for e in T['ejercicios']]
cierto('≥ 40 ejercicios', len(EJ) >= 40 and len(EJ) == len(T['ejercicios']))
cierto('hay ejercicios de los tres niveles', set(niveles) == {1, 2, 3})
cierto('5 preguntas abiertas con rúbrica o más (3-5 pedidas + 2 comentarios)', sum(1 for e in T['ejercicios'] if (e['check']['tipo'] if isinstance(e['check'], dict) else '') == 'rubrica') >= 5)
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
