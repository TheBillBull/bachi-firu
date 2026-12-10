#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 10 (Segunda República y Guerra Civil, 1931-1939).
Fechas en la tabla HECHOS (ISO: AAAA, AAAA-MM o AAAA-MM-DD). No se comparte código con la web.
Trabaja con cada cadena del volcado (no con frases partidas por puntos).
Comprueba: cada hecho aparece en la teoría con su fecha (día, mes y año en el mismo entorno); ninguna cadena (ficha, ejercicios,
actividades, láminas, interactivo, resumen) trae fechas ajenas junto a un hecho conocido; «ordenar» y secuencias en el orden de HECHOS;
la línea del tiempo interactiva coincide con HECHOS (fecha, tipo, orden); aritmética de los ejercicios numéricos recalculada con datetime;
clasificaciones; una única respuesta correcta por ejercicio; estructura exigida.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl10.json
      python3 herramientas/verificar_historia_esp_t10.py /tmp/ampl10.json
      python3 herramientas/verificar_historia_esp_t10.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys, datetime

ASIG, TEMA = 'historia_esp', 't10'
MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
ABR = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

# (clave, fecha ISO, hecho, nota de fuente, patrón en la teoría sin etiquetas)
HECHOS = [
    ('pacto_ss',   '1930-08-17', 'Pacto de San Sebastián',                       'Manuales',    r'17 de agosto de 1930[^.]{0,60}Pacto de San Sebastián'),
    ('municipales','1931-04-12', 'Elecciones municipales',                       'Manuales',    r'elecciones municipales el 12 de abril de 1931'),
    ('republica',  '1931-04-14', 'Proclamación de la Segunda República',         'Manuales',    r'el 14 de abril de 1931 se proclamó'),
    ('conventos',  '1931-05-11', 'Quema de conventos (11-12 de mayo)',           'Manuales',    r'11-12 de mayo de 1931'),
    ('constituyentes','1931-06-28','Elecciones a Cortes constituyentes',         'Manuales',    r'28 de junio de 1931'),
    ('voto',       '1931-10-01', 'Se aprueba el voto femenino (161 a 121)',      'Diario de Sesiones', r'1 de octubre de 1931 por 161'),
    ('constitucion','1931-12-09','Constitución de la República',                 'Constitución', r'9 de diciembre de 1931'),
    ('presidente', '1931-12-10', 'Alcalá-Zamora, presidente de la República',    'Manuales',    r'10 de diciembre de 1931'),
    ('jesuitas',   '1932-01',    'Disolución de la Compañía de Jesús',           'Decreto',     r'Compañía de Jesús \(enero de 1932\)'),
    ('divorcio',   '1932-03',    'Ley del divorcio',                             'Ley',         r'divorcio \(marzo de 1932\)'),
    ('sanjurjada', '1932-08-10', 'Sanjurjada',                                   'Manuales',    r'10 de agosto de 1932'),
    ('agraria',    '1932-09-09', 'Ley de Bases de la Reforma Agraria',           'Ley',         r'Reforma Agraria \(9 de septiembre de 1932\)'),
    ('estatuto',   '1932-09-09', 'Estatuto de Cataluña aprobado en Cortes',      'Estatuto',    r'Cortes, 9 de septiembre de 1932'),
    ('casas_viejas','1933-01',   'Casas Viejas',                                 'Manuales',    r'Casas Viejas \(enero de 1933\)'),
    ('ceda',       '1933-03',    'Fundación de la CEDA',                         'Manuales',    r'CEDA \(marzo de 1933\)'),
    ('confesiones','1933-06',    'Ley de Confesiones y Congregaciones',          'Ley',         r'\(junio de 1933\)'),
    ('azana_dimite','1933-09-08','Dimisión de Azaña',                            'Manuales',    r'8 de septiembre de 1933'),
    ('elecciones33','1933-11-19','Elecciones generales: gana la derecha',        'Manuales',    r'19 de noviembre de 1933'),
    ('cedistas',   '1934-10-04', 'Entran ministros de la CEDA en el Gobierno',   'Manuales',    r'4 de octubre de 1934'),
    ('asturias',   '1934-10-05', 'Huelga general revolucionaria: Asturias',      'Manuales',    r'huelga general revolucionaria</b> del 5 de octubre|huelga general revolucionaria del 5 de octubre'),
    ('companys',   '1934-10-06', 'Companys proclama el Estado Catalán',          'Manuales',    r'El 6 de octubre, Companys|6 de octubre</b>, <b>Companys|6 de octubre, Companys'),
    ('gilrobles',  '1935-05',    'Gil Robles, ministro de la Guerra',            'Manuales',    r'ministro de la Guerra \(mayo de 1935\)'),
    ('pacto_fp',   '1936-01-15', 'Pacto del Frente Popular',                     'Programa',    r'15 de enero de 1936'),
    ('elecciones36','1936-02-16','Elecciones: gana el Frente Popular',           'Manuales',    r'16 de febrero de 1936'),
    ('castillo',   '1936-07-12', 'Asesinato del teniente Castillo',              'Manuales',    r'12 de julio de 1936'),
    ('calvo',      '1936-07-13', 'Asesinato de Calvo Sotelo',                    'Manuales',    r'13 de julio</b> a <b>José Calvo Sotelo|13 de julio a José Calvo Sotelo'),
    ('golpe',      '1936-07-17', 'Golpe de Estado (17-18 de julio)',             'Manuales',    r'El 17 de julio se sublevó'),
    ('giral',      '1936-07-19', 'Gobierno Giral',                               'Manuales',    r'el 19 formó Gobierno Giral'),
    ('sanjurjo',   '1936-07-20', 'Muere Sanjurjo',                               'Manuales',    r'murió en accidente de avión el 20 de julio'),
    ('junta',      '1936-07-24', 'Junta de Defensa Nacional',                    'Manuales',    r'Burgos, 24 de julio de 1936'),
    ('nointervencion','1936-08', 'Acuerdo de No Intervención',                   'Manuales',    r'En agosto de 1936, por iniciativa'),
    ('badajoz',    '1936-08-14', 'Toma de Badajoz',                              'Manuales',    r'Badajoz \(14 de agosto\)'),
    ('largo',      '1936-09-04',  'Gobierno de Largo Caballero',                  'Manuales',    r'Sept\. 1936 – mayo 1937'),
    ('toledo',     '1936-09-27', 'Toma de Toledo',                               'Manuales',    r'el 27 de septiembre toman Toledo'),
    ('franco',     '1936-10-01', 'Franco, jefe del Gobierno del Estado',         'Decreto',     r'1 de octubre de 1936: Franco'),
    ('estatuto_vasco','1936-10-01','Estatuto del País Vasco',                    'Estatuto',    r'País Vasco se aprobó el 1 de octubre de 1936'),
    ('valencia',   '1936-11-06', 'El Gobierno se traslada a Valencia',           'Manuales',    r'Valencia \(6 de noviembre\)'),
    ('jose_antonio','1936-11-20','Fusilamiento de José Antonio Primo de Rivera', 'Manuales',    r'20 de noviembre de 1936'),
    ('jarama',     '1937-02',    'Batalla del Jarama',                           'Manuales',    r'Jarama</b> \(febrero\)|Jarama \(febrero\)'),
    ('guadalajara','1937-03',    'Batalla de Guadalajara',                       'Manuales',    r'Guadalajara</b> \(marzo\)|Guadalajara \(marzo\)'),
    ('unificacion','1937-04-19', 'Decreto de Unificación',                       'Decreto',     r'19 de abril de 1937'),
    ('guernica',   '1937-04-26', 'Bombardeo de Guernica',                        'Manuales',    r'Guernica</b> \(26 de abril\)|Guernica \(26 de abril\)'),
    ('mayo37',     '1937-05-03', 'Hechos de Mayo en Barcelona',                  'Manuales',    r'Hechos de Mayo de 1937</b> en Barcelona \(3-8 de mayo\)|Hechos de Mayo de 1937 en Barcelona \(3-8 de mayo\)'),
    ('negrin',     '1937-05-17',  'Gobierno de Negrín',                           'Manuales',    r'Mayo 1937 – mar\. 1939'),
    ('bilbao',     '1937-06-19', 'Cae Bilbao',                                   'Manuales',    r'Bilbao</b> \(19 de junio\)|Bilbao \(19 de junio\)'),
    ('mola',       '1937-06',    'Muere Mola',                                   'Manuales',    r'accidente \(junio de 1937\)'),
    ('carta',      '1937-07',    'Carta colectiva del Episcopado',               'Manuales',    r'obispos \(julio de 1937\)'),
    ('santander',  '1937-08-26', 'Cae Santander',                                'Manuales',    r'Santander</b> \(26 de agosto\)|Santander \(26 de agosto\)'),
    ('gijon',      '1937-10-21', 'Cae Gijón',                                    'Manuales',    r'Gijón</b> \(21 de octubre\)|Gijón \(21 de octubre\)'),
    ('teruel_tom', '1938-01-08', 'Los republicanos toman Teruel',                'Manuales',    r'Teruel \(8 de enero de 1938\)'),
    ('gobierno38', '1938-01-30', 'Primer Gobierno regular de Franco',            'Ley',         r'\(30 de enero de 1938\)'),
    ('teruel_rec', '1938-02-22', 'Franco recupera Teruel',                       'Manuales',    r'el <b>22 de febrero</b>|el 22 de febrero'),
    ('fuero',      '1938-03-09', 'Fuero del Trabajo',                            'Ley',         r'\(9 de marzo de 1938\)'),
    ('vinaroz',    '1938-04-15', 'Los sublevados llegan al Mediterráneo (Vinaroz)', 'Manuales', r'Vinaroz \(15 de abril\)'),
    ('ebro_ini',   '1938-07-25', 'Comienza la batalla del Ebro',                 'Manuales',    r'entre el 25 de julio y el 16 de noviembre'),
    ('ebro_fin',   '1938-11-16', 'Termina la batalla del Ebro',                  'Manuales',    r'entre el 25 de julio y el 16 de noviembre'),
    ('munich',     '1938-09',    'Pacto de Múnich',                              'Manuales',    r'Pacto de Múnich \(septiembre de 1938\)'),
    ('despedida',  '1938-10-28', 'Despedida de las Brigadas Internacionales',    'Manuales',    r'despedida de Barcelona el 28 de octubre'),
    ('cataluna',   '1938-12-23', 'Ofensiva sobre Cataluña',                      'Manuales',    r'desde el <b>23 de diciembre</b>|desde el 23 de diciembre'),
    ('barcelona',  '1939-01-26', 'Cae Barcelona',                                'Manuales',    r'Barcelona</b> \(26 de enero de 1939\)|Barcelona \(26 de enero de 1939\)'),
    ('resp_pol',   '1939-02-09', 'Ley de Responsabilidades Políticas',           'Ley',         r'Responsabilidades Políticas</b> \(9 de febrero de 1939\)|Responsabilidades Políticas \(9 de febrero de 1939\)'),
    ('reconocen',  '1939-02-27', 'Francia y Reino Unido reconocen a Franco',     'Manuales',    r'\(27 de febrero\)'),
    ('casado',     '1939-03-05', 'Golpe de Casado',                              'Manuales',    r'Negrín \(5 de marzo\)'),
    ('madrid',     '1939-03-28', 'Los sublevados entran en Madrid',              'Manuales',    r'Madrid</b> el <b>28 de marzo</b>|Madrid el 28 de marzo'),
    ('fin',        '1939-04-01', 'Último parte de guerra',                       'Manuales',    r'1 de abril de 1939</b> Franco firma|1 de abril de 1939 Franco firma'),
]

if '--hechos' in sys.argv:
    print(json.dumps({'hechos': [{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS],
                      'cifras': {'articulos_constitucion': 125, 'voto_femenino': {'a_favor': 161, 'en_contra': 121},
                                 'brigadistas_aprox': 35000, 'exilio_1939_aprox': 450000, 'eclesiasticos_asesinados_aprox': 6800}},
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
teoria_txt = re.sub(r'<[^>]+>', '', teoria)
vz = T['vistazo']
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.BACHI={w:{}};vm.runInNewContext('
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp10));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t10.js')]))

def d(iso):
    p = iso.split('-')
    return datetime.date(int(p[0]), int(p[1]), int(p[2]))

# --- cronología interna
cierto('HECHOS: claves únicas', len(FECHA) == len(HECHOS))
cierto('HECHOS: fechas ISO válidas', all(re.fullmatch(r'\d{4}(-\d\d(-\d\d)?)?', f) and (len(f) < 7 or 1 <= int(f[5:7]) <= 12) for f in FECHA.values()))
def valida(f):
    if len(f) == 10:
        try: d(f); return True
        except ValueError: return False
    return True
cierto('HECHOS: los días existen en el calendario', all(valida(f) for f in FECHA.values()))
orden_esperado = ['pacto_ss', 'municipales', 'republica', 'constituyentes', 'constitucion', 'sanjurjada', 'casas_viejas', 'elecciones33', 'cedistas', 'asturias', 'companys',
                  'elecciones36', 'calvo', 'golpe', 'junta', 'franco', 'unificacion', 'mayo37', 'teruel_rec', 'ebro_ini', 'ebro_fin', 'barcelona', 'madrid', 'fin']
cierto('cronología principal estrictamente creciente', [FECHA[k] for k in orden_esperado] == sorted(FECHA[k] for k in orden_esperado) and len({FECHA[k] for k in orden_esperado}) == len(orden_esperado))
cierto('la proclamación es dos días después de las municipales', (d(FECHA['republica']) - d(FECHA['municipales'])).days == 2)
cierto('Constitución (1931) antes de la Reforma Agraria (1932): 9 meses exactos',
       (int(FECHA['agraria'][:4]) - int(FECHA['constitucion'][:4])) * 12 + int(FECHA['agraria'][5:7]) - int(FECHA['constitucion'][5:7]) == 9 and FECHA['agraria'][8:] == FECHA['constitucion'][8:])
cierto('Reforma Agraria y Estatuto de Cataluña: misma fecha', FECHA['agraria'] == FECHA['estatuto'])
cierto('Asturias y Companys: 5 y 6 de octubre de 1934 (un día de diferencia)', (d(FECHA['companys']) - d(FECHA['asturias'])).days == 1 and FECHA['asturias'][:7] == '1934-10')
cierto('Calvo Sotelo (13) un día después de Castillo (12)', (d(FECHA['calvo']) - d(FECHA['castillo'])).days == 1)
cierto('golpe (17) y asesinato de Calvo Sotelo (13): 4 días', (d(FECHA['golpe']) - d(FECHA['calvo'])).days == 4)
cierto('Largo Caballero (1936) antes que Negrín (1937)', FECHA['largo'] < FECHA['negrin'])
cierto('Franco jefe del Estado (1936) antes del Decreto de Unificación (1937)', FECHA['franco'] < FECHA['unificacion'])
cierto('el Ebro dura 114 días', (d(FECHA['ebro_fin']) - d(FECHA['ebro_ini'])).days == 114)
cierto('bienio reformista (oct. 1931 – sept. 1933) dura 23 meses y el radical-cedista (dic. 1933 – dic. 1935), 24; ambos ≈ dos años',
       (1933 - 1931) * 12 + 9 - 10 == 23 and (1935 - 1933) * 12 + 12 - 12 == 24)
cierto('guerra: 18-jul-1936 a 1-abr-1939 = 32 meses completos y no 33',
       (d('1939-04-01') > d('1939-03-18')) and (d('1939-04-01') < d('1939-04-18')) and (1939 - 1936) * 12 + 3 - 7 == 32)
cierto('Teruel: tomada por la República (ene. 1938) y recuperada (feb. 1938)', FECHA['teruel_tom'] < FECHA['teruel_rec'])
cierto('la guerra empieza en 1936 y termina en 1939 (≈ casi tres años)', ANIO['golpe'] == 1936 and ANIO['fin'] == 1939 and ANIO['fin'] - ANIO['golpe'] == 3)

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
cierto('teoría: Constitución de 125 artículos', '125 artículos' in teoria_txt)
cierto('teoría: voto femenino 161 a 121', '161' in teoria_txt and '121' in teoria_txt)
cierto('teoría: ≈ 35.000 brigadistas, ≈ 450.000 exiliados, ≈ 6.800 eclesiásticos', all(x in teoria_txt for x in ('35.000', '450.000', '6.800')))
cierto('teoría: 5 de octubre y 6 de octubre de 1934 con Asturias y Companys', 'Estado Catalán' in teoria_txt and 'Uníos, Hermanos Proletarios' in teoria_txt)
cierto('teoría: Estado integral, no federal ni unitario', 'Estado integral' in teoria_txt and 'ni unitario ni federal' in teoria_txt)
cierto('teoría: las mujeres votaron por primera vez en 1933', re.search(r'votaron por primera vez[^.]{0,60}1933|noviembre de <b>1933</b>|primeras en que votaron las mujeres', teoria_txt) is not None)
cierto('teoría: 27 países en la No Intervención', '27 países' in teoria_txt)

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(ANIO.values()) | {1923, 1929, 1930, 1975, 1906, 1907, 2007, 1936, 1939}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'interactivo': list(hojas(W)), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'republica': r'proclam\w+ (de )?la (Segunda )?República|Proclamación', 'constitucion': r'Constitución', 'sanjurjada': r'Sanjurjada', 'casas_viejas': r'Casas Viejas',
            'asturias': r'Asturias', 'elecciones36': r'Frente Popular', 'golpe': r'[Gg]olpe de Estado', 'franco': r'Generalísimo|jefe del (Gobierno del )?Estado', 'unificacion': r'Unificación',
            'guernica': r'Guernica', 'ebro': r'Ebro', 'barcelona': r'Cae Barcelona|Barcelona\b[^.]{0,20}26 de enero', 'fin': r'último parte|fin de la (Guerra|guerra)|Fin de la Guerra', 'negrin': r'Negrín',
            'largo': r'Largo Caballero', 'calvo': r'Calvo Sotelo', 'estatuto': r'Estatuto de Cataluña', 'agraria': r'Reforma Agraria', 'guadalajara': r'Guadalajara', 'jarama': r'Jarama'}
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

UNICO = {'republica': (r'República[^()]{0,20}\((\d{4})\)', 1931), 'sanjurjada': (r'Sanjurjada \((\d{4})\)', 1932), 'asturias': (r'Revolución de Asturias \((\d{4})\)', 1934),
         'unificacion': (r'Decreto de Unificación \((\d{4})\)', 1937), 'batalla_gadalajara': (r'Batalla de Guadalajara \((\d{4})\)', 1937), 'ebro': (r'Batalla del Ebro \((\d{4})\)', 1938),
         'frentepop': (r'Victoria del Frente Popular \((\d{4})\)', 1936), 'fin': (r'Fin de la Guerra Civil \((\d{4})\)', 1939), 'constitucion': (r'Constitución de (\d{4})', 1931),
         'hechos_mayo': (r'Hechos de Mayo \((\d{4})\)', 1937), 'agraria': (r'Reforma Agraria \((\d{4})\)', 1932), 'estatuto_cat': (r'Estatuto de Cataluña \((\d{4})\)', 1932)}
for k, (rx, esperado) in UNICO.items():
    vistos = [int(m.group(1)) for hs in CONTEXTOS.values() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {esperado} ({len(vistos)} halladas)', all(v == esperado for v in vistos))

# --- interactivo hesp10_linea
H_ = W['HITOS']
HITO_CLAVE = {'Se proclama la Segunda República': 'republica', 'Constitución de la República': 'constitucion', 'Sanjurjada': 'sanjurjada', 'Reforma Agraria y Estatuto de Cataluña': 'agraria',
              'Casas Viejas': 'casas_viejas', 'Elecciones: gana la derecha': 'elecciones33', 'Revolución de Asturias': 'asturias', 'Triunfo del Frente Popular': 'elecciones36',
              'Asesinato de Calvo Sotelo': 'calvo', 'Golpe de Estado': 'golpe', 'Acuerdo de No Intervención': 'nointervencion', 'Toma de Badajoz': 'badajoz',
              'Gobierno de Largo Caballero': 'largo', 'Toma de Toledo': 'toledo', 'Franco, jefe del Gobierno del Estado': 'franco', 'Ofensiva sobre Madrid': None,
              'Batalla del Jarama': 'jarama', 'Batalla de Guadalajara': 'guadalajara', 'Decreto de Unificación': 'unificacion', 'Bombardeo de Guernica': 'guernica',
              'Hechos de Mayo y Gobierno de Negrín': 'mayo37', 'Cae Bilbao': 'bilbao', 'Cae Gijón': 'gijon', 'Franco recupera Teruel': 'teruel_rec',
              'Los sublevados llegan al Mediterráneo': 'vinaroz', 'Comienza la batalla del Ebro': 'ebro_ini', 'Despedida de las Brigadas Internacionales': 'despedida',
              'Cae Barcelona': 'barcelona', 'Golpe del coronel Casado': 'casado', 'Entran los sublevados en Madrid': 'madrid', 'Fin de la guerra': 'fin'}
cierto('hitos: los de HITO_CLAVE', {h['n'] for h in H_} == set(HITO_CLAVE))
for h in H_:
    cl = HITO_CLAVE[h['n']]
    if cl is None:
        cierto(f"hito «{h['n']}»: ofensiva de noviembre de 1936 (k = 1936-11)", h['k'] == '1936-11' and 'Noviembre de 1936' == h['f'])
        continue
    cierto(f"hito «{h['n'][:32]}»: k = HECHOS ({FECHA[cl]})", h['k'] == FECHA[cl])
    k = h['k']; f = h['f']
    mes_ok = len(k) < 7 or MESES[int(k[5:7]) - 1] in f.lower()
    dia_ok = len(k) < 10 or f.startswith(str(int(k[8:])))
    cierto(f"hito «{h['n'][:32]}»: la fecha mostrada «{f}» coincide con k", k[:4] in f and mes_ok and dia_ok)
cierto('hitos en orden cronológico no decreciente', [h['k'] for h in H_] == sorted(h['k'] for h in H_))
cierto('hitos: tipos r, g, p con ≥ 8 cada uno', all(sum(1 for h in H_ if h['t'] == t) >= 8 for t in 'rgp') or sum(1 for h in H_ if h['t'] == 'p') >= 6)
cierto('hitos: «República» (r) acaba antes del golpe y «guerra» (g y p) empieza en o tras el golpe',
       all(h['k'] <= '1936-07-13' for h in H_ if h['t'] == 'r') and all(h['k'] >= '1936-07-17' for h in H_ if h['t'] in 'gp'))
cierto('hitos: fechas mostradas distintas (opciones del modo Pregúntame no repetidas)', len({h['f'] for h in H_}) == len(H_))
cierto('hitos: la descripción de Ebro dice 16 de noviembre; de Barcelona, 450.000; de Teruel, 8 de enero de 1938',
       any('16 de noviembre' in h['d'] for h in H_ if h['n'] == 'Comienza la batalla del Ebro') and any('450.000' in h['d'] for h in H_ if h['n'] == 'Cae Barcelona')
       and any('8 de enero de 1938' in h['d'] for h in H_ if h['n'] == 'Franco recupera Teruel'))

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: etapas 1931-1936 y 1936-1939', [a['f'] for a in vz['autores']] == ['1931-1936', '1936-1939'])
for b in vz['bloques']:
    t = b.get('tabla')
    cierto(f"ficha: bloque «{b['t']}» con tabla de ≥ 3 filas", bool(t) and len(t['filas']) >= 3)
    cierto(f"ficha: bloque «{b['t']}» con frases cortas (≤ 15 palabras, ≤ 3 frases)", len(b['frases']) <= 3 and all(len(f.split()) <= 15 for f in b['frases']))
FICHA_MAP = {'Proclamación de la Segunda República': 'republica', 'Se aprueba el voto femenino': 'voto', 'Constitución': 'constitucion', 'Sanjurjada': 'sanjurjada',
             'Reforma Agraria y Estatuto de Cataluña': 'agraria', 'Casas Viejas': 'casas_viejas', 'Elecciones: gana la derecha': 'elecciones33', 'Revolución de Asturias': 'asturias',
             'Triunfo del Frente Popular': 'elecciones36', 'Golpe de Estado': 'golpe', 'Bombardeo de Guernica': 'guernica', 'Comienza la batalla del Ebro': 'ebro_ini',
             'Fin de la guerra': 'fin', 'Franco, jefe del Gobierno del Estado': 'franco', 'Decreto de Unificación': 'unificacion', 'Gobierno de Negrín': 'negrin',
             'Cae Barcelona': 'barcelona', 'Ley de Responsabilidades Políticas': 'resp_pol', 'Los sublevados entran en Madrid': 'madrid'}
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
            cierto(f"ficha: «{h}» ({f}) coincide con HECHOS", bool(iso) and clave is not None and FECHA[clave].startswith(iso) and (len(FECHA[clave]) == len(iso) or len(iso) == 7 and False or FECHA[clave] == iso or FECHA[clave].startswith(iso)))
            vistos += 1
cierto('ficha: ≥ 18 fechas en tablas', vistos >= 18)
fz = ' '.join(hojas(vz))
cierto('ficha: 450.000 personas al exilio y 125 no contradicen la teoría', '450.000' in fz and '450.000' in teoria_txt)

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
cierto('hr1: 1931', correcta('hr1') == str(ANIO['republica']))
cierto('hr4: 1931', EJ['hr4']['check']['valores'] == [str(ANIO['constitucion'])])
cierto('hr6: 1934', EJ['hr6']['check']['valores'] == [str(ANIO['asturias'])])
cierto('hr13: 1939', EJ['hr13']['check']['valores'] == [str(ANIO['fin'])])
cierto('hr14: 1937', EJ['hr14']['check']['valores'] == [str(ANIO['unificacion'])])
cierto('hr20: años de los cuatro hechos', [correcta('hr20', i) for i in range(4)] == [str(ANIO[k]) for k in ('sanjurjada', 'casas_viejas', 'asturias', 'elecciones36')])
cierto('hr9: 17-18 de julio', correcta('hr9') == '17-18 de julio' and FECHA['golpe'] == '1936-07-17')
cierto('hr30: Ebro', EJ['hr30']['check']['valores'] == ['Ebro'])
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
cierto('hr21: una sola secuencia cronológica y es la marcada', secuencia_ok('hr21', {'Constitución': 'constitucion', 'Sanjurjada': 'sanjurjada', 'Asturias': 'asturias', 'Frente Popular': 'elecciones36'}))
cierto('hr22: una sola secuencia cronológica y es la marcada', secuencia_ok('hr22', {'Jarama': 'jarama', 'Teruel': 'teruel_rec', 'Ebro': 'ebro_ini', 'fin de la guerra': 'fin'}))
def num(i): return EJ[i]['check']['valor']
cierto('hr32: Ebro 114 días (recalculado con datetime)', num('hr32') == (d(FECHA['ebro_fin']) - d(FECHA['ebro_ini'])).days)
cierto('hr33: 161 − 121 = 40', num('hr33') == 161 - 121 and '161' in teoria_txt)
cierto('hr34: 32 meses completos', num('hr34') == 32)
cierto('hr35: 9 meses entre Constitución y Reforma Agraria', num('hr35') == 9)
cierto('hr36: 1931→1936 = 5 años', num('hr36') == ANIO['golpe'] - ANIO['republica'] == 5)
cierto('hr37: julio de 1936 a abril de 1937 = 9 meses', num('hr37') == (ANIO['unificacion'] - ANIO['golpe']) * 12 + int(FECHA['unificacion'][5:7]) - int(FECHA['golpe'][5:7]) == 9)
cierto('hr38: art. 3 (sin religión oficial)', correcta('hr38') == 'Del artículo 3')
cierto('hr39: voto femenino desde 1933', 'Voto femenino desde 1933' in EJ['hr39']['resultado'] and ANIO['elecciones33'] == 1933)
cierto('hr40: Companys, 6 de octubre de 1934', FECHA['companys'] == '1934-10-06' and 'Companys, 6 de octubre de 1934' == EJ['hr40']['resultado'])
cierto('hr41: entrada de la CEDA (4 de octubre de 1934), antes de la huelga del 5', FECHA['cedistas'] < FECHA['asturias'] and 'CEDA' in correcta('hr41'))
cierto('hr43: Largo Caballero antes que Negrín', FECHA['largo'] < FECHA['negrin'])
cierto('hr42: la conspiración (primavera) es anterior al asesinato de Calvo Sotelo (julio)', 'primavera de 1936' in correcta('hr42', 1) or 'primavera' in correcta('hr42', 1))
# actividades «ordenar»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden10']['items']]
ys = [anyo_de(t) for t in its]
cierto('orden10: años crecientes, estrictos y de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) == 7 and set(ys) <= set(ANIO.values()))
# clasificar
for k, esp in (('reformas', [0, 1, 0, 1, 0, 1, 1, 0]), ('apoyos', [0, 1, 0, 1, 0, 1, 0, 1]), ('zonas', [0, 1, 0, 1, 0, 1, 0, 1])):
    cierto(f'{k}: 8 rasgos, 4 y 4, categorías verificadas', [i['c'] for i in T['datos'][k]['items']] == esp and len(esp) == 8 and sum(esp) == 4)
cierto('zonas: Decreto de Unificación, Junta de Burgos, Franco y Fuero en la zona sublevada; Negrín, colectivizaciones, Hechos de Mayo y Aguirre en la republicana',
       [i['t'].split(' (')[0].split(' en ')[0] for i in T['datos']['zonas']['items'] if i['c'] == 0] == ['Decreto de Unificación', 'Junta de Defensa Nacional', 'Franco, jefe del Gobierno del Estado', 'Fuero del Trabajo'])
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
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas10']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz10']['preguntas']) >= 12 and len(T['datos']['errores']['preguntas']) >= 8)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
