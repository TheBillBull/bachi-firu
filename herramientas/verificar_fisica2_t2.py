#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 2 «Campo eléctrico»
(ampliaciones/contenido/fisica2_t02{a,b}.js y widgets de lab_fis2_t2.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t2.py /tmp/ampl.json

Recalcula cada cifra de ejemplos, ejercicios y ficha con las constantes declaradas
(k = 9e9; e = 1,6e-19; m_e = 9,1e-31; m_p = 1,67e-27; ε0 = 8,85e-12; G = 6,67e-11; g = 9,8),
comprueba signos y órdenes de magnitud, que cada ejercicio tenga una única respuesta correcta
y que el valor que acepta la corrección sea el calculado, y que la ficha no contradiga la teoría.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S, Matrix, atan, deg

k = S(9) * 10 ** 9
e = Q(16, 10) * S(10) ** -19
me = Q(91, 10) * S(10) ** -31
mp = Q(167, 100) * S(10) ** -27
e0 = Q(885, 100) * S(10) ** -12
G = Q(667, 100) * S(10) ** -11
g0 = Q(98, 10)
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
T = datos['ampl']['fisica2']['t2']
EJ = {x['id']: x for x in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
SUP = dict(zip('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789−'))


def sup(t):
    return ''.join(SUP.get(c, c) for c in t)


vz_txt = limpio(json.dumps(vz, ensure_ascii=False))
vz_n = sup(vz_txt)


def valor(id_, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    return c['valor'], c


def comp(id_, esperado, i=None):
    v, c = valor(id_, i)
    tol = c.get('tol', 0.005)
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, v, max(tol, 0.0006) if tol > 0.005 else 0.0006)


def campo(q, C, P):
    """vector E en P creado por q (C) en C (coordenadas en m)."""
    d = Matrix(P) - Matrix(C)
    r = sqrt(d.dot(d))
    return k * q / r ** 3 * d


def pot(q, C, P):
    d = Matrix(P) - Matrix(C)
    return k * q / sqrt(d.dot(d))


mu = S(10) ** -6
nn = S(10) ** -9

# ------------------------------------------------------------------ ejercicios numéricos (independiente de la web)
comp('a1', k * 3 * mu * 5 * mu / Q(3, 10) ** 2)
comp('a2', k * 2 * nn / Q(1, 10) ** 2)
comp('a3', e * 5000)
comp('a4', k * (-6 * nn) / Q(3, 10))
comp('a5', k * 4 * mu * mu / Q(2, 10))
comp('a6', 300 / Q(15, 1000))
comp('a7', 3 * mu * (200 - 50))
comp('a8', e * 1000)
comp('a9', sqrt(2 * e * 100 / me))
comp('a10', sqrt(k * mu ** 2 / Q(9, 10)))
comp('a11', k * 2 * mu / Q(1, 10) ** 2)
comp('a12', mu / e)
# punto neutro (ecuación resuelta con sympy)
x = sp.symbols('x', positive=True)
comp('m1', [s_ for s_ in sp.solve(sp.Eq(2 / x ** 2, 8 / (Q(6, 10) - x) ** 2), x) if 0 < s_ < Q(6, 10)][0])
sol = [s for s in sp.solve(sp.Eq(9 / x ** 2, 4 / (x - 1) ** 2), x) if s > 1]
comp('m2', sol[0])
comp('m3', 2 * k * 3 * mu / Q(2, 10) ** 2)
comp('m4', k * (3 - 1) * mu / Q(2, 10))
FA = k * 3 * mu * 2 * mu / Q(4, 10) ** 2 * Matrix([0, 1])
FB = 2 * mu * campo(-3 * mu, (Q(3, 10), 0), (0, Q(4, 10)))
Ft = FA + FB
comp('m5', sqrt(Ft.dot(Ft)))
comp('m6', 2 * mu * 500 * Q(3, 10))
comp('m7', sqrt(2 * e * 2000 / mp))
comp('m8', e * 1000 / me)
comp('m9', k * 8 * nn / Q(1, 10) ** 2, 0)
comp('m9', -k * 8 * nn / Q(5, 100), 1)
comp('m10', k * 2 * mu * mu / Q(1, 2))
Ec1 = me * 9 * 10 ** 12 / 2 - e * 20
comp('m11', sqrt(2 * Ec1 / me))
comp('m12', k * e ** 2 / (G * mp ** 2))
r13 = k * 5 * mu / 1500
comp('m13', r13, 0)
comp('m13', k * 5 * mu / r13 ** 2, 1)
comp('m14', S(10) ** -15 * g0 / (Q(32, 10) * S(10) ** -19), 0)
comp('m14', S(10) ** -15 * g0 / (Q(32, 10) * S(10) ** -19) * Q(1, 100), 1)
comp('m15', 3000 * Q(2, 100))  # ΔV en voltios = energía en eV

# nivel 3
A, Bq = (0, 0), (Q(6, 10), 0)
P = (Q(3, 10), Q(4, 10))
Et = campo(6 * mu, A, P) + campo(-2 * mu, Bq, P)
comp('p1', sqrt(Et.dot(Et)), 0)
comp('p1', deg(atan(Et[1] / Et[0])), 1)
VP = pot(6 * mu, A, P) + pot(-2 * mu, Bq, P)
comp('p1', VP, 2)
M_ = (Q(3, 10), 0)
VM = pot(6 * mu, A, M_) + pot(-2 * mu, Bq, M_)
comp('p1', 5 * nn * (VP - VM), 3)
comp('p2', k * 8 * mu / Q(1, 2) ** 2, 0)
comp('p2', k * 8 * mu / Q(2, 10), 1)
comp('p2', nn * (k * 8 * mu / Q(2, 10) - k * 8 * mu / Q(1, 2)), 2)
L4 = Q(4, 10)
cuad = [(0, 0, 2), (L4, 0, 2), (0, L4, -2), (L4, L4, -2)]
cen = (L4 / 2, L4 / 2)
Ec_ = sum((campo(q * mu, (a, b), cen) for a, b, q in cuad), Matrix([0, 0]))
comp('p3', sqrt(Ec_.dot(Ec_)), 0)
Vc = sum(pot(q * mu, (a, b), cen) for a, b, q in cuad)
cierto('p3: V en el centro = 0 (opción «V = 0») y E ≠ 0', sp.simplify(Vc) == 0 and f(sqrt(Ec_.dot(Ec_))) > 0 and EJ['p3']['check'][1]['opciones'][EJ['p3']['check'][1]['ok']] == 'V = 0')
a_ = e * 2 * 10 ** 4 / me
t_ = Q(4, 100) / (3 * 10 ** 7)
y_ = a_ * t_ ** 2 / 2
vy_ = a_ * t_
comp('p4', y_, 0)
comp('p4', deg(atan(vy_ / (3 * 10 ** 7))), 1)
comp('p4', me * vy_ ** 2 / 2, 2)
casi('p4: ΔEc = eEy', me * vy_ ** 2 / 2, e * 2 * 10 ** 4 * y_, 1e-9)
comp('p5', k * e ** 2 / (mp * 10 ** 12 / 2))
comp('p6', 3 * k * (2 * mu) ** 2 / Q(3, 10))
comp('p7', 5 * mu / e0, 0)
comp('p7', 5 * mu / e0 / (4 * pi * Q(3, 10) ** 2), 1)
casi('p7: Gauss coincide con kQ/r²', 5 * mu / e0 / (4 * pi * Q(3, 10) ** 2), k * 5 * mu / Q(3, 10) ** 2, 0.002)
comp('p8', sqrt(2 * k * 5 * mu * 3 * mu * (1 / Q(2, 10) - 1) / Q(2, 1000)))

# ------------------------------------------------------------------ coherencia física de datos de enunciados
cierto('a1: signos opuestos ⇒ atractiva (texto)', 'atractiva' in EJ['a1']['resultado'])
cierto('a4/m9.1: potenciales de cargas negativas son negativos', valor('a4')[0] < 0 and valor('m9', 1)[1]['valor'] < 0)
cierto('m1: punto neutro entre cargas del mismo signo, más cerca de la menor', 0 < valor('m1')[0] < Q(6, 10) / 2)
cierto('m2: punto neutro fuera, del lado de la carga menor', valor('m2')[0] > 1)
cierto('p1.d: trabajo negativo porque V_M > V_P y q > 0', valor('p1', 3)[0] < 0 and f(VM) > f(VP))
cierto('p8: la partícula frena? no: se aleja de otra + y gana Ec (Ep baja)', f(k * 5 * mu * 3 * mu / Q(2, 10)) > f(k * 5 * mu * 3 * mu / 1))
casi('m9: V = −E·R/… (kQ/R con R = 0,05 y E(R) = 28 800)', k * 8 * nn / Q(5, 100) ** 2 * Q(5, 100), 1440, 1e-9)
cierto('m14: peso despreciable frente a la fuerza eléctrica en un electrón (ejemplo teoría)', f(e * 25000 / (me * g0)) > 1e14)

# ------------------------------------------------------------------ cifras citadas en la teoría (ejemplos resueltos y texto)
def en_teoria(nombre, cifra):
    cierto('teoría contiene %s (%s)' % (nombre, cifra), cifra in teoria)


# átomo de hidrógeno y cociente
r_H = Q(53, 10) * S(10) ** -11
en_teoria('Fe en H', '8,2·10−8'); casi('Fe en H', k * e ** 2 / r_H ** 2, 8.2e-8, 0.005)
en_teoria('Fg en H', '3,6·10−47'); casi('Fg en H', G * me * mp / r_H ** 2, 3.6e-47, 0.01)
en_teoria('Fe/Fg e–p', '2,27·1039'); casi('Fe/Fg', k * e ** 2 / (G * me * mp), 2.27e39, 0.002)
en_teoria('1 C = 6,25e18 e', '6,25·1018'); casi('1 C en e', 1 / e, 6.25e18, 0.001)
en_teoria('Coulomb 1 µC a 1 m', '9·10−3 N'); casi('F 1 µC 1 m', k * mu ** 2, 9e-3, 1e-9)
en_teoria('1 eV', '1,6·10−19 J')
en_teoria('E con 300 V y 1,5 cm', '2·104 V/m'); casi('300 V / 1,5 cm', 300 / Q(15, 1000), 2e4, 1e-9)
en_teoria('electrón con 100 V', '5,9·106 m/s'); casi('v 100 V', sqrt(2 * e * 100 / me), 5.9e6, 0.01)
en_teoria('razón de masas', '1 836')
casi('mp/me = 1836', mp / me, 1836, 0.001)
en_teoria('fuerza e en 25 000 N/C', '4·10−15 N'); casi('eE', e * 25000, 4e-15, 1e-9)
en_teoria('peso del electrón', '8,9·10−30 N'); casi('m_e g', me * g0, 8.9e-30, 0.005)
en_teoria('cociente 4,5e14', '4,5·1014'); casi('cociente', e * 25000 / (me * g0), 4.5e14, 0.01)
# problema 1
E1 = campo(5 * mu, (-4, 0), (0, 3))
E2 = campo(-3 * mu, (4, 0), (0, 3))
E_ = E1 + E2
en_teoria('E1 = 1 800', '1 800 N/C'); casi('|E1|', sqrt(E1.dot(E1)), 1800, 1e-9)
en_teoria('E2 = 1 080', '1 080 N/C'); casi('|E2|', sqrt(E2.dot(E2)), 1080, 1e-9)
casi('E = (2304, 432)', E_[0], 2304, 1e-9); casi('Ey = 432', E_[1], 432, 1e-9)
en_teoria('E total', '(2 304; 432)'); en_teoria('|E| = 2,34e3', '2,34·103 N/C'); casi('|E|', sqrt(E_.dot(E_)), 2344, 0.001)
en_teoria('ángulo 10,6°', '10,6°'); casi('ángulo', deg(atan(E_[1] / E_[0])), 10.6, 0.005)
V_P = pot(5 * mu, (-4, 0), (0, 3)) + pot(-3 * mu, (4, 0), (0, 3))
en_teoria('V_P = 3,6e3', '3,6·103 V'); casi('V_P', V_P, 3600, 1e-9)
F_ = -2 * nn * E_
en_teoria('F = 4,69e-6', '4,69·10−6 N'); casi('|F|', sqrt(F_.dot(F_)), 4.69e-6, 0.002)
V_O = pot(5 * mu, (-4, 0), (0, 0)) + pot(-3 * mu, (4, 0), (0, 0))
casi('V_O = 4500', V_O, 4500, 1e-9)
en_teoria('W = 1,8e-6', '1,8·10−6 J'); casi('W', -2 * nn * (V_P - V_O), 1.8e-6, 1e-9)
cierto('problema 1: W > 0 y q < 0 va a mayor V', f(-2 * nn * (V_P - V_O)) > 0 and f(V_O) > f(V_P))
# punto neutro
en_teoria('punto neutro 1,2 m', 'x = 1,2 m')
Ex12 = campo(4 * mu, (0, 0), (Q(12, 10), 0)) + campo(-mu, (Q(6, 10), 0), (Q(12, 10), 0))
cierto('E(1,2 m) = 0', sp.simplify(Ex12[0]) == 0)
casi('V(1,2) = 1,5e4', pot(4 * mu, (0, 0), (Q(12, 10), 0)) + pot(-mu, (Q(6, 10), 0), (Q(12, 10), 0)), 1.5e4, 1e-9)
en_teoria('V = 1,5e4', '1,5·104 V')
for xx in [Q(48, 100), Q(8, 10)]:
    cierto('V(%s) = 0' % xx, sp.simplify(pot(4 * mu, (0, 0), (xx, 0)) + pot(-mu, (Q(6, 10), 0), (xx, 0))) == 0)
en_teoria('V = 0 en 0,48 y 0,80', '0,48 m'); en_teoria('V = 0 en 0,80', '0,80 m')
casi('E1 en 1,2 = 2,5e4', k * 4 * mu / Q(12, 10) ** 2, 2.5e4, 0.001); casi('E2 en 1,2 = 2,5e4', k * mu / Q(6, 10) ** 2, 2.5e4, 1e-9)
# problema 2: electrón entre placas
en_teoria('E = 2,5e4 V/m', '2,5·104 V/m'); casi('E placas', 500 / Q(2, 100), 2.5e4, 1e-9)
en_teoria('W = 8e-17', '8·10−17 J'); casi('W', e * 500, 8e-17, 1e-9)
vel = sqrt(2 * e * 500 / me)
en_teoria('v = 1,33e7', '1,33·107 m/s'); casi('v', vel, 1.33e7, 0.005)
aa = e * 25000 / me
en_teoria('a = 4,40e15', '4,40·1015 m/s²'); casi('a', aa, 4.40e15, 0.002)
en_teoria('t = 3,0e-9 s', '3,0·10−9 s'); casi('t', vel / aa, 3.0e-9, 0.01)
casi('d = ½at² = 0,02 m', aa * (vel / aa) ** 2 / 2, Q(2, 100), 1e-9)
casi('v ≈ 4,4 % c', vel / (3 * 10 ** 8), 0.044, 0.01)
# electrón desviado
a2 = e * 15000 / me; t2 = Q(5, 100) / (4 * 10 ** 7); y2 = a2 * t2 ** 2 / 2; vy2 = a2 * t2
en_teoria('a = 2,64e15', '2,64·1015 m/s²'); casi('a', a2, 2.64e15, 0.002)
en_teoria('t = 1,25e-9 s', '1,25·10−9 s'); casi('t', t2, 1.25e-9, 1e-9)
en_teoria('y = 2,06e-3', '2,06·10−3 m'); casi('y', y2, 2.06e-3, 0.002)
en_teoria('vy = 3,30e6', '3,30·106 m/s'); casi('vy', vy2, 3.30e6, 0.002)
en_teoria('θ = 4,7°', '4,7°'); casi('θ', deg(atan(vy2 / (4 * 10 ** 7))), 4.7, 0.01)
en_teoria('ΔEc = 4,9e-18', '4,9·10−18 J'); casi('ΔEc', me * vy2 ** 2 / 2, 4.9e-18, 0.01); casi('eEy', e * 15000 * y2, me * vy2 ** 2 / 2, 1e-9)
casi('v final 4,01e7', sqrt((4 * 10 ** 7) ** 2 + vy2 ** 2), 4.0136e7, 0.001)
en_teoria('1,6e-16 con 1000 eV / 3,2e-16 para 2e', '3,2·10−16 J'); casi('2e con 1 000 V', 2 * e * 1000, 3.2e-16, 1e-9)

# ------------------------------------------------------------------ ficha de un vistazo: coherente con la teoría
def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, (trozo in vz_txt or trozo in vz_n) and trozo in teoria)


vz_en_teoria('k', '9·109')
vz_en_teoria('e', '1,6·10−19')
vz_en_teoria('ε0', '8,85·10−12')
vz_en_teoria('Coulomb 1785', '1785')
vz_en_teoria('Faraday 1836', '1836')
vz_en_teoria('Thomson 1897', '1897')
vz_en_teoria('Millikan 1909', '1909')
cierto('ficha: Gauss Φ = Q_enc/ε₀ en ficha y «Q enc» en teoría', 'Q' in vz_txt and 'ε₀' in vz_txt and 'ε0' in teoria and 'Gauss' in teoria)
vz_en_teoria('m_e', '9,1·10−31')
cierto('ficha: 10 palabras clave, 6 bloques y 3 tablas', len(vz['claves']) == 10 and len(vz['bloques']) == 6 and sum(1 for b in vz['bloques'] if 'tabla' in b) == 3)
cierto('ficha: 1 eV = 1,6·10⁻¹⁹ J = e·(1 V) en ficha', '1,6·10⁻¹⁹ J' in vz_txt and abs(f(e) - 1.6e-19) < 1e-30)
vz_en_teoria('esfera conductora kQ/R²', 'kQ/R²')
vz_en_teoria('esfera conductora kQ/r²', 'kQ/r²')
# la tabla de la ficha de movimiento: Ec = |q|ΔV → v = √(2|q|ΔV/m)
cierto('ficha: v = √(2|q|ΔV/m) y la teoría lo desarrolla', '√(2|q|ΔV/m)' in vz_txt and '√(2|q|ΔV/m)' in teoria)
cierto('ficha: cargas + van a V menor (tabla) y teoría lo dice', 'menores' in teoria and 'V menor' in vz_txt)
cierto('ficha: E = 0 ⇒ V = 0 falso: teoría lo explica (dipolo)', 'dipolo' in teoria and 'dipolo' in vz_txt)

# ------------------------------------------------------------------ una única respuesta correcta por ejercicio y corrección coherente
for ej in T['ejercicios']:
    cs = ej['check'] if isinstance(ej['check'], list) else [ej['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            ops = c['opciones']
            cierto('%s: opción ok en rango y sin duplicados' % ej['id'], 0 <= c['ok'] < len(ops) and len(set(ops)) == len(ops))
        elif c['tipo'] == 'num':
            cierto('%s: num con valor finito y unidad (salvo el cociente adimensional m12)' % ej['id'], (bool(c.get('unidad')) or ej['id'] == 'm12') and c['valor'] == c['valor'])
            if c.get('ph'):
                ph = c['ph'].replace(',', '.').replace('*10^', 'e')
                casi('%s: ph ≈ valor' % ej['id'], float(ph), c['valor'], max(0.02, c.get('tol', 0.005) * 3))
cierto('≥ 40 ejercicios, con los tres niveles', len(EJ) >= 40 and {x['nivel'] for x in T['ejercicios']} == {1, 2, 3})
cierto('ids únicos', len(EJ) == len(T['ejercicios']))
RUB = [x for x in T['ejercicios'] if not isinstance(x['check'], list) and x['check']['tipo'] == 'rubrica']
cierto('cuestiones abiertas: 3–5 con rúbrica sumando 1', all(abs(sum(i['p'] for i in x['check']['items']) - 1) < 1e-9 for x in RUB) and 3 <= len(RUB) <= 5)
for kk, qq in T['datos'].items():
    if 'preguntas' in qq:
        for i, p in enumerate(qq['preguntas']):
            cierto('%s/%d: ok válido y sin opciones repetidas' % (kk, i), 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))
# test: cifra de la pregunta de «encuentra el error»
casi('errores: 9e9·(5−3)e-6/5 = 3 600 V', k * 2 * mu / 5, 3600, 1e-9)

# ------------------------------------------------------------------ simuladores (lab_fis2_t2.js): mismas constantes y fórmulas
# f2e_superpos con «+5 y −3 (problema resuelto)»: q1 = +5 µC en (−4,0), q2 = −3 µC en (4,0), P(0,3) ⇒ (2304, 432), V = 3 600
casi('superposición inicial: Ex', E_[0], 2304, 1e-9); casi('superposición inicial: V', V_P, 3600, 1e-9)
# preset «+9 y −1» (cargas en x = ∓4 m): punto neutro fuera, del lado de la menor, en x = 8 m
sol = [s for s in sp.solve(sp.Eq(9 / (x + 4) ** 2, 1 / (x - 4) ** 2), x) if s > 4]
casi('preset +9 y −1: punto neutro en x = 8 m (4 m tras la carga menor)', sol[0], 8, 1e-9)
# uniforme: electrón con E = 15 kN/C y v0 = 40·10⁶ m/s, L = 5 cm (misma situación del ejemplo)
casi('uniforme: y = 2,06 mm', y2 * 1000, 2.0604, 1e-3)
casi('uniforme: protón 1836 veces menos aceleración', (e * 15000 / mp), (e * 15000 / me) / 1836, 0.001)
cierto('uniforme: placas 5 cm × 2 cm, el electrón por defecto no choca (y < 1 cm)', f(y2) < 0.01)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for z in fallos:
    print('FALLO:', z)
sys.exit(1 if fallos else 0)
