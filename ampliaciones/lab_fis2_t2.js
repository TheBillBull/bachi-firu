/* ============================================================
   Bachi para Firu · Física II, tema 2: campo eléctrico (widgets nuevos)
   f2e_superpos → principio de superposición con cargas de distinto signo: E (vector) y V (escalar con signo) en un punto P
   f2e_lineas   → líneas de campo y superficies equipotenciales de una o dos cargas (positivas y negativas)
   f2e_uniforme → partícula cargada que entra en un campo eléctrico uniforme (trayectoria parabólica, energía ganada)
   Constantes de Madrid: k = 9·10⁹ N·m²/C², e = 1,6·10⁻¹⁹ C, mₑ = 9,1·10⁻³¹ kg, mₚ = 1,67·10⁻²⁷ kg.
   Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var K = 9e9, QE = 1.6e-19, ME = 9.1e-31, MP = 1.67e-27, PI = Math.PI;
  function cient(x, d) { return U.cient(x, d == null ? 3 : d); }
  function lec(r, v, c) { return U.lec(r, v, c); }
  function sg(x) { return (x > 0 ? "+" : x < 0 ? "−" : "") + fmt(Math.abs(x), 0); }

  // ============================================================
  // F2E_SUPERPOS: campo de dos cargas puntuales en P
  // ============================================================
  var PRE = [
    { t: "+5 y −3 (problema resuelto)", q1: 5, q2: -3, x: 0, y: 3 },
    { t: "Dipolo +/−", q1: 4, q2: -4, x: 0, y: 3 },
    { t: "Dos positivas iguales", q1: 4, q2: 4, x: 0, y: 3 },
    { t: "+9 y −1 (punto neutro fuera)", q1: 9, q2: -1, x: 0, y: 0 }
  ];
  B.w.f2e_superpos = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Superposición: el campo de dos cargas en un punto");
    cuerpo.innerHTML = '<div data-pre class="chips"></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { q1: 5, q2: -3, x: 0, y: 3 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl = {};
    var A = [-4, 0], Bp = [4, 0];   // metros
    function fq(v) { return sg(v) + " µC"; }
    sl.q1 = U.slider(ctl, { et: "q₁ (azul)", min: -10, max: 10, step: 1, val: st.q1, on: function (v) { st.q1 = v; pinta(); }, fmt: fq });
    sl.q2 = U.slider(ctl, { et: "q₂ (roja)", min: -10, max: 10, step: 1, val: st.q2, on: function (v) { st.q2 = v; pinta(); }, fmt: fq });
    sl.x = U.slider(ctl, { et: "P: x", min: -10, max: 10, step: 0.5, val: st.x, on: function (v) { st.x = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    sl.y = U.slider(ctl, { et: "P: y", min: -8, max: 8, step: 0.5, val: st.y, on: function (v) { st.y = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    function campo(q, C) {   // campo en P de la carga q (µC) en C: sale de q si q > 0, entra si q < 0
      var dx = st.x - C[0], dy = st.y - C[1], r = Math.max(Math.hypot(dx, dy), 0.3), m = K * Math.abs(q) * 1e-6 / (r * r), s = q >= 0 ? 1 : -1;
      return { v: [s * m * dx / r, s * m * dy / r], m: m, r: r };
    }
    function pinta() {
      var c1 = campo(st.q1, A), c2 = campo(st.q2, Bp), ex = c1.v[0] + c2.v[0], ey = c1.v[1] + c2.v[1], em = Math.hypot(ex, ey);
      var V1 = K * st.q1 * 1e-6 / c1.r, V2 = K * st.q2 * 1e-6 / c2.r, mx = Math.max(c1.m, c2.m, em, 1e-12), L = 5 / mx;
      g.limpiar();
      g.punto(A[0], A[1], { r: 6 + Math.abs(st.q1) * 0.8, clase: st.q1 >= 0 ? "c-pen" : "c-red" }); g.texto(A[0], A[1], "q₁ " + sg(st.q1), { dy: 22, ancla: "middle", clase: "pen" });
      g.punto(Bp[0], Bp[1], { r: 6 + Math.abs(st.q2) * 0.8, clase: st.q2 >= 0 ? "c-pen" : "c-red" }); g.texto(Bp[0], Bp[1], "q₂ " + sg(st.q2), { dy: 22, ancla: "middle", clase: "red" });
      g.segmento(st.x, st.y, A[0], A[1], { clase: "c-faint", dash: "2 4" }); g.segmento(st.x, st.y, Bp[0], Bp[1], { clase: "c-faint", dash: "2 4" });
      var t1 = [st.x + L * c1.v[0], st.y + L * c1.v[1]], t2 = [st.x + L * c2.v[0], st.y + L * c2.v[1]], tg = [st.x + L * ex, st.y + L * ey];
      g.segmento(t1[0], t1[1], tg[0], tg[1], { clase: "c-faint", dash: "4 3" }); g.segmento(t2[0], t2[1], tg[0], tg[1], { clase: "c-faint", dash: "4 3" });
      if (st.q1 !== 0) U.flecha(g, st.x, st.y, t1[0], t1[1], { clase: "c-pen", grosor: 3 });
      if (st.q2 !== 0) U.flecha(g, st.x, st.y, t2[0], t2[1], { clase: "c-red", grosor: 3 });
      if (em > 1e-12 * mx) U.flecha(g, st.x, st.y, tg[0], tg[1], { clase: "c-ok", grosor: 4 });
      g.punto(st.x, st.y, { r: 6, clase: "c-ok" }); g.texto(st.x, st.y, "P", { dx: 8, dy: -8, clase: "ok" });
      var nulo = em < 1e-3 * mx, Vt = V1 + V2;
      lectura.innerHTML =
        lec("E₁ = k|q₁|/r₁² (" + (st.q1 >= 0 ? "se aleja de q₁" : "apunta a q₁") + ")", cient(c1.m, 3) + " N/C  (r₁ = " + fmt(c1.r, 2) + " m)", "pen") +
        lec("E₂ = k|q₂|/r₂² (" + (st.q2 >= 0 ? "se aleja de q₂" : "apunta a q₂") + ")", cient(c2.m, 3) + " N/C  (r₂ = " + fmt(c2.r, 2) + " m)", "red") +
        lec("E = E₁ + E₂ (vectorial)", "(" + cient(ex, 3) + " , " + cient(ey, 3) + ") N/C", "ok") +
        lec("|E|", cient(em, 3) + " N/C" + (em > 1e-30 ? " · ángulo " + fmt(Math.atan2(ey, ex) * 180 / PI, 1) + "° con el eje x" : ""), "ok") +
        lec("|E₁| + |E₂| (¡no es |E|!)", cient(c1.m + c2.m, 3) + " N/C") +
        lec("V = V₁ + V₂ = k(q₁/r₁ + q₂/r₂)", cient(Vt, 3) + " V", "pen") +
        lec("Punto neutro (E = 0)", nulo ? "aquí E ≈ 0: los dos campos se anulan" : "no es un punto neutro", "ancho") +
        lec("¿V = 0 aquí?", Math.abs(Vt) < 1e-3 * Math.max(Math.abs(V1), Math.abs(V2), 1e-9) ? "sí: V = 0 y, aun así, E " + (nulo ? "también es 0" : "≠ 0") : "no", "ancho");
      pie.innerHTML = "Cada carga crea su campo en P <b>como si la otra no existiera</b>: se aleja de las positivas y apunta hacia las negativas. El campo total es la suma de <b>vectores</b> (paralelogramo, líneas discontinuas); el potencial es un <b>escalar</b> y se suma con su signo. Prueba el dipolo con P en x = 0: V = 0 y E ≠ 0. En «+9 y −1» busca el punto neutro: está <b>fuera</b> del segmento, al lado de la carga menor (x = 8 m).";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -12, xmax: 12, ymin: -9, ymax: 9, w: 600, h: 320, etx: "x (m)", ety: "y (m)", etiqueta: "Campo de dos cargas en el punto P" });
    U.fichas(cuerpo.querySelector("[data-pre]"), PRE.map(function (p, i) { return { k: String(i), t: p.t }; }), "0", function (k) {
      var p = PRE[+k]; st.q1 = p.q1; st.q2 = p.q2; st.x = p.x; st.y = p.y; sl.q1.set(p.q1); sl.q2.set(p.q2); sl.x.set(p.x); sl.y.set(p.y); pinta();
    });
    pinta();
  };

  // ============================================================
  // F2E_LINEAS: líneas de campo y equipotenciales (cargas + y −)
  // ============================================================
  var CASOS = [
    { t: "Carga positiva", cs: [[0, 0, 1]] },
    { t: "Carga negativa", cs: [[0, 0, -1]] },
    { t: "Dipolo +/−", cs: [[-1.2, 0, 1], [1.2, 0, -1]] },
    { t: "Dos positivas", cs: [[-1.2, 0, 1], [1.2, 0, 1]] },
    { t: "+3 y −1", cs: [[-1.4, 0, 3], [1.4, 0, -1]] }
  ];
  B.w.f2e_lineas = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Líneas de campo y superficies equipotenciales");
    cuerpo.innerHTML = '<div data-pre class="chips"></div><div class="w-plot"></div><div data-ctl class="chips"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { i: 0, lin: true, equi: true }, g, lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function Vf(cs, x, y) { var s = 0; cs.forEach(function (c) { s += c[2] / Math.max(Math.hypot(x - c[0], y - c[1]), 0.05); }); return s; }
    function Ef(cs, x, y) { var ex = 0, ey = 0; cs.forEach(function (c) { var dx = x - c[0], dy = y - c[1], r = Math.max(Math.hypot(dx, dy), 0.05); ex += c[2] * dx / (r * r * r); ey += c[2] * dy / (r * r * r); }); return [ex, ey]; }
    function trazar(cs, x0, y0, s) {   // s = +1 sigue E (sale de una positiva); s = −1 va contra E (sale de una negativa)
      var pts = [[x0, y0]], x = x0, y = y0, k, f, h = 0.06;
      for (k = 0; k < 600; k++) {
        f = Ef(cs, x, y); var n = Math.hypot(f[0], f[1]); if (n < 1e-9) break;
        x += s * h * f[0] / n; y += s * h * f[1] / n; pts.push([x, y]);
        if (Math.abs(x) > 4.2 || Math.abs(y) > 3.1) break;
        if (cs.some(function (c) { return Math.hypot(x - c[0], y - c[1]) < 0.13; })) break;
      }
      return pts;
    }
    function pinta() {
      var C = CASOS[st.i], cs = C.cs, hayPos = cs.some(function (c) { return c[2] > 0; }), qmax = Math.max.apply(null, cs.map(function (c) { return Math.abs(c[2]); }));
      g.limpiar();
      if (st.equi) {
        var nx = 70, ny = 52, x0 = -4, y0 = -3, dx = 8 / nx, dy = 6 / ny, F = [], i, j, niveles = [-3, -1.5, -0.9, -0.55, -0.3, 0, 0.3, 0.55, 0.9, 1.5, 3];
        for (i = 0; i <= nx; i++) { F[i] = []; for (j = 0; j <= ny; j++) F[i][j] = Vf(cs, x0 + i * dx, y0 + j * dy); }
        niveles.forEach(function (lv) {
          var cl = lv === 0 ? "c-ok" : "c-red", da = lv < 0 ? "5 4" : null;
          for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
            var v = [F[i][j] - lv, F[i + 1][j] - lv, F[i + 1][j + 1] - lv, F[i][j + 1] - lv], P = [], q = [[x0 + i * dx, y0 + j * dy], [x0 + (i + 1) * dx, y0 + j * dy], [x0 + (i + 1) * dx, y0 + (j + 1) * dy], [x0 + i * dx, y0 + (j + 1) * dy]], e;
            for (e = 0; e < 4; e++) { var a = v[e], b = v[(e + 1) % 4]; if ((a < 0) !== (b < 0)) { var t = a / (a - b); P.push([q[e][0] + t * (q[(e + 1) % 4][0] - q[e][0]), q[e][1] + t * (q[(e + 1) % 4][1] - q[e][1])]); } }
            if (P.length === 2) g.segmento(P[0][0], P[0][1], P[1][0], P[1][1], da ? { clase: cl, dash: da } : { clase: cl });
          }
        });
      }
      if (st.lin) {
        cs.forEach(function (c) {
          if (hayPos && c[2] < 0) return;   // las líneas se trazan desde las positivas; si solo hay negativas, desde ellas hacia atrás
          var n = Math.max(4, Math.round(12 * Math.abs(c[2]) / qmax)), k, s = c[2] > 0 ? 1 : -1;
          for (k = 0; k < n; k++) {
            var a = 2 * PI * (k + 0.5) / n, p = trazar(cs, c[0] + 0.16 * Math.cos(a), c[1] + 0.16 * Math.sin(a), s);
            if (p.length > 3) {
              g.polilinea(p, { clase: "c-pen" });
              var m = Math.floor(p.length / 2), h = p[m], h2 = p[m - 1];
              if (s > 0) U.flecha(g, h2[0], h2[1], h[0], h[1], { clase: "c-pen", grosor: 1.5, punta: 7 });
              else U.flecha(g, h[0], h[1], h2[0], h2[1], { clase: "c-pen", grosor: 1.5, punta: 7 });
            }
          }
        });
      }
      cs.forEach(function (c) { g.punto(c[0], c[1], { r: 6 + 3 * Math.abs(c[2]), clase: c[2] > 0 ? "c-pen" : "c-red" }); g.texto(c[0], c[1], c[2] > 0 ? "+" : "−", { dy: 22, ancla: "middle" }); });
      lectura.innerHTML = lec("Líneas de campo (azul)", "<b>salen de las cargas positivas y entran en las negativas</b>; nunca se cortan", "ancho") +
        lec("Equipotenciales (rojo)", "V = cte; <b>perpendiculares a las líneas</b>; rayadas si V &lt; 0; la verde es V = 0", "ancho") +
        lec("En este caso", C.t === "Dos positivas" ? "las líneas se repelen: punto neutro en el centro (E = 0) y V nunca vale 0" : C.t === "Dipolo +/−" ? "el plano medio es la equipotencial V = 0, y ahí E sí es ≠ 0 (perpendicular a ella)" : C.t === "+3 y −1" ? "más líneas salen de la carga mayor; parte de ellas escapa al infinito" : "campo radial; equipotenciales circulares (esferas en 3D)", "ancho");
      pie.innerHTML = "En el campo gravitatorio las líneas solo <b>entraban</b> en las masas; aquí hay fuentes (+) y sumideros (−). Las flechas indican el sentido de E, la fuerza que sentiría una carga de prueba <b>positiva</b>. Donde las líneas están más juntas, E es mayor.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -4, xmax: 4, ymin: -3, ymax: 3, w: 600, h: 320, limpio: true, etiqueta: "Líneas de campo y equipotenciales de cargas puntuales" });
    U.fichas(cuerpo.querySelector("[data-pre]"), CASOS.map(function (c, i) { return { k: String(i), t: c.t }; }), "0", function (k) { st.i = +k; pinta(); });
    U.fichas(cuerpo.querySelector("[data-ctl]"), [{ k: "ambas", t: "Líneas y equipotenciales" }, { k: "lin", t: "Solo líneas de campo" }, { k: "equi", t: "Solo equipotenciales" }], "ambas", function (k) { st.lin = k !== "equi"; st.equi = k !== "lin"; pinta(); });
    pinta();
  };

  // ============================================================
  // F2E_UNIFORME: partícula en un campo uniforme (placas paralelas)
  // ============================================================
  B.w.f2e_uniforme = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Una carga entra en un campo eléctrico uniforme");
    cuerpo.innerHTML = '<div data-pre class="chips"></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { p: "e", E: 15, v0: 40 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var L = 0.05, D = 0.02;   // placas de 5 cm separadas 2 cm (campo hacia arriba)
    U.slider(ctl, { et: "Campo E", min: 1, max: 30, step: 1, val: st.E, on: function (v) { st.E = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " kN/C"; } });
    U.slider(ctl, { et: "Veloc. v₀", min: 1, max: 60, step: 1, val: st.v0, on: function (v) { st.v0 = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + "·10⁶ m/s"; } });
    function pinta() {
      var el = st.p === "e", m = el ? ME : MP, s = el ? -1 : 1, E = st.E * 1e3, v0 = st.v0 * 1e6;
      var a = QE * E / m, t = L / v0, yf = 0.5 * a * t * t, choca = yf > D / 2, tc = choca ? Math.sqrt(2 * (D / 2) / a) : t, y = 0.5 * a * tc * tc, vy = a * tc;
      var pts = [], k, n = 60;
      for (k = 0; k <= n; k++) { var tt = tc * k / n; pts.push([v0 * tt * 100, s * 0.5 * a * tt * tt * 1000]); }   // x en cm, y en mm
      g.limpiar();
      g.segmento(0, D * 500, L * 100, D * 500, { clase: "c-red" }); g.segmento(0, -D * 500, L * 100, -D * 500, { clase: "c-pen" });
      g.texto(L * 50, D * 500, "placa +", { dy: -8, ancla: "middle", clase: "red" }); g.texto(L * 50, -D * 500, "placa −", { dy: 16, ancla: "middle", clase: "pen" });
      for (k = 1; k < 6; k++) U.flecha(g, k * L * 100 / 6, -D * 350, k * L * 100 / 6, D * 350, { clase: "c-faint", grosor: 1.2, punta: 6 });
      g.polilinea(pts, { clase: "c-ok" }); g.punto(pts[n][0], pts[n][1], { r: 5, clase: "c-ok" });
      var Ec = QE * E * y, ang = Math.atan2(vy, v0) * 180 / PI, peso = m * 9.8;
      lectura.innerHTML =
        lec("Fuerza F = qE", cient(QE * E, 3) + " N  (" + (el ? "hacia abajo: q < 0, opuesta a E" : "hacia arriba: q > 0, como E") + ")", "pen") +
        lec("Aceleración a = qE/m", cient(a, 3) + " m/s²  (≈ " + cient(a / 9.8, 2) + " g)", "pen") +
        lec("Tiempo en las placas t = L/v₀", cient(t, 3) + " s", "") +
        lec("Desviación y = ½at²", choca ? "choca con la placa tras recorrer " + fmt(v0 * tc * 100, 2) + " cm" : cient(y, 3) + " m (" + fmt(y * 1000, 2) + " mm)", choca ? "red" : "ok") +
        lec("Ángulo de salida", choca ? "—" : fmt(ang, 2) + "° (tg θ = v_y/v₀)", "") +
        lec("Energía cinética ganada = qEy", cient(Ec, 3) + " J = " + cient(Ec / QE, 3) + " eV", "ok") +
        lec("Peso / fuerza eléctrica", cient(peso / (QE * E), 2) + "  → el peso es despreciable", "ancho");
      pie.innerHTML = "Es un <b>tiro horizontal</b>: a lo largo de x la velocidad es constante (v₀), y en vertical hay una aceleración constante a = qE/m, así que la trayectoria es una <b>parábola</b>. El electrón y el protón se desvían en sentidos opuestos, y el protón mucho menos (1 836 veces más masivo): cambia a protón y baja v₀ a 1·10⁶ m/s si quieres verlo desviarse.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -0.5, xmax: 5.5, ymin: -12, ymax: 12, w: 600, h: 300, etx: "x (cm)", ety: "y (mm)", etiqueta: "Trayectoria entre placas paralelas" });
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "e", t: "Electrón" }, { k: "p", t: "Protón" }], "e", function (k) { st.p = k; pinta(); });
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
