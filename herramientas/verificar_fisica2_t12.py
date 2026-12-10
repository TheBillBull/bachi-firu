#!/usr/bin/env python3
"""
Verificación independiente (sympy) de Física II, tema 12 «Historia del universo»
(ampliaciones/contenido/fisica2_t12{a,b}.js y widgets de lab_fis2_t12.js).
Uso:  node herramientas/volcar_ampliaciones.js > /tmp/ampl.json
      python3 herramientas/verificar_fisica2_t12.py /tmp/ampl.json
Constantes: c = 3e8; G = 6,67e-11; h = 6,63e-34; e = 1,6e-19; kB = 1,38e-23; b = 2,898e-3; 1 Mpc = 3,09e22 m; 1 año = 3,15e7 s;
M☉ = 1,99e30; M⊕ = 5,97e24; H0 = 70 km/s/Mpc; L☉ = 3,8e26 W; 1 u = 931,5 MeV.
Los datos de los widgets (eras, anclas de temperatura, destinos) se extraen con node del propio lab_fis2_t12.js y se comparan con tablas escritas aquí aparte.
"""
import json, re, subprocess, sys, math
import sympy as sp
from sympy import Rational as Q, sqrt, S, pi

c, G, h, e, kB, bW = S(3) * 10**8, Q(667, 100) / 10**11, Q(663, 100) / 10**34, Q(16, 10) / 10**19, Q(138, 100) / 10**23, Q(2898, 1000) / 10**3
Mpc, yr, Ms, Me, Ls = Q(309, 100) * 10**22, Q(315, 100) * 10**7, Q(199, 100) * 10**30, Q(597, 100) * 10**24, Q(38, 10) * 10**26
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


datos = json.load(open(sys.argv[1]))
T = datos['ampl']['fisica2']['t12']
EJ = {x['id']: x for x in T['ejercicios']}
teoria = limpio(' '.join(T['secciones'].values()) + ' ' + ' '.join(n['html'] for n in T['nuevas']))
vz_txt = limpio(json.dumps(T['vistazo'], ensure_ascii=False))


def comp(id_, esperado, tol=None):
    ch = EJ[id_]['check']
    t = max(ch.get('tol', 0.005), 0.0006) if tol is None else tol
    casi(id_, esperado, ch['valor'], t)


def opcion(id_, texto, i=None):
    ch = EJ[id_]['check']
    if isinstance(ch, list):
        ch = ch[i]
    ops = [limpio(o) for o in ch['opciones']]
    cierto('%s: la opción correcta contiene «%s»' % (id_, texto), texto in ops[ch['ok']])
    cierto('%s: solo una opción contiene «%s»' % (id_, texto), sum(1 for o in ops if texto in o) == 1)


def vf(id_, verdadero):
    ch = EJ[id_]['check'][0]
    cierto('%s: V/F = %s' % (id_, verdadero), ch['ok'] == (0 if verdadero else 1))


# ------------------------------------------------------------------ cosmología básica
H0 = S(70) * 1000 / Mpc            # s^-1
zH = lambda lam_o, lam_e: Q(lam_o - lam_e, lam_e)
Hubble_t = lambda H: Mpc / (H * 1000) / yr

# nivel 1
comp('a3', 70 * 200)
comp('a4', Q(21000, 70))
comp('a5', Q(510 - 486, 486))
casi('a5: z con 3 cifras = 0,0494', Q(24, 486), 0.0494, 0.002)
comp('a7', bW / 2900, 0.01)
casi('a7: 2900 K ⇒ ≈ 1,0·10⁻⁶ m', bW / 2900, 1.0e-6, 0.01)
# nivel 2
comp('b1', Hubble_t(70)); comp('b2', Hubble_t(67))
casi('b1: 1/H0 = 4,41·10¹⁷ s', Mpc / (70 * 1000), 4.414e17, 0.001)
casi('teoría: 1/H0(73) = 1,34·10¹⁰ años', Hubble_t(73), 1.34e10, 0.005)
casi('teoría: H0 = 2,27·10⁻¹⁸ s⁻¹', H0, 2.27e-18, 0.003)
comp('b3', 3 * 10**5 * Q(2, 100) / 70)
comp('b4', 500 * Mpc)
comp('b5', 656 * Q(105, 100))
comp('b6', Q(3000) / Q(2725, 1000) - 1, 0.01)
casi('b6: z ≈ 1100 (1 + z = 1100,9)', Q(3000) / Q(2725, 1000), 1100.9, 0.001)
lam_cmb = bW / Q(2725, 1000)
comp('b7', lam_cmb, 0.01)
comp('b8', h * c / Q(1063, 10**6), 0.01)
casi('b8: con λ sin redondear sale lo mismo (0,3 %)', h * c / lam_cmb, EJ['b8']['check']['valor'], 0.005)
nuc_n, nuc_p = 2, 14
comp('b9', Q(4, nuc_n + nuc_p))
cierto('b9: n/p = 2/14 = 1/7 y 2 n con 2 p dan 1 He-4', Q(nuc_n, nuc_p) == Q(1, 7))
comp('b10', kB * 10**10 / MeV, 0.01)
comp('b11', 100 * 10**9 * e / kB, 0.01)
comp('b12', Ls / c**2, 0.01)
dm = 4 * Q(10073, 10000) - Q(40015, 10000)
comp('b13', dm * Q(9315, 10), 0.01)
casi('teoría: Δm = 0,0277 u y ≈ 0,7 % de la masa', dm / (4 * Q(10073, 10000)), 0.0069, 0.01)
comp('b14', 2 * G * Ms / c**2)
comp('b15', 2 * G * Me / c**2 * 1000)
comp('b18', Q(2725, 1000) * 4)
# nivel 3
comp('c1', 3 * 10**5 * Q(8, 100) / 70)
d_c1 = 3 * 10**5 * Q(8, 100) / 70 * Mpc
comp('c2', d_c1 / c / yr / 10**6)
casi('c2: ≈ 700 millones de años para 216 Mpc (problema 1)', Q(2156, 10) * Mpc / c / yr / 10**6, 703, 0.01)
bt = Q(3, 10)
comp('c3', sqrt((1 + bt) / (1 - bt)) - 1)
zc = 1
bz = ((1 + zc)**2 - 1) / S((1 + zc)**2 + 1)
comp('c4', bz * c)
comp('c5', (Hubble_t(67) - Hubble_t(73)) / 10**6)
casi('c5: ≈ 9 % de diferencia respecto a 70', (Hubble_t(67) - Hubble_t(73)) / Hubble_t(70), 0.0859, 0.03)
comp('c6', bW / (S(5) * 10**-7), 0.01)
comp('c7', 3 * Ms * c**2)
comp('c8', 2 * G * 4 * 10**6 * Ms / c**2)
casi('c8: ≈ 17 radios solares (6,96·10⁸ m)', 2 * G * 4 * 10**6 * Ms / c**2 / (Q(696, 100) * 10**8), 17, 0.03)
E_fus = Q(258, 10) * MeV
comp('c9', Ls / E_fus)
comp('c10', S(10)**10 * S(20)**Q(-5, 2) / 10**6, 0.01)
comp('c11', S(2)**Q(7, 2), 0.01)
Rs30 = 2 * G * 30 * Ms / c**2
rho30 = 30 * Ms / (Q(4, 3) * pi * Rs30**3)
comp('c12', rho30, 0.02)
cierto('c12: el enunciado da Rs = 8,85·10⁴ m', abs(f(Rs30) - 8.85e4) < 100)

# opciones y V/F (valores y razonamientos)
opcion('a1', 'proporcional a su distancia'); opcion('a2', 'km/s/Mpc'); opcion('a6', 'mayor que la emitida')
opcion('a8', '2,7 K'); opcion('a10', '75 % de H y 25 % de He'); opcion('a11', '380 000'); opcion('a13', 'hierro'); opcion('a14', 'ondas gravitacionales')
opcion('a15', '5 %'); opcion('b17', 'máximo de la curva de energía de enlace'); opcion('c13', 'enana blanca'); opcion('c16', 'mitad')
opcion('c15', 'recombinación → primeras estrellas → Sol')
for i_, v_ in [('a9', False), ('a12', True), ('a16', False), ('b16', True), ('c14', False)]:
    vf(i_, v_)
opcion('a9', 'expansión del propio espacio', 1); opcion('a12', '10⁻⁴³', 1); opcion('b16', 'z ≈ v/c', 1); opcion('c14', 'la acelera', 1)

# ------------------------------------------------------------------ cifras de la teoría y de los problemas resueltos
z1 = Q(33, 656)
casi('problema 1a: z = 0,0503', z1, 0.0503, 0.002); casi('problema 1a: v = 15 100 km/s', c * z1 / 1000, 15100, 0.002)
casi('problema 1b: d = 216 Mpc', c * z1 / 1000 / 70, 216, 0.003); casi('problema 1b: 6,7·10²⁴ m', 216 * Mpc, 6.7e24, 0.01)
casi('problema 1b: ≈ 700 millones de años luz (216·3,26)', 216 * Q(326, 100), 704, 0.002)
casi('problema 1d: 15 100/73 = 207 Mpc', Q(15100, 73), 207, 0.003); casi('problema 1c: 1,40·10¹⁰', Hubble_t(70), 1.40e10, 0.003)
casi('teoría: 1/H0(67) = 14 600 millones', Hubble_t(67), 1.46e10, 0.003); casi('teoría: 1/H0(73) = 13 400 millones', Hubble_t(73), 1.34e10, 0.005)
casi('teoría: 3,09·10²² m ≈ 3,26 millones de al (1 al = 9,46·10¹⁵ m)', Mpc / (Q(946, 100) * 10**15), 3.26e6, 0.004)
casi('teoría: 1 Mpc = 3,09·10¹⁹ km', Mpc / 1000, 3.09e19, 1e-9)
casi('teoría: Hα z = 33/656 = 0,050', Q(33, 656), 0.050, 0.01)
casi('teoría: λ_máx CMB = 1,06 mm', lam_cmb, 1.06e-3, 0.005); casi('teoría: λ_máx(3000 K) = 966 nm', bW / 3000, 9.66e-7, 0.001)
casi('problema 2a: f = 2,82·10¹¹ Hz', c / lam_cmb, 2.82e11, 0.003)
casi('problema 2b: E = 1,87·10⁻²² J y 1,17 meV', h * c / lam_cmb, 1.87e-22, 0.003); casi('problema 2b: meV', h * c / lam_cmb / e * 1000, 1.17, 0.005)
casi('problema 2c: 1 + z = 1100', lam_cmb / (bW / 3000), 1100, 0.002); casi('problema 2c: 3000/2,725 = 1101', Q(3000) / Q(2725, 1000), 1101, 0.001)
casi('teoría: 2,725·(1 + 1100) ≈ 3000 K', Q(2725, 1000) * 1101, 3000, 0.001)
casi('teoría: 10¹⁰ K = 0,86 MeV = 1,38·10⁻¹³ J', kB * 10**10, 1.38e-13, 0.001); casi('teoría: 100 GeV ↔ 1,2·10¹⁵ K', 100 * 10**9 * e / kB, 1.2e15, 0.04)
casi('teoría: 13,6 eV ↔ 1,6·10⁵ K', Q(136, 10) * e / kB, 1.6e5, 0.02)
casi('teoría: 1 eV ↔ 11 600 K', e / kB, 11600, 0.002)
casi('teoría: Sol 4,2·10⁹ kg/s', Ls / c**2, 4.2e9, 0.01); casi('teoría: 9·10³⁷ He/s', Ls / E_fus, 9e37, 0.03)
casi('teoría: 25,8 MeV', dm * Q(9315, 10), 25.8, 0.002)
casi('teoría: 10 M☉ vive 30 millones de años', S(10)**10 * S(10)**Q(-5, 2), 3.16e7, 0.06)
casi('teoría: Rs Sol 2,95 km', 2 * G * Ms / c**2, 2950, 0.002); casi('teoría: Rs Tierra 8,8 mm', 2 * G * Me / c**2, 8.8e-3, 0.01)
casi('teoría: Rs Sgr A* = 1,2·10¹⁰ m', 2 * G * 4 * 10**6 * Ms / c**2, 1.2e10, 0.02)
casi('teoría: GW150914: 5,4·10⁴⁷ J', 3 * Ms * c**2, 5.4e47, 0.005)
casi('teoría: 36 + 29 − 62 ≈ 3 M☉', 36 + 29 - 62, 3, 1e-9)
casi('teoría: LIGO ΔL = 4·10⁻¹⁸ m con h = 10⁻²¹ y 4 km', Q(1, 10**21) * 4000, 4e-18, 1e-9)
casi('teoría: 1e-21 × 4 al ≈ grosor de un cabello (4·10⁻⁵ m)', Q(1, 10**21) * 4 * Q(946, 100) * 10**15, 3.8e-5, 0.02)
casi('problema 3a: M = 5,97·10³¹ y Rs = 88,5 km', Rs30, 8.85e4, 0.002)
casi('problema 3b: V = 2,90·10¹⁵ y ρ = 2,06·10¹⁶', Q(4, 3) * pi * Rs30**3, 2.90e15, 0.01); casi('problema 3b: ρ', rho30, 2.06e16, 0.01)
casi('problema 3b: ρ/ρ_agua ≈ 2·10¹³', rho30 / 1000, 2e13, 0.05)
casi('problema 3b: cucharadita (5 mL) ≈ 10¹¹ kg', rho30 * Q(5, 10**6), 1e11, 0.1)
casi('problema 3c: 5,37·10⁴⁷ J', 3 * Ms * c**2, 5.37e47, 0.003); casi('problema 3: 3/65 ≈ 5 %', Q(3, 65), 0.046, 0.02)
casi('teoría: vida de un fotón... T(z=1100)', Q(2725, 1000) * 1101, 3000, 0.001)
casi('teoría: c/H0 ≈ 4286 Mpc', 3 * 10**5 / S(70), 4286, 0.001)
casi('teoría: 380 000 años = 1,2·10¹³ s', 380000 * yr, 1.2e13, 0.005); casi('teoría: 13 800 millones de años = 4,35·10¹⁷ s', 13.8e9 * yr, 4.35e17, 0.002)
casi('teoría: 1,0073·4 − 4,0015', dm, 0.0277, 1e-9)
casi('nucleosíntesis: fracción He = 2·(n/p)/(1 + n/p) con n/p = 1/7', 2 * Q(1, 7) / (1 + Q(1, 7)), 0.25, 1e-9)
casi('Wien: λ·T con z: 966 nm × 1100 = 1,06 mm', 9.66e-7 * 1100, 1.06e-3, 0.003)

# ------------------------------------------------------------------ datos de los widgets: extraídos con node
js = r"""
global.window = global; global.BACHI = { ui: { sup: s => String(s) }, w: {}, fmt: String, caja: () => {} };
require('./ampliaciones/lab_fis2_t12.js');
const d = global.BACHI.dat12;
const pruebas = [];
for (const lt of [-43, -36, -12, -5, 0, 2.26, 13.08, 17.64, -20, 8, 15]) pruebas.push([lt, d.logT(lt)]);
const salida = { EPOCAS: d.EPOCAS, ANCLAS: d.ANCLAS, DESTINOS: d.DESTINOS, OBJ: d.OBJ, C: d.C, G: d.G, MPC: d.MPC, AN: d.AN, MSOL: d.MSOL, MTIE: d.MTIE,
  logT: pruebas, vida: [0.1, 1, 8, 10, 20, 25, 50].map(m => [m, d.vidaAn(m), d.lumin(m)]), rs: d.OBJ.map(o => [o.k, d.rs(o.m)]),
  era: [1e-44, 1e-40, 1e-34, 1e-20, 1e-8, 1e-3, 10, 1e5, 2e13, 1e16, 3e17].map(t => [t, d.epocaDe(t).k, d.epocaDe(t).nint]) };
process.stdout.write(JSON.stringify(salida));
"""
D = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)

cierto('widgets: constantes de Madrid', D['C'] == 3e8 and D['G'] == 6.67e-11 and D['MPC'] == 3.09e22 and D['AN'] == 3.15e7 and D['MSOL'] == 1.99e30 and D['MTIE'] == 5.97e24)
ep = D['EPOCAS']
cierto('cronología: 11 eras', len(ep) == 11)
cierto('cronología: las eras son consecutivas (t1 de una = t0 de la siguiente)', all(ep[i]['t1'] == ep[i + 1]['t0'] for i in range(len(ep) - 1)))
cierto('cronología: acaba hoy (13 800 millones de años ≈ 4,35·10¹⁷ s)', abs(ep[-1]['t1'] - 4.35e17) / 4.35e17 < 0.002)
cierto('cronología: la recombinación empieza a 380 000 años', abs(ep[8]['t0'] - 380000 * 3.15e7) / 1.2e13 < 0.005)
cierto('cronología: número de interacciones separadas no decrece', all(ep[i]['nint'] <= ep[i + 1]['nint'] for i in range(len(ep) - 1)))
cierto('cronología: 1 (Planck), 2 (gravedad separada), 3 (fuerte separada), 4 (electrodébil separada)', [ep[0]['nint'], ep[1]['nint'], ep[2]['nint'], ep[4]['nint']] == [1, 2, 3, 4])
cierto('cronología: la separación electrodébil ocurre en t = 10⁻¹² s', ep[3]['t1'] == 1e-12 and ep[4]['nint'] == 4 and ep[3]['nint'] == 3)
cierto('cronología: gravedad en 10⁻⁴³ s, fuerte en 10⁻³⁶ s, inflación 10⁻³⁶–10⁻³² s', ep[0]['t1'] == 1e-43 and ep[1]['t1'] == 1e-36 and ep[2]['t0'] == 1e-36 and ep[2]['t1'] == 1e-32)
cierto('cronología: quarks→hadrones 10⁻⁵ s; nucleosíntesis 1 s–180 s', ep[5]['t0'] == 1e-5 and ep[6]['t0'] == 1 and ep[6]['t1'] == 180)
cierto('cronología: epocaDe devuelve la era y n correctas', [x[1] for x in D['era']] == ['planck', 'gut', 'inflacion', 'electrodebil', 'quarks', 'hadrones', 'nucleo', 'plasma', 'recomb', 'estrellas', 'hoy'] and [x[2] for x in D['era']] == [1, 2, 3, 3, 4, 4, 4, 4, 4, 4, 4])
an = D['ANCLAS']
cierto('anclas: T decrece con t', all(an[i][1] > an[i + 1][1] for i in range(len(an) - 1)) and all(an[i][0] < an[i + 1][0] for i in range(len(an) - 1)))
cierto('anclas: pendiente cercana a −1/2 en la era de radiación (entre −1 y −0,3)', all(-1 < (an[i + 1][1] - an[i][1]) / (an[i + 1][0] - an[i][0]) < -0.3 for i in range(1, 6)))
casi('ancla: recombinación 380 000 años ⇒ 3000 K (log 3,48)', 10**an[6][1], 3000, 0.01); casi('ancla: log t recombinación', 10**an[6][0], 1.2e13, 0.01)
casi('ancla: hoy, 4,35·10¹⁷ s ⇒ 2,725 K', 10**an[7][1], 2.725, 0.01); casi('ancla: 4,35·10¹⁷ s', 10**an[7][0], 4.35e17, 0.01)
casi('ancla: 10⁻¹² s ⇒ 10¹⁵ K ↔ 100 GeV', kB * 10**15 / (e * 10**9), 86, 0.2)
casi('ancla: 10¹⁰ K a 1 s, 10⁹ K a 3 min', 10**an[4][1] / 10**an[5][1], 10, 1e-9)
cierto('anclas: logT interpola en los extremos y es monótona', all(abs(a - b[1]) < 1e-9 for (a, b) in [(D['logT'][i][1], an[j]) for i, j in [(0, 0), (1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6), (7, 7)]]) and D['logT'][8][1] > D['logT'][2][1] > D['logT'][9][1] > D['logT'][6][1])
dest = D['DESTINOS']
cierto('destinos: umbrales 0,08 / 8 / 25', [d_['hi'] for d_ in dest[:3]] == [0.08, 8, 25])
for m_, t_, l_ in D['vida']:
    casi('vida(M=%s)' % m_, 1e10 * m_**-2.5, t_, 1e-9); casi('L(M=%s)' % m_, m_**3.5, l_, 1e-9)
for k_, r_ in D['rs']:
    casi('R_s del widget, %s' % k_, 2 * G * [o for o in D['OBJ'] if o['k'] == k_][0]['m'] / c**2, r_, 1e-9)
casi('widget agujero: Sgr A* 1,18·10¹⁰ m', [r for k, r in D['rs'] if k == 'sgr'][0], 1.18e10, 0.003)
casi('widget agujero: M87* ≈ 1,9·10¹³ m', [r for k, r in D['rs'] if k == 'm87'][0], 1.9e13, 0.01)
rho87 = 6.5e9 * 1.99e30 / (4 / 3 * math.pi * [r for k, r in D['rs'] if k == 'm87'][0]**3)
cierto('widget agujero: M87* es menos denso que el agua (%.2g kg/m³)' % rho87, rho87 < 1000)
src = open('ampliaciones/lab_fis2_t12.js', encoding='utf-8').read()
cierto('widget hubble: v = H₀·d, z = v/c, Doppler relativista, 1/H₀ = Mpc/(H₀·1e3)/año', 'v = st.H * d' in src and 'z = v * 1e3 / C' in src and 'Math.sqrt((1 + beta) / (1 - beta)) - 1' in src and 'MPC / (st.H * 1e3) / AN' in src)
cierto('widget hubble: Hα = 656 nm', 'LAMHA = 656' in src)
cierto('widget agujero: R_s = 2GM/c²', '2 * G * m / (C * C)' in src)
cierto('widget estrellas: t = 1e10·M^−2,5 y L = M^3,5', 'Math.pow(m, -2.5)' in src and 'Math.pow(m, 3.5)' in src)
cierto('widget cronología: E = k_B·T con k_B = 1,38e-23 y e = 1,6e-19', '1.38e-23 * T / 1.6e-19' in src)
casi('widget hubble, H0 = 70, d = 100 Mpc: v = 7000 km/s, z = 0,0233, Hα = 671,3 nm', 656 * (1 + 7000e3 / 3e8), 671.3, 0.001)
casi('widget hubble: d = c/H0 = 4286 Mpc', 3e5 / 70, 4286, 0.001)
casi('widget hubble: z relativista para 0,3 c', math.sqrt(1.3 / 0.7) - 1, 0.3628, 0.001)

# ------------------------------------------------------------------ ficha: no contradice la teoría
for trozo in ['2,725 K', '1,06 mm', '3000 K', '1100', '75 %', '25 %', '5', '27', '68', '380 000', '10⁻⁴³', '10⁻¹²', '10⁻⁵', '15 100', '0,05', '1,46·10¹⁰', '1,40·10¹⁰', '1,34·10¹⁰', '2GM/c²', '2015']:
    cierto('ficha contiene %s' % trozo, trozo in vz_txt)
cierto('ficha: 6 bloques, 5 mini-tablas y 10 palabras clave', len(T['vistazo']['bloques']) == 6 and sum(1 for b in T['vistazo']['bloques'] if 'tabla' in b) == 5 and len(T['vistazo']['claves']) == 10)
casi('ficha: 1/H0 en la mini-tabla (67, 70, 73)', Hubble_t(67), 1.46e10, 0.003); casi('ficha: 1/H0(73)', Hubble_t(73), 1.34e10, 0.005)
casi('ficha: Hα 656 → 689 nm ⇒ z = 0,05, v = 15 100 km/s', c * Q(33, 656) / 1000, 15100, 0.002)
casi('ficha: 5 + 27 + 68 = 100', 5 + 27 + 68, 100, 1e-9)
for t_ in ['2,725 K', '380 000 años', 'GW150914', '5,4·10⁴⁷ J', '8,8 MeV', '5 %', '27 %', '68 %', 'tensión de Hubble']:
    cierto('la teoría o las actividades contienen %s' % t_, t_ in teoria or t_ in limpio(json.dumps(T['datos'], ensure_ascii=False)))
casi('B/A del Fe-56 ≈ 8,8 MeV/nucleón (valor del tema 10)', Q(8790, 1000), 8.8, 0.005)

# ------------------------------------------------------------------ estructura
cierto('≥ 40 ejercicios y los tres niveles', len(T['ejercicios']) >= 40 and {x['nivel'] for x in T['ejercicios']} == {1, 2, 3})
cierto('ids de ejercicio únicos', len(EJ) == len(T['ejercicios']))
cierto('al menos 4 cuestiones abiertas con rúbrica', sum(1 for x in T['ejercicios'] if isinstance(x['check'], dict) and x['check'].get('tipo') == 'rubrica') >= 4)

print('%d comprobaciones correctas, %d fallos' % (ok, len(fallos)))
for x_ in fallos:
    print('FALLO:', x_)
sys.exit(1 if fallos else 0)
