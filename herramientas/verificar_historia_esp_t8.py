#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 8 (transformaciones económicas y sociales del siglo XIX).
Fechas en la tabla HECHOS y cifras aproximadas en CIFRAS (no se comparte código con la web).
Comprueba: cada hecho aparece en la teoría con su fecha; ninguna cadena (ficha, ejercicios, actividades, láminas,
interactivos) trae fechas ajenas junto a un hecho conocido; orden de los «ordenar»; reinados contiguos; cifras y
aritmética de los ejercicios numéricos; clasificaciones; una única respuesta correcta por ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl8.json
      python3 herramientas/verificar_historia_esp_t8.py /tmp/ampl8.json
      python3 herramientas/verificar_historia_esp_t8.py --hechos      (imprime HECHOS y CIFRAS en JSON)
"""
import json, os, re, subprocess, sys, math

ASIG, TEMA = 'historia_esp', 't8'

# (clave, año, hecho, nota de fuente, patrón en la teoría sin etiquetas, tipo: 'doc' = a la vista en la teoría)
HECHOS = [
    ('godoy',        1798, 'Desamortización de Godoy',                       'Manuales',            r'desamortización[^.]{0,40}1798|<GODOY>'),
    ('alcoy',        1821, 'Ludismo en Alcoy',                               'Manuales',            r'Alcoy \(1821\)|Alcoy 1821'),
    ('bonaplata',    1832, 'Fábrica de vapor Bonaplata en Barcelona',        'Manuales',            r'Bonaplata[^.]{0,60}1832'),
    ('bullanga',     1835, 'Incendio de Bonaplata en la bullanga',           'Manuales',            r'bullanga de 1835'),
    ('mendizabal',   1836, 'Decreto desamortizador de Mendizábal (19-feb)',  'Decreto',             r'19 de febrero de 1836'),
    ('diezmo',       1837, 'Supresión del diezmo y de los señoríos',         'Manuales',            r'diezmo\*? \(1837\)|diezmo \(1837\)'),
    ('tejedores',    1840, 'Sociedad de tejedores de Barcelona',             'Manuales',            r'En 1840 se fundó en Barcelona'),
    ('espartero',    1841, 'Desamortización del clero secular',              'Manuales',            r'en 1841 Espartero'),
    ('gremios',      1841, 'Fin de los mayorazgos',                          'Manuales',            r'mayorazgos \(hasta 1841\)'),
    ('subercase',    1844, 'Comisión del ancho de vía (6 pies castellanos)', 'Manuales',            r'en 1844 un ancho de vía'),
    ('mataro',       1848, 'Barcelona-Mataró (28 de octubre)',               'Manuales',            r'28 de octubre de 1848'),
    ('aranjuez',     1851, 'Madrid-Aranjuez',                                'Manuales',            r'Madrid–Aranjuez en 1851'),
    ('concordato',   1851, 'Concordato con la Iglesia',                      'Concordato',          r'Concordato de 1851'),
    ('madoz',        1855, 'Ley de desamortización de Madoz (1 de mayo)',    'Ley',                 r'1 de mayo de 1855'),
    ('ley_ferro',    1855, 'Ley General de Ferrocarriles (3 de junio)',      'Ley',                 r'3 de junio de 1855'),
    ('huelga',       1855, 'Primera huelga general (julio)',                 'Manuales',            r'julio de 1855 hubo'),
    ('bancos',       1856, 'Ley de Bancos de emisión y Sociedades de crédito', 'Ley',               r'Bancos de emisión y Sociedades de crédito de 1856'),
    ('bde',          1856, 'Banco de San Fernando pasa a llamarse Banco de España', 'Manuales',     r'Banco de España en 1856'),
    ('bilbao',       1857, 'Banco de Bilbao',                                'Manuales',            r'Banco de Bilbao, 1857|el de Bilbao en 1857'),
    ('canal',        1858, 'Canal de Isabel II',                             'Manuales',            r'Canal de Isabel II \(1858\)'),
    ('cerda',        1860, 'Ensanches de Barcelona (Cerdà) y Madrid (Castro)', 'Manuales',          r'Cerdà en Barcelona, 1860'),
    ('crisis1866',   1866, 'Crisis financiera y ferroviaria',                'Manuales',            r'crisis de 1866'),
    ('aut_ait',      1864, 'Fundación de la AIT en Londres',                 'Manuales',            r'Londres en 1864'),
    ('peseta',       1868, 'Creación de la peseta (octubre)',                'Decreto',             r'octubre de 1868'),
    ('minas',        1868, 'Ley de Minas',                                   'Ley',                 r'Ley de Minas de 1868'),
    ('fanelli',      1868, 'Llegada de Fanelli y la AIT',                    'Manuales',            r'finales de ese año llegó a España|La AIT y Fanelli \(1868\)'),
    ('figuerola',    1869, 'Arancel Figuerola',                              'Decreto',             r'Arancel Figuerola \(1869\)'),
    ('fre',          1870, 'Federación Regional Española',                   'Manuales',            r'En 1870 se fundó la Federación Regional Española'),
    ('benot',        1873, 'Ley Benot',                                      'Ley',                 r'Ley Benot \(1873\)'),
    ('riotinto',     1873, 'Venta de Riotinto a la Rio Tinto Company',       'Manuales',            r'en 1873 el Estado vendió'),
    ('emision',      1874, 'Monopolio de emisión del Banco de España',       'Decreto',             r'desde 1874 tuvo el monopolio'),
    ('psoe',         1879, 'Fundación del PSOE (2 de mayo)',                 'Manuales',            r'2 de mayo de 1879'),
    ('filoxera',     1878, 'Llegada de la filoxera a España',                'Manuales',            r'llegada a España en 1878'),
    ('ftre',         1881, 'FTRE y legalización de asociaciones',            'Manuales',            r'1881\. Con el gobierno liberal'),
    ('reformas',     1883, 'Comisión de Reformas Sociales',                  'Manuales',            r'Comisión de Reformas Sociales \(1883\)'),
    ('mano_negra',   1883, 'Mano Negra',                                     'Manuales',            r'Mano Negra», 1883|Mano Negra, 1883'),
    ('asociaciones', 1887, 'Ley de Asociaciones',                            'Ley',                 r'1887\. La Ley de Asociaciones'),
    ('ugt',          1888, 'Fundación de la UGT (12 de agosto)',             'Manuales',            r'12 de agosto de 1888'),
    ('tiros',        1888, 'Año de los tiros en Riotinto',                   'Manuales',            r'febrero de 1888'),
    ('primero_mayo', 1890, 'Primer 1 de mayo y sufragio universal masculino', 'Manuales',           r'1890\. Se celebra por primera vez el 1 de mayo'),
    ('canovas',      1891, 'Arancel Cánovas',                                'Ley',                 r'Arancel Cánovas \(1891\)'),
    ('dato',         1900, 'Ley de accidentes de trabajo',                   'Ley',                 r'Ley de accidentes de trabajo \(1900\)'),
    ('altos_hornos', 1902, 'Altos Hornos de Vizcaya',                        'Manuales',            r'en 1902, la fusión'),
    ('habana',       1837, 'Ferrocarril La Habana-Güines',                   'Manuales',            r'La Habana–Güines \(1837\)'),
    ('ayacucho',     1824, 'Ayacucho (pérdida del mercado americano)',       'Manuales',            r'Ayacucho \(1824\)'),
    ('censo1797',    1797, 'Censo de Godoy',                                 'INE',                 r'1797'),
    ('censo1857',    1857, 'Primer censo moderno',                           'INE',                 r'1857'),
    ('censo1900',    1900, 'Censo de 1900',                                  'INE',                 r'1900'),
]
# (año de inicio, año final) de cada reinado o etapa política; contiguas
ETAPAS = [('Isabel II', 1833, 1868), ('Sexenio', 1868, 1874), ('Restauración', 1874, 1900)]
ASIGNA = {'Isabel II': ['mendizabal', 'diezmo', 'tejedores', 'espartero', 'gremios', 'subercase', 'mataro', 'aranjuez', 'concordato', 'madoz', 'ley_ferro', 'huelga', 'bancos', 'bde', 'bilbao', 'canal', 'cerda', 'crisis1866', 'aut_ait', 'bonaplata', 'bullanga', 'habana', 'alcoy', 'ayacucho', 'godoy', 'censo1797', 'censo1857'],
          'Sexenio': ['peseta', 'minas', 'fanelli', 'figuerola', 'fre', 'benot', 'riotinto'],
          'Restauración': ['emision', 'psoe', 'filoxera', 'ftre', 'reformas', 'mano_negra', 'asociaciones', 'ugt', 'tiros', 'primero_mayo', 'canovas', 'dato', 'censo1900', 'altos_hornos']}
# hechos que quedan fuera de las etapas (antes o después) y no se comprueban contra ellas
FUERA = {'godoy', 'censo1797', 'alcoy', 'ayacucho', 'habana', 'bonaplata', 'bullanga', 'altos_hornos', 'dato', 'censo1900'}

# cifras aproximadas del tema (fuentes: censos del INE y bibliografía; redondeadas)
CIFRAS = {
    'poblacion': {1797: 10.5, 1857: 15.5, 1900: 18.6},     # millones
    'ferrocarril': {1848: 28, 1855: 475, 1866: 5000, 1900: 13000},   # km
    'madrid': {1857: 280000, 1900: 540000},
    'ancho_iberico_m': 1.668, 'ancho_europeo_m': 1.435,
}

if '--hechos' in sys.argv:
    print(json.dumps({'hechos': [{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS if not h[0].startswith('censo')],
                      'cifras_aproximadas': {k: {str(a): b for a, b in v.items()} if isinstance(v, dict) else v for k, v in CIFRAS.items()}}, ensure_ascii=False, indent=1))
    sys.exit(0)

ok, fallos = 0, []
def cierto(nombre, cond):
    global ok
    if cond: ok += 1
    else: fallos.append(nombre)

FECHA = {h[0]: h[1] for h in HECHOS}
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
vz = T['vistazo']
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.BACHI={w:{}};vm.runInNewContext('
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp8));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t8.js')]))

# --- cronología interna
cierto('HECHOS: claves únicas', len({h[0] for h in HECHOS}) == len(HECHOS))
for (n, a, b), (n2, a2, b2) in zip(ETAPAS, ETAPAS[1:]):
    cierto(f'etapas contiguas: {n} termina cuando empieza {n2}', b == a2)
cierto('Isabel II reina 35 años en el esquema (1833-1868); Sexenio 6; Restauración 26 hasta 1900',
       [b - a for _, a, b in ETAPAS] == [35, 6, 26])
for n, a, b in ETAPAS:
    for k in ASIGNA[n]:
        if k in FUERA: continue
        cierto(f'{k} ({FECHA[k]}) cae en la etapa {n} ({a}-{b})', a <= FECHA[k] <= b)
asignados = {k for ks in ASIGNA.values() for k in ks}
cierto('todos los hechos están asignados a una etapa', asignados == set(FECHA))
cierto('Mendizábal antecede a Madoz en 19 años', FECHA['madoz'] - FECHA['mendizabal'] == 19)
cierto('la Ley de Ferrocarriles y Madoz son del mismo año (Bienio Progresista)', FECHA['madoz'] == FECHA['ley_ferro'] == 1855)
cierto('peseta, Ley de Minas y Fanelli: 1868', FECHA['peseta'] == FECHA['minas'] == FECHA['fanelli'] == 1868)
cierto('arancel Figuerola (Sexenio) antes del arancel Cánovas (Restauración)', FECHA['figuerola'] < FECHA['canovas'] and 1868 <= FECHA['figuerola'] <= 1874 <= FECHA['canovas'])
cierto('PSOE (1879) antes de UGT (1888): 9 años', FECHA['ugt'] - FECHA['psoe'] == 9)

# --- cada hecho aparece en la teoría con su fecha
for k, a, hecho, _, pat in HECHOS:
    if k.startswith('censo') or k == 'godoy':
        continue
    hallazgos = [teoria_txt[max(0, m.start() - 200): m.end() + 200] for m in re.finditer(pat, teoria_txt)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + str(a) + r'(?!\d)', v)]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))
cierto('teoría: Godoy 1798', bool(re.search(r'Godoy[^.]{0,200}1798', teoria_txt)))
cierto('teoría: 1,668 m y 1,435 m y diferencia coherente', '1,668 m' in teoria_txt and '1,435 m' in teoria_txt and round((CIFRAS['ancho_iberico_m'] - CIFRAS['ancho_europeo_m']) * 1000) == 233 and '233 mm' in teoria_txt)
cierto('teoría: red de 475 km, 5.000 y 13.000', all(x in teoria_txt for x in ('475 km', '5.000', '13.000')))
cierto('teoría: Barcelona-Mataró 28 km y Madrid-Aranjuez 49 km', '(28 km)' in teoria_txt and '(49 km)' in teoria_txt)
cierto('teoría: población 10,5 / 15,5 / 18,6 millones', all(x in teoria_txt for x in ('10,5', '15,5', '18,6')))

# --- cifras: crecimiento de la población y del ferrocarril
P, F, M = CIFRAS['poblacion'], CIFRAS['ferrocarril'], CIFRAS['madrid']
crec = round(100 * (P[1900] - P[1797]) / P[1797])
cierto('población 1797-1900: +77 % (texto)', crec == 77 and '77 %' in teoria_txt)
tasa = (P[1900] / P[1797]) ** (1 / (1900 - 1797)) - 1
cierto('población: ritmo anual ≈ 0,55 % (el texto dice «poco más de un 0,5 % anual»)', 0.005 < tasa < 0.006 and 'poco más de un 0,5 % anual' in teoria_txt)
cierto('Madrid ≈ 280.000 (1857) y ≈ 540.000 (1900) en el texto', M[1857] == 280000 and M[1900] == 540000 and '280.000' in teoria_txt and '540.000' in teoria_txt)
cierto('ferrocarril 1866→1900: ×2,6', round(F[1900] / F[1866], 1) == 2.6)
cierto('ferrocarril 1855→1866: ×10,5', round(F[1866] / F[1855], 1) == 10.5)
km_ano = {(a, b): (F[b] - F[a]) / (b - a) for a, b in [(1848, 1855), (1855, 1866), (1866, 1900)]}
cierto('km añadidos por año: 64, 411 y 235', [round(v) for v in km_ano.values()] == [64, 411, 235] and max(km_ano, key=km_ano.get) == (1855, 1866))

cierto('teoría (comentario de gráfica): km por año ≈ 64, 411 y 235 y ×10,5 y ×2,6', all(x in teoria_txt for x in ('≈ 64', '≈ 411', '≈ 235', '10,5', '2,6')))

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(FECHA.values()) | {x for _, a, b in ETAPAS for x in (a, b)} | {1760, 1812, 1815, 1833, 1840, 1864, 1870, 1874, 1885, 1902, 2002, 1830, 1829, 1898, 1789, 1713, 1844, 1820}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'interactivos': list(hojas(W)), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'mendizabal': r'Mendizábal', 'madoz': r'Madoz', 'ley_ferro': r'Ley General de Ferrocarriles', 'mataro': r'Mataró', 'aranjuez': r'Aranjuez',
            'peseta': r'peseta', 'minas': r'Ley de Minas', 'fanelli': r'Fanelli', 'figuerola': r'Figuerola', 'canovas': r'Cánovas', 'psoe': r'PSOE',
            'ugt': r'UGT', 'fre': r'FRE|Federación Regional', 'ftre': r'FTRE', 'bonaplata': r'Bonaplata', 'riotinto': r'Rio Tinto|Riotinto', 'concordato': r'Concordato',
            'huelga': r'huelga general', 'crisis1866': r'Crisis (financiera|de 1866)|crisis de 1866', 'tejedores': r'tejedores'}
for k, pat in PRECISOS.items():
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not fr.lstrip().startswith(('Comenta', 'Explica')):
                anyos = {int(x) for x in re.findall(r'(?<![\d–.,-])(\d{4})(?![\d])', fr)}
                ajenos = {x for x in anyos if x not in CONOCIDOS}
                if ajenos: mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin fechas ajenas junto a «{k}»', not mal)
    if mal: fallos.append('   detalle: ' + str(mal[:2]))

UNICO = {'mendizabal': r'Mendizábal \((\d{4})\)', 'madoz': r'Madoz \((\d{4})\)', 'peseta': r'[Pp]eseta \((\d{4})\)', 'psoe': r'PSOE \((\d{4})\)', 'ugt': r'UGT \((\d{4})\)',
         'figuerola': r'Figuerola \((\d{4})\)', 'canovas': r'Cánovas \((\d{4})\)', 'fre': r'FRE \((\d{4})\)', 'ftre': r'FTRE \((\d{4})\)', 'mataro': r'Barcelona-Mataró \((\d{4})\)',
         'ley_ferro': r'Ley General de Ferrocarriles \((\d{4})\)', 'minas': r'Ley de Minas \((\d{4})\)', 'fanelli': r'Fanelli \((\d{4})\)', 'concordato': r'Concordato de (\d{4})',
         'riotinto': r'Rio Tinto Company \((\d{4})\)', 'bonaplata': r'Bonaplata \((\d{4})\)'}
for k, rx in UNICO.items():
    vistos = [int(m.group(1)) for hs in CONTEXTOS.values() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {FECHA[k]} ({len(vistos)} halladas)', all(v == FECHA[k] for v in vistos))

# --- interactivos
S_, O_ = W['SERIES'], W['OBRERO']
cierto('interactivo: series = CIFRAS', {s['k']: {a: v for a, v in s['p']} for s in S_} == {'Población': CIFRAS['poblacion'], 'Ferrocarril': CIFRAS['ferrocarril'], 'Madrid': CIFRAS['madrid']})
cierto('interactivo: series crecientes y ordenadas', all(s['p'] == sorted(s['p']) and all(s['p'][i][1] < s['p'][i + 1][1] for i in range(len(s['p']) - 1)) for s in S_))
HITO_CLAVE = {'Alcoy: destrucción de máquinas': 'alcoy', 'Barcelona: incendio de la fábrica Bonaplata': 'bullanga', 'Sociedad de tejedores de Barcelona': 'tejedores',
              'Primera huelga general': 'huelga', 'Se funda la AIT en Londres': 'aut_ait', 'Llega Fanelli a Madrid y Barcelona': 'fanelli', 'Federación Regional Española': 'fre',
              'Se funda el PSOE': 'psoe', 'Federación de Trabajadores de la Región Española': 'ftre', 'Ley de Asociaciones': 'asociaciones', 'Se funda la UGT': 'ugt',
              'Primer 1 de mayo y sufragio universal masculino': 'primero_mayo'}
cierto('hitos del interactivo: los de HITO_CLAVE', {h['n'] for h in O_} == set(HITO_CLAVE))
for h in O_:
    cierto(f"hito «{h['n'][:30]}»: año de HECHOS ({FECHA[HITO_CLAVE[h['n']]]})", h['a'] == FECHA[HITO_CLAVE[h['n']]])
cierto('hitos en orden creciente', [h['a'] for h in O_] == sorted(h['a'] for h in O_))
cierto('corrientes: anarquismo = Fanelli, FRE, FTRE; socialismo = PSOE, UGT', {h['n']: h['t'] for h in O_ if h['t'] != 'o'} ==
       {'Llega Fanelli a Madrid y Barcelona': 'a', 'Federación Regional Española': 'a', 'Federación de Trabajadores de la Región Española': 'a', 'Se funda el PSOE': 's', 'Se funda la UGT': 's'})
cierto('modo Pregúntame: al menos 4 años distintos para ofrecer opciones', len({h['a'] for h in O_}) >= 8)

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: reinados y etapas 1833-1868, 1868-1874, 1874-1900', [a['f'] for a in vz['autores']] == ['1833-1868', '1868-1874', '1874-1900'] and all(f"{a}-{b}" == v['f'] for (n, a, b), v in zip(ETAPAS, vz['autores'])))
fz = ' '.join(hojas(vz))
cierto('ficha: cifras de población coherentes', all(x in fz for x in ('10,5 millones', '15,5 millones', '18,6 millones')))
cierto('ficha: ancho 1,668 m y 1,435 m', '1,668 m' in fz and '1,435 m' in fz)
for b in vz['bloques']:
    t = b.get('tabla')
    cierto(f"ficha: bloque «{b['t']}» con tabla", bool(t) and len(t['filas']) >= 3)
    cierto(f"ficha: bloque «{b['t']}» con frases cortas (≤ 15 palabras, ≤ 3 frases)", len(b['frases']) <= 3 and all(len(f.split()) <= 15 for f in b['frases']))
# la ficha: cada fecha de las tablas de dos columnas «Fecha | Hecho» está en HECHOS con ese hecho
FICHA_MAP = {'Desamortización de Mendizábal': 'mendizabal', 'Concordato con la Iglesia': 'concordato', 'Desamortización de Madoz': 'madoz',
             'Fábrica Bonaplata en Barcelona': 'bonaplata', 'Ley de Minas': 'minas', 'Se vende Riotinto a ingleses': 'riotinto', 'Barcelona-Mataró': 'mataro',
             'Ley General de Ferrocarriles': 'ley_ferro', 'Arancel Figuerola': 'figuerola', 'Arancel Cánovas': 'canovas', 'Llega Fanelli, AIT': 'fanelli',
             'Se funda el PSOE': 'psoe', 'Se funda la UGT': 'ugt'}
vistos = 0
for b in vz['bloques']:
    t = b.get('tabla')
    if t and t['cab'][0] == 'Fecha':
        for f, h in t['filas']:
            cierto(f"ficha: «{h}» ({f}) coincide con HECHOS", h in FICHA_MAP and str(FECHA[FICHA_MAP[h]]) == f)
            vistos += 1
cierto('ficha: hay ≥ 12 fechas en tablas', vistos >= 12)

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
cierto('he2: 1836', correcta('he2') == str(FECHA['mendizabal']))
cierto('he3: 1855', correcta('he3') == str(FECHA['madoz']))
cierto('he6: 1855', EJ['he6']['check']['valores'] == [str(FECHA['ley_ferro'])])
cierto('he11: 1868', EJ['he11']['check']['valores'] == [str(FECHA['fanelli'])])
cierto('he14: 1888', correcta('he14') == str(FECHA['ugt']))
cierto('he15: 1868', correcta('he15') == str(FECHA['peseta']))
cierto('he5: obra de cada protagonista', [correcta('he5', i) for i in range(4)] == ['Desamortización de 1836', 'Desamortización de 1855', 'La peseta (1868)', 'El PSOE (1879)'] and FECHA['peseta'] == 1868 and FECHA['psoe'] == 1879)
cierto('he20: años del ferrocarril', [correcta('he20', i) for i in range(4)] == [str(FECHA[k]) for k in ('mataro', 'aranjuez', 'ley_ferro', 'crisis1866')])
def orden_ok(i, mapa):
    ks = [mapa[x.strip()] for x in correcta(i).split('→')]
    fs = [FECHA[k] for k in ks]
    return fs == sorted(fs) and len(set(fs)) == len(fs) == len(mapa)
cierto('he21: orden 1836→1868→1879→1888', orden_ok('he21', {'Mendizábal': 'mendizabal', 'Fanelli': 'fanelli', 'PSOE': 'psoe', 'UGT': 'ugt'}))
cierto('he22: orden 1855→1868→1891', orden_ok('he22', {'Ley de Ferrocarriles': 'ley_ferro', 'peseta': 'peseta', 'arancel Cánovas': 'canovas'}))
AÑO_ORDEN = {'mendizábal': 1836, 'fanelli': 1868, 'psoe': 1879, 'ugt': 1888, 'ley de ferrocarriles': 1855, 'peseta': 1868, 'arancel cánovas': 1891}
for i in ('he21', 'he22'):
    c = EJ[i]['check']
    cierto(f'{i}: exactamente una opción respeta el orden cronológico', sum(1 for o in c['opciones'] if (lambda xs: xs == sorted(xs))([AÑO_ORDEN[x.strip().lower()] for x in o.split('→')])) == 1)
def num(i): return EJ[i]['check']['valor']
cierto('he32: Mendizábal→Madoz 19 años', num('he32') == FECHA['madoz'] - FECHA['mendizabal'] == 19)
cierto('he33: 233 mm', num('he33') == round((CIFRAS['ancho_iberico_m'] - CIFRAS['ancho_europeo_m']) * 1000) == 233)
cierto('he34: ×2,6', num('he34') == round(F[1900] / F[1866], 1))
cierto('he35: +77 %', num('he35') == crec)
cierto('he36: 9 años', num('he36') == FECHA['ugt'] - FECHA['psoe'])
cierto('he37: ×10,5', num('he37') == round(F[1866] / F[1855], 1))
cierto('he40: la respuesta correcta es el tramo 1855-1866', correcta('he40') == '1855-1866' and max(km_ano, key=km_ano.get) == (1855, 1866))
cierto('he40: el enunciado repite las cifras de CIFRAS', all(str(F[a]).replace('000', '.000') in EJ['he40']['enunciado'] or str(F[a]) in EJ['he40']['enunciado'] for a in (1848, 1855, 1866, 1900)))
# actividades «ordenar»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden8']['items']]
ys = [anyo_de(t) for t in its]
cierto('orden8: años crecientes, estrictos y de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) == 7 and set(ys) <= set(FECHA.values()))
# clasificar
de = T['datos']['desam']
cierto('desam: 8 rasgos, 4 y 4', len(de['items']) == 8 and sum(i['c'] for i in de['items']) == 4)
ob = T['datos']['obrero']
cierto('obrero: rasgos de anarquismo (Bakunin, FRE, suprimir Estado, jornaleros, Fanelli) y de socialismo (Marx, PSOE, UGT, poder político, Pablo Iglesias)',
       [i['c'] for i in ob['items']] == [0, 1, 0, 1, 1, 0, 1, 0, 1, 0])

# --- estructura de todos los ejercicios y actividades
cierto('≥ 40 ejercicios', len(T['ejercicios']) >= 40)
cierto('hay ejercicios de los tres niveles', {e['nivel'] for e in T['ejercicios']} == {1, 2, 3})
cierto('5 preguntas abiertas con rúbrica', sum(1 for e in T['ejercicios'] if (e['check']['tipo'] if isinstance(e['check'], dict) else '') == 'rubrica') >= 5)
cierto('ids únicos', len(EJ) == len(T['ejercicios']))
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    cierto(f"{e['id']}: pasos y resultado", e.get('pasos') and e.get('resultado'))
    for c in cs:
        if c['tipo'] == 'opcion':
            ops = c['opciones']
            cierto(f"{e['id']}: opciones distintas y ok en rango", len(set(ops)) == len(ops) and 0 <= c['ok'] < len(ops))
        if c['tipo'] == 'rubrica':
            cierto(f"{e['id']}: rúbrica suma 2 puntos", round(sum(i['p'] for i in c['items']), 2) == 2.0)
for k, d in T['datos'].items():
    for p in d.get('preguntas', []):
        cierto(f'{k}: una respuesta correcta válida y opciones distintas', 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))
    for it in d.get('items', []):
        if 'c' in it: cierto(f'{k}: categoría válida', 0 <= it['c'] < len(d['categorias']))
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas8']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz8']['preguntas']) >= 12 and len(T['datos']['errores']['preguntas']) >= 8)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
