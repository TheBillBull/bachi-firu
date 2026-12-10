#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 9 (crisis de la Restauración y caída de la monarquía, 1902-1931).
Fechas en la tabla HECHOS (año o fecha ISO) y cifras en CIFRAS (no se comparte código con la web).
Comprueba: cada hecho aparece en la teoría con su fecha; ninguna cadena (ficha, ejercicios, actividades, láminas,
interactivos, resumen) trae años ajenos junto a un hecho conocido; orden de los «ordenar»; etapas contiguas y pertenencia
de cada hito del interactivo a su etapa por fecha; aritmética de fechas con datetime; una única respuesta correcta.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl9.json
      python3 herramientas/verificar_historia_esp_t9.py /tmp/ampl9.json
      python3 herramientas/verificar_historia_esp_t9.py --hechos      (imprime HECHOS y CIFRAS en JSON)
"""
import json, os, re, subprocess, sys, datetime

ASIG, TEMA = 'historia_esp', 't9'

# (clave, fecha ISO o año, hecho, fuente, patrón en la teoría sin etiquetas)
HECHOS = [
    ('alfonso_jura', '1902-05-17', 'Alfonso XIII jura la Constitución',                 'Manuales',  r'17 de mayo de 1902'),
    ('costa',        '1901',       'Oligarquía y caciquismo (Costa)',                     'Obra',      r'Oligarquía y caciquismo[^.]{0,120}\(1901\)'),
    ('sagasta',      '1903',       'Muerte de Sagasta',                                   'Manuales',  r'Sagasta \(1903\)'),
    ('lliga',        '1901',       'Lliga Regionalista',                                  'Manuales',  r'Lliga Regionalista \(1901\)'),
    ('cucut',        '1905',       'Asalto al ¡Cu-Cut!',                                  'Manuales',  r'¡Cu-Cut![^.]{0,10}\(1905\)'),
    ('jurisdicciones', '1906',     'Ley de Jurisdicciones',                               'Ley',       r'Ley de Jurisdicciones \(1906\)'),
    ('solidaridad',  '1906',       'Solidaridad Catalana',                                'Manuales',  r'Solidaridad Catalana \(1906\)'),
    ('algeciras',    '1906',       'Conferencia de Algeciras',                            'Tratado',   r'Algeciras \(1906\)|Algeciras[^.]{0,5}1906'),
    ('ley_electoral', '1907',      'Ley electoral de Maura',                              'Ley',       r'Ley electoral de 1907'),
    ('inp',          '1908',       'Instituto Nacional de Previsión',                     'Manuales',  r'Previsión\*? \(1908'),
    ('ataque_obreros', '1909-07-09', 'Ataque a obreros del ferrocarril minero',           'Manuales',  r'9 de julio de 1909'),
    ('semana',       '1909-07-26', 'Huelga general en Barcelona: Semana Trágica',         'Manuales',  r'26 de julio de 1909'),
    ('barranco',     '1909-07-27', 'Barranco del Lobo',                                   'Manuales',  r'27 de julio de 1909'),
    ('ferrer',       '1909-10-13', 'Fusilamiento de Ferrer Guardia',                      'Manuales',  r'13 de octubre de 1909'),
    ('canalejas_gob', '1910',      'Canalejas, presidente del Gobierno',                  'Manuales',  r'Canalejas[^.]{0,20}presidente desde[^.]{0,10}1910'),
    ('candado',      '1910',       'Ley del Candado',                                     'Ley',       r'Ley del Candado \(1910\)'),
    ('cnt',          '1910',       'Fundación de la CNT',                                 'Manuales',  r'CNT fundada en Barcelona en 1910'),
    ('fez',          '1912',       'Tratado de Fez',                                      'Tratado',   r'1912\s*Tratado de Fez|Tratado de Fez \(1912\)'),
    ('canalejas_muerte', '1912-11-12', 'Asesinato de Canalejas',                          'Manuales',  r'12 de noviembre de 1912'),
    ('mancomunidad', '1914-04-06', 'Constitución de la Mancomunidad',                     'Decreto',   r'6 de abril de 1914'),
    ('juntas',       '1917-06',    'Juntas de Defensa',                                   'Manuales',  r'Junio de 1917'),
    ('asamblea',     '1917-07-19', 'Asamblea de Parlamentarios',                          'Manuales',  r'19 de julio de 1917'),
    ('huelga17',     '1917-08-13', 'Huelga general revolucionaria (13-18 de agosto)',     'Manuales',  r'13-18 de agosto de 1917'),
    ('gobnac',       '1918-03',    'Gobierno Nacional de Maura',                          'Manuales',  r'Marzo de 1918'),
    ('canadiense',   '1919-02',    'Huelga de La Canadiense',                             'Manuales',  r'La Canadiense[^.]{0,80}1919|1919[^.]{0,80}La Canadiense'),
    ('ocho_horas',   '1919-04-03', 'Jornada de ocho horas',                               'Decreto',   r'3 de abril de 1919'),
    ('pce',          '1921',       'Fundación del PCE',                                   'Manuales',  r'1921 nació el Partido Comunista de España'),
    ('dato',         '1921-03-08', 'Asesinato de Dato',                                   'Manuales',  r'8 de marzo de 1921'),
    ('annual',       '1921-07-22', 'Desastre de Annual',                                  'Manuales',  r'22 de julio de 1921|\*\*22\*\*'),
    ('picasso',      '1922',       'Expediente Picasso',                                  'Manuales',  r'expediente Picasso\*? \(1922\)|\(el expediente Picasso\)[^.]{0,40}1922'),
    ('golpe',        '1923-09-13', 'Golpe de Estado de Primo de Rivera',                  'Manuales',  r'13 de septiembre de 1923'),
    ('up',           '1924',       'Unión Patriótica',                                    'Manuales',  r'Unión Patriótica \(1924\)'),
    ('telefonica',   '1924',       'Telefónica',                                          'Manuales',  r'Telefónica\*? \(1924\)'),
    ('manc_fin',     '1925',       'Disolución de la Mancomunidad',                       'Decreto',   r'en <?b?>?1925[^.]{0,30}disolvió|disolvió la[^.]{0,30}Mancomunidad|Mancomunidad suprimida \(1925\)|disuelve la Mancomunidad'),
    ('alhucemas',    '1925-09-08', 'Desembarco de Alhucemas',                             'Manuales',  r'8 de septiembre de 1925|\(8 de septiembre\)|8 sept\. 1925'),
    ('dir_civil',    '1925-12',    'Directorio Civil',                                    'Manuales',  r'dic\. 1925'),
    ('confed',       '1926',       'Confederación Hidrográfica del Ebro',                 'Manuales',  r'la del Ebro, 1926'),
    ('sanjuanada',   '1926',       'Sanjuanada',                                          'Manuales',  r'Sanjuanada de 1926'),
    ('fue',          '1927',       'FUE',                                                 'Manuales',  r'FUE, 1927'),
    ('campsa',       '1927',       'CAMPSA',                                              'Manuales',  r'CAMPSA\*? \(1927'),
    ('asamblea_nac', '1927',       'Asamblea Nacional Consultiva',                        'Manuales',  r'En 1927 Primo creó una'),
    ('expos',        '1929',       'Exposiciones de Barcelona y Sevilla',                 'Manuales',  r'Sevilla y de Barcelona \(1929\)'),
    ('dimision',     '1930-01-28', 'Dimisión de Primo de Rivera',                         'Manuales',  r'28 de enero de 1930'),
    ('berenguer',    '1930-01-30', 'Berenguer, jefe del Gobierno',                        'Manuales',  r'30 de enero de 1930'),
    ('san_sebastian', '1930-08-17', 'Pacto de San Sebastián',                             'Manuales',  r'17 de agosto de 1930'),
    ('jaca',         '1930-12-12', 'Sublevación de Jaca',                                 'Manuales',  r'12 de diciembre de 1930'),
    ('aznar',        '1931-02',    'Gobierno Aznar',                                      'Manuales',  r'Febrero de 1931'),
    ('municipales',  '1931-04-12', 'Elecciones municipales',                              'Manuales',  r'12 de abril de 1931'),
    ('republica',    '1931-04-14', 'Proclamación de la Segunda República',                'Manuales',  r'14 de abril de 1931'),
    ('arana',        '1895',       'Fundación del PNV',                                   'Manuales',  r'Sabino Arana[^.;]{0,40}1895'),
    ('irmandades',   '1916',       'Irmandades da Fala',                                  'Manuales',  r'Irmandades da Fala\*?\*? \(1916\)'),
    ('estat_catala', '1922',       'Estat Català',                                        'Manuales',  r'Estat Català\*?\*? \(Macià, 1922\)'),
    ('trienio',      '1918',       'Trienio bolchevique 1918-1920',                       'Manuales',  r'Trienio bolchevique\*?\*? \(1918-1920\)'),
]
ISO = {h[0]: h[1] for h in HECHOS}
FECHA = {h[0]: int(h[1][:4]) for h in HECHOS}
# etapas contiguas: clave, desde (ISO), hasta (ISO exclusivo)
ETAPAS = [('A', '1902-05-17', '1917-06'), ('B', '1917-06', '1923-09-13'), ('C', '1923-09-13', '1930-01-28'), ('D', '1930-01-28', '1931-04-15')]
CIFRAS = {'poblacion': {1900: 18.6, 1910: 20.0, 1920: 21.4, 1930: 23.5}, 'once_gobiernos': 11, 'capitales_republicanas': 41, 'capitales': 50}

if '--hechos' in sys.argv:
    print(json.dumps({'hechos': [{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS],
                      'etapas': ETAPAS, 'cifras_aproximadas': {k: ({str(a): b for a, b in v.items()} if isinstance(v, dict) else v) for k, v in CIFRAS.items()}}, ensure_ascii=False, indent=1))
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

def pad(f):  # ISO parcial → comparable
    return f + '-00' * (3 - len(f.split('-')))

datos = json.load(open(sys.argv[1]))
T = datos['ampl'][ASIG][TEMA]
EJ = {e['id']: e for e in T['ejercicios']}
teoria = ' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas'])
teoria_txt = re.sub(r'<[^>]+>', '', teoria)
vz = T['vistazo']
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.BACHI={w:{}};vm.runInNewContext('
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp9));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t9.js')]))

# --- cronología interna
cierto('HECHOS: claves únicas', len({h[0] for h in HECHOS}) == len(HECHOS))
for (n, a, b), (n2, a2, b2) in zip(ETAPAS, ETAPAS[1:]):
    cierto(f'etapas contiguas: {n} termina cuando empieza {n2}', b == a2)
cierto('fechas ISO válidas', all(datetime.date(*(int(x) for x in (h[1].split('-') + ['1', '1'])[:3])) for h in HECHOS))
cierto('hechos en las fechas esperadas del tema (1895-1931)', all(1895 <= FECHA[k] <= 1931 for k in FECHA))
# días de la semana: el 12 de abril de 1931 fue domingo ("el domingo" del manifiesto); 14 de abril martes
cierto('12-IV-1931 fue domingo (manifiesto del rey)', datetime.date(1931, 4, 12).weekday() == 6)
cierto('13-IX-1923 fue jueves y el rey lo nombra al día siguiente (14)', datetime.date(1923, 9, 13).weekday() == 3)
cierto('Jaca: 12 de diciembre, tres días antes del 15 previsto', (datetime.date(1930, 12, 15) - datetime.date(1930, 12, 12)).days == 3)

# --- cada hecho aparece en la teoría con su fecha
for k, f, hecho, _, pat in HECHOS:
    a = int(f[:4])
    hallazgos = [teoria_txt[max(0, m.start() - 200): m.end() + 200] for m in re.finditer(pat, teoria_txt)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + str(a) + r'(?!\d)', v)]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))
cierto('teoría: once gobiernos entre 1917 y 1923', 'once' in teoria_txt and re.search(r'once gobiernos', teoria_txt) is not None)
cierto('teoría: 41 de 50 capitales', '41 de 50' in teoria_txt)
cierto('teoría: población 18,6 / 20,0 / 21,4 / 23,5 millones', all(x in teoria_txt for x in ('18,6', '20,0', '21,4', '23,5')))
cierto('teoría: periodización A-D con las fechas de ETAPAS', all(x in teoria_txt for x in ('1902-1917', '1917-1923', '1923-1930', '1930-1931')))

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = {FECHA[k] for k in FECHA} | {1876, 1886, 1898, 1902, 1914, 1917, 1930, 1931, 1888, 1879, 1874, 1812, 2002, 1919, 1920, 1918, 1923, 1925, 1921, 1913, 1906, 1900}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'interactivos': list(hojas(W)), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'semana': r'Semana Trágica', 'annual': r'Annual', 'golpe': r'golpe', 'alhucemas': r'Alhucemas', 'san_sebastian': r'San Sebastián',
            'republica': r'República', 'municipales': r'municipales', 'jaca': r'Jaca', 'cnt': r'CNT', 'up': r'Unión Patriótica', 'mancomunidad': r'Mancomunidad',
            'canadiense': r'Canadiense', 'dato': r'Dato', 'canalejas': r'Canalejas', 'ferrer': r'Ferrer', 'picasso': r'Picasso', 'dimision': r'dimisi'}
for k, pat in PRECISOS.items():
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not fr.lstrip().startswith(('Comenta', 'Explica')):
                anyos = {int(x) for x in re.findall(r'(?<![\d–.,-])(\d{4})(?![\d])', fr)}
                ajenos = {x for x in anyos if x not in CONOCIDOS and not (1895 <= x <= 1931)}
                if ajenos: mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin años ajenos al periodo junto a «{k}»', not mal)
    if mal: fallos.append('   detalle: ' + str(mal[:2]))

UNICO = {'semana': (r'Semana Trágica(?: de Barcelona)? \((\d{4})\)', 1909), 'cnt': (r'CNT \((\d{4})\)', 1910), 'annual': (r'Annual \((\d{4})\)', 1921),
         'alhucemas': (r'Alhucemas \((\d{4})\)', 1925), 'san_sebastian': (r'Pacto de San Sebastián \((\d{4})\)', 1930), 'canadiense': (r'La Canadiense \((\d{4})\)', 1919),
         'mancomunidad': (r'Mancomunidad(?: de Cataluña)? \((\d{4})\)', 1914), 'up': (r'Unión Patriótica \((\d{4})\)', 1924), 'jaca': (r'Jaca \((\d{4})\)', 1930),
         'golpe': (r'Golpe de 1923|golpe de 1923', None)}
for k, (rx, esperado) in UNICO.items():
    if esperado is None: continue
    vistos = [int(m.group(1)) for hs in CONTEXTOS.values() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {esperado} ({len(vistos)} halladas)', all(v == esperado for v in vistos))

# --- interactivos
EV, CR, ET = W['EVENTOS'], W['CRISIS'], W['ETAPAS']
CLAVE_EV = {'Alfonso XIII jura la Constitución': 'alfonso_jura', 'Semana Trágica de Barcelona': 'semana', 'Se funda la CNT': 'cnt', 'Asesinato de Canalejas': 'canalejas_muerte',
            'Mancomunidad de Cataluña': 'mancomunidad', 'Triple crisis: Juntas, Asamblea y huelga general': 'asamblea', 'Huelga de La Canadiense': 'canadiense',
            'Desastre de Annual': 'annual', 'Golpe de Estado de Primo de Rivera': 'golpe', 'Unión Patriótica': 'up', 'Desembarco de Alhucemas': 'alhucemas',
            'Exposiciones de Barcelona y Sevilla': 'expos', 'Dimisión de Primo de Rivera': 'dimision', 'Pacto de San Sebastián': 'san_sebastian', 'Sublevación de Jaca': 'jaca',
            'Elecciones municipales': 'municipales', 'Proclamación de la Segunda República': 'republica'}
cierto('hitos del interactivo: los de CLAVE_EV', {h['n'] for h in EV} == set(CLAVE_EV))
for h in EV:
    k = CLAVE_EV[h['n']]
    cierto(f"hito «{h['n'][:30]}»: año de HECHOS ({FECHA[k]})", h['a'] == FECHA[k])
    ini = pad(ISO[k])
    et = [n for n, a, b in ETAPAS if pad(a) <= ini < pad(b)]
    cierto(f"hito «{h['n'][:30]}»: etapa {et} por fecha", et == [h['e']])
cierto('hitos en orden cronológico', [h['a'] for h in EV] == sorted(h['a'] for h in EV))
cierto('interactivo: 4 etapas con su texto de fechas', ET['A'].startswith('1902-1917') and ET['B'].startswith('1917-1923') and ET['C'].startswith('1923-1930') and ET['D'].startswith('1930-1931'))
cierto('interactivo: 17 hitos', len(EV) == 17)
cierto('modo Pregúntame: índices 0-16 y cubre las 4 etapas', {EV[i]['e'] for i in [7, 3, 12, 9, 1, 15, 5, 10, 14, 0, 13, 6]} == {'A', 'B', 'C', 'D'})
cierto('crisis 1917: tres, militar-política-social con fechas', [c['t'] for c in CR] == ['Militar', 'Política', 'Social'] and 'Junio de 1917' == CR[0]['cuando'] and '19 de julio de 1917' == CR[1]['cuando'] and '13-18 de agosto de 1917' == CR[2]['cuando'])
cierto('crisis 1917: fechas coherentes con HECHOS', ISO['juntas'] == '1917-06' and ISO['asamblea'] == '1917-07-19' and ISO['huelga17'] == '1917-08-13')

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: reinado y gobiernos 1902-1931, 1923-1930, 1930-1931', [a['f'] for a in vz['autores']] == ['1902-1931', '1923-1930', '1930-1931'])
for b in vz['bloques']:
    t = b.get('tabla')
    cierto(f"ficha: bloque «{b['t']}» con tabla ≥ 3 filas", bool(t) and len(t['filas']) >= 3)
    cierto(f"ficha: bloque «{b['t']}» con frases cortas (≤ 15 palabras, ≤ 3 frases)", len(b['frases']) <= 3 and all(len(f.split()) <= 15 for f in b['frases']))
FICHA_MAP = {'Alfonso XIII jura la Constitución': 'alfonso_jura', 'Semana Trágica de Barcelona': 'semana', 'Asesinato de Canalejas': 'canalejas_muerte',
             'Conferencia de Algeciras': 'algeciras', 'Tratado de Fez y Protectorado': 'fez', 'Desastre de Annual': 'annual', 'Desembarco de Alhucemas': 'alhucemas',
             'Se funda la CNT': 'cnt', 'Triple crisis y huelga general': 'asamblea', 'Huelga de La Canadiense': 'canadiense', 'Asesinato de Dato': 'dato',
             'Lliga Regionalista': 'lliga', 'Solidaridad Catalana': 'solidaridad', 'Mancomunidad de Cataluña': 'mancomunidad', 'Primo disuelve la Mancomunidad': 'manc_fin',
             'Golpe de Estado (13 de septiembre)': 'golpe', 'Unión Patriótica': 'up', 'Directorio Civil': 'dir_civil', 'Dimisión de Primo de Rivera': 'dimision',
             'Pacto de San Sebastián': 'san_sebastian', 'Sublevación de Jaca': 'jaca', 'Elecciones municipales': 'municipales', 'Proclamación de la República': 'republica'}
vistos = 0
for b in vz['bloques']:
    t = b.get('tabla')
    if t and t['cab'][0] == 'Fecha':
        for f, h in t['filas']:
            cierto(f"ficha: «{h}» ({f}) coincide con HECHOS", h in FICHA_MAP and str(FECHA[FICHA_MAP[h]]) == f)
            vistos += 1
cierto('ficha: hay ≥ 20 fechas en tablas', vistos >= 20)
cierto('ficha: la cita es el manifiesto del rey del 14 de abril de 1931', '14 de abril de 1931' in vz['cita']['obra'] and 'amor de mi pueblo' in vz['cita']['txt'])

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
cierto('hc1: 1909', correcta('hc1') == str(FECHA['semana']))
cierto('hc3: 1921', EJ['hc3']['check']['valores'] == [str(FECHA['annual'])])
cierto('hc6: 1930', EJ['hc6']['check']['valores'] == [str(FECHA['san_sebastian'])])
cierto('hc7: 14 de abril de 1931', correcta('hc7') == '14 de abril de 1931' and ISO['republica'] == '1931-04-14')
cierto('hc9: CNT 1910', correcta('hc9') == str(FECHA['cnt']))
cierto('hc11: Alhucemas 1925', correcta('hc11') == str(FECHA['alhucemas']))
cierto('hc15: etapas de los cuatro hitos', [correcta('hc15', i) for i in range(4)] == ['1902-1917', '1917-1923', '1923-1930', '1930-1931'] and
       [FECHA[k] for k in ('semana', 'annual', 'alhucemas', 'san_sebastian')] == [1909, 1921, 1925, 1930])
cierto('hc20: años de los cuatro hechos', correcta('hc20') == 'Semana Trágica 1909; Juntas de Defensa 1917; Annual 1921; golpe 1923' and (FECHA['semana'], FECHA['juntas'], FECHA['annual'], FECHA['golpe']) == (1909, 1917, 1921, 1923))
cierto('hc23: Largo Caballero', correcta('hc23') == 'Francisco Largo Caballero')
cierto('hc26: Dato 1921', correcta('hc26') == str(FECHA['dato']))
cierto('hc29: Directorio Civil en diciembre de 1925', correcta('hc29') == 'diciembre de 1925' and ISO['dir_civil'] == '1925-12')
cierto('hc39: crisis 1917 en orden', correcta('hc39').split(' → ') == ['Juntas de Defensa', 'Asamblea de Parlamentarios', 'huelga general'] and pad(ISO['juntas']) < pad(ISO['asamblea']) < pad(ISO['huelga17']))
cierto('hc50: 8 horas', EJ['hc50']['check']['valores'][0] == '8' and ISO['ocho_horas'] == '1919-04-03')
def orden_ok(i, mapa):
    ks = [mapa[x.strip()] for x in correcta(i).split('→')]
    fs = [pad(ISO[k]) for k in ks]
    return fs == sorted(fs) and len(set(fs)) == len(fs) == len(mapa)
M21 = {'Semana Trágica': 'semana', 'crisis de 1917': 'asamblea', 'Annual': 'annual', 'golpe de Primo': 'golpe'}
M22 = {'Alhucemas': 'alhucemas', 'dimisión de Primo': 'dimision', 'Pacto de San Sebastián': 'san_sebastian', 'municipales': 'municipales'}
cierto('hc21: orden 1909→1917→1921→1923', orden_ok('hc21', M21))
cierto('hc22: orden 1925→ene 1930→ago 1930→abr 1931', orden_ok('hc22', M22))
for i, mapa in (('hc21', M21), ('hc22', M22)):
    c = EJ[i]['check']
    def cron(o):
        fs = [pad(ISO[mapa[x.strip()]]) for x in o.split('→')]
        return fs == sorted(fs)
    cierto(f'{i}: exactamente una opción respeta el orden cronológico', sum(1 for o in c['opciones'] if cron(o)) == 1)
def num(i): return EJ[i]['check']['valor']
cierto('hc33: 1909→1925 = 16', num('hc33') == FECHA['alhucemas'] - FECHA['semana'] == 16)
cierto('hc34: Mancomunidad 11 años', num('hc34') == FECHA['manc_fin'] - FECHA['mancomunidad'] == 11)
cierto('hc35: Canalejas→Dato 9 años', num('hc35') == FECHA['dato'] - FECHA['canalejas_muerte'] == 9)
cierto('hc36: 12→14 de abril = 2 días', num('hc36') == (datetime.date(1931, 4, 14) - datetime.date(1931, 4, 12)).days == 2)
d0, d1 = datetime.date(1923, 9, 13), datetime.date(1930, 1, 28)
anyos_completos = d1.year - d0.year - ((d1.month, d1.day) < (d0.month, d0.day))
cierto('hc37: Primo gobernó 6 años completos (13-9-1923 a 28-1-1930)', num('hc37') == anyos_completos == 6)
cierto('hc38: población +4,9 millones', abs(num('hc38') - round(CIFRAS['poblacion'][1930] - CIFRAS['poblacion'][1900], 1)) < 1e-9)
cierto('hc38: el enunciado repite 18,6 y 23,5', '18,6' in EJ['hc38']['enunciado'] and '23,5' in EJ['hc38']['enunciado'])
cierto('hc37: el enunciado repite las fechas', '13 de septiembre de 1923' in EJ['hc37']['enunciado'] and '28 de enero de 1930' in EJ['hc37']['enunciado'])
# actividades «ordenar»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden9']['items']]
ys = [anyo_de(t) for t in its]
cierto('orden9: años crecientes, estrictos y de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) == 8 and set(ys) <= set(FECHA.values()))

# --- estructura de todos los ejercicios y actividades
cierto('≥ 40 ejercicios', len(T['ejercicios']) >= 40)
cierto('niveles 1, 2 y 3 presentes', {e['nivel'] for e in T['ejercicios']} == {1, 2, 3})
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
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas9']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz9']['preguntas']) >= 12 and len(T['datos']['errores9']['preguntas']) >= 8)
cierto('personajes: 8 pares sin repetir', len(T['datos']['personajes']['pares']) == 8 and len({p[0] for p in T['datos']['personajes']['pares']}) == 8)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
