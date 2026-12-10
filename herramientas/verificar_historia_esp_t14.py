#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 14 (Los gobiernos constitucionales, 1979-2023).
Fechas en la tabla HECHOS (ISO: AAAA, AAAA-MM o AAAA-MM-DD). No se comparte código con la web.
Trabaja con cada cadena del volcado (no con frases partidas por puntos).
Comprueba: cada hecho aparece en la teoría con su fecha completa y una palabra clave cercana; las cifras (escaños, víctimas, votos)
coinciden; ninguna cadena (ficha, ejercicios, actividades, láminas, interactivo, resumen) trae fechas ajenas junto a un hecho conocido;
«ordenar» y secuencias en el orden de HECHOS; la línea del tiempo interactiva coincide con HECHOS; aritmética de los ejercicios
numéricos recalculada con datetime; clasificaciones; una única respuesta correcta por ejercicio; estructura exigida.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl14.json
      python3 herramientas/verificar_historia_esp_t14.py /tmp/ampl14.json
      python3 herramientas/verificar_historia_esp_t14.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys, datetime

ASIG, TEMA = 'historia_esp', 't14'
MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
ABR = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

# (clave, fecha ISO, hecho, fuente, palabra clave cercana en la teoría)
HECHOS = [
    ('elec79', '1979-03-01', 'Elecciones generales: gana la UCD', 'Ministerio del Interior', r'UCD'),
    ('munic79', '1979-04-03', 'Primeras elecciones municipales', 'Ministerio del Interior', r'municipales'),
    ('estatutos79', '1979-12-18', 'Estatutos de Cataluña y País Vasco', 'BOE', r'Estatutos de Cataluña'),
    ('andalucia80', '1980-02-28', 'Referéndum de autonomía de Andalucía', 'Manuales', r'Andaluc'),
    ('dimision', '1981-01-29', 'Dimisión de Suárez', 'Manuales', r'dimiti'),
    ('golpe', '1981-02-23', 'Golpe del 23-F', 'Manuales', r'Tejero'),
    ('calvo', '1981-02-25', 'Investidura de Calvo-Sotelo', 'Manuales', r'Calvo-Sotelo'),
    ('divorcio', '1981-07-07', 'Ley del Divorcio', 'BOE', r'Divorcio'),
    ('pactos_aut', '1981-07-31', 'Pactos autonómicos', 'Manuales', r'pactos autonómicos|pactan'),
    ('otan82', '1982-05-30', 'Ingreso en la OTAN', 'Manuales', r'OTAN'),
    ('elec82', '1982-10-28', 'Mayoría absoluta del PSOE', 'Ministerio del Interior', r'PSOE'),
    ('gonzalez_inv', '1982-12-02', 'Investidura de Felipe González', 'Manuales', r'investido'),
    ('tc_loapa', '1983-08-05', 'Sentencia del TC sobre la LOAPA', 'STC 76/1983', r'LOAPA|Constitucional'),
    ('cee_firma', '1985-06-12', 'Firma del Tratado de Adhesión a la CEE', 'Tratado', r'Adhesión'),
    ('lode', '1985-07-03', 'LODE', 'BOE', r'LODE'),
    ('aborto85', '1985-07-05', 'Despenalización parcial del aborto', 'BOE', r'aborto'),
    ('cee_entrada', '1986-01-01', 'Ingreso en la CEE', 'Tratado', r'CEE'),
    ('otan_ref', '1986-03-12', 'Referéndum de la OTAN', 'Manuales', r'OTAN|permanencia'),
    ('sanidad', '1986-04-25', 'Ley General de Sanidad', 'BOE', r'Sanidad'),
    ('huelga88', '1988-12-14', 'Huelga general', 'Manuales', r'Huelga general|huelga'),
    ('logse', '1990-10-03', 'LOGSE', 'BOE', r'LOGSE'),
    ('maastricht', '1992-02-07', 'Tratado de Maastricht', 'Tratado', r'Maastricht'),
    ('expo', '1992-04-20', 'Expo de Sevilla', 'Manuales', r'Sevilla'),
    ('juegos', '1992-07-25', 'Juegos Olímpicos de Barcelona', 'Manuales', r'Barcelona'),
    ('elec93', '1993-06-06', 'Elecciones de 1993', 'Ministerio del Interior', r'PSOE|CiU'),
    ('elec96', '1996-03-03', 'Victoria del PP', 'Ministerio del Interior', r'PP'),
    ('aznar_inv', '1996-05-04', 'Investidura de Aznar', 'Manuales', r'investido|Aznar'),
    ('gal_sentencia', '1998-07-29', 'Condena por el caso Marey (GAL)', 'Sentencia', r'Supremo|Marey'),
    ('euro_entrada', '1999-01-01', 'El euro, moneda de cuenta', 'Manuales', r'euro'),
    ('elec00', '2000-03-12', 'Mayoría absoluta del PP', 'Ministerio del Interior', r'mayoría absoluta'),
    ('servicio_militar', '2001-12-31', 'Fin del servicio militar obligatorio', 'Manuales', r'servicio militar|mili'),
    ('euro_fisico', '2002-01-01', 'Monedas y billetes en euros', 'Manuales', r'monedas y billetes'),
    ('azores', '2003-03-16', 'Foto de las Azores', 'Manuales', r'Azores'),
    ('atentado11m', '2004-03-11', 'Atentados del 11-M', 'Sumario', r'trenes|atentado'),
    ('elec04', '2004-03-14', 'Victoria del PSOE', 'Ministerio del Interior', r'PSOE'),
    ('zapatero_inv', '2004-04-16', 'Investidura de Zapatero', 'Manuales', r'Zapatero'),
    ('violencia_genero', '2004-12-28', 'Ley de Violencia de Género', 'BOE', r'Violencia de Género'),
    ('matrimonio', '2005-07-01', 'Matrimonio igualitario', 'BOE', r'mismo sexo'),
    ('estatut_cat_ref', '2006-06-18', 'Referéndum del Estatut de Cataluña', 'Manuales', r'Estatut'),
    ('dependencia', '2006-12-14', 'Ley de Dependencia', 'BOE', r'Dependencia'),
    ('igualdad', '2007-03-22', 'Ley de Igualdad', 'BOE', r'Igualdad'),
    ('memoria', '2007-12-26', 'Ley de Memoria Histórica', 'BOE', r'Memoria'),
    ('elec08', '2008-03-09', 'Elecciones de 2008', 'Ministerio del Interior', r'Zapatero'),
    ('lehman', '2008-09-15', 'Quiebra de Lehman Brothers', 'Manuales', r'Lehman'),
    ('aborto10', '2010-03-03', 'Ley del aborto de plazos', 'BOE', r'aborto'),
    ('ajuste', '2010-05-12', 'Plan de ajuste', 'Manuales', r'ajuste'),
    ('stc_estatut', '2010-06-28', 'Sentencia del TC sobre el Estatut', 'STC 31/2010', r'Constitucional'),
    ('m15', '2011-05-15', 'Comienza el 15-M', 'Manuales', r'15-M'),
    ('art135', '2011-09-27', 'Reforma del artículo 135', 'BOE', r'135'),
    ('eta_cese', '2011-10-20', 'ETA cesa su actividad armada', 'Manuales', r'cese definitivo'),
    ('elec11', '2011-11-20', 'Mayoría absoluta de Rajoy', 'Ministerio del Interior', r'Rajoy'),
    ('reforma_laboral', '2012-02-10', 'Reforma laboral', 'BOE', r'laboral'),
    ('rescate', '2012-06-09', 'Ayuda europea a la banca', 'Eurogrupo', r'100\.000 millones'),
    ('abdica_anuncio', '2014-06-02', 'Anuncio de la abdicación', 'Manuales', r'abdicación'),
    ('felipe_proclamado', '2014-06-19', 'Felipe VI, proclamado rey', 'Manuales', r'Felipe VI'),
    ('elec15', '2015-12-20', 'Elecciones de 2015', 'Ministerio del Interior', r'Podemos'),
    ('elec16', '2016-06-26', 'Elecciones de 2016', 'Ministerio del Interior', r'PP 137'),
    ('rajoy_inv', '2016-10-29', 'Investidura de Rajoy', 'Manuales', r'abstención'),
    ('atentado17', '2017-08-17', 'Atentados de Barcelona y Cambrils', 'Manuales', r'Cambrils'),
    ('ref_1o', '2017-10-01', 'Referéndum del 1-O', 'Manuales', r'referéndum'),
    ('art155', '2017-10-27', 'Artículo 155', 'BOE', r'155'),
    ('elec_cat', '2017-12-21', 'Elecciones catalanas', 'Manuales', r'elecciones'),
    ('eta_disolucion', '2018-05-02', 'ETA anuncia su disolución', 'Manuales', r'disolución'),
    ('gurtel', '2018-05-24', 'Sentencia del caso Gürtel', 'Audiencia Nacional', r'Gürtel'),
    ('mocion', '2018-06-01', 'Moción de censura', 'Congreso', r'moción de censura'),
    ('abril19', '2019-04-28', 'Elecciones de abril de 2019', 'Ministerio del Interior', r'PSOE 123'),
    ('sentencia_proces', '2019-10-14', 'Sentencia del procés', 'Tribunal Supremo', r'Supremo'),
    ('nov19', '2019-11-10', 'Elecciones de noviembre de 2019', 'Ministerio del Interior', r'Vox 52'),
    ('coalicion', '2020-01-07', 'Gobierno de coalición', 'Congreso', r'coalición'),
    ('alarma', '2020-03-14', 'Estado de alarma por la pandemia', 'BOE', r'alarma'),
    ('alarma_fin', '2020-06-21', 'Fin del primer estado de alarma', 'BOE', r'alarma'),
    ('next_gen', '2020-07-21', 'Acuerdo sobre los fondos europeos', 'Consejo Europeo', r'Next Generation'),
    ('vacuna', '2020-12-27', 'Comienza la vacunación', 'Manuales', r'vacunación'),
    ('indultos', '2021-06-22', 'Indultos a los condenados por el procés', 'Gobierno', r'indultos'),
    ('elec23', '2023-07-23', 'Elecciones generales de 2023', 'Ministerio del Interior', r'PP 137'),
    ('inv23', '2023-11-16', 'Investidura de Sánchez', 'Congreso', r'179 votos'),
    # hechos de solo año o mes (no entran en el orden estricto)
    ('reconversion84', '1984', 'Ley de Reconversión y Reindustrialización', 'BOE', r'Reconversión y Reindustrialización de 1984'),
    ('otan_integrada', '1999', 'Entrada en la estructura militar integrada de la OTAN', 'Manuales', r'integrada de la OTAN \(1999\)'),
    ('ermua', '1997-07', 'Asesinato de Miguel Ángel Blanco', 'Manuales', r'julio de 1997'),
    ('tregua06', '2006-03', 'Tregua de ETA', 'Manuales', r'marzo de 2006'),
    ('barajas06', '2006-12-30', 'Atentado de la T4 de Barajas', 'Manuales', r'30 de diciembre de 2006'),
]
if '--hechos' in sys.argv:
    print(json.dumps({'hechos': [{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS],
                      'cifras': {'escanos': {'1979 UCD': 168, '1982 PSOE': 202, '1993 PSOE': 159, '1996 PP': 156, '2000 PP': 183, '2004 PSOE': 164,
                                              '2008 PSOE': 169, '2011 PP': 186, '2023 PP': 137, '2023 PSOE': 121}, 'mayoria_absoluta': 176,
                                 'muertos_11M_trenes': 192, 'moción_2018': {'si': 180, 'no': 169, 'abst': 1}, 'inv_2023_votos': 179,
                                 'ETA_muertos_mas_de': 800, 'rescate_bancario_maximo_millones': 100000}},
                     ensure_ascii=False, indent=1))
    sys.exit(0)

ok, fallos = 0, []
def cierto(nombre, cond):
    global ok
    if cond: ok += 1
    else: fallos.append(nombre)

FECHA = {h[0]: h[1] for h in HECHOS}
ANIO = {k: int(v[:4]) for k, v in FECHA.items()}
KW = {h[0]: h[4] for h in HECHOS}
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
teoria_txt = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', teoria))
vz = T['vistazo']
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.BACHI={w:{}};vm.runInNewContext('
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp14));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t14.js')]))

def d(iso):
    p = iso.split('-'); return datetime.date(int(p[0]), int(p[1]), int(p[2]))
def meses(a, b):
    m = (b.year - a.year) * 12 + b.month - a.month
    return m - 1 if b.day < a.day else m
def anios(a, b):
    n = b.year - a.year
    return n - 1 if (b.month, b.day) < (a.month, a.day) else n
def largo(iso):
    return f'{int(iso[8:])} de {MESES[int(iso[5:7]) - 1]} de {iso[:4]}'

# --- cronología interna
cierto('HECHOS: claves únicas', len(FECHA) == len(HECHOS))
cierto('HECHOS: fechas ISO válidas', all(re.fullmatch(r'\d{4}(-\d\d(-\d\d)?)?', f) and (len(f) < 7 or 1 <= int(f[5:7]) <= 12) for f in FECHA.values()))
completas = [h[0] for h in HECHOS if len(h[1]) == 10]
def valida(f):
    try: d(f); return True
    except ValueError: return False
cierto('HECHOS: los días existen en el calendario', all(valida(FECHA[k]) for k in completas))
cierto('HECHOS: orden cronológico estricto de las fechas completas', [FECHA[k] for k in completas if k != 'barajas06'] == sorted(set(FECHA[k] for k in completas if k != 'barajas06')))
cierto('Suárez dimite (29-1-1981) antes del golpe (23-2-1981) y Calvo-Sotelo es investido dos días después', FECHA['dimision'] < FECHA['golpe'] and (d(FECHA['calvo']) - d(FECHA['golpe'])).days == 2)
cierto('el ingreso en la OTAN (1982) es anterior al referéndum (1986) y a la victoria del PSOE hay solo cinco meses', FECHA['otan82'] < FECHA['elec82'] < FECHA['otan_ref'] and meses(d(FECHA['otan82']), d(FECHA['elec82'])) == 4)
cierto('CEE: firma 1985, entrada 1986 y referéndum de la OTAN el mismo año', ANIO['cee_firma'] == 1985 and ANIO['cee_entrada'] == ANIO['otan_ref'] == 1986 and FECHA['cee_entrada'] < FECHA['otan_ref'])
cierto('1992: Maastricht, Expo y Juegos en el mismo año y en ese orden', ANIO['maastricht'] == ANIO['expo'] == ANIO['juegos'] == 1992 and FECHA['maastricht'] < FECHA['expo'] < FECHA['juegos'])
cierto('euro: 1999 (cuenta) y 2002 (monedas y billetes), tres años después', ANIO['euro_fisico'] - ANIO['euro_entrada'] == 3)
cierto('11-M tres días antes de las elecciones del 14-M y Zapatero investido un mes después', (d(FECHA['elec04']) - d(FECHA['atentado11m'])).days == 3 and meses(d(FECHA['elec04']), d(FECHA['zapatero_inv'])) == 1)
cierto('ETA: cese (2011) siete años antes de la disolución (2018) en años naturales', ANIO['eta_disolucion'] - ANIO['eta_cese'] == 7)
cierto('abdicación: anuncio y proclamación en junio de 2014, 17 días entre ambos', (d(FECHA['felipe_proclamado']) - d(FECHA['abdica_anuncio'])).days == 17)
cierto('procés: 1-O antes del 155 (27-10) y de las elecciones del 21-12; sentencia (2019) e indultos (2021) después', FECHA['ref_1o'] < FECHA['art155'] < FECHA['elec_cat'] < FECHA['sentencia_proces'] < FECHA['indultos'])
cierto('moción de censura (1-6-2018) posterior a la sentencia Gürtel (24-5-2018) y primera de la lista', FECHA['gurtel'] < FECHA['mocion'])
cierto('estado de alarma de 2020: 99 días', (d(FECHA['alarma_fin']) - d(FECHA['alarma'])).days == 99)

# --- cada hecho aparece en la teoría con su fecha completa y una palabra clave cercana
for k in completas:
    cad = largo(FECHA[k])
    bien = False
    for m in re.finditer(re.escape(cad), teoria_txt):
        v = teoria_txt[max(0, m.start() - 260): m.end() + 260]
        if re.search(KW[k], v, re.I): bien = True
    cierto(f'teoría: «{[h[2] for h in HECHOS if h[0] == k][0]}» con su fecha {cad}', bien)
for k in ('reconversion84', 'otan_integrada', 'ermua', 'tregua06'):
    cierto(f'teoría: «{[h[2] for h in HECHOS if h[0] == k][0]}»', re.search(KW[k], teoria_txt) is not None)

# --- cifras (escaños, víctimas, votos)
ESC = [('elec79', '168'), ('elec82', '202'), ('elec93', '159'), ('elec96', '156'), ('elec00', '183'), ('elec04', '164'), ('elec08', '169'), ('elec11', '186')]
for k, n in ESC:
    cad = largo(FECHA[k]); ms = list(re.finditer(re.escape(cad), teoria_txt))
    cierto(f'teoría: elecciones {FECHA[k]} con {n} escaños', any(re.search(r'(?<!\d)' + n + r'(?!\d)', teoria_txt[m.start(): m.end() + 200]) for m in ms))
for k, ns in (('elec15', ['123', '90', '69', '40']), ('elec16', ['137']), ('abril19', ['123']), ('nov19', ['120', '89', '52']), ('elec23', ['137', '121'])):
    cad = largo(FECHA[k]); ms = list(re.finditer(re.escape(cad), teoria_txt))
    cierto(f'teoría: elecciones {FECHA[k]} con escaños {ns}', any(all(re.search(r'(?<!\d)' + n + r'(?!\d)', teoria_txt[m.start(): m.end() + 260]) for n in ns) for m in ms))
cierto('teoría: mayoría absoluta = 176 de 350', '176' in teoria_txt and '350' in teoria_txt and 350 // 2 + 1 == 176)
cierto('teoría: 11-M con 192 muertos y más de 1.800 heridos', '192 personas' in teoria_txt and '1.800' in teoria_txt)
cierto('teoría: moción 180 / 169 / 1 y 179 votos de 2023', '180 votos a favor, 169 en contra y 1 abstención' in teoria_txt and '179 votos' in teoria_txt and 169 + 180 + 1 <= 350)
cierto('teoría: ETA más de 800 muertos, Hipercor con 21 muertos y rescate hasta 100.000 millones', 'más de 800' in teoria_txt and '21 muertos' in teoria_txt and '100.000 millones' in teoria_txt)
cierto('teoría: 166,386 pesetas por euro', '166,386' in teoria_txt)
cierto('teoría: reformas constitucionales de 1992 y 2011 (artículos 13.2 y 135)', '13.2' in teoria_txt and 'artículo 135' in teoria_txt)
cierto('teoría: paro superior al 26 % (2013), cerca del 24 % (1994) y más de 5 millones (2012)', '26 %' in teoria_txt and '24 %' in teoria_txt and '5 millones' in teoria_txt)
cierto('teoría: el relato se cierra en noviembre de 2023 y lo dice', 'se cierra en noviembre de 2023' in teoria_txt)
cierto('teoría: presidentes y partidos (UCD, PSOE, PP) en la tabla comparada', all(x in teoria_txt for x in ('Calvo-Sotelo', 'Felipe González', 'José María Aznar', 'Rodríguez Zapatero', 'Mariano Rajoy', 'Pedro Sánchez')))
cierto('teoría: mensaje del Rey con «no puede tolerar» y art. 155 con «mayoría absoluta del Senado»', 'no puede tolerar' in teoria_txt and 'mayoría absoluta del Senado' in teoria_txt)
cierto('teoría: art. 99, 113, 115, 116 y 155', all(f'Art. {n}' in teoria_txt for n in ('99', '113', '115', '116', '155')))

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(ANIO.values()) | {1936, 1959, 1968, 1975, 1976, 1978, 1983, 1987, 1988, 1989, 1998, 2002, 2003}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'interactivo': list(hojas(W)), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'suarez': r'Suárez', '23f': r'23-F|Tejero', 'calvo': r'Calvo-Sotelo', 'otan': r'OTAN', 'cee': r'CEE', 'psoe82': r'202', 'gonzalez': r'Felipe González',
            'huelga': r'Huelga general|huelga general', 'euro': r'euro|Euro', 'mili': r'servicio militar|mili\b', 'azores': r'Azores', '11m': r'11-M',
            'zapatero': r'Zapatero', 'matrimonio': r'[Mm]atrimonio igualitario', 'lehman': r'Lehman', 'ajuste': r'[Pp]lan de ajuste', '15m': r'15-M', 'eta_cese': r'[Cc]ese',
            'eta_disol': r'[Dd]isoluci', 'abdic': r'[Aa]bdicaci', 'felipe6': r'Felipe VI', '155': r'155', 'mocion': r'[Mm]oci[óo]n de censura', 'coalicion': r'coalición',
            'alarma': r'[Ee]stado de alarma', 'aznar': r'Aznar', 'rajoy': r'Rajoy', 'estatut': r'Estatut', 'dependencia': r'Dependencia', 'igualdad': r'Ley de Igualdad', 'logse': r'LOGSE'}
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

UNICO = {'23f': (r'23-F \((\d{4})\)', 1981), 'cee': (r'[Ii]ngreso en la CEE \((\d{4})\)', 1986), 'otan82': (r'[Ii]ngreso en la OTAN \((\d{4})\)', 1982), 'euro': (r'[Ee]ntrada en el euro \((\d{4})\)', 1999),
         'matrimonio': (r'[Mm]atrimonio igualitario \((\d{4})\)', 2005), 'igualdad': (r'Ley de Igualdad \((\d{4})\)', 2007), 'dependencia': (r'Ley de Dependencia \((\d{4})\)', 2006),
         'sanidad': (r'Ley General de Sanidad \((\d{4})\)', 1986), 'mili': (r'[Ff]in del servicio militar obligatorio \((\d{4})\)', 2001), 'reforma_laboral': (r'Reforma laboral \((\d{4})\)', 2012),
         'rescate': (r'[Rr]escate bancario \((\d{4})\)', 2012), 'reconversion': (r'Reconversión industrial \((\d{4})\)', 1984), '11m': (r'11-M \((\d{4})\)', 2004), 'art155': (r'artículo 155 \((\d{4})\)', 2017),
         'aborto': (r'aborto de plazos \((\d{4})\)', 2010), 'violencia': (r'Violencia de Género \((\d{4})\)', 2004), 'art135': (r'artículo 135 \((\d{4})\)', 2011), 'estatut': (r'Estatut[^()]*\((\d{4})\)', None),
         'juegos': (r'Juegos Olímpicos de Barcelona \((\d{4})\)', 1992), 'coalicion': (r'Gobierno de coalición[^()]*\((\d{4})\)', 2020), 'hipercor': (r'Hipercor \((\d{4})\)', 1987), 'ermua': (r'Miguel Ángel Blanco \((\d{4})\)', 1997)}
for k, (rx, esperado) in UNICO.items():
    vistos = [int(m.group(1)) for hs in CONTEXTOS.values() for fr in hs for m in re.finditer(rx, fr)]
    if esperado is None: cierto(f'«{k}»: menciones con paréntesis ({len(vistos)}) en 1979, 2006 o 2010', all(v in (1979, 2006, 2010) for v in vistos))
    else: cierto(f'«{k}»: todas las menciones con paréntesis dicen {esperado} ({len(vistos)} halladas)', all(v == esperado for v in vistos))

# --- interactivo hesp14_linea
H_ = W['HITOS']
cierto('hitos: las claves existen en HECHOS y son únicas', all(h['c'] in FECHA for h in H_) and len({h['c'] for h in H_}) == len(H_))
for h in H_:
    cierto(f"hito «{h['n'][:32]}»: k = HECHOS ({FECHA.get(h['c'])})", h['k'] == FECHA.get(h['c']))
    k = h['k']; f = h['f']
    mes_ok = len(k) < 7 or MESES[int(k[5:7]) - 1] in f.lower()
    dia_ok = len(k) < 10 or f.startswith(str(int(k[8:])) + ' ')
    cierto(f"hito «{h['n'][:32]}»: la fecha mostrada «{f}» coincide con k", k[:4] in f and mes_ok and dia_ok)
cierto('hitos en orden cronológico no decreciente', [h['k'] for h in H_] == sorted(h['k'] for h in H_))
cierto('hitos: tipos g, r, t con ≥ 8 cada uno', all(sum(1 for h in H_ if h['t'] == t) >= 8 for t in 'grt') and {h['t'] for h in H_} == set('grt'))
cierto('hitos: fechas mostradas distintas (opciones del modo Pregúntame no repetidas)', len({h['f'] for h in H_}) == len(H_))
cierto('hitos: abarcan de 1979 a 2023 y no pasan de ahí', H_[0]['k'][:4] == '1979' and H_[-1]['k'][:4] == '2023' and max(h['k'] for h in H_) <= '2023-12')
cierto('hitos: descripciones coherentes (202, 179, 180, 192, 99 días en la alarma, 166,386)',
       any('202' in h['d'] for h in H_ if h['c'] == 'elec82') and any('179' in h['d'] for h in H_ if h['c'] == 'inv23') and any('180' in h['d'] for h in H_ if h['c'] == 'mocion')
       and any('192' in h['d'] for h in H_ if h['c'] == 'atentado11m') and any('21 de junio' in h['d'] for h in H_ if h['c'] == 'alarma') and any('166,386' in h['d'] for h in H_ if h['c'] == 'euro_entrada'))

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: etapas 1979-1996 y 1996-2023', [a['f'] for a in vz['autores']] == ['1979-1996', '1996-2023'])
for b in vz['bloques']:
    t = b.get('tabla')
    cierto(f"ficha: bloque «{b['t']}» con tabla de ≥ 3 filas", bool(t) and len(t['filas']) >= 3)
    cierto(f"ficha: bloque «{b['t']}» con frases cortas (≤ 15 palabras, ≤ 3 frases)", len(b['frases']) <= 3 and all(len(f.split()) <= 15 for f in b['frases']))
FICHA_MAP = {'Elecciones generales: gana la UCD': 'elec79', 'Dimisión de Suárez': 'dimision', 'Golpe del 23-F': 'golpe', 'Investidura de Calvo-Sotelo': 'calvo', 'Ingreso en la OTAN': 'otan82',
             'Victoria del PSOE por mayoría absoluta': 'elec82', 'Ingreso en la CEE': 'cee_entrada', 'Referéndum de la OTAN': 'otan_ref', 'Huelga general': 'huelga88',
             'Juegos Olímpicos de Barcelona': 'juegos', 'Victoria del PP': 'elec96', 'El euro, moneda de cuenta': 'euro_entrada', 'Fin del servicio militar obligatorio': 'servicio_militar',
             'Foto de las Azores': 'azores', 'Atentados del 11-M': 'atentado11m', 'Victoria del PSOE': 'elec04', 'Matrimonio igualitario': 'matrimonio', 'Ley de Igualdad': 'igualdad',
             'Quiebra de Lehman Brothers': 'lehman', 'Plan de ajuste': 'ajuste', 'ETA anuncia el cese definitivo': 'eta_cese', 'Felipe VI, proclamado rey': 'felipe_proclamado',
             'Artículo 155 en Cataluña': 'art155', 'ETA anuncia su disolución': 'eta_disolucion', 'Moción de censura': 'mocion', 'Gobierno de coalición': 'coalicion',
             'Estado de alarma por la pandemia': 'alarma', 'Comienza la vacunación': 'vacuna', 'Elecciones generales': 'elec23', 'Investidura de Sánchez': 'inv23'}
def iso_de(txt):
    m = re.fullmatch(r'(?:(\d{1,2}) )?(\w{3}) (\d{4})', txt)
    if not m: return None
    dd, mm, aa = m.groups()
    if mm not in ABR: return None
    return aa + '-' + '%02d' % (ABR.index(mm) + 1) + ('-%02d' % int(dd) if dd else '')
vistos = 0
for b in vz['bloques']:
    t = b.get('tabla')
    if t and t['cab'][0] == 'Fecha':
        fs = [iso_de(f) for f, h in t['filas']]
        cierto(f"ficha: bloque «{b['t']}» en orden cronológico", fs == sorted(fs))
        for f, h in t['filas']:
            iso = iso_de(f); clave = FICHA_MAP.get(h)
            cierto(f"ficha: «{h}» ({f}) coincide con HECHOS", bool(iso) and clave is not None and FECHA[clave] == iso)
            vistos += 1
cierto('ficha: ≥ 25 fechas en tablas', vistos >= 25)
fz = ' '.join(hojas(vz))
cierto('ficha: la cita del Rey coincide con el comentario de la teoría', 'no puede tolerar en forma alguna acciones o actitudes de personas que pretendan interrumpir por la fuerza el proceso democrático' in fz.replace('  ', ' ') and 'no puede tolerar en forma alguna acciones o actitudes de personas que pretendan interrumpir por la fuerza el proceso democrático' in teoria_txt)

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
def num(i): return EJ[i]['check']['valor']
def valores(i): return EJ[i]['check']['valores']
cierto('gc2: 1981', valores('gc2') == [str(ANIO['dimision'])])
cierto('gc4: 1982', valores('gc4') == [str(ANIO['elec82'])])
cierto('gc6: 1986', valores('gc6') == [str(ANIO['cee_entrada'])])
cierto('gc10: 2011', valores('gc10') == [str(ANIO['eta_cese'])])
cierto('gc11: 2018', valores('gc11') == [str(ANIO['eta_disolucion'])])
cierto('gc1: UCD, 1 de marzo de 1979', correcta('gc1') == 'UCD' and ANIO['elec79'] == 1979)
cierto('gc3: Tejero', 'Tejero' in correcta('gc3'))
cierto('gc5: González, 1982-1996 (investido el 2-12-1982)', correcta('gc5') == 'Felipe González' and '2 de diciembre de 1982' in ' '.join(EJ['gc5']['pasos']) and FECHA['gonzalez_inv'] == '1982-12-02')
cierto('gc7: 1 de enero de 2002 = euro físico', 'euros' in correcta('gc7') and FECHA['euro_fisico'] == '2002-01-01')
cierto('gc8: 11-M, 192 muertos', 'trenes de Madrid' in correcta('gc8') and '192' in ' '.join(EJ['gc8']['pasos']))
cierto('gc9: Zapatero investido el 16-4-2004', correcta('gc9').endswith('Zapatero') and '16 de abril de 2004' in ' '.join(EJ['gc9']['pasos']) and FECHA['zapatero_inv'] == '2004-04-16')
cierto('gc12: Felipe VI, 19 de junio de 2014', correcta('gc12') == 'Felipe VI' and FECHA['felipe_proclamado'] == '2014-06-19')
cierto('gc13: artículo 155 aprobado el 27-10-2017', correcta('gc13') == 'El artículo 155' and '27 de octubre de 2017' in ' '.join(EJ['gc13']['pasos']) and FECHA['art155'] == '2017-10-27')
cierto('gc15: 176 de 350', correcta('gc15') == '176' and 350 // 2 + 1 == 176)
cierto('gc20: años de las cuatro leyes', [correcta('gc20', i) for i in range(4)] == [str(ANIO[k]) for k in ('violencia_genero', 'matrimonio', 'dependencia', 'igualdad')])
cierto('gc14: OTAN 1982 (Calvo-Sotelo), CEE 1986, euro 1999, matrimonio 2005', [correcta('gc14', i) for i in range(4)] == ['Ingreso en la OTAN (1982)', 'Ingreso en la CEE (1986)', 'Entrada en el euro (1999)', 'Matrimonio igualitario (2005)']
       and [ANIO[k] for k in ('otan82', 'cee_entrada', 'euro_entrada', 'matrimonio')] == [1982, 1986, 1999, 2005])
cierto('gc16: Suárez dimitió el 29 de enero, antes del golpe', EJ['gc16']['check'][0]['ok'] == 1 and '29 de enero de 1981' in correcta('gc16', 1) and FECHA['dimision'] < FECHA['golpe'])
cierto('gc17: referéndum 1986 con el PSOE', EJ['gc17']['check'][0]['ok'] == 0 and 'González' in correcta('gc17', 1))
cierto('gc19: moción de 2018 la primera que prosperó (180 votos)', EJ['gc19']['check'][0]['ok'] == 0 and '180' in correcta('gc19', 1))
cierto('gc42: ETA 2011 cese y 2018 disolución', EJ['gc42']['check'][0]['ok'] == 1 and '2011' in correcta('gc42', 1) and '2018' in correcta('gc42', 1))
def secuencia_ok(i, mapa):
    c = EJ[i]['check']; buenas = 0
    mapa = {k.lower(): v for k, v in mapa.items()}
    for o in c['opciones']:
        fs = [FECHA[mapa[x.strip().lower()]] for x in o.split('→')]
        if fs == sorted(fs) and len(set(fs)) == len(fs): buenas += 1
    fs = [FECHA[mapa[x.strip().lower()]] for x in correcta(i).split('→')]
    return buenas == 1 and fs == sorted(fs)
cierto('gc21: una sola secuencia cronológica y es la marcada', secuencia_ok('gc21', {'Dimisión de Suárez': 'dimision', '23-F': 'golpe', 'ingreso en la OTAN': 'otan82', 'victoria del PSOE': 'elec82', 'Victoria del PSOE': 'elec82'}))
cierto('gc22: una sola secuencia cronológica y es la marcada', secuencia_ok('gc22', {'Ingreso en la CEE': 'cee_entrada', 'Maastricht': 'maastricht', 'euro': 'euro_entrada', 'fin de la mili': 'servicio_militar'}))
cierto('gc23: una sola secuencia cronológica y es la marcada', secuencia_ok('gc23', {'11-M': 'atentado11m', 'Ley de Violencia de Género': 'violencia_genero', 'quiebra de Lehman': 'lehman', 'cese de ETA': 'eta_cese'}))
cierto('gc24: una sola secuencia cronológica y es la marcada', secuencia_ok('gc24', {'Abdicación': 'abdica_anuncio', 'elecciones de 2015': 'elec15', 'referéndum del 1-O': 'ref_1o', 'moción de censura': 'mocion'}))
cierto('gc32: 2 días entre el golpe y la investidura', num('gc32') == (d(FECHA['calvo']) - d(FECHA['golpe'])).days)
cierto('gc33: 13 años completos entre las investiduras de González y Aznar', num('gc33') == anios(d(FECHA['gonzalez_inv']), d(FECHA['aznar_inv'])))
cierto('gc34: 3 días entre el 11-M y las elecciones', num('gc34') == (d(FECHA['elec04']) - d(FECHA['atentado11m'])).days)
cierto('gc35: 17 días entre anuncio y proclamación', num('gc35') == (d(FECHA['felipe_proclamado']) - d(FECHA['abdica_anuncio'])).days)
cierto('gc36: 19 meses completos entre la investidura de Rajoy y la moción', num('gc36') == meses(d(FECHA['rajoy_inv']), d(FECHA['mocion'])))
cierto('gc37: 99 días de estado de alarma (datetime)', num('gc37') == (d(FECHA['alarma_fin']) - d(FECHA['alarma'])).days)
cierto('gc38: 6 años completos entre el cese y la disolución de ETA', num('gc38') == anios(d(FECHA['eta_cese']), d(FECHA['eta_disolucion'])))
cierto('gc39: 202 − 176 = 26 escaños', num('gc39') == 202 - (350 // 2 + 1) == 26)
cierto('gc40: mensaje del Rey de febrero de 1981', 'Rey' in correcta('gc40') and '24 de febrero de 1981' in EJ['gc40']['enunciado'])
cierto('gc41: artículo 155', '155' in correcta('gc41'))
cierto('gc27: plan de ajuste de mayo de 2010', 'funcionarios' in correcta('gc27') and 'pensiones' in correcta('gc27') and FECHA['ajuste'][:7] == '2010-05')

# actividades «ordenar» y clasificar
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden14']['items']]
ys = [anyo_de(t) for t in its]
cierto('orden14: años crecientes, estrictos y de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) == 6 and ys == [ANIO[k] for k in ('golpe', 'cee_entrada', 'juegos', 'atentado11m', 'art155', 'coalicion')])
for k in ('territorio', 'gobiernos', 'leyes14'):
    its_ = T['datos'][k]['items']
    cierto(f'{k}: 8 ítems, 4 y 4', len(its_) == 8 and sum(i['c'] for i in its_) == 4 and [i['c'] for i in its_] == [0, 1] * 4 if k != 'territorio' else len(its_) == 8 and sum(i['c'] for i in its_) == 4)
YR = {'Estatutos de Cataluña y País Vasco': 'estatutos79', 'Atentado de Hipercor': None, 'Pactos autonómicos': 'pactos_aut', 'Asesinato de Miguel Ángel Blanco': None,
      'Sentencia del Tribunal Constitucional sobre el Estatut': 'stc_estatut', 'Atentados del 11-M': 'atentado11m', 'Aplicación del artículo 155': 'art155', 'Atentados de Barcelona y Cambrils': 'atentado17',
      'Reconversión industrial': 'reconversion84', 'Entrada en el euro': 'euro_entrada', 'Ley General de Sanidad': 'sanidad', 'Fin del servicio militar obligatorio': 'servicio_militar',
      'Matrimonio igualitario': 'matrimonio', 'Reforma laboral': 'reforma_laboral', 'Ley de Dependencia': 'dependencia', 'Rescate bancario': 'rescate', 'Ley de Igualdad': 'igualdad',
      'Reforma del artículo 135': 'art135', 'Ley del aborto de plazos': 'aborto10', 'Ley de Violencia de Género': 'violencia_genero'}
for k in ('territorio', 'gobiernos', 'leyes14'):
    for i in T['datos'][k]['items']:
        nom = i['t'].split(' (')[0]
        cl = YR.get(nom, 'x')
        if cl in (None, 'x'):
            cierto(f'{k}: «{nom}» con año válido (1987 Hipercor / 1997 Ermua / 2012 rescate)', (nom == 'Atentado de Hipercor' and anyo_de(i['t']) == 1987) or (nom.startswith('Asesinato de Miguel') and anyo_de(i['t']) == 1997) or (cl == 'x' and False))
        else:
            cierto(f'{k}: «{nom}» año {anyo_de(i["t"])} = HECHOS', anyo_de(i['t']) == ANIO[cl])
cierto('gobiernos: PSOE = reconversión, sanidad, matrimonio, dependencia; PP = euro, mili, reforma laboral, rescate',
       [i['t'].split(' (')[0] for i in T['datos']['gobiernos']['items'] if i['c'] == 0] == ['Reconversión industrial', 'Ley General de Sanidad', 'Matrimonio igualitario', 'Ley de Dependencia']
       and [i['t'].split(' (')[0] for i in T['datos']['gobiernos']['items'] if i['c'] == 1] == ['Entrada en el euro', 'Fin del servicio militar obligatorio', 'Reforma laboral', 'Rescate bancario'])
cierto('leyes14: antes de 2008 (c=0) con año < 2008 y desde 2008 (c=1) con año > 2008',
       all((anyo_de(i['t']) < 2008) == (i['c'] == 0) and anyo_de(i['t']) != 2008 for i in T['datos']['leyes14']['items']))
cierto('territorio: autonomía/territorio (c=0) y terrorismo (c=1) por tema',
       [i['t'].split(' (')[0] for i in T['datos']['territorio']['items'] if i['c'] == 1] == ['Atentado de Hipercor', 'Asesinato de Miguel Ángel Blanco', 'Atentados del 11-M', 'Atentados de Barcelona y Cambrils'])
pers = T['datos']['personajes']['pares']
cierto('personajes: 8 pares con nombres distintos', len(pers) == 8 and len({p[0] for p in pers}) == 8)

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
for k, dd in T['datos'].items():
    for p in dd.get('preguntas', []):
        cierto(f'{k}: una respuesta correcta válida y opciones distintas', 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))
    for it in dd.get('items', []):
        if 'c' in it: cierto(f'{k}: categoría válida', 0 <= it['c'] < len(dd['categorias']))
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas14']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz14']['preguntas']) >= 12 and len(T['datos']['errores']['preguntas']) >= 8)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
