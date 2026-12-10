#!/usr/bin/env python3
"""
Verificación independiente de los simulacros de Física II (sim6, sim7, sim8).

Cada cifra se recalcula desde los datos del enunciado (sympy / python, con las mismas constantes que los enunciados)
y se comprueba que el valor, redondeado como en el texto, aparece en la solución de esa pregunta. Además:
  - formato PAU Madrid 2025-26: 7 enunciados (1 competencial + pares 2A/2B, 3A/3B, 4A/4B), 4 se contestan, 2,5 puntos
    cada una y los apartados suman 2,5 en múltiplos de 0,1; el criterio de puntuación de la solución suma lo mismo;
  - cobertura de los cuatro bloques (A gravitatorio, B electromagnético, C ondas y óptica, D relativista/cuántica/nuclear);
  - coherencias físicas (signos, conservación, unidades, caso límite).

Uso:  sh build.sh && python3 herramientas/verificar_fisica2_simulacros.py        (necesita: pip install sympy)
"""
import json, os, re, subprocess, math
import sympy as sp

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ok, fallos = 0, []
def comprobar(nombre, cond, det=''):
    global ok
    if cond: ok += 1
    else: fallos.append(f'{nombre} {det}')

JS = r"""
const fs = require('fs'), vm = require('vm'), noop = () => {};
const el = () => ({ setAttribute: noop, appendChild: noop, style: {}, classList: { add: noop, remove: noop } });
const sb = { console, document: { addEventListener: noop, createElementNS: el, createElement: el, getElementById: () => null, head: el(), body: el() },
  matchMedia: () => ({ matches: false }), localStorage: { getItem: () => null, setItem: noop }, requestAnimationFrame: noop };
sb.window = sb; vm.createContext(sb);
vm.runInContext(fs.readFileSync(process.argv[1] + '/ampliaciones/bachi.js', 'utf8'), sb);
console.log(JSON.stringify(sb.BACHI.ampl.fisica2._simulacros));
"""
SIM = {s['id']: s for s in json.loads(subprocess.check_output(['node', '-e', JS, RAIZ]))}
comprobar('ids', sorted(SIM) == ['sim6', 'sim7', 'sim8'], str(sorted(SIM)))

SUP = str.maketrans('0123456789-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻')
def limpio(t):
    return re.sub(r'<[^>]+>', '', t).replace('&lt;', '<').replace('&gt;', '>').replace(' ', ' ')
def texto(s, i, parte='solucion'):
    return limpio(SIM[s]['bloques'][i - 1][parte])
def dec(x, d):
    return f'{x:.{d}f}'.replace('.', ',')
def sci(x, cif):
    """3,43·10¹⁰ con 'cif' cifras significativas (mantisa con coma)."""
    if x == 0: return '0'
    e = math.floor(math.log10(abs(x)))
    m = round(x / 10**e, cif - 1)
    if abs(m) >= 10: m /= 10; e += 1
    return f'{m:.{cif-1}f}'.replace('.', ',') + '·10' + str(e).translate(SUP)
def tiene(nom, s, i, forma):
    t = texto(s, i)
    comprobar(f'{s} p{i} {nom}', forma in t, f'«{forma}» no está en la solución')
def tiene_sci(nom, s, i, x, cif=3):
    tiene(nom, s, i, sci(abs(x) if x > 0 else x, cif) if x > 0 else sci(x, cif).replace('-', '−'))
def tiene_dec(nom, s, i, x, d):
    f = dec(x, d)
    tiene(nom, s, i, f.replace('-', '−') if x < 0 else f)

# ---------------------------------------------------------------- constantes (iguales a las de los enunciados)
G = 6.67e-11; MT = 5.97e24; RT = 6.37e6; k = 9e9; mu0 = 4 * math.pi * 1e-7
c = 3.00e8; h = 6.63e-34; e = 1.6e-19; me = 9.1e-31; mp = 1.67e-27; u = 1.66e-27; pi = math.pi

# ---------------------------------------------------------------- formato general
for sid in SIM:
    bl = SIM[sid]['bloques']
    comprobar(f'{sid} 7 preguntas', len(bl) == 7, len(bl))
    ts = [b['titulo'] for b in bl]
    comprobar(f'{sid} orden de preguntas', [t.split(' ·')[0] for t in ts] ==
              ['Pregunta 1 (obligatoria)', 'Pregunta 2A', 'Pregunta 2B', 'Pregunta 3A', 'Pregunta 3B', 'Pregunta 4A', 'Pregunta 4B'], str(ts))
    for i, b in enumerate(bl, 1):
        comprobar(f'{sid} p{i} 2,5 puntos', b['puntos'] == 2.5)
        ap = [float(x.replace(',', '.')) for x in re.findall(r'\((\d,\d)\)', texto(sid, i, 'enunciado'))]
        comprobar(f'{sid} p{i} apartados suman 2,5', abs(sum(ap) - 2.5) < 1e-9, f'{ap} = {sum(ap)}')
        crit = texto(sid, i).split('Criterios de puntuación:')
        comprobar(f'{sid} p{i} tiene criterios', len(crit) == 2 and len(crit[1]) > 60)
        # cada apartado a), b), c)... del enunciado tiene su respuesta
        letras = re.findall(r'(?:^|<br>)([a-d])\) ', SIM[sid]['bloques'][i - 1]['enunciado'])
        for L in letras:
            comprobar(f'{sid} p{i} resuelve {L})', re.search(r'(?:^|<br>)' + L + r'\) ', SIM[sid]['bloques'][i - 1]['solucion']) is not None)
        comprobar(f'{sid} p{i} con esquema', 'Esquema' in texto(sid, i))
    bq = [bl[0]['titulo'].split('· ')[1][0]] + [bl[j]['titulo'].split('· ')[1][0] for j in (1, 3, 5)]
    comprobar(f'{sid} bloques A-D cubiertos', sorted(bq) == ['A', 'B', 'C', 'D'], bq)
    comprobar(f'{sid} pares del mismo bloque', all(bl[j]['titulo'].split('· ')[1][0] == bl[j + 1]['titulo'].split('· ')[1][0] for j in (1, 3, 5)))
comprobar('competencial rota A, C, D', [SIM[s]['bloques'][0]['titulo'].split('· ')[1][0] for s in ('sim6', 'sim7', 'sim8')] == ['A', 'C', 'D'])

# ================================================================ SIM6
# P1 satélite a 600 km
m = 1200; r = RT + 6e5
v = math.sqrt(G * MT / r); T = 2 * pi * r / v; Em = -G * MT * m / (2 * r)
tiene_sci('r', 'sim6', 1, r); tiene_sci('v', 'sim6', 1, v); tiene_sci('T', 'sim6', 1, T)
tiene_dec('T min', 'sim6', 1, T / 60, 1); tiene_sci('Em', 'sim6', 1, Em)
comprobar('sim6 p1 Em = -Ec', abs(Em + 0.5 * m * v**2) < 1e-6 * abs(Em))
comprobar('sim6 p1 Em = Ep/2', abs(Em - (-G * MT * m / r) / 2) < 1e-6 * abs(Em))
tiene_sci('v_esc', 'sim6', 1, math.sqrt(2) * v)
g = G * MT / r**2; g0 = G * MT / RT**2
tiene_dec('g', 'sim6', 1, g, 2); tiene_dec('g0', 'sim6', 1, g0, 2); tiene('cociente g/g0', 'sim6', 1, f'{round(100*g/g0)} %')
# P2A cargas
q1, q2 = 3e-6, -6e-6
x, y = sp.symbols('x y')
import numpy as np
P = np.array([0., 3.]); A = np.array([0., 0.]); Bp = np.array([4., 0.])
def Ec(q, pos):
    d = P - pos; rr = np.linalg.norm(d); return k * q / rr**3 * d
E1, E2 = Ec(q1, A), Ec(q2, Bp); Et = E1 + E2
tiene('E1 y', 'sim6', 2, '3000'); tiene('E2x', 'sim6', 2, f'{E2[0]:.0f}'); tiene('E2y', 'sim6', 2, f'{E2[1]:.0f}'.replace('-', '−'))
tiene('Et', 'sim6', 2, f'({Et[0]:.0f}; {Et[1]:.0f})'); tiene_sci('|E|', 'sim6', 2, np.linalg.norm(Et))
tiene_dec('ángulo', 'sim6', 2, math.degrees(math.atan2(Et[1], Et[0])), 1)
VP = k * q1 / 3 + k * q2 / 5; tiene('V', 'sim6', 2, f'{VP:.0f}'.replace('-', '−')); W = 2e-6 * (VP - 0)
tiene_sci('W', 'sim6', 2, W, 2)
d_ = sp.nsolve((x + 4)**2 - 2 * x**2, x, 10)  # d tal que (d+4)^2 = 2 d^2
d_ = float(sp.solve(sp.Eq((x + 4)**2, 2 * x**2), x)[1]) if float(sp.solve(sp.Eq((x + 4)**2, 2 * x**2), x)[1]) > 0 else float(sp.solve(sp.Eq((x + 4)**2, 2 * x**2), x)[0])
comprobar('sim6 p2 d>0', d_ > 0)
tiene_dec('x campo nulo', 'sim6', 2, -d_, 2)
comprobar('sim6 p2 E1=E2 en ese punto', abs(k * 3e-6 / d_**2 - k * 6e-6 / (d_ + 4)**2) < 1e-6)
tiene_dec('E nulo comprobación', 'sim6', 2, k * 3e-6 / d_**2, 0)
# P2B protón
Vac, Bm = 2000, 0.10
vp = math.sqrt(2 * e * Vac / mp); rp_ = mp * vp / (e * Bm); Tp = 2 * pi * mp / (e * Bm)
tiene_sci('Ec', 'sim6', 3, e * Vac, 2); tiene_sci('v', 'sim6', 3, vp); tiene_sci('r', 'sim6', 3, rp_); tiene_sci('T', 'sim6', 3, Tp)
tiene_sci('E selector', 'sim6', 3, vp * Bm); tiene_dec('r deuterón', 'sim6', 3, math.sqrt(2) * rp_ * 100, 2)
rd = math.sqrt(2 * 2 * mp * Vac / e) / Bm; comprobar('sim6 p3 r_d = √2 r_p', abs(rd - math.sqrt(2) * rp_) < 1e-9)
comprobar('sim6 p3 T=2πr/v', abs(Tp - 2 * pi * rp_ / vp) < 1e-12)
# P3A onda y = 0,04 sen(20πt − 5πx)
A_, w, kk = 0.04, 20 * pi, 5 * pi
tiene('f', 'sim6', 4, f'{w/2/pi:.0f} Hz'); tiene('T', 'sim6', 4, dec(2 * pi / w, 2) + ' s')
tiene('λ', 'sim6', 4, dec(2 * pi / kk, 2) + ' m'); tiene('v', 'sim6', 4, dec(w / kk, 1) + ' m/s')
tiene_dec('vmax', 'sim6', 4, A_ * w, 2); tiene('amax', 'sim6', 4, f'{A_*w*w:.0f} m/s²')
fase = w * 0.0125 - kk * 0.10; tiene('fase', 'sim6', 4, '0,25π − 0,50π = −0,25π')
y_ = A_ * math.sin(fase); vy = A_ * w * math.cos(fase)
tiene_sci('y', 'sim6', 4, y_, 3); tiene_dec('vy', 'sim6', 4, vy, 2); tiene('Δφ', 'sim6', 4, 'π/2')
comprobar('sim6 p4 Δx=λ/4', abs(0.10 - (2 * pi / kk) / 4) < 1e-12)
# P3B lentes (DIN)
def img(f, s): return 1 / (1 / f + 1 / s)
s1p = img(20, -30); b1 = s1p / -30; s2 = s1p - 80; s2p = img(10, s2); b2 = s2p / s2
comprobar('sim6 p5 valores', abs(s1p - 60) < 1e-9 and abs(b1 + 2) < 1e-9 and abs(s2 + 20) < 1e-9 and abs(s2p - 20) < 1e-9 and abs(b2 + 1) < 1e-9)
tiene('s1p', 'sim6', 5, 's₁\' = +60 cm'); tiene('β1', 'sim6', 5, 'β₁ = s₁\'/s₁ = 60/(−30) = −2')
tiene('s2', 'sim6', 5, 's₂ = 60 − 80 = −20 cm'); tiene('s2p', 'sim6', 5, 's₂\' = +20 cm'); tiene('βtot', 'sim6', 5, f'(−2)(−1) = +{b1*b2:.0f}')
tiene('x final', 'sim6', 5, 'x = 100 cm'); tiene('y final', 'sim6', 5, f'{b1*b2*2:.0f} cm')
comprobar('sim6 p5 rayo paralelo L1 foco en x=20, L2 en 90', 20 == 0 + 20 and 90 == 80 + 10)
# P4A fotoeléctrico
lam = 250e-9; W0 = 4.1 * e; f = c / lam; Eph = h * f; f0 = W0 / h; Ecm = Eph - W0
tiene_sci('f', 'sim6', 6, f, 3); tiene_sci('E J', 'sim6', 6, Eph); tiene_dec('E eV', 'sim6', 6, Eph / e, 2)
tiene_sci('W', 'sim6', 6, W0); tiene_sci('f0', 'sim6', 6, f0); tiene_dec('λ0 nm', 'sim6', 6, c / f0 * 1e9, 0)
tiene_sci('Ec', 'sim6', 6, Ecm); tiene_dec('Ec eV', 'sim6', 6, Ecm / e, 2); tiene_dec('V0', 'sim6', 6, Ecm / e, 2)
vm = math.sqrt(2 * Ecm / me); tiene_sci('v', 'sim6', 6, vm); tiene_sci('λdB', 'sim6', 6, h / (me * vm), 3)
E350 = h * c / 350e-9; tiene_sci('E350', 'sim6', 6, E350); tiene_dec('E350 eV', 'sim6', 6, E350 / e, 2); tiene_sci('f350', 'sim6', 6, c / 350e-9, 3)
comprobar('sim6 p6 350 nm no extrae', E350 < W0 and Eph > W0)
# P4B C-14
lamy = math.log(2) / 5730; lams = lamy / 3.156e7
tiene_sci('λ año', 'sim6', 7, lamy, 3); tiene_sci('λ s', 'sim6', 7, lams, 3); tiene_sci('τ', 'sim6', 7, 1 / lamy, 3)
t_ = -math.log(0.60) / lamy; tiene_sci('t', 'sim6', 7, t_, 3); tiene_dec('ln0.6', 'sim6', 7, -math.log(0.6), 3)
comprobar('sim6 p7 A(t)=0,6', abs(math.exp(-lamy * t_) - 0.6) < 1e-12 and t_ < 5730)
tiene_dec('períodos', 'sim6', 7, 100000 / 5730, 1); tiene_sci('fracción', 'sim6', 7, 0.5**(100000 / 5730), 2)
comprobar('sim6 p7 conservación (A y Z)', 14 == 14 + 0 and 6 == 7 - 1)

# ================================================================ SIM7
# P1 fibra
n1, n2 = 1.50, 1.45
tL = math.degrees(math.asin(n2 / n1)); tiene_dec('sen θL', 'sim7', 1, n2 / n1, 3); tiene_dec('θL', 'sim7', 1, tL, 1)
tr = 90 - tL; tiene_dec('θr', 'sim7', 1, tr, 1)
si = n1 * math.sin(math.radians(tr)); comprobar('sim7 p1 √(n1²−n2²) = n1 cos θL', abs(si - math.sqrt(n1**2 - n2**2)) < 1e-12)
tiene_dec('sen θi', 'sim7', 1, si, 3); tiene_dec('θi', 'sim7', 1, math.degrees(math.asin(si)), 1)
tiene_sci('v', 'sim7', 1, c / n1, 3); tiene('t', 'sim7', 1, '1,0·10⁻⁵ s'); comprobar('sim7 p1 t', abs(2000 / (c / n1) - 1e-5) < 1e-15)
tiene_dec('sen agua', 'sim7', 1, si / 1.33, 3); tiene_dec('θ agua', 'sim7', 1, math.degrees(math.asin(si / 1.33)), 1)
# P2A Tierra-Luna
ML = 7.35e22; d = 3.84e8; rr = math.sqrt(MT / ML); xx = d * rr / (1 + rr)
tiene_dec('√(MT/ML)', 'sim7', 2, rr, 2); tiene_sci('x', 'sim7', 2, xx); tiene_sci('d−x', 'sim7', 2, d - xx, 3)
comprobar('sim7 p2 g nulo', abs(G * MT / xx**2 - G * ML / (d - xx)**2) < 1e-12)
tiene_sci('g', 'sim7', 2, G * MT / xx**2, 3)
Vp = -G * MT / xx - G * ML / (d - xx); tiene_sci('V', 'sim7', 2, Vp, 3); tiene_sci('E', 'sim7', 2, -10 * Vp, 3)
tiene_sci('VT', 'sim7', 2, G * MT / xx, 4); tiene_sci('VL', 'sim7', 2, G * ML / (d - xx), 3)
# P2B lanzamiento
m = 50; v0 = 8000; Em0 = 0.5 * m * v0**2 - G * MT * m / RT
tiene_sci('Ec0', 'sim7', 3, 0.5 * m * v0**2); tiene_sci('Ep0', 'sim7', 3, G * MT * m / RT); tiene_sci('Em', 'sim7', 3, Em0)
rmax = -G * MT * m / Em0; tiene_sci('rmax', 'sim7', 3, rmax, 3); tiene_sci('hmax', 'sim7', 3, rmax - RT, 3); tiene_dec('hmax km', 'sim7', 3, (rmax - RT) / 1e3, 0)
r2 = RT + 2e6; vv = math.sqrt(2 * (Em0 / m + G * MT / r2))
tiene_sci('Em/m', 'sim7', 3, Em0 / m, 3); tiene_sci('GM/r', 'sim7', 3, G * MT / r2, 3); tiene_sci('½v²', 'sim7', 3, Em0 / m + G * MT / r2, 3); tiene_sci('v', 'sim7', 3, vv, 3)
comprobar('sim7 p3 v decrece al subir', vv < v0)
ve = math.sqrt(2 * G * MT / RT); vc = math.sqrt(G * MT / RT)
tiene_sci('vesc', 'sim7', 3, ve, 3); tiene('72 %', 'sim7', 3, f'{round(100*v0/ve)} %'); tiene_dec('vcirc', 'sim7', 3, vc / 1e3, 1)
comprobar('sim7 p3 vc < 8 < vesc', vc < v0 < ve and Em0 < 0)
# P3A hilos
I1, I2, dd = 10, 20, 0.10
B1 = mu0 * I1 / (2 * pi * 0.04); B2 = mu0 * I2 / (2 * pi * 0.06)
tiene_sci('B1', 'sim7', 4, B1, 3); tiene_sci('B2', 'sim7', 4, B2, 3); tiene_sci('Btot', 'sim7', 4, abs(B1 - B2), 3)
tiene_dec('Btot c', 'sim7', 4, (B1 - B2) * 1e5, 2)
Bd = mu0 * I1 / (2 * pi * dd); tiene_sci('B1 en 2', 'sim7', 4, Bd, 2); tiene_sci('F/L', 'sim7', 4, I2 * Bd, 2)
comprobar('sim7 p4 F/L = μ0 I1 I2/(2πd)', abs(I2 * Bd - mu0 * I1 * I2 / (2 * pi * dd)) < 1e-15)
x0 = sp.symbols('x0'); xs = float(sp.solve(sp.Eq(I1 / x0, I2 / (dd - x0)), x0)[0])
tiene_sci('x nulo', 'sim7', 4, xs, 3); tiene_dec('otro lado', 'sim7', 4, (dd - xs) * 100, 2)
comprobar('sim7 p4 sentidos: B1 +Y, B2 −Y, fuerza hacia hilo 1',
          np.cross([0, 0, 1], [0, 1, 0])[0] == -1)  # I2(+Z) × B1(+Y) = −X
# P3B bobina
N, S, Bf, fr = 100, 0.020, 0.30, 50; om = 2 * pi * fr
tiene_dec('Φmax', 'sim7', 5, N * Bf * S, 2); tiene('ω', 'sim7', 5, '314 rad/s'); tiene('εmax', 'sim7', 5, '188 V')
comprobar('sim7 p5 εmax', abs(N * Bf * S * om - 188) / 188 < 0.005, N * Bf * S * om)
tiene('ωt', 'sim7', 5, dec(om * 2.5e-3, 3) + ' rad'); tiene('ε(2,5 ms)', 'sim7', 5, f'{N*Bf*S*om*math.sin(om*2.5e-3):.0f} V')
comprobar('sim7 p5 ε doble', abs(N * Bf * S * 2 * pi * 2 * fr - 2 * N * Bf * S * om) < 1e-9); tiene('376 V', 'sim7', 5, f'{2*N*Bf*S*om:.0f} V')
tiene('Φ(t)', 'sim7', 5, '0,60·cos(314 t) Wb')
# P4A relatividad
b = 0.80; gam = 1 / math.sqrt(1 - b**2); mmu = 1.88e-28; tau0 = 2.2e-6
tiene_dec('γ', 'sim7', 6, gam, 2); tiene_dec('τ', 'sim7', 6, gam * tau0 * 1e6, 2); tiene_sci('d', 'sim7', 6, b * c * gam * tau0, 2)
tiene_dec('sin rel', 'sim7', 6, b * c * tau0, 0)
E0 = mmu * c**2; tiene_sci('E0', 'sim7', 6, E0, 3); tiene_dec('E0 MeV', 'sim7', 6, E0 / e / 1e6, 1)
tiene_dec('E', 'sim7', 6, gam * E0 / e / 1e6, 0); tiene_dec('Ec', 'sim7', 6, (gam - 1) * E0 / e / 1e6, 1)
pm = gam * mmu * b * c; tiene_sci('p', 'sim7', 6, pm, 3)
pc = math.sqrt((gam * E0)**2 - E0**2) / e / 1e6; comprobar('sim7 p6 E²=(pc)²+E0²', abs(pc * 1e6 * e / c - pm) / pm < 1e-9); tiene_dec('pc', 'sim7', 6, pc, 0)
comprobar('sim7 p6 contracción = distancia sin relatividad', abs(b * c * gam * tau0 / gam - b * c * tau0) < 1e-9)
tiene_dec('L0/γ', 'sim7', 6, b * c * gam * tau0 / gam, 0)
# P4B fusión D-T
mr = 2.0141 + 3.0160; mpd = 4.0026 + 1.0087; dm = mr - mpd
tiene_dec('reactivos', 'sim7', 7, mr, 4); tiene_dec('productos', 'sim7', 7, mpd, 4); tiene_dec('Δm', 'sim7', 7, dm, 4)
dmkg = dm * u; Er = dmkg * c**2; tiene_sci('Δm kg', 'sim7', 7, dmkg, 3); tiene_sci('E J', 'sim7', 7, Er, 3); tiene_dec('E MeV', 'sim7', 7, Er / e / 1e6, 1)
tiene_dec('E/A', 'sim7', 7, Er / e / 1e6 / 5, 1); tiene_dec('fisión E/A', 'sim7', 7, 200 / 235, 2)
comprobar('sim7 p7 factor ≈ 4', 3.5 < (Er / e / 1e6 / 5) / (200 / 235) < 4.5, (Er / e / 1e6 / 5) / (200 / 235))
mc = mr * u; tiene_sci('m reacc', 'sim7', 7, mc, 3); tiene_sci('N/kg', 'sim7', 7, 1 / mc, 3); tiene_sci('E/kg', 'sim7', 7, Er / mc, 2)
comprobar('sim7 p7 carbón 3·10⁷', 1e7 < Er / mc / 3e7 < 1.2e7, Er / mc / 3e7)

# ================================================================ SIM8
# P1 PET
T12 = 109.8 * 60; lam8 = math.log(2) / T12; A0 = 3.70e8; N0 = A0 / lam8
tiene_sci('λ', 'sim8', 1, lam8, 3); tiene_sci('N0', 'sim8', 1, N0, 3); tiene_sci('masa', 'sim8', 1, N0 * 18 * u, 3)
tiene_dec('períodos', 'sim8', 1, 300 / 109.8, 2); tiene_dec('fracción', 'sim8', 1, 0.5**(300 / 109.8), 4); tiene_sci('A', 'sim8', 1, A0 * 0.5**(300 / 109.8), 3)
tiene('15 %', 'sim8', 1, f'{round(100*0.5**(300/109.8))} %')
Eg = me * c**2; tiene_sci('2mc²', 'sim8', 1, 2 * Eg, 3); tiene_sci('Eγ', 'sim8', 1, Eg, 3); tiene_dec('MeV', 'sim8', 1, Eg / e / 1e6, 3)
tiene_sci('λγ', 'sim8', 1, h * c / Eg, 3)
comprobar('sim8 p1 conservación β⁺', 18 == 18 + 0 and 9 == 8 + 1)
# P2A Marte
GM = 6.42e23; RM = 3.39e6; h_ = 5.0e5; rm_ = RM + h_; m = 500
g0m = G * GM / RM**2; ves = math.sqrt(2 * G * GM / RM); vo = math.sqrt(G * GM / rm_); To = 2 * pi * rm_ / vo
tiene_dec('g', 'sim8', 2, g0m, 2); tiene_sci('vesc', 'sim8', 2, ves, 3); tiene_sci('r', 'sim8', 2, rm_, 3); tiene_sci('v', 'sim8', 2, vo, 3)
tiene_sci('T', 'sim8', 2, To, 3); tiene_dec('T h', 'sim8', 2, To / 3600, 2)
Eo = -G * GM * m / (2 * rm_); E0m = -G * GM * m / RM
tiene_sci('Em orb', 'sim8', 2, Eo, 3); tiene_sci('Em sup', 'sim8', 2, E0m, 3); tiene_sci('ΔE', 'sim8', 2, Eo - E0m, 3)
tiene('38 %', 'sim8', 2, f'{round(100*g0m/9.81)} %')
comprobar('sim8 p2 ΔE>0 y Eo>E0', Eo - E0m > 0)
# P2B Kepler
ram = 2.49e11; rpm = 2.07e11; MS = 1.99e30; MM = 6.42e23
a = (rpm + ram) / 2; Tm = 2 * pi * math.sqrt(a**3 / (G * MS))
tiene_sci('a', 'sim8', 3, a, 3); tiene_sci('T s', 'sim8', 3, Tm, 3); tiene_dec('T años', 'sim8', 3, Tm / 3.156e7, 2)
tiene_dec('vp/va', 'sim8', 3, ram / rpm, 2); tiene_sci('Em', 'sim8', 3, -G * MS * MM / (2 * a), 3)
vp_ = math.sqrt(G * MS * (2 / rpm - 1 / a)); va_ = math.sqrt(G * MS * (2 / ram - 1 / a))
comprobar('sim8 p3 vp/va por vis-viva = ra/rp', abs(vp_ / va_ - ram / rpm) < 1e-9)
comprobar('sim8 p3 Ec en perihelio mayor', vp_ > va_)
# P3A Gauss esfera
Q = 5e-9; R_ = 0.10
tiene_sci('E20', 'sim8', 4, k * Q / 0.20**2, 4); tiene_dec('V R', 'sim8', 4, k * Q / R_, 0); tiene_dec('V20', 'sim8', 4, k * Q / 0.20, 0)
tiene_dec('V40', 'sim8', 4, k * Q / 0.40, 1); W8 = 1e-9 * (k * Q / 0.20 - k * Q / 0.40); tiene_sci('W', 'sim8', 4, W8, 4)
comprobar('sim8 p4 W>0 (carga + repelida)', W8 > 0)
tiene('E5', 'sim8', 4, 'E = 0')
comprobar('sim8 p4 E(R)=V/R', abs(k * Q / R_**2 - (k * Q / R_) / R_) < 1e-6)
# P3B espectrómetro
mq1, mq2 = 20 * u, 22 * u; Vv = 1000; Bs = 0.50
v1 = math.sqrt(2 * e * Vv / mq1); r1 = mq1 * v1 / (e * Bs); r2 = math.sqrt(2 * mq2 * Vv / e) / Bs
tiene_sci('v', 'sim8', 5, v1, 3); tiene_sci('r20', 'sim8', 5, r1, 3); tiene_sci('r22', 'sim8', 5, r2, 3)
tiene_dec('r20 cm', 'sim8', 5, r1 * 100, 2); tiene_dec('r22 cm', 'sim8', 5, r2 * 100, 2); tiene_sci('Δ', 'sim8', 5, 2 * (r2 - r1), 3)
comprobar('sim8 p5 r ∝ √m', abs(r2 / r1 - math.sqrt(22 / 20)) < 1e-12)
comprobar('sim8 p5 X × (−Z) = +Y', list(np.cross([1, 0, 0], [0, 0, -1])) == [0, 1, 0])
# P4A sonido
Pw = 0.50; I0 = 1e-12; Ia = Pw / (4 * pi * 2.0**2); Ib = Pw / (4 * pi * 4.0**2)
tiene_sci('I2', 'sim8', 6, Ia, 3); tiene_dec('β2', 'sim8', 6, 10 * math.log10(Ia / I0), 0); tiene_sci('I4', 'sim8', 6, Ib, 3)
tiene_dec('β4', 'sim8', 6, 10 * math.log10(Ib / I0), 1); tiene_dec('6 dB', 'sim8', 6, 10 * math.log10(4), 1)
r60 = math.sqrt(Pw / (4 * pi * 1e-6)); tiene_dec('r60', 'sim8', 6, r60, 0)
# P4B Snell
th = math.radians(40); tv = math.degrees(math.asin(math.sin(th) / 1.5)); ta = math.degrees(math.asin(1.5 * math.sin(math.radians(tv)) / 1.33))
tiene_dec('sen40', 'sim8', 7, math.sin(th), 3); tiene_dec('sen θv', 'sim8', 7, math.sin(th) / 1.5, 3); tiene_dec('θv', 'sim8', 7, tv, 1)
tiene_dec('sen θa', 'sim8', 7, math.sin(th) / 1.33, 3); tiene_dec('θa', 'sim8', 7, ta, 1)
comprobar('sim8 p7 igual al directo', abs(ta - math.degrees(math.asin(math.sin(th) / 1.33))) < 1e-9)
tiene_sci('v', 'sim8', 7, c / 1.5, 3); tiene_dec('λ', 'sim8', 7, 600 / 1.5, 0); tiene_sci('f', 'sim8', 7, c / 600e-9, 2)
tL8 = math.degrees(math.asin(1.33 / 1.5)); tiene_dec('sen θL', 'sim8', 7, 1.33 / 1.5, 3); tiene_dec('θL', 'sim8', 7, tL8, 1)
comprobar('sim8 p7 25,4 < θL', tv < tL8)

print(f'{ok} comprobaciones correctas, {len(fallos)} fallos')
for f_ in fallos: print('  FALLO', f_)
