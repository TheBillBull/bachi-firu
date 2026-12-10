/* ============================================================
   Bachi para Firu · Física II, tema 9: física cuántica (widgets nuevos)
   f2_cuerpo        → cuerpo negro: curva de Planck y ley de Wien (λmax·T = 2,898·10⁻³ m·K)
   f2_fotoelectrico → efecto fotoeléctrico: metal, f e intensidad; Ec = h·f − W, f₀, potencial de frenado y gráfica Ec–f (pendiente h)
   f2_bohr          → átomo de hidrógeno de Bohr: niveles Eₙ = −13,6/n² eV, saltos, λ del fotón y series
   f2_debroglie     → λ = h/(m·v) de un electrón acelerado por V, de un protón y de objetos cotidianos
   f2_incert        → principio de incertidumbre: Δp ≥ h/(4π·Δx) y la hipérbola prohibida
   Constantes de Madrid: h = 6,63·10⁻³⁴ J·s, c = 3·10⁸ m/s, e = 1,6·10⁻¹⁹ C, mₑ = 9,1·10⁻³¹ kg, mₚ = 1,67·10⁻²⁷ kg,
   k_B = 1,38·10⁻²³ J/K, σ = 5,67·10⁻⁸ W/(m²·K⁴), b(Wien) = 2,898·10⁻³ m·K, E₁(H) = −13,6 eV. Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var PI = Math.PI, C = 3e8, HP = 6.63e-34, QE = 1.6e-19, ME = 9.1e-31, MP = 1.67e-27, KB = 1.38e-23, SIG = 5.67e-8, WIEN = 2.898e-3, E1 = 13.6;
  function lec(r, v, c) { return U.lec(r, v, c); }
  function ci(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m = 1; e++; } return fmt(m, d == null ? 2 : d) + "·10" + U.sup(e); }
  function colorLuz(lamNm) { var h = 270 - 270 * (lamNm - 380) / (750 - 380); return "hsl(" + Math.max(0, Math.min(270, h)).toFixed(0) + ",90%,50%)"; }
  function lon(l) { return l >= 1e-3 ? fmt(l * 1e3, 2) + " mm" : l >= 1e-6 ? fmt(l * 1e6, 2) + " µm" : l >= 1e-9 ? fmt(l * 1e9, 1) + " nm" : l >= 1e-12 ? fmt(l * 1e12, 2) + " pm" : ci(l) + " m"; }

  // ============================================================
  // F2_CUERPO: radiación del cuerpo negro
  // ============================================================
  B.w.f2_cuerpo = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Cuerpo negro: la curva de Planck y la ley de Wien");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { T: 5800 }, sl, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 2, xmax: 4.3, ymin: 0, ymax: 1.18, w: 600, h: 260, etx: "log₁₀ λ (nm)", sinY: true, etiqueta: "Curva de emisión del cuerpo negro, normalizada, frente a la longitud de onda" });
    var pre = [{ k: "310", t: "Cuerpo humano" }, { k: "1000", t: "Metal al rojo" }, { k: "2800", t: "Filamento" }, { k: "5800", t: "Sol" }, { k: "9900", t: "Sirio" }];
    U.fichas(cuerpo.querySelector("[data-pre]"), pre, "5800", function (k) { st.T = +k; sl.set(st.T); pinta(); });
    sl = U.slider(ctl, { et: "T", etq: "Temperatura del cuerpo", min: 300, max: 10000, step: 10, val: st.T, on: function (v) { st.T = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " K"; } });
    function planck(l, T) { return 1 / (Math.pow(l, 5) * (Math.exp(HP * C / (l * KB * T)) - 1)); }
    function pinta() {
      var T = st.T, lm = WIEN / T, i, pts = [], pk = planck(lm, T), r;
      g.limpiar();
      r = g.rect(Math.log10(380), 0, Math.log10(750), 1.18, { clase: "z-ok" }); r.style.fillOpacity = 0.35;
      for (i = 0; i <= 200; i++) { var x = 2 + 2.3 * i / 200; pts.push([x, planck(Math.pow(10, x) * 1e-9, T) / pk]); }
      g.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      var xm = Math.log10(lm * 1e9);
      if (xm >= 2 && xm <= 4.3) { g.punto(xm, 1, { r: 7, clase: "c-red" }); g.segmento(xm, 0, xm, 1, { clase: "c-red", dash: "4 4" }); }
      g.texto(Math.log10(380) + 0.02, 1.1, "visible", { dy: 4 });
      var Ef = HP * C / lm / QE, P = SIG * Math.pow(T, 4);
      var quien = lm * 1e9 > 750 ? (lm * 1e9 > 1500 ? "infrarrojo lejano: no se ve, se nota como calor" : "infrarrojo cercano: lo que se ve es la cola roja") : lm * 1e9 < 380 ? "ultravioleta" : "luz visible";
      var color = T < 800 ? "no brilla (solo infrarrojo)" : T < 2000 ? "rojo apagado" : T < 4000 ? "naranja amarillento" : T < 7000 ? "blanco amarillento" : "blanco azulado";
      lectura.innerHTML =
        lec("Ley de Wien: λmax = 2,898·10⁻³/T", lon(lm) + "  (" + quien + ")", "red") +
        lec("Frecuencia del máximo f = c/λmax", ci(C / lm) + " Hz", "pen") +
        lec("Energía del fotón del máximo h·f", fmt(Ef, 3) + " eV", "pen") +
        lec("Color aparente", color, "ok") +
        lec("Potencia por m² (Stefan: σ·T⁴)", ci(P) + " W/m²", "");
      pie.innerHTML = "<b>Qué ver:</b> al subir T, el máximo se desplaza a longitudes de onda <b>más cortas</b> (Wien: λmax·T = constante) y la curva se hace mucho más alta (σT⁴). A 310 K casi toda la emisión es infrarroja: tu cuerpo no brilla, pero una cámara térmica sí lo ve. Planck explicó la forma de la curva suponiendo que la energía se intercambia en cuantos E = h·f; con energía continua, la teoría clásica daba infinito en el ultravioleta («catástrofe ultravioleta»).";
    }
    pinta();
  };

  // ============================================================
  // F2_FOTOELECTRICO
  // ============================================================
  var METALES = { cs: { n: "Cesio", W: 2.1 }, na: { n: "Sodio", W: 2.3 }, zn: { n: "Cinc", W: 4.3 }, cu: { n: "Cobre", W: 4.7 }, pt: { n: "Platino", W: 6.3 } };
  B.w.f2_fotoelectrico = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Efecto fotoeléctrico: frecuencia, intensidad y metal");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { m: "na", f: 8, I: 50 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 20, ymin: -7, ymax: 7, w: 600, h: 280, etx: "f (·10¹⁴ Hz)", ety: "Ec máx (eV)", etiqueta: "Energía cinética máxima de los electrones frente a la frecuencia de la luz" });
    U.fichas(cuerpo.querySelector("[data-pre]"), Object.keys(METALES).map(function (k) { return { k: k, t: METALES[k].n + " (W = " + fmt(METALES[k].W, 1) + " eV)" }; }), "na", function (k) { st.m = k; pinta(); });
    U.slider(ctl, { et: "f", etq: "Frecuencia de la luz", min: 2, max: 20, step: 0.5, val: st.f, on: function (v) { st.f = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + "·10¹⁴ Hz"; } });
    U.slider(ctl, { et: "Intensidad", etq: "Intensidad de la luz", min: 0, max: 100, step: 10, val: st.I, on: function (v) { st.I = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " %"; } });
    function pinta() {
      var m = METALES[st.m], f = st.f * 1e14, W = m.W * QE, Eph = HP * f, f0 = W / HP, Ec = Eph - W, sale = Ec > 0, i;
      var s = HP / QE * 1e14;   // eV por cada 10^14 Hz
      g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      g.segmento(0, -m.W, 20, s * 20 - m.W, { clase: "c-faint", dash: "5 4" });
      g.segmento(f0 / 1e14, 0, 20, s * 20 - m.W, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      g.punto(0, -m.W, { r: 4, clase: "c-faint" });
      g.texto(0.3, -m.W + 0.5, "−W", { dy: 4 });
      g.punto(f0 / 1e14, 0, { r: 5, clase: "c-ok" });
      g.texto(f0 / 1e14, 0.75, "f₀", { ancla: "middle", clase: "ok" });
      var y = s * st.f - m.W;
      g.punto(st.f, Math.max(y, 0), { r: 7, clase: sale ? "c-red" : "c-faint" });
      if (!sale) g.texto(st.f, 1.6, "no sale nada", { ancla: "middle", clase: "red" });
      var Ev = Ec / QE;
      lectura.innerHTML =
        lec("Energía de cada fotón h·f", ci(Eph) + " J = " + fmt(Eph / QE, 2) + " eV", "pen") +
        lec("Trabajo de extracción W · f₀ = W/h", fmt(m.W, 1) + " eV = " + ci(W) + " J · " + ci(f0) + " Hz", "pen") +
        lec("¿Hay emisión?", sale ? "Sí: h·f > W" : (st.f * 1e14 === f0 ? "Justo en el umbral" : "No: h·f < W, aunque aumentes la intensidad"), sale ? "ok" : "red") +
        lec("Ec máxima = h·f − W", sale ? ci(Ec) + " J = " + fmt(Ev, 2) + " eV" : "0 (no hay electrones)", "red") +
        lec("Potencial de frenado V = Ec/e", sale ? fmt(Ev, 2) + " V" : "—", "red") +
        lec("Velocidad máxima ½mv² = Ec", sale ? ci(Math.sqrt(2 * Ec / ME)) + " m/s" : "—", "") +
        lec("Corriente (∝ nº de fotones)", sale ? fmt(st.I, 0) + " % (relativa)" : "0", "ok");
      pie.innerHTML = "<b>Qué ver:</b> la recta Ec = h·f − W tiene <b>pendiente h</b> (la misma para todos los metales: cambia solo de metal y se desplaza) y corta el eje de Ec en <b>−W</b>. Por debajo de f₀ no sale nada. Con f fija, mueve la <b>intensidad</b>: la energía de cada electrón no cambia (Ec y V de frenado igual); solo cambia el <b>número</b> de electrones, es decir, la corriente. Pendiente de la recta: h = 6,63·10⁻³⁴ J·s = 4,14·10⁻¹⁵ eV·s.";
    }
    pinta();
  };

  // ============================================================
  // F2_BOHR
  // ============================================================
  var SERIES = { 1: "Lyman (ultravioleta)", 2: "Balmer (visible)", 3: "Paschen (infrarrojo)", 4: "Brackett (infrarrojo)", 5: "Pfund (infrarrojo)" };
  B.w.f2_bohr = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Átomo de Bohr: niveles y saltos del hidrógeno");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { ni: 3, nf: 2 }, sli, slf, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 10, ymin: -15, ymax: 1.5, w: 600, h: 290, ety: "E (eV)", etx: " ", sinX: true, etiqueta: "Niveles de energía del átomo de hidrógeno y salto del electrón" });
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "3-2", t: "Hα (3→2)" }, { k: "4-2", t: "Hβ (4→2)" }, { k: "2-1", t: "Lyα (2→1)" }, { k: "4-3", t: "Paschen (4→3)" }, { k: "1-3", t: "Absorción 1→3" }], "3-2", function (k) { var a = k.split("-"); st.ni = +a[0]; st.nf = +a[1]; sli.set(st.ni); slf.set(st.nf); pinta(); });
    sli = U.slider(ctl, { et: "n inicial", etq: "Nivel inicial", min: 1, max: 7, step: 1, val: st.ni, on: function (v) { st.ni = v; pinta(); }, fmt: function (v) { return "n = " + v; } });
    slf = U.slider(ctl, { et: "n final", etq: "Nivel final", min: 1, max: 7, step: 1, val: st.nf, on: function (v) { st.nf = v; pinta(); }, fmt: function (v) { return "n = " + v; } });
    function En(n) { return -E1 / (n * n); }
    function pinta() {
      var ni = st.ni, nf = st.nf, n, dE = En(ni) - En(nf), emite = dE > 0;
      g.limpiar();
      for (n = 1; n <= 7; n++) { g.segmento(1, En(n), 7, En(n), { clase: (n === ni || n === nf) ? "c-pen" : "c-faint" }).setAttribute("stroke-width", (n === ni || n === nf) ? 3 : 1.5); if (n <= 3) g.texto(7.15, En(n), "n=" + n, { dy: n === 3 ? 10 : 4 }); else if (n === 4) g.texto(7.15, En(n), "n=4…7", { dy: -2 }); }
      g.horizontal(0, { clase: "c-faint", dash: "4 4" });
      g.texto(2, 0.6, "E = 0: libre (ionizado)", {});
      if (ni !== nf) { U.flecha(g, 4, En(ni), 4, En(nf), { clase: emite ? "c-red" : "c-ok", grosor: 3 }); g.texto(4.3, (En(ni) + En(nf)) / 2, emite ? "emite un fotón" : "absorbe un fotón", { clase: emite ? "red" : "ok" }); }
      var l = ni === nf ? 0 : HP * C / (Math.abs(dE) * QE), nm = l * 1e9;
      var reg = nm < 10 ? "rayos X" : nm < 380 ? "ultravioleta" : nm <= 750 ? "visible" : "infrarrojo";
      lectura.innerHTML = ni === nf ? lec("Sin salto", "n inicial = n final: el electrón no cambia de nivel", "red") + lec("Energía del nivel Eₙ = −13,6/n²", fmt(En(ni), 2) + " eV", "pen") :
        lec("Eᵢ y E_f", fmt(En(ni), 3) + " eV  y  " + fmt(En(nf), 3) + " eV", "pen") +
        lec("|ΔE| = |E_f − Eᵢ|", fmt(Math.abs(dE), 3) + " eV = " + ci(Math.abs(dE) * QE) + " J", "red") +
        lec(emite ? "Fotón emitido: λ = h·c/ΔE" : "Fotón absorbido: λ = h·c/ΔE", fmt(nm, 1) + " nm  (" + reg + ")", "red") +
        lec("Frecuencia f = ΔE/h", ci(Math.abs(dE) * QE / HP) + " Hz", "pen") +
        lec("Serie", emite ? (SERIES[nf] || "") : "absorción (la serie al revés: " + (SERIES[ni] || "") + ")", "ok") +
        lec("Radio de la órbita rₙ = 0,053·n² nm", "r(" + ni + ") = " + fmt(0.053 * ni * ni, 3) + " nm · r(" + nf + ") = " + fmt(0.053 * nf * nf, 3) + " nm", "");
      pie.innerHTML = "<b>Qué ver:</b> los niveles se juntan al subir n (E = −13,6/n² eV). El electrón <b>solo</b> puede estar en un nivel: al bajar emite un fotón de energía exactamente ΔE; para subir hay que darle justo esa energía (otro valor no sirve). Por eso el espectro del hidrógeno tiene líneas sueltas y no una banda continua: cada elemento tiene sus niveles y su «código de barras». Para arrancar el electrón desde n = 1 hacen falta 13,6 eV (energía de ionización).";
    }
    pinta();
  };

  // ============================================================
  // F2_DEBROGLIE
  // ============================================================
  var PART = {
    e: { n: "Electrón", m: ME, micro: true }, p: { n: "Protón", m: MP, micro: true },
    b: { n: "Pelota de tenis (57 g)", m: 0.057, v: 40 }, c: { n: "Persona (70 kg)", m: 70, v: 1.5 }
  };
  B.w.f2_debroglie = function (host) {
    var cuerpo = B.caja(host, "Simulador", "De Broglie: λ = h/(m·v)");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { k: "e", lv: 2, v: 40 }, slV, slv, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -38, xmax: -6, ymin: 0, ymax: 1, w: 600, h: 190, etx: "log₁₀ λ (λ en metros)", sinY: true, etiqueta: "Longitud de onda de De Broglie comparada con tamaños conocidos" });
    U.fichas(cuerpo.querySelector("[data-pre]"), Object.keys(PART).map(function (k) { return { k: k, t: PART[k].n }; }), "e", function (k) { st.k = k; if (!PART[k].micro) { st.v = PART[k].v; slv.set(st.v); } pinta(); });
    slV = U.slider(ctl, { et: "Tensión V", etq: "Diferencia de potencial acelerador", min: 0, max: 4, step: 0.05, val: st.lv, on: function (v) { st.lv = v; pinta(); }, fmt: function (v) { return ci(Math.pow(10, v), 2) + " V"; } });
    slv = U.slider(ctl, { et: "Velocidad", etq: "Velocidad del objeto", min: 1, max: 100, step: 1, val: st.v, on: function (v) { st.v = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " m/s"; } });
    function pinta() {
      var P = PART[st.k], v, V = Math.pow(10, st.lv);
      slV.el.style.display = P.micro ? "" : "none"; slv.el.style.display = P.micro ? "none" : "";
      v = P.micro ? Math.sqrt(2 * QE * V / P.m) : st.v;
      var p = P.m * v, lam = HP / p, x = Math.log10(lam), i;
      g.limpiar();
      var refs = [[-15, "núcleo"], [-10, "átomo"]];
      for (i = 0; i < refs.length; i++) { g.vertical(refs[i][0], { clase: "c-faint", dash: "4 4" }); g.texto(refs[i][0] + 0.3, 0.9, refs[i][1], { dy: 4 }); }
      g.vertical(Math.max(-38, Math.min(-6, x)), { clase: "c-red" }).setAttribute("stroke-width", 4);
      g.punto(Math.max(-38, Math.min(-6, x)), 0.5, { r: 7, clase: "c-red" });
      var nota = lam > 3e-11 ? "comparable a la distancia entre átomos: se nota (difracción de electrones)" : lam > 1e-16 ? "mucho menor que un átomo: solo se aprecia con obstáculos diminutos" : "diminuta, mucho menor que un núcleo: nunca se observa";
      lectura.innerHTML =
        lec("Velocidad v" + (P.micro ? " = √(2·e·V/m)" : ""), ci(v) + " m/s" + (P.micro && v > 3e7 ? "  (relativista: cálculo aproximado)" : ""), "pen") +
        lec("Momento p = m·v", ci(p) + " kg·m/s", "pen") +
        lec("Longitud de onda λ = h/p", ci(lam) + " m" + (lam >= 1e-13 ? "  (" + lon(lam) + ")" : ""), "red") +
        lec("Comparación", nota, "ok") +
        (P.micro ? lec("Energía cinética Ec = e·V", fmt(V, 0) + " eV = " + ci(QE * V) + " J", "") : "");
      pie.innerHTML = "<b>Qué ver:</b> un electrón acelerado con 100 V tiene λ ≈ 0,12 nm, parecida a la distancia entre átomos de un cristal: por eso los cristales difractan electrones. Una pelota o una persona tiene λ ≈ 10⁻³⁴ m o menos: la onda existe, pero no hay nada tan pequeño que pueda difractarla. Subir la tensión (o la velocidad) reduce λ: es el principio del microscopio electrónico, que ve detalles mucho más finos que la luz.";
    }
    pinta();
  };

  // ============================================================
  // F2_INCERT
  // ============================================================
  var PI2 = { e: { n: "Electrón", m: ME }, p: { n: "Protón", m: MP }, b: { n: "Pelota (57 g)", m: 0.057 } };
  B.w.f2_incert = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Incertidumbre de Heisenberg: Δx·Δp ≥ h/4π");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { k: "e", lx: -10 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -15, xmax: -0.5, ymin: -40, ymax: -15, w: 600, h: 260, etx: "log₁₀ Δx (m)", etiqueta: "Región permitida por el principio de incertidumbre en escala logarítmica" });
    U.fichas(cuerpo.querySelector("[data-pre]"), Object.keys(PI2).map(function (k) { return { k: k, t: PI2[k].n }; }), "e", function (k) { st.k = k; pinta(); });
    U.slider(ctl, { et: "Δx", etq: "Incertidumbre en la posición", min: -15, max: -1, step: 0.5, val: st.lx, on: function (v) { st.lx = v; pinta(); }, fmt: function (v) { return ci(Math.pow(10, v), 1) + " m"; } });
    var K = HP / (4 * PI);
    function pinta() {
      var m = PI2[st.k].m, dx = Math.pow(10, st.lx), dp = K / dx, dv = dp / m, i, pts = [];
      g.limpiar();
      for (i = 0; i <= 60; i++) { var x = -15 + 14.5 * i / 60; pts.push([x, Math.log10(K) - x]); }
            g.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      g.texto(-14.6, -39, "debajo de la curva: prohibido", { clase: "red" });
      g.texto(-14.6, -18.6, "eje vertical: log₁₀ Δp (kg·m/s)", {});
      g.texto(-6, -20.5, "permitido", { clase: "ok", ancla: "middle" });
      g.punto(st.lx, Math.log10(dp), { r: 7, clase: "c-red" });
      lectura.innerHTML =
        lec("Δp mínima = h/(4π·Δx)", ci(dp) + " kg·m/s", "red") +
        lec("Δv mínima = Δp/m", ci(dv) + " m/s", "red") +
        lec("Producto Δx·Δp", ci(dx * dp) + " J·s  (= h/4π = " + ci(K) + ")", "pen") +
        lec("¿Importa?", dv > 1 ? "Sí: la incertidumbre en v es enorme" : dv > 1e-3 ? "Algo, pero poco" : "No: imperceptible para una persona", "ok");
      pie.innerHTML = "<b>Qué ver:</b> si precisas más la posición (Δx menor) te mueves a la izquierda y el Δp mínimo sube: ambas incertidumbres no pueden ser pequeñas a la vez (la zona bajo la curva es imposible). Un electrón en un átomo (Δx ≈ 10⁻¹⁰ m) tiene Δv ≈ 5,8·10⁵ m/s: no puede tener «órbita» definida. Con una pelota, Δv sale ridículo (10⁻³⁰ m/s): la mecánica clásica funciona. Es una propiedad del mundo, no un fallo del aparato.";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
