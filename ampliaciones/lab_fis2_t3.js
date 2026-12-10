/* ============================================================
   Bachi para Firu · Física II, tema 3: campo magnético (widgets nuevos)
   f2_mano      → regla de la mano derecha: F = q·v×B con v y B en seis direcciones
   f2_lorentz   → carga en un campo B uniforme: trayectoria, radio, periodo, hélice
   f2_selector  → selector de velocidades (E y B cruzados) con la trayectoria integrada
   f2_espectro  → espectrómetro de masas: dos isótopos y su separación
   f2_fuentes   → campo de un hilo, una espira y un solenoide
   f2_hilos     → dos hilos paralelos: campo en un punto, fuerza por metro y neutro
   f2_espira    → momento de giro sobre una espira: τ = N·I·A·B·sen θ
   Constantes de Madrid: μ₀ = 4π·10⁻⁷, e = 1,6·10⁻¹⁹ C, m_e = 9,1·10⁻³¹, m_p = 1,67·10⁻²⁷, m_α = 6,64·10⁻²⁷, 1 u = 1,66·10⁻²⁷ kg.
   Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var MU0 = 4 * Math.PI * 1e-7, E = 1.6e-19, PI = Math.PI;
  function cient(x, d) { return U.cient(x, d == null ? 3 : d); }
  function lec(r, v, c) { return U.lec(r, v, c); }
  function lon(x) {
    var a = Math.abs(x);
    if (a >= 1) return fmt(x, 2) + " m";
    if (a >= 1e-2) return fmt(x * 100, 2) + " cm";
    if (a >= 1e-3) return fmt(x * 1e3, 2) + " mm";
    return fmt(x * 1e6, 2) + " µm";
  }
  function tes(x) {
    var a = Math.abs(x);
    if (a >= 1) return fmt(x, 3) + " T";
    if (a >= 1e-3) return fmt(x * 1e3, 3) + " mT";
    return fmt(x * 1e6, 3) + " µT";
  }
  var PART = {
    p: { t: "Protón", q: E, m: 1.67e-27 },
    e: { t: "Electrón", q: -E, m: 9.1e-31 },
    a: { t: "Partícula α", q: 2 * E, m: 6.64e-27 }
  };

  // ============================================================
  // F2_MANO: regla de la mano derecha, F = q v × B
  // ============================================================
  var DIR = {
    d: { v: [1, 0, 0], t: "→ derecha (+x)" }, i: { v: [-1, 0, 0], t: "← izquierda (−x)" },
    a: { v: [0, 1, 0], t: "↑ arriba (+y)" }, b: { v: [0, -1, 0], t: "↓ abajo (−y)" },
    s: { v: [0, 0, 1], t: "⊙ sale del papel (+z)" }, n: { v: [0, 0, -1], t: "⊗ entra en el papel (−z)" }
  };
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function nombreDir(v) {
    for (var k in DIR) if (DIR[k].v[0] === v[0] && DIR[k].v[1] === v[1] && DIR[k].v[2] === v[2]) return DIR[k].t;
    return "—";
  }
  B.w.f2_mano = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Regla de la mano derecha: F = q·v × B");
    cuerpo.innerHTML = '<p class="w-pie" style="margin-top:0">Elige el signo de la carga y las direcciones de <b style="color:var(--pen)">v</b> y de <b style="color:var(--red)">B</b>. Antes de mirar el resultado, aplica tú la regla: dedos de la mano derecha en la dirección de v, gíralos hacia B; el pulgar da v × B.</p>' +
      '<div data-q></div><div data-v></div><div data-b></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { q: 1, v: "d", b: "n" }, g, lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function fichasDir(sel, clave) {
      U.fichas(cuerpo.querySelector(sel), Object.keys(DIR).map(function (k) { return { k: k, t: (clave === "v" ? "v " : "B ") + DIR[k].t.split(" ")[0] }; }), st[clave], function (k) { st[clave] = k; pinta(); });
    }
    U.fichas(cuerpo.querySelector("[data-q]"), [{ k: "1", t: "Carga positiva (+q)" }, { k: "-1", t: "Carga negativa (−q)" }], "1", function (k) { st.q = +k; pinta(); });
    fichasDir("[data-v]", "v"); fichasDir("[data-b]", "b");
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -3, xmax: 3, ymin: -2, ymax: 2, w: 600, h: 280, sinEjes: true, sinY: true, sinGrid: true, etiqueta: "Vectores v, B y F en el plano del papel" });
    function pon(v, x0, y0, cl, et, off) {
      if (v[2] !== 0) { g.texto(x0 + off, y0 + 0.05, v[2] > 0 ? "⊙" : "⊗", { ancla: "middle", clase: cl }); g.texto(x0 + off, y0 - 0.45, et + (v[2] > 0 ? " sale" : " entra"), { ancla: "middle", clase: cl }); }
      else { U.flecha(g, x0, y0, x0 + 1.7 * v[0], y0 + 1.4 * v[1], { clase: "c-" + cl, grosor: 4 }); g.texto(x0 + 1.9 * v[0], y0 + 1.6 * v[1], et, { ancla: "middle", clase: cl }); }
    }
    function pinta() {
      var v = DIR[st.v].v, b = DIR[st.b].v, c = cruz(v, b), F = [c[0] * st.q, c[1] * st.q, c[2] * st.q], nulo = !F[0] && !F[1] && !F[2];
      g.limpiar();
      g.punto(0, 0, { r: 9, clase: st.q > 0 ? "c-red" : "c-pen" }); g.texto(0, 0, st.q > 0 ? "+" : "−", { ancla: "middle", dy: 5, clase: "" });
      pon(v, 0, 0, "pen", "v", -0.55); pon(b, 0, 0, "red", "B", 0.55);
      if (!nulo) pon(F, 0, 0, "ok", "F", 0); else g.texto(0, -1.5, "F = 0 (v ∥ B)", { ancla: "middle", clase: "ok" });
      var paral = nulo;
      lectura.innerHTML =
        lec("v", nombreDir(v), "pen") + lec("B", nombreDir(b), "red") +
        lec("v × B (unitarios)", nulo ? "0 (paralelos)" : nombreDir(c), "") +
        lec("F = q·v × B (q " + (st.q > 0 ? ">" : "<") + " 0)", paral ? "F = 0: la carga no nota el campo" : nombreDir(F), "ok");
      pie.innerHTML = paral ? "Si <b>v</b> y <b>B</b> son paralelos (o antiparalelos), sen θ = 0 y no hay fuerza. Es el caso de una carga que viaja a lo largo de las líneas de campo." :
        "El producto vectorial <b>v × B</b> es perpendicular a los dos. Para una carga <b>negativa</b> la fuerza se invierte: es −(v × B). Truco: con la mano derecha, índice = v, corazón = B, pulgar = v × B.";
    }
    pinta();
  };

  // ============================================================
  // F2_LORENTZ: carga en un campo B uniforme
  // ============================================================
  B.w.f2_lorentz = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Una carga en un campo magnético uniforme");
    cuerpo.innerHTML = '<div data-pre></div><div data-sen></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { p: "p", v: 10, B: 100, th: 90, bz: -1 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    U.fichas(cuerpo.querySelector("[data-pre]"), Object.keys(PART).map(function (k) { return { k: k, t: PART[k].t }; }), "p", function (k) { st.p = k; pinta(); });
    U.fichas(cuerpo.querySelector("[data-sen]"), [{ k: "-1", t: "B entra en el papel ⊗" }, { k: "1", t: "B sale del papel ⊙" }], "-1", function (k) { st.bz = +k; pinta(); });
    U.slider(ctl, { et: "Velocidad", min: 1, max: 100, step: 1, val: st.v, on: function (x) { st.v = x; pinta(); }, fmt: function (x) { return fmt(x * 100, 0) + " km/s"; } });
    U.slider(ctl, { et: "Campo B", min: 1, max: 500, step: 1, val: st.B, on: function (x) { st.B = x; pinta(); }, fmt: function (x) { return fmt(x, 0) + " mT"; } });
    U.slider(ctl, { et: "Ángulo θ", min: 10, max: 90, step: 5, val: st.th, on: function (x) { st.th = x; pinta(); }, fmt: function (x) { return fmt(x, 0) + "°"; } });
    function pinta() {
      var P = PART[st.p], v = st.v * 1e5, Bt = st.B * 1e-3, th = st.th * PI / 180, vp = v * Math.sin(th), vl = v * Math.cos(th);
      var F = Math.abs(P.q) * v * Bt * Math.sin(th), r = P.m * vp / (Math.abs(P.q) * Bt), T = 2 * PI * P.m / (Math.abs(P.q) * Bt), paso = vl * T;
      var fy = -Math.sign(P.q) * st.bz, cy = fy * r, ccw = fy > 0;
      g.rangoIso(0, cy, 1.55 * r); g.limpiar();
      var s = r / 1.1, i, j;   // símbolos del campo
      var cc = g.c, semi = 1.55 * r, sw = semi * (cc.w - cc.izq - cc.der) / (cc.h - cc.arr - cc.abj);
      for (i = -8; i <= 8; i++) for (j = -4; j <= 4; j++) if (Math.abs(i * s * 1.2) < sw * 0.94 && Math.abs(j * s * 1.2) < semi * 0.94) g.texto(i * s * 1.2, cy + j * s * 1.2, st.bz < 0 ? "⊗" : "⊙", { ancla: "middle", dy: 5, clase: "faint" });
      g.arco(0, cy, r, 0, 360, { clase: "c-ok" }).setAttribute("stroke-width", 3);
      g.punto(0, 0, { r: 6, clase: P.q > 0 ? "c-red" : "c-pen" });
      U.flecha(g, 0, 0, 0.55 * r, 0, { clase: "c-pen", grosor: 4 }); g.texto(0.6 * r, 0, "v", { dy: -8, clase: "pen" });
      U.flecha(g, 0, 0, 0, fy * 0.55 * r, { clase: "c-red", grosor: 4 }); g.texto(0.06 * r, fy * 0.55 * r, "F", { dx: 6, clase: "red" });
      g.punto(0, cy, { r: 3, clase: "c-faint" });
      lectura.innerHTML =
        lec("F = |q|·v·B·sen θ", cient(F, 3) + " N", "red") +
        lec("Radio r = m·v⊥/(|q|·B)", cient(r, 3) + " m (" + lon(r) + ")", "ok") +
        lec("Periodo T = 2πm/(|q|·B)", cient(T, 3) + " s", "pen") +
        lec("Frecuencia f = 1/T", cient(1 / T, 3) + " Hz", "pen") +
        lec("Sentido del giro (visto de frente)", (ccw ? "antihorario" : "horario"), "") +
        lec("Paso de la hélice v∥·T", st.th === 90 ? "0 (círculo)" : cient(paso, 3) + " m", "");
      pie.innerHTML = "La fuerza (rojo) es <b>siempre perpendicular a v</b> (azul): cambia la dirección, no el módulo de v; no hace trabajo. <b>T no depende de v</b>: si duplicas v, r se duplica y la vuelta se recorre en el mismo tiempo (idea del ciclotrón). Con θ &lt; 90° la carga describe una <b>hélice</b>: círculo de radio m·v·sen θ/(|q|B) más avance v·cos θ a lo largo de B (aquí se ve la proyección). La figura se reescala sola para que la circunferencia siempre se vea entera. Datos: e = 1,6·10⁻¹⁹ C; m<sub>p</sub> = 1,67·10⁻²⁷ kg; m<sub>e</sub> = 9,1·10⁻³¹ kg; m<sub>α</sub> = 6,64·10⁻²⁷ kg.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -3, xmax: 3, ymin: -2, ymax: 2, w: 600, h: 320, sinEjes: true, sinY: true, etiqueta: "Trayectoria circular de una carga en un campo magnético" });
    pinta();
  };

  // ============================================================
  // F2_SELECTOR: filtro de velocidades (E y B cruzados)
  // ============================================================
  B.w.f2_selector = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Selector de velocidades: E y B cruzados");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { p: "p", v: 50, E: 50, B: 100 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl = {};
    var L = 0.06, D = 0.01;   // longitud de las placas y semiseparación (m)
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "p", t: "Protón" }, { k: "e", t: "Electrón" }, { k: "a", t: "Partícula α" }], "p", function (k) { st.p = k; pinta(); });
    sl.v = U.slider(ctl, { et: "Velocidad v", min: 10, max: 150, step: 1, val: st.v, on: function (x) { st.v = x; pinta(); }, fmt: function (x) { return fmt(x * 10, 0) + " km/s"; } });
    sl.E = U.slider(ctl, { et: "Campo E", min: 10, max: 100, step: 5, val: st.E, on: function (x) { st.E = x; pinta(); }, fmt: function (x) { return fmt(x, 0) + " kV/m"; } });
    sl.B = U.slider(ctl, { et: "Campo B", min: 20, max: 200, step: 5, val: st.B, on: function (x) { st.B = x; pinta(); }, fmt: function (x) { return fmt(x, 0) + " mT"; } });
    function trayecto(P, v0, Ef, Bf) {   // RK4; E hacia −y, B entrando (−z)
      var s = [0, 0, v0, 0], pts = [[0, 0]], n = 400, h = (L / v0) / n, k, chocar = false;
      function f(u) { return [u[2], u[3], (P.q / P.m) * (-u[3] * Bf), (P.q / P.m) * (-Ef + u[2] * Bf)]; }
      for (k = 0; k < n; k++) {
        var a = f(s), b2 = f([s[0] + h / 2 * a[0], s[1] + h / 2 * a[1], s[2] + h / 2 * a[2], s[3] + h / 2 * a[3]]),
          c = f([s[0] + h / 2 * b2[0], s[1] + h / 2 * b2[1], s[2] + h / 2 * b2[2], s[3] + h / 2 * b2[3]]),
          d = f([s[0] + h * c[0], s[1] + h * c[1], s[2] + h * c[2], s[3] + h * c[3]]);
        for (var i = 0; i < 4; i++) s[i] += h / 6 * (a[i] + 2 * b2[i] + 2 * c[i] + d[i]);
        pts.push([s[0], s[1]]);
        if (Math.abs(s[1]) >= D) { chocar = true; break; }
      }
      if (!chocar) pts.push([L + 0.02, s[1] + s[3] / s[2] * 0.02]);
      return { pts: pts, choca: chocar };
    }
    function pinta() {
      var P = PART[st.p], v = st.v * 1e4, Ef = st.E * 1e3, Bf = st.B * 1e-3, v0 = Ef / Bf, Fe = Math.abs(P.q) * Ef, Fm = Math.abs(P.q) * v * Bf;
      var tr = trayecto(P, v, Ef, Bf), cm = 100;
      g.limpiar();
      g.rect(0, -D * cm, L * cm, D * cm, { clase: "z-pen" });
      g.segmento(0, D * cm, L * cm, D * cm, { clase: "c-faint" }); g.segmento(0, -D * cm, L * cm, -D * cm, { clase: "c-faint" });
      g.texto(0.2, D * cm + 0.2, "placa +", { clase: "faint" }); g.texto(0.2, -D * cm - 0.35, "placa −", { clase: "faint" });
      g.texto(L * cm / 2, 0.45, "B ⊗ (entra)", { ancla: "middle", clase: "red" });
      U.flecha(g, L * cm - 0.6, 0.55, L * cm - 0.6, 0.0 - 0.05, { clase: "c-ok", grosor: 2 }); g.texto(L * cm - 0.45, 0.3, "E", { clase: "ok" });
      g.polilinea(tr.pts.map(function (p) { return [p[0] * cm, p[1] * cm]; }), { clase: P.q > 0 ? "c-red" : "c-pen" }).setAttribute("stroke-width", 3);
      var u = tr.pts[tr.pts.length - 1]; g.punto(u[0] * cm, u[1] * cm, { r: 5, clase: tr.choca ? "c-red" : "c-ok" });
      var ok = Math.abs(Fe - Fm) / Fe < 0.005;
      var res = ok ? "pasa en línea recta: F<sub>e</sub> = F<sub>m</sub> (v = E/B)" : (Fm > Fe ? "gana la fuerza magnética" : "gana la fuerza eléctrica") + (tr.choca ? " y choca con una placa" : " y se desvía, pero sale");
      var haciaArriba = (P.q > 0) === (Fm > Fe);
      lectura.innerHTML =
        lec("v seleccionada = E/B", cient(v0, 3) + " m/s", "ok") + lec("v de la partícula", cient(v, 3) + " m/s", "pen") +
        lec("F<sub>e</sub> = |q|·E", cient(Fe, 3) + " N", "red") + lec("F<sub>m</sub> = |q|·v·B", cient(Fm, 3) + " N", "red") +
        lec("Resultado", res + (ok ? "" : (haciaArriba ? " (hacia arriba)" : " (hacia abajo)")), "ancho");
      pie.innerHTML = "Las dos fuerzas son opuestas: sólo se compensan si <b>q·E = q·v·B</b>, es decir <b>v = E/B</b>. La carga y la masa se cancelan, así que el selector deja pasar <b>protones, electrones o α a la misma velocidad</b>. Prueba con el electrón: las dos fuerzas cambian de sentido a la vez y la condición no cambia. Placas de 6 cm, separadas 2 cm.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -0.3, xmax: 8.3, ymin: -1.6, ymax: 1.6, w: 600, h: 260, etx: "x (cm)", ety: "y (cm)", etiqueta: "Trayectoria de una carga entre las placas de un selector de velocidades" });
    pinta();
  };

  // ============================================================
  // F2_ESPECTRO: espectrómetro de masas
  // ============================================================
  var ISO = {
    ne: { t: "Neón: ²⁰Ne y ²²Ne", A: [20, 22], n: ["²⁰Ne⁺", "²²Ne⁺"] },
    cl: { t: "Cloro: ³⁵Cl y ³⁷Cl", A: [35, 37], n: ["³⁵Cl⁺", "³⁷Cl⁺"] },
    c: { t: "Carbono: ¹²C y ¹⁴C", A: [12, 14], n: ["¹²C⁺", "¹⁴C⁺"] }
  };
  var UMA = 1.66e-27;
  B.w.f2_espectro = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Espectrómetro de masas: separar isótopos");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { i: "ne", v: 200, B: 200 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    U.fichas(cuerpo.querySelector("[data-pre]"), Object.keys(ISO).map(function (k) { return { k: k, t: ISO[k].t }; }), "ne", function (k) { st.i = k; pinta(); });
    U.slider(ctl, { et: "Velocidad v", min: 50, max: 500, step: 10, val: st.v, on: function (x) { st.v = x; pinta(); }, fmt: function (x) { return fmt(x, 0) + " km/s"; } });
    U.slider(ctl, { et: "Campo B′", min: 50, max: 500, step: 10, val: st.B, on: function (x) { st.B = x; pinta(); }, fmt: function (x) { return fmt(x, 0) + " mT"; } });
    function pinta() {
      var I = ISO[st.i], v = st.v * 1e3, Bt = st.B * 1e-3, m = I.A.map(function (a) { return a * UMA; });
      var r = m.map(function (mm) { return mm * v / (E * Bt); }), d = r.map(function (x) { return 2 * x; }), rm = Math.max(r[0], r[1]);
      g.rangoIso(rm, rm * 0.55, rm * 1.35); g.limpiar();
      g.segmento(-rm * 0.3, 0, rm * 2.7, 0, { clase: "c-faint" }); g.texto(rm * 2.6, 0, "placa", { ancla: "end", dy: 16, clase: "faint" });
      ["c-red", "c-pen"].forEach(function (cl, k) {
        var pts = [], a; for (a = 0; a <= 180; a += 3) pts.push([r[k] - r[k] * Math.cos(a * PI / 180), r[k] * Math.sin(a * PI / 180)]);
        g.polilinea(pts, { clase: cl }).setAttribute("stroke-width", 3);
        g.punto(d[k], 0, { r: 6, clase: cl }); g.texto(d[k], 0, I.n[k], { ancla: "middle", dy: -12, clase: k ? "pen" : "red" });
      });
      g.punto(0, 0, { r: 5, clase: "c-ok" }); g.texto(0, 0, "entrada", { ancla: "middle", dy: 18, clase: "ok" });
      g.texto(rm * 0.2, rm * 1.15, "B′ ⊙ (sale del papel)", { clase: "red" });
      lectura.innerHTML =
        lec("r = m·v/(e·B′) de " + I.n[0], cient(r[0], 3) + " m (" + lon(r[0]) + ")", "red") +
        lec("r de " + I.n[1], cient(r[1], 3) + " m (" + lon(r[1]) + ")", "pen") +
        lec("Impacto a 2r: " + I.n[0], cient(d[0], 3) + " m", "red") + lec("Impacto a 2r: " + I.n[1], cient(d[1], 3) + " m", "pen") +
        lec("Separación Δd = 2(r₂ − r₁)", cient(d[1] - d[0], 3) + " m (" + lon(d[1] - d[0]) + ")", "ok") +
        lec("Cociente r₂/r₁ = m₂/m₁", fmt(r[1] / r[0], 4), "");
      pie.innerHTML = "Todos los iones entran con la misma v (la fija el selector) y la misma carga e; <b>r = m·v/(e·B′)</b> sólo depende de la masa: el más pesado gira en un círculo mayor y cae más lejos. Midiendo la distancia de impacto 2r se obtiene la masa: m = e·B′·r/v. Datos: e = 1,6·10⁻¹⁹ C; 1 u = 1,66·10⁻²⁷ kg (la masa de cada isótopo se toma como A·u).";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -1, xmax: 1, ymin: -1, ymax: 1, w: 600, h: 300, sinEjes: true, sinY: true, etiqueta: "Semicircunferencias de dos isótopos en un espectrómetro de masas" });
    pinta();
  };

  // ============================================================
  // F2_FUENTES: campo de un hilo, una espira y un solenoide
  // ============================================================
  B.w.f2_fuentes = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Campo creado por un hilo, una espira y un solenoide");
    cuerpo.innerHTML = '<div data-pre></div><div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { m: "hilo", I: 5, r: 10, N: 100, R: 5, x: 0, L: 20, Ns: 500, Is: 2 }, g, ctlH = cuerpo.querySelector("[data-ctl]"), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var Rs = 0.02;   // radio del solenoide (m)
    function Bsol(x, L, N, I) { var n = N / L, a = x + L / 2, b = x - L / 2; return MU0 * n * I / 2 * (a / Math.hypot(a, Rs) - b / Math.hypot(b, Rs)); }
    function Besp(x, N, I, R) { return MU0 * N * I * R * R / (2 * Math.pow(R * R + x * x, 1.5)); }
    function controles() {
      ctlH.innerHTML = ""; var c = U.ctl(ctlH);
      function S(et, k, mn, mx, stp, uni) { U.slider(c, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: function (v) { return fmt(v, uni === "A" ? 1 : 0) + " " + uni; } }); }
      if (st.m === "hilo") { S("Intensidad I", "I", 1, 50, 1, "A"); S("Distancia r", "r", 1, 40, 1, "cm"); }
      else if (st.m === "espira") { S("Intensidad I", "I", 1, 20, 1, "A"); S("Vueltas N", "N", 1, 500, 1, "vueltas"); S("Radio R", "R", 1, 20, 1, "cm"); S("Distancia x al centro", "x", 0, 30, 1, "cm"); }
      else { S("Intensidad I", "Is", 1, 10, 1, "A"); S("Vueltas N", "Ns", 50, 2000, 50, "vueltas"); S("Longitud L", "L", 5, 50, 1, "cm"); }
    }
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "hilo", t: "Hilo recto" }, { k: "espira", t: "Espira (eje)" }, { k: "sol", t: "Solenoide" }], "hilo", function (k) { st.m = k; controles(); pinta(); });
    function pinta() {
      var h = lectura, f, val, xs, xm, ym, et, txt;
      g.limpiar();
      if (st.m === "hilo") {
        var I = st.I, r = st.r / 100; val = MU0 * I / (2 * PI * r);
        g.rango(0, 40, 0, 2.2e-4); g.limpiar();
        g.curva(function (x) { return MU0 * I / (2 * PI * Math.max(x, 0.5) / 100); }, { clase: "c-ok", n: 200 }).setAttribute("stroke-width", 3);
        g.punto(st.r, Math.min(val, 2.15e-4), { r: 6, clase: "c-red" });
        h.innerHTML = lec("B = μ₀·I/(2π·r)", tes(val), "ok") + lec("Con r doble", tes(val / 2), "") + lec("Con I doble", tes(val * 2), "") +
          lec("Forma de las líneas", "circunferencias alrededor del hilo (mano derecha)", "ancho");
        pie.innerHTML = "<b>B ∝ 1/r</b>: al duplicar la distancia el campo se reduce a la mitad (no a la cuarta parte, como en el campo gravitatorio o el eléctrico). El eje vertical llega a 220 µT. μ₀ = 4π·10⁻⁷ T·m/A.";
      } else if (st.m === "espira") {
        var N = st.N, Ri = st.R / 100, Ii = st.I, x0 = st.x / 100; val = Besp(x0, N, Ii, Ri);
        var c0 = Besp(0, N, Ii, Ri);
        g.rango(-30, 30, 0, c0 * 1.15); g.limpiar();
        g.curva(function (x) { return Besp(x / 100, N, Ii, Ri); }, { clase: "c-ok", n: 240 }).setAttribute("stroke-width", 3);
        g.punto(st.x, val, { r: 6, clase: "c-red" }); g.punto(-st.x, val, { r: 4, clase: "c-faint" });
        h.innerHTML = lec("En el centro: μ₀·N·I/(2R)", tes(c0), "pen") + lec("En el punto x del eje", tes(val), "ok") +
          lec("Cociente B(x)/B(0)", fmt(val / c0, 3), "") + lec("Sentido de B en el eje", "el que da la mano derecha: dedos con I, pulgar a lo largo del eje", "ancho");
        pie.innerHTML = "Sobre el eje: <b>B(x) = μ₀·N·I·R²/[2·(R² + x²)<sup>3/2</sup>]</b>. En el centro vale μ₀NI/2R (fórmula que cae en la PAU); a una distancia x ≫ R decrece como 1/x³. Eje horizontal: x (cm), desde −30 hasta 30.";
      } else {
        var Ls = st.L / 100, Nn = st.Ns, Is = st.Is, ideal = MU0 * Nn * Is / Ls; val = Bsol(0, Ls, Nn, Is);
        g.rango(-Ls * 100, Ls * 100, 0, ideal * 1.2); g.limpiar();
        g.curva(function (x) { return Bsol(x / 100, Ls, Nn, Is); }, { clase: "c-ok", n: 240 }).setAttribute("stroke-width", 3);
        g.horizontal(ideal, { clase: "c-faint", dash: "4 4" });
        g.segmento(-Ls * 50, 0, -Ls * 50, ideal * 1.2, { clase: "c-red", dash: "3 4" }); g.segmento(Ls * 50, 0, Ls * 50, ideal * 1.2, { clase: "c-red", dash: "3 4" });
        g.punto(0, val, { r: 6, clase: "c-red" });
        h.innerHTML = lec("Ideal: μ₀·N·I/L", tes(ideal), "pen") + lec("Exacto en el centro (R = 2 cm)", tes(val), "ok") +
          lec("Densidad de espiras n = N/L", fmt(Nn / Ls, 0) + " esp/m", "") + lec("Fuera, lejos del solenoide", "casi 0 (campo confinado)", "");
        pie.innerHTML = "Dentro de un solenoide largo el campo es <b>uniforme</b>: <b>B = μ₀·n·I = μ₀·N·I/L</b>, y fuera es casi nulo. Las líneas rojas discontinuas marcan los extremos; la curva verde es el campo sobre el eje de un solenoide real de radio 2 cm, que cae a la mitad en los extremos. Eje horizontal: x (cm) desde el centro.";
      }
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 40, ymin: 0, ymax: 2.2e-4, w: 600, h: 280, etx: "x (cm)", ety: "B (T)", etiqueta: "Módulo del campo magnético según la distancia" });
    controles(); pinta();
  };

  // ============================================================
  // F2_HILOS: dos hilos paralelos
  // ============================================================
  B.w.f2_hilos = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Dos hilos paralelos: campo y fuerza entre conductores");
    cuerpo.innerHTML = '<div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { I1: 10, I2: 20, d: 10, x: 0 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function S(et, k, mn, mx, stp, uni) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " " + uni; } }); }
    S("Corriente I₁", "I1", -30, 30, 1, "A"); S("Corriente I₂", "I2", -30, 30, 1, "A"); S("Distancia d", "d", 4, 30, 1, "cm"); S("Posición de P", "x", -28, 28, 1, "cm");
    function by(I, xw, x) { return MU0 * I / (2 * PI * (x - xw)); }   // componente y en el eje x (I>0 sale del papel)
    function sentido(b) { return b > 0 ? "hacia arriba (+y)" : "hacia abajo (−y)"; }
    function pinta() {
      var d = st.d / 100, x1 = -d / 2, x2 = d / 2, x = st.x / 100, I1 = st.I1, I2 = st.I2, s = 0;
      g.limpiar();
      g.segmento(-30, 0, 30, 0, { clase: "c-faint", dash: "2 4" });
      var ca = [[st.d / -2, I1, "c-pen", "pen", "I₁"], [st.d / 2, I2, "c-red", "red", "I₂"]];
      ca.forEach(function (w) {
        g.punto(w[0], 0, { r: 11, clase: w[2] });
        g.texto(w[0], 0, w[1] === 0 ? "0" : w[1] > 0 ? "⊙" : "⊗", { ancla: "middle", dy: 5, clase: "" });
        g.texto(w[0], -3, w[4] + " = " + fmt(Math.abs(w[1]), 0) + " A", { ancla: "middle", clase: w[3] });
      });
      var f12 = MU0 * I1 * I2 / (2 * PI * d);   // fuerza por metro (>0 atrae)
      if (f12 !== 0) {
        var dir = f12 > 0 ? 1 : -1;   // atracción: la 1 va hacia la derecha, la 2 hacia la izquierda
        U.flecha(g, st.d / -2 + 2, 3.2, st.d / -2 + 2 + dir * 5, 3.2, { clase: "c-pen", grosor: 3 }); U.flecha(g, st.d / 2 - 2, 3.2, st.d / 2 - 2 - dir * 5, 3.2, { clase: "c-red", grosor: 3 });
      }
      var b1 = by(I1, x1, x), b2 = by(I2, x2, x), bt = b1 + b2, mx = Math.max(Math.abs(b1), Math.abs(b2), Math.abs(bt), 1e-12), esc = 9 / mx;
      if (Math.abs(x - x1) > 1e-9 && Math.abs(x - x2) > 1e-9) {
        if (b1) U.flecha(g, st.x, 0, st.x, b1 * esc, { clase: "c-pen", grosor: 3 });
        if (b2) U.flecha(g, st.x + 0.9, 0, st.x + 0.9, b2 * esc, { clase: "c-red", grosor: 3 });
        if (Math.abs(bt) > 1e-3 * mx) U.flecha(g, st.x - 0.9, 0, st.x - 0.9, bt * esc, { clase: "c-ok", grosor: 4 });
        g.punto(st.x, 0, { r: 4, clase: "c-ok" }); g.texto(st.x, 0, "P", { dx: 8, dy: 16, clase: "ok" });
      }
      var enHilo = Math.abs(x - x1) < 1e-9 || Math.abs(x - x2) < 1e-9, nulo = !enHilo && Math.abs(bt) < 1e-3 * mx;
      var Bh1 = MU0 * Math.abs(I1) / (2 * PI * d);
      lectura.innerHTML =
        lec("B₁ en P (hilo azul)", enHilo ? "—" : tes(Math.abs(b1)) + " " + sentido(b1), "pen") +
        lec("B₂ en P (hilo rojo)", enHilo ? "—" : tes(Math.abs(b2)) + " " + sentido(b2), "red") +
        lec("B total en P (suma vectorial)", enHilo ? "P está sobre un hilo: elige otro x" : (nulo ? "0 (punto neutro)" : tes(Math.abs(bt)) + " " + sentido(bt)), "ok") +
        lec("B₁ en el hilo 2", tes(Bh1), "") +
        lec("F/L = μ₀·I₁·I₂/(2π·d)", f12 === 0 ? "0" : cient(Math.abs(f12), 3) + " N/m — " + (f12 > 0 ? "se atraen" : "se repelen"), "ancho");
      pie.innerHTML = "Convenio: <b>I &gt; 0 sale del papel (⊙)</b> e I &lt; 0 entra (⊗). En P cada hilo crea su campo (vertical, mano derecha) y se <b>suman con signo</b>. Corrientes en el <b>mismo</b> sentido: los campos se restan entre los hilos (punto neutro entre ellos) y los hilos se <b>atraen</b>; en sentido <b>contrario</b>: se suman entre los hilos y se <b>repelen</b>. La fuerza que cada hilo hace sobre el otro tiene el mismo módulo (3.ª ley de Newton), aunque I₁ ≠ I₂. Escala de las flechas: la mayor mide 9 unidades.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -30, xmax: 30, ymin: -16, ymax: 16, w: 600, h: 300, sinEjes: true, sinY: true, etx: "x (cm)", etiqueta: "Sección de dos hilos paralelos, campo en un punto P del eje x" });
    pinta();
  };

  // ============================================================
  // F2_ESPIRA: momento sobre una espira en un campo uniforme
  // ============================================================
  B.w.f2_espira = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Momento de giro sobre una espira (motor eléctrico)");
    cuerpo.innerHTML = '<div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { N: 100, I: 2, A: 100, B: 200, th: 90 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Espiras N", "N", 1, 500, 1, function (v) { return fmt(v, 0); });
    S("Intensidad I", "I", 0.5, 10, 0.5, function (v) { return fmt(v, 1) + " A"; });
    S("Área A", "A", 10, 400, 10, function (v) { return fmt(v, 0) + " cm²"; });
    S("Campo B", "B", 10, 500, 10, function (v) { return fmt(v, 0) + " mT"; });
    S("Ángulo θ", "th", 0, 360, 5, function (v) { return fmt(v, 0) + "°"; });
    function pinta() {
      var A = st.A * 1e-4, Bt = st.B * 1e-3, m = st.N * st.I * A, tmax = m * Bt, tau = tmax * Math.sin(st.th * PI / 180);
      g.rango(0, 360, -tmax * 1.25, tmax * 1.25); g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      g.curva(function (x) { return tmax * Math.sin(x * PI / 180); }, { clase: "c-ok", n: 240 }).setAttribute("stroke-width", 3);
      g.punto(st.th, tau, { r: 7, clase: "c-red" });
      var txt = Math.abs(tau) < 1e-9 * Math.max(tmax, 1e-30) ? "τ = 0: espira en equilibrio (" + (Math.abs(((st.th % 360) + 360) % 360) < 1 ? "estable, θ = 0°" : "inestable, θ = 180°") + ")" : "τ " + (tau > 0 ? ">" : "<") + " 0: tiende a girar hacia θ = " + (tau > 0 ? "0°/360°" : "0° (por el otro lado)");
      lectura.innerHTML =
        lec("Momento magnético m = N·I·A", cient(m, 3) + " A·m²", "pen") +
        lec("τ = N·I·A·B·sen θ", cient(tau, 3) + " N·m", "red") +
        lec("τ máximo (θ = 90°)", cient(tmax, 3) + " N·m", "ok") +
        lec("Fuerza en un lado, F = B·I·L", "N·I·B·L: cada lado de longitud L", "") +
        lec("Interpretación", txt, "ancho");
      pie.innerHTML = "θ es el ángulo entre la <b>normal</b> a la espira y <b>B</b>. El momento es máximo cuando el plano de la espira es <b>paralelo</b> a B (θ = 90°) y nulo cuando es perpendicular (θ = 0° ó 180°). En un motor, el conmutador invierte I cada media vuelta para que τ no cambie de signo y la espira siga girando. Vectorialmente, <b>τ = m × B</b>.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 360, ymin: -1, ymax: 1, w: 600, h: 260, etx: "θ (°)", ety: "τ (N·m)", etiqueta: "Momento sobre la espira según el ángulo" });
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
