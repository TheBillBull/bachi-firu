#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 4 «Inducción electromagnética»
(ampliaciones/contenido/fisica2_t04{a,b}.js y widgets de lab_fis2_t4.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t4.py /tmp/ampl.json

Recalcula cada cifra de ejemplos, ejercicios y ficha con las constantes declaradas (mu0 = 4π·1e-7; f = 50 Hz; g = 9,8),
signos y sentidos de la ley de Lenz con productos vectoriales, derivadas de Φ(t), una única respuesta correcta por
ejercicio y ficha coherente con la teoría.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S, sin, cos, symbols, diff

MU0 = 4 * pi * S(10) ** -7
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
T = datos['ampl']['fisica2']['t4']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))
TR = str.maketrans('₀₁₂₃⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '01230123456789−')
vz_txt = vz_txt.translate(TR)
teoria = teoria.translate(TR)


def comp(id_, esperado, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, c['valor'], 0.0006 if c.get('tol', 0.005) <= 0.005 else max(c['tol'], 0.0006))


def cruz(a, b):
    return sp.Matrix(a).cross(sp.Matrix(b))


# ------------------------------------------------------------------ signos y sentidos (Lenz, mano derecha, v×B)
x, y, z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
# campo en el centro de una espira antihoraria: dl × (r_centro − r_elemento) en z positivo
cierto('espira antihoraria: B en el centro sale (+z)', list(cruz((0, 1, 0), (-1, 0, 0))) == [0, 0, 1])
cierto('espira horaria: B en el centro entra (−z)', list(cruz((0, -1, 0), (-1, 0, 0))) == [0, 0, -1])
# tabla de Lenz: B inducido = −signo(B ext)·signo(variación); antihoraria si B inducido sale
for bz, var, esperado in [(-1, 1, 'antihoraria'), (-1, -1, 'horaria'), (1, 1, 'horaria'), (1, -1, 'antihoraria')]:
    ind = -bz * var
    cierto('Lenz: B ext z=%d, flujo %s ⇒ %s' % (bz, 'aumenta' if var > 0 else 'disminuye', esperado), ('antihoraria' if ind > 0 else 'horaria') == esperado)
# varilla: corriente en la varilla = v × B
cierto('varilla v=+x, B sale: I hacia −y (abajo) [problema PAU 3]', list(cruz(x, z)) == [0, -1, 0])
cierto('varilla v=−x, B entra: I hacia −y (abajo) [q7]', list(cruz((-1, 0, 0), (0, 0, -1))) == [0, -1, 0])
cierto('varilla v=+x, B entra: I hacia +y (arriba, widget por defecto)', list(cruz(x, (0, 0, -1))) == [0, 1, 0])
# la fuerza sobre la varilla (I L × B) se opone a v: caso widget por defecto, I=+y, B=−z
cierto('F = I·L × B opuesta a v (I=+y, B=−z, v=+x)', list(cruz(y, (0, 0, -1))) == [-1, 0, 0])
# flujo y normal: ángulo plano-campo 30° ⇒ θ con la normal 60°
cierto('plano a 30° del campo ⇒ cos 60° = 1/2', sp.cos(pi / 3) == Q(1, 2))
# convención de fase: Φ = BS cos ωt ⇒ ε = −dΦ/dt = BSω sen ωt
t, Bf, Sf, w_ = symbols('t B S w', positive=True)
cierto('ε = −dΦ/dt = B·S·ω·sen ωt', sp.simplify(-diff(Bf * Sf * cos(w_ * t), t) - Bf * Sf * w_ * sin(w_ * t)) == 0)
cierto('Φ máximo ⇒ ε = 0 y ε máxima ⇒ Φ = 0', cos(0) == 1 and sin(0) == 0 and cos(pi / 2) == 0 and sin(pi / 2) == 1)
# valor eficaz de una senoide: raíz de la media del cuadrado en un periodo
tt = symbols('tt')
casi('ε_ef = ε₀/√2 (integral del cuadrado)', sqrt(sp.integrate(sin(tt) ** 2, (tt, 0, 2 * pi)) / (2 * pi)), 1 / sqrt(2), 1e-12)
# media de |ε| en un cuarto de vuelta: ΔΦ/(T/4) = 2ε₀/π
casi('media |ε| en T/4 = 2ε₀/π ≈ 0,637 ε₀', 1 / (pi / 2), 2 / pi, 1e-12)

# ------------------------------------------------------------------ ejercicios numéricos
comp('a1', Q(4, 10) * 5 * S(10) ** -3)
comp('a2', Q(5, 10) * Q(2, 100) * cos(pi / 3))
comp('a4', (Q(6, 100) - Q(2, 100)) / Q(2, 10))
comp('a5', 200 * 5 * S(10) ** -3 / Q(1, 10))
comp('a6', Q(3, 10) * Q(5, 10) * 4)
comp('a7', Q(3, 10) * Q(5, 10) * 4 / 2)
comp('a8', 100 * Q(2, 10) * Q(5, 100) * 100)
comp('a9', 2 * pi * 50)
comp('a10', 311 / sqrt(2))
comp('a11', 230 * Q(50, 1000))
comp('a12', 12 * 2 / S(220))
comp('a13', Q(5, 10) * 2 / Q(1, 10))
Sx = pi * Q(5, 100) ** 2
comp('p1', Q(8, 10) * Sx / Q(4, 10), 0); comp('p1', Q(8, 10) * Sx / Q(4, 10) / Q(1, 2), 1)
comp('p2', Q(5, 10) * Q(2, 10) * Q(3, 10) / Q(3, 10))
comp('p3', 50 * Q(4, 10) * Q(1, 100) * 100 * pi, 0); comp('p3', 50 * Q(4, 10) * Q(1, 100) * 100 * pi / sqrt(2), 1)
comp('p4', 20 * sin(100 * pi / 300))
comp('p5', 311 * sin(100 * pi * Q(25, 10000)))
comp('p6', Q(5, 10) * Q(4, 10) * 6, 0); comp('p6', Q(5, 10) * Q(4, 10) * 6 / 3, 1); comp('p6', Q(5, 10) * Q(5, 10) * Q(4, 10) * 6 / 3 * 0 + Q(5, 10) * (Q(5, 10) * Q(4, 10) * 6 / 3) * Q(4, 10), 2)
Ph = Q(5, 10) * t ** 2 - Q(2, 10) * t
comp('p8', (-diff(Ph, t)).subs(t, 2))
comp('p9', 60 * S(220) / 12)
comp('p10', 230 * Q(100, 2300), 0); comp('p10', 230 * Q(100, 2300) / 5, 1); comp('p10', 230 * Q(100, 2300) / 5 * 10 / 230, 2)
comp('p11', (S(10) ** 7 / S(10) ** 5) ** 2 * 5, 0); comp('p11', (S(10) ** 7 / S(10) ** 4) ** 2 * 5, 1)
Lp = MU0 * 1000 ** 2 * Q(10, 10000) / Q(1, 2)
comp('p12', Lp, 0); comp('p12', Lp * 3 / Q(1, 100), 1)
comp('p13', Q(1, 2) * Q(2, 10) * 9)
comp('p14', Q(6, 10) * Q(3, 100) / Q(5, 100))
comp('p15', 100 * Q(1, 100) * Q(5, 10))
comp('p16', Q(4, 10) / (Q(2, 10) * Q(5, 10)))
comp('p17', -(Q(4, 100) - 0) / 2, 0); comp('p17', -(Q(-2, 100) - Q(4, 100)) / 2, 1)
comp('q1', Q(4, 10) * Q(5, 10) * 5, 0); comp('q1', Q(4, 10) * Q(5, 10) * 5 / 2, 1); comp('q1', Q(4, 10) * Q(5, 10) * 5 / 2 * Q(4, 10) * Q(5, 10), 2); comp('q1', (Q(4, 10) * Q(5, 10) * 5) ** 2 / 2, 3)
wq = 3000 * 2 * pi / 60
Sq = Q(10, 100) * Q(20, 100)
comp('q2', wq, 0); comp('q2', 100 * Q(5, 10) * Sq * wq, 1); comp('q2', 100 * Q(5, 10) * Sq * wq * sin(wq * Q(1, 1000)), 2); comp('q2', 100 * Q(5, 10) * Sq * wq / sqrt(2), 3)
comp('q3', 20 * Q(8, 10) * Q(25, 10000) * (1 - cos(pi / 3)) / Q(1, 10))
Pq = Q(1, 10) * t ** 2 * Q(20, 100) ** 2
comp('q4', diff(Pq, t).subs(t, 3), 0); comp('q4', diff(Pq, t).subs(t, 3) / Q(2, 10), 1)
Iq = S(5) * 10 ** 6 / (200 * S(10) ** 3)
comp('q5', S(200) / 10, 0); comp('q5', Iq, 1); comp('q5', Iq ** 2 * 40, 2); comp('q5', Iq ** 2 * 40 / (5 * S(10) ** 6) * 100, 3)
comp('q6', Q(8, 10) * 5 / Q(2, 1000), 0); comp('q6', Q(1, 2) * Q(8, 10) * 25, 1)
comp('q8', Q(5, 100) * Q(98, 10) * Q(1, 10) / (Q(5, 10) ** 2 * Q(4, 10) ** 2))
casi('q8 con g = 9,81 dentro de la tolerancia', Q(5, 100) * Q(981, 100) * Q(1, 10) / (Q(5, 10) ** 2 * Q(4, 10) ** 2), EJ['q8']['check']['valor'], 0.005)
comp('q9', (pi / 6) / (100 * pi))
# q9 y p4: argumentos exactos
cierto('p4: 100π·(1/300) = π/3', sp.simplify(100 * pi * Q(1, 300) - pi / 3) == 0)
cierto('p5: 100π·2,5 ms = π/4 y sen = 1/√2', sp.simplify(100 * pi * Q(25, 10000) - pi / 4) == 0)
# teoría: problemas resueltos y ejemplos
def en(nombre, trozo):
    cierto('teoría contiene %s' % nombre, trozo in teoria)


# Ejemplo sección 1: 40 cm², 0,5 T, plano a 30° ⇒ 1,0e-3 Wb; perpendicular 2e-3 Wb
en('Φ a 30° del plano 1,0·10−3', '1,0·10−3 Wb'); casi('ej1 Φ(60°)', Q(5, 10) * Q(4, 1000) * cos(pi / 3), 1.0e-3, 1e-9)
en('Φ máx 2,0·10−3', '2,0·10−3 Wb'); casi('ej1 Φ máx', Q(5, 10) * Q(4, 1000), 2.0e-3, 1e-9)
casi('Tierra·puerta 1e-4 Wb', 5 * S(10) ** -5 * 2, 1e-4, 1e-9); en('1·10−4 Wb de la puerta', '1·10−4 Wb')
# Ejemplo sección 2: bobina de 50 espiras
dPhi = Q(6, 10) * 2 * S(10) ** -3
en('ΔΦ 1,2·10−3', '1,2·10−3 Wb'); casi('ΔΦ', dPhi, 1.2e-3, 1e-9)
en('ε 0,20 V', '0,20 V'); casi('ε bobina', 50 * dPhi / Q(3, 10), 0.2, 1e-9)
en('I 0,050 A', '0,050 A'); casi('I bobina', 50 * dPhi / Q(3, 10) / 4, 0.05, 1e-9)
en('Q 1,5·10−2 C', '1,5·10−2 C'); casi('Q = N·ΔΦ/R', 50 * dPhi / 4, 0.015, 1e-9); casi('Q = I·Δt', Q(5, 100) * Q(3, 10), 0.015, 1e-9)
# Ejemplo alterna: 100 cm², 50 Hz, 0,2 T
casi('ej4 ε0 = 0,628 V', Q(2, 10) * Q(1, 100) * 100 * pi, 0.628, 0.001); en('ε₀ 0,628 V', '0,628 V')
casi('ej4 media T/4 = 0,40 V', Q(2, 1000) / Q(5, 1000), 0.40, 1e-9); en('0,40 V', '0,40 V')
casi('ej4 eficaz 0,444 V', Q(2, 10) * Q(1, 100) * 100 * pi / sqrt(2), 0.444, 0.002); en('0,444 V', '0,444 V')
casi('ej4: 2ε₀/π = 0,40', 2 * Q(2, 10) * Q(1, 100) * 100 * pi / pi, 0.40, 1e-9)
casi('311 = 220·√2', 220 * sqrt(2), 311, 0.001); en('311 V', '311 V')
casi('la corriente se anula 100 veces por segundo (2 por periodo de 50 Hz)', 2 * 50, 100, 1e-12)
# Línea: 2 MW, 10 Ω
casi('línea 20 kV: I = 100 A', S(2) * 10 ** 6 / (2 * S(10) ** 4), 100, 1e-9); casi('línea 20 kV: pérdida 1,0e5 W (5 %)', 100 ** 2 * 10, 1e5, 1e-9)
casi('línea 20 kV: 5 %', 1e5 / 2e6 * 100, 5, 1e-9)
casi('línea 200 kV: I = 10 A, pérdida 1,0e3 W', 10 ** 2 * 10, 1e3, 1e-9); casi('línea 200 kV: 0,05 %', 1e3 / 2e6 * 100, 0.05, 1e-9)
en('1,0·105 W', '1,0·105 W'); en('1,0·103 W', '1,0·103 W'); en('0,05 %', '0,05 %')
casi('pérdidas ÷100 al subir V ×10', (100 ** 2 * 10) / (10 ** 2 * 10), 100, 1e-12)
# Autoinducción: N=500, S=20 cm², l=0,25
Lx = MU0 * 500 ** 2 * Q(2, 1000) / Q(25, 100)
en('L 2,51·10−3 H', '2,51·10−3 H'); casi('L solenoide', Lx, 2.51e-3, 0.002)
en('ε 0,503 V', '0,503 V'); casi('ε_L', Lx * 4 / Q(2, 100), 0.503, 0.002)
en('E 2,01·10−2 J', '2,01·10−2 J'); casi('E = ½LI²', Q(1, 2) * Lx * 16, 2.01e-2, 0.002)
en('101 V al abrir en 0,1 ms', '101 V'); casi('ε_L con Δt = 0,1 ms', Lx * 4 / S(10) ** -4, 101, 0.005)
# PAU 1
casi('PAU1 S = 7,85e-3', Sx, 7.85e-3, 0.001); en('S 7,85·10−3', '7,85·10−3 m2')
casi('PAU1 B(2 s) = 0,80 T', Q(2, 10) * 4, 0.8, 1e-9)
casi('PAU1 Φ = 6,28e-3', Q(8, 10) * Sx, 6.28e-3, 0.001); en('Φ 6,28·10−3', '6,28·10−3 Wb')
Pp = 10 * Q(2, 10) * t ** 2 * Sx
casi('PAU1 ε(2 s) = 6,28e-2 V', diff(Pp, t).subs(t, 2), 6.28e-2, 0.001); en('ε 6,28·10−2', '6,28·10−2 V')
casi('PAU1 I = 3,14e-2 A', diff(Pp, t).subs(t, 2) / 2, 3.14e-2, 0.001); en('I 3,14·10−2', '3,14·10−2 A')
# PAU 2
Sb = Q(10, 100) * Q(5, 100)
e0b = 200 * Q(2, 10) * Sb * 100 * pi
casi('PAU2 ε₀ = 62,8 V', e0b, 62.8, 0.001); en('ε₀ 62,8 V', '62,8 V')
casi('PAU2 ε_ef = 44,4 V', e0b / sqrt(2), 44.4, 0.001); en('ε_ef 44,4', '44,4 V')
casi('PAU2 ε(1 ms) = 19,4 V', e0b * sin(100 * pi * Q(1, 1000)), 19.4, 0.002); en('ε 19,4 V', '19,4 V')
casi('PAU2 18° = π/10', 100 * pi * Q(1, 1000) * 180 / pi, 18, 1e-9)
casi('PAU2 T/4 = 5,0 ms', Q(1, 4 * 50), 5.0e-3, 1e-9); en('5,0 ms', '5,0 ms')
# PAU 3
casi('PAU3 ε = 1,2 V', Q(5, 10) * Q(4, 10) * 6, 1.2, 1e-9); casi('PAU3 I = 0,60 A', Q(12, 10) / 2, 0.6, 1e-9)
casi('PAU3 F = 0,12 N', Q(5, 10) * Q(6, 10) * Q(4, 10), 0.12, 1e-9); en('0,12 N', '0,12 N')
casi('PAU3 P = 0,72 W (εI y Fv y I²R)', Q(12, 10) * Q(6, 10), 0.72, 1e-9); casi('PAU3 F·v', Q(12, 100) * 6, 0.72, 1e-9); casi('PAU3 I²R', Q(36, 100) * 2, 0.72, 1e-9)
en('0,72 W', '0,72 W')
# transformador: cargador 230→5 no se cita; cociente de espiras
casi('transformador: V₂/V₁ coherente con N₂/N₁ (230, 1000→50)', 230 * Q(50, 1000), 11.5, 1e-9)

# ------------------------------------------------------------------ una única respuesta correcta por ejercicio
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            cierto('%s: opción ok en rango y sin duplicados' % e['id'], 0 <= c['ok'] < len(c['opciones']) and len(set(c['opciones'])) == len(c['opciones']))
        elif c['tipo'] == 'num':
            cierto('%s: num con valor finito y unidad (salvo adimensional)' % e['id'], c['valor'] == c['valor'] and (bool(c.get('unidad')) or e['id'] == 'q5'))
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
casi('error de quiz: 311/√2 ≈ 220', 311 / sqrt(2), 220, 0.005)
casi('error de quiz: ω = 2π·50 = 314', 2 * pi * 50, 314, 0.002)
cierto('tarjeta: 220 V eficaces ⇒ 311 V de pico', abs(220 * 2 ** 0.5 - 311) < 1)

# ------------------------------------------------------------------ simuladores (lab_fis2_t4.js)
src = open('ampliaciones/lab_fis2_t4.js', encoding='utf-8').read()
cierto('widget flujo: Φ = B·S·cos θ con S en cm²→m²', 'phi0 = st.B * s' in src and 'phi0 * Math.cos(th)' in src and 'st.S * 1e-4' in src)
cierto('widget lenz: B inducido = −s·t y antihoraria si sale', 'bi = -st.s * st.t' in src and 'ccw = bi > 0' in src)
cierto('widget faraday: ε = −ΔΦ/Δt por tramos de 2 s (flujo total N·Φ)', '-(f1 - f0) / 2' in src and '-(f3 - f1) / 2' in src and 'st.Bm * s * st.N' in src)
cierto('widget varilla: ε = B·L·v, I = ε/R, F = B·I·L, P = ε·I y sentido v×B', 'e = st.B * st.L * st.v' in src and 'I = e / st.R' in src and 'F = st.B * I * st.L' in src and 'P = e * I' in src and 'up = -st.sv * st.bz > 0' in src)
cierto('widget alternador: ε₀ = N·B·S·ω, ω = 2πf, ε_ef = ε₀/√2', 'e0 = st.N * st.B * s * w' in src and 'w = 2 * PI * st.f' in src and 'e0 / Math.SQRT2' in src and 'e0 * Math.sin(th)' in src)
cierto('widget transformador: V₂ = V₁·N₂/N₁, I₁ = I₂·N₂/N₁', 'V2 = st.V1 * r' in src and 'r = st.N2 / st.N1' in src and 'I1 = I2 * r' in src and 'I2 = V2 / st.R' in src)
cierto('widget línea: I = P/V, pérdida = I²R', 'I = P / V' in src and 'pl = I * I * st.R' in src)
cierto('widget autoinducción: τ = L/R, I(t), ε_L = −L dI/dt, E = ½LI²', 'tau = st.L / st.R' in src and 'I0 * (1 - Math.exp(-x))' in src and '-st.V * Math.exp(-x)' in src and '0.5 * st.L * I0 * I0' in src)
# valores por defecto de cada widget recalculados aquí (los comprueba también e2e_fisica2_t4.js en el navegador)
casi('flujo por defecto: B = 0,5 T, S = 200 cm², θ = 0° ⇒ 0,01 Wb', Q(5, 10) * Q(200, 10000), 0.01, 1e-9)
casi('faraday por defecto: N=1, S=200 cm², Bm=0,5: ΔΦ = 0,01 Wb; ε = −0,005 V', -Q(5, 10) * Q(200, 10000) / 2, -0.005, 1e-9)
casi('faraday por defecto: tramo 4–6 s (B3 = 0): ε = +0,005 V', Q(5, 10) * Q(200, 10000) / 2, 0.005, 1e-9)
casi('varilla por defecto: ε = 0,6 V', Q(5, 10) * Q(4, 10) * 3, 0.6, 1e-9); casi('varilla: I = 0,3 A', Q(6, 10) / 2, 0.3, 1e-9)
casi('varilla: F = 0,06 N', Q(5, 10) * Q(3, 10) * Q(4, 10), 0.06, 1e-9); casi('varilla: P = 0,18 W', Q(6, 10) * Q(3, 10), 0.18, 1e-9)
casi('alternador por defecto: ε₀ = 100·0,2·0,01·100π = 62,83 V', 100 * Q(2, 10) * Q(1, 100) * 100 * pi, 62.83, 0.001)
casi('alternador por defecto: ε_ef = 44,43 V', 100 * Q(2, 10) * Q(1, 100) * 100 * pi / sqrt(2), 44.43, 0.001)
casi('alternador por defecto: Φ₀ = 0,2 Wb·', 100 * Q(2, 10) * Q(1, 100), 0.2, 1e-9)
casi('transformador por defecto: V₂ = 22 V, I₂ = 2,2 A, I₁ = 0,22 A, P = 48,4 W', 220 * Q(100, 1000), 22, 1e-9)
casi('transformador por defecto: I₂', 22 / S(10), 2.2, 1e-9); casi('transformador por defecto: I₁', Q(22, 10) * Q(1, 10), 0.22, 1e-9); casi('transformador por defecto: P', 22 * Q(22, 10), 48.4, 1e-9)
casi('línea por defecto: 10 MW, 100 kV, 5 Ω ⇒ I = 100 A, pérdida 50 kW (0,5 %)', (S(10) ** 7 / S(10) ** 5) ** 2 * 5, 5e4, 1e-9)
casi('línea: 0,5 %', 5e4 / 1e7 * 100, 0.5, 1e-9)
casi('autoinducción por defecto: τ = 0,2 s, I final 1,2 A, E = ½·2·1,44 = 1,44 J', Q(2) / 10, 0.2, 1e-9)
casi('autoinducción: I final = 12/10', S(12) / 10, 1.2, 1e-9); casi('autoinducción: energía', Q(1, 2) * 2 * Q(12, 10) ** 2, 1.44, 1e-9)

# ------------------------------------------------------------------ ficha de un vistazo coherente con la teoría
def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, trozo in vz_txt and trozo in teoria)


vz_en_teoria('Φ = B·S·cos θ', 'B·S·cos θ'); vz_en_teoria('ε = −N·dΦ/dt', '−N·dΦ/dt'); vz_en_teoria('ε = B·L·v', 'B·L·v')
vz_en_teoria('F = B·I·L', 'B·I·L'); vz_en_teoria('ε₀ = N·B·S·ω', 'N·B·S·ω'); vz_en_teoria('ε₀/√2', '0/√2')
vz_en_teoria('V₂/V₁ = N₂/N₁', 'V2/V1 = N2/N1'); vz_en_teoria('ε = −L·ΔI/Δt', 'L·ΔI/Δt'); vz_en_teoria('E = ½·L·I²', '½·L·I2')
vz_en_teoria('L = μ₀N²S/ℓ', 'μ0N2S/ℓ'); vz_en_teoria('4π·10−7', '4π·10−7'); vz_en_teoria('1 Wb = 1 T·m²', '1 Wb = 1 T·m2')
cierto('ficha: Faraday 1831, Lenz 1834, Maxwell 1865', all(a in vz_txt for a in ('1831', '1834', '1865')))
cierto('ficha: 10 palabras clave y 6 bloques', len(vz['claves']) == 10 and len(vz['bloques']) == 6)
cierto('ficha: tabla de Lenz coincide con la teoría (aumenta ⇒ contrario; disminuye ⇒ igual)', 'contrario al externo' in vz_txt and 'igual al externo' in vz_txt and 'contrario' in teoria)
cierto('ficha: Φ máx ⇒ ε = 0 y B ∥ espira ⇒ Φ = 0, ε máx. (coherente con el cálculo)', 'Φ máx. · ε = 0' in vz_txt and 'Φ = 0 · ε máx.' in vz_txt)
cierto('ficha: ε_ef = ε₀/√2 ⇒ 220 V ↔ 311 V', '311' in teoria and 'ε0/√2' in vz_txt)
cierto('ficha: elevador N₂ > N₁ ⇒ V₂ > V₁, I₂ < I₁', 'N2 &gt; N1' in vz_txt and 'V2 &gt; V1, I2 &lt; I1' in vz_txt)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
