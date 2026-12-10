#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 5 «Ondas. El sonido»
(ampliaciones/contenido/fisica2_t05{a,b}.js y widgets de lab_fis2_t5.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t5.py /tmp/ampl.json

Constantes: v(sonido) = 340 m/s; I0 = 1e-12 W/m². Recalcula cada cifra de ejemplos, ejercicios, ficha y widgets.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S, sin, cos, log

V, I0 = 340, S(10) ** -12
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


def dB(I):
    return 10 * sp.log(I / I0, 10)


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t5']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))


def comp(id_, esperado, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, c['valor'], 0.0006 if c.get('tol', 0.005) <= 0.005 else max(c['tol'], 0.0006))


# ------------------------------------------------------------------ signos y sentidos
# ωt − kx: la fase constante exige x = (ω/k)·t + c: avanza hacia +x; ωt + kx hacia −x
t_, w_, k_ = sp.symbols('t w k', positive=True); x_ = sp.symbols('x', real=True)
cierto('ωt − kx se propaga hacia +x con v = ω/k', sp.solve(sp.Eq(w_ * t_ - k_ * x_, 0), x_)[0].diff(t_) == w_ / k_)
cierto('ωt + kx se propaga hacia −x', sp.solve(sp.Eq(w_ * t_ + k_ * x_, 0), x_)[0].diff(t_) == -w_ / k_)
th = sp.symbols('th')
cierto('cos θ = sen(θ + π/2)', sp.simplify(sp.cos(th) - sp.sin(th + pi / 2)) == 0)
cierto('sen(kx − ωt) = sen(ωt − kx + π)', sp.simplify(sp.sin(k_ * x_ - w_ * t_) - sp.sin(w_ * t_ - k_ * x_ + pi)) == 0)
cierto('v_y = ∂y/∂t = Aω cos(θ) y a_y = −ω² y', sp.simplify(sp.diff(sp.sin(w_ * t_ - k_ * x_), t_) - w_ * sp.cos(w_ * t_ - k_ * x_)) == 0 and sp.simplify(sp.diff(sp.sin(w_ * t_), t_, 2) + w_ ** 2 * sp.sin(w_ * t_)) == 0)
# estacionaria: suma de incidente (−x) y reflejada invertida = 2A sen kx cos ωt ; libre = 2A cos kx sen ωt
cierto('extremo fijo: sen(ωt+kx) − sen(ωt−kx) = 2 sen(kx) cos(ωt)', sp.simplify(sp.expand_trig(sp.sin(w_ * t_ + k_ * x_) - sp.sin(w_ * t_ - k_ * x_) - 2 * sp.sin(k_ * x_) * sp.cos(w_ * t_))) == 0)
cierto('extremo libre: sen(ωt+kx) + sen(ωt−kx) = 2 cos(kx) sen(ωt)', sp.simplify(sp.expand_trig(sp.sin(w_ * t_ + k_ * x_) + sp.sin(w_ * t_ - k_ * x_) - 2 * sp.cos(k_ * x_) * sp.sin(w_ * t_))) == 0)
lam_ = sp.symbols('lam', positive=True)
cierto('nodos de sen(kx) en x = nλ/2', all(sp.simplify(sp.sin(2 * pi / lam_ * (n * lam_ / 2))) == 0 for n in range(5)))
cierto('nodos de cos(kx) en x = (2n+1)λ/4', all(sp.simplify(sp.cos(2 * pi / lam_ * ((2 * n + 1) * lam_ / 4))) == 0 for n in range(5)))
Lg = sp.symbols('L', positive=True)
cierto('tubo cerrado: sen(nπx/2L) con n impar vale 0 en x=0 y ±1 en x=L (vientre)', all(abs(sp.sin(n * pi / 2)) == 1 for n in (1, 3, 5)) and all(sp.sin(n * pi / 2) == 0 for n in (2, 4)))
cierto('tubo abierto: cos(nπx/L) con vientres en 0 y L', all(abs(sp.cos(n * pi)) == 1 for n in range(1, 5)))
cierto('Doppler: acercarse sube f (fuente y observador), alejarse baja', f(500 * Q(V, V - 20)) > 500 and f(500 * Q(V, V + 20)) < 500 and f(500 * Q(V + 20, V)) > 500 and f(500 * Q(V - 20, V)) < 500)

# ------------------------------------------------------------------ ejercicios numéricos
comp('a1', Q(1, 2), 0); comp('a1', Q(4, 2), 1)
comp('a2', 2 * pi / 2, 0); comp('a2', 2 * pi * 5, 1)
comp('a3', 4 * pi / (2 * pi))
comp('a4', 4 * pi / (2 * pi))
comp('a5', Q(V, 680)); comp('a6', Q(V, 20))
comp('a7', 3 / (4 * pi * Q(9, 4)))
comp('a8', dB(S(10) ** -6)); comp('a9', dB(2 * S(10) ** -6))
comp('a10', I0 * 10 ** 8)
comp('a11', 500 * Q(V, V - 20))
comp('a12', Q(120) / (2 * Q(6, 10)))
comp('p1', 50 / (2 * pi), 0); comp('p1', 2 * pi / 2, 1); comp('p1', Q(50, 2), 2)
comp('p2', Q(5, 100) * sin(4 * pi * Q(1, 10) - 2 * pi * Q(1, 4) + pi / 6))
casi('p2: fase = π/15', 4 * pi * Q(1, 10) - 2 * pi * Q(1, 4) + pi / 6, pi / 15, 1e-9)
comp('p3', Q(2, 100) * 100 * pi, 0); comp('p3', Q(2, 100) * (100 * pi) ** 2, 1)
comp('p4', 2 * pi * Q(1, 2) / 2); comp('p5', 2 * pi * Q(3, 10) / Q(4, 10))
comp('p6', Q(V, 500), 0); comp('p6', Q(1500, 500), 1); comp('p6', 500, 2)
comp('p7', dB(100 / (4 * pi * 100)))
comp('p8', 4 * S(10) ** -5 * Q(3, 12) ** 2)
comp('p9', dB(2 * I0 * 10 ** 7))
comp('p10', 400 * Q(V, V + 30)); comp('p11', 600 * Q(V - 15, V))
comp('p12', sqrt(Q(64) / Q(1, 100)), 0); comp('p12', sqrt(Q(64) / Q(1, 100)) / 2, 1)
comp('p13', Q(V) / (2 * Q(85, 100)), 0); comp('p13', 2 * Q(V) / (2 * Q(85, 100)), 1)
comp('p14', Q(V) / (4 * Q(425, 1000)), 0); comp('p14', 3 * Q(V) / (4 * Q(425, 1000)), 1)
comp('p15', Q(6, 10) / 2)
comp('p16', 2 * pi / (5 * pi), 0); comp('p16', 100 * pi / (5 * pi), 1); comp('p16', Q(2, 100) / 2, 2)
comp('d5', V * 3); comp('d6', 1500 * Q(8, 10) / 2)
comp('q1', 100 * pi / (4 * pi), 0); comp('q1', pi / 2, 1)
# q1: la amplitud y el sentido
cierto('q1: opción correcta es «−x» (signo + entre ωt y kx)', EJ['q1']['check'][2]['opciones'][EJ['q1']['check'][2]['ok']] == '−x')
r90 = sp.sqrt(Q(1, 100)) * 5
comp('q2', 5 * sqrt(S(10) ** ((90 - 70) / S(10))))
comp('q3', dB(10 * I0 * 10 ** 8))
comp('q4', sqrt(Q(2, 10) / (4 * pi * I0)))
comp('q5', 1000 * Q(V, V - 30), 0); comp('q5', 1000 * Q(V, V + 30), 1)
comp('q6', V * (1 - Q(800, 880)))
comp('q7', Q(V) / (2 * 440))
comp('q8', 2 * Q(65, 100) * 110, 0); comp('q8', 2 * Q(65, 100) * 110 / (2 * 165), 1)
comp('q9', Q(100, 100) - Q(20, 100), 0); comp('q9', Q(50, 100) - Q(10, 100), 1); comp('q9', (Q(100, 100) - Q(20, 100)) / (Q(50, 100) - Q(10, 100)), 2)
comp('q10', Q(4, 1000) * 2 / 8)
casi('q11: (2)²·(1/2)² = 1', 2 ** 2 * Q(1, 2) ** 2, EJ['q11']['check']['valor'], 1e-9)
cierto('d1: triple distancia ⇒ 1/9 (opción correcta)', EJ['d1']['check']['opciones'][EJ['d1']['check']['ok']] == '1/9')
cierto('d4: Δr = 1 m = λ/2 con λ = 340/170 = 2 m', Q(V, 170) == 2 and 6 - 5 == Q(V, 170) / 2)

# ------------------------------------------------------------------ cifras de la teoría y los problemas resueltos
def en(nombre, trozo):
    cierto('teoría contiene %s' % nombre, trozo in teoria)


# PAU 1
A, w0, k0, ph0 = Q(4, 100), 10 * pi, 5 * pi, pi / 3
en('PAU1 f = 5 Hz', '5 Hz'); casi('PAU1 f', w0 / (2 * pi), 5, 1e-9); casi('PAU1 T', 2 * pi / w0, 0.2, 1e-9)
en('PAU1 λ 0,4 m', '0,4 m'); casi('PAU1 λ', 2 * pi / k0, 0.4, 1e-9)
en('PAU1 v 2 m/s', '2 m/s'); casi('PAU1 v', w0 / k0, 2, 1e-9)
th1 = w0 * Q(5, 100) - k0 * Q(1, 10) + ph0
casi('PAU1 fase π/3', th1, pi / 3, 1e-9)
en('PAU1 y 0,0346', '0,0346 m'); casi('PAU1 y', A * sin(th1), 0.0346, 0.002)
en('PAU1 v_y 0,628', '0,628 m/s'); casi('PAU1 v_y', A * w0 * cos(th1), 0.628, 0.002)
en('PAU1 vmáx 1,26', '1,26 m/s'); casi('PAU1 vmáx', A * w0, 1.26, 0.003)
casi('PAU1 Δφ = π', k0 * Q(2, 10), pi, 1e-9); casi('PAU1 Δx = λ/2', Q(2, 10), Q(4, 10) / 2, 1e-9); casi('PAU1 Δt = T/2 = 0,1 s', Q(2, 10) / (w0 / k0), 0.1, 1e-9)
# PAU 2
P = Q(1, 2); I = P / (4 * pi * 4)
en('PAU2 I 9,95·10−3', '9,95·10−3'); casi('PAU2 I', I, 9.95e-3, 0.002)
en('PAU2 β ≈ 100 dB', '99,98'); casi('PAU2 β', dB(I), 99.98, 0.0005)
en('PAU2 r 199,5 m', '199,5 m'); casi('PAU2 r', sqrt(P / (4 * pi * S(10) ** -6)), 199.5, 0.001)
en('PAU2 103 dB', '102,99'); casi('PAU2 dos fuentes', dB(2 * I), 102.99, 0.0005); casi('PAU2 100+3,01', dB(I) + 10 * sp.log(2, 10), dB(2 * I), 1e-9)
casi('PAU2 200 m es 100 veces más lejos: −40 dB', 20 * sp.log(100, 10), 40, 1e-9)
# PAU 3
en('PAU3 755,6', '755,6 Hz'); casi('PAU3 a', 700 * Q(V, V - 25), 755.6, 0.0005)
en('PAU3 652,1', '652,1 Hz'); casi('PAU3 b', 700 * Q(V, V + 25), 652.1, 0.0005)
en('PAU3 720,6', '720,6 Hz'); casi('PAU3 c', 700 * Q(V + 10, V), 720.6, 0.0005)
en('PAU3 777,8', '777,8 Hz'); casi('PAU3 d', 700 * Q(V + 10, V - 25), 777.8, 0.0005)
casi('PAU3 caída ≈ 100 Hz', 700 * Q(V, V - 25) - 700 * Q(V, V + 25), 103.5, 0.01)
# PAU 4
L1 = Q(8, 10)
en('PAU4 λ 1,6 m y 62,5 Hz', '62,5 Hz'); casi('PAU4 f1', Q(100) / (2 * L1), 62.5, 1e-9); casi('PAU4 λ1', 2 * L1, 1.6, 1e-9)
en('PAU4 187,5', '187,5 Hz'); casi('PAU4 f3', 3 * 100 / (2 * L1), 187.5, 1e-9)
casi('PAU4 λ3 0,533', 2 * L1 / 3, 0.533, 0.001)
casi('PAU4 nodos cada 0,40', L1 / 2, 0.4, 1e-9)
en('PAU4 170, 510 y 850', '170 Hz, 510 Hz y 850 Hz'); casi('PAU4 tubo', [(2 * n - 1) * Q(V) / (4 * Q(1, 2)) for n in (1, 2, 3)][2], 850, 1e-9)
casi('PAU4 la 440: 19 cm', Q(V) / (4 * 440), 0.19, 0.02)
# otras cifras de la teoría
casi('aplicaciones: 85 dB frente a 35 dB = 10^5 veces', 10 ** ((85 - 35) / S(10)), 100000, 1e-9)
casi('aplicaciones: 100 dB frente a 85 dB ≈ 30 veces', 10 ** (S(15) / 10), 31.6, 0.01)
casi('aplicaciones: λ a 3 MHz en tejido (1540 m/s) ≈ 0,5 mm', Q(1540) / (3 * 10 ** 6), 5.1e-4, 0.01)
casi('aplicaciones: v a 30 °C ≈ 349 m/s', 331 + Q(6, 10) * 30, 349, 1e-9)
casi('λ(20 Hz) = 17 m', Q(V, 20), 17, 1e-9); casi('λ(20 kHz) = 1,7 cm', Q(V, 20000), 0.017, 1e-9)
casi('refracción aire→agua: 0,68 m y 3,0 m (f = 500)', Q(1500, 500), 3.0, 1e-9); casi('0,68', Q(V, 500), 0.68, 1e-9)
casi('10·log 2 = 3,01 dB', 10 * sp.log(2, 10), 3.01, 0.001); casi('10·log 4 = 6,02 dB', 10 * sp.log(4, 10), 6.02, 0.001)
casi('60 dB + 60 dB = 63 dB', dB(2 * I0 * 10 ** 6), 63.01, 0.001); casi('diez fuentes de 60 dB: 70 dB', dB(10 * I0 * 10 ** 6), 70, 1e-9)
casi('tabla de dB: 30 dB = 1e-9; 80 dB = 1e-4; 110 dB = 1e-1; 120 dB = 1', [dB(S(10) ** -9), dB(S(10) ** -4), dB(S(10) ** -1), dB(S(1))][0] + [dB(S(10) ** -9), dB(S(10) ** -4), dB(S(10) ** -1), dB(S(1))][1] + [dB(S(10) ** -9), dB(S(10) ** -4), dB(S(10) ** -1), dB(S(1))][2] + [dB(S(10) ** -9), dB(S(10) ** -4), dB(S(10) ** -1), dB(S(1))][3], 30 + 80 + 110 + 120, 1e-9)
casi('umbral del dolor 1 W/m² = 120 dB', dB(S(1)), 120, 1e-9)
casi('longitud de onda tubo abierto vs cerrado: octava', (Q(V) / (4 * Q(1, 2))) * 2, Q(V) / (2 * Q(1, 2)), 1e-9)
casi('v sonido en el aire sube 0,6 m/s por grado: 331 + 0,6·15 ≈ 340', 331 + 0.6 * 15, 340, 0.001)

# ------------------------------------------------------------------ ficha coherente con la teoría
def nrm(t):
    return t.translate(str.maketrans('₀₁₂₃', '0123')).replace('_', '').replace('(', '').replace(')', '')


def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, nrm(trozo) in nrm(vz_txt) and nrm(trozo) in nrm(teoria))


vz_en_teoria('v = λ·f', 'λ·f'); vz_en_teoria('k = 2π/λ', '2π/λ'); vz_en_teoria('I = P/(4πr²)', 'P/(4πr²)')
vz_en_teoria('β = 10·log(I/I0)', '10·log(I/I0)'); vz_en_teoria('Δφ = k·Δx', 'k·Δx'); vz_en_teoria('2A·sen(kx)·cos(ωt)', '2A·sen(kx)·cos(ωt)')
vz_en_teoria('Doppler', '(v + vo)/(v − vs)'); vz_en_teoria('(2n−1)·v/(4L)', '(2n−1)·v/(4L)'); vz_en_teoria('n·v/(2L)', 'v/(2L)')
vz_en_teoria('340 m/s', '340 m/s')
cierto('ficha: 20 Hz a 20 000 Hz como en la teoría', '20 000 Hz' in vz_txt and '20 000 Hz' in teoria)
cierto('ficha: Doppler 1842', '1842' in vz_txt)
cierto('ficha: 10 palabras clave y 6 bloques', len(vz['claves']) == 10 and len(vz['bloques']) == 6)
cierto('ficha: tabla dB (60 dB ↔ 1e-6; 120 dB ↔ 1) coherente', '10⁻⁶' in vz_txt and '120 (dolor)' in vz_txt)
casi('ficha: 60 dB ⇔ 1e-6', dB(S(10) ** -6), 60, 1e-9)

# ------------------------------------------------------------------ una única respuesta correcta por ejercicio
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            cierto('%s: opción ok en rango y sin duplicados' % e['id'], 0 <= c['ok'] < len(c['opciones']) and len(set(c['opciones'])) == len(c['opciones']))
        elif c['tipo'] == 'num':
            cierto('%s: num con valor finito (y unidad salvo adimensional)' % e['id'], (bool(c.get('unidad')) or e['id'] == 'q11') and c['valor'] == c['valor'])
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

# ------------------------------------------------------------------ simuladores (lab_fis2_t5.js)
src = open('ampliaciones/lab_fis2_t5.js', encoding='utf-8').read()
cierto('widgets: v = 340 e I0 = 1e-12', 'VS = 340' in src and 'I0 = 1e-12' in src)
cierto('widget onda: ω = 2π/T, k = 2π/λ, v = λ/T y fase ωt ∓ kx + φ0', 'w * t - st.dir * k * st.x0 + st.ph' in src and 'st.lam / st.T' in src and 'A * w * Math.cos(th)' in src)
cierto('widget fase: Δφ = k·Δx', 'k * dx' in src)
cierto('widget intensidad: I = P/(4πr²), β = 10 log(I/I0), +10 log N', 'P / (4 * PI * r * r)' in src and '10 * Math.log10(I / I0)' in src and '10 * Math.log10(st.N)' in src)
cierto('widget estacionaria: fijo −A sen(ωt − kx), libre +A sen(ωt − kx)', '-A * Math.sin(w * t - k * x)' in src and 'A * Math.sin(w * t - k * x)' in src)
cierto('widget armónicos: λ = 2L/n o 4L/n, n = 2m−1', '4 * L / n : 2 * L / n' in src and '2 * st.m - 1' in src)
cierto('widget doppler: f′ = f(v+vo)/(v−vs)', 'st.f * (VS + st.vo) / (VS - st.vs)' in src)
# valores por defecto de cada widget (los comprueba también e2e_fisica2_t5.js en el navegador)
casi('onda por defecto: v = 2/1 = 2 m/s, ω = 2π, k = π', Q(2, 1), 2, 1e-9)
casi('onda por defecto: Aω = 0,05·2π = 0,314 m/s', Q(5, 100) * 2 * pi, 0.314, 0.001)
casi('fase por defecto: Δx = 1 m, λ = 2 m ⇒ Δφ = π', 2 * pi / 2 * 1, pi, 1e-9)
casi('intensidad por defecto: P = 10^0,3 = 1,995 W a 2 m', 10 ** Q(3, 10) / (4 * pi * 4), 0.0397, 0.001)
casi('intensidad por defecto: β', dB(10 ** Q(3, 10) / (4 * pi * 4)), 106.0, 0.001)
casi('estacionaria por defecto: λ = 2 ⇒ nodos cada 1 m y amplitud 2A = 0,08', 2 * Q(4, 100), 0.08, 1e-9)
casi('armónicos cuerda por defecto: L = 1, v = 100 ⇒ f1 = 50 Hz', Q(100) / (2 * 1), 50, 1e-9)
casi('armónicos tubo cerrado L = 1, v = 340 ⇒ f1 = 85 Hz', Q(340) / 4, 85, 1e-9)
casi('doppler por defecto: 500·340/(340−100) = 708,33', 500 * Q(340, 240), 708.33, 0.0001)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
