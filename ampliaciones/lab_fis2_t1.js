/* ============================================================
   Bachi para Firu · Física II, tema 1: campo gravitatorio (widgets nuevos)
   f2_energia   → Ec, Ep y Em de un satélite según el radio y coste energético de cambiar de órbita
   f2_superpos  → principio de superposición: g de dos masas en un punto P (vectores) y potencial (suma de escalares)
   f2_lineas    → líneas de campo y superficies equipotenciales de una o dos masas
   Reutiliza f11_* de lab_gravitacion.js (órbitas, Kepler, escape, punto neutro). Constantes de Madrid:
   G = 6,67·10⁻¹¹, M_T = 5,97·10²⁴ kg, R_T = 6,37·10⁶ m. Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var G = 6.67e-11, MT = 5.97e24, RT = 6.37e6, PI = Math.PI;
  function cient(x, d) { return U.cient(x, d == null ? 3 : d); }
  function lec(r, v, c) { return U.lec(r, v, c); }

  // ============================================================
  // F2_ENERGIA: Ec, Ep, Em frente a r y cambio de órbita
  // ============================================================
  B.w.f2_energia = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Energía de un satélite y cambio de órbita");
    cuerpo.innerHTML = '<div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { r1: 1.1, r2: 4, m: 1000 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function rr(v) { return fmt(v, 2) + " R_T"; }
    U.slider(ctl, { et: "Órbita r₁", min: 1, max: 8, step: 0.05, val: st.r1, on: function (v) { st.r1 = v; pinta(); }, fmt: rr });
    U.slider(ctl, { et: "Órbita r₂", min: 1, max: 8, step: 0.05, val: st.r2, on: function (v) { st.r2 = v; pinta(); }, fmt: rr });
    U.slider(ctl, { et: "Masa m", min: 100, max: 5000, step: 100, val: st.m, on: function (v) { st.m = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " kg"; } });
    function E(r) { var k = G * MT * st.m / (r * RT); return { c: k / 2, p: -k, m: -k / 2 }; }
    function pinta() {
      var a = E(st.r1), b = E(st.r2), u = 1e9, v1 = Math.sqrt(G * MT / (st.r1 * RT)), v2 = Math.sqrt(G * MT / (st.r2 * RT));
      var top = G * MT * st.m / RT / 2 / u * 1.15;
      g.rango(1, 8, -top * 2, top * 1.1); g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      g.curva(function (x) { return G * MT * st.m / (x * RT) / 2 / u; }, { clase: "c-ok", n: 200 }).setAttribute("stroke-width", 3);
      g.curva(function (x) { return -G * MT * st.m / (x * RT) / u; }, { clase: "c-red", n: 200 }).setAttribute("stroke-width", 3);
      g.curva(function (x) { return -G * MT * st.m / (x * RT) / 2 / u; }, { clase: "c-pen", n: 200 }).setAttribute("stroke-width", 3);
      g.texto(7.8, G * MT * st.m / (7.8 * RT) / 2 / u, "Ec", { dy: -8, ancla: "end", clase: "ok" });
      g.texto(7.8, -G * MT * st.m / (7.8 * RT) / u, "Ep", { dy: -8, ancla: "end", clase: "red" });
      g.texto(7.8, -G * MT * st.m / (7.8 * RT) / 2 / u, "Em", { dy: 16, ancla: "end", clase: "pen" });
      g.segmento(st.r1, -top * 2, st.r1, top * 1.1, { clase: "c-faint", dash: "3 4" });
      g.segmento(st.r2, -top * 2, st.r2, top * 1.1, { clase: "c-faint", dash: "3 4" });
      [[st.r1, a, "c-faint"], [st.r2, b, "c-faint"]].forEach(function (o) {
        g.punto(o[0], o[1].c / u, { r: 5, clase: "c-ok" }); g.punto(o[0], o[1].p / u, { r: 5, clase: "c-red" }); g.punto(o[0], o[1].m / u, { r: 5, clase: "c-pen" });
      });
      var dEm = b.m - a.m, dEc = b.c - a.c, dEp = b.p - a.p, T1 = 2 * PI * st.r1 * RT / v1, T2 = 2 * PI * st.r2 * RT / v2;
      var txt = Math.abs(dEm) < 1e3 ? "las dos órbitas son la misma" : dEm > 0 ? "hay que <b>aportar</b> " + cient(dEm, 3) + " J (el satélite sube: Em aumenta, se hace menos negativa)" : "el satélite <b>cede</b> " + cient(-dEm, 3) + " J (baja de órbita: Em disminuye)";
      lectura.innerHTML =
        lec("Órbita 1: r₁ = " + fmt(st.r1, 2) + " R_T", "v = " + fmt(v1 / 1000, 2) + " km/s · T = " + fmt(T1 / 3600, 2) + " h", "pen") +
        lec("Órbita 2: r₂ = " + fmt(st.r2, 2) + " R_T", "v = " + fmt(v2 / 1000, 2) + " km/s · T = " + fmt(T2 / 3600, 2) + " h", "red") +
        lec("Em₁ = −GMm/2r₁", cient(a.m, 3) + " J", "pen") + lec("Em₂ = −GMm/2r₂", cient(b.m, 3) + " J", "pen") +
        lec("ΔEc (órbita 1 → 2)", cient(dEc, 3) + " J", "ok") + lec("ΔEp (órbita 1 → 2)", cient(dEp, 3) + " J", "red") +
        lec("ΔEm = Em₂ − Em₁", cient(dEm, 3) + " J", "ancho") + lec("Interpretación", txt, "ancho");
      pie.innerHTML = "Verde: Ec = GMm/2r (siempre positiva). Rojo: Ep = −GMm/r (negativa). Azul: Em = −GMm/2r = Ec + Ep = −Ec = Ep/2. Al subir de órbita la <b>Ec baja</b> (va más lento), la <b>Ep sube</b> y la <b>Em sube</b>: ΔEp = −2ΔEm y ΔEc = −ΔEm. Eje horizontal: r en radios terrestres (desde el centro). G = 6,67·10⁻¹¹, M<sub>T</sub> = 5,97·10²⁴ kg, R<sub>T</sub> = 6,37·10⁶ m.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 1, xmax: 8, ymin: -100, ymax: 40, w: 600, h: 320, etx: "r / R_T", ety: "E (GJ)", etiqueta: "Ec, Ep y Em según el radio de la órbita" });
    pinta();
  };

  // ============================================================
  // F2_SUPERPOS: g de dos masas en P, suma vectorial; V suma escalar
  // ============================================================
  var PRE = [
    { t: "Iguales", M1: 5, M2: 5 }, { t: "M₂ = 4 M₁", M1: 2, M2: 8 }, { t: "Una pequeña", M1: 9, M2: 1 }
  ];
  B.w.f2_superpos = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Superposición: el campo de dos masas en un punto");
    cuerpo.innerHTML = '<div data-pre class="chips"></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { M1: 5, M2: 5, x: 0, y: 5 }, g, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl = {};
    var A = [-5, 0], Bp = [5, 0];   // en unidades de 10⁷ m
    sl.M1 = U.slider(ctl, { et: "M₁ (azul)", min: 1, max: 10, step: 1, val: st.M1, on: function (v) { st.M1 = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + "·10²⁴ kg"; } });
    sl.M2 = U.slider(ctl, { et: "M₂ (roja)", min: 1, max: 10, step: 1, val: st.M2, on: function (v) { st.M2 = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + "·10²⁴ kg"; } });
    sl.x = U.slider(ctl, { et: "P: x", min: -10, max: 10, step: 0.5, val: st.x, on: function (v) { st.x = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + "·10⁷ m"; } });
    sl.y = U.slider(ctl, { et: "P: y", min: -8, max: 8, step: 0.5, val: st.y, on: function (v) { st.y = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + "·10⁷ m"; } });
    function campo(M, C) {   // campo en P creado por la masa M (·10²⁴ kg) en C: vector hacia C, m/s²
      var dx = C[0] - st.x, dy = C[1] - st.y, r = Math.max(Math.hypot(dx, dy), 0.3), m = G * M * 1e24 / Math.pow(r * 1e7, 2);
      return { v: [m * dx / r, m * dy / r], m: m, r: r * 1e7 };
    }
    function pinta() {
      var c1 = campo(st.M1, A), c2 = campo(st.M2, Bp), gx = c1.v[0] + c2.v[0], gy = c1.v[1] + c2.v[1], gm = Math.hypot(gx, gy);
      var V1 = -G * st.M1 * 1e24 / c1.r, V2 = -G * st.M2 * 1e24 / c2.r, mx = Math.max(c1.m, c2.m, gm, 1e-12), L = 5 / mx;
      g.limpiar();
      g.punto(A[0], A[1], { r: 6 + st.M1, clase: "c-pen" }); g.texto(A[0], A[1], "M₁", { dy: 22, ancla: "middle", clase: "pen" });
      g.punto(Bp[0], Bp[1], { r: 6 + st.M2, clase: "c-red" }); g.texto(Bp[0], Bp[1], "M₂", { dy: 22, ancla: "middle", clase: "red" });
      g.segmento(st.x, st.y, A[0], A[1], { clase: "c-faint", dash: "2 4" }); g.segmento(st.x, st.y, Bp[0], Bp[1], { clase: "c-faint", dash: "2 4" });
      var t1 = [st.x + L * c1.v[0], st.y + L * c1.v[1]], t2 = [st.x + L * c2.v[0], st.y + L * c2.v[1]], tg = [st.x + L * gx, st.y + L * gy];
      g.segmento(t1[0], t1[1], tg[0], tg[1], { clase: "c-faint", dash: "4 3" }); g.segmento(t2[0], t2[1], tg[0], tg[1], { clase: "c-faint", dash: "4 3" });
      U.flecha(g, st.x, st.y, t1[0], t1[1], { clase: "c-pen", grosor: 3 });
      U.flecha(g, st.x, st.y, t2[0], t2[1], { clase: "c-red", grosor: 3 });
      if (gm > 1e-12 * mx) U.flecha(g, st.x, st.y, tg[0], tg[1], { clase: "c-ok", grosor: 4 });
      g.punto(st.x, st.y, { r: 6, clase: "c-ok" }); g.texto(st.x, st.y, "P", { dx: 8, dy: -8, clase: "ok" });
      var nulo = gm < 1e-3 * mx;
      lectura.innerHTML =
        lec("g₁ = GM₁/r₁² (hacia M₁)", cient(c1.m, 3) + " m/s²  (r₁ = " + cient(c1.r, 3) + " m)", "pen") +
        lec("g₂ = GM₂/r₂² (hacia M₂)", cient(c2.m, 3) + " m/s²  (r₂ = " + cient(c2.r, 3) + " m)", "red") +
        lec("g = g₁ + g₂ (vectorial)", "(" + cient(gx, 3) + " , " + cient(gy, 3) + ") m/s²", "ok") +
        lec("|g|", cient(gm, 3) + " m/s²" + (gm > 1e-30 ? " · ángulo " + fmt(Math.atan2(gy, gx) * 180 / PI, 0) + "° con el eje x" : ""), "ok") +
        lec("|g₁| + |g₂| (¡no es |g|!)", cient(c1.m + c2.m, 3) + " m/s²") +
        lec("V = V₁ + V₂ = −G(M₁/r₁ + M₂/r₂)", cient(V1 + V2, 3) + " J/kg", "pen") +
        lec("Punto neutro", nulo ? "aquí g ≈ 0 (los dos campos se anulan)" : "no es un punto neutro", "ancho");
      pie.innerHTML = "Cada masa crea su campo en P <b>como si la otra no estuviera</b>; el resultado es la suma de <b>vectores</b> (regla del paralelogramo, líneas discontinuas). El potencial, en cambio, es un <b>escalar</b>: se suman números negativos, sin direcciones. La escala de las flechas se ajusta al mayor de los tres módulos. Mueve P al eje x, entre las masas, para buscar el punto neutro.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -12, xmax: 12, ymin: -9, ymax: 9, w: 600, h: 320, etx: "x (10⁷ m)", ety: "y (10⁷ m)", etiqueta: "Campo de dos masas en el punto P" });
    U.fichas(cuerpo.querySelector("[data-pre]"), PRE.map(function (p, i) { return { k: String(i), t: p.t }; }), "0", function (k) {
      var p = PRE[+k]; st.M1 = p.M1; st.M2 = p.M2; sl.M1.set(p.M1); sl.M2.set(p.M2); pinta();
    });
    pinta();
  };

  // ============================================================
  // F2_LINEAS: líneas de campo y superficies equipotenciales
  // ============================================================
  var CASOS = [
    { t: "Una masa", ms: [[0, 0, 1]] },
    { t: "Dos masas iguales", ms: [[-1.2, 0, 1], [1.2, 0, 1]] },
    { t: "M₂ = 3 M₁", ms: [[-1.4, 0, 1], [1.4, 0, 3]] }
  ];
  B.w.f2_lineas = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Líneas de campo y superficies equipotenciales");
    cuerpo.innerHTML = '<div data-pre class="chips"></div><div class="w-plot"></div><div data-ctl class="chips"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { i: 0, lin: true, equi: true }, g, lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function Vf(ms, x, y) { var s = 0; ms.forEach(function (m) { s -= m[2] / Math.max(Math.hypot(x - m[0], y - m[1]), 0.05); }); return s; }
    function Gf(ms, x, y) { var gx = 0, gy = 0; ms.forEach(function (m) { var dx = m[0] - x, dy = m[1] - y, r = Math.max(Math.hypot(dx, dy), 0.05); gx += m[2] * dx / (r * r * r); gy += m[2] * dy / (r * r * r); }); return [gx, gy]; }
    function trazar(ms, x0, y0, sg) {   // línea de campo (sg = -1 para ir «contra» g, no se usa si todas entran)
      var pts = [[x0, y0]], x = x0, y = y0, k, f, h = 0.06;
      for (k = 0; k < 500; k++) {
        f = Gf(ms, x, y); var n = Math.hypot(f[0], f[1]); if (n < 1e-9) break;
        x += sg * h * f[0] / n; y += sg * h * f[1] / n; pts.push([x, y]);
        if (Math.abs(x) > 4.2 || Math.abs(y) > 3.1) break;
        if (ms.some(function (m) { return Math.hypot(x - m[0], y - m[1]) < 0.13; })) break;
      }
      return pts;
    }
    function pinta() {
      var C = CASOS[st.i], ms = C.ms, tot = ms.reduce(function (s, m) { return s + m[2]; }, 0);
      g.limpiar();
      if (st.equi) {
        var nx = 70, ny = 52, x0 = -4, y0 = -3, dx = 8 / nx, dy = 6 / ny, F = [], i, j, lv, niveles = [-4, -3, -2.2, -1.6, -1.2, -0.9, -0.7, -0.55, -0.42];
        for (i = 0; i <= nx; i++) { F[i] = []; for (j = 0; j <= ny; j++) F[i][j] = Vf(ms, x0 + i * dx, y0 + j * dy); }
        niveles.forEach(function (L) {
          lv = L * tot / (ms.length > 1 ? 1.0 : 1);
          for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
            var v = [F[i][j] - lv, F[i + 1][j] - lv, F[i + 1][j + 1] - lv, F[i][j + 1] - lv], P = [], q = [[x0 + i * dx, y0 + j * dy], [x0 + (i + 1) * dx, y0 + j * dy], [x0 + (i + 1) * dx, y0 + (j + 1) * dy], [x0 + i * dx, y0 + (j + 1) * dy]], e;
            for (e = 0; e < 4; e++) { var a = v[e], b = v[(e + 1) % 4]; if ((a < 0) !== (b < 0)) { var t = a / (a - b); P.push([q[e][0] + t * (q[(e + 1) % 4][0] - q[e][0]), q[e][1] + t * (q[(e + 1) % 4][1] - q[e][1])]); } }
            if (P.length === 2) g.segmento(P[0][0], P[0][1], P[1][0], P[1][1], { clase: "c-red" });
          }
        });
      }
      if (st.lin) {
        ms.forEach(function (m) {
          var n = Math.round(14 * m[2] / (ms.length > 1 ? 1 : 1)) + (m[2] === 1 ? 0 : 0), k;
          n = ms.length === 1 ? 12 : Math.round(12 * m[2] / Math.max.apply(null, ms.map(function (z) { return z[2]; })));
          for (k = 0; k < n; k++) {
            var a = 2 * PI * (k + 0.5) / n, p = trazar(ms.map(function (z) { return z; }), m[0] + 0.16 * Math.cos(a), m[1] + 0.16 * Math.sin(a), -1);
            // línea saliendo de la masa m: se traza contra g y se dibuja con la flecha hacia la masa (g entra)
            if (p.length > 3) {
              g.polilinea(p, { clase: "c-pen" });
              var h = p[Math.floor(p.length / 2)], h2 = p[Math.floor(p.length / 2) - 1];
              U.flecha(g, h2[0], h2[1], h[0], h[1], { clase: "c-pen", grosor: 1.5, punta: 7 });
            }
          }
        });
      }
      ms.forEach(function (m, i) { g.punto(m[0], m[1], { r: 6 + 3 * m[2], clase: "c-ok" }); g.texto(m[0], m[1], ms.length > 1 ? "M" + (i + 1) : "M", { dy: 22, ancla: "middle" }); });
      lectura.innerHTML = lec("Líneas de campo (azul)", "empiezan en el infinito y <b>terminan en las masas</b>: el campo gravitatorio siempre es atractivo", "ancho") +
        lec("Equipotenciales (rojo)", "V = cte; <b>perpendiculares a las líneas de campo</b>; trabajo nulo al moverse por ellas", "ancho") +
        lec("Densidad de líneas", ms.length > 1 && ms[1][2] > ms[0][2] ? "más líneas llegan a la masa mayor (M₂ = 3M₁)" : "más juntas = campo más intenso", "ancho");
      pie.innerHTML = "Las flechas azules indican el sentido de g. Cerca de una masa las equipotenciales son circunferencias (esferas en 3D); entre dos masas iguales aparece un punto neutro (g = 0) donde las líneas «se repelen». Las líneas de campo nunca se cortan.";
    }
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -4, xmax: 4, ymin: -3, ymax: 3, w: 600, h: 320, limpio: true, etiqueta: "Líneas de campo y equipotenciales" });
    U.fichas(cuerpo.querySelector("[data-pre]"), CASOS.map(function (c, i) { return { k: String(i), t: c.t }; }), "0", function (k) { st.i = +k; pinta(); });
    U.fichas(cuerpo.querySelector("[data-ctl]"), [{ k: "ambas", t: "Líneas y equipotenciales" }, { k: "lin", t: "Solo líneas de campo" }, { k: "equi", t: "Solo equipotenciales" }], "ambas", function (k) { st.lin = k !== "equi"; st.equi = k !== "lin"; pinta(); });
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
