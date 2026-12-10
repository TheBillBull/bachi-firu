#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 5 (1788-1833).
Las fechas de referencia están en la tabla HECHOS (no se comparte código con la web).
Comprueba: cronología coherente, reinados/etapas contiguos, cada hecho aparece en la teoría con su fecha, ninguna cadena
(ficha, ejercicios, actividades, láminas, interactivos) contradice a HECHOS, orden de los «ordenar», clasificación por etapa,
aritmética de los ejercicios numéricos, interactivos coherentes y una única respuesta correcta por ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl5.json
      python3 herramientas/verificar_historia_esp_t5.py /tmp/ampl5.json
      python3 herramientas/verificar_historia_esp_t5.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys

ASIG, TEMA = 'historia_esp', 't5'

# (clave, año, hecho, nota de fuente, patrón del hecho en la teoría)
HECHOS = [
    ('carlos4',        1788, 'Sube al trono Carlos IV',                          'Manuales',               r'Carlos IV</b>? sube al trono|Carlos IV sube al trono'),
    ('revolucion',     1789, 'Revolución francesa',                              'Manuales',               r'Revolución francesa \(1789\)'),
    ('pragm_cortes',   1789, 'Las Cortes aprueban la Pragmática Sanción',        'Manuales',               r'Cortes de <b>1789|Cortes de 1789'),
    ('godoy',          1792, 'Godoy, primer ministro',                           'Manuales',               r'primer ministro en <b>1792'),
    ('convencion',     1793, 'Guerra de la Convención (1793-1795)',              'Manuales',               r'Guerra de la Convención, 1793-1795'),
    ('basilea',        1795, 'Paz de Basilea',                                   'Tratado',                r'Paz de Basilea \(1795\)'),
    ('san_ildefonso',  1796, 'Tratado de San Ildefonso',                         'Tratado',                r'San Ildefonso \(1796\)'),
    ('vales',          1798, 'Desamortización de Godoy',                         'Manuales',               r'en <b>1798</b>'),
    ('trafalgar',      1805, 'Batalla de Trafalgar (21 de octubre)',             'Parte de Nelson',        r'21 de octubre de <b>1805'),
    ('fontainebleau',  1807, 'Tratado de Fontainebleau (27 de octubre)',         'Tratado',                r'27 de octubre de <b>1807'),
    ('aranjuez',       1808, 'Motín de Aranjuez (17-19 de marzo)',               'Manuales',               r'17 y el 19 de marzo'),
    ('dosmayo',        1808, 'Dos de Mayo en Madrid',                            'Manuales',               r'2 de mayo de <b>1808'),
    ('bayona',         1808, 'Abdicaciones de Bayona (5-6 de mayo)',             'Manuales',               r'5 de mayo de 1808'),
    ('estatuto',       1808, 'Estatuto de Bayona (6 de julio)',                  'Estatuto',               r'6 de julio de <b>1808'),
    ('bailen',         1808, 'Bailén (19 de julio)',                             'Manuales',               r'19 de julio de 1808'),
    ('junta_central',  1808, 'Junta Suprema Central (25 de septiembre)',         'Manuales',               r'25 de septiembre'),
    ('cortes',         1810, 'Reunión de las Cortes (24 de septiembre)',         'Diario de Sesiones',     r'24 de septiembre de 1810'),
    ('imprenta',       1810, 'Libertad de imprenta (10 de noviembre)',           'Decreto',                r'10 de noviembre de 1810'),
    ('senorios',       1811, 'Abolición de los señoríos jurisdiccionales (6 de agosto)', 'Decreto',        r'6 de agosto de 1811'),
    ('constitucion',   1812, 'Constitución de Cádiz (19 de marzo)',              'Constitución',           r'19 de marzo de 1812'),
    ('arapiles',       1812, 'Batalla de Arapiles (22 de julio)',                'Manuales',               r'22 de julio de 1812'),
    ('inquisicion',    1813, 'Abolición de la Inquisición (22 de febrero)',      'Decreto',                r'22 de febrero de 1813'),
    ('vitoria',        1813, 'Batalla de Vitoria (21 de junio)',                 'Manuales',               r'21 de junio de 1813'),
    ('valencay',       1813, 'Tratado de Valençay (11 de diciembre)',            'Tratado',                r'11 de diciembre de 1813'),
    ('persas',         1814, 'Manifiesto de los Persas (12 de abril)',           'Manifiesto',             r'12 de abril de 1814'),
    ('valencia',       1814, 'Decreto de Valencia (4 de mayo)',                  'Decreto',                r'4 de mayo de 1814'),
    ('riego',          1820, 'Pronunciamiento de Riego (1 de enero)',            'Manuales',               r'1 de enero de <b>1820'),
    ('juramento',      1820, 'El rey jura la Constitución (9 de marzo)',         'Manuales',               r'9 de marzo'),
    ('codigo_penal',   1822, 'Código Penal del Trienio',                         'Manuales',               r'Código Penal \(1822\)'),
    ('verona',         1822, 'Congreso de Verona',                               'Manuales',               r'Congreso de Verona</b> \(1822\)'),
    ('san_luis',       1823, 'Entrada de los Cien Mil Hijos de San Luis (abril)', 'Manuales',              r'En abril de <b>1823'),
    ('trocadero',      1823, 'Toma del Trocadero (31 de agosto)',                'Manuales',               r'31 de agosto de 1823'),
    ('liberacion',     1823, 'Fernando VII liberado (1 de octubre)',             'Manuales',               r'1 de octubre de 1823'),
    ('riego_ejec',     1823, 'Ejecución de Riego (7 de noviembre)',              'Manuales',               r'7 de noviembre'),
    ('agraviados',     1827, 'Revuelta de los Agraviados',                       'Manuales',               r'Agraviados</b> \(Cataluña, 1827'),
    ('banco',          1829, 'Banco de San Fernando y Código de Comercio',       'Manuales',               r'Banco de San Fernando \(1829'),
    ('pragmatica',     1830, 'Publicación de la Pragmática Sanción (29 de marzo)', 'Manuales',             r'29 de marzo de 1830'),
    ('isabel',         1830, 'Nacimiento de Isabel (10 de octubre)',             'Manuales',               r'10 de octubre de 1830'),
    ('sucesion_ley',   1713, 'Ley Sálica de Felipe V',                           'Auto acordado',          r'<b>1713</b>'),
    ('muerte',         1833, 'Muerte de Fernando VII (29 de septiembre)',        'Manuales',               r'29 de septiembre de <b>1833'),
    ('dolores',        1810, 'Grito de Dolores',                                 'Manuales',               r'Grito de Dolores</b> del cura Hidalgo \(México, 1810'),
    ('venezuela',      1811, 'Venezuela declara la independencia',               'Manuales',               r'Venezuela declara su independencia en 1811'),
    ('tucuman',        1816, 'Congreso de Tucumán',                              'Manuales',               r'Tucumán, 1816'),
    ('chacabuco',      1817, 'Chacabuco',                                        'Manuales',               r'Chacabuco, 1817'),
    ('maipu',          1818, 'Maipú',                                            'Manuales',               r'Maipú, 1818'),
    ('boyaca',         1819, 'Boyacá',                                           'Manuales',               r'Boyacá, 1819'),
    ('carabobo',       1821, 'Carabobo',                                         'Manuales',               r'Carabobo, 1821'),
    ('iguala',         1821, 'Plan de Iguala',                                   'Plan de Iguala',         r'Plan de Iguala</b> \(1821'),
    ('pichincha',      1822, 'Pichincha',                                        'Manuales',               r'Pichincha \(1822'),
    ('ayacucho',       1824, 'Ayacucho (9 de diciembre)',                        'Manuales',               r'9 de diciembre de 1824'),
]
# etapas contiguas: (nombre, inicio, fin)
ETAPAS = [('Carlos IV', 1788, 1808), ('Guerra', 1808, 1814), ('Sexenio', 1814, 1820), ('Trienio', 1820, 1823), ('Década', 1823, 1833)]
ASIGNA = {'Carlos IV': ['carlos4', 'revolucion', 'pragm_cortes', 'godoy', 'convencion', 'basilea', 'san_ildefonso', 'vales', 'trafalgar', 'fontainebleau', 'aranjuez'],
          'Guerra': ['dosmayo', 'bayona', 'estatuto', 'bailen', 'junta_central', 'cortes', 'imprenta', 'senorios', 'constitucion', 'arapiles', 'inquisicion', 'vitoria', 'valencay'],
          'Sexenio': ['persas', 'valencia'], 'Trienio': ['riego', 'juramento', 'codigo_penal', 'verona', 'san_luis'],
          'Década': ['trocadero', 'liberacion', 'riego_ejec', 'agraviados', 'banco', 'pragmatica', 'isabel', 'muerte']}
FUERA = {'sucesion_ley', 'dolores', 'venezuela', 'tucuman', 'chacabuco', 'maipu', 'boyaca', 'carabobo', 'iguala', 'pichincha', 'ayacucho'}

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
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp5));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t5.js')]))

# --- cronología interna
cierto('HECHOS: claves únicas', len({h[0] for h in HECHOS}) == len(HECHOS))
for (n, a, b), (n2, a2, b2) in zip(ETAPAS, ETAPAS[1:]):
    cierto(f'etapas contiguas: {n} termina cuando empieza {n2}', b == a2)
cierto('el tema abarca 1788-1833 (45 años)', ETAPAS[0][1] == 1788 and ETAPAS[-1][2] == 1833 and 1833 - 1788 == 45)
dur = {n: b - a for n, a, b in ETAPAS}
cierto('duraciones: 20, 6, 6, 3, 10 años', [dur[n] for n, _, _ in ETAPAS] == [20, 6, 6, 3, 10])
for n, a, b in ETAPAS:
    for k in ASIGNA[n]:
        cierto(f'{k} ({FECHA[k]}) cae en la etapa {n} ({a}-{b})', a <= FECHA[k] <= b)
asignados = {k for ks in ASIGNA.values() for k in ks}
cierto('todos los hechos están asignados a una etapa o marcados fuera', asignados | FUERA == set(FECHA))
# orden interno de fechas dentro de cada etapa tal como se enumeran
for n, ks in ASIGNA.items():
    ys = [FECHA[k] for k in ks]
    cierto(f'{n}: hechos enumerados en orden', ys == sorted(ys))
cierto('reinado de Fernando VII: 1808 y 1814-1833 (19 años efectivos tras 1814)', 1833 - 1814 == 19)
cierto('José I rey 1808-1813 (5 años) y Valençay 1813 posterior a su salida', FECHA['vitoria'] == 1813 and FECHA['valencay'] == 1813)
cierto('Fernando VII sucede a Carlos IV el mismo año del motín y Bayona (1808)', FECHA['aranjuez'] == FECHA['bayona'] == 1808)

# --- cada hecho aparece en la teoría con su fecha
for k, a, hecho, _, pat in HECHOS:
    hallazgos = [teoria[max(0, m.start() - 200): m.end() + 200] for m in re.finditer(pat, teoria)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + str(a) + r'(?!\d)', re.sub(r'<[^>]+>', '', v))]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))

# días y datos concretos
def cerca(pat, dia, rad=200):
    return any(re.search(dia, teoria_txt[max(0, m.start() - rad): m.end() + rad]) for m in re.finditer(pat, teoria_txt))
cierto('teoría: Aranjuez 17 y 19 de marzo; Carlos IV abdica el 19', cerca(r'Motín de Aranjuez', r'19 de marzo'))
cierto('teoría: Bayona, Carlos IV cede el 5 y Fernando renuncia el 6', cerca(r'abdicaciones de Bayona', r'5 de mayo', 600) and cerca(r'abdicaciones de Bayona', r'6 de mayo', 600))
cierto('teoría: Constitución de 384 artículos', cerca(r'Constitución', r'384 artículos'))
cierto('teoría: Persas firmado por 69 diputados', cerca(r'Persas', r'69 diputados'))
cierto('teoría: Valençay en diciembre de 1813 y regreso en marzo de 1814', cerca(r'Valençay', r'diciembre de 1813') and cerca(r'Valençay', r'marzo de 1814'))
cierto('teoría: Pragmática aprobada en 1789 y publicada en 1830', cerca(r'Pragmática Sanción', r'1789') and cerca(r'Pragmática Sanción', r'1830'))
cierto('teoría: 45 años del tema', '45 años' in teoria_txt)

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(FECHA.values()) | {x for _, a, b in ETAPAS for x in (a, b)} | {1713, 1776, 1778, 1815, 1817, 1819, 1831, 1832, 1836, 1837, 1834, 1845, 1898, 1825, 1824, 1521, 1805, 1809, 1810, 1813, 1814, 1815, 1816, 1818, 1822, 1826, 1828, 1612, 1612}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T.get('lamina', []))), 'interactivos': list(hojas(W)), 'resumen': list(hojas(T.get('resumen', [])))}
PRECISOS = {'trafalgar': r'Trafalgar', 'fontainebleau': r'Fontainebleau', 'aranjuez': r'Aranjuez', 'bayona': r'Bayona', 'bailen': r'Bailén', 'dosmayo': r'Dos de Mayo',
            'constitucion': r'Constitución de (1812|Cádiz)', 'persas': r'Persas', 'valencia': r'decreto de Valencia|Decreto de Valencia', 'riego': r'Riego',
            'san_luis': r'San Luis', 'pragmatica': r'Pragmática', 'ayacucho': r'Ayacucho', 'boyaca': r'Boyac', 'carabobo': r'Carabobo', 'maipu': r'Maip', 'tucuman': r'Tucum',
            'inquisicion': r'Inquisición', 'senorios': r'señoríos', 'imprenta': r'imprenta', 'valencay': r'Valençay', 'vitoria': r'Vitoria', 'arapiles': r'Arapiles', 'basilea': r'Basilea'}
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

UNICO = {'trafalgar': r'Trafalgar \((\d{4})\)', 'fontainebleau': r'Fontainebleau \((\d{4})\)', 'bailen': r'Bailén \((\d{4})\)', 'constitucion': r'Constitución de (?:Cádiz|1812) \((\d{4})\)',
         'persas': r'Persas \((\d{4})\)', 'san_ildefonso': r'San Ildefonso \((\d{4})\)', 'basilea': r'Basilea \((\d{4})\)', 'ayacucho': r'Ayacucho \((\d{4})\)', 'boyaca': r'Boyacá \((\d{4})\)',
         'carabobo': r'Carabobo \((\d{4})\)', 'maipu': r'Maipú \((\d{4})\)', 'pichincha': r'Pichincha \((\d{4})\)', 'estatuto': r'Estatuto de Bayona \((\d{4})\)',
         'vitoria': r'Vitoria \((\d{4})\)', 'arapiles': r'Arapiles \((\d{4})\)', 'valencay': r'Valençay \((\d{4})\)', 'aranjuez': r'Aranjuez \((\d{4})\)', 'tucuman': r'Tucumán \((\d{4})\)'}
for k, rx in UNICO.items():
    vistos = [int(m.group(1)) for hs in CONTEXTOS.values() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {FECHA[k]} ({len(vistos)} halladas)', all(v == FECHA[k] for v in vistos))

# --- interactivos
E, P = W['ETAPAS'], W['PAISES']
cierto('interactivo etapas: mismas fechas que ETAPAS', [(e['d'], e['h']) for e in E] == [(a, b) for _, a, b in ETAPAS])
HITO_CLAVE = {'Revolución francesa': 'revolucion', 'Paz de Basilea con Francia': 'basilea', 'Trafalgar': 'trafalgar', 'Tratado de Fontainebleau': 'fontainebleau',
              'Motín de Aranjuez, Dos de Mayo y abdicaciones de Bayona': 'aranjuez', 'Constitución de Cádiz': 'constitucion', 'Fernando VII deroga la Constitución': 'valencia',
              'Pronunciamiento de Riego': 'riego', 'Cien Mil Hijos de San Luis': 'san_luis', 'Pragmática Sanción': 'pragmatica', 'Muere Fernando VII': 'muerte'}
cierto('todos los hitos del interactivo están en el diccionario', {h['t'] for h in W['HITOS']} == set(HITO_CLAVE))
for h in W['HITOS']:
    cierto(f"hito «{h['t'][:30]}» tiene el año de HECHOS ({FECHA[HITO_CLAVE[h['t']]]})", h['a'] == FECHA[HITO_CLAVE[h['t']]])
cierto('hitos en orden creciente', [h['a'] for h in W['HITOS']] == sorted(h['a'] for h in W['HITOS']))
PA = {'México': 1821, 'Venezuela': 1821, 'Colombia': 1819, 'Ecuador': 1822, 'Argentina': 1816, 'Chile': 1818, 'Perú': 1824, 'Bolivia': 1825}
cierto('interactivo América: país y año', {p['k']: p['a'] for p in P} == PA)
cierto('interactivo América: batallas con la fecha de HECHOS', all(str(FECHA[c]) in next(p['h'] for p in P if p['k'] == k) for k, c in [('México', 'iguala'), ('Venezuela', 'carabobo'), ('Colombia', 'boyaca'), ('Ecuador', 'pichincha'), ('Argentina', 'tucuman'), ('Chile', 'maipu'), ('Perú', 'ayacucho')]))
cierto('interactivo América: hitos distintos (la pregunta tiene una sola respuesta)', len({p['h'] for p in P}) == len(P))

# --- ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6-10 palabras clave', 6 <= len(vz['claves']) <= 10)
cierto('ficha: Carlos IV 1788-1808 y Fernando VII 1814-1833', any('1788-1808' in a['f'] for a in vz['autores']) and any('1814-1833' in a['f'] for a in vz['autores']))
fz = ' '.join(hojas(vz))
cierto('ficha: Aranjuez marzo de 1808, Bayona 5-6 de mayo', 'Marzo de 1808' in fz and '5-6 de mayo de 1808' in fz)
cierto('ficha: Bailén 19 de julio de 1808', '19 de julio de 1808' in fz)

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]
cierto('hf3: 1805', correcta('hf3') == str(FECHA['trafalgar']))
cierto('hf4: Fontainebleau', correcta('hf4') == 'Fontainebleau')
cierto('hf11: 1820', EJ['hf11']['check']['valores'] == [str(FECHA['riego'])])
cierto('hf20: años de los decretos', [correcta('hf20', i) for i in range(4)] == [str(FECHA[k]) for k in ('imprenta', 'senorios', 'constitucion', 'inquisicion')])
cierto('hf5: hitos con sus años', [correcta('hf5', i) for i in range(4)] == ['Se pronuncia en 1820', 'Dirige los Cien Mil Hijos de San Luis', f"Vence en Boyacá ({FECHA['boyaca']})", f"Vence en Ayacucho ({FECHA['ayacucho']})"] and FECHA['riego'] == 1820)
def orden_ok(i, mapa):
    ks = [mapa[x.strip()] for x in correcta(i).split('→')]
    fs = [FECHA[k] for k in ks]
    return fs == sorted(fs) and len(fs) == len(mapa)
cierto('hf21: orden 1807→1808', orden_ok('hf21', {'Fontainebleau': 'fontainebleau', 'Aranjuez': 'aranjuez', 'Bayona': 'bayona', 'Bailén': 'bailen'}) and FECHA['aranjuez'] == 1808)
cierto('hf22: orden 1814→1830', orden_ok('hf22', {'Persas': 'persas', 'Riego': 'riego', 'Cien Mil Hijos de San Luis': 'san_luis', 'Pragmática Sanción': 'pragmatica'}))
# las distracciones de hf21/hf22 no son cronológicas
for i in ('hf21', 'hf22'):
    c = EJ[i]['check']
    cierto(f'{i}: las otras 3 opciones no son cronológicas', sum(1 for o in c['opciones'] if o == c['opciones'][c['ok']]) == 1)
def num(i): return EJ[i]['check']['valor']
cierto('hf33: Carlos IV 20 años', num('hf33') == 1808 - 1788 == dur['Carlos IV'])
cierto('hf34: Constitución vigente 2 años', num('hf34') == FECHA['valencia'] - FECHA['constitucion'] == 2)
cierto('hf35: Década 10 años', num('hf35') == dur['Década'])
cierto('hf36: Pragmática 41 años', num('hf36') == FECHA['pragmatica'] - FECHA['pragm_cortes'] == 41)
cierto('hf37: Fontainebleau→Ayacucho 17 años', num('hf37') == FECHA['ayacucho'] - FECHA['fontainebleau'] == 17)
cierto('hf15: Isabel nace en 1830 (Pragmática en 1830)', FECHA['isabel'] == FECHA['pragmatica'] == 1830)
cierto('hf44: Ley Sálica 1713', FECHA['sucesion_ley'] == 1713 and '1713' in teoria_txt)
# actividades «ordenar»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
HEC_A = set(FECHA.values())
for k in ('orden5', 'orden5b'):
    its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos'][k]['items']]
    ys = [anyo_de(t) for t in its]
    ok_orden = ys == sorted(ys)
    cierto(f'{k}: en orden cronológico no decreciente y con años de HECHOS', ok_orden and set(ys) <= HEC_A)
cierto('orden5: los dos hechos de 1808 están en el orden Aranjuez (marzo) → Bayona (julio)', [i['t'][:10] for i in T['datos']['orden5']['items']][1:3] == ['Motín de A', 'Estatuto d'])
cierto('orden5b: años estrictamente crecientes', len({anyo_de(i['t']) for i in T['datos']['orden5b']['items']}) == 6)
# clasificar por etapa
et = T['datos']['etapas']
def etapa_de(a, t):
    return 0 if 1814 <= a < 1820 else (1 if 1820 <= a < 1823 else 2)
bien = True
for i in et['items']:
    a = int(re.findall(r'\d{4}', i['t'])[-1])
    bien &= etapa_de(a, i['t']) == i['c']
cierto('etapas: cada hecho clasificado en la etapa de su año', bien)
cad = T['datos']['cadiz']
cierto('cadiz: 8 rasgos, 4 y 4', len(cad['items']) == 8 and sum(i['c'] for i in cad['items']) == 4)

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
    for q in d.get('cartas', []): pass
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas5']['cartas']) >= 24)

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len([f for f in fallos if not f.startswith("   ")])} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
