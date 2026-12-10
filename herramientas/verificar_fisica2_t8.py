#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 8 «Relatividad especial»
(ampliaciones/contenido/fisica2_t08{a,b}.js y widgets de lab_fis2_t8.js).
Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t8.py /tmp/ampl.json
Constantes: c = 3e8; e = 1,6e-19; me = 9,1e-31; mp = 1,67e-27; u = 1,66e-27; h = 6,63e-34.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, S, exp

c, e, me, mp, u, h = S(3) * 10**8, Q(16, 10) / 10**19, Q(91, 10) / 10**31, Q(167, 100) / 10**27, Q(166, 100) / 10**27, Q(663, 100) / 10**34
MeV = e * 10**6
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


def gam(b):
    return 1 / sqrt(1 - S(b) ** 2)


def beta(g):
    return sqrt(1 - 1 / S(g) ** 2)


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t8']
EJ = {x['id']: x for x in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz_txt = limpio(json.dumps(T['vistazo'], ensure_ascii=False))
E0e, E0p = me * c**2, mp * c**2


def comp(id_, esperado, i=None):
    ch = EJ[id_]['check']
    if isinstance(ch, list):
        ch = ch[i]
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, ch['valor'], 0.0006 if ch.get('tol', 0.005) <= 0.005 else max(ch['tol'], 0.0006))


# ------------------------------------------------------------------ física básica (identidades y signos)
b_ = sp.symbols('b', positive=True)
cierto('γ ≥ 1, creciente, y γ → ∞ cuando v → c', 1 < gam(Q(1, 10)) < gam(Q(99, 100)) < gam(Q(9999, 10000)) and f(gam(Q(999999, 1000000))) > 700)
cierto('γ ≈ 1 + β²/2 para β pequeño (serie)', sp.series(1 / sp.sqrt(1 - b_**2), b_, 0, 4).removeO() == 1 + b_**2 / 2)
g_, m_ = sp.symbols('g m', positive=True)
cierto('E² = (pc)² + (mc²)² con E = γmc², p = γmv', sp.simplify((g_ * m_ * c**2)**2 - (g_ * m_ * c * b_ * c)**2 - (m_ * c**2)**2).subs(g_, 1 / sp.sqrt(1 - b_**2)).simplify() == 0)
cierto('E_c → ½mv² cuando v ≪ c (serie de (γ−1)mc²)', sp.simplify(sp.series((1 / sp.sqrt(1 - b_**2) - 1) * m_ * c**2, b_, 0, 3).removeO() - m_ * c**2 * b_**2 / 2) == 0)
t, t0 = sp.symbols('t t0', positive=True)
cierto('reloj de luz: Δt = Δt0/√(1−β²) cumple (cΔt/2)² = (cΔt0/2)² + (vΔt/2)²', sp.simplify((c * t0 / sp.sqrt(1 - b_**2) / 2)**2 - (c * t0 / 2)**2 - (b_ * c * t0 / sp.sqrt(1 - b_**2) / 2)**2) == 0)
cierto('tiempo propio de la estación: L/v = Δt; piloto L0/v = γΔt', sp.simplify((120 / (b_ * c)) - gam(b_) * (120 / gam(b_) / (b_ * c))) == 0)

# ------------------------------------------------------------------ ejercicios numéricos
comp('a1', gam(Q(6, 10))); comp('a2', gam(Q(8, 10))); comp('a3', gam(Q(1, 2)))
comp('a4', 4 * gam(Q(6, 10))); comp('a5', 10 / gam(Q(8, 10))); comp('a6', 50 / gam(Q(6, 10)))
comp('a7', 1 * c**2); comp('a8', E0e); comp('a9', E0e / MeV)
comp('a10', Q(45, 10) * 10**14 / c**2); comp('a11', 2 * MeV); comp('a12', E0p / MeV)
comp('p1', beta(2))
g = gam(Q(98, 100)); comp('p2', 2.2 * g, 0); comp('p2', Q(98, 100) * c * 2.2e-6 * g, 1)
comp('p3', 10 / Q(8, 10), 0); comp('p3', 10 / Q(8, 10) / gam(Q(8, 10)), 1)
comp('p4', beta(Q(5, 2)))
comp('p5', 1 / gam(Q(9, 10)))
comp('p6', (gam(Q(6, 10)) - 1) * E0e)
g = gam(Q(8, 10)); comp('p7', g * E0e, 0); comp('p7', (g - 1) * E0e, 1); comp('p7', g * me * Q(8, 10) * c, 2)
Ec = e * 2 * 10**5; g = 1 + Ec / E0e; comp('p8', g, 0); comp('p8', beta(g), 1)
comp('p9', Q(1, 1000) * c**2, 0); comp('p9', Q(1, 1000) * c**2 / (36 * 10**5), 1)
comp('p10', Q(38, 10) * 10**26 / c**2)
comp('p11', E0p / MeV, 0); comp('p11', beta(2), 1)
E_ = 1 + E0e / MeV; comp('p12', sqrt(E_**2 - (E0e / MeV)**2))
comp('p13', 9 / Q(6, 10), 0); comp('p13', 9 / Q(6, 10) / gam(Q(6, 10)), 1)
comp('p14', 30 * gam(Q(8, 10)))
dm = Q(2, 10) * u; comp('p15', dm * c**2, 0); comp('p15', dm * c**2 / MeV, 1)
comp('p16', 2 * MeV / c)
comp('q1', 8 / Q(8, 10), 0); comp('q1', 8 / Q(8, 10) / gam(Q(8, 10)), 1)
comp('q2', c * beta(Q(101, 100)))
Ecl = me * (Q(1, 10) * c)**2 / 2; Ecr = (gam(Q(1, 10)) - 1) * E0e; comp('q3', (Ecr - Ecl) / Ecr * 100)
comp('q4', (gam(Q(8, 10)) - gam(Q(6, 10))) * E0e)
b = Q(998, 1000); g = gam(b); d = 10**4
comp('q5', exp(-(d / (b * c * g)) / 2.2e-6), 0); comp('q5', exp(-(d / (b * c)) / 2.2e-6), 1)
g = S(3000) / (E0p / MeV); comp('q6', g, 0); comp('q6', beta(g), 1); comp('q6', sqrt(S(3000)**2 - (E0p / MeV)**2), 2)
dm = Q(176, 10) * MeV / c**2; comp('q7', dm, 0); comp('q7', dm / u, 1)
comp('q8', h * c / E0e)
comp('q9', 120 / gam(Q(6, 10)) / (Q(6, 10) * c), 0); comp('q9', 120 / (Q(6, 10) * c), 1)
comp('q10', 10**9 * 365 * 86400 / c**2)
# opciones
def opcion(id_, i, texto):
    ch = EJ[id_]['check']
    ch = ch[i] if isinstance(ch, list) else ch
    cierto('%s: la opción correcta es «%s»' % (id_, texto), ch['opciones'][ch['ok']] == texto)
opcion('e2', None, '2') if False else cierto('e2: γ = 2 ⇒ E_c = E0', EJ['e2']['check']['opciones'][EJ['e2']['check']['ok']] == '2' and 1 + 1 == 2)
cierto('e1: γ = 1 + 10/E0: mayor en el electrón', (1 + 10 / (E0e / MeV)) > (1 + 10 / (E0p / MeV)) and EJ['e1']['check']['opciones'][EJ['e1']['check']['ok']] == 'el electrón')
cierto('d3: a 0,1c, E_c clásica y relativista difieren < 1 %', abs(f((gam(Q(1, 10)) - 1) / (Q(1, 10)**2 / 2)) - 1) < 0.01 and EJ['d3']['check'][0]['ok'] == 0)
cierto('v2: γ ≥ 1 siempre (falso que pueda ser < 1)', EJ['v2']['check'][0]['ok'] == 1)
cierto('v4: la luz sigue a c (verdadero)', EJ['v4']['check'][0]['ok'] == 0)
cierto('d2: E → ∞ (γ → ∞)', EJ['d2']['check']['opciones'][EJ['d2']['check']['ok']] == 'tiende a infinito')
RUB = [x for x in T['ejercicios'] if x['check'] if (not isinstance(x['check'], list)) and x['check'].get('tipo') == 'rubrica']
cierto('cuestiones abiertas: 4 con rúbrica sumando 1', len(RUB) == 4 and all(abs(sum(i['p'] for i in x['check']['items']) - 1) < 1e-9 for x in RUB))
cierto('≥ 40 ejercicios y 3 niveles', len(EJ) >= 40 and {x['nivel'] for x in T['ejercicios']} == {1, 2, 3})
for k, q in T['datos'].items():
    if 'preguntas' in q:
        for i, p in enumerate(q['preguntas']):
            cierto('%s/%d: ok válido y sin opciones repetidas' % (k, i), 0 <= p['ok'] < len(p['op']) and len(set(p['op'])) == len(p['op']))

# ------------------------------------------------------------------ cifras de la teoría y problemas resueltos
def en(nombre, trozo):
    cierto('teoría contiene %s' % nombre, trozo in teoria)


en('E0 electrón 8,19·10−14 J = 0,512 MeV', '8,19·10−14 J = 0,512 MeV'); casi('E0e MeV', E0e / MeV, 0.512, 0.001)
en('E0 protón 939 MeV', '939 MeV'); en('1 u 933,75', '933,75'); casi('1 u en MeV', u * c**2 / MeV, 933.75, 1e-9)
en('1 MeV/c² = 1,78·10−30 kg', '1,78·10−30 kg'); casi('1 MeV/c²', MeV / c**2, 1.78e-30, 0.003)
en('1 MeV/c = 5,33·10−22', '5,33·10−22'); casi('1 MeV/c', MeV / c, 5.33e-22, 0.001)
casi('tabla γ(0,5)', gam(Q(1, 2)), 1.155, 0.001); casi('tabla γ(0,9)', gam(Q(9, 10)), 2.294, 0.001); casi('tabla γ(0,99)', gam(Q(99, 100)), 7.09, 0.001); casi('tabla γ(0,998)', gam(Q(998, 1000)), 15.8, 0.002); casi('tabla γ(0,1)', gam(Q(1, 10)), 1.005, 0.001)
casi('avión: γ−1 = β²/2', Q(250, 3 * 10**8)**2 / 2, 3.5e-13, 0.02)
casi('1 g = 9e13 J ≈ 2,15e4 t TNT', Q(1, 1000) * c**2 / (Q(4184, 1) * 10**6), 21510, 0.01)
# muones 0,998c
casi('muón: 0,998c·2,2 µs ≈ 660 m', Q(998, 1000) * c * 2.2e-6, 660, 0.005); casi('muón: Δt = 15,8·2,2 = 35 µs', gam(Q(998, 1000)) * 2.2, 35, 0.01); casi('muón: ≈ 10 km', Q(998, 1000) * c * gam(Q(998, 1000)) * 2.2e-6, 10400, 0.01)
# nave 100 m a 0,8c
en('ejemplo: 60 m', '60 m'); casi('nave L', 100 / gam(Q(8, 10)), 60, 1e-9); casi('Δt estación', 60 / (Q(8, 10) * c), 2.5e-7, 1e-9); casi('Δt nave', 100 / (Q(8, 10) * c), 4.17e-7, 0.003)
casi('0,9c: 1/γ = 0,436', 1 / gam(Q(9, 10)), 0.436, 0.002)
casi('0,6c: error clásico 28 %', (gam(Q(6, 10)) - 1 - Q(36, 100) / 2) / (gam(Q(6, 10)) - 1), 0.28, 0.01)
casi('0,1c: error clásico 0,75 %', (gam(Q(1, 10)) - 1 - Q(1, 200)) / (gam(Q(1, 10)) - 1), 0.0075, 0.01)
# gemelos
casi('gemela: 10 años y 6 años', 8 / Q(8, 10) / gam(Q(8, 10)), 6, 1e-9)
casi('LHC: γ = 7000/938 ≈ 7500', S(7000000) / (E0p / MeV), 7500, 0.01)
casi('LHC: 1 − β ≈ 1/(2γ²) para 0,999999991', 1 - sp.sqrt(1 - 1 / S(7460)**2), 9e-9, 0.02)
casi('GPS: error de posición 38 µs·c ≈ 11 km', Q(38, 10**6) * c, 11400, 0.01)
# PAU 1 (muón 0,98c)
g = gam(Q(98, 100))
en('PAU1 γ = 5,03', '5,03'); casi('PAU1 γ', g, 5.03, 0.001)
en('PAU1 Δt 11,1 µs', '11,1 µs'); casi('PAU1 Δt', g * 2.2, 11.1, 0.005)
en('PAU1 3,25 km', '3,25 km'); casi('PAU1 d', Q(98, 100) * c * g * 2.2e-6, 3250, 0.002)
en('PAU1 647 m', '647 m'); casi('PAU1 d clásica', Q(98, 100) * c * 2.2e-6, 647, 0.002); casi('PAU1 contracción', Q(98, 100) * c * g * 2.2e-6 / g, 647, 0.002)
# PAU 2 (electrón 200 kV)
Ec = e * 2 * 10**5; g = 1 + Ec / E0e
en('PAU2 Ec 3,2·10−14 J', '3,2·10−14 J'); casi('PAU2 Ec', Ec, 3.2e-14, 1e-9)
en('PAU2 γ = 1,391', '1,391'); casi('PAU2 γ', g, 1.391, 0.001)
en('PAU2 v 2,08·108', '2,08·108'); casi('PAU2 v', c * beta(g), 2.08e8, 0.003); casi('PAU2 v/c', beta(g), 0.695, 0.002)
en('PAU2 clásica 2,65·108 (0,88c)', '2,65·108'); casi('PAU2 clásica', sqrt(2 * Ec / me), 2.65e8, 0.002); casi('PAU2 clásica/relativista', sqrt(2 * Ec / me) / (c * beta(g)), 1.27, 0.005)
# PAU 3 (Sol)
en('PAU3 4,2·109 kg/s', '4,2·109 kg/s'); casi('PAU3 a', Q(38, 10) * 10**26 / c**2, 4.2e9, 0.006)
casi('PAU3 b', Q(38, 10) * 10**26 / c**2 * Q(315, 10) * 10**6, 1.3e17, 0.03); casi('PAU3 c', Q(38, 10) * 10**26 / c**2 * Q(315, 10) * 10**6 / (2 * 10**30), 6.7e-14, 0.02)

# ------------------------------------------------------------------ ficha: no contradice la teoría
for trozo in ['0,512 MeV', '1,6·10⁻¹³', '1,25', '7,09']:
    cierto('ficha contiene %s' % trozo, trozo in vz_txt)
casi('ficha: γ(0,6c) = 1,25 y γ(0,8c) = 5/3', gam(Q(6, 10)) * gam(Q(8, 10)), Q(5, 3) * Q(5, 4), 1e-9)
cierto('ficha: 4 mini-tablas y 10 palabras clave', sum(1 for b in T['vistazo']['bloques'] if 'tabla' in b) == 4 and len(T['vistazo']['claves']) == 10)

# ------------------------------------------------------------------ simuladores (lab_fis2_t8.js)
src = open('ampliaciones/lab_fis2_t8.js', encoding='utf-8').read()
cierto('widgets: c, e, mₑ y m_p de Madrid', 'C = 3e8' in src and 'QE = 1.6e-19' in src and 'ME = 9.1e-31' in src and 'MP = 1.67e-27' in src)
cierto('γ = 1/√(1 − β²)', 'function gam(b) { return 1 / Math.sqrt(1 - b * b); }' in src)
cierto('relojes: Δt = γΔt₀ y L = L₀/γ', 'dt = G * st.t0' in src and 'L = st.L0 / G' in src)
cierto('energía: E₀ = mc², E_c = (γ−1)E₀, E = γE₀, pc = γβE₀, ½mv²', 'E0 = m * C * C' in src and 'Ec = (G - 1) * E0' in src and 'Et = G * E0' in src and 'pc = G * b * E0' in src and '0.5 * m * b * b * C * C' in src)
casi('widget energía (e⁻, 0,6c): E_c = 0,25·0,5119 MeV = 0,1280 MeV', (gam(Q(6, 10)) - 1) * E0e / MeV, 0.1280, 0.001)
casi('widget energía: pc(0,6c) = 1,25·0,6·E0 = 0,3839 MeV', gam(Q(6, 10)) * Q(6, 10) * E0e / MeV, 0.3839, 0.001)
casi('widget energía: error clásico a 0,6c = 28,0 %', (gam(Q(6, 10)) - 1 - Q(18, 100)) / (gam(Q(6, 10)) - 1) * 100, 28.0, 0.001)
casi('widget relojes por defecto: 0,8c ⇒ Δt = 16,67 s y L = 60 m', 10 * gam(Q(8, 10)), 16.67, 0.001)
casi('widget gamma por defecto: γ(0,6) = 1,25', gam(Q(6, 10)), 1.25, 1e-9)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
