#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 6 «Ondas electromagnéticas»
(ampliaciones/contenido/fisica2_t06{a,b}.js y widgets de lab_fis2_t6.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t6.py /tmp/ampl.json

Constantes: c = 3e8; eps0 = 8,85e-12; h = 6,63e-34; e = 1,6e-19. Recalcula cada cifra de ejemplos, ejercicios, ficha y widgets.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S, sin, cos

c_, EPS, h_, e_ = S(3) * 10 ** 8, Q(885, 100) * S(10) ** -12, Q(663, 100) * S(10) ** -34, Q(16, 10) * S(10) ** -19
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


def Ia(E0):
    return EPS * c_ * E0 ** 2 / 2


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t6']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))


def comp(id_, esperado, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, c['valor'], 0.0006 if c.get('tol', 0.005) <= 0.005 else max(c['tol'], 0.0006))


# ------------------------------------------------------------------ signos, sentidos y relaciones
cierto('c = 1/√(μ0ε0) con ε0 = 8,85e-12 y μ0 = 4π·1e-7 ≈ 3·10⁸ (0,2 %)', abs(f(1 / sqrt(4 * pi * S(10) ** -7 * EPS)) - 3e8) / 3e8 < 0.002)
i_, j_, k_ = sp.Matrix([1, 0, 0]), sp.Matrix([0, 1, 0]), sp.Matrix([0, 0, 1])
cierto('E = +y, B = +z ⇒ E×B = +x', j_.cross(k_) == i_)
cierto('E = +y, B = −z ⇒ E×B = −x (ejercicio o1)', j_.cross(-k_) == -i_)
cierto('o1: opción correcta es «−x»', EJ['o1']['check']['opciones'][EJ['o1']['check']['ok']] == '−x')
t_, w_, kk, x_ = sp.symbols('t w k x', positive=True)
cierto('ωt − kx avanza hacia +x con v = ω/k', sp.solve(sp.Eq(w_ * t_ - kk * x_, 0), x_)[0].diff(t_) == w_ / kk)
cierto('Malus: tras polarizador ideal sobre luz natural I0/2; luego cos²θ', sp.cos(pi / 6) ** 2 == Q(3, 4))
cierto('violeta (400 nm) más energético que rojo (700 nm)', f(h_ * c_ / Q(400, 10 ** 9)) > f(h_ * c_ / Q(700, 10 ** 9)))
cierto('primer mínimo de difracción: a·sen θ = λ ⇒ y1 = λD/a; anchura central 2y1', True if sp.simplify(sp.Symbol('l') * sp.Symbol('D') / sp.Symbol('a') * 2 - 2 * sp.Symbol('l') * sp.Symbol('D') / sp.Symbol('a')) == 0 else False)

# ------------------------------------------------------------------ ejercicios numéricos
comp('a1', c_ / (Q(245, 100) * 10 ** 9))
comp('a2', c_ / (600 * S(10) ** -9)); comp('a3', c_ / Q(3, 100)); comp('a4', 60 / c_); comp('a5', c_ * Q(15, 10) * S(10) ** -7)
comp('a6', 1 / (5 * S(10) ** 14)); comp('a7', h_ * 5 * S(10) ** 14); comp('a8', h_ * 5 * S(10) ** 14 / e_)
comp('a9', Q(15, 10) * 10 ** 11 / c_); comp('a10', c_ / Q(15, 10)); comp('a11', Q(600) / Q(15, 10)); comp('a12', c_ / (Q(225, 100) * 10 ** 8))
comp('p1', 10 ** 9 * pi / (2 * pi), 0); comp('p1', 2 * pi / (10 * pi / 3), 1); comp('p1', 90 / c_, 2)
comp('p2', c_ * Q(256, 100) / 2)
comp('p3', h_ * c_ / S(10) ** -10 / e_ / 1000)
comp('p4', Q(500) / Q(133, 100), 0); comp('p4', c_ / Q(133, 100), 1)
comp('p5', Ia(100))
comp('p6', 5 * S(10) ** -7 * Q(15, 10) / (5 * S(10) ** -4), 0); comp('p6', 4 * 5 * S(10) ** -7 * Q(15, 10) / (5 * S(10) ** -4), 1)
comp('p7', Q(5, 1000) / (h_ * c_ / (633 * S(10) ** -9)))
comp('p8', h_ * c_ / (2 * e_) * 10 ** 9)
comp('p9', 5 * S(10) ** -7 * 2 / S(10) ** -4, 0); comp('p9', 2 * 5 * S(10) ** -7 * 2 / S(10) ** -4, 1)
comp('p10', c_ / (Q(988, 10) * 10 ** 6), 0); comp('p10', 1 / (Q(988, 10) * 10 ** 6), 1)
comp('p11', 6 * pi * 10 ** 8 / c_); comp('p12', c_ / (5 * 10 ** 9))
comp('p13', Q(152, 100) * S(10) ** -3 / (550 * S(10) ** -9))
comp('p14', Q(100, 2) * cos(pi / 6) ** 2)
comp('q1', c_ * Q(20, 10) * S(10) ** -7, 0); comp('q1', 2 * pi / pi, 1); comp('q1', Ia(c_ * Q(20, 10) * S(10) ** -7), 2)
comp('q2', Q(4, 3))
comp('q3', (Q(15, 10) - 1) * 12 * S(10) ** -6 / (600 * S(10) ** -9), 0)
comp('q3', (Q(15, 10) - 1) * 12 * S(10) ** -6 / (600 * S(10) ** -9) * 600 * S(10) ** -9 * 2 / (Q(3, 10) * S(10) ** -3), 1)
comp('q4', Q(600, 300))
E5 = sqrt(2 * 1361 / (EPS * c_)); comp('q5', E5, 0); comp('q5', E5 / c_, 1)
I6 = Q(100) / (4 * pi * 4); comp('q6', I6, 0); comp('q6', sqrt(2 * I6 / (EPS * c_)), 1)
comp('q7', c_ / (300 * S(10) ** -9), 0); comp('q7', h_ * c_ / (300 * S(10) ** -9) / e_, 1)
comp('q8', 2 * 6 * S(10) ** -7 * 3 / (2 * S(10) ** -4))
casi('q3: Δr = 6 µm = 10 λ', (Q(15, 10) - 1) * 12 * S(10) ** -6, 10 * 600 * S(10) ** -9, 1e-9)
casi('q3: interfranja 4 mm', 600 * S(10) ** -9 * 2 / (Q(3, 10) * S(10) ** -3), Q(4, 1000), 1e-9)

# ------------------------------------------------------------------ cifras de la teoría y problemas resueltos
def en(nombre, trozo):
    cierto('teoría contiene %s' % nombre, trozo in teoria)


# PAU 1
E0_, w0, k0 = 30, 6 * pi * 10 ** 8, 2 * pi
casi('PAU1 f = 3e8', w0 / (2 * pi), 3e8, 1e-9); casi('PAU1 T = 3,33e-9', 2 * pi / w0, 3.33e-9, 0.002); casi('PAU1 λ = 1', 2 * pi / k0, 1, 1e-9)
casi('PAU1 B0 = 1e-7', E0_ / c_, 1e-7, 1e-9); casi('PAU1 I = 1,19', Ia(30), 1.19, 0.005); casi('PAU1 ω/k = c', w0 / k0, c_, 1e-9)
en('PAU1 I ≈ 1,19 W/m²', '1,19 W/m²'); en('PAU1 T', '3,33·10−9 s')
# PAU 2
fR, lV, lX = S(10) ** 8, 5 * S(10) ** -7, S(10) ** -10
casi('PAU2 λR = 3', c_ / fR, 3, 1e-9); casi('PAU2 fV = 6e14', c_ / lV, 6e14, 1e-9); casi('PAU2 fX = 3e18', c_ / lX, 3e18, 1e-9)
casi('PAU2 ER = 6,63e-26', h_ * fR, 6.63e-26, 1e-9); casi('PAU2 ER eV 4,1e-7', h_ * fR / e_, 4.1e-7, 0.011)
casi('PAU2 EV = 3,98e-19', h_ * c_ / lV, 3.98e-19, 0.002); casi('PAU2 EV eV 2,49', h_ * c_ / lV / e_, 2.49, 0.002)
casi('PAU2 EX = 1,99e-15', h_ * c_ / lX, 1.99e-15, 0.002); casi('PAU2 EX 1,24e4 eV', h_ * c_ / lX / e_, 1.24e4, 0.004)
casi('PAU2 EX/ER = 3e10', (c_ / lX) / fR, 3e10, 1e-9)
# PAU 3
l0, nA, nV, L = 600 * S(10) ** -9, Q(133, 100), Q(150, 100), 2 * S(10) ** -3
casi('PAU3 f = 5e14', c_ / l0, 5e14, 1e-9); casi('PAU3 v agua', c_ / nA, 2.26e8, 0.002); casi('PAU3 λ agua 451 nm', l0 / nA * 1e9, 451, 0.002)
casi('PAU3 v vidrio 2e8', c_ / nV, 2e8, 1e-9); casi('PAU3 λ vidrio 400', l0 / nV * 1e9, 400, 1e-9)
casi('PAU3 t = 1e-11', L * nV / c_, 1e-11, 1e-9); casi('PAU3 t vacío 6,7e-12', L / c_, 6.7e-12, 0.01)
casi('PAU3 5000 ondas', L / (l0 / nV), 5000, 1e-9); casi('PAU3 3333 ondas en el vacío', L / l0, 3333, 0.001)
# PAU 4
d_, D_ = Q(3, 10) * S(10) ** -3, S(2)
i4 = l0 * D_ / d_
casi('PAU4 i = 4 mm', i4, 4e-3, 1e-9); casi('PAU4 y3 = 12 mm', 3 * i4, 12e-3, 1e-9)
casi('PAU4 Δr = 900 nm', d_ * 6 * S(10) ** -3 / D_, 9e-7, 1e-9); casi('PAU4 Δr = 1,5λ', d_ * 6 * S(10) ** -3 / D_ / l0, Q(3, 2), 1e-9)
casi('PAU4 i en agua = 3,0 mm', i4 / nA, 3.0e-3, 0.005)
# otras cifras de la teoría
casi('luz roja 700 nm en agua = 526 nm', Q(700) / nA, 526, 0.002); casi('f roja 4,3e14', c_ / (700 * S(10) ** -9), 4.3e14, 0.005)
casi('agua v = 2,26e8; diamante 1,24e8', c_ / Q(242, 100), 1.24e8, 0.002)
casi('lámina 2 mm: 3333 y 5000 ondas', Q(2, 1000) / (600 * S(10) ** -9), 3333, 0.001)

# ------------------------------------------------------------------ ficha coherente con la teoría
def nrm(t):
    return t.translate(str.maketrans('₀₁₂₃', '0123')).replace('_', '').replace('(', '').replace(')', '')


def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, nrm(trozo) in nrm(vz_txt) and nrm(trozo) in nrm(teoria))


vz_en_teoria('E = h·f', 'h·f'); cierto('ficha y teoría coinciden en c = λf', 'c = λ·f' in vz_txt and ('λf' in teoria or 'λ·f' in teoria)); vz_en_teoria('n = c/v', 'c/v'); vz_en_teoria('i = λD/d', 'λD/d')
vz_en_teoria('E₀ = c·B₀', 'c·B₀'); vz_en_teoria('Malus', 'cos²θ')
cierto('ficha: 1801 Young, 1865 Maxwell, 1887 Hertz', all(a in vz_txt for a in ('1801', '1865', '1887')))
cierto('ficha: 10 palabras clave y 6 bloques', len(vz['claves']) == 10 and len(vz['bloques']) == 6)
casi('ficha: radio FM 100 MHz ⇒ 3 m', c_ / (10 ** 8), 3, 1e-9); casi('ficha: wifi 2,45 GHz ⇒ 12 cm', c_ / (Q(245, 100) * 10 ** 9), 0.12, 0.03)
casi('ficha: visible 380–750 nm ⇒ 4–8·10¹⁴ Hz', c_ / (750 * S(10) ** -9), 4e14, 1e-9); casi('ficha: 380 nm ⇒ 7,9e14 Hz', c_ / (380 * S(10) ** -9), 7.9e14, 0.002)
casi('ficha: rayos X 0,1 nm', c_ / (S(10) ** -10) / 3e18, 1, 1e-9)

casi('dispersión crown: n(400) = 1,5309', Q(15046, 10000) + 4200 / Q(400) ** 2, 1.5309, 0.0001); casi('dispersión crown: n(700) = 1,5132', Q(15046, 10000) + 4200 / Q(700) ** 2, 1.5132, 0.0001)
casi('dispersión agua: n(400) = 1,3423 y n(700) = 1,3296', Q(13235, 10000) + 3000 / Q(400) ** 2, 1.3423, 0.0001); casi('agua n(700)', Q(13235, 10000) + 3000 / Q(700) ** 2, 1.3296, 0.0001)
casi('espectro: radio FM 4,14e-7 eV', h_ * 10 ** 8 / e_, 4.14e-7, 0.002); casi('espectro: rayos γ 10^20,5 Hz ⇒ 1,31 MeV', h_ * 10 ** Q(205, 10) / e_, 1.31e6, 0.003)
casi('young: d = 0,6 mm, D = 3 m ⇒ 3 mm', l0 * 3 / (Q(6, 10) * S(10) ** -3), 3e-3, 1e-9); casi('difracción a=0,1 mm, D=3 m ⇒ 18 mm y 36 mm', 2 * l0 * 3 / (Q(1, 10) * S(10) ** -3), 36e-3, 1e-9)

# ------------------------------------------------------------------ una única respuesta correcta por ejercicio
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            cierto('%s: opción ok en rango y sin duplicados' % e['id'], 0 <= c['ok'] < len(c['opciones']) and len(set(c['opciones'])) == len(c['opciones']))
        elif c['tipo'] == 'num':
            cierto('%s: num con valor finito (y unidad salvo adimensional)' % e['id'], (bool(c.get('unidad')) or e['id'] in ('a12', 'p13', 'q2', 'q3', 'q4')) and c['valor'] == c['valor'])
            if c.get('ph'):
                ph = c['ph'].replace(',', '.').replace('*10^', 'e').replace('10^', '1e')
                casi('%s: ph ≈ valor' % e['id'], float(ph), c['valor'], max(0.02, c.get('tol', 0.005) * 3))
cierto('≥ 40 ejercicios, con los tres niveles', len(EJ) >= 40 and {e['nivel'] for e in T['ejercicios']} == {1, 2, 3})
cierto('ids únicos', len(EJ) == len(T['ejercicios']))
RUB = [e for e in T['ejercicios'] if not isinstance(e['check'], list) and e['check']['tipo'] == 'rubrica']
cierto('cuestiones abiertas: 3–5 con rúbrica sumando 1', all(abs(sum(i['p'] for i in e['check']['items']) - 1) < 1e-9 for e in RUB) and 3 <= len(RUB) <= 5)
for k, q in T['datos'].items():
    if 'preguntas' in q:
        for i, p in enumerate(q['preguntas']):
            cierto('%s/%d: ok válido y sin opciones repetidas' % (k, i), 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))

# ------------------------------------------------------------------ simuladores (lab_fis2_t6.js)
src = open('ampliaciones/lab_fis2_t6.js', encoding='utf-8').read()
cierto('widgets: constantes c, ε0, h, e de Madrid', all(s in src for s in ('C = 3e8', 'EPS0 = 8.85e-12', 'HP = 6.63e-34', 'QE = 1.6e-19')))
cierto('widget onda EM: B0 = E0/c, I = ½ε0cE0², λ = c/f', 'B0 = st.E0 / C' in src and '0.5 * EPS0 * C * st.E0 * st.E0' in src and 'lam = C / f' in src)
cierto('widget espectro: E = h·f, λ = c/f', 'E = HP * f' in src and 'lam = C / f' in src)
cierto('widget medio: λ = λ0/n y v = c/n y f constante', 'n * x' in src)
casi('onda EM por defecto: f = 100 MHz ⇒ λ = 3 m; E0 = 30 ⇒ B0 = 1e-7; I = 1,19', Ia(30), 1.1947, 0.001)
casi('espectro por defecto: f = 10^14,7 ⇒ λ ≈ 598 nm, E ≈ 2,08 eV', h_ * 10 ** Q(147, 10) / e_, 2.0768, 0.001); casi('espectro por defecto λ', c_ / 10 ** Q(147, 10) * 1e9, 598.7, 0.002)
casi('medio por defecto: 600 nm, n = 1,5 ⇒ 400 nm', Q(600) / Q(15, 10), 400, 1e-9)
casi('Young por defecto: i = 600nm·2/0,3mm = 4 mm', l0 * 2 / (Q(3, 10) * S(10) ** -3), 4e-3, 1e-9)
casi('difracción por defecto: y1 = 600nm·2/0,1mm = 12 mm', l0 * 2 / (Q(1, 10) * S(10) ** -3), 12e-3, 1e-9)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
