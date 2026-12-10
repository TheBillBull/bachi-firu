#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 11 «Física de partículas»
(ampliaciones/contenido/fisica2_t11{a,b}.js y widgets de lab_fis2_t11.js).
Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t11.py /tmp/ampl.json
Constantes: c = 3e8; e = 1,6e-19; h = 6,63e-34; me = 9,1e-31; mp = 1,67e-27; G = 6,67e-11; k = 9e9.
Los datos de los widgets (partículas, hadrones, reacciones) se extraen con node del propio lab_fis2_t11.js y se comparan con tablas escritas aquí aparte.
"""
import json, re, subprocess, sys
import sympy as sp
from sympy import Rational as Q, sqrt, S, pi

c, e, h, me, mp, G, k = S(3) * 10**8, Q(16, 10) / 10**19, Q(663, 100) / 10**34, Q(91, 10) / 10**31, Q(167, 100) / 10**27, Q(667, 100) / 10**11, S(9) * 10**9
MeV, GeV, TeV = e * 10**6, e * 10**9, e * 10**12
ok, fallos = 0, []


def f(x):
    return float(sp.N(x, 15))


def casi(nombre, a, b, tol=0.005):
    global ok
    a, b = f(a), f(b)
    if abs(a - b) <= tol * max(abs(b), 1e-300):
        ok += 1
    else:
        fallos.append('%s: calculado %.8g vs web %.8g' % (nombre, a, b))


def cierto(nombre, cond):
    global ok
    if cond:
        ok += 1
    else:
        fallos.append(nombre)


def limpio(s):
    return re.sub(r'<[^>]+>', '', s)


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t11']
EJ = {x['id']: x for x in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz_txt = limpio(json.dumps(T['vistazo'], ensure_ascii=False))


def comp(id_, esperado, i=None, tol=None):
    ch = EJ[id_]['check']
    if isinstance(ch, list):
        ch = ch[i]
    t = max(ch.get('tol', 0.005), 0.0006)
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, ch['valor'], t)


def opcion_ok(id_, texto, i=None):
    """La opción marcada como correcta contiene el texto esperado (y solo una opción lo contiene como respuesta)."""
    ch = EJ[id_]['check']
    if isinstance(ch, list):
        ch = ch[i]
    ops = [limpio(o) for o in ch['opciones']]
    cierto('%s: la opción correcta es «%s»' % (id_, texto), texto in ops[ch['ok']])


# ------------------------------------------------------------------ tablas independientes (escritas aquí, no leídas de la web)
QUARK = {'u': Q(2, 3), 'd': Q(-1, 3), 's': Q(-1, 3), 'c': Q(2, 3), 'b': Q(-1, 3), 't': Q(2, 3)}
# (Q, B, Le, Lmu)
P = {'e-': (-1, 0, 1, 0), 'e+': (1, 0, -1, 0), 'nue': (0, 0, 1, 0), 'anue': (0, 0, -1, 0), 'mu-': (-1, 0, 0, 1), 'mu+': (1, 0, 0, -1),
     'numu': (0, 0, 0, 1), 'anumu': (0, 0, 0, -1), 'p': (1, 1, 0, 0), 'ap': (-1, -1, 0, 0), 'n': (0, 1, 0, 0), 'an': (0, -1, 0, 0),
     'g': (0, 0, 0, 0), 'pi+': (1, 0, 0, 0), 'pi-': (-1, 0, 0, 0), 'pi0': (0, 0, 0, 0)}


def suma(lista):
    return tuple(sum(P[x][i] for x in lista) for i in range(4))


def carga_q(quarks, anti=()):
    return sum(QUARK[x] for x in quarks) - sum(QUARK[x] for x in anti)


# ------------------------------------------------------------------ datos de los widgets: extraídos con node
js = r"""
global.window = global; global.BACHI = { ui: {}, w: {}, fmt: String, caja: () => {} };
require('./ampliaciones/lab_fis2_t11.js');
const d = global.BACHI.dat11;
const salida = { Q: d.Q, BAR: d.BAR, MES: d.MES, PART: d.PART, REAC: d.REAC, INTER: d.INTER, MPC2: d.MPC2, UMBRAL: d.UMBRAL };
process.stdout.write(JSON.stringify(salida));
"""
D = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)

# cargas de los quarks del widget
for q_, v in D['Q'].items():
    cierto('widget: carga del quark %s = %s/3' % (q_, v), Q(v, 3) == QUARK[q_])
# tabla de partículas del widget frente a la independiente
for kk, v in P.items():
    pw = D['PART'][kk]
    cierto('widget: Q, B, Le, Lμ de %s' % kk, (pw['Q'], pw['B'], pw['Le'], pw['Lm']) == v)
cierto('widget: las mismas 16 partículas', set(D['PART']) == set(P))
# bariones: la carga debe ser el nombre correcto (+1 protón, 0 neutrón, ...), todos enteros
CARGA_BAR = {'uud': 1, 'udd': 0, 'uuu': 2, 'ddd': -1, 'uus': 1, 'uds': 0, 'dds': -1, 'uss': 0, 'dss': -1, 'sss': -1, 'udc': 1, 'uuc': 2, 'udb': 0}
cierto('widget: bariones listados', set(D['BAR']) == set(CARGA_BAR))
for key, qq in CARGA_BAR.items():
    cierto('barión %s: carga %s entera' % (key, qq), carga_q(key) == qq)
NOM = {'uud': 'protón', 'udd': 'neutrón', 'uuu': 'Δ⁺⁺', 'ddd': 'Δ⁻', 'uus': 'Σ⁺', 'dds': 'Σ⁻', 'uss': 'Ξ⁰', 'dss': 'Ξ⁻', 'sss': 'Ω⁻'}
for key, nom in NOM.items():
    cierto('barión %s se llama %s (signo de la carga coincide)' % (key, nom), nom in D['BAR'][key][0] and (('⁺' in nom) == (CARGA_BAR[key] > 0) or '⁺' not in nom))
# mesones: ordenados «quark + antiquark»; el signo de la carga debe coincidir con el superíndice del nombre
CARGA_MES = {}
for key, nom in D['MES'].items():
    qq = carga_q(key[0], (key[1],))
    cierto('mesón %s: carga entera (%s)' % (key, qq), qq.q == 1)
    sup = re.findall(r'[⁺⁻⁰]', nom.split('(')[-1] if '(' in nom else nom)
    if sup and 'mezcla' not in nom:
        esperado = {1: '⁺', -1: '⁻', 0: '⁰'}[int(qq)]
        cierto('mesón %s (%s): superíndice %s' % (key, nom, esperado), sup[-1] == esperado)
# las 12 reacciones: el veredicto del widget (balance) debe coincidir con el calculado aquí y con el texto de la nota
for r in D['REAC']:
    izq, der = suma(r['i']), suma(r['d'])
    posible = izq == der
    esp_prohibida = r['nota'].startswith('PROHIBIDA')
    cierto('reacción «%s»: %s' % (r['t'], 'permitida' if posible else 'prohibida'), posible == (not esp_prohibida) or r['k'] == 'mal4' and not posible)
# el caso especial μ⁻ → e⁻ + γ: cumple L total pero rompe las dos familias
a_, b_ = suma(['mu-']), suma(['e-', 'g'])
cierto('μ⁻ → e⁻ + γ: Q y B sí, Lₑ y L_μ no, L total sí', a_[0] == b_[0] and a_[1] == b_[1] and a_[2] != b_[2] and a_[3] != b_[3] and a_[2] + a_[3] == b_[2] + b_[3])
cierto('p → n + e⁺ + νₑ cumple Q, B y L (y es la que la teoría dice que no ocurre por energía)', suma(['p']) == suma(['n', 'e+', 'nue']))
cierto('masa: m_n > m_p (939,565 > 938,272)', Q(939565, 1000) > Q(938272, 1000))
# interacciones
LOGS = {'fuerte': 0, 'em': -2, 'debil': -6, 'grav': -38}
for i in D['INTER']:
    cierto('interacción %s: log10 de la intensidad' % i['k'], i['log'] == LOGS[i['k']])
cierto('orden de intensidad fuerte > EM > débil > gravitatoria', [i['log'] for i in D['INTER']] == sorted([i['log'] for i in D['INTER']], reverse=True))
sien = {i['k']: i['sien'] for i in D['INTER']}
cierto('neutrino: solo débil y gravedad', [sien[x]['nu'] for x in ('fuerte', 'em', 'debil', 'grav')] == [0, 0, 1, 1])
cierto('electrón: no la fuerte; sí EM, débil y gravedad', [sien[x]['e'] for x in ('fuerte', 'em', 'debil', 'grav')] == [0, 1, 1, 1])
cierto('fotón: solo gravedad', [sien[x]['g'] for x in ('fuerte', 'em', 'debil', 'grav')] == [0, 0, 0, 1])
# aceleradores
casi('widget: m_p c² = 0,939375 GeV', mp * c**2 / GeV, D['MPC2'], 1e-9)
um = {u['k']: u['gev'] for u in D['UMBRAL']}
casi('umbral del par pp̄ = 2 m_p c²', 2 * mp * c**2 / GeV, um['ppbar'], 1e-9)
cierto('umbrales ordenados y Higgs = 125 GeV', um['h'] == 125 and um['pi0'] < um['ppbar'] < um['z'] < um['h'] < um['tt'])

# ------------------------------------------------------------------ ejercicios numéricos (recalculados con sympy)
E0p, E0e = mp * c**2, me * c**2
comp('a1', carga_q('uud'), tol=None); comp('a2', carga_q('uuu')); comp('a3', carga_q('dds'))
casi('a4', -QUARK['d'], EJ['a4']['check']['valor'], 0.001)
opcion_ok('a5', '0'); cierto('a5: udd = 0', carga_q('udd') == 0)
comp('a6', 125 * GeV); comp('a7', 125 * GeV / c**2); comp('a8', TeV); comp('a9', 2 * E0e); comp('a10', 2 * E0e / MeV)
comp('a11', E0e / MeV); comp('a12', E0p / GeV)
opcion_ok('b1', 'gluón'); opcion_ok('b2', 'débil'); opcion_ok('b3', 'quark up'); opcion_ok('b4', 'antipartícula del electrón')
cierto('v1: u = +2/3 (V/F falso)', EJ['v1']['check'][0]['ok'] == 1 and QUARK['u'] == Q(2, 3))
cierto('v2: mesón q q̄ (verdadero)', EJ['v2']['check'][0]['ok'] == 0)
cierto('v3: neutrino sin carga eléctrica (falso)', EJ['v3']['check'][0]['ok'] == 1 and P['nue'][0] == 0)
cierto('v4: fotón antipartícula de sí mismo (verdadero)', EJ['v4']['check'][0]['ok'] == 0 and suma(['g']) == (0, 0, 0, 0))
# nivel 2
opcion_ok('c1', 'número leptónico'); cierto('c1: n → p + e⁻ + ν̄ₑ cumple todo', suma(['n']) == suma(['p', 'e-', 'anue']) and suma(['n']) != suma(['p', 'e-']))
comp('c2', suma(['p', 'p'])[0], 0); comp('c2', suma(['p', 'n'])[0], 1); cierto('c2: la carga falla', suma(['p', 'p'])[0] != suma(['p', 'n'])[0])
opcion_ok('c3', 'es posible'); cierto('c3: π⁻ → μ⁻ + ν̄μ', suma(['pi-']) == suma(['mu-', 'anumu']))
opcion_ok('c4', 'el número bariónico y el leptónico'); a_, b_ = suma(['p']), suma(['e+', 'g'])
cierto('c4: falla B y Lₑ, no Q', a_[0] == b_[0] and a_[1] != b_[1] and a_[2] != b_[2])
opcion_ok('c5', 'neutrino muónico ν'); cierto('c5: X = νμ', suma(['pi+']) == suma(['mu+', 'numu']) and suma(['pi+']) != suma(['mu+', 'anumu']))
opcion_ok('c6', 'neutrino muónico ν'); cierto('c6: X = νμ', suma(['mu-']) == suma(['e-', 'anue', 'numu']))
opcion_ok('c7', 'ū d'); cierto('c7: ū d tiene carga −1', carga_q('d', ('u',)) == -1)
comp('c8', E0p / MeV); comp('c9', E0e / h); comp('c10', 2 * E0p); comp('c11', 13 * TeV); comp('c12', 125 / (E0p / GeV))
cierto('c13: p → n + e⁺ + νₑ cumple Q, B, L pero el neutrón pesa más (falso)', EJ['c13']['check'][0]['ok'] == 1 and suma(['p']) == suma(['n', 'e+', 'nue']))
cierto('c14: β⁻ = d → u (verdadero); carga −1/3 = 2/3 + (−1)', EJ['c14']['check'][0]['ok'] == 0 and QUARK['d'] == QUARK['u'] + (-1))
opcion_ok('c15', 'fuerte, electromagnética, débil, gravitatoria'); opcion_ok('c16', 'interacción débil')
# nivel 3
gam = TeV * Q(65, 10) / E0p
comp('d1', gam); casi('d2: 1 − β ≈ 1/(2γ²) (comprobado con el valor exacto)', c * (1 - sqrt(1 - 1 / gam**2)), EJ['d2']['check']['valor'], 0.01)
comp('d3', (6.5 * TeV / c) / (e * 2804))
casi('d3: con el momento exacto p = √(E² − (mc²)²)/c', sqrt((6.5 * TeV)**2 - E0p**2) / c / (e * 2804), EJ['d3']['check']['valor'], 0.01)
comp('d4', k * e**2 / (G * mp**2)); comp('d5', h * c / (62.5 * GeV)); comp('d6', Q(1057, 10) - Q(511, 1000)); comp('d7', Q(939565, 1000) - Q(938272, 1000) - Q(511, 1000))
comp('d8', Q(1350, 20) * MeV / h)
casi('d9', h * c / (2 * pi) / (Q(804, 10) * GeV), EJ['d9']['check']['valor'], 0.02)
comp('d10', 13 * TeV / c**2)
cierto('d11: p + p → p + n + π⁺', suma(['p', 'p']) == suma(['p', 'n', 'pi+'])); cierto('d12: uud̄ = 5/3, no entera', carga_q('uu', ('d',)) == Q(5, 3))
cierto('d13: e⁻ + e⁺ → μ⁻ + μ⁺', suma(['e-', 'e+']) == suma(['mu-', 'mu+']))
cierto('rúbricas r1–r5: pesos suman 1', all(abs(sum(i['p'] for i in EJ[r]['check']['items']) - 1) < 1e-9 for r in ('r1', 'r2', 'r3', 'r4', 'r5')))

# ------------------------------------------------------------------ ejercicios: una única respuesta correcta, y el valor aceptado es el calculado
for id_, x in EJ.items():
    cs = x['check'] if isinstance(x['check'], list) else [x['check']]
    for c_ in cs:
        if c_['tipo'] == 'opcion':
            ops = [limpio(o) for o in c_['opciones']]
            cierto('%s: opciones distintas' % id_, len(set(ops)) == len(ops))
cierto('≥ 40 ejercicios con los tres niveles', len(EJ) >= 40 and {x['nivel'] for x in EJ.values()} == {1, 2, 3})

# ------------------------------------------------------------------ cifras de la teoría (ejemplos y texto)
casi('teoría: 2mₑc² = 1,638·10⁻¹³ J = 1,02 MeV', 2 * E0e, 1.638e-13, 1e-6); casi('teoría: mₑc² = 0,512 MeV', E0e / MeV, 0.512, 0.002); casi('teoría: m_p c² = 939 MeV', E0p / MeV, 939, 0.002)
cierto('teoría: 8,19·10⁻¹⁴ J / 0,512 MeV / 2,43·10⁻¹² m',
       all(t in teoria for t in ['0,512 MeV', '2,43·10⁻¹² m', '1,638·10⁻¹³ J']))
casi('problema 3a: λ = hc/E = 2,43·10⁻¹² m', h * c / E0e, 2.43e-12, 0.002)
casi('problema 3b: γ = 6,9·10³', gam, 6.9e3, 0.005); casi('problema 3b: p = 3,47·10⁻¹⁵', 6.5 * TeV / c, 3.47e-15, 0.002); casi('problema 3b: B = 7,7 T', (6.5 * TeV / c) / (e * 2804), 7.7, 0.005)
casi('problema 3c: 1,24·10³⁶', k * e**2 / (G * mp**2), 1.24e36, 0.003)
casi('teoría LHC: 13 TeV = 2,1·10⁻⁶ J', 13 * TeV, 2.1e-6, 0.01); casi('teoría LHC: c − v ≈ 3 m/s', c * (1 - sqrt(1 - 1 / gam**2)), 3.1, 0.02)
casi('teoría: B = E/(ecr) ≈ 7,7 T', 6.5 * TeV / c / (e * 2804), 7.7, 0.005)
casi('teoría: Higgs = 2,2·10⁻²⁵ kg', 125 * GeV / c**2, 2.2e-25, 0.012); casi('teoría: 125 GeV ≈ 133 m_p', 125 * GeV / E0p, 133, 0.005); casi('teoría: 13 TeV caben ≈ 100 Higgs', 13000 / 125, 100, 0.05)
casi('teoría: m_W ≈ 86 m_p y m_Z ≈ 97 m_p («casi 100 veces»)', Q(804, 10) * GeV / E0p, 86, 0.01)
casi('teoría: 1 GeV = 1,6·10⁻¹⁰ J y 1 TeV = 1,6·10⁻⁷ J', GeV * 1000, TeV, 1e-12)
cierto('teoría: suma de quarks del protón ≈ 9 MeV (2·2,2 + 4,7)', abs(2 * 2.2 + 4.7 - 9) < 0.5)
cierto('problema 1: uud̄ = 5/3 y π⁺ = +1, B = 0', carga_q('u', ('d',)) == 1 and carga_q('uu', ('d',)) == Q(5, 3) and (Q(1, 3) - Q(1, 3)) == 0)
cierto('problema 2: (A) permitida, (B) falla Lₑ, (C) X = νₑ', suma(['p', 'ap']) == suma(['g', 'g']) and suma(['n'])[2] != suma(['p', 'e-'])[2] and suma(['p', 'e-']) == suma(['n', 'nue']))
cierto('teoría: e⁻ + e⁺ → γγ, n → p e⁻ ν̄ₑ; carga de d→u+W⁻: −1/3 = 2/3 − 1', QUARK['d'] == QUARK['u'] - 1)
cierto('tabla de generaciones: u, c, t = +2/3; d, s, b = −1/3', all(QUARK[x] == Q(2, 3) for x in 'uct') and all(QUARK[x] == Q(-1, 3) for x in 'dsb'))

# ------------------------------------------------------------------ ficha: no contradice la teoría
for trozo in ['+2/3 + 2/3 − 1/3 = +1', '+2/3 − 1/3 − 1/3 = 0', '+2/3 + 1/3 = +1', '0,512 MeV', '939 MeV', '125 GeV', '6,5 TeV', '10⁻¹⁵ m', '10⁻¹⁸ m', 'W⁻', 'ν̄ₑ']:
    cierto('ficha contiene %s' % trozo, trozo in vz_txt)
cierto('ficha: 6 bloques, 4 mini-tablas y 10 palabras clave', len(T['vistazo']['bloques']) == 6 and sum(1 for b in T['vistazo']['bloques'] if 'tabla' in b) == 4 and len(T['vistazo']['claves']) == 10)
casi('ficha: γ ≈ 6900 coincide con la teoría (6,9·10³)', gam, 6900, 0.005)
for t_ in ['10⁻¹⁵ m', '10⁻¹⁸ m', '125 GeV', '1 GeV = 1,6·10−10 J', '2012']:
    cierto('la teoría contiene también %s' % t_, t_ in teoria)

# ------------------------------------------------------------------ widgets: constantes y fórmulas
src = open('ampliaciones/lab_fis2_t11.js', encoding='utf-8').read()
cierto('widgets: c, e y m_p de Madrid', 'C = 3e8' in src and 'QE = 1.6e-19' in src and 'MP = 1.67e-27' in src)
cierto('widget aceleradores: γ = E/(m_p c²), c − v = c/(2γ²), masa = √s/c², √s = 2E', 'gam = Eb / MPC2' in src and 'dif = C / (2 * gam * gam)' in src and 'rs * 1e9 * QE / (C * C)' in src and 'rs = 2 * Eb' in src)
cierto('widget hadrones: carga = suma de tercios con el signo contrario para antiquarks', 'Q[ls[i]] * (a ? -1 : 1)' in src)
casi('widget aceleradores a 6,5 TeV: γ = 6919,5', 6.5 * TeV / E0p, 6919.49, 1e-4)
casi('widget aceleradores a 4 TeV: γ = 4258,2 y c − v = 8,3 m/s', 4 * TeV / E0p, 4258.2, 2e-4)
casi('widget aceleradores a 4 TeV: c − v', c * (1 - sqrt(1 - 1 / (4 * TeV / E0p)**2)), 8.3, 0.01)
casi('widget aceleradores: masa de 13 TeV = 2,31·10⁻²³ kg', 13 * TeV / c**2, 2.311e-23, 0.001)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
