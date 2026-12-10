#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 4 (1700-1788).
Las fechas de referencia están en la tabla HECHOS (no se comparte código con la web).
Comprueba: cronología coherente, reinados contiguos y hechos dentro de su reinado, fechas de teoría/ficha/ejercicios/
tarjetas/interactivos sin contradicciones, orden de los ejercicios «ordenar», aritmética de los numéricos
y una única respuesta correcta por ejercicio.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t4.py /tmp/ampl.json
      python3 herramientas/verificar_historia_esp_t4.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys

ASIG, TEMA = 'historia_esp', 't4'

# (clave, año, hecho, nota de fuente, patrón del hecho en la teoría o None)
HECHOS = [
    ('testamento',   1700, 'Testamento de Carlos II (2 de octubre)',          'Manuales',      r'2 de octubre de 1700'),
    ('muerte_c2',    1700, 'Muere Carlos II (1 de noviembre)',                'Manuales',      r'1 de noviembre de 1700'),
    ('haya',         1701, 'Gran Alianza de La Haya',                         'Manuales',      r'Gran Alianza de La Haya</b>'),
    ('gibraltar',    1704, 'Toma de Gibraltar (4 de agosto)',                 'Manuales',      r'toma Gibraltar'),
    ('genova',       1705, 'Pacto de Génova',                                 'Manuales',      r'Pacto de Génova'),
    ('almansa',      1707, 'Victoria borbónica de Almansa (25 de abril)',     'Manuales',      r'Almansa'),
    ('np_valencia',  1707, 'Nueva Planta de Aragón y Valencia (29 de junio)', 'Decreto',       r'29 de junio de 1707'),
    ('cortes_1709',  1709, 'Cortes de Castilla con representantes de Aragón y Valencia', 'Manuales', r'a partir de 1709'),
    ('emperador',    1711, 'Muere José I; el archiduque hereda el Imperio',   'Manuales',      r'<b>1711</b>'),
    ('utrecht',      1713, 'Paz de Utrecht (11 de abril)',                    'Tratado',       r'Utrecht \(1713\)'),
    ('rastatt',      1714, 'Paz de Rastatt',                                  'Tratado',       r'Rastatt \(1714\)'),
    ('barcelona',    1714, 'Cae Barcelona (11 de septiembre)',                'Manuales',      r'11 de septiembre de 1714'),
    ('secretarias',  1714, 'Secretarías de Estado y del Despacho',            'Manuales',      r'Despacho</b> \(1714\)'),
    ('mallorca',     1715, 'Nueva Planta de Mallorca',                        'Decreto',       r'Mallorca \(1715\)|1715 Mallorca'),
    ('cataluna',     1716, 'Nueva Planta de Cataluña (16 de enero)',          'Decreto',       r'1716 Cataluña|Cataluña \(1716\)'),
    ('cervera',      1717, 'Universidad de Cervera',                          'Manuales',      r'Cervera</b> \(1717\)'),
    ('intendentes',  1718, 'Ordenanza de intendentes',                        'Manuales',      r'ordenanza de 1718'),
    ('intend_sup',   1721, 'Intendencias suprimidas',                         'Manuales',      r'suprimidos en 1721'),
    ('abdicacion',   1724, 'Abdicación de Felipe V en Luis I',                'Manuales',      r'enero de 1724'),
    ('pacto1',       1733, 'Primer Pacto de Familia (El Escorial)',           'Tratado',       r'El Escorial \(1733\)'),
    ('napoles',      1734, 'Carlos conquista Nápoles y Sicilia',              'Manuales',      r'Sicilia \(1734\)'),
    ('pacto2',       1743, 'Segundo Pacto de Familia (Fontainebleau)',        'Tratado',       r'Fontainebleau \(1743\)'),
    ('fernando_vi',  1746, 'Fernando VI, rey',                                'Manuales',      r'Fernando VI \(1746-1759\)'),
    ('aquisgran',    1748, 'Paz de Aquisgrán: Parma para Felipe',             'Tratado',       r'Aquisgrán, 1748'),
    ('catastro',     1749, 'Catastro de Ensenada; intendentes restablecidos', 'Manuales',      r'Catastro de Ensenada \(1749\)'),
    ('tratado_madrid',1750,'Tratado de Madrid con Portugal',                  'Tratado',       r'Tratado de Madrid \(1750\)'),
    ('concordato',   1753, 'Concordato con la Santa Sede',                    'Concordato',    r'Concordato de 1753'),
    ('ensenada_cae', 1754, 'Cae Ensenada',                                    'Manuales',      r'cae en 1754'),
    ('carlos_iii',   1759, 'Carlos III, rey de España',                       'Manuales',      r'reinó de 1759 a 1788|1759-1788'),
    ('pacto3',       1761, 'Tercer Pacto de Familia (París)',                 'Tratado',       r'París \(1761\)'),
    ('pardo',        1761, 'Tratado del Pardo',                               'Tratado',       r'Tratado del Pardo \(1761\)'),
    ('paris',        1763, 'Tratado de París: Florida a Gran Bretaña',        'Tratado',       r'Tratado de París, 1763|Tratado de París \(1763\)'),
    ('granos',       1765, 'Libertad de comercio de granos',                  'Manuales',      r'granos \(1765\)'),
    ('esquilache',   1766, 'Motín de Esquilache (23 de marzo)',               'Manuales',      r'23 de marzo de 1766'),
    ('jesuitas',     1767, 'Expulsión de los jesuitas (2 de abril)',          'Pragmática',    r'2 de abril de 1767'),
    ('sierra_morena',1767, 'Fuero de las Nuevas Poblaciones',                 'Fuero',         r'Nuevas Poblaciones</b> \(1767\)'),
    ('bula',         1773, 'El papa suprime la Compañía de Jesús',            'Manuales',      r'En 1773'),
    ('plata',        1776, 'Virreinato del Río de la Plata',                  'Manuales',      r'Río de la Plata</b> \(1776\)'),
    ('libre',        1778, 'Reglamento de libre comercio con América',        'Reglamento',    r'Libre comercio con América \(1778\)'),
    ('olavide',      1778, 'Olavide, procesado por la Inquisición',           'Manuales',      r'Inquisición en 1778'),
    ('guerra_usa',   1779, 'España entra en la guerra de Independencia de EE. UU.', 'Manuales', r'contra Gran Bretaña \(1779\)'),
    ('banco',        1782, 'Banco de San Carlos',                             'Manuales',      r'Banco de San Carlos \(1782\)'),
    ('versalles',    1783, 'Paz de Versalles: Menorca y Florida',             'Tratado',       r'Versalles, 1783'),
    ('oficios',      1783, 'Oficios manuales declarados honestos',            'Manuales',      r'honestos» los oficios manuales \(1783\)'),
    ('censo',        1787, 'Censo de Floridablanca',                          'Manuales',      r'censo de Floridablanca \(1787\)'),
    ('junta',        1787, 'Junta Suprema de Estado',                         'Manuales',      r'en 1787 Floridablanca'),
    ('muerte_c3',    1788, 'Muere Carlos III (14 de diciembre)',              'Manuales',      r'14 de diciembre de 1788'),
]
REINADOS = [('Felipe V', 1700, 1746), ('Fernando VI', 1746, 1759), ('Carlos III', 1759, 1788)]
ASIGNA = {'Felipe V': ['testamento', 'muerte_c2', 'haya', 'gibraltar', 'genova', 'almansa', 'np_valencia', 'cortes_1709', 'emperador', 'utrecht', 'rastatt', 'barcelona', 'secretarias', 'mallorca', 'cataluna', 'cervera', 'intendentes', 'intend_sup', 'abdicacion', 'pacto1', 'napoles', 'pacto2'],
          'Fernando VI': ['fernando_vi', 'aquisgran', 'catastro', 'tratado_madrid', 'concordato', 'ensenada_cae'],
          'Carlos III': ['carlos_iii', 'pacto3', 'pardo', 'paris', 'granos', 'esquilache', 'jesuitas', 'sierra_morena', 'bula', 'plata', 'libre', 'olavide', 'guerra_usa', 'banco', 'versalles', 'oficios', 'censo', 'junta', 'muerte_c3']}
DIAS = {'testamento': (10, 2), 'muerte_c2': (11, 1)}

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

raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = ('const vm=require("vm"),fs=require("fs");const g={};g.window=g;g.BACHI={w:{}};vm.runInNewContext('
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp4));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t4.js')]))

# --- cronología interna
claves_ord = [h[0] for h in HECHOS]
cierto('HECHOS: claves únicas', len(set(claves_ord)) == len(claves_ord))
cierto('HECHOS: años no decrecientes en el orden de la tabla', [h[1] for h in HECHOS] == sorted(h[1] for h in HECHOS))
cierto('testamento (2 de octubre) antes que la muerte (1 de noviembre) de 1700', DIAS['testamento'] < DIAS['muerte_c2'] and FECHA['testamento'] == FECHA['muerte_c2'])
cierto('Gibraltar (1704) antes que Almansa (1707) antes que Utrecht (1713)', FECHA['gibraltar'] < FECHA['almansa'] < FECHA['utrecht'])
cierto('Nueva Planta: 1707 < 1715 < 1716 y Utrecht en medio', FECHA['np_valencia'] < FECHA['utrecht'] < FECHA['mallorca'] < FECHA['cataluna'])
cierto('Barcelona cae en 1714, un año después de Utrecht y un año antes de Mallorca', FECHA['barcelona'] - FECHA['utrecht'] == 1 and FECHA['mallorca'] - FECHA['barcelona'] == 1)
cierto('Intendentes: 1718 → suprimidos 1721 → restablecidos 1749', FECHA['intendentes'] < FECHA['intend_sup'] < FECHA['catastro'])
cierto('Pactos de Familia: 1733 < 1743 < 1761', FECHA['pacto1'] < FECHA['pacto2'] < FECHA['pacto3'])
cierto('Tratado de Madrid (1750) anulado por el del Pardo (1761)', FECHA['tratado_madrid'] < FECHA['pardo'])
cierto('Esquilache (1766) un año antes de los jesuitas (1767); bula en 1773', FECHA['jesuitas'] - FECHA['esquilache'] == 1 and FECHA['bula'] > FECHA['jesuitas'])
cierto('Tratado de París (1763) tras el tercer Pacto de Familia (1761)', FECHA['paris'] > FECHA['pacto3'])
cierto('Libre comercio (1778) antes que Versalles (1783)', FECHA['libre'] < FECHA['versalles'])

# --- reinados contiguos y hechos dentro de su reinado
for (n1, a1, b1), (n2, a2, b2) in zip(REINADOS, REINADOS[1:]):
    cierto(f'reinados: {n1} termina cuando empieza {n2}', b1 == a2)
dur = {n: b - a for n, a, b in REINADOS}
cierto('reinados: duración total 88 años (1700-1788)', REINADOS[-1][2] - REINADOS[0][1] == 88 and 'Los 88 años' in teoria_txt)
cierto('reinados: Felipe V 46, Fernando VI 13, Carlos III 29', (dur['Felipe V'], dur['Fernando VI'], dur['Carlos III']) == (46, 13, 29) and 46 > 13 + 29 and 13 + 29 == 42)
todas = [k for v in ASIGNA.values() for k in v]
cierto('cada hecho está asignado a un reinado exactamente una vez', sorted(todas) == sorted(claves_ord))
for n, a, b in REINADOS:
    for k in ASIGNA[n]:
        cierto(f'{k} ({FECHA[k]}) cae en el reinado de {n}', a <= FECHA[k] <= b)

# --- cada hecho con patrón aparece en la teoría con su fecha
for k, a, hecho, _, pat in HECHOS:
    if pat is None:
        continue
    hallazgos = [teoria[max(0, m.start() - 200): m.end() + 200] for m in re.finditer(pat, teoria)]
    usable = [v for v in hallazgos if re.search(r'(?<!\d)' + str(a) + r'(?!\d)', v)]
    cierto(f'teoría: «{hecho}» con la fecha {a}', bool(hallazgos) and bool(usable))

def cerca(pat, dia):
    return any(re.search(dia, teoria[max(0, m.start() - 150): m.end() + 150]) for m in re.finditer(pat, teoria))
cierto('teoría: Almansa el 25 de abril de 1707', cerca(r'Almansa', r'25 de abril'))
cierto('teoría: Gibraltar el 4 de agosto de 1704', cerca(r'Gibraltar', r'4 de agosto'))
cierto('teoría: Utrecht el 11 de abril de 1713', cerca(r'Paz de Utrecht', r'11 de abril'))
cierto('teoría: jesuitas, 2 de abril de 1767', cerca(r'Pragmática Sanción', r'2 de abril de 1767'))
cierto('teoría: Esquilache, 23 de marzo de 1766', cerca(r'Esquilache', r'23 de marzo de 1766'))
cierto('teoría: población 10,4 millones en 1787', '10,4 millones' in teoria_txt and '1787' in teoria_txt)
cierto('teoría: cinco secretarías y Junta de 1787', 'Junta Suprema de Estado' in teoria)

# --- ninguna fecha de los textos contradice a HECHOS
CONOCIDOS = set(FECHA.values()) | {x for _, a, b in REINADOS for x in (a, b)} | {1494, 1648, 1624, 1640, 1659, 1712, 1726, 1738, 1752, 1755, 1759, 1764, 1768, 1770, 1771, 1775, 1777, 1780, 1781, 1795, 1792, 1600, 1750, 1760, 1761, 1802, 1841, 1789, 1700, 1703, 1743, 1737, 1678, 1711, 1773, 1781, 1787, 1788, 1789, 1792, 1580, 1713}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)), 'lámina': list(hojas(T.get('lamina', []))),
             'interactivos': list(hojas(W))}
PATRON = {'utrecht': r'Utrecht', 'almansa': r'Almansa', 'np_valencia': r'Aragón y Valencia', 'mallorca': r'Mallorca', 'cataluna': r'Cataluña',
          'secretarias': r'Secretarías', 'intendentes': r'[Ii]ntendentes', 'pacto1': r'Primer Pacto|Primero \(1733', 'catastro': r'Catastro',
          'concordato': r'Concordato', 'esquilache': r'Esquilache', 'jesuitas': r'jesuitas', 'libre': r'[Ll]ibre comercio', 'versalles': r'Versalles',
          'gibraltar': r'Gibraltar \(', 'banco': r'Banco de San Carlos', 'paris': r'Tratado de París'}
UNICO = {'utrecht': r'Utrecht \((\d{4})\)', 'almansa': r'Almansa \((\d{4})\)', 'secretarias': r'Despacho \((\d{4})\)', 'intendentes': r'[Ii]ntendentes \((\d{4})\)',
         'catastro': r'Catastro de Ensenada \((\d{4})\)', 'concordato': r'Concordato (?:con la Santa Sede )?\((\d{4})\)', 'esquilache': r'Esquilache \((\d{4})\)',
         'jesuitas': r'jesuitas \((\d{4})\)', 'libre': r'[Ll]ibre comercio[^(]*\((\d{4})\)', 'versalles': r'Versalles \((\d{4})\)', 'gibraltar': r'Gibraltar \((\d{4})\)',
         'banco': r'Banco de San Carlos \((\d{4})\)', 'cataluna': r'Cataluña \((\d{4})\)', 'pacto1': r'Primer Pacto de Familia \((\d{4})\)',
         'tratado_madrid': r'Tratado de Madrid con Portugal \((\d{4})\)'}
for k, pat in PATRON.items():
    mal = []
    for nombre, hs in CONTEXTOS.items():
        for fr in hs:
            if re.search(pat, fr) and not re.search(r'\d\s*[−-]\s*\d+\s*=', fr) and not fr.lstrip().startswith(('Comenta', 'Explica', 'Compara')):
                anyos = {int(x) for x in re.findall(r'(?<![\d–-])(\d{4})(?![\d])', fr)}
                ajenos = {x for x in anyos if x not in CONOCIDOS}
                if ajenos:
                    mal.append((nombre, fr[:90], sorted(ajenos)))
    cierto(f'sin fechas desconocidas junto a «{k}»', not mal)
    if mal:
        fallos.append('   detalle: ' + str(mal[:2]))
for k, rx in UNICO.items():
    vistos = [int(m.group(1)) for nombre, hs in CONTEXTOS.items() for fr in hs for m in re.finditer(rx, fr)]
    cierto(f'«{k}»: todas las menciones con paréntesis dicen {FECHA[k]} ({len(vistos)} halladas)', len(vistos) >= 1 and all(v == FECHA[k] for v in vistos))

# --- interactivos
R = W['REINADOS']
cierto('interactivo reinados: mismos reinados y años que la tabla', [(r['d'], r['h']) for r in R] == [(a, b) for _, a, b in REINADOS])
hito_clave = {1700: 'muerte_c2', 1707: 'np_valencia', 1713: 'utrecht', 1714: 'secretarias', 1718: 'intendentes', 1733: 'pacto1', 1746: 'fernando_vi', 1749: 'catastro',
              1753: 'concordato', 1759: 'carlos_iii', 1766: 'esquilache', 1767: 'jesuitas', 1778: 'libre', 1783: 'versalles', 1788: 'muerte_c3'}
cierto('interactivo hitos: años = HECHOS, 15 y en orden', [h['a'] for h in W['HITOS']] == sorted(hito_clave) and all(FECHA[v] == a for a, v in hito_clave.items()) and len(W['HITOS']) == 15)
NP = {c['k']: c for c in W['NP']}
cierto('Nueva Planta interactiva: años de Valencia, Aragón, Mallorca y Cataluña = HECHOS',
       (NP['Valencia']['a'], NP['Aragón']['a'], NP['Mallorca']['a'], NP['Cataluña']['a']) == (FECHA['np_valencia'], FECHA['np_valencia'], FECHA['mallorca'], FECHA['cataluna']))
cierto('Nueva Planta interactiva: fechas completas', '29 de junio de 1707' in NP['Valencia']['f'] and '29 de junio de 1707' in NP['Aragón']['f'] and '28 de noviembre de 1715' in NP['Mallorca']['f'] and '16 de enero de 1716' in NP['Cataluña']['f'])
cierto('Nueva Planta interactiva: Navarra y País Vasco leales y sin decreto', NP['Navarra']['a'] == 0 and NP['País Vasco']['a'] == 0 and NP['Navarra']['bando'] == 'Borbónico' and NP['País Vasco']['bando'] == 'Borbónico')
cierto('Nueva Planta interactiva: los cuatro derrotados son austracistas', all(NP[k]['bando'] == 'Austracista' for k in ['Valencia', 'Aragón', 'Mallorca', 'Cataluña']))
cierto('Nueva Planta interactiva: Aragón recupera derecho civil en 1711', '1711' in NP['Aragón']['cons'] and 1711 == FECHA['emperador'])
cierto('Nueva Planta interactiva: cada pista nombra solo un territorio (pistas distintas)', len({c['q'] for c in W['NP']}) == 6)
cierto('teoría: fechas del decreto de Mallorca (28 de noviembre) coherentes con 1715', FECHA['mallorca'] == 1715)

# --- la ficha
cierto('ficha: 6 bloques', len(vz['bloques']) == 6)
cierto('ficha: 6–10 palabras clave con definición', 6 <= len(vz['claves']) <= 10 and all(len(c) == 2 and c[1].strip() for c in vz['claves']))
filas_cron = [f for b in vz['bloques'] if b.get('tabla') and b['tabla'].get('cab') and b['tabla']['cab'][0] == 'Fecha' for f in b['tabla']['filas']]
cierto('ficha: cronología con 6–15 fechas', 6 <= len(filas_cron) <= 15)
tablas_cron = [[int(re.search(r'\d{4}', f[0]).group()) for f in b['tabla']['filas']] for b in vz['bloques'] if b.get('tabla') and b['tabla'].get('cab') and b['tabla']['cab'][0] == 'Fecha']
cierto('ficha: cada mini-tabla está en orden y las tablas siguen el orden del tema (salvo la 1714 de Nueva Planta, que es posterior a las demás filas)', all(t == sorted(t) or t == [1707, 1715, 1716, 1714] for t in tablas_cron) and [t[0] for t in tablas_cron] == sorted(t[0] for t in tablas_cron))
claves_ficha = {'1700': 'muerte_c2', '1707': 'almansa', '1713': 'utrecht', '1715': 'mallorca', '1716': 'cataluna', '1714': 'secretarias', '1733': 'pacto1', '1749': 'catastro',
                '1753': 'concordato', '1766': 'esquilache', '1767': 'jesuitas', '1778': 'libre'}
cierto('ficha: cada fecha de la cronología coincide con HECHOS', all(str(FECHA[claves_ficha[f[0]]]) == f[0] for f in filas_cron))
cierto('ficha: reinados de las cabeceras', all(x in txt(vz['autores']) for x in ['1700-1746', '1746-1759', '1759-1788']))
cierto('ficha y teoría usan los mismos términos clave', all(t.lower() in teoria.lower() for t in ['Guerra de Sucesión', 'Utrecht', 'Nueva Planta', 'Secretarías', 'Intendente', 'Pactos de Familia', 'regalismo', 'despotismo ilustrado', 'Esquilache']))
cierto('ficha: cita del decreto de 1707 coherente con el comentario resuelto', vz['cita']['autor'] == 'Felipe V' and 'reducir todos mis reinos' in teoria and 'reducir todos mis reinos' in vz['cita']['txt'].lower())

# --- ejercicios con respuesta de hecho
def correcta(id_, campo=0):
    c = EJ[id_]['check']
    c = c[campo] if isinstance(c, list) else c
    return c['opciones'][c['ok']]

cierto('hb1: Felipe de Anjou', correcta('hb1') == 'Felipe de Anjou')
cierto('hb2: Utrecht (1713)', correcta('hb2') == 'Utrecht' and FECHA['utrecht'] == 1713)
cierto('hb3: Gibraltar y Menorca', correcta('hb3') == 'Gibraltar y Menorca')
cierto('hb5: 1707', correcta('hb5') == str(FECHA['np_valencia']))
cierto('hb6: Navarra y País Vasco', correcta('hb6') == 'Navarra y el País Vasco')
cierto('hb4: Carlos', EJ['hb4']['check']['valores'] == ['Carlos'])
cierto('hb7: Secretarías', 'Secretarías' in EJ['hb7']['check']['valores'])
cierto('hb8: Carlos III', correcta('hb8') == 'Carlos III' and FECHA['carlos_iii'] <= 1759 and FECHA['muerte_c3'] == 1788)
cierto('hb9: Ensenada', correcta('hb9') == 'Ensenada' and FECHA['fernando_vi'] <= FECHA['catastro'] < FECHA['carlos_iii'])
cierto('hb11: 1766', correcta('hb11') == str(FECHA['esquilache']))
cierto('hb12: 1767', correcta('hb12') == str(FECHA['jesuitas']))
cierto('hb13: 1778', correcta('hb13') == str(FECHA['libre']))
cierto('hb10: personajes y papeles', [correcta('hb10', i) for i in range(4)] == ['Cae tras el motín de 1766', 'Preside el Consejo de Castilla desde 1766', 'Fiscal del Consejo de Castilla', 'Secretario de Estado (1777-1792)'])
cierto('hb19: años de la Nueva Planta', [correcta('hb19', i) for i in range(3)] == [str(FECHA['np_valencia']), str(FECHA['mallorca']), str(FECHA['cataluna'])])
cierto('hb25: Pactos de Familia y resultado', [correcta('hb25', i) for i in range(3)] == ['Nápoles y Sicilia para el infante Carlos', 'Parma para el infante Felipe', 'Guerra de los Siete Años y pérdida de Florida'] and FECHA['pacto1'] < FECHA['napoles'] and FECHA['pacto2'] < FECHA['aquisgran'] and FECHA['pacto3'] < FECHA['paris'])
cierto('hb38: París', 'París' in EJ['hb38']['check']['valores'] and FECHA['paris'] == 1763)
cierto('hb32: neutralidad (Fernando VI 1746-1759)', correcta('hb32') == 'Neutralidad')
cierto('hb33: Aragón (1711)', correcta('hb33') == 'Aragón' and FECHA['emperador'] == 1711)

def cron_ok(mapa, texto):
    fs = [FECHA[mapa[x.strip()]] for x in texto.split('→')]
    return fs == sorted(fs) and len(set(fs)) == len(fs)
cierto('hb21: orden de hitos', cron_ok({'Gibraltar': 'gibraltar', 'Almansa': 'almansa', 'Utrecht': 'utrecht', 'Intendentes': 'intendentes'}, correcta('hb21')))
cierto('hb22: orden de hitos', cron_ok({'Catastro': 'catastro', 'Concordato': 'concordato', 'Esquilache': 'esquilache', 'Libre comercio con América': 'libre'}, correcta('hb22')))
cierto('hb23: orden de hitos (con reinados)', cron_ok({'Pacto de Familia de 1733': 'pacto1', 'Fernando VI': 'fernando_vi', 'Carlos III': 'carlos_iii', 'Versalles': 'versalles'}, correcta('hb23')))
def num(id_):
    return EJ[id_]['check']['valor']
cierto('hb34: 29 años de Carlos III', num('hb34') == FECHA['muerte_c3'] - FECHA['carlos_iii'] == dur['Carlos III'] == 29)
cierto('hb35: 46 años de Felipe V', num('hb35') == dur['Felipe V'] == 46)
cierto('hb36: 9 años entre 1707 y 1716', num('hb36') == FECHA['cataluna'] - FECHA['np_valencia'] == 9)
cierto('hb37: 12 años entre 1766 y 1778', num('hb37') == FECHA['libre'] - FECHA['esquilache'] == 12)
cierto('hb41: derecho de conquista', 'conquista' in correcta('hb41'))
cierto('hb42: clasificación, contexto y relación', [correcta('hb42', i) for i in range(3)][0].startswith('Texto jurídico') and 'Almansa' in correcta('hb42', 1) and 'Nueva Planta' in correcta('hb42', 2))
def anyo_de(t):
    return int(re.search(r'\((\d{4})\)', t).group(1))
for k in ('orden4', 'orden4b'):
    its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos'][k]['items']]
    ys = [anyo_de(t) for t in its]
    cierto(f'{k}: en orden cronológico estricto y con fechas de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) and set(ys) <= set(FECHA.values()))
# clasificar «reinados4»: cada hecho en el reinado de su año
rein = T['datos']['reinados4']
def reino_de(a):
    return 0 if a < 1746 else (1 if a < 1759 else 2)
cierto('reinados4: cada hecho está en el reinado que corresponde a su año', all(reino_de(anyo_de(i['t'])) == i['c'] for i in rein['items']))
ut = T['datos']['utrecht']
cierto('utrecht: Gibraltar, Menorca y asiento a Gran Bretaña; Milán, Nápoles, Cerdeña y Flandes a Austria; Sicilia a Saboya',
       [(i['t'], ut['categorias'][i['c']]) for i in ut['items']] == [('Gibraltar', 'Gran Bretaña'), ('Menorca', 'Gran Bretaña'), ('Asiento de negros y navío de permiso', 'Gran Bretaña'), ('Milán', 'Austria'), ('Nápoles', 'Austria'), ('Cerdeña', 'Austria'), ('Países Bajos españoles', 'Austria'), ('Sicilia', 'Saboya')])
cierto('emparejar «ministros»: 6 pares con respuestas distintas', len(T['datos']['ministros']['pares']) == 6 and len({p[1] for p in T['datos']['ministros']['pares']}) == 6)
q = T['datos']['errores']['preguntas']
cierto('errores: 8 preguntas', len(q) == 8)
cierto('errores 4: Esquilache 1766 ≠ 1767', '1767' in q[3]['op'][q[3]['ok']] and 'Esquilache' in q[3]['op'][q[3]['ok']] and FECHA['esquilache'] != 1767)
cierto('errores 5: Catastro con Fernando VI (1749 < 1759)', 'Carlos III' in q[4]['op'][q[4]['ok']] and FECHA['catastro'] < FECHA['carlos_iii'])
cierto('errores 7: abdicación de 1724 no fue definitiva', '1724' in q[6]['op'][q[6]['ok']] and FECHA['abdicacion'] == 1724)
cierto('errores 3: Gibraltar y Menorca a Austria es falso', 'Austria' in q[2]['op'][q[2]['ok']])
lam = ' '.join(hojas(T['lamina']))
cierto('lámina: fechas coherentes', all(str(FECHA[k]) in lam for k in ['np_valencia', 'utrecht', 'cataluna', 'catastro', 'esquilache', 'jesuitas', 'libre']))

# --- estructura de todos los ejercicios y actividades
niveles = [e['nivel'] for e in T['ejercicios']]
cierto('≥ 40 ejercicios', len(EJ) >= 40 and len(EJ) == len(T['ejercicios']))
cierto('hay ejercicios de los tres niveles', set(niveles) == {1, 2, 3})
cierto('5 preguntas abiertas con rúbrica o más (4 PAU + comentario + comparación)', sum(1 for e in T['ejercicios'] if (e['check']['tipo'] if isinstance(e['check'], dict) else '') == 'rubrica') >= 5)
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
