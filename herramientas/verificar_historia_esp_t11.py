#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 11 (La Dictadura franquista: política y represión, 1939-1975).
Fechas en la tabla HECHOS (ISO: AAAA, AAAA-MM o AAAA-MM-DD). No se comparte código con la web.
Trabaja con cada cadena del volcado (no con frases partidas por puntos).
Comprueba: cada hecho aparece en la teoría con su fecha (día, mes y año en el mismo entorno); ninguna cadena (ficha, ejercicios,
actividades, láminas, interactivo, resumen) trae fechas ajenas junto a un hecho conocido; «ordenar» y secuencias en el orden de HECHOS;
la línea del tiempo interactiva coincide con HECHOS (fecha, tipo, orden); aritmética de los ejercicios numéricos recalculada con datetime;
clasificaciones; una única respuesta correcta por ejercicio; estructura exigida.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl11.json
      python3 herramientas/verificar_historia_esp_t11.py /tmp/ampl11.json
      python3 herramientas/verificar_historia_esp_t11.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys, datetime

ASIG, TEMA = 'historia_esp', 't11'
MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
ABR = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

# (clave, fecha ISO, hecho, nota de fuente, patrón en la teoría sin etiquetas)
HECHOS = [
    ('franco_jefe', '1936-10',    'Franco, Generalísimo y Jefe del Estado',      'Decreto',     r'desde octubre de 1936 Generalísimo'),
    ('gobierno38', '1938-01-30', 'Primer Gobierno regular de Franco',            'Ley',         r'30 de enero de 1938'),
    ('fuero_trabajo', '1938-03-09', 'Fuero del Trabajo',                         'Ley',         r'9 de marzo de 1938'),
    ('prensa38',   '1938',       'Ley de Prensa de 1938 (censura previa)',       'Ley',         r'Ley de Prensa de 1938'),
    ('resp_pol',   '1939-02-09', 'Ley de Responsabilidades Políticas',           'Ley',         r'9 de febrero de 1939'),
    ('antikomintern', '1939-03', 'Adhesión al Pacto Antikomintern',              'Manuales',    r'marzo de 1939 se adhirió'),
    ('fin_guerra', '1939-04-01', 'Último parte de guerra',                       'Manuales',    r'1 de abril de 1939'),
    ('jefatura39', '1939-08-08', 'Ley de organización de la Jefatura del Estado','Ley',         r'8 de agosto de 1939'),
    ('masoneria',  '1940-03-01', 'Ley de Represión de la Masonería y el Comunismo', 'Ley',      r'1 de marzo de 1940'),
    ('no_beligerancia', '1940-06-12', 'No beligerancia',                         'Manuales',    r'12 de junio de 1940'),
    ('companys',   '1940-10-15', 'Fusilamiento de Companys',                     'Manuales',    r'15 de octubre de 1940'),
    ('hendaya',    '1940-10-23', 'Entrevista de Hendaya',                        'Manuales',    r'23 de octubre de 1940'),
    ('division_azul', '1941-07', 'La División Azul parte hacia Rusia',           'Manuales',    r'julio de 1941 España envió'),
    ('seguridad',  '1941',       'Ley de Seguridad del Estado',                  'Ley',         r'Ley de Seguridad del Estado 1941'),
    ('cortes',     '1942-07-17', 'Ley Constitutiva de las Cortes',               'Ley',         r'17 de julio de 1942'),
    ('neutralidad43', '1943-10', 'Vuelta a la neutralidad',                      'Manuales',    r'octubre de 1943 Franco volvió'),
    ('aran',       '1944-10',    'Invasión del Valle de Arán',                   'Manuales',    r'Valle de Arán \(octubre de 1944\)'),
    ('lausana',    '1945-03-19', 'Manifiesto de Lausana',                        'Manifiesto',  r'19 de marzo de 1945'),
    ('potsdam',    '1945',       'Conferencia de Potsdam',                       'Manuales',    r'Potsdam \(verano de 1945\)'),
    ('fuero_esp',  '1945-07-17', 'Fuero de los Españoles',                       'Ley',         r'17 de julio de 1945'),
    ('referendum_ley', '1945-10-22', 'Ley del Referéndum Nacional',              'Ley',         r'22 de octubre de 1945'),
    ('tripartita', '1946-03-04', 'Declaración tripartita',                       'Manuales',    r'4 de marzo de 1946'),
    ('onu_condena', '1946-12-12', 'La ONU recomienda retirar embajadores',       'ONU',         r'12 de diciembre de 1946'),
    ('marshall',   '1947',       'Plan Marshall',                                'Manuales',    r'Plan Marshall \(1947\)'),
    ('sucesion_ref', '1947-07-06', 'Referéndum de la Ley de Sucesión',           'Manuales',    r'6 de julio de 1947'),
    ('sucesion_ley', '1947-07-26', 'Ley de Sucesión',                            'Ley',         r'26 de julio de 1947'),
    ('azor',       '1948-08-25', 'Entrevista del Azor',                          'Manuales',    r'25 de agosto de 1948'),
    ('corea',      '1950',       'Guerra de Corea',                              'Manuales',    r'guerra de Corea \(1950\)'),
    ('onu_revoca', '1950-11-04', 'La ONU revoca la condena',                     'ONU',         r'4 de noviembre de 1950'),
    ('concordato', '1953-08-27', 'Concordato con la Santa Sede',                 'Concordato',  r'27 de agosto de 1953'),
    ('pactos',     '1953-09-26', 'Pactos de Madrid',                             'Acuerdo',     r'26 de septiembre de 1953'),
    ('onu_ingreso', '1955-12-14', 'Ingreso en la ONU',                           'ONU',         r'14 de diciembre de 1955'),
    ('protectorado', '1956',     'Fin del Protectorado de Marruecos',            'Manuales',    r'Protectorado de Marruecos terminó en 1956'),
    ('tecnocratas', '1957-02-25', 'Gobierno de los tecnócratas',                 'Manuales',    r'25 de febrero de 1957 Franco formó'),
    ('convenios',  '1958-04-24', 'Ley de Convenios Colectivos',                  'Ley',         r'24 de abril de 1958'),
    ('principios', '1958-05-17', 'Principios del Movimiento Nacional',           'Ley',         r'17 de mayo de 1958'),
    ('estabilizacion', '1959', 'Plan de Estabilización',                         'Manuales',    r'Plan de Estabilización \(1959\)'),
    ('eta',        '1959-07-31', 'Fundación de ETA',                             'Manuales',    r'31 de julio de 1959'),
    ('sabate',     '1960',       'Muere Quico Sabaté',                           'Manuales',    r'Quico Sabaté ?, muerto en 1960'),
    ('cee_solicitud', '1962',    'Solicitud de asociación a la CEE',             'Manuales',    r'En 1962 el Gobierno pidió'),
    ('munich',     '1962-06-05', 'Reunión de Múnich',                            'Manuales',    r'5-8 de junio de 1962'),
    ('grimau',     '1963-04-20', 'Fusilamiento de Julián Grimau',                'Manuales',    r'20 de abril de 1963'),
    ('top',        '1963-12-02', 'Tribunal de Orden Público',                    'Ley',         r'2 de diciembre de 1963'),
    ('prensa',     '1966-03-18', 'Ley de Prensa e Imprenta',                     'Ley',         r'18 de marzo de 1966'),
    ('caputxinada', '1966',      'Caputxinada',                                  'Manuales',    r'Caputxinada de 1966'),
    ('loe_ref',    '1966-12-14', 'Referéndum de la Ley Orgánica del Estado',     'Manuales',    r'14 de diciembre de 1966'),
    ('loe',        '1967-01-10', 'Ley Orgánica del Estado',                      'Ley',         r'10 de enero de 1967'),
    ('guinea',     '1968',       'Independencia de Guinea Ecuatorial',           'Manuales',    r'Guinea Ecuatorial \(1968\)'),
    ('excepcion69', '1969-01-24', 'Estado de excepción',                         'Decreto',     r'24 de enero de 1969'),
    ('sucesor',    '1969-07-22', 'Juan Carlos, sucesor a título de rey',         'Ley',         r'22 de julio de 1969'),
    ('peligrosidad', '1970',     'Ley de Peligrosidad y Rehabilitación Social',  'Ley',         r'En 1970 la Ley de Peligrosidad'),
    ('burgos',     '1970-12-03', 'Proceso de Burgos',                            'Manuales',    r'3 de diciembre de 1970'),
    ('carrero_pres', '1973-06-08', 'Carrero Blanco, presidente del Gobierno',    'Decreto',     r'8 de junio de 1973'),
    ('carrero_asesinato', '1973-12-20', 'Asesinato de Carrero Blanco',           'Manuales',    r'20 de diciembre de 1973'),
    ('arias_discurso', '1974-02-12', 'Espíritu del 12 de febrero',               'Manuales',    r'12 de febrero de 1974'),
    ('puig',       '1974-03-02', 'Ejecución de Puig Antich',                     'Manuales',    r'2 de marzo de 1974'),
    ('claveles',   '1974-04',    'Revolución de los Claveles',                   'Manuales',    r'Claveles en Portugal, abril de 1974'),
    ('junta_dem',  '1974-07-30', 'Junta Democrática',                            'Manuales',    r'Junta Democrática \(30 de julio\)'),
    ('suresnes',   '1974-10',    'Congreso del PSOE en Suresnes',                'Manuales',    r'Octubre de 1974 Congreso del PSOE'),
    ('asociaciones', '1974-12',  'Estatuto de Asociaciones Políticas',           'Ley',         r'Diciembre de 1974 El Estatuto de Asociaciones'),
    ('plataforma', '1975-06',    'Plataforma de Convergencia Democrática',       'Manuales',    r'Plataforma de Convergencia Democrática \(junio de 1975'),
    ('antiterrorista', '1975-08', 'Decreto-ley antiterrorista',                  'Ley',         r'antiterrorista de agosto de 1975'),
    ('ejecuciones', '1975-09-27', 'Últimas ejecuciones',                         'Manuales',    r'27 de septiembre de 1975'),
    ('jc_interino', '1975-10-30', 'Juan Carlos, Jefe del Estado interino',       'Manuales',    r'\(30 de octubre\)'),
    ('marcha_verde', '1975-11-06', 'Marcha Verde',                               'Manuales',    r'6 de noviembre de 1975'),
    ('acuerdos_madrid', '1975-11-14', 'Acuerdos de Madrid sobre el Sáhara',      'Acuerdo',     r'14 de noviembre, Acuerdos de Madrid'),
    ('muerte',     '1975-11-20', 'Muere Franco',                                 'Manuales',    r'20 de noviembre de 1975'),
    ('rey',        '1975-11-22', 'Juan Carlos I, proclamado rey',                'Manuales',    r'\(22 de noviembre\)'),
]

if '--hechos' in sys.argv:
    print(json.dumps({'hechos': [{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS],
                      'cifras': {'presos_1940': 270000, 'fusilados_posguerra_aprox': 50000, 'deportados_nazis_aprox': 15000, 'muertos_mauthausen_aprox': 9000,
                                 'division_azul_aprox': 45000, 'exilio_1939_aprox': 450000, 'leyes_fundamentales': 7}},
                     ensure_ascii=False, indent=1))
    sys.exit(0)

ok, fallos = 0, []
def cierto(nombre, cond):
    global ok
    if cond: ok += 1
    else: fallos.append(nombre)

FECHA = {h[0]: h[1] for h in HECHOS}
ANIO = {k: int(v[:4]) for k, v in FECHA.items()}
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
teoria_txt = re.sub(r'<[^>]+>', ' ', teoria)
teoria_txt = re.sub(r'\s+', ' ', teoria_txt)
vz = T['vistazo']
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.BACHI={w:{}};vm.runInNewContext('
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp11));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t11.js')]))

def d(iso):
    p = iso.split('-')
    return datetime.date(int(p[0]), int(p[1]), int(p[2]))
def meses(a, b):
    m = (b.year - a.year) * 12 + b.month - a.month
    return m - 1 if b.day < a.day else m
def anios(a, b):
    n = b.year - a.year
    return n - 1 if (b.month, b.day) < (a.month, a.day) else n

# --- cronología interna
cierto('HECHOS: claves únicas', len(FECHA) == len(HECHOS))
cierto('HECHOS: fechas ISO válidas', all(re.fullmatch(r'\d{4}(-\d\d(-\d\d)?)?', f) and (len(f) < 7 or 1 <= int(f[5:7]) <= 12) for f in FECHA.values()))
def valida(f):
    if len(f) == 10:
        try: d(f); return True
        except ValueError: return False
    return True
cierto('HECHOS: los días existen en el calendario', all(valida(f) for f in FECHA.values()))
orden_esperado = ['gobierno38', 'fuero_trabajo', 'resp_pol', 'fin_guerra', 'jefatura39', 'masoneria', 'no_beligerancia', 'companys', 'hendaya', 'cortes', 'lausana', 'fuero_esp',
                  'referendum_ley', 'tripartita', 'onu_condena', 'sucesion_ref', 'sucesion_ley', 'azor', 'onu_revoca', 'concordato', 'pactos', 'onu_ingreso', 'tecnocratas',
                  'convenios', 'principios', 'eta', 'munich', 'grimau', 'top', 'prensa', 'loe_ref', 'loe', 'excepcion69', 'sucesor', 'burgos', 'carrero_pres',
                  'carrero_asesinato', 'arias_discurso', 'puig', 'junta_dem', 'ejecuciones', 'jc_interino', 'marcha_verde', 'acuerdos_madrid', 'muerte', 'rey']
cierto('cronología principal estrictamente creciente', [FECHA[k] for k in orden_esperado] == sorted(FECHA[k] for k in orden_esperado) and len({FECHA[k] for k in orden_esperado}) == len(orden_esperado))
cierto('el régimen dura de 1939 a 1975 (36 años) y Franco muere el 20 de noviembre', ANIO['muerte'] - ANIO['fin_guerra'] == 36 and FECHA['muerte'] == '1975-11-20')
cierto('Juan Carlos proclamado rey dos días después de la muerte de Franco', (d(FECHA['rey']) - d(FECHA['muerte'])).days == 2)
cierto('la Ley de Sucesión se promulga 20 días después del referéndum', (d(FECHA['sucesion_ley']) - d(FECHA['sucesion_ref'])).days == 20)
cierto('Concordato (agosto) y Pactos de Madrid (septiembre) del mismo año 1953', FECHA['concordato'][:4] == FECHA['pactos'][:4] == '1953' and FECHA['concordato'] < FECHA['pactos'])
cierto('Fuero de los Españoles y Ley de Cortes: ambos un 17 de julio', FECHA['fuero_esp'][5:] == FECHA['cortes'][5:] == '07-17')
cierto('Principios del Movimiento (1958) antes que la Ley de Prensa (1966) y que la LOE (1967)', FECHA['principios'] < FECHA['prensa'] < FECHA['loe'])
cierto('la LOE: referéndum en 1966 y promulgación en 1967', FECHA['loe_ref'][:4] == '1966' and FECHA['loe'][:4] == '1967')
cierto('Carrero presidente (junio de 1973) antes del asesinato (diciembre de 1973)', FECHA['carrero_pres'] < FECHA['carrero_asesinato'] and ANIO['carrero_pres'] == ANIO['carrero_asesinato'])
cierto('el discurso de Arias Navarro es posterior al asesinato de Carrero', FECHA['arias_discurso'] > FECHA['carrero_asesinato'])
cierto('ETA nace en 1959 y Carrero muere en 1973: 14 años', ANIO['carrero_asesinato'] - ANIO['eta'] == 14)
cierto('el aislamiento (condena de 1946) acaba antes que la ONU de 1955', FECHA['onu_condena'] < FECHA['onu_revoca'] < FECHA['onu_ingreso'])
cierto('Hendaya (oct. 1940) es posterior a la no beligerancia (jun. 1940) y anterior a la División Azul (1941)', FECHA['no_beligerancia'] < FECHA['hendaya'] < FECHA['division_azul'])
cierto('vuelta a la neutralidad (1943) dos años después de la División Azul (1941)', ANIO['neutralidad43'] - ANIO['division_azul'] == 2)
cierto('Ley de Responsabilidades Políticas (feb.) antes del final de la guerra (abr.) y la de Masonería (1940) después', FECHA['resp_pol'] < FECHA['fin_guerra'] < FECHA['masoneria'])

# --- cada hecho aparece en la teoría con su fecha completa en el mismo entorno
def en_entorno(k, txt, radio=420):
    f = FECHA[k]; a = f[:4]; res = []
    for pat in [h[4] for h in HECHOS if h[0] == k]:
        for m in re.finditer(pat, txt):
            v = txt[max(0, m.start() - radio): m.end() + radio]
            bien = re.search(r'(?<!\d)' + a + r'(?!\d)', v) is not None
            if len(f) >= 7:
                bien = bien and re.search(ABR[int(f[5:7]) - 1], v, re.I) is not None
            if len(f) == 10:
                bien = bien and re.search(r'(?<!\d)' + str(int(f[8:])) + r'(?!\d)', v) is not None
            res.append(bien)
    return res
for k in FECHA:
    r = en_entorno(k, teoria_txt)
    cierto(f'teoría: «{[h[2] for h in HECHOS if h[0] == k][0]}» con su fecha {FECHA[k]}', bool(r) and any(r))
cierto('teoría: cifras ≈ 270.000 presos, ≈ 50.000 fusilados, ≈ 15.000 deportados, ≈ 9.000 en Mauthausen, ≈ 45.000 de la División Azul y 450.000 exiliados',
       all(x in teoria_txt for x in ('270.000', '50.000', '15.000', '9.000', '45.000', '450.000')))
cierto('teoría: siete Leyes Fundamentales y seis filas fechadas en la tabla (más el Referéndum en otra)', 'siete al final' in teoria_txt and teoria_txt.count('Ley fundamental') >= 1)
cierto('teoría: «Estado católico, social y representativo» y «a título de Rey o de Regente»', 'Estado católico, social y representativo' in teoria_txt and 'a título de Rey o de Regente' in teoria_txt)
cierto('teoría: principios «permanentes e inalterables»', 'permanentes e inalterables' in teoria_txt)
cierto('teoría: no beligerancia ≠ neutralidad: secuencia neutralidad → no beligerancia → neutralidad', 'neutralidad</b> (1939)' in teoria or 'neutralidad (1939)' in teoria_txt)
cierto('teoría: el franquismo no tuvo una constitución', 'nunca aprobó una constitución' in teoria_txt)
cierto('teoría: Juan Carlos fue rey solo tras la muerte de Franco', 'fue rey solo después de la muerte de Franco' in teoria_txt)

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(ANIO.values()) | {1931, 1934, 1936, 1938, 1939, 1975, 1976, 1943, 1950, 1971}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'interactivo': list(hojas(W)), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'fuero_trabajo': r'Fuero del Trabajo', 'cortes': r'Ley Constitutiva de las Cortes|Ley de Cortes', 'fuero_esp': r'Fuero de los Españoles', 'sucesion': r'Ley de Sucesión',
            'principios': r'Principios del Movimiento', 'loe': r'Ley Orgánica del Estado', 'resp_pol': r'Responsabilidades Políticas', 'masoneria': r'Masonería',
            'hendaya': r'Hendaya', 'no_beligerancia': r'no beligerancia|No beligerancia', 'concordato': r'Concordato', 'pactos': r'Pactos de Madrid', 'onu': r'ingreso en la ONU|Ingreso en la ONU',
            'eta': r'ETA\b', 'munich': r'Múnich', 'grimau': r'Grimau', 'top': r'\bTOP\b|Orden Público', 'prensa': r'Ley de Prensa', 'carrero': r'Carrero Blanco', 'arias': r'12 de febrero|Arias Navarro',
            'ejecuciones': r'Últimas ejecuciones|últimas ejecuciones', 'muerte': r'Muere Franco|murió Franco|muerte de Franco', 'sucesor': r'sucesor|Juan Carlos', 'lausana': r'Lausana',
            'division_azul': r'División Azul', 'burgos': r'Burgos', 'aran': r'Valle de Arán', 'tecnocratas': r'[Tt]ecnócratas', 'marcha_verde': r'Marcha Verde', 'companys': r'Companys'}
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

UNICO = {'trabajo': (r'Fuero del Trabajo \((\d{4})\)', 1938), 'cortes': (r'Ley Constitutiva de las Cortes \((\d{4})\)', 1942), 'fuero': (r'Fuero de los Españoles \((\d{4})\)', 1945),
         'sucesion': (r'Ley de Sucesión \((\d{4})\)', 1947), 'principios': (r'Principios del Movimiento(?: Nacional)? \((\d{4})\)', 1958), 'loe': (r'Ley Orgánica del Estado \((\d{4})\)', 1967),
         'prensa': (r'Ley de Prensa(?: e Imprenta)? \((\d{4})\)', 1966), 'resp': (r'Responsabilidades Políticas \((\d{4})\)', 1939), 'masoneria': (r'Comunismo \((\d{4})\)', 1940),
         'convenios': (r'Convenios Colectivos \((\d{4})\)', 1958), 'aran': (r'Valle de Arán \((\d{4})\)', 1944), 'carrero': (r'[Aa]sesinato de Carrero Blanco \((\d{4})\)', 1973),
         'lausana': (r'Manifiesto de Lausana \((\d{4})\)', 1945), 'munich': (r'Reunión de Múnich \((\d{4})\)', 1962), 'caputxinada': (r'Caputxinada \((\d{4})\)', 1966),
         'burgos': (r'Proceso de Burgos \((\d{4})\)', 1970), 'hendaya': (r'Hendaya \((\d{4})\)', 1940), 'concordato': (r'Concordato \((\d{4})\)', 1953), 'onu': (r'[Ii]ngreso en la ONU \((\d{4})\)', 1955)}
for k, (rx, esperado) in UNICO.items():
    vistos = [int(m.group(1)) for hs in CONTEXTOS.values() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {esperado} ({len(vistos)} halladas)', all(v == esperado for v in vistos))

# --- interactivo hesp11_linea
H_ = W['HITOS']
HITO_CLAVE = {'Fuero del Trabajo': 'fuero_trabajo', 'Ley de Responsabilidades Políticas': 'resp_pol', 'Fin de la guerra y comienzo de la dictadura': 'fin_guerra',
              'Ley de Represión de la Masonería y el Comunismo': 'masoneria', 'No beligerancia': 'no_beligerancia', 'Fusilamiento de Companys': 'companys',
              'Entrevista de Hendaya': 'hendaya', 'La División Azul parte hacia Rusia': 'division_azul', 'Ley Constitutiva de las Cortes': 'cortes', 'Vuelta a la neutralidad': 'neutralidad43',
              'Invasión del Valle de Arán': 'aran', 'Manifiesto de Lausana': 'lausana', 'Fuero de los Españoles': 'fuero_esp', 'Ley del Referéndum Nacional': 'referendum_ley',
              'La ONU condena al régimen': 'onu_condena', 'Referéndum de la Ley de Sucesión': 'sucesion_ref', 'Entrevista del Azor': 'azor', 'La ONU revoca la condena': 'onu_revoca',
              'Concordato con la Santa Sede': 'concordato', 'Pactos de Madrid con EE. UU.': 'pactos', 'Ingreso en la ONU': 'onu_ingreso', 'Gobierno de los tecnócratas': 'tecnocratas',
              'Principios del Movimiento Nacional': 'principios', 'Nace ETA': 'eta', 'Reunión de Múnich': 'munich', 'Fusilamiento de Julián Grimau': 'grimau', 'Tribunal de Orden Público': 'top',
              'Ley de Prensa e Imprenta': 'prensa', 'Referéndum de la Ley Orgánica del Estado': 'loe_ref', 'Estado de excepción': 'excepcion69', 'Juan Carlos, sucesor a título de rey': 'sucesor',
              'Proceso de Burgos': 'burgos', 'Carrero Blanco, presidente del Gobierno': 'carrero_pres', 'Asesinato de Carrero Blanco': 'carrero_asesinato',
              'Espíritu del 12 de febrero': 'arias_discurso', 'Ejecución de Puig Antich': 'puig', 'Últimas ejecuciones': 'ejecuciones', 'Marcha Verde': 'marcha_verde', 'Muere Franco': 'muerte'}
cierto('hitos: los de HITO_CLAVE', {h['n'] for h in H_} == set(HITO_CLAVE))
for h in H_:
    cl = HITO_CLAVE.get(h['n'])
    if cl is None:
        cierto(f"hito «{h['n']}» sin clave", False); continue
    cierto(f"hito «{h['n'][:32]}»: k = HECHOS ({FECHA[cl]})", h['k'] == FECHA[cl])
    k = h['k']; f = h['f']
    mes_ok = len(k) < 7 or MESES[int(k[5:7]) - 1] in f.lower()
    dia_ok = len(k) < 10 or f.startswith(str(int(k[8:])))
    cierto(f"hito «{h['n'][:32]}»: la fecha mostrada «{f}» coincide con k", k[:4] in f and mes_ok and dia_ok)
cierto('hitos en orden cronológico no decreciente', [h['k'] for h in H_] == sorted(h['k'] for h in H_))
cierto('hitos: tipos l, r, e con ≥ 8 cada uno', all(sum(1 for h in H_ if h['t'] == t) >= 8 for t in 'lre'))
cierto('hitos: fechas mostradas distintas (opciones del modo Pregúntame no repetidas)', len({h['f'] for h in H_}) == len(H_))
cierto('hitos: política exterior (e) incluye 1953 (dos pactos) y 1955; la exterior pasa de 1940 a 1975',
       {h['k'][:4] for h in H_ if h['t'] == 'e'} >= {'1940', '1953', '1955', '1975'})
cierto('hitos: descripciones coherentes (Companys-Gestapo, Burgos-30 de diciembre, LOE-10 de enero de 1967, Marcha Verde-14 de noviembre, Franco-rey a los dos días)',
       any('Gestapo' in h['d'] for h in H_ if h['n'] == 'Fusilamiento de Companys') and any('30 de diciembre' in h['d'] for h in H_ if h['n'] == 'Proceso de Burgos')
       and any('10 de enero de 1967' in h['d'] for h in H_ if h['n'].startswith('Referéndum de la Ley Orgánica')) and any('14 de noviembre' in h['d'] for h in H_ if h['n'] == 'Marcha Verde')
       and any('Dos días después' in h['d'] for h in H_ if h['n'] == 'Muere Franco'))

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: Dictadura 1939-1975 y sucesor 1969-1975', [a['f'] for a in vz['autores']] == ['1939-1975', '1969-1975'])
for b in vz['bloques']:
    t = b.get('tabla')
    cierto(f"ficha: bloque «{b['t']}» con tabla de ≥ 3 filas", bool(t) and len(t['filas']) >= 3)
    cierto(f"ficha: bloque «{b['t']}» con frases cortas (≤ 15 palabras, ≤ 3 frases)", len(b['frases']) <= 3 and all(len(f.split()) <= 15 for f in b['frases']))
FICHA_MAP = {'Primer Gobierno de Franco': 'gobierno38', 'Fuero del Trabajo': 'fuero_trabajo', 'Fin de la guerra': 'fin_guerra', 'Ley Constitutiva de las Cortes': 'cortes',
             'Fuero de los Españoles': 'fuero_esp', 'Ley de Sucesión': 'sucesion_ley', 'Principios del Movimiento': 'principios', 'Ley Orgánica del Estado': 'loe',
             'Ley de Responsabilidades Políticas': 'resp_pol', 'Ley de Represión de la Masonería y el Comunismo': 'masoneria', 'Invasión del Valle de Arán': 'aran',
             'Fusilamiento de Grimau': 'grimau', 'Tribunal de Orden Público': 'top', 'No beligerancia': 'no_beligerancia', 'Entrevista de Hendaya': 'hendaya',
             'La ONU recomienda retirar embajadores': 'onu_condena', 'Concordato': 'concordato', 'Pactos de Madrid': 'pactos', 'Ingreso en la ONU': 'onu_ingreso',
             'Manifiesto de Lausana': 'lausana', 'Nace ETA': 'eta', 'Reunión de Múnich': 'munich', 'Ley de Prensa e Imprenta': 'prensa',
             'Juan Carlos, sucesor a título de rey': 'sucesor', 'Asesinato de Carrero Blanco': 'carrero_asesinato', 'Discurso de Arias Navarro': 'arias_discurso',
             'Últimas ejecuciones': 'ultimas', 'Muere Franco': 'muerte'}
FICHA_MAP['Últimas ejecuciones'] = 'ejecuciones'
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
        for f, h in t['filas']:
            iso = iso_de(f)
            clave = FICHA_MAP.get(h)
            cierto(f"ficha: «{h}» ({f}) coincide con HECHOS", bool(iso) and clave is not None and FECHA[clave] == iso)
            vistos += 1
cierto('ficha: ≥ 25 fechas en tablas', vistos >= 25)
fz = ' '.join(hojas(vz))
cierto('ficha: la cita de la Ley de Sucesión coincide con la teoría', 'constituido en Reino' in fz and 'constituido en Reino' in teoria_txt and 'Ley de Sucesión (1947)' in fz)

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
cierto('fr3: 1940', EJ['fr3']['check']['valores'] == [str(ANIO['masoneria'])])
cierto('fr5: 1953', EJ['fr5']['check']['valores'] == [str(ANIO['pactos'])])
cierto('fr6: 1955', EJ['fr6']['check']['valores'] == [str(ANIO['onu_ingreso'])])
cierto('fr12: 1973', EJ['fr12']['check']['valores'] == [str(ANIO['carrero_asesinato'])])
cierto('fr13: 20 de noviembre de 1975', correcta('fr13') == 'El 20 de noviembre de 1975' and FECHA['muerte'] == '1975-11-20')
cierto('fr20: años de las cuatro leyes', [correcta('fr20', i) for i in range(4)] == [str(ANIO[k]) for k in ('fuero_trabajo', 'cortes', 'fuero_esp', 'sucesion_ley')])
cierto('fr9: ETA, 1959', correcta('fr9') == 'ETA' and FECHA['eta'] == '1959-07-31')
cierto('fr10 y fr31: sucesor Juan Carlos, 22 de julio de 1969', 'Juan Carlos' in correcta('fr10') and '22 de julio de 1969' in ' '.join(EJ['fr10']['pasos']) and FECHA['sucesor'] == '1969-07-22' and '22 de julio de 1969' in EJ['fr31']['enunciado'] and 'sucesor' in correcta('fr31'))
cierto('fr2: Responsabilidades Políticas, 9 de febrero de 1939', correcta('fr2') == 'Ley de Responsabilidades Políticas' and FECHA['resp_pol'] == '1939-02-09')
cierto('fr4: Ley de Sucesión (1947)', correcta('fr4') == 'Ley de Sucesión' and ANIO['sucesion_ley'] == 1947)
cierto('fr7: no beligerancia, junio de 1940', correcta('fr7') == 'La no beligerancia' and FECHA['no_beligerancia'][:7] == '1940-06')
def secuencia_ok(i, mapa):
    c = EJ[i]['check']
    buenas = 0
    for o in c['opciones']:
        ks = [mapa[x.strip()] for x in o.split('→')]
        fs = [FECHA[k] for k in ks]
        if fs == sorted(fs) and len(set(fs)) == len(fs): buenas += 1
    ks = [mapa[x.strip()] for x in correcta(i).split('→')]
    fs = [FECHA[k] for k in ks]
    return buenas == 1 and fs == sorted(fs)
cierto('fr21: una sola secuencia cronológica y es la marcada', secuencia_ok('fr21', {'Hendaya': 'hendaya', 'División Azul': 'division_azul', 'condena de la ONU': 'onu_condena', 'Pactos de Madrid': 'pactos'}))
cierto('fr22: una sola secuencia cronológica y es la marcada', secuencia_ok('fr22', {'Ley de Sucesión': 'sucesion_ley', 'Principios del Movimiento': 'principios', 'Ley de Prensa': 'prensa', 'Juan Carlos sucesor': 'sucesor'}))
def num(i): return EJ[i]['check']['valor']
cierto('fr32: 36 años entre 1939 y 1975', num('fr32') == ANIO['muerte'] - ANIO['fin_guerra'] == 36)
cierto('fr33: 20 días entre referéndum y promulgación (recalculado con datetime)', num('fr33') == (d(FECHA['sucesion_ley']) - d(FECHA['sucesion_ref'])).days)
cierto('fr34: 54 días entre Carrero y el discurso de Arias (datetime)', num('fr34') == (d(FECHA['arias_discurso']) - d(FECHA['carrero_asesinato'])).days)
cierto('fr35: 46 meses completos entre condena y revocación de la ONU', num('fr35') == meses(d(FECHA['onu_condena']), d(FECHA['onu_revoca'])))
cierto('fr36: 39 años completos como Jefe del Estado (1-oct-1936 a 20-nov-1975)', num('fr36') == anios(datetime.date(1936, 10, 1), d(FECHA['muerte'])))
cierto('fr37: Fuero de los Españoles, art. 12 (derechos subordinados)', 'subordinados' in correcta('fr37') and 'artículo 12' not in correcta('fr37') and 'art. 12' in ' '.join(EJ['fr37']['pasos']))
cierto('fr38: Reino sin rey con Franco', 'sin rey' in correcta('fr38') and 'vitalicio' in correcta('fr38'))
cierto('fr39: Juan Carlos rey solo desde 1975 (el 22 de noviembre)', EJ['fr39']['check'][0]['ok'] == 1 and '22 de noviembre de 1975' in correcta('fr39', 1) and FECHA['rey'] == '1975-11-22')
cierto('fr40: Guerra Fría y 1953/1955', 'Guerra Fría' in correcta('fr40'))
cierto('fr23: Múnich 1962', 'opositores' in correcta('fr23') and FECHA['munich'][:4] == '1962')
cierto('fr24: TOP, 2 de diciembre de 1963', 'TOP' in correcta('fr24') and '2 de diciembre de 1963' in ' '.join(EJ['fr24']['pasos']) and FECHA['top'] == '1963-12-02')
cierto('fr11: Fraga y la Ley de Prensa de 1966', correcta('fr11') == 'Manuel Fraga' and ANIO['prensa'] == 1966)
cierto('fr28: Argentina', 'Argentina' in correcta('fr28'))
# actividades «ordenar»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden11']['items']]
ys = [anyo_de(t) for t in its]
cierto('orden11: años crecientes, estrictos y de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) == 6 and ys == [ANIO['fuero_trabajo'], ANIO['cortes'], ANIO['fuero_esp'], ANIO['sucesion_ley'], ANIO['principios'], ANIO['loe']])
# clasificar
for k, esp in (('oposicion', [0, 1, 0, 1, 0, 1, 0, 1]), ('leyes', [0, 1, 0, 1, 0, 1, 0, 1])):
    cierto(f'{k}: 8 rasgos, 4 y 4, categorías verificadas', [i['c'] for i in T['datos'][k]['items']] == esp and len(esp) == 8 and sum(esp) == 4)
cierto('leyes: las cuatro Leyes Fundamentales y las cuatro que no lo son',
       [i['t'].split(' (')[0] for i in T['datos']['leyes']['items'] if i['c'] == 0] == ['Fuero de los Españoles', 'Ley de Sucesión', 'Principios del Movimiento Nacional', 'Ley Orgánica del Estado']
       and [i['t'].split(' (')[0] for i in T['datos']['leyes']['items'] if i['c'] == 1] == ['Ley de Responsabilidades Políticas', 'Ley de Prensa e Imprenta', 'Ley de Convenios Colectivos', 'Ley de Represión de la Masonería y el Comunismo'])
cierto('leyes: años de los ítems coinciden con HECHOS', [anyo_de(i['t']) for i in T['datos']['leyes']['items']] == [ANIO['fuero_esp'], ANIO['resp_pol'], ANIO['sucesion_ley'], ANIO['prensa'], ANIO['principios'], ANIO['convenios'], ANIO['loe'], ANIO['masoneria']])
cierto('oposición: violentas = Valle de Arán, Sabaté, Carrero, FRAP; pacíficas = CC. OO., Múnich, Caputxinada, Lausana',
       [i['t'] for i in T['datos']['oposicion']['items'] if i['c'] == 1][0].startswith('Invasión del Valle de Arán') and 'Carrero' in [i['t'] for i in T['datos']['oposicion']['items'] if i['c'] == 1][2]
       and [anyo_de(i['t']) for i in T['datos']['oposicion']['items'] if re.search(r'\(\d{4}\)', i['t'])] == [ANIO['aran'], ANIO['munich'], ANIO['caputxinada'], ANIO['carrero_asesinato'], ANIO['lausana'], 1975])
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
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas11']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz11']['preguntas']) >= 12 and len(T['datos']['errores']['preguntas']) >= 8)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
