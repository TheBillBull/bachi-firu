#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 6 (1833-1874).
Las fechas de referencia están en la tabla HECHOS (no se comparte código con la web).
Comprueba: cronología coherente, etapas contiguas, cada hecho aparece en la teoría con su fecha, ninguna cadena
(ficha, ejercicios, actividades, láminas, interactivos) contradice a HECHOS, orden de los «ordenar», clasificación por etapa,
aritmética de los ejercicios numéricos, interactivos coherentes y una única respuesta correcta por ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl6.json
      python3 herramientas/verificar_historia_esp_t6.py /tmp/ampl6.json
      python3 herramientas/verificar_historia_esp_t6.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys

ASIG, TEMA = 'historia_esp', 't6'

# (clave, año, hecho, nota de fuente, patrón del hecho en la teoría)
HECHOS = [
    ('isabel_nace',    1830, 'Nacimiento de Isabel (10 de octubre)',               'Manuales',     r'10 de octubre de 1830'),
    ('muerte_fvii',    1833, 'Muere Fernando VII (29 de septiembre)',              'Manuales',     r'29 de septiembre de 1833'),
    ('abrantes',       1833, 'Manifiesto de Abrantes (1 de octubre)',              'Manifiesto',   r'1 de octubre de 1833'),
    ('cuadruple',      1834, 'Cuádruple Alianza',                                  'Tratado',      r'Cuádruple Alianza'),
    ('estatuto',       1834, 'Estatuto Real (10 de abril)',                        'Estatuto',     r'10 de abril de 1834'),
    ('zumalacarregui', 1835, 'Muere Zumalacárregui (junio)',                       'Manuales',     r'Zumalacárregui murió en junio de 1835'),
    ('mendizabal_pres',1835, 'Mendizábal, presidente del gobierno (septiembre)',   'Manuales',     r'desde septiembre de 1835'),
    ('desamortizacion',1836, 'Decreto de desamortización de Mendizábal (19 de febrero)', 'Decreto', r'19 de febrero de 1836'),
    ('granja',         1836, 'Motín de La Granja (agosto)',                        'Manuales',     r'En agosto de 1836'),
    ('const1837',      1837, 'Constitución de 1837 (18 de junio)',                 'Constitución', r'18 de junio de 1837'),
    ('exp_real',       1837, 'Expedición Real carlista',                           'Manuales',     r'Expedición Real</b> de 1837'),
    ('vergara',        1839, 'Convenio de Vergara (31 de agosto)',                 'Convenio',     r'31 de agosto de 1839'),
    ('cabrera',        1840, 'Cabrera cruza la frontera (julio)',                  'Manuales',     r'julio de <b>1840'),
    ('renuncia',       1840, 'María Cristina renuncia a la regencia (octubre)',    'Manuales',     r'octubre de 1840'),
    ('espartero_reg',  1841, 'Espartero, regente (mayo)',                          'Manuales',     r'mayo de 1841'),
    ('bombardeo',      1842, 'Bombardeo de Barcelona (diciembre)',                 'Manuales',     r'diciembre de 1842'),
    ('caida_esp',      1843, 'Caída de Espartero (julio)',                         'Manuales',     r'julio de 1843'),
    ('mayoria',        1843, 'Mayoría de edad de Isabel II (noviembre)',           'Manuales',     r'noviembre de 1843'),
    ('guardia_civil',  1844, 'Guardia Civil',                                      'Decreto',      r'Guardia Civil \(1844\)'),
    ('const1845',      1845, 'Constitución de 1845',                               'Constitución', r'Aprobada en <b>1845'),
    ('mon',            1845, 'Reforma fiscal de Mon-Santillán',                    'Manuales',     r'Mon-Santillán \(1845\)'),
    ('ley_electoral',  1846, 'Ley electoral de 1846',                              'Manuales',     r'ley electoral de 1846'),
    ('boda',           1846, 'Boda de Isabel II con Francisco de Asís',            'Manuales',     r'en 1846 con <b>Francisco de Asís'),
    ('ferrocarril',    1848, 'Primer ferrocarril: Barcelona-Mataró',               'Manuales',     r'Barcelona-Mataró'),
    ('democrata',      1849, 'Fundación del Partido Demócrata',                    'Manuales',     r'fundado en 1849'),
    ('concordato',     1851, 'Concordato con la Santa Sede',                       'Concordato',   r'Concordato de 1851'),
    ('vicalvarada',    1854, 'Vicalvarada (30 de junio)',                          'Manuales',     r'30 de junio de 1854'),
    ('manzanares',     1854, 'Manifiesto de Manzanares (7 de julio)',              'Manifiesto',   r'7 de julio de 1854'),
    ('madoz',          1855, 'Ley Madoz (1 de mayo)',                              'Ley',          r'1 de mayo de 1855'),
    ('ley_ferroc',     1855, 'Ley General de Ferrocarriles',                       'Ley',          r'Ley General de Ferrocarriles</b> \(1855\)'),
    ('golpe_odonnell', 1856, 'O\'Donnell derriba a Espartero (julio)',             'Manuales',     r'en julio de 1856'),
    ('moyano',         1857, 'Ley Moyano',                                         'Ley',          r'Ley Moyano</b> \(1857\)'),
    ('africa',         1859, 'Guerra de África (1859-1860)',                       'Manuales',     r'Guerra de África</b> \(1859-1860\)'),
    ('san_gil',        1866, 'Cuartel de San Gil (22 de junio)',                   'Manuales',     r'22 de junio de 1866'),
    ('ostende',        1866, 'Pacto de Ostende (agosto)',                          'Pacto',        r'en agosto de 1866'),
    ('odonnell_muere', 1867, 'Muere O\'Donnell',                                   'Manuales',     r'En 1867 murió O\'Donnell'),
    ('narvaez_muere',  1868, 'Muere Narváez (abril)',                              'Manuales',     r'abril de 1868'),
    ('gloriosa',       1868, 'Sublevación de Cádiz (17-18 de septiembre)',         'Manuales',     r'17-18 de septiembre de 1868'),
    ('alcolea',        1868, 'Batalla de Alcolea (28 de septiembre)',              'Manuales',     r'28 de septiembre de 1868'),
    ('peseta',         1868, 'La peseta, nueva moneda (octubre)',                  'Decreto',      r'peseta</b> como unidad monetaria \(octubre de 1868\)'),
    ('yara',           1868, 'Grito de Yara (octubre)',                            'Manuales',     r'Grito de Yara</b> \(octubre de 1868\)'),
    ('const1869',      1869, 'Constitución de 1869 (1 de junio)',                  'Constitución', r'1 de junio de 1869'),
    ('amadeo_elegido', 1870, 'Las Cortes eligen a Amadeo (16 de noviembre)',       'Manuales',     r'16 de noviembre de 1870'),
    ('prim',           1870, 'Atentado contra Prim (27 de diciembre)',             'Manuales',     r'27 de diciembre de 1870'),
    ('amadeo_rey',     1871, 'Amadeo I, proclamado rey (2 de enero)',              'Manuales',     r'2 de enero de 1871'),
    ('carlista3',      1872, 'Tercera Guerra Carlista (1872-1876)',                'Manuales',     r'Tercera Guerra Carlista</b> \(1872-1876\)'),
    ('republica',      1873, 'Abdica Amadeo I y se proclama la República (11 de febrero)', 'Manuales', r'11 de febrero de 1873'),
    ('pi',             1873, 'Pi y Margall, presidente (11 de junio)',             'Manuales',     r'11 de junio – 18 de julio de 1873'),
    ('cantonal',       1873, 'Cantonalismo (julio)',                               'Manuales',     r'En julio de 1873, ciudades'),
    ('castelar',       1873, 'Castelar, presidente (7 de septiembre)',             'Manuales',     r'7 de septiembre de 1873 – 2 de enero'),
    ('pavia',          1874, 'Golpe de Pavía (3 de enero)',                        'Manuales',     r'3 de enero de 1874</b>, cuando'),
    ('cartagena',      1874, 'Rendición de Cartagena (enero)',                     'Manuales',     r'Cartagena resistió hasta enero de 1874'),
    ('sandhurst',      1874, 'Manifiesto de Sandhurst (1 de diciembre)',           'Manifiesto',   r'1 de diciembre de 1874'),
    ('sagunto',        1874, 'Pronunciamiento de Sagunto (29 de diciembre)',       'Manuales',     r'29 de diciembre de 1874'),
]
# etapas contiguas: (nombre, inicio, fin)
ETAPAS = [('Cristina', 1833, 1840), ('Espartero', 1840, 1843), ('Moderados', 1843, 1854), ('Bienio', 1854, 1856), ('Unión Liberal y crisis', 1856, 1868), ('Sexenio', 1868, 1874)]
ASIGNA = {'Cristina': ['muerte_fvii', 'abrantes', 'cuadruple', 'estatuto', 'zumalacarregui', 'mendizabal_pres', 'desamortizacion', 'granja', 'const1837', 'exp_real', 'vergara', 'cabrera', 'renuncia'],
          'Espartero': ['espartero_reg', 'bombardeo', 'caida_esp'],
          'Moderados': ['mayoria', 'guardia_civil', 'const1845', 'mon', 'ley_electoral', 'boda', 'ferrocarril', 'democrata', 'concordato', 'vicalvarada', 'manzanares'],
          'Bienio': ['madoz', 'ley_ferroc', 'golpe_odonnell'],
          'Unión Liberal y crisis': ['moyano', 'africa', 'san_gil', 'ostende', 'odonnell_muere', 'narvaez_muere'],
          'Sexenio': ['gloriosa', 'alcolea', 'peseta', 'yara', 'const1869', 'amadeo_elegido', 'prim', 'amadeo_rey', 'carlista3', 'republica', 'pi', 'cantonal', 'castelar', 'pavia', 'cartagena', 'sandhurst', 'sagunto']}
FUERA = {'isabel_nace'}

if '--hechos' in sys.argv:
    print(json.dumps([{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS], ensure_ascii=False, indent=1))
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
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp6));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t6.js')]))

# --- cronología interna
cierto('HECHOS: claves únicas', len({h[0] for h in HECHOS}) == len(HECHOS))
for (n, a, b), (n2, a2, b2) in zip(ETAPAS, ETAPAS[1:]):
    cierto(f'etapas contiguas: {n} termina cuando empieza {n2}', b == a2)
cierto('el tema abarca 1833-1874 (41 años)', ETAPAS[0][1] == 1833 and ETAPAS[-1][2] == 1874 and 1874 - 1833 == 41)
dur = {n: b - a for n, a, b in ETAPAS}
cierto('duraciones: 7, 3, 11, 2, 12 y 6 años (suman 41)', [dur[n] for n, _, _ in ETAPAS] == [7, 3, 11, 2, 12, 6] and sum(dur.values()) == 41)
for n, a, b in ETAPAS:
    for k in ASIGNA[n]:
        cierto(f'{k} ({FECHA[k]}) cae en la etapa {n} ({a}-{b})', a <= FECHA[k] <= b)
asignados = {k for ks in ASIGNA.values() for k in ks}
cierto('todos los hechos están asignados a una etapa o marcados fuera', asignados | FUERA == set(FECHA))
for n, ks in ASIGNA.items():
    ys = [FECHA[k] for k in ks]
    cierto(f'{n}: hechos enumerados en orden', ys == sorted(ys))
cierto('Década Moderada 1844-1854 son 10 años; Bienio 2; Sexenio 6', 1854 - 1844 == 10 and 1856 - 1854 == 2 and 1874 - 1868 == 6)
cierto('Isabel II mayor de edad con 13 años (1830 → 1843)', FECHA['mayoria'] - FECHA['isabel_nace'] == 13)
cierto('Amadeo I reinó entre 1871 y 1873 (2 años) y la República nace el día de su abdicación', FECHA['republica'] - FECHA['amadeo_rey'] == 2)
cierto('cuatro presidentes de la República en 1873 y el golpe de Pavía en 1874', FECHA['castelar'] == 1873 and FECHA['pavia'] == 1874)
cierto('Pavía (enero) y Sagunto (diciembre) son del mismo año pero 12 meses y hechos distintos', FECHA['pavia'] == FECHA['sagunto'] == 1874)

# --- cada hecho aparece en la teoría con su fecha
for k, a, hecho, _, pat in HECHOS:
    hallazgos = [teoria[max(0, m.start() - 200): m.end() + 200] for m in re.finditer(pat, teoria)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + str(a) + r'(?!\d)', re.sub(r'<[^>]+>', '', v))]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))

def cerca(pat, dia, rad=250):
    return any(re.search(dia, teoria_txt[max(0, m.start() - rad): m.end() + rad]) for m in re.finditer(pat, teoria_txt))
cierto('teoría: Vergara firmado por Maroto y Espartero', cerca(r'Convenio de Vergara', r'Maroto') and cerca(r'Convenio de Vergara', r'Espartero'))
cierto('teoría: Estatuto Real, Cortes de dos estamentos (próceres y procuradores)', cerca(r'Estatuto Real', r'próceres', 900) and cerca(r'Estatuto Real', r'procuradores', 900))
cierto('teoría: Mendizábal y los bienes del clero regular', cerca(r'Mendizábal', r'clero regular'))
cierto('teoría: Madoz y bienes de municipios', cerca(r'Madoz', r'municipios'))
cierto('teoría: Guardia Civil y duque de Ahumada', cerca(r'Guardia Civil', r'Ahumada'))
cierto('teoría: Manifiesto de Manzanares redactado por Cánovas', cerca(r'Manzanares', r'Cánovas'))
cierto('teoría: Constitución de 1869, art. 32 de soberanía y sufragio universal masculino', 'art. 32' in teoria_txt or 'Art. 32' in teoria_txt)
cierto('teoría: 41 años del tema', '41 años' in teoria_txt)
cierto('teoría: cuatro presidentes: Figueras, Pi y Margall, Salmerón, Castelar', all(x in teoria_txt for x in ('Figueras', 'Pi y Margall', 'Salmerón', 'Castelar')))
cierto('teoría: el Senado de 1845 es de nombramiento real y vitalicio', cerca(r'1845', r'vitalicio'))
cierto('teoría: mayores de 25 años en 1869', cerca(r'sufragio universal', r'25 años'))

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(FECHA.values()) | {x for _, a, b in ETAPAS for x in (a, b)} | {1812, 1813, 1814, 1823, 1830, 1838, 1846, 1858, 1863, 1849, 1853, 1857, 1859, 1860, 1861, 1864, 1865, 1870, 1876, 1877, 1878, 1888, 1900, 1931}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'interactivos': list(hojas(W)), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'abrantes': r'Abrantes', 'estatuto': r'Estatuto Real', 'vergara': r'Vergara', 'mendizabal': r'Mendizábal', 'const1837': r'Constitución de 1837', 'guardia_civil': r'Guardia Civil',
            'const1845': r'Constitución de 1845', 'concordato': r'Concordato', 'vicalvarada': r'Vicalvarada', 'manzanares': r'Manzanares', 'madoz': r'Madoz',
            'ostende': r'Ostende', 'gloriosa': r'Gloriosa|manifiesto de Cádiz', 'alcolea': r'Alcolea', 'const1869': r'Constitución de 1869', 'amadeo': r'Amadeo',
            'pavia': r'Pavía', 'sagunto': r'Sagunto|Martínez Campos', 'cartagena': r'Cartagena', 'zumalacarregui': r'Zumalacárregui', 'espartero': r'Espartero', 'moyano': r'Moyano'}
for k, pat in PRECISOS.items():
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not fr.lstrip().startswith(('Comenta', 'Explica')):
                anyos = {int(x) for x in re.findall(r'(?<![\d–-])(\d{4})(?![\d])', fr)}
                ajenos = {x for x in anyos if x not in CONOCIDOS}
                if ajenos: mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin fechas ajenas junto a «{k}»', not mal)
    if mal: fallos.append('   detalle: ' + str(mal[:2]))

UNICO = {'estatuto': r'Estatuto Real \((\d{4})\)', 'vergara': r'Vergara \((\d{4})\)', 'abrantes': r'Abrantes \((\d{4})\)', 'guardia_civil': r'Guardia Civil \((\d{4})\)',
         'concordato': r'Concordato(?: de 1851)? \((\d{4})\)', 'vicalvarada': r'Vicalvarada \((\d{4})\)', 'madoz': r'Madoz \((\d{4})\)', 'ostende': r'Ostende \((\d{4})\)',
         'desamortizacion': r'Mendizábal \((\d{4})\)', 'pavia': r'Pavía \((\d{4})\)', 'sagunto': r'Sagunto \((\d{4})\)', 'moyano': r'Moyano \((\d{4})\)', 'africa': r'Guerra de África \((\d{4})\)',
         'republica': r'(?:Primera República|República) \((\d{4})\)', 'amadeo_rey': r'Amadeo I, proclamado rey \((\d{4})\)', 'amadeo_elegido': r'eligen a Amadeo de Saboya \((\d{4})\)', 'espartero_reg': r'Regencia de Espartero \((\d{4})\)',
         'gloriosa': r'(?:Revolución )?Gloriosa \((\d{4})\)'}
for k, rx in UNICO.items():
    vistos = [int(m.group(1)) for hs in CONTEXTOS.values() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {FECHA[k]} ({len(vistos)} halladas)', all(v == FECHA[k] for v in vistos))

# --- interactivos
E = W['ETAPAS']
cierto('interactivo etapas: mismas fechas que ETAPAS', [(e['d'], e['h']) for e in E] == [(a, b) for _, a, b in ETAPAS])
HITO_CLAVE = {'Muere Fernando VII y empieza la guerra carlista': 'muerte_fvii', 'Estatuto Real': 'estatuto', 'Desamortización de Mendizábal': 'desamortizacion', 'Constitución progresista de 1837': 'const1837',
              'Convenio de Vergara': 'vergara', 'Creación de la Guardia Civil': 'guardia_civil', 'Constitución moderada de 1845': 'const1845', 'Concordato con la Santa Sede': 'concordato',
              'Vicalvarada': 'vicalvarada', 'Ley Madoz': 'madoz', 'Revolución Gloriosa': 'gloriosa', 'Constitución de 1869': 'const1869', 'Amadeo I, proclamado rey': 'amadeo_rey',
              'Proclamación de la Primera República': 'republica', 'Golpe de Pavía y pronunciamiento de Sagunto': 'pavia'}
cierto('todos los hitos del interactivo están en el diccionario', {h['t'] for h in W['HITOS']} == set(HITO_CLAVE))
for h in W['HITOS']:
    cierto(f"hito «{h['t'][:30]}» tiene el año de HECHOS ({FECHA[HITO_CLAVE[h['t']]]})", h['a'] == FECHA[HITO_CLAVE[h['t']]])
cierto('hitos en orden creciente', [h['a'] for h in W['HITOS']] == sorted(h['a'] for h in W['HITOS']))
CONS, CR = W['CONS'], W['CRITERIOS']
cierto('constituciones: 1837, 1845 y 1869', [c[-4:] for c in CONS] == ['1837', '1845', '1869'])
cierto('criterios: cada uno con 3 textos distintos', all(len(c['v']) == 3 and len(set(c['v'])) == 3 for c in CR))
cierto('Pregúntame sin ambigüedad: ningún rasgo repetido entre criterios', len({v for c in CR for v in c['v']}) == 3 * len(CR))
def rasgo(k, i):
    return next(c['v'][i] for c in CR if c['k'] == k)
cierto('1869: sufragio universal masculino de mayores de 25 años', 'Universal' in rasgo('Sufragio', 2) and '25' in rasgo('Sufragio', 2))
cierto('1837 y 1845: sufragio censitario', 'Censitario' in rasgo('Sufragio', 0) and 'Censitario' in rasgo('Sufragio', 1))
cierto('1845: soberanía compartida y Senado vitalicio de nombramiento real', 'Compartida' in rasgo('Soberanía', 1) and 'vitalicio' in rasgo('Senado', 1))
cierto('1869: libertad de cultos (art. 21) y soberanía nacional (art. 32)', 'cultos' in rasgo('Religión', 2) and 'art. 32' in rasgo('Soberanía', 2))
cierto('1837: soberanía nacional y Milicia Nacional', 'Nacional' in rasgo('Soberanía', 0) and 'Milicia' in rasgo('Poder local', 0))

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: Isabel II 1833-1868, Amadeo 1871-1873, República 1873-1874', any('1833-1868' in a['f'] for a in vz['autores']) and any('1871-1873' in a['f'] for a in vz['autores']) and any('1873-1874' in a['f'] for a in vz['autores']))
fz = ' '.join(hojas(vz))
cierto('ficha: Década Moderada 1844-1854, Bienio 1854-1856, Unión Liberal 1856-1863', all(x in fz for x in ('1844-1854', '1854-1856', '1856-1863')))
cierto('ficha: Pavía en enero de 1874 y Martínez Campos en diciembre de 1874', 'enero de 1874' in fz and 'diciembre de 1874' in fz)
cierto('ficha: cuatro presidentes de la República', all(x in fz for x in ('Figueras', 'Pi y Margall', 'Salmerón', 'Castelar')))

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
def texto(i): return EJ[i]['check']['valores']
cierto('hg3: Vergara 1839', texto('hg3') == [str(FECHA['vergara'])])
cierto('hg5: Mendizábal', texto('hg5') == ['Mendizábal'])
cierto('hg7: Estatuto Real 1834', correcta('hg7') == str(FECHA['estatuto']))
cierto('hg9: Concordato 1851', texto('hg9') == [str(FECHA['concordato'])])
cierto('hg11: Ley Madoz 1855', correcta('hg11') == str(FECHA['madoz']))
cierto('hg12: Gloriosa 1868', texto('hg12') == [str(FECHA['gloriosa'])])
cierto('hg28: años de las etapas', [correcta('hg28', i) for i in range(4)] == ['1844-1854', '1854-1856', '1856-1863', '1868-1874'])
def orden_ok(i, mapa):
    ks = [mapa[x.strip()] for x in correcta(i).split('→')]
    fs = [FECHA[k] for k in ks]
    return fs == sorted(fs) and len(set(fs)) == len(fs) == len(mapa)
M1 = {'Estatuto Real': 'estatuto', 'Mendizábal': 'desamortizacion', 'Constitución de 1845': 'const1845', 'Vicalvarada': 'vicalvarada'}
M2 = {'Gloriosa': 'gloriosa', 'Amadeo I rey': 'amadeo_rey', 'Primera República': 'republica', 'Pavía': 'pavia'}
cierto('hg21: orden 1834 → 1854', orden_ok('hg21', M1))
cierto('hg22: orden 1868 → 1874', orden_ok('hg22', M2))
for i, mapa in (('hg21', M1), ('hg22', M2)):
    c = EJ[i]['check']
    cierto(f'{i}: las otras 3 opciones no son cronológicas', all(not (lambda ks: [FECHA[k] for k in ks] == sorted(FECHA[k] for k in ks))([mapa[x.strip()] for x in o.split('→')]) for j, o in enumerate(c['opciones']) if j != c['ok']))
def num(i): return EJ[i]['check']['valor']
cierto('hg33: Estatuto → Constitución de 1837 = 3', num('hg33') == FECHA['const1837'] - FECHA['estatuto'] == 3)
cierto('hg34: Abrantes → Vergara = 6', num('hg34') == FECHA['vergara'] - FECHA['abrantes'] == 6)
cierto('hg35: Década Moderada = 10', num('hg35') == 1854 - 1844 == 10)
cierto('hg36: Bienio = 2', num('hg36') == dur['Bienio'])
cierto('hg37: Sexenio = 6', num('hg37') == dur['Sexenio'])
cierto('hg38: Isabel II mayor de edad a los 13', num('hg38') == FECHA['mayoria'] - FECHA['isabel_nace'] == 13)
cierto('hg39: Mendizábal → Madoz = 19', num('hg39') == FECHA['madoz'] - FECHA['desamortizacion'] == 19)
cierto('hg40: 1845 → 1869 = 24', num('hg40') == FECHA['const1869'] - FECHA['const1845'] == 24)
# actividades «ordenar»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
HEC_A = set(FECHA.values())
orden_clave = {'orden6a': ['abrantes', 'estatuto', 'desamortizacion', 'const1837', 'vergara', 'espartero_reg'],
               'orden6b': ['gloriosa', 'const1869', 'amadeo_elegido', 'amadeo_rey', 'republica', 'pavia'],
               'orden6c': ['vergara', 'guardia_civil', 'madoz', 'ostende', 'republica', 'sagunto']}
for k, claves in orden_clave.items():
    its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos'][k]['items']]
    ys = [int(re.findall(r'(\d{4})', t)[-1]) for t in its]
    cierto(f'{k}: años de HECHOS, estrictamente crecientes y 6 elementos', ys == [FECHA[c] for c in claves] and ys == sorted(set(ys)) and len(ys) == 6)
# clasificar por etapa
et = T['datos']['etapas6']
def etapa_de(a):
    return 0 if a < 1843 else (1 if a < 1856 else (2 if a < 1868 else 3))
bien = True
for i in et['items']:
    a = int(re.findall(r'\d{4}', i['t'])[-1]) if re.findall(r'\d{4}', i['t']) else {'Constitución de 1837': 1837, 'Constitución de 1869': 1869}[i['t']]
    bien &= etapa_de(a) == i['c']
cierto('etapas6: cada hecho clasificado en la etapa de su año', bien)
cierto('etapas6: hay hechos de las 4 etapas', {i['c'] for i in et['items']} == {0, 1, 2, 3})
des = T['datos']['desam']
cierto('desam: 8 rasgos, 4 y 4, con 1836 y 1855', len(des['items']) == 8 and sum(i['c'] for i in des['items']) == 4 and any('1836' in i['t'] and i['c'] == 0 for i in des['items']) and any('1855' in i['t'] and i['c'] == 1 for i in des['items']))
mp = T['datos']['modprog']
cierto('modprog: 8 rasgos, 4 y 4', len(mp['items']) == 8 and sum(i['c'] for i in mp['items']) == 4)
cierto('modprog: 1837 progresista y soberanía compartida moderada', any(i['t'] == 'Constitución de 1837' and i['c'] == 1 for i in mp['items']) and any('compartida' in i['t'] and i['c'] == 0 for i in mp['items']))
pr = T['datos']['presidentes']['pares']
cierto('presidentes: orden Figueras, Pi y Margall, Salmerón, Castelar', [p[0] for p in pr] == ['Figueras', 'Pi y Margall', 'Salmerón', 'Castelar'])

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
cierto('tarjetas: ≥ 24 y sin repetir anverso', len(T['datos']['tarjetas6']['cartas']) >= 24 and len({c['a'] for c in T['datos']['tarjetas6']['cartas']}) == len(T['datos']['tarjetas6']['cartas']))
cierto('errores: ≥ 8 preguntas', len(T['datos']['errores']['preguntas']) >= 8)
cierto('test: ≥ 15 preguntas', len(T['datos']['quiz6']['preguntas']) >= 15)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
