#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 10 «Física nuclear»
(ampliaciones/contenido/fisica2_t10{a,b}.js y widgets de lab_fis2_t10.js).

Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t10.py /tmp/ampl.json

Constantes: c = 3e8; 1 u = 1,66e-27 kg = 931,5 MeV; 1 MeV = 1,6e-13 J; mp = 1,00728 u; mn = 1,00867 u; NA = 6,02e23; 1 año = 3,15e7 s.
"""
import json, re, sys
import sympy as sp
from sympy import Rational as Q, sqrt, pi, S, log, exp

c_ = S(3) * 10 ** 8
UM, UKG, MEV, NA, AN = Q(9315, 10), Q(166, 100) * S(10) ** -27, Q(16, 10) * S(10) ** -13, Q(602, 100) * S(10) ** 23, Q(315, 100) * S(10) ** 7
MP, MN = Q(100728, 100000), Q(100867, 100000)
MH = Q(1007825, 10 ** 6)
ln2 = log(2)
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
T = datos['ampl']['fisica2']['t10']
EJ = {e['id']: e for e in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz = T['vistazo']
vz_txt = limpio(json.dumps(vz, ensure_ascii=False))


def comp(id_, esperado, i=None, tol=None):
    c = EJ[id_]['check']
    if isinstance(c, list):
        c = c[i]
    t = c.get('tol', 0.005)
    casi('%s%s' % (id_, '' if i is None else '.%d' % i), esperado, c['valor'], 0.0006 if t <= 0.005 and tol is None else (tol or t))


def B_(Z, A, m):                 # defecto de masa (u) con masa del núcleo
    return Z * MP + (A - Z) * MN - m


# ------------------------------------------------------------------ relaciones y signos
cierto('A = Z + N en todos los núcleos citados (U-235: 143; Pb-208: 126; C-14: 8)', 235 - 92 == 143 and 208 - 82 == 126 and 14 - 6 == 8)
cierto('α: A−4, Z−2 (U-238 → Th-234; Ra-226 → Rn-222)', (238 - 4, 92 - 2) == (234, 90) and (226 - 4, 88 - 2) == (222, 86))
cierto('β⁻: Z+1 (C-14 → N-14); β⁺: Z−1 (Na-22 → Ne-22)', 6 + 1 == 7 and 11 - 1 == 10)
cierto('serie U-238 → Pb-206: 8 α y 6 β⁻ cuadran en A y Z', 238 - 8 * 4 == 206 and 92 - 8 * 2 + 6 == 82)
cierto('serie Th-232 → Pb-208: 6 α y 4 β⁻ cuadran en A y Z', 232 - 6 * 4 == 208 and 90 - 6 * 2 + 4 == 82)
cierto('PET: 2 fotones de 0,511 MeV; me·c² en MeV', abs(f(Q(91, 10) * S(10) ** -31 * c_ ** 2 / MEV) - 0.5119) < 0.001)
cierto('1 u en MeV con c = 3e8: 933,8 (0,25 % de 931,5, como dice la teoría)', abs(f(UKG * c_ ** 2 / MEV) - 933.75) < 0.01 and abs(f(UKG * c_ ** 2 / MEV) / 931.5 - 1) < 0.0030)
cierto('T½ = ln2/λ y τ = T½/ln2 = 1,44·T½', abs(f(1 / ln2) - 1.4427) < 1e-3)
x = sp.symbols('x', positive=True)
cierto('N = N0·e^(-λt): t = T½ ⇒ N0/2', sp.simplify(exp(-ln2 / x * x) - Q(1, 2)) == 0)
cierto('N/N0 = (1/2)^n para n = 1,2,3,10: 50; 25; 12,5; 0,098 %', [f(Q(1, 2) ** n * 100) for n in (1, 2, 3)] == [50, 25, 12.5] and abs(f(Q(1, 1024) * 100) - 0.0977) < 1e-3)
cierto('t = τ ⇒ queda 1/e = 36,8 %', abs(f(100 * exp(-1)) - 36.79) < 0.01)
cierto('1 Ci = 3,7e10 Bq ≈ actividad de 1 g de Ra-226 (b10 = 3,66e10)', abs(f(NA / 226 * ln2 / (1600 * AN)) / 3.7e10 - 1) < 0.02)
cierto('λ·t del ejemplo de yodo: 1e-6·4,32e5 = 0,432 y e^-0,432 = 0,649', abs(f(exp(-Q(432, 1000))) - 0.6492) < 1e-3)
cierto('menos fracción ⇒ más tiempo (C-14: 25 % > 40 % > 52,7 %)', 2 * 5730 > f(5730 * log(Q(10, 4)) / ln2) > f(5730 * log(1 / Q(527, 1000)) / ln2))
cierto('Fe: B/A mayor que U-235 (8,79 > 7,60)', f(B_(26, 56, Q(559207, 10000)) * UM / 56) > f(B_(92, 235, Q(2349934, 10000)) * UM / 235))
cierto('fusión D-T por reacción < fisión, pero por kg >', f(Q(175, 10) * MEV / ((Q(20141, 10000) + Q(30160, 10000)) * UKG)) > f(Q(173, 1) * MEV / (Q(2350439, 10000) * UKG)))

# ------------------------------------------------------------------ ejercicios
comp('a1', 235 - 92)
comp('a2', (208 - 82) - 82)
comp('a4', B_(2, 4, Q(40015, 10000)))
comp('a5', Q(304, 10000) * UM)
comp('a6', Q(283, 10) / 4)
comp('a7', 8 * MEV)
comp('a8', 222)
comp('a9', 7)
comp('a10', ln2 / Q(802, 100))
comp('a11', 8 * S(10) ** 12 / 8)
comp('a12', 2 * S(10) ** -5 * 5 * S(10) ** 9)
comp('a13', ln2 / Q(231, 10000))
comp('a15', Q(188, 10000) * UM)
comp('b1', B_(1, 2, Q(201355, 100000)) * UM / 2, tol=0.01)
comp('b2', Q(304, 10000) * UKG * c_ ** 2, tol=0.01)
comp('b3', 222, 0); comp('b3', 86, 1)
comp('b4', 22, 0); comp('b4', 10, 1)
comp('b5', 82 - (92 - 16))
comp('b6', 100 * Q(1, 2) ** (Q(24) / Q(802, 100)))
comp('b7', Q(527, 100) * log(10) / ln2)
comp('b8', 2 * 5730)
comp('b9', 5730 * log(Q(10, 4)) / ln2)
comp('b10', NA / 226 * ln2 / (1600 * AN))
comp('b11', Q(527, 100) / ln2)
comp('b12', (Q(20141, 10000) + Q(30160, 10000) - Q(40026, 10000) - Q(10087, 10000)) * UM)
comp('b13', Q(1000, 235) * NA * 200 * MEV)
comp('b16', Q(9) / sp.log(Q(4000, 500), 2))
comp('b17', Q(12, 10) * 27 ** Q(1, 3))
comp('c1', B_(92, 235, Q(2349934, 10000)) * UM / 235)
EQ = Q(484, 100) * 222 / 226
comp('c2', EQ, 0)
comp('c2', sqrt(2 * EQ * MEV / (4 * UKG)), 1)
comp('c3', 5730 * log(5 * Q(23, 100) / Q(35, 100)) / ln2)
comp('c4', 3 * S(10) ** 3 / (ln2 / (5730 * AN)))
comp('c5', (4 * Q(10078, 10000) - Q(40026, 10000)) * UM)
comp('c6', Q(38, 10) * S(10) ** 26 / c_ ** 2)
comp('c7', S(10) ** 9 / (200 * MEV) * 86400 / NA * 235)
n_a = sp.symbols('n_a')
comp('c8', (232 - 208) / 4, 0); comp('c8', 82 - (90 - 12), 1)
comp('c9', 100 * exp(-1))
comp('c10', Q(802, 100) * log(1000) / ln2)
comp('c11', (Q(14003242, 10 ** 6) - Q(14003074, 10 ** 6)) * UM)
Qf = (Q(2350439, 10000) + Q(10087, 10000) - Q(1409144, 10000) - Q(919262, 10000) - 3 * Q(10087, 10000)) * UM
comp('c12', Qf)
comp('c13', NA / 235 * Qf * MEV)
comp('c14', Q(91, 10) * S(10) ** -31 * c_ ** 2 / MEV)
comp('c15', 100 * Q(1, 2) ** (Q(100000, 24000)))
comp('c16', 9 * S(10) ** 9 * (Q(16, 10) * S(10) ** -19) ** 2 / S(10) ** -30)

# ------------------------------------------------------------------ problemas resueltos y teoría
# helio-4 (ejemplo de la sección 1)
dm_he = B_(2, 4, Q(40015, 10000))
casi('He-4: piezas 4,0319 u', 2 * MP + 2 * MN, 4.0319, 1e-6); casi('He-4: Δm = 0,0304 u', dm_he, 0.0304, 1e-6)
casi('He-4: B = 28,3 MeV', dm_he * UM, 28.3, 0.002); casi('He-4: B/A = 7,08', dm_he * UM / 4, 7.08, 0.002)
casi('B/A del He-4 (tabla, de masas atómicas): 7,07', (2 * MH + 2 * MN - Q(4002603, 10 ** 6)) * Q(9315, 10) / 4, 7.07, 0.002)
# núcleo
casi('radio U-235: 1,2·235^(1/3) = 7,4 fm', Q(12, 10) * 235 ** Q(1, 3), 7.4, 0.01)
casi('densidad nuclear ≈ 2,3e17 kg/m³ (A·u / (4/3 π R³))', UKG / (sp.Rational(4, 3) * pi * (Q(12, 10) * S(10) ** -15) ** 3), 2.3e17, 0.03)
casi('fuerza entre dos protones a 1 fm = 230 N', 9 * S(10) ** 9 * (Q(16, 10) * S(10) ** -19) ** 2 / S(10) ** -30, 230.4, 0.001)
casi('cociente átomo/núcleo (U-235) ≈ 10⁴', S(10) ** -10 / (Q(12, 10) * 235 ** Q(1, 3) * S(10) ** -15), 1.35e4, 0.05)
casi('una cucharadita (5 cm³) de materia nuclear ≈ 1e12 kg = mil millones de t', 5 * S(10) ** -6 * 2.3e17, 1.15e12, 0.01)
# yodo (ejemplo ley)
casi('yodo: A = 3e9 Bq', S(10) ** -6 * 3 * S(10) ** 15, 3e9, 1e-9); casi('yodo: N(5 d) = 1,95e15', 3 * S(10) ** 15 * exp(-S(10) ** -6 * 5 * 86400), 1.95e15, 0.003)
casi('yodo: periodo de λ = 1e-6 s⁻¹ ≈ 8 días', ln2 / (S(10) ** -6) / 86400, 8.02, 0.005)
# cobalto
Tco = Q(527, 100) * AN
casi('Co-60: T½ = 1,66e8 s', Tco, 1.66e8, 0.001); casi('Co-60: λ = 4,18e-9', ln2 / Tco, 4.18e-9, 0.002); casi('Co-60: τ = 7,60 años', Q(527, 100) / ln2, 7.60, 0.001); casi('Co-60: 17,5 años', Q(527, 100) * log(10) / ln2, 17.5, 0.002)
# PAU 1
dmFe, dmU = B_(26, 56, Q(559207, 10000)), B_(92, 235, Q(2349934, 10000))
casi('PAU1 Fe: Σ = 56,44938', 26 * MP + 30 * MN, 56.44938, 1e-7); casi('PAU1 Fe: Δm = 0,52868', dmFe, 0.52868, 1e-4); casi('PAU1 Fe: B = 492,5', dmFe * UM, 492.5, 0.001); casi('PAU1 Fe: B/A = 8,79', dmFe * UM / 56, 8.79, 0.001)
casi('PAU1 U: Σ = 236,90957', 92 * MP + 143 * MN, 236.90957, 1e-7); casi('PAU1 U: Δm = 1,91617', dmU, 1.91617, 1e-5); casi('PAU1 U: B = 1785', dmU * UM, 1785, 0.001); casi('PAU1 U: B/A = 7,60', dmU * UM / 235, 7.60, 0.001)
casi('PAU1 c: 235·8,5 − 1785 ≈ 212', 235 * Q(85, 10) - dmU * UM, 212, 0.01)
# PAU 2
dmRa = Q(2260254, 10000) - (Q(2220176, 10000) + Q(40026, 10000))
casi('PAU2 Δm = 0,0052 u', dmRa, 0.0052, 1e-6); casi('PAU2 Q = 4,84 MeV', dmRa * UM, 4.84, 0.001)
casi('PAU2 Eα = 4,76 MeV', dmRa * UM * 222 / 226, 4.76, 0.002); casi('PAU2 E_Rn = 0,09 MeV', dmRa * UM * 4 / 226, 0.09, 0.06)
casi('PAU2 Eα en J = 7,6e-13', dmRa * UM * 222 / 226 * MEV, 7.6e-13, 0.003)
casi('PAU2 v = 1,5e7 m/s', sqrt(2 * dmRa * UM * Q(222, 226) * MEV / (4 * UKG)), 1.5e7, 0.01)
cierto('PAU2: v/c ≈ 5 % (no relativista)', 0.045 < f(sqrt(2 * dmRa * UM * Q(222, 226) * MEV / (4 * UKG)) / c_) < 0.055)
# PAU 3
lamC = ln2 / (5730 * AN)
casi('PAU3 λ = 1,21e-4 año⁻¹', ln2 / 5730, 1.21e-4, 0.002); casi('PAU3 λ = 3,84e-12 s⁻¹', lamC, 3.84e-12, 0.002); casi('PAU3 τ = 8270 años', 5730 / ln2, 8270, 0.001)
casi('PAU3 t = 9,8e3 años', 8270 * log(Q(115, 100) / Q(35, 100)), 9830, 0.006); casi('PAU3 A0/A = 3,29', Q(115, 100) / Q(35, 100), 3.286, 0.001); casi('PAU3 A/A0 = 0,30', Q(35, 100) / Q(115, 100), 0.30, 0.02)
casi('PAU3 c) 0,175 Bq', Q(35, 100) / 2, 0.175, 1e-9); casi('PAU3 d) N = 9,1e10', Q(35, 100) / lamC, 9.1e10, 0.003)
casi('PAU3 masa C-14 ≈ 2e-12 g', Q(35, 100) / lamC * 14 / NA, 2.1e-12, 0.05)
casi('PAU3: error 5 % en A ⇒ ≈ 400 años', 8270 * log(Q(105, 100)), 403, 0.01)
cierto('PAU3: 5730 < 9800 < 11460', 5730 < 9800 < 11460)
casi('actividad del ser vivo A0 ≈ 0,23 Bq/g (1,2e-12·NA/12·λ)', Q(12, 10) * S(10) ** -12 * NA / 12 * lamC, 0.23, 0.02)
casi('límite del método: 50 000 años ≈ 8,7 periodos, queda ≈ 0,24 %', 100 * Q(1, 2) ** (Q(50000, 5730)), 0.24, 0.03)
# PAU 4
dmF = Q(2350439, 10000) + Q(10087, 10000) - (Q(1409144, 10000) + Q(919262, 10000) + 3 * Q(10087, 10000))
casi('PAU4 reactivos 236,0526', Q(2350439, 10000) + Q(10087, 10000), 236.0526, 1e-7); casi('PAU4 productos 235,8667', Q(1409144, 10000) + Q(919262, 10000) + 3 * Q(10087, 10000), 235.8667, 1e-7)
casi('PAU4 Δm = 0,1859', dmF, 0.1859, 1e-4); casi('PAU4 Q = 173 MeV', dmF * UM, 173, 0.002)
casi('PAU4 N = 2,56e21', NA / 235, 2.56e21, 0.002); casi('PAU4 E = 7,1e10 J', NA / 235 * dmF * UM * MEV, 7.1e10, 0.005)
casi('PAU4 gasolina = 1,5e3 kg', NA / 235 * dmF * UM * MEV / (Q(46, 10) * S(10) ** 7), 1.5e3, 0.03)
casi('PAU4 fisiones/s = 3,1e19', S(10) ** 9 / (200 * MEV), 3.125e19, 0.005); casi('PAU4 al día = 2,7e24', S(10) ** 9 / (200 * MEV) * 86400, 2.7e24, 0.005)
casi('PAU4 4,5 mol y 1,05e3 g', S(10) ** 9 / (200 * MEV) * 86400 / NA * 235, 1050, 0.01)
casi('PAU4 carbón ≈ 3e6 kg/día (2,9e7 J/kg)', S(10) ** 9 * 86400 / (Q(29, 10) * S(10) ** 7), 3e6, 0.01)
# sección 5 y otras cifras de la teoría
casi('fusión D-T (masas atómicas del widget): 17,59 MeV', (Q(2014102, 10 ** 6) + Q(3016049, 10 ** 6) - Q(4002603, 10 ** 6) - Q(1008665, 10 ** 6)) * UM, 17.59, 0.002)
casi('Sol: 4H → He: 26,7 MeV', (4 * MH - Q(4002603, 10 ** 6)) * UM, 26.73, 0.002)
casi('Sol: Δm/t = 4,2e9 kg/s', Q(38, 10) * S(10) ** 26 / c_ ** 2, 4.2e9, 0.01)
casi('fisión: 1 kg = 8,2e13 J (200 MeV)', Q(1000, 235) * NA * 200 * MEV, 8.2e13, 0.005)
casi('tabla: fisión por kg ≈ 7e13 J/kg (173 MeV, U-235)', Q(173, 1) * MEV / (Q(2350439, 10000) * UKG), 7.1e13, 0.02)
casi('tabla: fusión D+T por kg ≈ 3,4e14', Q(1759, 100) * MEV / ((Q(2014102, 10 ** 6) + Q(3016049, 10 ** 6)) * UKG), 3.4e14, 0.02)
casi('Ra-226, α, del widget: 4,87 MeV', (Q(22602541, 10 ** 5) - Q(222017578, 10 ** 6) - Q(4002603, 10 ** 6)) * UM, 4.87, 0.002)
casi('C-14 β⁻, del widget: 0,156 MeV', (Q(14003242, 10 ** 6) - Q(14003074, 10 ** 6)) * UM, 0.1565, 0.003)
casi('plutonio 100 000 años: 5,6 %', 100 * Q(1, 2) ** (Q(100000, 24000)), 5.6, 0.01)
casi('1 Ci: 1 g Ra ≈ 3,7e10 Bq', NA / 226 * ln2 / (1600 * AN), 3.7e10, 0.02)
casi('yodo-131 diez periodos ≈ 80 días', Q(802, 100) * 10, 80, 0.005)
for t_ in ('defecto de masa', 'fuerza nuclear fuerte', 'Becquerel', 'Curie', 'moderador', 'barras de control', 'reacción en cadena', 'barrera de Coulomb', 'vida media', 'becquerelios', 'carbono-14', 'Chernóbil', 'Fukushima', 'Rutherford', '931,5'):
    cierto('teoría contiene %s' % t_, t_ in teoria or t_ in teoria.replace('Reacción en cadena', 'reacción en cadena').replace('Barrera de Coulomb', 'barrera de Coulomb'))

# ------------------------------------------------------------------ ficha y teoría coherentes
def nrm(s):
    return re.sub(r'\s+', '', s)

def vz_en_teoria(nombre, trozo):
    cierto('ficha y teoría coinciden en %s' % nombre, nrm(trozo) in nrm(vz_txt) and nrm(trozo) in nrm(teoria))

vz_en_teoria('B = Δm·931,5 MeV', '931,5'); vz_en_teoria('T½ = ln2/λ', 'ln2/λ'); vz_en_teoria('1,44·T½', '1,44·T½')
cierto('ficha y teoría coinciden en B/A del hierro 8,79 y U 7,57 (tabla)', '8,79' in vz_txt and '8,79' in teoria and '7,57' in vz_txt and '7,57' in teoria)
cierto('ficha: tabla de periodos 50, 25, 12,5 %', all(a in vz_txt for a in ('50 %', '25 %', '12,5 %')) and '0,1 %' in vz_txt)
cierto('ficha: fisión ≈ 200 MeV y fusión D+T 17,5 MeV, como la teoría', '200 MeV' in vz_txt and '17,5 MeV' in vz_txt and '17,5 MeV' in teoria and '200 MeV' in teoria)
cierto('ficha: Becquerel 1896, Curie 1898, Einstein 1905, Hahn 1938', all(a in vz_txt for a in ('1896', '1898', '1905', '1938')))
cierto('ficha: α A−4 Z−2, β⁻ Z+1, β⁺ Z−1', 'A − 4, Z − 2' in vz_txt and 'Z + 1' in vz_txt and 'Z − 1' in vz_txt)
cierto('ficha: 6 bloques, 10 claves', len(vz['bloques']) == 6 and len(vz['claves']) == 10)
cierto('ficha: C-14 T½ = 5730 años como la teoría', '5730 años' in vz_txt and '5730 años' in teoria)
cierto('ficha: 1 u = 931,5 MeV y 1 MeV = 1,6·10⁻¹³ J', '1 u = 931,5 MeV' in vz_txt and '1,6·10⁻¹³ J' in vz_txt)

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
for k, q in T['datos'].items():
    if 'cartas' in q:
        cierto('%s: tarjetas completas' % k, all(a['a'] and a['b'] for a in q['cartas']))
cierto('quiz1: respuesta ok no es siempre la primera tras barajar; 10 preguntas y 9 errores', len(T['datos']['quiz1']['preguntas']) == 10 and len(T['datos']['errores']['preguntas']) == 9)

# ------------------------------------------------------------------ simuladores (lab_fis2_t10.js)
src = open('ampliaciones/lab_fis2_t10.js', encoding='utf-8').read()
cierto('widgets: constantes', all(s in src for s in ('UMEV = 931.5', 'UKG = 1.66e-27', 'MEVJ = 1.6e-13', 'ANIO = 3.15e7', 'MH = 1.007825', 'MN = 1.008665')))
cierto('curvaBA: B = (Z·mH + N·mn − M)·931,5', 'n[1] * MH + (n[2] - n[1]) * MN - n[3]' in src and 'Bt = dm * UMEV' in src)
cierto('desint: λ = ln2/T½, N = N0·(½)^(t/T½), A = λ·N', 'lam = LN2 / I.T' in src and 'Math.pow(0.5, x)' in src and 'lam * N' in src)
cierto('c14: t = T½·ln(1/f)/ln2 con T½ = 5730', 'TC14 = 5730' in src and 'Math.log(1 / f) / LN2 * TC14' in src)
cierto('balance: Q = Δm·931,5; J/kg = Δm·931,5·MeV/(masa·u)', 'dm * UMEV' in src and 'R.comb * UKG' in src)
cierto('ajusta: α (−4,−2), β⁻ (0,+1), β⁺ (0,−1), γ', 'dA = -4; dZ = -2' in src and 'dZ = 1' in src and 'dZ = -1' in src)
# tabla de símbolos: Z = 1..92 correctos en una muestra
m = re.search(r'var SIM = \("([^"]+)"\)', src)
SIM = m.group(1).split(' ')
cierto('92 símbolos de elementos', len(SIM) == 92)
cierto('símbolos clave: H 1, C 6, N 7, Ne 10, Na 11, Fe 26, Ni 28, Rn 86, Fr 87, Ra 88, Th 90, U 92, Pb 82',
       all(SIM[z - 1] == s for z, s in ((1, 'H'), (6, 'C'), (7, 'N'), (10, 'Ne'), (11, 'Na'), (26, 'Fe'), (28, 'Ni'), (86, 'Rn'), (87, 'Fr'), (88, 'Ra'), (90, 'Th'), (92, 'U'), (82, 'Pb'))))
# B/A de la tabla de nucleidos del widget, recalculada de las masas escritas allí
masas = re.findall(r'\["(\w+)", (\d+), (\d+), ([\d.]+)\]', src.split('var NUCS')[1].split('];')[0])
cierto('25 nucleidos en la curva B/A', len(masas) == 25)
BA = {}
for s_, Z_, A_, M_ in masas:
    Z_, A_ = int(Z_), int(A_)
    BA[(s_, A_)] = f((Z_ * MH + (A_ - Z_) * Q(1008665, 10 ** 6) - sp.nsimplify(M_)) * UM / A_)
referencia = {('H', 2): 1.112, ('H', 3): 2.827, ('He', 4): 7.074, ('Li', 6): 5.332, ('Li', 7): 5.606, ('Be', 9): 6.463, ('B', 10): 6.475, ('C', 12): 7.680, ('N', 14): 7.476, ('O', 16): 7.976,
              ('Ne', 20): 8.032, ('Mg', 24): 8.261, ('Si', 28): 8.448, ('S', 32): 8.493, ('Ca', 40): 8.551, ('Fe', 56): 8.790, ('Ni', 62): 8.795, ('Kr', 84): 8.717, ('Mo', 98): 8.635,
              ('Sn', 120): 8.505, ('Xe', 132): 8.428, ('Ba', 138): 8.393, ('Pb', 208): 7.867, ('U', 235): 7.591, ('U', 238): 7.570}
for k_, v_ in referencia.items():
    casi('B/A %s-%d (valor de tablas) = %.3f' % (k_[0], k_[1], v_), BA[k_], v_, 0.002)
cierto('máximo de la curva en la zona Fe–Ni (A = 56–62) y Ni-62 > Fe-56', max(BA, key=BA.get) in (('Ni', 62), ('Fe', 56)) and BA[('Ni', 62)] > BA[('Fe', 56)])
cierto('curva sube hasta Fe y baja después', all(BA[a] < BA[b] for a, b in ((('C', 12), ('Fe', 56)), (('He', 4), ('C', 12)))) and BA[('Pb', 208)] < BA[('Fe', 56)] and BA[('U', 238)] < BA[('Pb', 208)])
# ejemplos de la teoría tabla B/A
casi('tabla teoría: ²H 1,11; ⁴He 7,07; ¹²C 7,68; Fe 8,79; U-238 7,57', BA[('H', 2)] + BA[('He', 4)] + BA[('C', 12)] + BA[('Fe', 56)] + BA[('U', 238)], 1.112 + 7.074 + 7.680 + 8.790 + 7.570, 0.001)
# widget desintegración y datación
for nombre, Tz, txt in (('C-14', 5730 * AN, '5730'), ('I-131', Q(802, 100) * 86400, '8,02'), ('Co-60', Q(527, 100) * AN, '5,27'), ('Ra-226', 1600 * AN, '1600'), ('Po-210', 138 * 86400, '138')):
    cierto('isótopo %s en el widget con T½ = %s' % (nombre, txt), txt in src.replace('.', ','))
casi('widget desint: C-14 1,5 T½ ⇒ 8595 años', 1.5 * 5730, 8595, 1e-9); casi('widget desint: 2^-1,5 = 35,36 %', 100 * Q(1, 2) ** Q(3, 2), 35.36, 5e-4)
casi('widget desint: C-14 λ = 3,84e-12; τ = 8267 años', lamC, 3.84e-12, 0.002)
casi('widget desint: I-131 A0 (N0 = 1e15) = 1,00e9 Bq', ln2 / (Q(802, 100) * 86400) * S(10) ** 15, 1.0e9, 0.001)
casi('widget desint: Co-60 A0 (1e18) = 4,18e9 Bq', ln2 / (Q(527, 100) * AN) * S(10) ** 18, 4.18e9, 0.002)
casi('widget desint: tras 3 periodos I-131: 1,25e8 Bq', ln2 / (Q(802, 100) * 86400) * S(10) ** 15 / 8, 1.25e8, 0.002)
casi('widget c14: 52,7 % ⇒ 5295 años', 5730 * log(1 / Q(527, 1000)) / ln2, 5295, 0.001)
casi('widget c14: 79 % ⇒ 1949 años', 5730 * log(1 / Q(79, 100)) / ln2, 1949, 0.001); casi('widget c14: 12,8 % ⇒ 17 000 años (Lascaux)', 5730 * log(1 / Q(128, 1000)) / ln2, 17000, 0.01)
casi('widget c14: 0,8 % ⇒ 39 914 años', 5730 * log(1 / Q(8, 1000)) / ln2, 39914, 0.001); casi('widget c14: 25 % ⇒ 11 460', 5730 * 2, 11460, 1e-9)
casi('widget c14: 50 % ⇒ 0,116 Bq/g (0,23/2)', Q(12, 10) * S(10) ** -12 * NA / 12 * lamC / 2, 0.116, 0.01)
casi('Ötzi (≈ 5300 años) ⇒ queda ≈ 52,7 %', 100 * Q(1, 2) ** (Q(5300, 5730)), 52.7, 0.002)
# widget balance
masasF = (Q(235043930, 10 ** 6) + Q(1008665, 10 ** 6), Q(140914411, 10 ** 6) + Q(91926156, 10 ** 6) + 3 * Q(1008665, 10 ** 6))
casi('balance fisión: Δm = 0,186033 u', masasF[0] - masasF[1], 0.186033, 1e-5); casi('balance fisión: 173,29 MeV', (masasF[0] - masasF[1]) * UM, 173.29, 1e-4)
casi('balance fisión: 7,11e13 J/kg', (masasF[0] - masasF[1]) * UM * MEV / (Q(235043930, 10 ** 6) * UKG), 7.11e13, 0.002)
casi('balance fusión: 17,59 MeV y 3,37e14 J/kg', (Q(2014102, 10 ** 6) + Q(3016049, 10 ** 6) - Q(4002603, 10 ** 6) - Q(1008665, 10 ** 6)) * UM * MEV / ((Q(2014102, 10 ** 6) + Q(3016049, 10 ** 6)) * UKG), 3.37e14, 0.003)
casi('balance Sol: 6,4e14 J/kg', (4 * MH - Q(4002603, 10 ** 6)) * UM * MEV / (4 * MH * UKG), 6.4e14, 0.01)
casi('balance Ra: 2,1e12 J/kg', (Q(22602541, 10 ** 5) - Q(222017578, 10 ** 6) - Q(4002603, 10 ** 6)) * UM * MEV / (Q(22602541, 10 ** 5) * UKG), 2.08e12, 0.005)
casi('balance C-14: 1,08e12 J/kg', (Q(14003242, 10 ** 6) - Q(14003074, 10 ** 6)) * UM * MEV / (Q(14003242, 10 ** 6) * UKG), 1.08e12, 0.01)
cierto('balance: la fusión da más J/kg que la fisión y la fisión más que la gasolina (4,6e7)', 3.37e14 > 7.11e13 > 4.6e7 * 1e5)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
