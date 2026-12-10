/* ============================================================
   Bachi para Firu · Física II, tema 6: ondas electromagnéticas (widgets nuevos)
   f2_ondaem      → onda EM plana: E y B perpendiculares y en fase, E₀ = c·B₀, λ = c/f, S ∥ E×B
   f2_espectro    → espectro electromagnético en escala logarítmica: banda, λ, f y energía del fotón E = h·f
   f2_medio       → paso de la luz a un medio de índice n: f no cambia; v = c/n y λ = λ₀/n (incidencia normal)
   f2_dispersion  → n depende de λ (ley de Cauchy): el violeta se frena más que el rojo
   f2_young       → Young (dos rendijas) y difracción por una rendija: interfranja i = λD/d, mínimo y₁ = λD/a
   Constantes de Madrid: c = 3·10⁸ m/s, ε₀ = 8,85·10⁻¹² C²/(N·m²), h = 6,63·10⁻³⁴ J·s, e = 1,6·10⁻¹⁹ C. Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var PI = Math.PI, C = 3e8, EPS0 = 8.85e-12, HP = 6.63e-34, QE = 1.6e-19;
  function lec(r, v, c) { return U.lec(r, v, c); }
  function ci(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return fmt(m, d == null ? 2 : d) + "·10" + U.sup(e); }

  // ============================================================
  // F2_ONDAEM: campos E y B de una onda plana
  // ============================================================
  B.w.f2_ondaem = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Onda electromagnética plana: E y B");
    cuerpo.innerHTML = '<div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { f: 100, E0: 30, t: 0 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -0.7, xmax: 3.3, ymin: -1.6, ymax: 1.6, w: 600, h: 300, limpio: true, etiqueta: "Campo eléctrico (vertical) y campo magnético (en profundidad) de una onda que avanza hacia +x" });
    U.slider(ctl, { et: "Frecuencia f", min: 10, max: 300, step: 10, val: st.f, on: function (v) { st.f = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " MHz"; } });
    U.slider(ctl, { et: "Campo E₀", etq: "Amplitud del campo eléctrico", min: 10, max: 100, step: 5, val: st.E0, on: function (v) { st.E0 = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " V/m"; } });
    U.animar(ctl, function (t) { st.t = t; pinta(); }, { auto: true });
    function pinta() {
      var f = st.f * 1e6, lam = C / f, w = 2 * PI * f, k = 2 * PI / lam, B0 = st.E0 / C, I = 0.5 * EPS0 * C * st.E0 * st.E0;
      var ph = 2 * PI * st.t / 4, i, n = 240, pe = [], pb = [], s = 0.35, X0 = 3;
      g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      g.segmento(0, 0, -s * 1.3, -s * 1.3, { clase: "c-faint" });
      for (i = 0; i <= n; i++) {
        var x = X0 * i / n, a = Math.sin(ph - 2 * PI * x);
        pe.push([x, a]); pb.push([x - s * a, -s * a]);
      }
      for (i = 0; i <= 18; i++) {
        var xv = X0 * i / 18, av = Math.sin(ph - 2 * PI * xv);
        if (Math.abs(av) > 0.04) {
          g.segmento(xv, 0, xv, av, { clase: "c-red" }).setAttribute("stroke-width", 1.6);
          g.segmento(xv, 0, xv - s * av, -s * av, { clase: "c-pen" }).setAttribute("stroke-width", 1.6);
        }
      }
      g.polilinea(pe, { clase: "c-red" }).setAttribute("stroke-width", 3);
      g.polilinea(pb, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      U.flecha(g, 0.1, 1.35, 0.9, 1.35, { clase: "c-ok", grosor: 3 });
      g.texto(1.0, 1.35, "propagación (+x)", { clase: "ok", dy: 5 });
      g.texto(3.2, 1.0, "E (eje y)", { clase: "red", ancla: "end" });
      g.texto(3.2, 0.7, "B (eje z)", { clase: "pen", ancla: "end" });
      g.texto(3.3, 0, "x", { ancla: "end", dy: -6 });
      g.texto(-s * 1.3, -s * 1.3, "z", { dx: -10, dy: 14 });
      lectura.innerHTML =
        lec("λ = c/f · T = 1/f", fmt(lam, 2) + " m · " + ci(1 / f) + " s", "pen") +
        lec("ω = 2πf · k = 2π/λ", ci(w) + " rad/s · " + fmt(k, 3) + " rad/m", "pen") +
        lec("B₀ = E₀/c", ci(B0) + " T  (E₀ = " + fmt(st.E0, 0) + " V/m)", "red") +
        lec("Ecuaciones", "E = E₀·sen(ωt − kx) ĵ · B = B₀·sen(ωt − kx) k̂", "ok") +
        lec("Intensidad media ½ε₀·c·E₀²", fmt(I, 3) + " W/m²", "");
      pie.innerHTML = "<b>Qué ver:</b> E (rojo) y B (azul) pasan por cero y por máximo <b>a la vez</b> (en fase) y son perpendiculares entre sí y a la propagación: el sentido de avance es el de <b>E × B</b>. Cambia f: sólo cambia λ; c y B₀ = E₀/c no dependen de f. La escala vertical está normalizada (E/E₀ y B/B₀).";
    }
    pinta();
  };

  // ============================================================
  // F2_ESPECTRO: banda, λ, f, E = hf
  // ============================================================
  var BANDAS = [
    { n: "Radio", l0: 1, l1: 1e4, uso: "radio, TV, comunicaciones" },
    { n: "Microondas", l0: 1e-3, l1: 1, uso: "horno, wifi, radar, móvil" },
    { n: "Infrarrojo", l0: 750e-9, l1: 1e-3, uso: "mando a distancia, calor, visión nocturna" },
    { n: "Visible", l0: 380e-9, l1: 750e-9, uso: "lo que ve el ojo" },
    { n: "Ultravioleta", l0: 10e-9, l1: 380e-9, uso: "bronceado, esterilización" },
    { n: "Rayos X", l0: 10e-12, l1: 10e-9, uso: "radiografías" },
    { n: "Rayos γ", l0: 1e-15, l1: 10e-12, uso: "radioterapia, núcleos" }
  ];
  function banda(lam) { for (var i = 0; i < BANDAS.length; i++) if (lam >= BANDAS[i].l0 && lam < BANDAS[i].l1) return BANDAS[i]; return lam >= 1e4 ? BANDAS[0] : BANDAS[6]; }
  function colorLuz(lamNm) { var h = 270 - 270 * (lamNm - 380) / (750 - 380); return "hsl(" + Math.max(0, Math.min(270, h)).toFixed(0) + ",90%,50%)"; }

  B.w.f2_espectro = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Espectro electromagnético: f, λ y energía del fotón");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot" data-g1></div><div class="w-plot" data-g2></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { p: 14.7 }, sl, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector("[data-g1]"), { xmin: 3, xmax: 22, ymin: 0, ymax: 1, w: 600, h: 190, etx: "log₁₀ f (f en Hz)", sinY: true, etiqueta: "Espectro electromagnético completo en escala logarítmica" });
    var g2 = new B.Plot(cuerpo.querySelector("[data-g2]"), { xmin: 380, xmax: 750, ymin: 0, ymax: 1, w: 600, h: 120, etx: "λ (nm): zoom a la luz visible", sinY: true, etiqueta: "Luz visible ampliada" });
    var pre = [{ k: "8", t: "Radio FM (100 MHz)" }, { k: "9.39", t: "Wifi / horno (2,45 GHz)" }, { k: "14.63", t: "Rojo (700 nm)" }, { k: "14.74", t: "Verde (550 nm)" }, { k: "14.88", t: "Violeta (400 nm)" }, { k: "18.48", t: "Rayos X (0,1 nm)" }, { k: "20.5", t: "Rayos γ" }];
    U.fichas(cuerpo.querySelector("[data-pre]"), pre, "", function (k) { st.p = +k; sl.set(st.p); pinta(); });
    sl = U.slider(ctl, { et: "log₁₀ f", etq: "Logaritmo de la frecuencia", min: 3, max: 22, step: 0.01, val: st.p, on: function (v) { st.p = v; pinta(); }, fmt: function (v) { return "f = " + ci(Math.pow(10, v), 2) + " Hz"; } });
    var cols = ["z-pen", "z-ok", "z-pen", "z-ok", "z-pen", "z-ok", "z-pen"];
    function pinta() {
      var f = Math.pow(10, st.p), lam = C / f, E = HP * f, bd = banda(lam), i;
      g.limpiar();
      for (i = 0; i < BANDAS.length; i++) {
        var a = Math.log10(C / BANDAS[i].l1), b = Math.log10(C / BANDAS[i].l0); if (i === 0) a = 3; if (i === 6) b = 22;
        var r = g.rect(a, 0.12, b, 0.62, { clase: cols[i] });
        if (BANDAS[i] === bd) { r.style.strokeWidth = 3; r.style.stroke = "currentColor"; }
        var nom = ["Radio", "Micro", "IR", "Vis.", "UV", "X", "γ"][i];
        g.texto((a + b) / 2, 0.37, i === 3 ? "" : nom, { ancla: "middle", dy: 4 });
      }
      g.vertical(st.p, { clase: "c-red" }).setAttribute("stroke-width", 3);
      g.punto(st.p, 0.87, { r: 6, clase: "c-red" });
      g2.limpiar();
      for (i = 0; i < 74; i++) { var l = 380 + i * 5, rr = g2.rect(l, 0.15, l + 5, 0.85, { clase: "z-pen" }); rr.style.fill = colorLuz(l + 2.5); rr.style.fillOpacity = 0.9; rr.style.stroke = "none"; }
      var lnm = lam * 1e9;
      if (lnm >= 380 && lnm <= 750) { g2.vertical(lnm, { clase: "c-ink" }).setAttribute("stroke-width", 3); }
      else g2.texto(565, 0.5, "(fuera del visible)", { ancla: "middle" });
      var vis = lnm >= 380 && lnm < 750;
      lectura.innerHTML =
        lec("Banda", bd.n + " · " + bd.uso, "ok") +
        lec("Frecuencia f", ci(f) + " Hz", "pen") +
        lec("Longitud de onda λ = c/f", (lam >= 1e-3 ? fmt(lam, 3) + " m" : lam >= 1e-6 ? fmt(lam * 1e6, 3) + " µm" : lam >= 1e-9 ? fmt(lam * 1e9, 3) + " nm" : ci(lam) + " m") + (vis ? " (" + fmt(lnm, 0) + " nm)" : ""), "pen") +
        lec("Energía del fotón E = h·f", ci(E) + " J = " + (E / QE >= 1e4 ? ci(E / QE) : fmt(E / QE, 3)) + " eV", "red") +
        lec("¿Puede ionizar / dañar tejidos?", E / QE < 3.3 ? "No: fotones de poca energía" : E / QE < 100 ? "UV: sí, daña la piel (cuidado con el sol)" : "Sí: radiación ionizante", "");
      pie.innerHTML = "<b>Qué ver:</b> la escala es logarítmica (cada raya del eje es ×10). El ojo sólo ve una franja minúscula. A mayor f: menor λ y mayor energía por fotón (E = h·f). Los límites entre bandas son aproximados: cada libro los fija algo distinto.";
    }
    pinta();
  };

  // ============================================================
  // F2_MEDIO: la luz entra en un medio de índice n
  // ============================================================
  B.w.f2_medio = function (host) {
    var cuerpo = B.caja(host, "Simulador", "La luz cambia de medio: f igual, λ y v menores");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { lam: 600, n: 1.5, t: 0 }, sn, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -3, xmax: 3, ymin: -1.5, ymax: 1.5, w: 600, h: 230, limpio: true, etiqueta: "Onda luminosa que pasa del vacío (izquierda) a un medio de índice n (derecha), incidencia normal" });
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "1", t: "Aire / vacío 1,00" }, { k: "1.33", t: "Agua 1,33" }, { k: "1.46", t: "Fibra óptica 1,46" }, { k: "1.5", t: "Vidrio 1,50" }, { k: "2.42", t: "Diamante 2,42" }], "1.5", function (k) { st.n = +k; sn.set(st.n); pinta(); });
    U.slider(ctl, { et: "λ en el vacío", min: 400, max: 700, step: 10, val: st.lam, on: function (v) { st.lam = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " nm"; } });
    sn = U.slider(ctl, { et: "Índice n", min: 1, max: 2.5, step: 0.01, val: st.n, on: function (v) { st.n = v; pinta(); }, fmt: function (v) { return fmt(v, 2); } });
    U.animar(ctl, function (t) { st.t = t; pinta(); }, { auto: true });
    function pinta() {
      var n = st.n, ph = 2 * PI * st.t / 3, i, pts = [], N = 300, x, y;
      var f = C / (st.lam * 1e-9), v = C / n, lamM = st.lam / n;
      g.limpiar();
      g.rect(0, -1.5, 3, 1.5, { clase: "z-pen" });
      g.vertical(0, { clase: "c-ink", dash: "5 4" });
      g.horizontal(0, { clase: "c-faint" });
      for (i = 0; i <= N; i++) { x = -3 + 6 * i / N; y = Math.sin(ph - 2 * PI * (x < 0 ? x : n * x)); pts.push([x, y]); }
      g.polilinea(pts, { clase: "c-red" }).setAttribute("stroke-width", 3);
      g.texto(-2.9, 1.3, "vacío (n = 1)");
      g.texto(2.9, 1.3, "medio (n = " + fmt(n, 2) + ")", { ancla: "end" });
      lectura.innerHTML =
        lec("Frecuencia f = c/λ₀", ci(f) + " Hz  (la misma en los dos medios)", "ok") +
        lec("Velocidad v = c/n", ci(v) + " m/s  (c = 3·10⁸ m/s)", "pen") +
        lec("Longitud de onda λ = λ₀/n", fmt(lamM, 1) + " nm  (en el vacío: " + fmt(st.lam, 0) + " nm)", "red") +
        lec("Razón λ/λ₀ = v/c = 1/n", fmt(1 / n, 3), "");
      pie.innerHTML = "<b>Qué ver:</b> la onda no se rompe al cruzar la frontera: en cada instante, cada punto vibra con el mismo ritmo (misma <b>f</b>). Pero en el medio avanza más despacio, así que en un mismo tiempo cabe más onda: <b>λ se acorta</b> en el factor n. (Aquí la luz entra perpendicular; la desviación de rayos con ángulo es del tema 7.)";
    }
    pinta();
  };

  // ============================================================
  // F2_DISPERSION: n(λ) con la ley de Cauchy
  // ============================================================
  var MAT = {
    vidrio: { n: "vidrio crown", A: 1.5046, Bc: 4200, ymin: 1.505, ymax: 1.535 },
    agua: { n: "agua", A: 1.3235, Bc: 3000, ymin: 1.325, ymax: 1.345 }
  };
  B.w.f2_dispersion = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Dispersión: el índice de refracción depende de λ");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { m: "vidrio", lam: 400 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 380, xmax: 750, ymin: 1.5, ymax: 1.54, w: 600, h: 250, etx: "λ en el vacío (nm)", ety: "n", etiqueta: "Índice de refracción frente a la longitud de onda" });
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "vidrio", t: "Vidrio crown" }, { k: "agua", t: "Agua" }], "vidrio", function (k) { st.m = k; pinta(); });
    U.slider(ctl, { et: "λ en el vacío", min: 400, max: 700, step: 10, val: st.lam, on: function (v) { st.lam = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " nm"; } });
    function nde(m, l) { return m.A + m.Bc / (l * l); }
    function pinta() {
      var m = MAT[st.m], i, pts = [], l = st.lam, nn = nde(m, l);
      g.rango(380, 750, m.ymin, m.ymax);
      g.limpiar();
      for (i = 0; i <= 74; i++) { var x = 380 + i * 5; pts.push([x, nde(m, x)]); }
      var r;
      for (i = 0; i < 74; i++) { r = g.rect(380 + i * 5, m.ymin, 385 + i * 5, m.ymin + (m.ymax - m.ymin) * 0.06, { clase: "z-pen" }); r.style.fill = colorLuz(382.5 + i * 5); r.style.stroke = "none"; }
      g.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      g.punto(l, nn, { r: 7, clase: "c-red" });
      g.segmento(l, m.ymin, l, nn, { clase: "c-red", dash: "4 4" });
      lectura.innerHTML =
        lec("Índice n(λ) del " + m.n, fmt(nn, 4) + "  (violeta 400 nm: " + fmt(nde(m, 400), 4) + " · rojo 700 nm: " + fmt(nde(m, 700), 4) + ")", "red") +
        lec("Velocidad v = c/n", ci(C / nn) + " m/s", "pen") +
        lec("λ dentro del material = λ₀/n", fmt(l / nn, 1) + " nm", "pen") +
        lec("Diferencia violeta − rojo", fmt(nde(m, 400) - nde(m, 700), 4) + " en n", "ok");
      pie.innerHTML = "<b>Qué ver:</b> en un medio material <b>n es algo mayor para el violeta que para el rojo</b> (ley de Cauchy, n = A + B/λ²): el violeta va más lento y se desvía más. Por eso un prisma o una gota de lluvia separan los colores (dispersión). En el vacío no hay dispersión: todos los colores van a c. Constantes de la gráfica (aproximadas): vidrio A = 1,5046, B = 4200 nm²; agua A = 1,3235, B = 3000 nm².";
    }
    pinta();
  };

  // ============================================================
  // F2_YOUNG: interferencia de Young y difracción por una rendija
  // ============================================================
  B.w.f2_young = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Dos rendijas (Young) y una rendija (difracción)");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { modo: "young", lam: 600, d: 0.3, a: 0.1, D: 2 }, sd, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -10, xmax: 10, ymin: -0.5, ymax: 1.15, w: 600, h: 260, etx: "posición en la pantalla y (mm)", sinY: true, etiqueta: "Intensidad en la pantalla y franjas" });
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "young", t: "Dos rendijas (Young)" }, { k: "una", t: "Una rendija (difracción)" }], "young", function (k) {
      st.modo = k; sd.set(k === "young" ? st.d : st.a); sd.el.querySelector(".sl-et").innerHTML = k === "young" ? "Separación d" : "Anchura a"; pinta();
    });
    U.slider(ctl, { et: "λ", etq: "Longitud de onda", min: 400, max: 700, step: 10, val: st.lam, on: function (v) { st.lam = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " nm"; } });
    sd = U.slider(ctl, { et: "Separación d", etq: "Separación o anchura de rendija", min: 0.05, max: 1, step: 0.05, val: st.d, on: function (v) { if (st.modo === "young") st.d = v; else st.a = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " mm"; } });
    U.slider(ctl, { et: "Distancia D", etq: "Distancia a la pantalla", min: 0.5, max: 3, step: 0.5, val: st.D, on: function (v) { st.D = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    function pinta() {
      var lam = st.lam * 1e-9, D = st.D, young = st.modo === "young", s = (young ? st.d : st.a) * 1e-3;
      var esc = lam * D / s;                                    // interfranja (Young) o posición del 1.er mínimo (difracción), en m
      var semi = young ? 6.5 * esc : 4.5 * esc, i, N = 700, pts = [], y, I, M = 160, r, col = colorLuz(Math.max(380, Math.min(750, st.lam)));
      g.rango(-semi * 1e3, semi * 1e3, -0.5, 1.15);
      g.limpiar();
      for (i = 0; i <= N; i++) {
        y = -semi + 2 * semi * i / N;
        if (young) I = Math.pow(Math.cos(PI * y / esc), 2);
        else { var b = PI * y / esc; I = Math.abs(b) < 1e-9 ? 1 : Math.pow(Math.sin(b) / b, 2); }
        pts.push([y * 1e3, I]);
      }
      for (i = 0; i < M; i++) {
        var y0 = -semi + 2 * semi * (i + 0.5) / M, Ii;
        if (young) Ii = Math.pow(Math.cos(PI * y0 / esc), 2); else { var b2 = PI * y0 / esc; Ii = Math.abs(b2) < 1e-9 ? 1 : Math.pow(Math.sin(b2) / b2, 2); }
        r = g.rect((-semi + 2 * semi * i / M) * 1e3, -0.42, (-semi + 2 * semi * (i + 1) / M) * 1e3, -0.06, { clase: "z-pen" });
        r.style.fill = col; r.style.fillOpacity = Math.pow(Ii, 0.6).toFixed(3); r.style.stroke = "none";
      }
      g.horizontal(0, { clase: "c-faint" });
      g.polilinea(pts, { clase: "c-red" }).setAttribute("stroke-width", 2.5);
      if (young) {
        lectura.innerHTML =
          lec("Interfranja i = λ·D/d", fmt(esc * 1e3, 2) + " mm", "red") +
          lec("Máximo de orden m: y = m·λ·D/d", "y₁ = " + fmt(esc * 1e3, 2) + " mm · y₂ = " + fmt(2 * esc * 1e3, 2) + " mm", "pen") +
          lec("Mínimos (destructiva): y = (m + ½)·λD/d", "primero a " + fmt(esc * 500, 2) + " mm del centro", "pen") +
          lec("Diferencia de caminos Δr = d·sen θ", "máximos si Δr = m·λ; mínimos si Δr = (m + ½)·λ", "ok");
        pie.innerHTML = "<b>Qué ver:</b> franjas igual de brillantes y equiespaciadas. Más λ o más D: franjas más separadas. Más d: más juntas. Las rendijas se supone muy estrechas y se usa la aproximación sen θ ≈ tg θ ≈ y/D.";
      } else {
        lectura.innerHTML =
          lec("Primer mínimo y₁ = λ·D/a", fmt(esc * 1e3, 2) + " mm", "red") +
          lec("Anchura del máximo central 2·λ·D/a", fmt(2 * esc * 1e3, 2) + " mm", "pen") +
          lec("Mínimos: a·sen θ = m·λ (m = ±1, ±2…)", "sen θ₁ ≈ λ/a = " + ci(lam / s, 2) + " rad", "ok");
        pie.innerHTML = "<b>Qué ver:</b> la luz se «abre» al pasar por una rendija estrecha: <b>cuanto más estrecha la rendija (a menor), más ancho el máximo central</b>. La difracción es apreciable cuando a es del orden de λ. Los máximos laterales son muchísimo menos intensos que el central.";
      }
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
