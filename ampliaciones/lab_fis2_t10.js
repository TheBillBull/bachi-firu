/* ============================================================
   Bachi para Firu · Física II, tema 10: física nuclear (widgets nuevos)
   f2_curvaBA   → curva de energía de enlace por nucleón B/A (máximo en la zona Fe–Ni) y qué libera fisión y fusión
   f2_ajusta    → ajustador de desintegraciones α, β⁻, β⁺, γ: A y Z se conservan y se ve el núcleo hijo
   f2_desint    → curva N/N0 = e^(−λt) (lineal o semilog) con periodos, vida media, actividad en Bq
   f2_c14       → datación por carbono-14: fracción restante ↔ antigüedad
   f2_balance   → balance de masa y energía de reacciones nucleares (fisión, fusión, α, β⁻) y energía por kg
   Constantes: 1 u = 931,5 MeV/c² = 1,66·10⁻²⁷ kg; c = 3·10⁸ m/s; 1 MeV = 1,6·10⁻¹³ J; 1 año = 3,15·10⁷ s;
   mH = 1,007825 u; mₙ = 1,008665 u (masas ATÓMICAS, salvo que se diga). Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var UMEV = 931.5, UKG = 1.66e-27, MEVJ = 1.6e-13, ANIO = 3.15e7, MH = 1.007825, MN = 1.008665, LN2 = Math.LN2;
  function lec(r, v, c) { return U.lec(r, v, c); }
  function ci(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m = 1; e++; } return fmt(m, d == null ? 2 : d) + "·10" + U.sup(e); }
  function nuc(A, Z, s) { return U.sup(A) + U.sub(Z) + s; }
  function tiempo(s) {   // segundos → texto con unidad cómoda
    if (s >= 100 * ANIO) return ci(s / ANIO, 3) + " años";
    if (s >= 2 * ANIO) return fmt(s / ANIO, 1) + " años";
    if (s >= 2 * 86400) return fmt(s / 86400, 1) + " días";
    if (s >= 7200) return fmt(s / 3600, 1) + " h";
    return fmt(s, 1) + " s";
  }

  // ============================================================
  // F2_CURVABA: energía de enlace por nucleón
  // ============================================================
  var NUCS = [   // [símbolo, Z, A, masa atómica en u]
    ["H", 1, 2, 2.014102], ["H", 1, 3, 3.016049], ["He", 2, 4, 4.002603], ["Li", 3, 6, 6.015123], ["Li", 3, 7, 7.016004],
    ["Be", 4, 9, 9.012183], ["B", 5, 10, 10.012937], ["C", 6, 12, 12.0], ["N", 7, 14, 14.003074], ["O", 8, 16, 15.994915],
    ["Ne", 10, 20, 19.99244], ["Mg", 12, 24, 23.985042], ["Si", 14, 28, 27.976927], ["S", 16, 32, 31.972071], ["Ca", 20, 40, 39.962591],
    ["Fe", 26, 56, 55.934936], ["Ni", 28, 62, 61.928345], ["Kr", 36, 84, 83.911507], ["Mo", 42, 98, 97.905408], ["Sn", 50, 120, 119.902202],
    ["Xe", 54, 132, 131.904154], ["Ba", 56, 138, 137.905247], ["Pb", 82, 208, 207.976652], ["U", 92, 235, 235.04393], ["U", 92, 238, 238.050788]
  ];
  function datosNuc(n) { var dm = n[1] * MH + (n[2] - n[1]) * MN - n[3], Bt = dm * UMEV; return { dm: dm, B: Bt, BA: Bt / n[2] }; }
  B.w.f2_curvaBA = function (host) {
    var cuerpo = B.caja(host, "Simulador", "La curva de la energía de enlace por nucleón");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { i: 15 }, sl, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 250, ymin: 0, ymax: 10, w: 600, h: 290, etx: "número másico A", ety: "B/A (MeV por nucleón)", etiqueta: "Energía de enlace por nucleón frente al número másico" });
    function idx(A) { for (var i = 0; i < NUCS.length; i++) if (NUCS[i][2] === A) return i; return 0; }
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "2", t: "Deuterio ²H" }, { k: "4", t: "Helio-4" }, { k: "56", t: "Hierro-56" }, { k: "208", t: "Plomo-208" }, { k: "235", t: "Uranio-235" }], "56", function (k) { st.i = idx(+k); sl.set(st.i); pinta(); });
    sl = U.slider(ctl, { et: "Núcleo", etq: "Núcleo elegido", min: 0, max: NUCS.length - 1, step: 1, val: st.i, on: function (v) { st.i = v; pinta(); }, fmt: function (v) { var n = NUCS[v]; return nuc(n[2], n[1], n[0]); } });
    function pinta() {
      var i, pts = [], n = NUCS[st.i], d = datosNuc(n), N = n[2] - n[1];
      g.limpiar();
      var r1 = g.rect(0, 0, 56, 10, { clase: "z-ok" }); r1.style.fillOpacity = 0.12;
      var r2 = g.rect(56, 0, 250, 10, { clase: "z-pen" }); r2.style.fillOpacity = 0.12;
      g.texto(6, 9.3, "fusión libera energía →", { clase: "ok" });
      g.texto(244, 9.3, "← fisión libera energía", { clase: "", ancla: "end" });
      for (i = 0; i < NUCS.length; i++) pts.push([NUCS[i][2], datosNuc(NUCS[i]).BA]);
      g.polilinea(pts, { clase: "c-faint", dash: "4 3" });
      for (i = 0; i < NUCS.length; i++) g.punto(NUCS[i][2], pts[i][1], { r: 3.5, clase: "c-pen" });
      g.texto(56, 9.0 - 0.1, "Fe-56 (máximo)", { ancla: "middle", clase: "red", dy: 12 });
      g.punto(n[2], d.BA, { r: 8, clase: "c-red" });
      var que = n[2] < 50 ? "A la izquierda del hierro: <b>fusionándose</b> con otros ligeros gana B/A y libera energía." : n[2] > 65 ? "A la derecha del hierro: <b>rompiéndose</b> (fisión) en dos medianos gana B/A y libera energía." : "Está en la cima: es de los núcleos más estables; ni fisión ni fusión liberan energía.";
      lectura.innerHTML =
        lec("Núcleo", nuc(n[2], n[1], n[0]) + " (Z = " + n[1] + ", N = " + N + ")", "pen") +
        lec("Defecto de masa Δm = Z·mH + N·mₙ − M", fmt(d.dm, 4) + " u", "pen") +
        lec("Energía de enlace B = Δm·931,5", fmt(d.B, 1) + " MeV", "red") +
        lec("Energía de enlace por nucleón B/A", fmt(d.BA, 2) + " MeV/nucleón", "red") +
        lec("¿Qué le conviene?", que, "ok");
      pie.innerHTML = "<b>Qué ver:</b> la curva sube deprisa hasta el hierro (los núcleos pequeños tienen pocos vecinos que los sujeten) y baja despacio después (los protones se repelen cada vez más). Un núcleo con mayor B/A está más ligado: al pasar a otro con B/A mayor se libera la diferencia. Por eso se obtiene energía <b>fusionando</b> a la izquierda y <b>fisionando</b> a la derecha. El máximo está en la zona del hierro y el níquel (el Ni-62 es el más alto, 8,795; el Fe-56 llega a 8,790). Los valores salen de las masas atómicas (con mH y mₙ) y de 1 u = 931,5 MeV.";
    }
    pinta();
  };

  // ============================================================
  // F2_AJUSTA: ajustar desintegraciones
  // ============================================================
  var SIM = ("H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U").split(" ");
  B.w.f2_ajusta = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Ajusta la desintegración: A y Z se conservan");
    cuerpo.innerHTML = '<div data-pre></div><div data-tipo></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { Z: 92, A: 238, t: "a" }, slZ, slA, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var chTipo = cuerpo.querySelector("[data-tipo]");
    var PRE = { u: [92, 238, "a"], ra: [88, 226, "a"], c: [6, 14, "b"], na: [11, 22, "p"], ni: [28, 60, "g"] };
    U.fichas(cuerpo.querySelector("[data-pre]"), [{ k: "u", t: "U-238" }, { k: "ra", t: "Ra-226" }, { k: "c", t: "C-14" }, { k: "na", t: "Na-22" }, { k: "ni", t: "Ni-60*" }], "u", function (k) { var p = PRE[k]; st.Z = p[0]; st.A = p[1]; st.t = p[2]; slZ.set(st.Z); slA.set(st.A); marca(); pinta(); });
    function marca() { U.fichas(chTipo, [{ k: "a", t: "α" }, { k: "b", t: "β⁻" }, { k: "p", t: "β⁺" }, { k: "g", t: "γ" }], st.t, function (k) { st.t = k; pinta(); }); }
    slZ = U.slider(ctl, { et: "Z", etq: "Número atómico del núcleo padre", min: 3, max: 92, step: 1, val: st.Z, on: function (v) { st.Z = v; pinta(); }, fmt: function (v) { return "Z = " + v + " (" + SIM[v - 1] + ")"; } });
    slA = U.slider(ctl, { et: "A", etq: "Número másico del núcleo padre", min: 6, max: 240, step: 1, val: st.A, on: function (v) { st.A = v; pinta(); }, fmt: function (v) { return "A = " + v; } });
    marca();
    function pinta() {
      var Z = st.Z, A = st.A, t = st.t, dA = 0, dZ = 0, part, nombre, que, nz, na, hija, ok = true, msg = "";
      if (t === "a") { dA = -4; dZ = -2; part = nuc(4, 2, "He"); nombre = "α: núcleo de helio-4 (2 protones y 2 neutrones)"; que = "El núcleo expulsa dos protones y dos neutrones juntos."; }
      else if (t === "b") { dZ = 1; part = nuc(0, -1, "e").replace("₋₁", "₋₁") + " + ν̄"; part = "⁰₋₁e + ν̄"; nombre = "β⁻: un electrón y un antineutrino"; que = "Un neutrón se convierte en protón: n → p + e⁻ + ν̄. Z sube 1 y A no cambia."; }
      else if (t === "p") { dZ = -1; part = "⁰₊₁e + ν"; nombre = "β⁺: un positrón y un neutrino"; que = "Un protón se convierte en neutrón: p → n + e⁺ + ν. Z baja 1 y A no cambia."; }
      else { part = "γ"; nombre = "γ: un fotón de muy alta energía"; que = "El núcleo pasa de un estado excitado (*) a otro de menor energía: no cambian ni A ni Z."; }
      nz = Z + dZ; na = A + dA;
      if (nz < 1 || na < nz || (t === "a" && na < 1)) { ok = false; msg = "Con estos números el núcleo hijo no existe (Z ≥ 1 y A ≥ Z): cambia el núcleo padre."; }
      var padre = nuc(A, Z, SIM[Z - 1] + (t === "g" ? "*" : ""));
      if (!ok) { lectura.innerHTML = lec("Padre", padre, "pen") + lec("Problema", msg, "red"); }
      else {
        hija = nuc(na, nz, SIM[nz - 1]);
        var eq = padre + " → " + hija + " + " + part;
        var sa = t === "a" ? (na + " + 4") : (t === "g" ? na + " + 0" : na + " + 0"), sz = t === "a" ? (nz + " + 2") : t === "b" ? (nz + " − 1") : t === "p" ? (nz + " + 1") : (nz + " + 0");
        lectura.innerHTML =
          lec("Ecuación nuclear", eq, "red") +
          lec("Partícula emitida", nombre, "pen") +
          lec("Conservación de A", A + " = " + sa + (t === "g" ? "" : ""), "ok") +
          lec("Conservación de Z (carga)", Z + " = " + sz, "ok") +
          lec("Núcleo hijo", SIM[nz - 1] + "-" + na + (t === "g" ? " (el mismo núcleo, menos excitado)" : ""), "pen") +
          lec("Qué ocurre dentro", que, "");
      }
      pie.innerHTML = "<b>Qué ver:</b> sea cual sea la desintegración, la suma de números másicos (arriba) y la de cargas (abajo) valen lo mismo antes y después. α: A baja 4 y Z baja 2. β⁻: Z sube 1. β⁺: Z baja 1. γ: nada cambia salvo la energía. Elige un padre y un tipo, y mira el hijo; o cambia Z y A para ensayar. (Que una desintegración sea posible en la naturaleza depende además de las masas; aquí solo se practica el ajuste.)";
    }
    pinta();
  };

  // ============================================================
  // F2_DESINT: ley de desintegración
  // ============================================================
  var ISO = {
    c: { n: "C-14", T: 5730 * ANIO, k: 10, txt: "5730 años" }, i: { n: "I-131", T: 8.02 * 86400, k: 15, txt: "8,02 días" },
    co: { n: "Co-60", T: 5.27 * ANIO, k: 18, txt: "5,27 años" }, ra: { n: "Ra-226", T: 1600 * ANIO, k: 18, txt: "1600 años" }, po: { n: "Po-210", T: 138 * 86400, k: 16, txt: "138 días" }
  };
  B.w.f2_desint = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Desintegración radiactiva: N = N₀·e^(−λt)");
    cuerpo.innerHTML = '<div data-pre></div><div data-esc></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { k: "c", t: 1.5, e: 10, esc: "lin" }, slt, slk, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 6, ymin: 0, ymax: 1.05, w: 600, h: 270, etx: "t (en periodos T½)", ety: "N / N₀", etiqueta: "Fracción de núcleos sin desintegrar frente al tiempo, en periodos de semidesintegración" });
    U.fichas(cuerpo.querySelector("[data-pre]"), Object.keys(ISO).map(function (k) { return { k: k, t: ISO[k].n + " (T½ = " + ISO[k].txt + ")" }; }), "c", function (k) { st.k = k; st.e = ISO[k].k; slk.set(st.e); pinta(); });
    U.fichas(cuerpo.querySelector("[data-esc]"), [{ k: "lin", t: "Escala lineal" }, { k: "log", t: "Escala semilog" }], "lin", function (k) { st.esc = k; pinta(); });
    slt = U.slider(ctl, { et: "t", etq: "Tiempo transcurrido", min: 0, max: 6, step: 0.1, val: st.t, on: function (v) { st.t = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " T½"; } });
    slk = U.slider(ctl, { et: "N₀", etq: "Núcleos iniciales", min: 6, max: 24, step: 1, val: st.e, on: function (v) { st.e = v; pinta(); }, fmt: function (v) { return "10" + U.sup(v); } });
    function pinta() {
      var I = ISO[st.k], lam = LN2 / I.T, N0 = Math.pow(10, st.e), x = st.t, f = Math.pow(0.5, x), i, pts = [], lg = st.esc === "log", ts = x * I.T, N = N0 * f;
      if (lg) g.rango(0, 6, -2.1, 0.15); else g.rango(0, 6, 0, 1.05);
      g.limpiar();
      for (i = 0; i <= 120; i++) { var xx = 6 * i / 120, yy = Math.pow(0.5, xx); pts.push([xx, lg ? Math.log10(yy) : yy]); }
      g.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      for (i = 1; i <= 5; i++) { var yv = lg ? Math.log10(Math.pow(0.5, i)) : Math.pow(0.5, i); g.segmento(i, lg ? -2.1 : 0, i, yv, { clase: "c-faint", dash: "3 3" }); g.punto(i, yv, { r: 3.5, clase: "c-ok" }); }
      var yl = lg ? Math.log10(1 / Math.E) : 1 / Math.E, tau = 1 / LN2;
      g.punto(tau, yl, { r: 4, clase: "c-red" });
      g.texto(tau + 0.1, yl + (lg ? 0.15 : 0.04), "τ", { clase: "red" });
      g.punto(x, lg ? Math.log10(f) : f, { r: 8, clase: "c-red" });
      g.texto(1.1, lg ? -0.12 : 0.55, "N/N₀ = 1/2 en 1 T½, 1/4 en 2 T½…", { clase: "" });
      lectura.innerHTML =
        lec("Tiempo real t", tiempo(ts), "pen") +
        lec("Fracción que queda N/N₀ = (½)^(t/T½)", fmt(f * 100, f < 0.01 ? 3 : 2) + " %  (se ha desintegrado el " + fmt((1 - f) * 100, 2) + " %)", "red") +
        lec("Núcleos que quedan N", ci(N, 2) + " de " + ci(N0, 1), "red") +
        lec("Constante λ = ln 2 / T½", ci(lam, 3) + " s⁻¹", "pen") +
        lec("Vida media τ = 1/λ = 1,44·T½", tiempo(1 / lam), "pen") +
        lec("Actividad inicial A₀ = λ·N₀", ci(lam * N0, 2) + " Bq", "ok") +
        lec("Actividad actual A = λ·N", ci(lam * N, 2) + " Bq", "ok");
      pie.innerHTML = "<b>Qué ver:</b> cada periodo T½ la muestra se reduce a la mitad (1, ½, ¼, ⅛…), sin importar con cuántos núcleos empieces. En la escala <b>semilog</b> la curva es una <b>recta</b> (ln N = ln N₀ − λt), con pendiente −λ: así se mide T½ en el laboratorio. El punto rojo pequeño marca la vida media τ: ahí queda el 36,8 % (1/e), no la mitad. La actividad (Bq = desintegraciones por segundo) baja igual que N, porque A = λ·N. Con N₀ enorme sigue habiendo muchos núcleos tras varios periodos: nunca llega exactamente a cero en la teoría, pero tras unos 10 periodos queda menos del 0,1 %.";
    }
    pinta();
  };

  // ============================================================
  // F2_C14: datación
  // ============================================================
  var TC14 = 5730;
  B.w.f2_c14 = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Datación por carbono-14");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { p: 52.7 }, sl, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 50000, ymin: 0, ymax: 105, w: 600, h: 260, etx: "antigüedad (años)", ety: "C-14 que queda (%)", etiqueta: "Porcentaje de carbono-14 que queda según la antigüedad de la muestra" });
    var PRE = [{ k: "79", t: "Pan de Pompeya (79 %)" }, { k: "52.7", t: "Ötzi (52,7 %)" }, { k: "12.8", t: "Pinturas de Lascaux (12,8 %)" }, { k: "0.8", t: "Mamut (0,8 %)" }];
    U.fichas(cuerpo.querySelector("[data-pre]"), PRE, "52.7", function (k) { st.p = +k; sl.set(st.p); pinta(); });
    sl = U.slider(ctl, { et: "% de C-14", etq: "Porcentaje de C-14 que queda respecto a un ser vivo", min: 0.5, max: 100, step: 0.1, val: st.p, on: function (v) { st.p = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " %"; } });
    function pinta() {
      var f = st.p / 100, lam = LN2 / (TC14 * ANIO), t = Math.log(1 / f) / LN2 * TC14, pts = [], i;
      g.limpiar();
      for (i = 0; i <= 100; i++) { var x = 50000 * i / 100; pts.push([x, 100 * Math.pow(0.5, x / TC14)]); }
      g.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      var r = g.rect(0, 0, 50000, 105, { clase: "z-pen" }); r.style.fillOpacity = 0;
      g.horizontal(st.p, { clase: "c-faint", dash: "4 4" });
      g.segmento(t, 0, t, st.p, { clase: "c-red", dash: "4 4" });
      g.punto(t, st.p, { r: 8, clase: "c-red" });
      var A0 = lam * 6.02e23 / 12 * 1.2e-12;
      lectura.innerHTML =
        lec("Antigüedad t = T½·log₂(N₀/N)", fmt(t, 0) + " años" + (t > 45000 ? "  (cerca del límite del método)" : ""), "red") +
        lec("Periodos transcurridos t/T½", fmt(t / TC14, 2), "pen") +
        lec("Actividad por gramo de carbono (A₀ ≈ " + fmt(A0, 2) + " Bq/g en un ser vivo)", fmt(A0 * f, 3) + " Bq/g", "ok") +
        lec("Qué mide", "la fracción N/N₀ de C-14 que queda; se supone N₀ igual al de un ser vivo", "");
      pie.innerHTML = "<b>Qué ver:</b> mientras un ser vive, repone C-14 (de la atmósfera) y mantiene una proporción fija (≈ 1,2·10⁻¹² átomos de C-14 por cada átomo de carbono; ≈ 0,23 Bq por gramo). Al morir deja de reponerlo y el C-14 decae con T½ = 5730 años. Midiendo qué fracción queda se despeja t = (T½/ln 2)·ln(N₀/N). Pasados unos 50 000 años (≈ 9 periodos) queda menos de un 0,3 % y el método ya no es fiable. Es un método para restos orgánicos; para rocas se usan isótopos de mayor periodo (uranio-238, potasio-40).";
    }
    pinta();
  };

  // ============================================================
  // F2_BALANCE: balance de masa y energía
  // ============================================================
  var REAC = {
    fis: { n: "Fisión del U-235", eq: "²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n", reac: [["U-235", 235.04393], ["n", MN]], prod: [["Ba-141", 140.914411], ["Kr-92", 91.926156], ["3 n", 3 * MN]], comb: 235.04393, nota: "combustible: el uranio" },
    fus: { n: "Fusión D + T", eq: "²₁H + ³₁H → ⁴₂He + ¹₀n", reac: [["H-2", 2.014102], ["H-3", 3.016049]], prod: [["He-4", 4.002603], ["n", MN]], comb: 2.014102 + 3.016049, nota: "combustible: deuterio y tritio" },
    pp: { n: "Cadena del Sol: 4 H → He", eq: "4 ¹₁H → ⁴₂He + 2 e⁺ + 2 ν", reac: [["4 H-1", 4 * MH]], prod: [["He-4", 4.002603]], comb: 4 * MH, nota: "masas atómicas: incluye la aniquilación de 2 e⁺ con 2 e⁻; los neutrinos se llevan ≈ 0,5 MeV" },
    ra: { n: "Desintegración α del Ra-226", eq: "²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He", reac: [["Ra-226", 226.02541]], prod: [["Rn-222", 222.017578], ["He-4", 4.002603]], comb: 226.02541, nota: "combustible: el radio" },
    c: { n: "Desintegración β⁻ del C-14", eq: "¹⁴₆C → ¹⁴₇N + e⁻ + ν̄", reac: [["C-14", 14.003242]], prod: [["N-14", 14.003074]], comb: 14.003242, nota: "con masas atómicas el electrón ya está contado" }
  };
  var GASOL = 4.6e7;   // J/kg
  B.w.f2_balance = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Balance de masa y energía de una reacción nuclear");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { k: "fis" }, lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var KS = Object.keys(REAC);
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 6, ymin: 6, ymax: 16, w: 600, h: 230, etx: " ", sinX: true, ety: "log₁₀ (J por kg)", etiqueta: "Energía liberada por kilogramo de combustible, escala logarítmica" });
    U.fichas(cuerpo.querySelector("[data-pre]"), KS.map(function (k) { return { k: k, t: REAC[k].n }; }), "fis", function (k) { st.k = k; pinta(); });
    function suma(l) { var s = 0, i; for (i = 0; i < l.length; i++) s += l[i][1]; return s; }
    function porKg(k) { var R = REAC[k], dm = suma(R.reac) - suma(R.prod); return dm * UMEV * MEVJ / (R.comb * UKG); }
    function pinta() {
      var R = REAC[st.k], mr = suma(R.reac), mp = suma(R.prod), dm = mr - mp, Q = dm * UMEV, QJ = Q * MEVJ, jk = porKg(st.k), i, nm = ["Gasolina", "β⁻ C-14", "α Ra-226", "Fisión U-235", "Fusión D-T", "Sol 4H→He"], ks = [null, "c", "ra", "fis", "fus", "pp"];
      g.limpiar();
      for (i = 0; i < 6; i++) {
        var v = Math.log10(ks[i] ? porKg(ks[i]) : GASOL), sel = ks[i] === st.k, r = g.rect(i + 0.15, 6, i + 0.85, v, { clase: sel ? "z-ok" : "z-pen" });
        r.style.fillOpacity = sel ? 0.75 : 0.3;
        g.texto(i + 0.5, v + 0.45, fmt(v, 1), { ancla: "middle", clase: sel ? "ok" : "" });
        g.texto(i + 0.5, 6.5, nm[i], { ancla: "middle", dy: -2 });
      }
      lectura.innerHTML =
        lec("Reacción", R.eq, "red") +
        lec("Masa de los reactivos", fmt(mr, 6) + " u", "pen") +
        lec("Masa de los productos", fmt(mp, 6) + " u", "pen") +
        lec("Defecto de masa Δm = m(reactivos) − m(productos)", fmt(dm, 6) + " u" + (dm > 0 ? "  (desaparece masa: se libera energía)" : ""), "red") +
        lec("Energía liberada Q = Δm·931,5", fmt(Q, Q < 1 ? 3 : 2) + " MeV = " + ci(QJ, 2) + " J", "red") +
        lec("Energía por kilogramo de combustible", ci(jk, 2) + " J/kg  (" + ci(jk / GASOL, 1) + " veces la gasolina)", "ok") +
        lec("Nota", R.nota, "");
      pie.innerHTML = "<b>Qué ver:</b> en toda reacción nuclear los productos pesan <b>menos</b> que los reactivos; esa masa Δm se transforma en energía, E = Δm·c², que con 1 u = 931,5 MeV se calcula directamente. Por reacción, la fisión da más MeV (≈ 173) que la fusión (17,6), pero <b>por kilogramo</b> la fusión gana, porque sus núcleos pesan mucho menos. Unos pocos gramos de combustible nuclear equivalen a toneladas de petróleo: de ahí su interés y también su riesgo. (1 MeV = 1,6·10⁻¹³ J; 1 u = 1,66·10⁻²⁷ kg; gasolina ≈ 4,6·10⁷ J/kg.)";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
