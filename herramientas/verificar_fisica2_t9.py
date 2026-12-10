#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 9 «Física cuántica»
(ampliaciones/contenido/fisica2_t09{a,b}.js y widgets de lab_fis2_t9.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t9.py /tmp/ampl.json

Constantes: h = 6,63e-34; c = 3e8; e = 1,6e-19 (1 eV = 1,6e-19 J); me = 9,1e-31; mp = 1,67e-27; Wien 2,898e-3; En = -13,6/n² eV.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S

h_, c_, e_ = Q(663, 100) * S(10) ** -34, S(3) * 10 ** 8, Q(16, 10) * S(10) ** -19
me_, mp_ = Q(91, 10) * S(10) ** -31, Q(167, 100) * S(10) ** -27
WIEN, E1 = Q(2898, 1000) * S(10) ** -3, Q(136, 10)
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


def En(n):
    return -E1 / n ** 2           # eV


def lam_salto(ni, nf):            # m
    return h_ * c_ / (abs(En(ni) - En(nf)) * e_)


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t9']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))


def comp(id_, esperado, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, c['valor'], 0.0006 if c.get('tol', 0.005) <= 0.005 else max(c['tol'], 0.0006))


# ------------------------------------------------------------------ relaciones y signos
cierto('1 eV = 1,6e-19 J (e·1 V)', e_ * 1 == Q(16, 10) * S(10) ** -19)
cierto('E_2 > E_1 (−3,4 > −13,6): nivel superior menos negativo', En(2) > En(1) and f(En(2)) == -3.4)
cierto('E_n → 0⁻ cuando n crece; ionización desde n = 1: 13,6 eV', En(1) == -E1 and all(En(n) < En(n + 1) < 0 for n in range(1, 8)))
cierto('Balmer y Lyman: el salto 2→1 emite (E baja) y 1→3 absorbe', En(1) - En(2) < 0 and En(3) - En(1) > 0)
cierto('6 líneas desde n=4 (C(4,2))', sp.binomial(4, 2) == 6)
cierto('pendiente y ordenada de la gráfica Ec–f: Ec = h f − W, f0 = W/h', sp.simplify(sp.Symbol('f') * h_ - h_ * (Q(33, 10) * S(10) ** -19 / h_)) == sp.Symbol('f') * h_ - Q(33, 10) * S(10) ** -19)
x = sp.symbols('x', positive=True)
cierto('λ de De Broglie decrece con V: dλ/dV < 0', sp.diff(h_ / sqrt(2 * me_ * e_ * x), x).subs(x, 100) < 0)
cierto('Δp mínimo ∝ 1/Δx: duplicar la precisión duplica Δp (o3)', (h_ / (4 * pi * (x / 2))) / (h_ / (4 * pi * x)) == 2)
cierto('λ ∝ 1/m a igual v: λe/λp = mp/me > 1 (v3)', mp_ / me_ > 1)
cierto('Ec(2f) = 2·Ec(f) + W (c2)', sp.simplify((2 * h_ * x - sp.Symbol('W')) - (2 * (h_ * x - sp.Symbol('W')) + sp.Symbol('W'))) == 0)
cierto('b2: 400 nm > λ0 = 300 nm ⇒ f < f0', c_ / S(400) > 0 and c_ / (S(400) * 10 ** -9) < c_ / (S(300) * 10 ** -9))
cierto('o2: 10 eV no coincide con 10,2 ni 12,09 ni 13,6 y es < 13,6', all(abs(E1 * (1 - Q(1, n ** 2)) - 10) > Q(1, 10) for n in range(2, 10)) and 10 < E1)

# ------------------------------------------------------------------ ejercicios
comp('a1', h_ * 6 * 10 ** 14)
comp('a2', h_ * c_ / (500 * S(10) ** -9) / e_)
comp('a3', Q(32, 10) * S(10) ** -19 / e_)
comp('a4', Q(25, 10) * e_)
comp('a5', Q(3315, 1000) * S(10) ** -19 / h_)
comp('a6', Q(23, 10) * e_)
comp('a7', h_ * 10 ** 15 - Q(368, 100) * S(10) ** -19)
comp('a8', Q(32, 10) * S(10) ** -19 / e_)
comp('a9', h_ / (me_ * 10 ** 6))
comp('a10', h_ / (4 * pi * S(10) ** -9))
comp('a11', WIEN / 3000 * 10 ** 9)
comp('a12', En(3))
comp('a13', En(2) - En(1))
comp('p1', h_ * c_ / (Q(43, 10) * e_) * 10 ** 9)
Ec2 = h_ * c_ / (400 * S(10) ** -9) - Q(23, 10) * e_
comp('p2', Ec2, 0); comp('p2', Ec2 / e_, 1)
W3 = h_ * 10 ** 15 - 3 * S(10) ** -19
comp('p3', W3, 0); comp('p3', W3 / h_, 1)
comp('p4', h_ * c_ / (300 * S(10) ** -9) / e_ - Q(12, 10))
f1_, f2_, E1_, E2_ = 8 * S(10) ** 14, Q(12, 10) * 10 ** 15, Q(1989, 1000) * S(10) ** -19, Q(4641, 1000) * S(10) ** -19
comp('p5', (E2_ - E1_) / (f2_ - f1_), 0); comp('p5', h_ * f1_ - E1_, 1)
v6 = sqrt(2 * e_ * 200 / me_)
comp('p6', v6, 0); comp('p6', h_ / (me_ * v6), 1)
comp('p7', (h_ / (Q(1, 10) * S(10) ** -9)) ** 2 / (2 * me_ * e_))
comp('p8', mp_ / me_)
comp('p9', h_ / (Q(57, 1000) * 40))
dp10 = h_ / (4 * pi * 5 * S(10) ** -11)
comp('p10', dp10, 0); comp('p10', dp10 / me_, 1)
comp('p11', lam_salto(5, 2) * 10 ** 9)
comp('p12', -En(2), 0); comp('p12', h_ * c_ / (-En(2) * e_) * 10 ** 9, 1)
comp('p13', WIEN / (500 * S(10) ** -9))
comp('p14', WIEN / 310 * 10 ** 6)
comp('p15', 5 * S(10) ** -3 * 633 * S(10) ** -9 / (h_ * c_))
comp('r1', (h_ / (Q(5, 100) * S(10) ** -9)) ** 2 / (2 * me_ * e_))
Ec_r2 = h_ * c_ / (200 * S(10) ** -9) - Q(43, 10) * e_
comp('r2', Ec_r2 / e_, 0); comp('r2', sqrt(2 * Ec_r2 / me_), 1)
comp('r3', lam_salto(3, 2) * 10 ** 9, 0); comp('r3', lam_salto(4, 2) * 10 ** 9, 1)
n_ = sp.symbols('n', positive=True)
comp('r4', sp.solve(sp.Eq(-E1 / n_ ** 2, -E1 + Q(1275, 100)), n_)[0])
comp('r5', Q(2, 100) * 60 * 550 * S(10) ** -9 / (h_ * c_))
p6 = h_ / (Q(12, 100) * S(10) ** -9)
comp('r6', p6 ** 2 / (2 * me_) / e_, 0); comp('r6', p6 * c_ / e_, 1)
comp('r7', h_ / (4 * pi * S(10) ** -10) / me_)
comp('r8', h_ / (4 * pi * S(10) ** -15) / mp_, 0); comp('r8', h_ / (4 * pi * S(10) ** -15) / me_, 1)
cierto('r8: Δv(e⁻ en núcleo) > c y Δv(p) < c', h_ / (4 * pi * S(10) ** -15) / me_ > c_ > h_ / (4 * pi * S(10) ** -15) / mp_)
Ec_r9 = h_ * c_ / (500 * S(10) ** -9) - Q(21, 10) * e_
comp('r9', Ec_r9 / e_, 0); comp('r9', sqrt(2 * Ec_r9 / me_), 1)
comp('r10', WIEN / (290 * S(10) ** -9), 0); comp('r10', h_ * c_ / (290 * S(10) ** -9) / e_, 1)
cierto('r7: Δv ≈ 29 % de 2·10⁶ m/s («≈ 30 %» en los pasos)', 0.28 < f(h_ / (4 * pi * S(10) ** -10) / me_ / (2 * 10 ** 6)) < 0.31)
cierto('r6: el fotón tiene ≈ 100 veces la energía del electrón', 90 < f((p6 * c_) / (p6 ** 2 / (2 * me_))) < 110)

# ------------------------------------------------------------------ problemas resueltos y teoría
def en_teoria(nombre, trozo):
    cierto('teoría contiene %s' % nombre, trozo in teoria)

# PAU 1
lam, W = 250 * S(10) ** -9, Q(43, 10) * e_
fo, Eph = c_ / lam, h_ * c_ / lam
casi('PAU1 f = 1,2e15', fo, 1.2e15, 1e-9); casi('PAU1 E = 7,956e-19', Eph, 7.956e-19, 1e-4); casi('PAU1 E = 4,97 eV', Eph / e_, 4.97, 0.001)
casi('PAU1 W = 6,88e-19', W, 6.88e-19, 1e-9); casi('PAU1 Ec = 1,08e-19', Eph - W, 1.076e-19, 1e-3); casi('PAU1 V0 = 0,67', (Eph - W) / e_, 0.67, 0.01)
casi('PAU1 f0 = 1,04e15', W / h_, 1.04e15, 0.003); casi('PAU1 λ0 = 289 nm', h_ * c_ / W * 1e9, 289, 0.002)
cierto('PAU1 d) 350 nm: f = 8,57e14 < f0 y E = 3,55 eV < 4,3 eV; falta 0,75 eV', f(c_ / (350 * S(10) ** -9)) < f(W / h_) and abs(f(h_ * c_ / (350 * S(10) ** -9) / e_) - 3.55) < 0.01 and abs(4.3 - f(h_ * c_ / (350 * S(10) ** -9) / e_) - 0.75) < 0.01)
# PAU 2
v2 = sqrt(2 * e_ * 150 / me_); p2 = me_ * v2; l2 = h_ / p2
casi('PAU2 v = 7,26e6', v2, 7.26e6, 0.001); casi('PAU2 p = 6,61e-24', p2, 6.61e-24, 0.002); casi('PAU2 λ = 1,00e-10', l2, 1.0e-10, 0.004)
cierto('PAU2 v/c ≈ 2,4 %', abs(f(v2 / c_) - 0.0242) < 0.0005)
lp = h_ / sqrt(2 * mp_ * e_ * 150)
casi('PAU2 λp = 2,34e-12', lp, 2.34e-12, 0.003); casi('PAU2 razón ≈ 1/43', l2 / lp, 42.8, 0.01)
casi('PAU2 E fotón ≈ 12 400 eV', h_ * c_ / l2 / e_, 12400, 0.005); casi('PAU2 ≈ 83 veces 150 eV', h_ * c_ / l2 / e_ / 150, 83, 0.01)
# PAU 3
casi('PAU3 ΔE = 2,55 eV', En(4) - En(2), 2.55, 1e-9); casi('PAU3 ΔE = 4,08e-19 J', 2.55 * e_, 4.08e-19, 1e-9)
casi('PAU3 f = 6,15e14', 2.55 * e_ / h_, 6.15e14, 0.002); casi('PAU3 λ = 487,5', lam_salto(4, 2) * 1e9, 487.5, 1e-9)
casi('PAU3 E4 = −0,85, E2 = −3,4', En(4), -0.85, 1e-9); casi('PAU3 ionización n=2: 3,4 eV = 5,44e-19 J', 3.4 * e_, 5.44e-19, 1e-9); casi('PAU3 λmáx = 366', h_ * c_ / (3.4 * e_) * 1e9, 365.6, 0.002)
# PAU 4
Wp = h_ * 5 * S(10) ** 14
casi('PAU4 W = 3,3e-19 (3,315)', Wp, 3.3e-19, 0.005); casi('PAU4 W = 2,07 eV', Wp / e_, 2.07, 0.002)
casi('PAU4 pendiente 6,6e-34 con 2,65e-19/4e14', Q(265, 100) * S(10) ** -19 / (4 * S(10) ** 14), 6.6e-34, 0.005)
casi('PAU4 Ec(7,5e14) = 1,66e-19', h_ * (c_ / (400 * S(10) ** -9) - 5 * S(10) ** 14), 1.66e-19, 0.003); casi('PAU4 V0 = 1,04 V', h_ * 2.5e14 / e_, 1.04, 0.006); casi('PAU4 λ0 = 600 nm', c_ / (5 * S(10) ** 14) * 1e9, 600, 1e-9)
# constantes de la teoría y tablas
casi('Wien Sol: 2,898e-3/5800 ≈ 500 nm', WIEN / 5800 * 1e9, 500, 0.002); casi('Wien persona 310 K: 9,3 µm', WIEN / 310 * 1e6, 9.35, 0.002); casi('Wien Sirio 9900 K: 293 nm', WIEN / 9900 * 1e9, 293, 0.003)
casi('600 nm: 3,315e-19 J = 2,07 eV', h_ * c_ / (600 * S(10) ** -9), 3.315e-19, 1e-9); casi('1243/λ: 1243/600 = 2,07', 1243 / S(600), h_ * c_ / (600 * S(10) ** -9) / e_, 0.003)
casi('fórmula λ ≈ 1,23/√V nm', h_ / sqrt(2 * me_ * e_ * 100) * 1e9, 1.23 / 10, 0.005)
casi('tabla: pelota p = 2,28 y λ = 2,9e-34', h_ / (Q(57, 1000) * 40), 2.9e-34, 0.005)
casi('tabla: electrón 1e6 m/s: p = 9,1e-25, λ = 7,3e-10', h_ / (me_ * 10 ** 6), 7.3e-10, 0.005)
casi('tabla: p electrón 150 V = 6,6e-24 y protón 2,8e-22', sqrt(2 * mp_ * e_ * 150), 2.8e-22, 0.02)
casi('tabla: protón 150 V λ = 2,3e-12', lp, 2.3e-12, 0.02)
casi('Lyman 2→1: 10,2 eV y 121,9 nm', lam_salto(2, 1) * 1e9, 121.9, 0.001); casi('Hα 1,89 eV, 658 nm', lam_salto(3, 2) * 1e9, 658, 0.001); casi('Hβ 487,5', lam_salto(4, 2) * 1e9, 487.5, 1e-9); casi('Paschen 4→3: 0,66 eV, 1880 nm', lam_salto(4, 3) * 1e9, 1880, 0.001)
casi('fotón 500 nm: 3,98e-19 J, 2,49 eV, p = 1,33e-27', h_ / (500 * S(10) ** -9), 1.33e-27, 0.005); casi('fotón 500 nm E', h_ * c_ / (500 * S(10) ** -9), 3.98e-19, 0.002)
casi('puntero 1 mW, 650 nm: 3,3e15 fotones/s', S(10) ** -3 * 650 * S(10) ** -9 / (h_ * c_), 3.3e15, 0.01)
casi('Δv electrón Δx = 1e-10: 5,8e5', h_ / (4 * pi * S(10) ** -10) / me_, 5.8e5, 0.003); casi('Δv electrón núcleo 5,8e10', h_ / (4 * pi * S(10) ** -15) / me_, 5.8e10, 0.003)
casi('pelota 57 g, Δx = 1 mm: Δv ≈ 9e-31', h_ / (4 * pi * S(10) ** -3) / Q(57, 1000), 9e-31, 0.03)
casi('h/4π ≈ 5,28e-35', h_ / (4 * pi), 5.28e-35, 0.002)
casi('pelota vs átomo: 1e-10/2,9e-34 ≈ 3e23', S(10) ** -10 / (h_ / (Q(57, 1000) * 40)), 3.4e23, 0.02)
cierto('visible 1,7–3,3 eV', abs(f(1243 / S(750)) - 1.66) < 0.02 and abs(f(1243 / S(380)) - 3.27) < 0.05)
for t_ in ('Ley de Wien', 'catástrofe ultravioleta', 'frecuencia umbral', 'potencial de frenado', 'Davisson', 'Δx·Δp ≥ h/(4π)', '−13,6/n²', 'Lyman', 'Balmer', 'Paschen', 'Millikan', 'Nobel'):
    en_teoria(t_, t_)

# ------------------------------------------------------------------ ficha y teoría coherentes
def nrm(s):
    return re.sub(r'\s+', '', s)

def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, nrm(trozo) in nrm(vz_txt) and nrm(trozo) in nrm(teoria))

vz_en_teoria('Ec máx = h·f − W', 'h·f − W'); cierto('ficha y teoría coinciden en Wien 2,898·10⁻³', '2,898·10⁻³' in vz_txt and '2,898·10−3' in teoria); vz_en_teoria('Eₙ = −13,6/n²', '13,6/n²'); vz_en_teoria('De Broglie', 'h/(m·v)'); vz_en_teoria('Heisenberg', 'h/4π'); vz_en_teoria('1 eV', '1,6·10⁻¹⁹ J')
cierto('ficha: 1900 Planck, 1905 Einstein, 1913 Bohr, 1924 De Broglie, 1927 Heisenberg', all(a in vz_txt for a in ('1900', '1905', '1913', '1924', '1927')))
cierto('ficha: 6 bloques, 10 claves', len(vz['bloques']) == 6 and len(vz['claves']) == 10)
cierto('ficha: Lyman UV, Balmer visible, Paschen IR', 'ultravioleta' in vz_txt and 'visible' in vz_txt and 'infrarrojo' in vz_txt)
cierto('ficha no contradice: intensidad no cambia Ec', 'Ec y V₀ igual' in vz_txt and 'no cambia la recta' not in vz_txt)

# ------------------------------------------------------------------ estructura de ejercicios
cierto('≥ 40 ejercicios, con los tres niveles', len(EJ) >= 40 and {e['nivel'] for e in T['ejercicios']} == {1, 2, 3})
cierto('ids únicos', len(EJ) == len(T['ejercicios']))
RUB = [e for e in T['ejercicios'] if not isinstance(e['check'], list) and e['check']['tipo'] == 'rubrica']
cierto('cuestiones abiertas: 3–5 con rúbrica sumando 1', all(abs(sum(i['p'] for i in e['check']['items']) - 1) < 1e-9 for e in RUB) and 3 <= len(RUB) <= 5)
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            cierto('%s: opción válida y sin repetidas' % e['id'], 0 <= c['ok'] < len(c['opciones']) and len(set(c['opciones'])) == len(c['opciones']))
for k, q in T['datos'].items():
    if 'preguntas' in q:
        for i, p in enumerate(q['preguntas']):
            cierto('%s/%d: ok válido y sin opciones repetidas' % (k, i), 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))

# ------------------------------------------------------------------ simuladores (lab_fis2_t9.js)
src = open('ampliaciones/lab_fis2_t9.js', encoding='utf-8').read()
cierto('widgets: constantes de Madrid', all(s in src for s in ('C = 3e8', 'HP = 6.63e-34', 'QE = 1.6e-19', 'ME = 9.1e-31', 'MP = 1.67e-27', 'WIEN = 2.898e-3', 'E1 = 13.6')))
cierto('cuerpo negro: λmax = b/T, E = h·c/λ', 'lm = WIEN / T' in src and 'HP * C / lm / QE' in src)
cierto('fotoeléctrico: Ec = h·f − W, f0 = W/h, v = √(2Ec/m)', 'Ec = Eph - W' in src and 'f0 = W / HP' in src and 'Math.sqrt(2 * Ec / ME)' in src)
cierto('Bohr: En = −13,6/n², λ = h·c/ΔE', 'return -E1 / (n * n)' in src and 'HP * C / (Math.abs(dE) * QE)' in src)
cierto('De Broglie: v = √(2eV/m), λ = h/p', 'Math.sqrt(2 * QE * V / P.m)' in src and 'lam = HP / p' in src)
cierto('Incertidumbre: Δp = h/(4πΔx)', 'K = HP / (4 * PI)' in src and 'dp = K / dx' in src)
casi('cuerpo negro por defecto (Sol 5800 K): 499,7 nm', WIEN / 5800 * 1e9, 499.66, 0.001)
casi('Cuerpo humano 310 K: 9348 nm', WIEN / 310 * 1e9, 9348.4, 0.001)
casi('Sirio 9900 K: 292,7 nm', WIEN / 9900 * 1e9, 292.7, 0.001)
casi('Stefan 5800 K: σT⁴ = 6,42e7 W/m²', Q(567, 100) * S(10) ** -8 * S(5800) ** 4, 6.416e7, 0.002)
casi('fotoeléctrico defecto: sodio, 8e14 Hz: E = 5,304e-19 J, W = 3,68e-19, Ec = 1,624e-19 J', h_ * 8 * S(10) ** 14 - Q(23, 10) * e_, 1.624e-19, 0.001)
casi('fotoeléctrico defecto: V0 = 1,015 V; f0 = 5,55e14', (h_ * 8 * S(10) ** 14 - Q(23, 10) * e_) / e_, 1.015, 0.001); casi('f0 sodio', Q(23, 10) * e_ / h_, 5.55e14, 0.001)
casi('fotoeléctrico: v máx sodio 8e14 = 5,97e5 m/s', sqrt(2 * (h_ * 8 * S(10) ** 14 - Q(23, 10) * e_) / me_), 5.97e5, 0.002)
casi('eV por 1e14 Hz = h/e·1e14 = 0,4144 (pendiente de la gráfica)', h_ / e_ * 10 ** 14, 0.41437, 0.001)
for nombre, W_ in (('Cesio', 2.1), ('Sodio', 2.3), ('Cinc', 4.3), ('Cobre', 4.7), ('Platino', 6.3)):
    cierto('metal %s con W = %s eV en el widget' % (nombre, W_), ("n: \"%s\", W: %s" % (nombre, W_)) in src)
cierto('f₀ de todos los metales cabe en la gráfica (< 20·10¹⁴ Hz): platino 15,2e14', f(Q(63, 10) * e_ / h_) < 2e15)
casi('Bohr defecto 3→2: 1,889 eV y 658,1 nm', lam_salto(3, 2) * 1e9, 658.125, 1e-6)
casi('Bohr 1→3 absorción: 102,8 nm', lam_salto(3, 1) * 1e9, 102.83, 1e-4)
casi('Bohr radio r2 = 0,053·4 = 0,212 nm', Q(53, 1000) * 4, 0.212, 1e-9)
casi('De Broglie widget electrón 100 V: v = 5,93e6; λ = 1,23e-10', h_ / (me_ * sqrt(2 * e_ * 100 / me_)), 1.228e-10, 0.002)
casi('De Broglie widget por defecto 100 V (lv = 2)', sqrt(2 * e_ * 100 / me_), 5.93e6, 0.001)
casi('De Broglie persona 70 kg a 1,5 m/s: 6,3e-36 m', h_ / (70 * Q(15, 10)), 6.31e-36, 0.002)
casi('Incertidumbre widget por defecto Δx = 1e-10: Δp = 5,28e-25', h_ / (4 * pi * S(10) ** -10), 5.276e-25, 0.001)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
