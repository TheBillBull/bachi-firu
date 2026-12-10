/* ============================================================
   Bachi para Firu · Física II, tema 4: inducción electromagnética (widgets nuevos)
   f2_flujo        → flujo magnético Φ = B·S·cos θ: la espira vista de canto y la curva Φ(θ)
   f2_lenz         → ley de Lenz: B externo (o imán) que crece/decrece y sentido de la corriente inducida
   f2_faraday      → de la gráfica Φ(t) a la gráfica ε(t): ε = −N·ΔΦ/Δt tramo a tramo
   f2_varilla      → varilla en carriles: ε = B·L·v, I, fuerza que frena y potencia
   f2_alternador   → espira girando: Φ(t) y ε(t), ε₀ = N·B·S·ω y valor eficaz
   f2_transformador→ V₂ = V₁·N₂/N₁, corrientes y potencia en un transformador ideal
   f2_linea        → transporte de energía: pérdidas P = I²·R según la tensión
   f2_autoind      → autoinducción: I(t) en un circuito RL y fem autoinducida
   Constantes de Madrid: μ₀ = 4π·10⁻⁷ T·m/A (sólo en el cálculo de L de un solenoide). Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var PI = Math.PI;
  function cient(x, d) { return U.cient(x, d == null ? 3 : d); }
  function lec(r, v, c) { return U.lec(r, v, c); }
  function rad(g) { return g * PI / 180; }
  function lim(x, ref) { return Math.abs(x) < 1e-9 * Math.abs(ref) ? 0 : x; }
  function sg(x, d) { return (x >= 0 ? "+" : "−") + cient(Math.abs(x), d); }
  function nula(x, ref) { return Math.abs(x) < 1e-9 * Math.max(Math.abs(ref || 1), 1e-30); }
  // dibuja la espira vista de canto (segmento) con su normal y el campo B horizontal (→)
  function canto(g, th, nUp, etB) {
    var nx = Math.cos(th), ny = Math.sin(th), i;
    for (i = -2; i <= 2; i++) { U.flecha(g, -3.2, i * 0.7, -1.9, i * 0.7, { clase: "c-red", grosor: 2, punta: 7 }); }
    g.texto(-3.0, 1.78, etB || "B", { clase: "red", ancla: "middle" });
    g.segmento(-ny * 1.3, nx * 1.3, ny * 1.3, -nx * 1.3, { clase: "c-ok" }).setAttribute("stroke-width", 6);
    U.flecha(g, 0, 0, nx * 1.6, ny * 1.6, { clase: "c-pen", grosor: 3 });
    g.texto(nx * 1.8, ny * 1.8, "n", { clase: "pen", dx: 6, dy: -4 });
    g.arco(0, 0, 0.6, 0, th * 180 / PI, { clase: "c-faint" });
  }

  // ============================================================
  // F2_FLUJO
  // ============================================================
  B.w.f2_flujo = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Flujo magnético: Φ = B·S·cos θ");
    cuerpo.innerHTML = '<div class="w-plot" data-a></div><div data-ctl></div><div class="w-plot" data-b></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { B: 0.5, S: 200, th: 0 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Campo B", "B", 0.1, 1, 0.05, function (v) { return fmt(v, 2) + " T"; });
    S("Superficie S", "S", 50, 500, 10, function (v) { return fmt(v, 0) + " cm²"; });
    S("Ángulo θ", "th", 0, 360, 5, function (v) { return fmt(v, 0) + "°"; });
    var ga = new B.Plot(cuerpo.querySelector("[data-a]"), { xmin: -3.5, xmax: 3.5, ymin: -2.1, ymax: 2.1, w: 600, h: 230, sinEjes: true, sinY: true, sinGrid: true, etiqueta: "Espira vista de canto, con su normal y el campo B" });
    var gb = new B.Plot(cuerpo.querySelector("[data-b]"), { xmin: 0, xmax: 360, ymin: -1, ymax: 1, w: 600, h: 220, etx: "θ (°)", ety: "Φ (Wb)", etiqueta: "Flujo según el ángulo" });
    function pinta() {
      var s = st.S * 1e-4, th = rad(st.th), phi0 = st.B * s, phi = lim(phi0 * Math.cos(th), phi0), c = lim(Math.cos(th), 1);
      ga.limpiar(); canto(ga, th, true);
      gb.rango(0, 360, -phi0 * 1.25, phi0 * 1.25); gb.limpiar();
      gb.horizontal(0, { clase: "c-faint" });
      gb.curva(function (x) { return phi0 * Math.cos(rad(x)); }, { clase: "c-ok", n: 240 }).setAttribute("stroke-width", 3);
      gb.punto(st.th, phi, { r: 7, clase: "c-red" });
      var nul = Math.abs(c) < 1e-9;
      lectura.innerHTML =
        lec("Φ = B·S·cos θ", cient(phi, 3) + " Wb", "red") +
        lec("Φ máximo (θ = 0°)", cient(phi0, 3) + " Wb", "ok") +
        lec("cos θ", fmt(c, 3), "pen") +
        lec("Interpretación", nul ? "Φ = 0: B «roza» la espira (B ⊥ n)" : phi > 0 ? "Φ > 0: B atraviesa la espira en el sentido de n" : "Φ < 0: B atraviesa la espira en sentido contrario a n", "ancho");
      pie.innerHTML = "θ es el ángulo entre <b>B</b> y la <b>normal</b> <b>n</b> (no con el plano). Con θ = 0° el campo es perpendicular a la espira y atraviesa el máximo de «líneas». Con θ = 90° la espira está de canto y no pasa ninguna. El signo de Φ depende de qué sentido elijas para <b>n</b>: si lo inviertes, Φ cambia de signo.";
    }
    pinta();
  };

  // ============================================================
  // F2_LENZ
  // ============================================================
  B.w.f2_lenz = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Ley de Lenz: ¿en qué sentido circula la corriente inducida?");
    cuerpo.innerHTML = '<p class="w-pie" style="margin-top:0">Antes de mirar, decide tú el sentido. Vemos la espira de frente.</p><div data-m></div><div data-s></div><div data-t></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie" data-pie></p>';
    var st = { m: "campo", s: -1, t: 1 }, g, lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector("[data-pie]");
    var elS = cuerpo.querySelector("[data-s]"), elT = cuerpo.querySelector("[data-t]");
    function opciones() {
      if (st.m === "campo") {
        U.fichas(elS, [{ k: "-1", t: "B externo entra ⊗" }, { k: "1", t: "B externo sale ⊙" }], String(st.s), function (k) { st.s = +k; pinta(); });
        U.fichas(elT, [{ k: "1", t: "B aumenta" }, { k: "-1", t: "B disminuye" }], String(st.t), function (k) { st.t = +k; pinta(); });
      } else {
        U.fichas(elS, [{ k: "-1", t: "Imán: polo N hacia la espira" }, { k: "1", t: "Imán: polo S hacia la espira" }], String(st.s), function (k) { st.s = +k; pinta(); });
        U.fichas(elT, [{ k: "1", t: "Se acerca" }, { k: "-1", t: "Se aleja" }], String(st.t), function (k) { st.t = +k; pinta(); });
      }
    }
    U.fichas(cuerpo.querySelector("[data-m]"), [{ k: "campo", t: "Campo uniforme" }, { k: "iman", t: "Imán" }], "campo", function (k) { st.m = k; opciones(); pinta(); });
    opciones();
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -3, xmax: 3, ymin: -2, ymax: 2, w: 600, h: 300, sinEjes: true, sinY: true, sinGrid: true, etiqueta: "Espira con campo externo e inducido" });
    function sim(z) { return z > 0 ? "⊙" : "⊗"; }
    function pinta() {
      // s = componente z del B externo (−1 entra, +1 sale); t = +1 si el flujo aumenta en módulo
      var bi = -st.s * st.t, ccw = bi > 0, i, j;
      g.limpiar();
      for (i = -2; i <= 2; i++) for (j = -1; j <= 1; j++) if (Math.hypot(i * 1.2, j * 1.2) > 1.5 || true) g.texto(i * 1.25 - (i === 0 ? 0 : 0), j * 1.3, sim(st.s), { ancla: "middle", dy: 5, clase: "faint" });
      g.arco(0, 0, 1.0, 0, 360, { clase: "c-ok" }).setAttribute("stroke-width", 4);
      [60, 240].forEach(function (a) {
        var d = ccw ? 1 : -1, a0 = rad(a), a1 = rad(a + d * 14);
        U.flecha(g, Math.cos(a0), Math.sin(a0), Math.cos(a1), Math.sin(a1), { clase: "c-ok", grosor: 4, punta: 14 });
      });
      g.texto(0, 0.02, sim(bi), { ancla: "middle", dy: 9, clase: "ok" });
      g.texto(2.2, 1.65, "B ext " + sim(st.s), { ancla: "middle", clase: "faint" });
      g.texto(0, -0.55, "B ind", { ancla: "middle", clase: "ok" });
      var nombreS = st.s < 0 ? "entra (⊗)" : "sale (⊙)", bindT = bi > 0 ? "sale (⊙)" : "entra (⊗)";
      var causa = st.t > 0 ? "aumenta" : "disminuye";
      var cara = bi > 0 ? "N" : "S";
      lectura.innerHTML =
        lec("Flujo exterior", st.m === "campo" ? "B " + nombreS + ", " + causa : "polo " + (st.s < 0 ? "N" : "S") + " " + (st.t > 0 ? "acercándose" : "alejándose") + " (flujo " + causa + ")", "ancho") +
        lec("B inducido (se opone al cambio)", bindT, "ok") +
        lec("Corriente inducida", ccw ? "antihoraria ↺" : "horaria ↻", "red") +
        lec("Cara de la espira que ve al observador", "se comporta como polo " + cara, "");
      pie.innerHTML = (st.t > 0 ? "El flujo <b>aumenta</b>: la corriente crea un campo <b>contrario</b> al externo para frenar el aumento." : "El flujo <b>disminuye</b>: la corriente crea un campo <b>del mismo sentido</b> que el externo para frenar la caída.") +
        " Luego mano derecha: pulgar en el sentido de B inducido, los demás dedos giran como la corriente. <b>Lenz no dice que B inducido sea opuesto a B: dice que se opone a la variación del flujo.</b>";
    }
    pinta();
  };

  // ============================================================
  // F2_FARADAY: de Φ(t) a ε(t)
  // ============================================================
  B.w.f2_faraday = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "De la gráfica Φ(t) a la gráfica ε(t)");
    cuerpo.innerHTML = '<div class="w-plot" data-a></div><div class="w-plot" data-b></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { N: 1, S: 200, Bm: 0.5, B3: 0 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Espiras N", "N", 1, 100, 1, function (v) { return fmt(v, 0); });
    S("Superficie S", "S", 50, 500, 10, function (v) { return fmt(v, 0) + " cm²"; });
    S("B a los 2 s", "Bm", 0, 1, 0.05, function (v) { return fmt(v, 2) + " T"; });
    S("B a los 6 s", "B3", -1, 1, 0.05, function (v) { return fmt(v, 2) + " T"; });
    var ga = new B.Plot(cuerpo.querySelector("[data-a]"), { xmin: 0, xmax: 6, ymin: -1, ymax: 1, w: 600, h: 200, etx: "", ety: "Φ (Wb)", etiqueta: "Flujo en función del tiempo" });
    var gb = new B.Plot(cuerpo.querySelector("[data-b]"), { xmin: 0, xmax: 6, ymin: -1, ymax: 1, w: 600, h: 200, etx: "t (s)", ety: "ε (V)", etiqueta: "Fem inducida en función del tiempo" });
    function pinta() {
      var s = st.S * 1e-4, f0 = 0, f1 = st.Bm * s * st.N, f3 = st.B3 * s * st.N;   // flujo total N·Φ
      var pts = [[0, f0], [2, f1], [4, f1], [6, f3]];
      var e = [-(f1 - f0) / 2, 0, -(f3 - f1) / 2];
      var fm = Math.max(Math.abs(f1), Math.abs(f3), 1e-6), em = Math.max(Math.abs(e[0]), Math.abs(e[2]), 1e-6);
      ga.rango(0, 6, -fm * 1.3, fm * 1.3); ga.limpiar(); ga.horizontal(0, { clase: "c-faint" });
      ga.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      gb.rango(0, 6, -em * 1.3, em * 1.3); gb.limpiar(); gb.horizontal(0, { clase: "c-faint" });
      [[0, 2, e[0]], [2, 4, e[1]], [4, 6, e[2]]].forEach(function (s_, i) {
        gb.segmento(s_[0], s_[2], s_[1], s_[2], { clase: "c-red" }).setAttribute("stroke-width", 4);
      });
      function txt(v) { return nula(v, em) ? "0 (Φ constante)" : sg(v, 3) + " V"; }
      lectura.innerHTML =
        lec("Tramo 0–2 s: ΔΦ", sg(f1 - f0, 3) + " Wb", "pen") + lec("Tramo 0–2 s: ε", txt(e[0]), "red") +
        lec("Tramo 2–4 s: ε", txt(e[1]), "red") +
        lec("Tramo 4–6 s: ΔΦ", sg(f3 - f1, 3) + " Wb", "pen") + lec("Tramo 4–6 s: ε", txt(e[2]), "red");
      pie.innerHTML = "<b>La fem es menos la pendiente de la gráfica Φ(t)</b> (multiplicada por N si hay N espiras; aquí se dibuja el flujo total N·Φ): pendiente positiva ⇒ ε &lt; 0; Φ constante, aunque sea grande ⇒ ε = 0; pendiente negativa ⇒ ε &gt; 0. El signo sólo indica el sentido (Lenz) respecto del convenio elegido para la normal.";
    }
    pinta();
  };

  // ============================================================
  // F2_VARILLA
  // ============================================================
  B.w.f2_varilla = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Varilla móvil en un campo: ε = B·L·v");
    cuerpo.innerHTML = '<div data-s></div><div data-d></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { B: 0.5, L: 0.4, v: 3, R: 2, bz: -1, sv: 1 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), g;
    U.fichas(cuerpo.querySelector("[data-s]"), [{ k: "-1", t: "B entra ⊗" }, { k: "1", t: "B sale ⊙" }], "-1", function (k) { st.bz = +k; pinta(); });
    U.fichas(cuerpo.querySelector("[data-d]"), [{ k: "1", t: "Varilla → derecha" }, { k: "-1", t: "Varilla ← izquierda" }], "1", function (k) { st.sv = +k; pinta(); });
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Campo B", "B", 0.1, 1, 0.05, function (v) { return fmt(v, 2) + " T"; });
    S("Longitud L", "L", 0.1, 1, 0.05, function (v) { return fmt(v, 2) + " m"; });
    S("Velocidad v", "v", 0.5, 10, 0.5, function (v) { return fmt(v, 1) + " m/s"; });
    S("Resistencia R", "R", 0.5, 10, 0.5, function (v) { return fmt(v, 1) + " Ω"; });
    g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 8, ymin: -2, ymax: 2, w: 600, h: 260, sinEjes: true, sinY: true, sinGrid: true, etiqueta: "Varilla que se desliza sobre dos carriles en un campo B" });
    function pinta() {
      var e = st.B * st.L * st.v, I = e / st.R, F = st.B * I * st.L, P = e * I;
      var up = -st.sv * st.bz > 0, x = 4.6, i, j;   // sentido de la corriente en la varilla: v × B
      g.limpiar();
      for (i = 0; i < 8; i++) for (j = -1; j <= 1; j++) g.texto(0.6 + i, j * 1.2 + (j === 0 ? 0 : 0), st.bz < 0 ? "⊗" : "⊙", { ancla: "middle", dy: 5, clase: "faint" });
      g.segmento(0.4, 1.4, 7.6, 1.4, { clase: "c-faint" }).setAttribute("stroke-width", 4);
      g.segmento(0.4, -1.4, 7.6, -1.4, { clase: "c-faint" }).setAttribute("stroke-width", 4);
      g.segmento(0.4, -1.4, 0.4, 1.4, { clase: "c-faint" }).setAttribute("stroke-width", 4);
      g.texto(0.4, 0, "R", { dx: -4, ancla: "middle", clase: "faint" });
      g.segmento(x, -1.4, x, 1.4, { clase: "c-ok" }).setAttribute("stroke-width", 7);
      U.flecha(g, x, up ? -0.5 : 0.5, x, up ? 0.5 : -0.5, { clase: "c-red", grosor: 4 });
      g.texto(x + 0.15, up ? 0.5 : -0.5, "I", { clase: "red", dx: 6 });
      U.flecha(g, x, 1.65, x + 1.2 * st.sv, 1.65, { clase: "c-pen", grosor: 4 });
      g.texto(x + 1.3 * st.sv, 1.65, "v", { clase: "pen", dy: 5, dx: st.sv > 0 ? 6 : -10 });
      U.flecha(g, x, -1.65, x - 1.2 * st.sv, -1.65, { clase: "c-ok", grosor: 4 });
      g.texto(x - 1.3 * st.sv, -1.65, "F", { clase: "ok", dy: 5, dx: st.sv > 0 ? -12 : 6 });
      var lazo = st.sv > 0 ? "aumenta" : "disminuye";
      lectura.innerHTML =
        lec("ε = B·L·v", cient(e, 3) + " V", "red") +
        lec("I = ε/R", cient(I, 3) + " A", "pen") +
        lec("Corriente en la varilla", up ? "hacia arriba ↑ (v × B)" : "hacia abajo ↓ (v × B)", "") +
        lec("Fuerza magnética F = B·I·L", cient(F, 3) + " N, opuesta a v", "ok") +
        lec("Potencia P = ε·I = F·v", cient(P, 3) + " W", "ok") +
        lec("Área del circuito", lazo + " ⇒ el flujo que atraviesa el circuito " + lazo, "ancho");
      pie.innerHTML = "Para que la varilla siga a velocidad constante, <b>tú tienes que empujar con F = B·I·L</b>: ese trabajo mecánico (F·v) es exactamente la potencia eléctrica ε·I que se disipa en R. Es la ley de Lenz como conservación de la energía. Con v = 0 no hay fem; con la varilla parada y B constante no hay corriente.";
    }
    pinta();
  };

  // ============================================================
  // F2_ALTERNADOR
  // ============================================================
  B.w.f2_alternador = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Espira girando: Φ(t) y ε(t)");
    cuerpo.innerHTML = '<div class="w-plot" data-a></div><div class="w-plot" data-b></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { N: 100, B: 0.2, S: 100, f: 50, t: 0.25 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Espiras N", "N", 1, 500, 1, function (v) { return fmt(v, 0); });
    S("Campo B", "B", 0.05, 1, 0.05, function (v) { return fmt(v, 2) + " T"; });
    S("Superficie S", "S", 20, 400, 10, function (v) { return fmt(v, 0) + " cm²"; });
    S("Frecuencia f", "f", 10, 100, 5, function (v) { return fmt(v, 0) + " Hz"; });
    S("Instante t", "t", 0, 2, 0.05, function (v) { return fmt(v, 2) + " T"; });
    var ga = new B.Plot(cuerpo.querySelector("[data-a]"), { xmin: -3.5, xmax: 3.5, ymin: -2.1, ymax: 2.1, w: 600, h: 190, sinEjes: true, sinY: true, sinGrid: true, etiqueta: "Espira girando en el campo B" });
    var gb = new B.Plot(cuerpo.querySelector("[data-b]"), { xmin: 0, xmax: 2, ymin: -1.2, ymax: 1.2, w: 600, h: 250, etx: "t (en periodos)", ety: "relativo", etiqueta: "Flujo y fem en función del tiempo, relativos a sus máximos" });
    function pinta() {
      var s = st.S * 1e-4, w = 2 * PI * st.f, e0 = st.N * st.B * s * w, ph0 = st.N * st.B * s, th = 2 * PI * st.t;
      var ph = lim(ph0 * Math.cos(th), ph0), e = lim(e0 * Math.sin(th), e0);
      ga.limpiar(); canto(ga, th);
      gb.limpiar(); gb.horizontal(0, { clase: "c-faint" });
      gb.horizontal(0.7071, { clase: "c-faint" }); gb.texto(1.99, 0.7071, "ε₀/√2", { ancla: "end", dy: -4, clase: "faint" });
      gb.curva(function (x) { return Math.cos(2 * PI * x); }, { clase: "c-pen", n: 240 }).setAttribute("stroke-width", 3);
      gb.curva(function (x) { return Math.sin(2 * PI * x); }, { clase: "c-red", n: 240 }).setAttribute("stroke-width", 3);
      gb.punto(st.t, Math.cos(th), { r: 6, clase: "c-pen" }); gb.punto(st.t, Math.sin(th), { r: 6, clase: "c-red" });
      gb.texto(0.02, 1.08, "Φ/Φ₀", { clase: "pen" }); gb.texto(0.27, -1.08, "ε/ε₀", { clase: "red" });
      lectura.innerHTML =
        lec("ω = 2πf", cient(w, 4) + " rad/s", "") +
        lec("Periodo T = 1/f", cient(1 / st.f * 1e3, 3) + " ms", "") +
        lec("ε₀ = N·B·S·ω", cient(e0, 3) + " V", "red") +
        lec("Valor eficaz ε₀/√2", cient(e0 / Math.SQRT2, 3) + " V", "ok") +
        lec("Φ(t) = N·B·S·cos ωt", cient(ph, 3) + " Wb", "pen") +
        lec("ε(t) = ε₀·sen ωt", cient(e, 3) + " V", "red");
      pie.innerHTML = "El flujo es <b>máximo cuando la fem es nula</b> (espira perpendicular a B) y la fem es máxima cuando el flujo es nulo y cambia más deprisa (espira paralela a B): están <b>desfasados 90°</b>. Doblar la frecuencia dobla ε₀ (ω aparece en la fórmula), pero Φ₀ no cambia. El valor eficaz es el que da el voltímetro y el que se indica en el enchufe (220 V eficaces ⇒ ε₀ ≈ 311 V).";
    }
    pinta();
  };

  // ============================================================
  // F2_TRANSFORMADOR
  // ============================================================
  B.w.f2_transformador = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Transformador ideal: V₂/V₁ = N₂/N₁");
    cuerpo.innerHTML = '<div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { N1: 1000, N2: 100, V1: 220, R: 10 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Espiras N₁", "N1", 100, 2000, 50, function (v) { return fmt(v, 0); });
    S("Espiras N₂", "N2", 50, 2000, 50, function (v) { return fmt(v, 0); });
    S("V₁ eficaz", "V1", 12, 400, 2, function (v) { return fmt(v, 0) + " V"; });
    S("Carga R", "R", 1, 100, 1, function (v) { return fmt(v, 0) + " Ω"; });
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 2, ymin: -1, ymax: 1, w: 600, h: 230, etx: "t (en periodos)", ety: "V (V)", etiqueta: "Tensión en el primario y en el secundario" });
    function pinta() {
      var r = st.N2 / st.N1, V2 = st.V1 * r, I2 = V2 / st.R, I1 = I2 * r, P = V2 * I2, vm = Math.max(st.V1, V2) * Math.SQRT2 * 1.15;
      g.rango(0, 2, -vm, vm); g.limpiar(); g.horizontal(0, { clase: "c-faint" });
      g.curva(function (x) { return st.V1 * Math.SQRT2 * Math.sin(2 * PI * x); }, { clase: "c-pen", n: 240 }).setAttribute("stroke-width", 3);
      g.curva(function (x) { return V2 * Math.SQRT2 * Math.sin(2 * PI * x); }, { clase: "c-red", n: 240 }).setAttribute("stroke-width", 3);
      g.texto(0.03, vm * 0.9, "primario V₁", { clase: "pen" }); g.texto(0.03, -vm * 0.9, "secundario V₂", { clase: "red" });
      lectura.innerHTML =
        lec("N₂/N₁", fmt(r, 3), "") +
        lec("Tipo", Math.abs(r - 1) < 1e-9 ? "de aislamiento (V₂ = V₁)" : r > 1 ? "elevador (V₂ > V₁, I₂ < I₁)" : "reductor (V₂ < V₁, I₂ > I₁)", "") +
        lec("V₂ = V₁·N₂/N₁", cient(V2, 3) + " V", "red") +
        lec("I₂ = V₂/R", cient(I2, 3) + " A", "red") +
        lec("I₁ = I₂·N₂/N₁", cient(I1, 3) + " A", "pen") +
        lec("P₁ = P₂ (ideal)", cient(P, 3) + " W", "ok");
      pie.innerHTML = "En un transformador ideal <b>no se crea energía</b>: V₁·I₁ = V₂·I₂. Lo que se gana en tensión se pierde en intensidad y al revés. Sólo funciona con corriente <b>alterna</b>: con continua el flujo es constante, dΦ/dt = 0 y no se induce nada en el secundario.";
    }
    pinta();
  };

  // ============================================================
  // F2_LINEA
  // ============================================================
  B.w.f2_linea = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Transporte de energía: ¿por qué alta tensión?");
    cuerpo.innerHTML = '<div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { P: 10, V: 100, R: 5 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Potencia P", "P", 1, 50, 1, function (v) { return fmt(v, 0) + " MW"; });
    S("Tensión V", "V", 10, 400, 5, function (v) { return fmt(v, 0) + " kV"; });
    S("Línea R", "R", 1, 20, 1, function (v) { return fmt(v, 0) + " Ω"; });
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 10, xmax: 400, ymin: 0, ymax: 100, w: 600, h: 230, etx: "V (kV)", ety: "pérdida (%)", etiqueta: "Porcentaje de potencia perdida según la tensión" });
    function pinta() {
      var P = st.P * 1e6, V = st.V * 1e3, I = P / V, pl = I * I * st.R, pc = pl / P * 100, caida = I * st.R;
      g.limpiar();
      g.curva(function (x) { return Math.min(100, P * st.R / (x * 1e3 * x * 1e3) * 100); }, { clase: "c-pen", n: 300 }).setAttribute("stroke-width", 3);
      g.punto(st.V, Math.min(100, pc), { r: 7, clase: "c-red" });
      lectura.innerHTML =
        lec("Intensidad I = P/V", cient(I, 3) + " A", "pen") +
        lec("Pérdida P = I²·R", cient(pl, 3) + " W (" + cient(pl / 1e3, 3) + " kW)", "red") +
        lec("Porcentaje perdido", pc >= 100 ? "≥ 100 % (imposible: la línea no aguanta)" : fmt(pc, 3) + " %", "red") +
        lec("Caída de tensión I·R", cient(caida, 3) + " V", "");
      pie.innerHTML = "La pérdida es <b>I²·R</b> (efecto Joule), y con la potencia fija I = P/V. Al multiplicar V por 10, I se divide por 10 y la pérdida <b>por 100</b>: por eso la energía se transporta a cientos de kV con transformadores elevadores y se reduce cerca de las casas.";
    }
    pinta();
  };

  // ============================================================
  // F2_AUTOIND
  // ============================================================
  B.w.f2_autoind = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Autoinducción: circuito con bobina (R y L)");
    cuerpo.innerHTML = '<div data-m></div><div class="w-plot" data-a></div><div class="w-plot" data-b></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { L: 2, R: 10, V: 12, m: "c" }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    U.fichas(cuerpo.querySelector("[data-m]"), [{ k: "c", t: "Cerrar el interruptor" }, { k: "a", t: "Quitar la pila" }], "c", function (k) { st.m = k; pinta(); });
    function S(et, k, mn, mx, stp, f) { U.slider(ctl, { et: et, min: mn, max: mx, step: stp, val: st[k], on: function (v) { st[k] = v; pinta(); }, fmt: f }); }
    S("Autoinducción L", "L", 0.1, 5, 0.1, function (v) { return fmt(v, 1) + " H"; });
    S("Resistencia R", "R", 1, 50, 1, function (v) { return fmt(v, 0) + " Ω"; });
    S("Fem de la pila V", "V", 1, 24, 1, function (v) { return fmt(v, 0) + " V"; });
    var ga = new B.Plot(cuerpo.querySelector("[data-a]"), { xmin: 0, xmax: 5, ymin: 0, ymax: 1, w: 600, h: 200, etx: "", ety: "I (A)", etiqueta: "Intensidad en función del tiempo" });
    var gb = new B.Plot(cuerpo.querySelector("[data-b]"), { xmin: 0, xmax: 5, ymin: -1, ymax: 1, w: 600, h: 200, etx: "t (en constantes τ = L/R)", ety: "ε_L (V)", etiqueta: "Fem autoinducida en función del tiempo" });
    function pinta() {
      var tau = st.L / st.R, I0 = st.V / st.R, cierra = st.m === "c";
      var I = function (x) { return cierra ? I0 * (1 - Math.exp(-x)) : I0 * Math.exp(-x); };           // x = t/τ
      var eL = function (x) { return cierra ? -st.V * Math.exp(-x) : st.V * Math.exp(-x); };            // ε_L = −L dI/dt
      ga.rango(0, 5, 0, I0 * 1.15); ga.limpiar(); ga.horizontal(I0, { clase: "c-faint" });
      ga.curva(I, { clase: "c-pen", n: 200 }).setAttribute("stroke-width", 3); ga.punto(1, I(1), { r: 6, clase: "c-red" });
      ga.texto(1.05, I(1), "t = τ", { dx: 6, dy: cierra ? 16 : -8, clase: "red" });
      gb.rango(0, 5, -st.V * 1.15, st.V * 1.15); gb.limpiar(); gb.horizontal(0, { clase: "c-faint" });
      gb.curva(eL, { clase: "c-red", n: 200 }).setAttribute("stroke-width", 3);
      lectura.innerHTML =
        lec("Constante de tiempo τ = L/R", cient(tau, 3) + " s", "") +
        lec("Intensidad final V/R" + (cierra ? "" : " (inicial)"), cient(I0, 3) + " A", "pen") +
        lec("ε_L en t = 0", sg(eL(0), 3) + " V", "red") +
        lec("Energía en la bobina ½·L·I²", cient(0.5 * st.L * I0 * I0, 3) + " J", "ok") +
        lec("Sentido de ε_L", cierra ? "se opone a que I crezca" : "mantiene I (se opone a que caiga)", "ancho");
      pie.innerHTML = (cierra ? "Al cerrar, I crece de 0 a V/R, y la bobina se resiste: <b>ε<sub>L</sub> = −L·ΔI/Δt</b> es contraria a la pila; al principio compensa toda la fem de la pila (I = 0) y luego decae. " : "Al quitar la pila, I decae, pero la bobina intenta <b>mantenerla</b>: ε<sub>L</sub> tiene el mismo sentido que I. Por eso saltan chispas al abrir un circuito con bobina. ") +
        "La forma exponencial es de ampliación; lo que se pregunta en la PAU es el signo (Lenz), ε = −L·ΔI/Δt y la energía ½LI².";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
