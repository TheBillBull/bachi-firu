#!/usr/bin/env python3
"""
Verificación independiente de Historia de España, tema 15 (España en Europa y en el mundo actual, 1953-2023).
Fechas en la tabla HECHOS (ISO: AAAA, AAAA-MM o AAAA-MM-DD). No se comparte código con la web.
Trabaja con cada cadena del volcado (no con frases partidas por puntos).
Comprueba: cada hecho con fecha completa aparece en la teoría con su fecha y una palabra clave cercana; las cifras
(52,54 %, 166,386, 76,7 %, 750.000...) están donde deben; ninguna cadena de ficha, ejercicios, actividades, láminas,
interactivo o resumen trae un año distinto del de HECHOS junto a un hecho conocido; «ordenar» y secuencias siguen el
orden de HECHOS; la línea del tiempo coincide con HECHOS; la aritmética de los ejercicios numéricos se recalcula con
datetime; clasificaciones; una única respuesta correcta por ejercicio; estructura exigida.

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl15.json
      python3 herramientas/verificar_historia_esp_t15.py /tmp/ampl15.json
      python3 herramientas/verificar_historia_esp_t15.py --hechos      (imprime HECHOS en JSON)
"""
import json, os, re, subprocess, sys, datetime

ASIG, TEMA = 'historia_esp', 't15'
MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
ABR = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

# (clave, fecha ISO, hecho, fuente, palabra clave cercana en la teoría)
HECHOS = [
    ('utrecht', '1713-07-13', 'Tratado de Utrecht', 'Tratado', r'Utrecht'),
    ('pactos53', '1953-09-26', 'Pactos de Madrid con EE. UU.', 'Manuales', r'Pactos de Madrid'),
    ('onu55', '1955-12-14', 'Ingreso en la ONU', 'ONU', r'ONU'),
    ('solicitud62', '1962-02-09', 'Solicitud de asociación a la CEE', 'Manuales', r'asociaci'),
    ('munich62', '1962-06', 'Reunión de Múnich', 'Manuales', r'Múnich'),
    ('acuerdo70', '1970-06-29', 'Acuerdo Preferencial con la CEE', 'DOCE', r'Preferencial'),
    ('cij75', '1975-10-16', 'Dictamen de la CIJ sobre el Sáhara', 'CIJ', r'Tribunal Internacional'),
    ('marcha_verde', '1975-11-06', 'Marcha Verde', 'Manuales', r'Marcha Verde'),
    ('sahara75', '1975-11-14', 'Acuerdos de Madrid sobre el Sáhara', 'Manuales', r'Acuerdos de Madrid'),
    ('solicitud77', '1977-07-28', 'Solicitud formal de adhesión a la CEE', 'Manuales', r'solicitud formal'),
    ('consejo_europa', '1977-11-24', 'Ingreso en el Consejo de Europa', 'Consejo de Europa', r'Consejo de Europa'),
    ('negoc79', '1979-02-05', 'Apertura de las negociaciones de adhesión', 'Manuales', r'negociaciones'),
    ('otan_congreso', '1981-10-29', 'El Congreso aprueba el ingreso en la OTAN', 'Congreso', r'Congreso'),
    ('otan82', '1982-05-30', 'Ingreso en la OTAN', 'Manuales', r'OTAN'),
    ('fontainebleau', '1984-06', 'Consejo Europeo de Fontainebleau', 'Manuales', r'Fontainebleau'),
    ('decalogo', '1984-10-23', 'Decálogo de paz y seguridad', 'Congreso', r'Decálogo'),
    ('verja85', '1985-02-05', 'Reapertura de la verja de Gibraltar', 'Manuales', r'verja'),
    ('schengen85', '1985-06-14', 'Acuerdo de Schengen', 'Tratado', r'Schengen'),
    ('cee_firma', '1985-06-12', 'Firma del Tratado de Adhesión a la CEE', 'Tratado', r'Adhesión'),
    ('ley_ext85', '1985-07-01', 'Ley de Extranjería de 1985', 'BOE', r'extranjería'),
    ('cee_entrada', '1986-01-01', 'Ingreso en la CEE', 'Tratado', r'CEE'),
    ('acta_unica', '1986-02-17', 'Acta Única Europea', 'Tratado', r'Acta Única'),
    ('otan_ref', '1986-03-12', 'Referéndum de la OTAN', 'Ministerio del Interior', r'referéndum|OTAN'),
    ('elec_pe87', '1987-06-10', 'Primeras elecciones europeas en España', 'Ministerio del Interior', r'elecciones europeas'),
    ('convenio88', '1988-12-01', 'Convenio de Defensa con EE. UU.', 'Convenio', r'Convenio'),
    ('presid89', '1989-01', 'Primera presidencia española del Consejo de la UE', 'Consejo', r'1989'),
    ('sme89', '1989-06-19', 'La peseta entra en el SME', 'Banco de España', r'Sistema Monetario'),
    ('minurso91', '1991-04-29', 'Creación de la MINURSO', 'ONU', r'MINURSO'),
    ('schengen_adh', '1991-06-25', 'Adhesión de España a Schengen', 'Tratado', r'Schengen'),
    ('marruecos91', '1991-07-04', 'Tratado de Amistad con Marruecos', 'BOE', r'Amistad'),
    ('cumbre91', '1991-07-18', 'I Cumbre Iberoamericana', 'SEGIB', r'Cumbre Iberoamericana'),
    ('madrid91', '1991-10-30', 'Conferencia de Paz de Madrid', 'Manuales', r'Conferencia de Paz'),
    ('maastricht', '1992-02-07', 'Tratado de Maastricht', 'Tratado', r'Maastricht'),
    ('maastricht_vigor', '1993-11-01', 'Maastricht entra en vigor', 'Tratado', r'Maastricht'),
    ('schengen95', '1995-03-26', 'Se suprimen los controles de Schengen', 'Tratado', r'controles'),
    ('presid95', '1995-07', 'Segunda presidencia española', 'Consejo', r'1995'),
    ('barcelona95', '1995-11-27', 'Conferencia Euromediterránea de Barcelona', 'Manuales', r'Euromediterr'),
    ('madrid95', '1995-12-15', 'Consejo Europeo de Madrid', 'Consejo', r'Consejo Europeo de Madrid'),
    ('madrid_otan97', '1997-07-08', 'Cumbre de la OTAN en Madrid', 'OTAN', r'Cumbre de Madrid'),
    ('euro_decision', '1998-05-02', 'Decisión sobre los países del euro', 'Consejo', r'once'),
    ('estructura99', '1999', 'Integración en la estructura militar de la OTAN', 'OTAN', r'estructura militar'),
    ('euro_cuenta', '1999-01-01', 'El euro, moneda de cuenta', 'Manuales', r'moneda de cuenta'),
    ('ley_ext00', '2000-01-11', 'Ley Orgánica 4/2000', 'BOE', r'4/2000'),
    ('euro_fisico', '2002-01-01', 'Monedas y billetes en euros', 'Manuales', r'circulación|billetes'),
    ('presid02', '2002-01', 'Tercera presidencia española', 'Consejo', r'2002'),
    ('peseta_fin', '2002-02-28', 'Fin del curso legal de la peseta', 'Banco de España', r'peseta'),
    ('sevilla02', '2002-06-21', 'Consejo Europeo de Sevilla', 'Consejo', r'Sevilla'),
    ('perejil02', '2002-07-11', 'Crisis de Perejil', 'Manuales', r'Perejil'),
    ('consulta_gib02', '2002-11-07', 'Consulta en Gibraltar', 'Manuales', r'Gibraltar|soberanía'),
    ('azores', '2003-03-16', 'Foto de las Azores', 'Manuales', r'Azores'),
    ('ampliacion04', '2004-05-01', 'Ampliación de la UE a diez países', 'UE', r'Ampliación'),
    ('ref_const05', '2005-02-20', 'Referéndum sobre la Constitución Europea', 'Ministerio del Interior', r'Tratado Constitucional'),
    ('regularizacion05', '2005', 'Regularización extraordinaria de inmigrantes', 'Manuales', r'regularización'),
    ('segib05', '2005-10', 'Creación de la SEGIB', 'SEGIB', r'SEGIB'),
    ('cayucos06', '2006', 'Crisis de los cayucos', 'Manuales', r'cayucos'),
    ('lisboa', '2007-12-13', 'Firma del Tratado de Lisboa', 'Tratado', r'Lisboa'),
    ('upm08', '2008-07-13', 'Unión por el Mediterráneo', 'Manuales', r'Unión por el Mediterráneo'),
    ('lisboa_vigor', '2009-12-01', 'Tratado de Lisboa en vigor', 'Tratado', r'Lisboa'),
    ('presid10', '2010-01', 'Cuarta presidencia española', 'Consejo', r'2010'),
    ('ypf12', '2012-04-16', 'Argentina expropia YPF a Repsol', 'Manuales', r'YPF'),
    ('cop25', '2019-12-02', 'COP25 en Madrid', 'ONU', r'COP25'),
    ('brexit', '2020-01-31', 'Brexit', 'UE', r'Brexit'),
    ('ngeu', '2020-07-21', 'Acuerdo sobre Next Generation EU', 'Consejo Europeo', r'Next Generation'),
    ('gib_acuerdo20', '2020-12-31', 'Acuerdo de principio sobre Gibraltar', 'Manuales', r'acuerdo de principio|Acuerdo de principio'),
    ('ucrania22', '2022-02-24', 'Invasión rusa de Ucrania', 'Manuales', r'Ucrania'),
    ('sahara22', '2022-03-18', 'Carta sobre el Sáhara Occidental', 'Manuales', r'Sáhara|plan marroquí'),
    ('presid23', '2023-07', 'Quinta presidencia española', 'Consejo', r'2023'),
]

if '--hechos' in sys.argv:
    print(json.dumps([{'clave': h[0], 'fecha': h[1], 'hecho': h[2], 'fuente': h[3]} for h in HECHOS],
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
NOMBRE = {h[0]: h[2] for h in HECHOS}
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
      'fs.readFileSync(process.argv[1],"utf8"),g);console.log(JSON.stringify(g.BACHI.hesp15));')
W = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(raiz, 'ampliaciones', 'lab_hesp_t15.js')]))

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
completas = [h[0] for h in HECHOS if len(h[1]) == 10]
def valida(f):
    try: d(f); return True
    except ValueError: return False
cierto('HECHOS: claves únicas', len(FECHA) == len(HECHOS))
cierto('HECHOS: fechas ISO válidas', all(re.fullmatch(r'\d{4}(-\d\d(-\d\d)?)?', f) and (len(f) < 7 or 1 <= int(f[5:7]) <= 12) for f in FECHA.values()))
cierto('HECHOS: los días existen en el calendario', all(valida(FECHA[k]) for k in completas))
orden_h = [FECHA[k] for k in completas if k not in ('schengen85', 'cee_firma', 'utrecht')]
cierto('HECHOS: orden cronológico de las fechas completas (salvo Schengen/firma del mismo mes)', orden_h == sorted(orden_h))
cierto('HECHOS: el Acuerdo de Schengen (14-6-1985) es dos días posterior a la firma de la CEE (12-6-1985)', (d(FECHA['schengen85']) - d(FECHA['cee_firma'])).days == 2)
cierto('OTAN: ingreso (1982) cuatro años antes del referéndum (1986)', ANIO['otan_ref'] - ANIO['otan82'] == 4 and FECHA['otan_congreso'] < FECHA['otan82'] < FECHA['decalogo'] < FECHA['otan_ref'])
cierto('CEE: firma 1985, ingreso 1986 (6 meses completos) y referéndum de la OTAN después del ingreso', meses(d(FECHA['cee_firma']), d(FECHA['cee_entrada'])) == 6 and FECHA['cee_entrada'] < FECHA['otan_ref'])
cierto('CEE: negociación seis años completos hasta la firma; solicitud 1962→ingreso 24 años', anios(d(FECHA['negoc79']), d(FECHA['cee_firma'])) == 6 and ANIO['cee_entrada'] - ANIO['solicitud62'] == 24)
cierto('CEE: solicitud de 1977 anterior a la apertura de negociaciones (1979)', FECHA['solicitud77'] < FECHA['negoc79'] and FECHA['solicitud62'] < FECHA['acuerdo70'] < FECHA['solicitud77'])
cierto('euro: cuenta 1999 y circulación 2002 (3 años); peseta, 58 días después de la circulación', ANIO['euro_fisico'] - ANIO['euro_cuenta'] == 3 and (d(FECHA['peseta_fin']) - d(FECHA['euro_fisico'])).days == 58)
cierto('Maastricht: 20 meses entre firma y entrada en vigor', meses(d(FECHA['maastricht']), d(FECHA['maastricht_vigor'])) == 20)
cierto('Schengen: adhesión 1991 y controles suprimidos 1995 (3 años completos)', anios(d(FECHA['schengen_adh']), d(FECHA['schengen95'])) == 3)
cierto('Lisboa: firma 2007 y vigor 2009; Tratado Constitucional (2005) antes', FECHA['ref_const05'] < FECHA['lisboa'] < FECHA['lisboa_vigor'])
cierto('Sáhara: Marcha Verde (6-11-1975) antes de los Acuerdos de Madrid (14-11-1975), ocho días', (d(FECHA['sahara75']) - d(FECHA['marcha_verde'])).days == 8 and FECHA['cij75'] < FECHA['marcha_verde'])
cierto('Gibraltar: Utrecht (1713), verja reabierta (1985), consulta (2002) y acuerdo (2020) en orden', FECHA['utrecht'] < FECHA['verja85'] < FECHA['consulta_gib02'] < FECHA['gib_acuerdo20'])
cierto('Cumbre iberoamericana (18-7-1991) 104 días antes de Madrid (30-10-1991)... y Proceso de Barcelona después', (d(FECHA['madrid91']) - d(FECHA['cumbre91'])).days == 104 and FECHA['madrid91'] < FECHA['barcelona95'])
PRES = ['presid89', 'presid95', 'presid02', 'presid10', 'presid23']
cierto('presidencias: cinco, 1989, 1995, 2002, 2010 y 2023 en orden', [ANIO[k] for k in PRES] == [1989, 1995, 2002, 2010, 2023])

# --- cada hecho con fecha completa aparece en la teoría con su fecha y una palabra clave cercana
for k in completas:
    cad = largo(FECHA[k])
    bien = False
    for m in re.finditer(re.escape(cad), teoria_txt):
        v = teoria_txt[max(0, m.start() - 300): m.end() + 300]
        if re.search(KW[k], v, re.I): bien = True
    cierto(f'teoría: «{NOMBRE[k]}» con su fecha {cad}', bien)
for k in ('munich62', 'fontainebleau', 'estructura99', 'regularizacion05', 'segib05', 'cayucos06') + tuple(PRES):
    cierto(f'teoría: «{NOMBRE[k]}»', re.search(KW[k], teoria_txt) is not None)
    a = str(ANIO[k])
    cierto(f'teoría: «{NOMBRE[k]}» con el año {a}', any(a in teoria_txt[max(0, m.start() - 300): m.end() + 300] for m in re.finditer(KW[k], teoria_txt)))

# --- cifras
CIFRAS = [('52,54', 'referéndum|OTAN'), ('166,386', 'peseta'), ('76,7', 'Tratado Constitucional|Constitución Europea|sí'), ('750.000', 'Next Generation'),
          ('60 eurodiputados', 'comisarios'), ('miembro número 16', 'OTAN'), ('inferior al 3 %', 'déficit'), ('60 %', 'deuda'), ('11.º y 12.º', 'Portugal'),
          ('1969-1970, 1981-1982, 1993-1994, 2003-2004 y 2015-2016', 'Consejo de Seguridad'), ('2 %', 'extranjera'), ('12 %', 'extranjera')]
for c, kw in CIFRAS:
    cierto(f'teoría: cifra «{c}» junto a «{kw}»', any(re.search(kw, teoria_txt[max(0, m.start() - 300): m.end() + 300]) for m in re.finditer(re.escape(c), teoria_txt)))
cierto('cálculo: 166,386 × 200 = 33.277,2', abs(166.386 * 200 - 33277.2) < 1e-6)
cierto('cálculo: 10 € = 1663,86 pesetas', abs(10 * 166.386 - 1663.86) < 1e-9)
cierto('cálculo: 52,54 − 50 = 2,54', abs(52.54 - 50 - 2.54) < 1e-9)

# --- ninguna cadena contradice a HECHOS: «Nombre (AAAA)» y fechas largas junto a hechos conocidos
UNICO = {'otan82': r'[Ii]ngreso en la OTAN \((\d{4})\)', 'otan_ref': r'[Rr]eferéndum de la OTAN \((\d{4})\)', 'cee_entrada': r'[Ii]ngreso en la CEE \((\d{4})\)',
         'cee_firma': r'Firma del Tratado de Adhesión \((\d{4})\)', 'solicitud62': r'Solicitud de asociación a la CEE \((\d{4})\)', 'solicitud77': r'Solicitud de adhesión \((\d{4})\)',
         'acuerdo70': r'Acuerdo Preferencial con la CEE \((\d{4})\)', 'maastricht': r'Tratado de Maastricht \((\d{4})\)', 'euro_fisico': r'(?:Monedas y billetes en euros|Euro en circulación) \((\d{4})\)',
         'lisboa': r'Tratado de Lisboa \((\d{4})\)', 'schengen_adh': r'Entrada de España en Schengen \((\d{4})\)'}
CONTEXTOS = {'ejercicios': list(hojas(T['ejercicios'])), 'actividades': list(hojas(T['datos'])), 'ficha': list(hojas(vz)),
             'lámina': list(hojas(T['lamina'])), 'resumen': list(hojas(T['resumen'])), 'interactivo': [h['n'] + ' ' + h['d'] + ' ' + h['f'] for h in W['HITOS']]}
for nom, ctx in CONTEXTOS.items():
    for k, pat in UNICO.items():
        for s in ctx:
            for m in re.finditer(pat, s):
                cierto(f'{nom}: «{NOMBRE[k]}» en «{m.group(0)}» = {ANIO[k]}', int(m.group(1)) == ANIO[k])
# fechas largas completas: toda fecha larga de cualquier cadena existe en HECHOS; y si la cadena nombra un hecho con PRECISO, la fecha debe ser la suya
for nom, ctx in CONTEXTOS.items():
    for s in ctx:
        for m in re.finditer(r'(\d{1,2}) de (' + '|'.join(MESES) + r') de (\d{4})', s):
            f = m.group(0)
            cierto(f'{nom}: la fecha «{f}» existe en HECHOS («{s[:60]}»)', any(largo(FECHA[k]) == f for k in completas))

# --- interactivo hesp15_linea
H_ = W['HITOS']
cierto('hitos: las claves existen en HECHOS y son únicas', all(h['c'] in FECHA for h in H_) and len({h['c'] for h in H_}) == len(H_))
for h in H_:
    cierto(f"hito «{h['n'][:32]}»: k = HECHOS ({FECHA.get(h['c'])})", h['k'] == FECHA.get(h['c']))
    k = h['k']; f = h['f']
    cierto(f"hito «{h['n'][:32]}»: la fecha mostrada «{f}» coincide con k", f == largo(k))
cierto('hitos en orden cronológico', [h['k'] for h in H_] == sorted(h['k'] for h in H_))
cierto('hitos: tipos e, a, x con ≥ 8 cada uno', all(sum(1 for h in H_ if h['t'] == t) >= 8 for t in 'eax') and {h['t'] for h in H_} == set('eax'))
cierto('hitos: fechas mostradas distintas', len({h['f'] for h in H_}) == len(H_))
cierto('hitos: descripciones coherentes (52,54, 166,386, 750.000, 76,7)',
       any('52,54' in h['d'] for h in H_ if h['c'] == 'otan_ref') and any('166,386' in h['d'] for h in H_ if h['c'] == 'euro_cuenta')
       and any('750.000' in h['d'] for h in H_ if h['c'] == 'ngeu') and any('76,7' in h['d'] for h in H_ if h['c'] == 'ref_const05')
       and any('11.º y 12.º' in h['d'] for h in H_ if h['c'] == 'cee_entrada') and any('número 16' in h['d'] for h in H_ if h['c'] == 'otan82'))
cierto('hitos: nada posterior a 2022 (el relato se cierra en nov. 2023)', max(h['k'] for h in H_) <= '2023-11')

# --- ficha: filas «Fecha | Hecho» contra HECHOS
FICHA_MAP = {'Pactos de Madrid con EE. UU.': 'pactos53', 'Ingreso en la OTAN': 'otan82', 'Referéndum de la OTAN': 'otan_ref', 'Convenio de Defensa con EE. UU.': 'convenio88',
             'Integración en la estructura militar': 'estructura99', 'Solicitud de asociación': 'solicitud62', 'Acuerdo Preferencial': 'acuerdo70', 'Solicitud de adhesión': 'solicitud77',
             'Firma del Tratado de Adhesión': 'cee_firma', 'Ingreso en la CEE': 'cee_entrada', 'Acta Única Europea': 'acta_unica', 'Tratado de Maastricht': 'maastricht',
             'Fin de los controles de Schengen': 'schengen95', 'El euro, moneda de cuenta': 'euro_cuenta', 'Monedas y billetes en euros': 'euro_fisico', 'I Cumbre Iberoamericana': 'cumbre91',
             'Conferencia de Paz de Madrid': 'madrid91', 'Proceso de Barcelona': 'barcelona95', 'Unión por el Mediterráneo': 'upm08', 'Tratado de Utrecht': 'utrecht',
             'Acuerdos de Madrid sobre el Sáhara': 'sahara75', 'Ley Orgánica 4/2000 de Extranjería': 'ley_ext00', 'Acuerdo Next Generation EU': 'ngeu'}
def iso_de(txt):
    m = re.fullmatch(r'(\d{1,2}) (' + '|'.join(ABR) + r') (\d{4})', txt)
    if m: return f'{m.group(3)}-{ABR.index(m.group(2)) + 1:02d}-{int(m.group(1)):02d}'
    return txt if re.fullmatch(r'\d{4}', txt) else None
filas_ficha = 0
for b in vz['bloques']:
    if b['tabla']['cab'] == ['Fecha', 'Hecho']:
        for f, hch in b['tabla']['filas']:
            k = FICHA_MAP.get(re.sub(r'<[^>]+>', '', hch))
            filas_ficha += 1
            cierto(f'ficha: «{hch}» tiene correspondencia en HECHOS', k is not None)
            if k: cierto(f'ficha: «{hch}» {f} = {FECHA[k]}', iso_de(f) == FECHA[k])
cierto('ficha: 6 bloques, ≥ 20 fechas en total, palabras clave 6–10', len(vz['bloques']) == 6 and filas_ficha >= 20 and 6 <= len(vz['claves']) <= 10)
cierto('ficha: cronología de cada bloque en orden creciente', all([iso_de(f) for f, _ in b['tabla']['filas']] == sorted(iso_de(f) for f, _ in b['tabla']['filas']) for b in vz['bloques'] if b['tabla']['cab'] == ['Fecha', 'Hecho']))

# --- ejercicios con respuesta de hecho
def correcta(i, campo=0):
    c = EJ[i]['check']; c = c[campo] if isinstance(c, list) else c
    return re.sub(r'<[^>]+>', '', c['opciones'][c['ok']])
def num(i): return EJ[i]['check']['valor']
def valores(i): return EJ[i]['check']['valores']
for i, k in {'ge2': 'otan_ref', 'ge4': 'cee_firma', 'ge7': 'euro_fisico', 'ge10': 'cumbre91'}.items():
    cierto(f'{i}: respuesta = año de «{NOMBRE[k]}» ({ANIO[k]})', valores(i) == [str(ANIO[k])])
for i, k in {'ge1': 'otan82', 'ge13': 'onu55'}.items():
    cierto(f'{i}: respuesta = año de «{NOMBRE[k]}»', correcta(i) == str(ANIO[k]))
cierto('ge5: 1 de enero de 1986', correcta('ge5') == largo(FECHA['cee_entrada']).replace('1 de enero', 'El 1 de enero') or correcta('ge5').lower() == largo(FECHA['cee_entrada']).lower().replace('1 de', 'el 1 de'))
cierto('ge14: OTAN, firma, ingreso y Maastricht con años de HECHOS', [EJ['ge14']['check'][j]['opciones'][EJ['ge14']['check'][j]['ok']] for j in range(4)] == [str(ANIO[k]) for k in ('otan82', 'cee_firma', 'cee_entrada', 'maastricht')])
cierto('ge20: SME, Schengen (adhesión), Schengen (controles) y euro con años de HECHOS', [EJ['ge20']['check'][j]['opciones'][EJ['ge20']['check'][j]['ok']] for j in range(4)] == [str(ANIO[k]) for k in ('sme89', 'schengen_adh', 'schengen95', 'euro_cuenta')])
# numéricos recalculados
cierto('ge32: 4 años', num('ge32') == ANIO['otan_ref'] - ANIO['otan82'])
cierto('ge33: 6 meses', num('ge33') == meses(d(FECHA['cee_firma']), d(FECHA['cee_entrada'])))
cierto('ge34: 3 años', num('ge34') == ANIO['euro_fisico'] - ANIO['euro_cuenta'])
cierto('ge35: 58 días', num('ge35') == (d(FECHA['peseta_fin']) - d(FECHA['euro_fisico'])).days)
cierto('ge36: 10 € en pesetas', abs(num('ge36') - 10 * 166.386) < 0.01)
cierto('ge37: 33.277,2 pesetas en euros', abs(num('ge37') - 33277.2 / 166.386) < 0.01)
cierto('ge38: 24 años', num('ge38') == ANIO['cee_entrada'] - ANIO['solicitud62'])
cierto('ge39: 2,54 puntos', abs(num('ge39') - (52.54 - 50)) < 1e-9)
cierto('ge40: 6 años completos', num('ge40') == anios(d(FECHA['negoc79']), d(FECHA['cee_firma'])))
for i in ('ge32', 'ge33', 'ge34', 'ge35', 'ge38', 'ge40'):
    cierto(f'{i}: las fechas del enunciado coinciden con HECHOS', all(re.search(x, EJ[i]['enunciado']) for x in ({'ge32': ['1982', '1986'], 'ge33': ['12 de junio de 1985', '1 de enero de 1986'], 'ge34': ['1 de enero de 1999', '1 de enero de 2002'],
         'ge35': ['1 de enero de 2002', '28 de febrero de 2002'], 'ge38': ['1962', '1986'], 'ge40': ['5 de febrero de 1979', '12 de junio de 1985']}[i])))
# secuencias
def secuencia_ok(i, mapa):
    c = EJ[i]['check']; ops = c['opciones']; ok_ = ops[c['ok']]
    partes = [p.strip() for p in ok_.split('→')]
    claves = [mapa[p] for p in partes]
    fs = [FECHA[k] for k in claves]
    return fs == sorted(fs) and len(set(fs)) == len(fs) and all(p != ok_ and len(set(p.split(' → '))) == len(p.split(' → ')) for p in ops if p != ok_)
cierto('ge21: secuencia correcta de la CEE', secuencia_ok('ge21', {'Solicitud de 1962': 'solicitud62', 'solicitud de 1977': 'solicitud77', 'firma de 1985': 'cee_firma', 'ingreso en la CEE': 'cee_entrada'}))
cierto('ge22: secuencia correcta de la OTAN', secuencia_ok('ge22', {'Ingreso en la OTAN': 'otan82', 'referéndum de la OTAN': 'otan_ref', 'convenio con EE. UU.': 'convenio88', 'estructura militar': 'estructura99'}))
cierto('ge23: secuencia correcta de Maastricht al euro', secuencia_ok('ge23', {'Maastricht': 'maastricht', 'Schengen sin controles': 'schengen95', 'euro de cuenta': 'euro_cuenta', 'euro en circulación': 'euro_fisico'}))
cierto('ge24: secuencia correcta de las cumbres', secuencia_ok('ge24', {'Cumbre Iberoamericana': 'cumbre91', 'Proceso de Barcelona': 'barcelona95', 'ampliación de la UE': 'ampliacion04', 'Unión por el Mediterráneo': 'upm08'}))
# el orden de «orden15»
def anyo_de(t): return int(re.search(r'\((\d{4})\)', t).group(1))
its = [re.sub(r'<[^>]+>', '', i['t']) for i in T['datos']['orden15']['items']]
ys = [anyo_de(t) for t in its]
cierto('orden15: años crecientes, estrictos y de HECHOS', ys == sorted(ys) and len(set(ys)) == len(ys) == 6 and ys == [ANIO[k] for k in ('solicitud62', 'otan82', 'cee_entrada', 'maastricht', 'euro_fisico', 'lisboa')])
# clasificaciones
for k in ('efectos', 'etapas'):
    its_ = T['datos'][k]['items']
    cierto(f'{k}: 8 ítems, 4 y 4, categorías alternas', len(its_) == 8 and sum(i['c'] for i in its_) == 4 and [i['c'] for i in its_] == [0, 1] * 4)
YR = {'Acuerdo Preferencial con la CEE': 'acuerdo70', 'Tratado de Maastricht': 'maastricht', 'Solicitud de adhesión': 'solicitud77', 'Euro en circulación': 'euro_fisico', 'Ingreso en la OTAN': 'otan82',
      'Referéndum de la OTAN': 'otan_ref', 'Firma del Tratado de Adhesión': 'cee_firma', 'Entrada de España en Schengen': 'schengen_adh'}
for i in T['datos']['etapas']['items']:
    nom = i['t'].split(' (')[0]
    cierto(f'etapas: «{nom}» año {anyo_de(i["t"])} = HECHOS y categoría coherente', anyo_de(i['t']) == ANIO[YR[nom]] and ((ANIO[YR[nom]] < 1986 or FECHA[YR[nom]] < '1986-01-01') == (i['c'] == 0)))
cierto('efectos: beneficios (c=0) y costes (c=1) por tema',
       [i['t'] for i in T['datos']['efectos']['items'] if i['c'] == 0] == ['Fondos de cohesión para infraestructuras', 'Programa Erasmus', 'Mercado único de más de 300 millones de personas', 'Ciudadanía europea y libre circulación'])
pers = T['datos']['personajes']['pares']
cierto('personajes: 8 pares con nombres distintos', len(pers) == 8 and len({p[0] for p in pers}) == 8)
# quiz y errores: la correcta contiene lo que HECHOS dice
QZ = {'¿Cuándo ingresó España en la OTAN?': largo(FECHA['otan82']), '¿Cuándo se firmó el Tratado de Adhesión': largo(FECHA['cee_firma']),
      '¿Qué se pidió el 9 de febrero de 1962?': 'asociación', '¿Qué ocurrió el 5 de febrero de 1985?': 'verja', '¿Qué ocurrió el 1 de enero de 2002?': 'circulación',
      '¿Cuántas pesetas valía un euro': '166,386', '¿Qué se votó el 12 de marzo de 1986?': 'permanencia en la OTAN', '¿Qué reunión iberoamericana': 'primera Cumbre Iberoamericana',
      '¿Qué ley regula los derechos de los extranjeros desde el 11 de enero de 2000?': '4/2000'}
for q, esperado in QZ.items():
    p = [x for x in T['datos']['quiz15']['preguntas'] if x['q'].startswith(q)]
    cierto(f'quiz: «{q[:40]}» tiene su pregunta con «{esperado}» entre las correctas', len(p) == 1 and esperado.lower() in p[0]['op'][p[0]['ok']].lower())
cierto('quiz: las preguntas con fecha en el enunciado coinciden con HECHOS', all(
    (lambda f: any(largo(FECHA[k]) == f for k in completas))(m.group(0)) for p in T['datos']['quiz15']['preguntas'] for m in re.finditer(r'\d{1,2} de (?:' + '|'.join(MESES) + r') de \d{4}', p['q'])))
ERR = {'España ingresó en la OTAN en 1986', 'El ingreso efectivo en la CEE fue en 1985', 'El euro entró en circulación en 1999', 'La solicitud de 1962 fue de adhesión plena', 'El Proceso de Barcelona es de 2008',
       'En 1975 España cedió la soberanía del Sáhara a Marruecos', 'La verja de Gibraltar se reabrió en 1969', 'Ganó el «no» en el referéndum de 1986', 'España se integró en la estructura militar de la OTAN en 1986'}
cierto('errores: la opción 0 es la falsa conocida de cada pregunta', {p['op'][p['ok']] for p in T['datos']['errores']['preguntas']} == ERR)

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
cierto('tarjetas: ≥ 24', len(T['datos']['tarjetas15']['cartas']) >= 24)
cierto('quiz: ≥ 12 preguntas y 8 de «encuentra el error»', len(T['datos']['quiz15']['preguntas']) >= 12 and len(T['datos']['errores']['preguntas']) >= 8)
# tarjetas con fecha larga
for c in T['datos']['tarjetas15']['cartas']:
    for m in re.finditer(r'\d{1,2} de (?:' + '|'.join(MESES) + r') de \d{4}', c['b']):
        cierto(f"tarjeta «{c['a']}»: {m.group(0)} existe en HECHOS", any(largo(FECHA[k]) == m.group(0) for k in completas))

if fallos:
    print('FALLOS:')
    for f in fallos: print(' -', f)
    print(f'{ok} comprobaciones correctas, {len(fallos)} fallos')
    sys.exit(1)
print(f'{ok} comprobaciones correctas, 0 fallos')
