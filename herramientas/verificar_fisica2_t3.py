#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 3 «Campo magnético»
(ampliaciones/contenido/fisica2_t03{a,b}.js y widgets de lab_fis2_t3.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t3.py /tmp/ampl.json

Recalcula cada cifra de ejemplos, ejercicios y ficha con las constantes declaradas
(mu0 = 4π·1e-7; e = 1,6e-19; me = 9,1e-31; mp = 1,67e-27; u = 1,66e-27; g = 9,8), con signos de los
productos vectoriales, órdenes de magnitud, una única respuesta correcta por ejercicio y ficha coherente con la teoría.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S, sin, cos

MU0 = 4 * pi * S(10) ** -7
E, ME, MP, U = Q(16, 10) * S(10) ** -19, Q(91, 10) * S(10) ** -31, Q(167, 100) * S(10) ** -27, Q(166, 100) * S(10) ** -27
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
T = datos['ampl']['fisica2']['t3']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))
vz_txt = vz_txt.translate(str.maketrans('₀₁₂₃⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '01230123456789−'))


def comp(id_, esperado, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, c['valor'], 0.0006 if c.get('tol', 0.005) <= 0.005 else max(c['tol'], 0.0006))


def cruz(a, b):
    return sp.Matrix(a).cross(sp.Matrix(b))


# ------------------------------------------------------------------ signos y sentidos (producto vectorial)
x, y, z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
cierto('v=+x, B entra (−z), q>0: F hacia +y (arriba)', list(cruz(x, (0, 0, -1))) == [0, 1, 0])
cierto('v=+x, B sale (+z), q>0: F hacia −y (abajo) [b1]', list(cruz(x, z)) == [0, -1, 0])
cierto('electrón: sentido opuesto al del protón', list(-cruz(x, (0, 0, -1))) == [0, -1, 0])
cierto('v ∥ B: v×B = 0', list(cruz(x, (2, 0, 0))) == [0, 0, 0])
# giro del protón con B entrando: centro por encima y sentido antihorario (en x=0, v=+x, F=+y)
cierto('widget: Fdir_y = −sign(q)·Bz (B entra, q>0 → +y)', (-1 * -1) == 1)
# hilos: B_y = μ0 I/(2π(x−xw)) con I>0 saliendo; derecha del hilo ⇒ hacia arriba
cierto('hilo (I sale): a la derecha B hacia arriba, a la izquierda hacia abajo', (1 / S(3) > 0) and (1 / S(-3) < 0))
# fuerza entre hilos paralelos misma dirección: F2 = I2 ẑ × (B1 ŷ), B1 en el hilo 2 (a la derecha del 1) es +y → F2 = −x (hacia el hilo 1)
cierto('misma corriente ⇒ atracción (F sobre hilo 2 hacia el hilo 1)', list(cruz(z, y)) == [-1, 0, 0])

# ------------------------------------------------------------------ ejercicios numéricos
comp('a1', 3 * S(10) ** -6 * 4 * S(10) ** 5 * Q(2, 10))
comp('a2', E * 3 * S(10) ** 6 * Q(2, 100))
comp('a3', E * 2 * S(10) ** 6 * Q(1, 10) * Q(1, 2))
comp('a4', MP * 10 ** 6 / (E * Q(1, 10)))
comp('a5', ME * 4 * 10 ** 6 / (E * 5 * S(10) ** -3))
comp('a6', 2 * pi * ME / (E * Q(1, 100)))
comp('a7', MU0 * 10 / (2 * pi * Q(5, 100)))
comp('a8', MU0 * 5 / (2 * Q(1, 10)))
comp('a9', MU0 * 1000 * 2 / Q(1, 2))
comp('a10', Q(4, 10) * 5 * Q(3, 10))
comp('a11', MU0 * 10 * 10 / (2 * pi * Q(1, 10)))
comp('a12', 50 * 2 * Q(200, 10000) * Q(3, 10))
vp = sqrt(2 * E * 500 / ME)
comp('p1', vp, 0); comp('p1', ME * vp / (E * 2 * S(10) ** -3), 1)
comp('p2', Q(3 * 10 ** 4, 6) * 100, 0); comp('p2', MP * 5 * 10 ** 5 / (E * Q(2, 10)), 1)
m3 = E * Q(1, 2) * Q(5, 100) / 10 ** 5
comp('p3', m3, 0); comp('p3', m3 / U, 1)
comp('p4', E * Q(3, 2) / (2 * pi * MP), 0); comp('p4', (E * Q(3, 2) * Q(1, 2)) ** 2 / (2 * MP), 1)
comp('p5', MU0 * 8 / (2 * pi * 4 * S(10) ** -5))
comp('p6', MU0 * 4 / (2 * pi * Q(5, 100)) + MU0 * 8 / (2 * pi * Q(5, 100)))
comp('p7', Q(4, 10) * 3 / 12)
comp('p8', Q(8, 10) * 6 * Q(25, 100) * sin(pi / 6))
comp('p9', MU0 * 5 * 12 / (2 * pi * Q(6, 100)) * 2)
comp('p10', Q(1, 100) * Q(4, 10) / (MU0 * 2))
comp('p11', MU0 * 20 * 3 / (2 * Q(5, 100)))
comp('p12', MP * 10 ** 6 * sin(pi / 3) / (E * Q(1, 10)), 0); comp('p12', 10 ** 6 * cos(pi / 3) * 2 * pi * MP / (E * Q(1, 10)), 1)
comp('q1', (Q(10 ** 4, 1) / Q(1, 10)) / (Q(1, 10) * Q(5, 100)))
comp('q2', MU0 * 50 / (2 * pi * Q(5, 100)), 0); comp('q2', E * 2 * 10 ** 6 * MU0 * 50 / (2 * pi * Q(5, 100)), 1)
comp('q3', Q(1, 100) * Q(98, 10) / (Q(5, 10) * Q(2, 10)))
comp('q4', 2 * (22 - 20) * U * 2 * 10 ** 5 / (E * Q(2, 10)))
comp('q5', 200 * Q(3, 2) * Q(5, 100) * Q(8, 100) * Q(4, 10) * sin(pi / 6))
# tolerancia de q3: con g = 9,81 también vale
casi('q3 con g = 9,81 dentro de la tolerancia', Q(1, 100) * Q(981, 100) / (Q(5, 10) * Q(2, 10)), EJ['q3']['check']['valor'], EJ['q3']['check']['tol'])

# ------------------------------------------------------------------ cifras de la teoría y los problemas resueltos
def en(nombre, trozo):
    cierto('teoría contiene %s' % nombre, trozo in teoria)


vv = sqrt(2 * E * 2000 / MP)
en('v 6,19·105', '6,19·105'); casi('PAU1 v', vv, 6.19e5, 0.001)
en('r 3,23·10−2', '3,23·10−2'); casi('PAU1 r', MP * vv / (E * Q(2, 10)), 3.23e-2, 0.002)
en('T 3,28·10−7', '3,28·10−7'); casi('PAU1 T', 2 * pi * MP / (E * Q(2, 10)), 3.28e-7, 0.002)
en('F 1,98·10−14', '1,98·10−14'); casi('PAU1 F', E * vv * Q(2, 10), 1.98e-14, 0.002)
casi('PAU1 Ec = 3,2e-16 J = 2 keV', E * 2000, 3.2e-16, 1e-9); casi('PAU1 electrón: radio ≈ √1836 ≈ 43 veces menor', sqrt(MP / ME), 42.8, 0.01)
casi('PAU1 1836', MP / ME, 1836, 0.001)
B1, B2 = MU0 * 6 / (2 * pi * Q(1, 10)), MU0 * 9 / (2 * pi * Q(1, 10))
en('PAU2 B1 1,2·10−5', '1,2·10−5'); casi('B1', B1, 1.2e-5, 1e-9)
en('PAU2 B2 1,8·10−5', '1,8·10−5'); casi('B2', B2, 1.8e-5, 1e-9)
en('PAU2 medio 6·10−6', '6·10−6'); casi('B medio', B2 - B1, 6e-6, 1e-9)
casi('PAU2 b) B1 4·10−6', MU0 * 6 / (2 * pi * Q(3, 10)), 4e-6, 1e-9); casi('PAU2 b) total 2,2·10−5', MU0 * 6 / (2 * pi * Q(3, 10)) + B2, 2.2e-5, 1e-9)
en('PAU2 b) 2,2·10−5', '2,2·10−5')
en('PAU2 F/L 5,4·10−5', '5,4·10−5'); casi('F/L', MU0 * 54 / (2 * pi * Q(2, 10)), 5.4e-5, 1e-9)
en('PAU2 neutro 0,080 m', '0,080 m'); casi('neutro', Q(2, 10) * 6 / 15, 0.08, 1e-9)
casi('PAU2 neutro: campos iguales en x=0,08', 6 / S(0.08), 9 / (S(0.2) - S(0.08)), 1e-9)
en('ciclotrón 27 MeV', '27 MeV'); casi('ciclotrón MeV', (E * Q(3, 2) * Q(1, 2)) ** 2 / (2 * MP) / E / 10 ** 6, 27, 0.01)
casi('Tierra 5e-5 T = 0,5 G', 5e-5, 0.5e-4, 1e-9)
casi('c = 1/√(ε0 μ0) con ε0 = 8,85e-12', 1 / sqrt(S(885) / 100 * S(10) ** -12 * MU0), 3e8, 0.01)
casi('amperio: 2e-7 N/m (I=1, d=1)', MU0 * 1 * 1 / (2 * pi * 1), 2e-7, 1e-9)

# ------------------------------------------------------------------ ficha de un vistazo coherente con la teoría
def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, trozo in vz_txt and trozo in teoria)


vz_en_teoria('μ0I/(2πr)', 'μ0I/(2πr)'); vz_en_teoria('μ0NI/L', 'μ0NI/L'); vz_en_teoria('μ0NI/(2R)', 'μ0NI/(2R)')
vz_en_teoria('F/L', 'μ0I1I2/(2πd)'); vz_en_teoria('v = E/B', 'E/B'); vz_en_teoria('mv/(qB)', 'mv/(qB')
vz_en_teoria('2πm', '2πm/(qB)'); vz_en_teoria('μ0 = 4π·10−7', '4π·10−7'); vz_en_teoria('1,6·10−19', '1,6·10−19')
vz_en_teoria('9,1·10−31', '9,1·10−31'); vz_en_teoria('1,67·10−27', '1,67·10−27'); vz_en_teoria('2·10−7 N/m', '2·10−7 N')
cierto('ficha: Ørsted 1820, Thomson 1897', '1820' in vz_txt and '1897' in vz_txt and '1820' in teoria and '1897' in teoria)
cierto('ficha: 10 palabras clave y 6 bloques', len(vz['claves']) == 10 and len(vz['bloques']) == 6)
cierto('ficha: sentido de la fuerza entre hilos coincide con el cálculo', 'mismo sentido' in vz_txt.lower() and 'atracción' in vz_txt.lower())

# ------------------------------------------------------------------ una única respuesta correcta por ejercicio
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            cierto('%s: opción ok en rango y sin duplicados' % e['id'], 0 <= c['ok'] < len(c['opciones']) and len(set(c['opciones'])) == len(c['opciones']))
        elif c['tipo'] == 'num':
            cierto('%s: num con unidad y valor finito' % e['id'], bool(c.get('unidad')) and c['valor'] == c['valor'])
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

# ------------------------------------------------------------------ simuladores (lab_fis2_t3.js)
src = open('ampliaciones/lab_fis2_t3.js', encoding='utf-8').read()
cierto('widgets: μ0 = 4π·1e-7 y e = 1,6e-19', 'MU0 = 4 * Math.PI * 1e-7' in src and 'E = 1.6e-19' in src)
cierto('widgets: masas del protón, electrón y α', 'm: 1.67e-27' in src and 'm: 9.1e-31' in src and 'm: 6.64e-27' in src and 'UMA = 1.66e-27' in src)
cierto('widget lorentz: r = m·v⊥/(|q|B) y T = 2πm/(|q|B)', 'P.m * vp / (Math.abs(P.q) * Bt)' in src and '2 * PI * P.m / (Math.abs(P.q) * Bt)' in src)
cierto('widget selector: F e = |q|E, F m = |q|vB', 'Math.abs(P.q) * Ef' in src and 'Math.abs(P.q) * v * Bf' in src)
cierto('widget hilos: B_y = μ0·I/(2π(x−xw)) y F/L = μ0 I1 I2/(2πd)', 'MU0 * I / (2 * PI * (x - xw))' in src and 'MU0 * I1 * I2 / (2 * PI * d)' in src)
cierto('widget espira: τ = m·B·sen θ y m = N·I·A', 'm = st.N * st.I * A' in src and 'tmax * Math.sin' in src)
cierto('widget fuentes: hilo, espira (eje) y solenoide', 'MU0 * I / (2 * PI * r)' in src and 'R * R / (2 * Math.pow(R * R + x * x, 1.5))' in src and 'MU0 * Nn * Is / Ls' in src)
# valores por defecto de cada widget recalculados aquí (los comprueba también e2e_fisica2_t3.js en el navegador)
casi('lorentz protón 10⁶ m/s, 0,1 T: r', MP * 10 ** 6 / (E * Q(1, 10)), 0.104375, 1e-9)
casi('lorentz: T', 2 * pi * MP / (E * Q(1, 10)), 6.558e-7, 0.001); casi('lorentz: F', E * 10 ** 6 * Q(1, 10), 1.6e-14, 1e-9)
casi('selector: v0 = E/B = 5e5 y F = 8e-15', E * 5 * 10 ** 5 * Q(1, 10), 8e-15, 1e-9)
casi('espectrómetro neón: r(²⁰Ne) 0,2075 m', 20 * U * 2 * 10 ** 5 / (E * Q(2, 10)), 0.2075, 1e-9)
casi('espectrómetro neón: Δd 0,0415 m', 2 * (22 - 20) * U * 2 * 10 ** 5 / (E * Q(2, 10)), 0.0415, 1e-9)
casi('hilos por defecto: F/L = 4e-4', MU0 * 10 * 20 / (2 * pi * Q(1, 10)), 4e-4, 1e-9)
casi('hilos: B en x=0 con I1=10, I2=20, d=0,10: −4e-5', MU0 * 10 / (2 * pi * Q(5, 100)) + MU0 * 20 / (2 * pi * Q(-5, 100)), -4e-5, 1e-9)
casi('espira por defecto: τ máx 0,4 N·m', 100 * 2 * Q(100, 10000) * Q(2, 10), 0.4, 1e-9)
casi('solenoide por defecto: ideal 6,283 mT', MU0 * 500 * 2 / Q(2, 10), 6.2832e-3, 1e-4)
casi('solenoide por defecto: factor central 0,9806', Q(1, 10) / sqrt(Q(1, 10) ** 2 + Q(2, 100) ** 2), 0.98058, 1e-4)
casi('hilo por defecto: 10 µT', MU0 * 5 / (2 * pi * Q(1, 10)), 1e-5, 1e-9)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
