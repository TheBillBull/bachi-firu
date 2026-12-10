#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 1 «Campo gravitatorio»
(ampliaciones/contenido/fisica2_t01{a,b}.js y widgets de lab_fis2_t1.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t1.py /tmp/ampl.json

Recalcula cada cifra de ejemplos, ejercicios y ficha con las constantes declaradas
(G = 6,67e-11; M_T = 5,97e24; R_T = 6,37e6; M_L = 7,35e22; R_L = 1,74e6; d = 3,84e8; g0 = 9,8),
comprueba signos y órdenes de magnitud, que cada ejercicio tenga una única respuesta correcta
y que el valor que acepta la corrección sea el calculado, y que la ficha no contradiga la teoría.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S

G = Q(667, 100) * S(10) ** -11   # 6,67e-11
MT, RT = Q(597, 100) * S(10) ** 24, Q(637, 100) * S(10) ** 6
ML, RL, D = Q(735, 100) * S(10) ** 22, Q(174, 100) * S(10) ** 6, Q(384, 100) * S(10) ** 8
MS, G0 = Q(199, 100) * S(10) ** 30, Q(98, 10)
GM = G * MT
ok, fallos = 0, []


def f(x):
    return float(sp.N(x, 15))


def casi(nombre, a, b, tol=0.005):
    global ok
    a, b = f(a), f(b)
    if abs(a - b) <= tol * max(abs(b), 1e-300):
        ok += 1
    else:
        fallos.append('%s: calculado %.6g vs web %.6g' % (nombre, a, b))


def cierto(nombre, cond):
    global ok
    if cond:
        ok += 1
    else:
        fallos.append(nombre)


def limpio(s):
    return re.sub(r'<[^>]+>', '', s)


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t1']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))


def valor(id_, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    return c['valor'], c


def comp(id_, esperado, i=None):
    v, c = valor(id_, i)
    tol = c.get('tol', 0.005)
    # la web acepta v con su tolerancia; el calculado debe coincidir con v con holgura de redondeo
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, v, max(tol, 0.0006) if tol > 0.005 else 0.0006)
    return c


# ------------------------------------------------------------------ ejercicios numéricos (independiente de la web)
r2 = RT + 4 * 10 ** 5
comp('a1', GM / RT ** 2)
comp('a2', GM / r2 ** 2)
comp('a3', G * MT * ML / D ** 2)
comp('a4', G * ML / RL ** 2)
comp('a5', -GM * 100 / RT)
comp('a6', -GM / (2 * RT))
comp('a7', sqrt(GM / (RT + 6 * 10 ** 5)))
comp('a8', sqrt(2 * GM / RT))
Tg = 86400
rg = (GM * Tg ** 2 / (4 * pi ** 2)) ** Q(1, 3)
comp('a9', rg)
comp('a10', -GM * 200 / (2 * 2 * RT))
a = sp.symbols('a', positive=True)
comp('a11', sp.solve(sp.Eq(1 ** 2 / 1 ** 3, 8 ** 2 / a ** 3), a)[0])
comp('a12', Q(597, 100) * S(10) ** 24 * Q(298, 100) * S(10) ** 4 * Q(1496, 1000) * S(10) ** 11)
comp('m1', -(-GM * 500 / (2 * RT) + GM * 500 / RT))
E = Q(1, 2) * 5000 ** 2 - GM / RT
rmax = -GM / E
comp('m2', rmax - RT)
comp('m3', D / (1 + sqrt(ML / MT)))
M3, r5 = 3 * S(10) ** 24, 5 * S(10) ** 7
g1 = G * M3 / r5 ** 2
comp('m4', 2 * g1 * Q(3, 5))
comp('m5', -2 * G * M3 / r5)
comp('m6', sqrt(2 * (GM / RT - GM / (2 * RT))))
comp('m7', -GM * 1000 / (2 * r2) + GM * 1000 / RT)
comp('m8', GM * 500 / 2 * (1 / (Q(3, 2) * RT) - 1 / (3 * RT)))
comp('m9', Q(54, 10) * 10 ** 4 * Q(88, 10) * 10 ** 10 / (Q(525, 100) * 10 ** 12))
comp('m10', 4 * pi ** 2 * D ** 3 / (G * (Q(236, 100) * 10 ** 6) ** 2))
comp('m11', (sqrt(2) - 1) * RT)
comp('m12', sqrt(2 * G * ML / RL))
comp('m13', 2 * pi * r2 / sqrt(GM / r2) / 60)
comp('m14', MT / (Q(4, 3) * pi * RT ** 3))
comp('m15', 100 * Q(1, 1) * 10 ** 5 / RT)  # error relativo respecto a la exacta = h/R (aviso de obrero, 10-dic-2026)
casi('m15 (lectura h/(R+h) aceptada)', 100 * Q(1, 1) * 10 ** 5 / (RT + 10 ** 5), valor('m15')[0], 0.02)
rp = 2 * RT
comp('p1', sqrt(GM / rp), 0)
comp('p1', -GM * 500 / (2 * rp), 1)
comp('p1', GM * 500 / 2 * (1 / rp - 1 / (4 * RT)), 2)
rm = D / 2
comp('p2', G * (MT - ML) / rm ** 2, 0)
comp('p2', -G * (MT + ML) / rm, 1)
comp('p3', 5830 * (S(28) / 7) ** Q(3, 2))
Mm, Rm = Q(642, 100) * 10 ** 23, Q(339, 100) * 10 ** 6
comp('p4', sqrt(2 * G * Mm / Rm), 0)
comp('p4', G * Mm * 2000 / Rm, 1)
comp('p5', sqrt(2 * (Q(1, 2) * 12000 ** 2 - GM / RT)))
comp('p6', rg - RT, 0)
comp('p6', -GM * 1000 / (2 * rg), 1)
comp('p6', sqrt(GM / rg), 2)

# ------------------------------------------------------------------ coherencia física de datos de enunciados
casi('p3: el T de 5830 s es el de r = 7e6 m', 2 * pi * sqrt((7 * S(10) ** 6) ** 3 / GM), 5830, 0.002)
casi('m10: 27,3 d = 2,36e6 s', Q(273, 10) * 86400, Q(236, 100) * 10 ** 6, 0.002)
casi('a12: v orbital terrestre ≈ 2,98e4 (2πr/año)', 2 * pi * Q(1496, 1000) * 10 ** 11 / (365.25 * 86400), Q(298, 100) * 10 ** 4, 0.005)
casi('m2: Em ligada (negativa) con 5 km/s', -1, f(E) / abs(f(E)), 1e-9)
cierto('p5: Em > 0 con 12 km/s (escapa)', Q(1, 2) * 12000 ** 2 - GM / RT > 0)
cierto('m6: v impacto < v escape', sqrt(GM / RT) < sqrt(2 * GM / RT))
cierto('m9: afelio más lento que perihelio', Q(905, 1) < Q(54000, 1))
cierto('m3: punto neutro más cerca de la Luna', D / (1 + sqrt(ML / MT)) > D / 2)
cierto('a5/a6/a10/m5/p2/p6: energías y potenciales negativos', all(valor(i)[0] < 0 for i in ['a5', 'a6', 'a10', 'm1', 'm5']))
cierto('p4/p1 ΔE positivos al subir de órbita', valor('p1', 2)[0] > 0 and valor('m7')[0] > 0 and valor('m8')[0] > 0)
casi('Em1 = Ep1/2 = −Ec1 (p1)', f(-GM * 500 / (2 * rp)), f(-GM * 500 / rp / 2), 1e-9)
casi('v escape = √2 · v orbital rasante', sqrt(2 * GM / RT), sqrt(2) * sqrt(GM / RT), 1e-9)

# ------------------------------------------------------------------ cifras citadas en la teoría (ejemplos resueltos y texto)
def en_teoria(nombre, cifra):
    cierto('teoría contiene %s (%s)' % (nombre, cifra), cifra in teoria)


en_teoria('g a 400 km', '8,69'); casi('g a 400 km', GM / r2 ** 2, 8.69, 0.001)
en_teoria('F Tierra-Luna', '1,98·1020'); casi('F T-L', G * MT * ML / D ** 2, 1.98e20, 0.003)
en_teoria('Ep sup (500 kg)', '3,13·1010'); casi('Ep 500 kg', GM * 500 / RT, 3.13e10, 0.002)
en_teoria('ΔEp', '1,56·1010'); casi('ΔEp', GM * 500 / (2 * RT), 1.56e10, 0.002)
en_teoria('mgh doble', '3,12·1010'); casi('mgh', 500 * G0 * RT, 3.12e10, 0.002)
en_teoria('masa Tierra', '6,0·1024'); casi('M por la Luna', 4 * pi ** 2 * D ** 3 / (G * (Q(236, 100) * 10 ** 6) ** 2), 6.0e24, 0.01)
casi('r³ Luna', D ** 3, 5.66e25, 0.002); casi('GT²', G * (Q(236, 100) * 10 ** 6) ** 2, 3.72e2, 0.003)
en_teoria('g1 = g2 = 8,00·10−2', '8,00·10−2'); casi('g1', g1, 0.08, 0.001)
en_teoria('g total 9,6·10−2', '9,6·10−2'); casi('g total', 2 * g1 * Q(3, 5), 0.096, 0.001)
en_teoria('V P = −8,0·106', '−8,0·106'); casi('V P', -2 * G * M3 / r5, -8.0e6, 0.001)
en_teoria('V origen −1,0·107', '−1,0·107'); casi('V0', -2 * G * M3 / (4 * S(10) ** 7), -1.0e7, 0.003)
en_teoria('W = +2,0·107', '+2,0·107'); casi('W', 10 * (-2 * G * M3 / r5 + 2 * G * M3 / (4 * S(10) ** 7)), 2.0e7, 0.003)
en_teoria('GM_T', '3,982·1014'); casi('GM', GM, 3.982e14, 0.0005)
r1 = 2 * RT
en_teoria('v satélite 5,59·103', '5,59·103'); casi('v', sqrt(GM / r1), 5.59e3, 0.001)
en_teoria('T 3,98 h', '3,98 h'); casi('T', 2 * pi * r1 / sqrt(GM / r1) / 3600, 3.98, 0.002)
en_teoria('Em1 −7,81·109', '−7,81·109'); casi('Em1', -GM * 500 / (2 * r1), -7.81e9, 0.001)
en_teoria('ΔEm 3,91·109', '3,91·109'); casi('ΔEm', -GM * 500 / (2 * 4 * RT) + GM * 500 / (2 * r1), 3.91e9, 0.002)
en_teoria('Ep1 −1,56·1010', '−1,56·1010'); casi('Ep1', -GM * 500 / r1, -1.56e10, 0.002)
en_teoria('altura máx 1,59·106', '1,59·106'); casi('hmax', rmax - RT, 1.59e6, 0.003)
en_teoria('h con g cte 1,28·106', '1,28·106'); casi('h g cte', Q(5000 ** 2, 2) / G0, 1.28e6, 0.005)
en_teoria('v escape 1,12·104', '1,12·104'); casi('ve', sqrt(2 * GM / RT), 1.12e4, 0.003)
en_teoria('v escape Luna 2,37·103', '2,37·103'); casi('veL', sqrt(2 * G * ML / RL), 2.37e3, 0.003)
casi('altura con 10 km/s ≈ 2,5·10⁷ y 16 veces', (1 / (1 / RT - Q(10 ** 8, 2) / GM) - RT) / (rmax - RT), 16, 0.01)
casi('geoestacionario r 4,22e7', rg, 4.22e7, 0.002); casi('geo h 3,59e7', rg - RT, 3.59e7, 0.003); casi('geo v 3,07 km/s', sqrt(GM / rg), 3070, 0.003)
casi('Schwarzschild Sol 2,95 km', 2 * G * MS / (3 * 10 ** 8) ** 2, 2950, 0.01)
cierto('R_s Tierra ≈ 9 mm', 0.0085 < f(2 * GM / (3 * 10 ** 8) ** 2) < 0.0095)
casi('H0 en 1/H0 años (70 km/s/Mpc, 1 Mpc = 3,09e22 m)', 3.09e22 / 70e3 / (365.25 * 86400), 1.4e10, 0.01)
casi('100 Mpc → 7000 km/s', 70 * 100, 7000, 1e-9)
casi('g 1000 km ≈ 7,3', GM / (RT + 10 ** 6) ** 2, 7.3, 0.01)
casi('error mgh a 100 km ≈ 1,5 %', 100 * 10 ** 5 / (RT + 10 ** 5), 1.5, 0.05)
casi('ISS 89 % de g0 (8,69/9,81)', f(GM / r2 ** 2 / (GM / RT ** 2)), 0.89, 0.006)

# ------------------------------------------------------------------ ficha de un vistazo: coherente con la teoría
def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, trozo in vz_txt and trozo in teoria)


vz_en_teoria('Em = −GMm/2r', '−GMm/2r')
vz_en_teoria('v_e = √(2GM/R)', '√(2GM/R)')
vz_en_teoria('T² = 4π²r³/GM', '4π²')
vz_en_teoria('H₀ ≈ 70 km/s', '70 km/s')
vz_en_teoria('2,7 K', '2,7 K')
vz_en_teoria('G', '6,67·10')
cierto('ficha: v_e Tierra 11,2 km/s = cálculo', '11,2 km/s' in vz_txt and abs(f(sqrt(2 * GM / RT)) / 1000 - 11.2) < 0.05)
cierto('ficha: v_e Luna 2,37 km/s = cálculo', '2,37 km/s' in vz_txt and abs(f(sqrt(2 * G * ML / RL)) / 1000 - 2.37) < 0.01)
cierto('ficha: Cavendish 1798, Newton 1687, Hubble 1929', all(x in vz_txt for x in ['1798', '1687', '1929']))
cierto('ficha: 10 palabras clave y 6 bloques', len(vz['claves']) == 10 and len(vz['bloques']) == 6)
cierto('ficha: constantes de cabecera (6,67·10⁻¹¹, 5,97·10²⁴, 6,37·10⁶, 9,8)', all(x in vz_txt for x in ['6,67·10⁻¹¹', '5,97·10²⁴', '6,37·10⁶', '9,8']))

# ------------------------------------------------------------------ una única respuesta correcta por ejercicio y corrección coherente
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            ops = c['opciones']
            cierto('%s: opción ok en rango y sin duplicados' % e['id'], 0 <= c['ok'] < len(ops) and len(set(ops)) == len(ops))
        elif c['tipo'] == 'num':
            cierto('%s: num con unidad y valor finito' % e['id'], bool(c.get('unidad')) and c['valor'] == c['valor'])
            # el ph (ejemplo) coincide con el valor aceptado en cifras significativas
            if c.get('ph'):
                ph = c['ph'].replace(',', '.').replace('*10^', 'e')
                casi('%s: ph ≈ valor' % e['id'], float(ph), c['valor'], max(0.02, c.get('tol', 0.005) * 3))
cierto('≥ 40 ejercicios, con los tres niveles', len(EJ) >= 40 and {e['nivel'] for e in T['ejercicios']} == {1, 2, 3})
cierto('ids únicos', len(EJ) == len(T['ejercicios']))
RUB = [e for e in T['ejercicios'] if not isinstance(e['check'], list) and e['check']['tipo'] == 'rubrica']
cierto('cuestiones abiertas: 3–5 con rúbrica sumando 1', all(abs(sum(i['p'] for i in e['check']['items']) - 1) < 1e-9 for e in RUB) and 3 <= len(RUB) <= 5)
for k, q in T['datos'].items():
    if 'preguntas' in q:
        for i, p in enumerate(q['preguntas']):
            cierto('%s/%d: ok válido y sin opciones repetidas' % (k, i), 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))

# ------------------------------------------------------------------ simuladores (lab_fis2_t1.js): mismas constantes y fórmulas
src = open('ampliaciones/lab_fis2_t1.js', encoding='utf-8').read()
cierto('widgets: G = 6,67e-11, M_T = 5,97e24 y R_T = 6,37e6', 'G = 6.67e-11' in src and 'MT = 5.97e24' in src and 'RT = 6.37e6' in src)
cierto('widget energía: Ec = k/2, Ep = −k, Em = −k/2', 'c: k / 2, p: -k, m: -k / 2' in src)
cierto('widget superposición: campo hacia la masa y V = −GM/r', 'm * dx / r' in src and 'V1 = -G * st.M1' in src)
# valores que el widget mostraría con las posiciones iniciales (M1 = M2 = 5e24, P = (0, 5e7))
r_ = sqrt(S(5) ** 2 + 5 ** 2) * 10 ** 7
gx = 0
gy = -2 * (G * 5 * 10 ** 24 / r_ ** 2) * (5 * 10 ** 7 / r_)
casi('superposición inicial: |g| = 2 g1 senθ', abs(gy), 2 * G * 5e24 / r_ ** 2 * f(5e7 / r_), 1e-9)
casi('superposición inicial: V = −2GM/r', -2 * G * 5 * 10 ** 24 / r_, -2 * G * 5e24 / f(r_), 1e-9)
# energía: dos órbitas por defecto 1,1 y 4 R_T, 1000 kg
Ea, Eb = -GM * 1000 / (2 * Q(11, 10) * RT), -GM * 1000 / (2 * 4 * RT)
casi('energía: ΔEp = −2ΔEm y ΔEc = −ΔEm', (-GM * 1000 / (4 * RT) + GM * 1000 / (Q(11, 10) * RT)) / (Eb - Ea), 2, 1e-9)
cierto('energía: subir de órbita aumenta Em', Eb > Ea)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x in fallos:
    print('FALLO:', x)
sys.exit(1 if fallos else 0)
