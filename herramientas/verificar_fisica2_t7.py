#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 7 «Óptica geométrica»
(ampliaciones/contenido/fisica2_t07{a,b}.js y widgets de lab_fis2_t7.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t7.py /tmp/ampl.json

Constantes: c = 3e8; n(aire)=1, n(agua)=1,33, n(vidrio)=1,5, n(diamante)=2,42. Criterio DIN.
Funciones DIN propias del verificador (no comparten código con la web).
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S, sin, cos, asin, acos, atan

ok, fallos = 0, []
C0, NAG, NVI, NDI = 3 * 10 ** 8, Q(133, 100), Q(3, 2), Q(242, 100)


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
    return re.sub(r'<[^>]+>', '', s).replace('&lt;', '<').replace('&gt;', '>')


def deg(x):
    return sp.N(x * 180 / pi, 15)


def rad(g):
    return S(g) * pi / 180


def snell(n1, g1, n2):            # ángulo refractado en grados
    return deg(asin(n1 * sin(rad(g1)) / n2))


def limite(n1, n2):
    return deg(asin(n2 / n1))


# ---- óptica paraxial DIN
def lente(s, fp):                 # 1/s' − 1/s = 1/f'
    sp_ = 1 / (1 / S(fp) + 1 / S(s))
    return sp_, sp_ / S(s)


def espejo(s, ff):                # 1/s' + 1/s = 1/f ; M = −s'/s
    sp_ = 1 / (1 / S(ff) - 1 / S(s))
    return sp_, -sp_ / S(s)


def dioptrio(n, np_, R, s):       # n'/s' − n/s = (n'−n)/R
    sp_ = S(np_) / (S(n) / S(s) + (S(np_) - S(n)) / S(R))
    return sp_, S(n) * sp_ / (S(np_) * S(s))


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t7']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))


def comp(id_, esperado, i=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, c['valor'], 0.0006 if c.get('tol', 0.005) <= 0.005 else max(c['tol'], 0.0006))


# ------------------------------------------------------------------ signos y sentidos (DIN)
s_, fp_ = sp.symbols('s fp', real=True)
sp_l = sp.solve(sp.Eq(1 / sp.Symbol('q') - 1 / s_, 1 / fp_), sp.Symbol('q'))[0]
cierto('lente convergente, objeto real s<0 y |s|>f′: s′>0 (real) y M<0', all(lente(-s, 10)[0] > 0 and lente(-s, 10)[1] < 0 for s in (15, 30, 100)))
cierto('lente convergente, |s|<f′: s′<0 virtual y M>1', lente(-5, 10)[0] < 0 and lente(-5, 10)[1] > 1)
cierto('lente divergente, objeto real: s′<0 y 0<M<1', all(lente(-s, -10)[0] < 0 and 0 < lente(-s, -10)[1] < 1 for s in (3, 10, 50)))
cierto('espejo cóncavo (f<0), |s|>|f|: s′<0 (real) y M<0', all(espejo(-s, -10)[0] < 0 and espejo(-s, -10)[1] < 0 for s in (15, 30, 100)))
cierto('espejo cóncavo, |s|<|f|: s′>0 virtual y M>1', espejo(-5, -10)[0] > 0 and espejo(-5, -10)[1] > 1)
cierto('espejo convexo (f>0), objeto real: s′>0 virtual y 0<M<1', all(espejo(-s, 10)[0] > 0 and 0 < espejo(-s, 10)[1] < 1 for s in (3, 10, 50)))
cierto('espejo plano (f→∞): s′ = −s, M = +1', espejo(-7, sp.oo)[0] == 7 and espejo(-7, sp.oo)[1] == 1)
cierto('traducción p=−s, q=s′ (lente): 1/p+1/q = 1/f equivale a la ecuación DIN', sp.simplify((1 / (-s_) + 1 / sp.Symbol('q') - 1 / fp_) - (1 / sp.Symbol('q') - 1 / s_ - 1 / fp_)) == 0)
cierto('traducción p=−s, q=−s′, f_libro = −f_DIN (espejo)', sp.simplify((1 / (-s_) + 1 / (-sp.Symbol('q')) - 1 / (-fp_)) + (1 / sp.Symbol('q') + 1 / s_ - 1 / fp_)) == 0)
cierto('real e invertida van juntas (lente, 40 casos)', all((lente(-s, fo)[0] > 0) == (lente(-s, fo)[1] < 0) for s in range(1, 41) for fo in (10, 25) if s != fo))
cierto('real e invertida van juntas (espejo cóncavo, 40 casos)', all((espejo(-s, -fo)[0] < 0) == (espejo(-s, -fo)[1] < 0) for s in range(1, 41) for fo in (10, 25) if s != fo))
cierto('Snell: de menor a mayor n el rayo se acerca a la normal', all(snell(1, g, NVI) < g for g in (10, 30, 60, 85)))
cierto('Snell: de mayor a menor n se aleja', all(snell(NAG, g, 1) > g for g in (10, 30, 45)))
cierto('Snell: aire→vidrio con 89° no hay reflexión total (sen θ₂ < 1)', sin(rad(89)) / NVI < 1)
cierto('ángulo límite solo si n₁>n₂: arcsen(n₂/n₁) válido', all(S(a) / S(b) < 1 for a, b in ((1, NVI), (1, NAG), (1, NDI), (NAG, NDI))))
cierto('dispersión: n(violeta) > n(rojo) ⇒ el violeta se desvía más', snell(1, 40, Q(153, 100)) < snell(1, 40, Q(151, 100)))

# ------------------------------------------------------------------ ejercicios numéricos
comp('a1', C0 / NVI); comp('a2', C0 / NAG); comp('a3', Q(C0, 25 * 10 ** 7))
comp('a4', snell(1, 30, NVI)); comp('a5', limite(NVI, 1)); comp('a6', limite(NAG, 1))
comp('a7', 700 / NVI); comp('a8', 2 + 2); comp('a9', 100 / S(4)); comp('a10', 1 / Q(-1, 2))
comp('a11', Q(-60, 2))
s1, m1 = lente(-30, 10); comp('a12', s1, 0); comp('a12', m1, 1)
comp('a13', Q(25, 5))
comp('p1', snell(NAG, 30, 1)); comp('p2', Q(12, 10) / NAG)
comp('p3', limite(Q(148, 100), Q(146, 100)))
t1 = rad(50); t2 = asin(sin(t1) / NVI); comp('p4', 3 * sin(t1 - t2) / cos(t2))
s1, m1 = espejo(-60, -20); comp('p5', s1, 0); comp('p5', m1, 1)
s1, m1 = espejo(-45, 15); comp('p6', s1, 0); comp('p6', m1, 1)
s1, m1 = lente(-50, 20); comp('p7', s1, 0); comp('p7', m1, 1)
s1, m1 = lente(-30, -15); comp('p8', s1, 0); comp('p8', m1, 1)
s1, m1 = lente(-15, 10); comp('p9', m1 * 4)
comp('p10', (NVI - 1) * (1 / Q(2, 10) + 1 / Q(2, 10)))
comp('p11', 1 / Q(-5, 10)); comp('p12', 1 / Q(-1) - 1 / Q(-1, 4))
comp('p13', Q(25) / Q(5, 2)); comp('p14', dioptrio(1, NAG, 10, -40)[0])
comp('p15', sin(rad(45)) / sin(rad(30)))
s1, m1 = lente(-8, 12); comp('r1', s1, 0); comp('r1', m1 * 3, 1)
# r2: dos lentes, objeto virtual en la 2.ª
s1, m1 = lente(-30, 20); sdos = s1 - 50
cierto('r2: la imagen de L1 está 10 cm tras L2 (objeto virtual, s₂ = +10)', sdos == 10)
s2, m2 = lente(sdos, 10); comp('r2', s2, 0); comp('r2', m1 * m2, 1)
# r3: espejo cóncavo, M = −3 con s = −20
sp3 = -3 * -20 * -1 * -1 if False else 3 * (-20)
fr3 = 1 / (1 / S(sp3) + 1 / S(-20)); comp('r3', sp3, 0); comp('r3', 2 * fr3, 1)
cierto('r3: comprobación con la ecuación (s = −20, f = −15 ⇒ s′ = −60, M = −3)', espejo(-20, -15) == (-60, -3))
comp('r4', limite(Q(150, 100), Q(140, 100))); cierto('r4: 75° > θ_L y n₁>n₂ ⇒ reflexión total', 75 > f(limite(Q(3, 2), Q(14, 10))))
comp('r5', 100 / (1 / ((NVI - 1) / Q(15, 100))) / 100 * 100 if False else 100 * Q(15, 100) / (NVI - 1), 0)
comp('r5', (NVI - 1) / Q(15, 100), 1)
comp('r6', limite(NDI, 1), 0); comp('r6', limite(NDI, NAG), 1)
comp('r7', snell(NAG, 30, NVI), 0); comp('r7', snell(NVI, snell(NAG, 30, NVI), 1), 1)
casi('r7: sale igual que agua→aire directo', snell(NVI, snell(NAG, 30, NVI), 1), snell(NAG, 30, 1), 1e-9)
# opciones: una única correcta y la que dice la teoría
for i_, txt in (('b1', 'se acerca a la normal'), ('b2', 'vidrio a aire'), ('b3', 'real, invertida y menor'), ('b4', 'divergente'), ('q1', 'más allá del foco'), ('q2', 'invertida y de doble tamaño')):
    c = EJ[i_]['check']
    cierto('%s: la opción correcta es la esperada' % i_, txt in c['opciones'][c['ok']])
cierto('v4 verdadero: θ_L(agua) 48,8° > θ_L(vidrio) 41,8°', f(limite(NAG, 1)) > f(limite(NVI, 1)) and EJ['v4']['check'][0]['ok'] == 0)
cierto('v1, v2, v3, v5 falsos; v6 verdadero', all(EJ[i]['check'][0]['ok'] == 1 for i in ('v1', 'v2', 'v3', 'v5')) and EJ['v6']['check'][0]['ok'] == 0)
cierto('v5: θ₁ = 0 ⇒ θ₂ = 0', snell(NAG, 0, NVI) == 0)
cierto('v3: lente divergente nunca da imagen real (s′<0 para todo s)', all(lente(-s, -10)[0] < 0 for s in range(1, 200)))
cierto('v6: convexo siempre virtual derecha y menor', all(espejo(-s, 10)[0] > 0 and 0 < espejo(-s, 10)[1] < 1 for s in range(1, 200)))

# ------------------------------------------------------------------ cifras de la teoría y los problemas resueltos
def en(nombre, trozo):
    cierto('teoría contiene %s' % nombre, trozo in teoria)


en('v = 2·10⁸', '2·108 m/s'); casi('vidrio v', C0 / NVI, 2e8, 1e-9)
en('467 nm', '467 nm'); casi('λ 700→467', 700 / NVI, 467, 0.002)
en('41,8°', '41,8°'); casi('θ_L vidrio', limite(NVI, 1), 41.8, 0.001)
en('48,8°', '48,8°'); casi('θ_L agua', limite(NAG, 1), 48.8, 0.001)
en('24,4°', '24,4°'); casi('θ_L diamante', limite(NDI, 1), 24.4, 0.001)
en('75,2°', '75,2°'); casi('fibra 1,45/1,50', limite(Q(150, 100), Q(145, 100)), 75.2, 0.001)
# PAU 1: lámina
en('θ₂ = 25,4°', '25,4°'); casi('PAU1 θ₂', snell(1, 40, NVI), 25.4, 0.002)
en('d = 1,40 cm', '1,40 cm'); t1 = rad(40); t2 = asin(sin(t1) / NVI); casi('PAU1 d', 5 * sin(t1 - t2) / cos(t2), 1.40, 0.003)
casi('PAU1 θ₁−θ₂ = 14,6°', 40 - snell(1, 40, NVI), 14.6, 0.003)
casi('PAU1: 25,4° < 41,8° (no hay total)', 1, 1 if f(snell(1, 40, NVI)) < f(limite(NVI, 1)) else 0, 1e-9)
# PAU 2: espejo
s1, m1 = espejo(-30, -20); en('PAU2 a) s′ = −60', '−60 cm'); casi('PAU2 a s′', s1, -60, 1e-9); casi('PAU2 a M', m1, -2, 1e-9); casi('PAU2 a y′', m1 * 2, -4, 1e-9)
s1, m1 = espejo(-10, -20); casi('PAU2 b s′', s1, 20, 1e-9); casi('PAU2 b M', m1, 2, 1e-9); casi('PAU2 b y′', m1 * 2, 4, 1e-9)
# PAU 3: lente de 5 D
fp3 = 100 / S(5); casi('PAU3 f′ = 20 cm', fp3, 20, 1e-9)
s1, m1 = lente(-30, fp3); casi('PAU3 a s′', s1, 60, 1e-9); casi('PAU3 a M', m1, -2, 1e-9); casi('PAU3 a y′', m1 * 3, -6, 1e-9)
s1, m1 = lente(-10, fp3); casi('PAU3 b s′', s1, -20, 1e-9); casi('PAU3 b M', m1, 2, 1e-9); casi('PAU3 b y′', m1 * 3, 6, 1e-9)
# PAU 4: gafas y lupa
casi('PAU4 a −1,25 D', 1 / Q(-80, 100), -1.25, 1e-9); en('PAU4 −1,25 D', '−1,25 D')
casi('PAU4 b +2,67 D', 1 / Q(-75, 100) - 1 / Q(-25, 100), 2.67, 0.002); casi('PAU4 b f′ = 37,5 cm', 100 / (1 / Q(-75, 100) - 1 / Q(-25, 100)), 37.5, 0.0006)
casi('PAU4 c M = 6,25', Q(25, 4), 6.25, 1e-9); casi('PAU4 c M = 7,25', 1 + Q(25, 4), 7.25, 1e-9)
# ejemplos de la teoría
s1, m1 = lente(-30, 10); casi('lente ejemplo s′ = 15', s1, 15, 1e-9); casi('lente ejemplo M = −0,5', m1, -0.5, 1e-9); casi('lente ejemplo y′ = −1,5', m1 * 3, -1.5, 1e-9)
s1, m1 = dioptrio(1, NVI, 20, -60); casi('dioptrio s′ = 180', s1, 180, 1e-9); casi('dioptrio M = −2', m1, -2, 1e-9)
casi('dioptrio: 1/60 = 0,01667 y 0,00833', 0.5 / 20 - 1 / 60, 0.00833, 0.002)
s1, m1 = dioptrio(NAG, 1, sp.oo, -Q(12, 10)); casi('profundidad aparente 0,90 m', s1, -0.90, 0.003); casi('profundidad aparente: M = 1', m1, 1, 1e-9)
# dos lentes de la teoría
sA, mA = lente(-15, 10); casi('2 lentes: s′₁ = 30, M₁ = −2', sA, 30, 1e-9); casi('M₁', mA, -2, 1e-9)
sB, mB = lente(sA - 40, -20); casi('2 lentes: s₂ = −10', sA - 40, -10, 1e-9); casi('2 lentes: s′₂ = −6,67', sB, -6.67, 0.0006); casi('2 lentes: M₂ = 0,667', mB, 0.667, 0.0006)
casi('2 lentes: M total = −1,33', mA * mB, -1.33, 0.0026); casi('2 lentes: y′ = −2,67', mA * mB * 2, -2.67, 0.0026)
casi('prismáticos: 45° > 41,8°', 1, 1 if 45 > f(limite(NVI, 1)) else 0, 1e-9)
casi('desplazamiento: ángulo de incidencia rasante 20° con el espejo ⇒ 70°', 90 - 20, 70, 1e-9)
casi('P = 1/0,25 = +4 D; P(−50 cm) = −2 D', 1 / Q(1, 4) + 1 / Q(-1, 2), 2, 1e-9)
casi('ojo reducido: 1000/17 = 58,8 D', Q(1000, 17), 58.8, 0.001)
en('58,8 D', '58,8 D')
# profundidad aparente, acomodación y ojo (valores del widget)
casi('ojo: miope L = 18 mm ⇒ P = 1000/18 − 1000/17 = −3,27 D', Q(1000, 18) - Q(1000, 17), -3.268, 0.001)
casi('ojo: hipermétrope L = 16 mm ⇒ P = +3,68 D', Q(1000, 16) - Q(1000, 17), 3.676, 0.001)

# ------------------------------------------------------------------ ficha coherente con la teoría
def nrm(t):
    return t.translate(str.maketrans('₀₁₂₃′', '0123\'')).replace('_', '').replace('(', '').replace(')', '').replace(' ', '')


def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, nrm(trozo) in nrm(vz_txt) and nrm(trozo) in nrm(teoria))


vz_en_teoria('Snell', 'n₁·sen θ₁ = n₂·sen θ₂'); vz_en_teoria('n = c/v', 'n = c/v')
vz_en_teoria('lente DIN', '1/s′ − 1/s = 1/f′'); vz_en_teoria('espejo DIN', '1/s′ + 1/s = 1/f')
vz_en_teoria('dioptrio', 'n′/s′ − n/s = (n′ − n)/R'); vz_en_teoria('límite', 'sen θ_L = n₂/n₁'.replace('_', ''))
vz_en_teoria('lupa 25 cm/f′', '25 cm/f′'); vz_en_teoria('41,8°', '41,8°'); vz_en_teoria('48,8°', '48,8°'); vz_en_teoria('24,4°', '24,4°')
vz_en_teoria('P = 1/f′', 'P = 1/f′')
cierto('ficha: n agua 1,33 y vidrio 1,5 como la teoría', '1,33' in vz_txt and '1,5' in vz_txt and 'n = 1,33' in teoria.replace(' ', ' ') or '1,33' in teoria)
cierto('ficha: 10 palabras clave, 6 bloques, 4 tablas', len(vz['claves']) == 10 and len(vz['bloques']) == 6 and sum(1 for b in vz['bloques'] if 'tabla' in b) == 4)
cierto('ficha: ángulos límite coinciden con el cálculo', all(abs(f(a) - b) < 0.05 for a, b in ((limite(NVI, 1), 41.8), (limite(NAG, 1), 48.8), (limite(NDI, 1), 24.4))))
cierto('ficha: criterio DIN declarado (objeto real s < 0)', 's < 0' in vz_txt and 'f′ > 0' in vz_txt)

# ------------------------------------------------------------------ una única respuesta correcta por ejercicio
for e in T['ejercicios']:
    cs = e['check'] if isinstance(e['check'], list) else [e['check']]
    for c in cs:
        if c['tipo'] == 'opcion':
            cierto('%s: opción ok en rango y sin duplicados' % e['id'], 0 <= c['ok'] < len(c['opciones']) and len(set(c['opciones'])) == len(c['opciones']))
        elif c['tipo'] == 'num':
            cierto('%s: num con valor finito (y unidad salvo adimensional)' % e['id'], (bool(c.get('unidad')) or e['id'] in ('a3', 'a12', 'a13', 'p5', 'p6', 'p7', 'p8', 'p13', 'p15', 'r2') or c['etiqueta'].startswith('M')) and c['valor'] == c['valor'])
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
# la pregunta de «encuentra el error» sobre lente divergente
s1, m1 = lente(-30, -20); casi('error lente divergente: s′ = −12', s1, -12, 1e-9)
s1, m1 = snell(1, 30, NVI), 0; casi('error Snell: 19,5° (no 48,6°)', snell(1, 30, NVI), 19.5, 0.003)
casi('error ángulo límite agua: 48,8°', limite(NAG, 1), 48.8, 0.001)
casi('error potencia: f′ = 25 cm ⇒ 4 D', 1 / Q(25, 100), 4, 1e-9)
s1, m1 = espejo(-10, -20); cierto('error espejo b: s′ = +20 es virtual', s1 == 20)

# ------------------------------------------------------------------ simuladores (lab_fis2_t7.js)
src = open('ampliaciones/lab_fis2_t7.js', encoding='utf-8').read()
cierto('widget Snell: n₁·sen θ₁ = n₂·sen θ₂ y límite arcsen(n₂/n₁)', 'st.n1 * Math.sin(t1) / st.n2' in src and 'Math.asin(st.n2 / st.n1)' in src)
cierto('widget lámina: d = e·sen(θ₁−θ₂)/cos θ₂', 'e * Math.sin(t1 - t2) / Math.cos(t2)' in src)
cierto('widget lente DIN: den = 1/f′ + 1/s y ML = s′/s', 'den = invf + 1 / s' in src and 'sp / s' in src)
cierto('widget espejo DIN: den = 1/f − 1/s y ML = −s′/s', 'den = invf - 1 / s' in src and '-sp / s' in src)
cierto('widget dioptrio: s′ = n′/[n/s + (n′−n)/R]', "np / den" in src and "n / s + pot" in src)
cierto('widget ojo: ojo reducido 1000/17 y acomodación 4 D', 'PREL = 1000 / 17, ACOM = 4' in src)
# valores por defecto de los widgets (los comprueba también e2e_fisica2_t7.js en el navegador)
casi('Snell por defecto: aire→vidrio 40° ⇒ 25,4°', snell(1, 40, NVI), 25.4, 0.002)
casi('lámina por defecto: n = 1,5, e = 4, 45°', 4 * sin(rad(45) - asin(sin(rad(45)) / NVI)) / cos(asin(sin(rad(45)) / NVI)), 1.4, 0.2)
s1, m1 = lente(-30, 10); casi('lente por defecto: s′ = 15, ML = −0,5, y′ = −1,5', m1 * 3, -1.5, 1e-9)
s1, m1 = espejo(-30, -10); casi('espejo por defecto (cóncavo f = −10, s = −30): s′ = −15', s1, -15, 1e-9); casi('espejo por defecto: ML = −0,5', m1, -0.5, 1e-9)
s1, m1 = dioptrio(1, Q(3, 2), 10, -60); casi('dioptrio por defecto: s′ = 1,5/(−1/60 + 0,5/10) = 45', s1, 45, 1e-9)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
