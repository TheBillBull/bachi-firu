/* ============================================================
   Bachi para Firu · Física II, tema 12: historia del universo (widgets nuevos)
   f2_hubble     → calculadora Hubble-z: v = H₀·d, z, longitud de onda observada y edad ≈ 1/H₀ (con la «tensión de Hubble»)
   f2_cronologia → línea del tiempo cósmica en escala logarítmica: era, temperatura, qué ocurre y cuántas interacciones están separadas
   f2_estrellas  → vida y final de una estrella según su masa (t ≈ 10¹⁰ años·M^−2,5) y hasta qué elemento llega su fusión
   f2_agujero    → radio de Schwarzschild Rs = 2GM/c² de la Tierra a un agujero negro supermasivo
   Constantes de Madrid: c = 3·10⁸ m/s; G = 6,67·10⁻¹¹; 1 Mpc = 3,09·10²² m; 1 año = 3,15·10⁷ s; M☉ = 1,99·10³⁰ kg; M⊕ = 5,97·10²⁴ kg.
   Los datos cuelgan de B.dat12 para que el verificador de Python los compruebe. Sin estilos nuevos.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var C = 3e8, G = 6.67e-11, MPC = 3.09e22, AN = 3.15e7, MSOL = 1.99e30, MTIE = 5.97e24, LAMHA = 656;
  function lec(r, v, c) { return U.lec(r, v, c); }
  function ci(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m = 1; e++; } return fmt(m, d == null ? 2 : d) + "·10" + U.sup(e); }
  function num(x, d) { var a = Math.abs(x); return (a !== 0 && (a >= 1e5 || a < 1e-2)) ? ci(x, d == null ? 2 : d) : fmt(x, d == null ? 3 : d); }
  function tiempo(s) {                                  // segundos → texto legible
    if (s < 1e-3) return ci(s, 1) + " s";
    if (s < 60) return num(s, 3) + " s";
    if (s < 3600 * 24) return fmt(s / 60, 1) + " min";
    var a = s / AN;
    if (a < 1e4) return fmt(a, a < 10 ? 2 : 0) + " años";
    if (a < 1e6) return fmt(a, 0) + " años";
    if (a < 1e9) return fmt(a / 1e6, a < 1e7 ? 1 : 0) + " millones de años";
    return fmt(a / 1e9, 2) + " miles de millones de años";
  }

  // ---------------------------------------------------------------- datos compartidos (cronología)
  // t0, t1: segundos desde el Big Bang (la era termina en t1); nint: interacciones ya separadas.
  var EPOCAS = [
    { k: "planck", t0: 0, t1: 1e-43, nombre: "Era de Planck", nint: 1, ev: "Todo está unificado, también la gravedad. No tenemos una teoría cuántica de la gravedad que la describa: es el límite de la física actual." },
    { k: "gut", t0: 1e-43, t1: 1e-36, nombre: "Gran unificación (hipótesis)", nint: 2, ev: "La gravedad se separa. Fuerte, débil y electromagnética seguirían unificadas en una sola fuerza (teorías de gran unificación, sin confirmar)." },
    { k: "inflacion", t0: 1e-36, t1: 1e-32, nombre: "Inflación", nint: 3, ev: "Se separa la fuerte. El espacio se expande a un ritmo vertiginoso (al menos 10²⁶ veces en una fracción de segundo) y explica que el universo sea tan uniforme y plano." },
    { k: "electrodebil", t0: 1e-32, t1: 1e-12, nombre: "Era electrodébil", nint: 3, ev: "Plasma de quarks, leptones, gluones y fotones. La electromagnética y la débil siguen unificadas." },
    { k: "quarks", t0: 1e-12, t1: 1e-5, nombre: "Sopa de quarks y gluones", nint: 4, ev: "A 10¹⁵ K (≈ 100 GeV) el campo de Higgs da masa a W y Z: la débil y la electromagnética se separan. Ya hay cuatro interacciones. Los quarks aún están libres." },
    { k: "hadrones", t0: 1e-5, t1: 1, nombre: "Formación de hadrones", nint: 4, ev: "Al enfriarse por debajo de ≈ 10¹² K los quarks se confinan en protones y neutrones. Quedan casi 7 protones por cada neutrón; la mayoría de las partículas se aniquilan con sus antipartículas." },
    { k: "nucleo", t0: 1, t1: 180, nombre: "Nucleosíntesis primordial", nint: 4, ev: "Entre 10¹⁰ y 10⁹ K los protones y neutrones se fusionan en núcleos: ≈ 75 % de H y ≈ 25 % de He en masa, y trazas de D y Li. Después hace demasiado frío para fusionar." },
    { k: "plasma", t0: 180, t1: 1.2e13, nombre: "Plasma opaco", nint: 4, ev: "Núcleos y electrones sueltos, y fotones que chocan una y otra vez contra los electrones: el universo es una niebla luminosa, opaca." },
    { k: "recomb", t0: 1.2e13, t1: 3e15, nombre: "Recombinación y edades oscuras", nint: 4, ev: "A ≈ 3000 K (380 000 años) los electrones se unen a los núcleos: átomos neutros. La luz queda libre: es el fondo cósmico de microondas. Luego, edades oscuras sin estrellas." },
    { k: "estrellas", t0: 3e15, t1: 1e17, nombre: "Primeras estrellas y galaxias", nint: 4, ev: "Hacia los 100–200 millones de años la gravedad reúne el gas en las primeras estrellas, que fabrican elementos más pesados y reionizan el gas." },
    { k: "hoy", t0: 1e17, t1: 4.35e17, nombre: "Galaxias, Sol y energía oscura", nint: 4, ev: "El Sol y la Tierra nacen hace ≈ 4600 millones de años; hace ≈ 4000 millones de años la energía oscura empieza a dominar y la expansión se acelera." }
  ];
  // Anclas (log₁₀ t en s, log₁₀ T en K): orden de magnitud, interpolación lineal en log-log.
  var ANCLAS = [[-43, 32], [-36, 28], [-12, 15], [-5, 12], [0, 10], [2.26, 9], [13.08, 3.48], [17.64, 0.435]];
  var PRESETS = [{ k: "-43.5", t: "Planck" }, { k: "-36", t: "Inflación" }, { k: "-12", t: "Electrodébil" }, { k: "-5", t: "Hadrones" }, { k: "1", t: "3 min" }, { k: "13.08", t: "380 000 años" }, { k: "15.8", t: "Primeras estrellas" }, { k: "17.64", t: "Hoy" }];
  function logT(lt) {
    if (lt <= ANCLAS[0][0]) return ANCLAS[0][1];
    for (var i = 1; i < ANCLAS.length; i++) if (lt <= ANCLAS[i][0]) { var a = ANCLAS[i - 1], b = ANCLAS[i]; return a[1] + (b[1] - a[1]) * (lt - a[0]) / (b[0] - a[0]); }
    return ANCLAS[ANCLAS.length - 1][1];
  }
  function epocaDe(t) { for (var i = 0; i < EPOCAS.length; i++) if (t < EPOCAS[i].t1 * (1 - 1e-9)) return EPOCAS[i]; return EPOCAS[EPOCAS.length - 1]; }

  // ---------------------------------------------------------------- datos compartidos (estrellas)
  var DESTINOS = [
    { lo: 0, hi: 0.08, n: "Enana marrón («estrella fallida»)", fus: "No llega a fusionar hidrógeno normal; solo deuterio un tiempo.", fin: "Se enfría lentamente.", clase: "pen" },
    { lo: 0.08, hi: 8, n: "Estrella de baja masa", fus: "H → He y, al final, He → C y O. No alcanza para fusionar más.", fin: "Gigante roja → nebulosa planetaria + enana blanca (C y O).", clase: "ok" },
    { lo: 8, hi: 25, n: "Estrella masiva", fus: "H → He → C → O → … → Fe (capas de «cebolla»). El hierro no libera energía al fusionar.", fin: "Supernova (colapso del núcleo) + estrella de neutrones.", clase: "red" },
    { lo: 25, hi: 1e9, n: "Estrella muy masiva", fus: "H → He → C → O → … → Fe, muy deprisa.", fin: "Supernova o colapso directo + agujero negro.", clase: "red" }
  ];
  function vidaAn(m) { return 1e10 * Math.pow(m, -2.5); }
  function lumin(m) { return Math.pow(m, 3.5); }
  function destino(m) { for (var i = 0; i < DESTINOS.length; i++) if (m < DESTINOS[i].hi) return DESTINOS[i]; return DESTINOS[DESTINOS.length - 1]; }

  function rs(m) { return 2 * G * m / (C * C); }
  var OBJ = [{ k: "tierra", t: "Tierra", m: MTIE, r: 6.37e6 }, { k: "sol", t: "Sol", m: MSOL, r: 6.96e8 }, { k: "bh30", t: "30 M☉ (estelar)", m: 30 * MSOL, r: null },
    { k: "sgr", t: "Sgr A* (4·10⁶ M☉)", m: 4e6 * MSOL, r: null }, { k: "m87", t: "M87* (6,5·10⁹ M☉)", m: 6.5e9 * MSOL, r: null }];

  B.dat12 = { EPOCAS: EPOCAS, ANCLAS: ANCLAS, DESTINOS: DESTINOS, OBJ: OBJ, C: C, G: G, MPC: MPC, AN: AN, MSOL: MSOL, MTIE: MTIE, logT: logT, vidaAn: vidaAn, lumin: lumin, rs: rs, epocaDe: epocaDe };

  // ============================================================
  // F2_HUBBLE
  // ============================================================
  B.w.f2_hubble = function (host) {
    var cuerpo = B.caja(host, "Calculadora", "Ley de Hubble-Lemaître y corrimiento al rojo");
    cuerpo.innerHTML = '<div data-f></div><div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { ld: Math.log10(100), H: 70 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sd, sh;
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 5000, ymin: 0, ymax: 400000, w: 600, h: 230, etx: "distancia d (Mpc)", ety: "v (km/s)", etiqueta: "Velocidad de recesión frente a la distancia: v = H₀·d" });
    U.fichas(cuerpo.querySelector("[data-f]"), [{ k: "70", t: "H₀ = 70" }, { k: "67", t: "Planck: 67" }, { k: "73", t: "Cefeidas: 73" }], "70", function (k) { st.H = +k; sh.set(st.H); pinta(); });
    sd = U.slider(ctl, { et: "d", etq: "Distancia a la galaxia (escala logarítmica)", min: 0, max: 3.6, step: 0.01, val: st.ld, on: function (v) { st.ld = v; pinta(); }, fmt: function (v) { var d = Math.pow(10, v); return fmt(d, d < 10 ? 1 : 0) + " Mpc"; } });
    sh = U.slider(ctl, { et: "H₀", etq: "Constante de Hubble", min: 60, max: 80, step: 1, val: st.H, on: function (v) { st.H = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " km/s/Mpc"; } });
    function pinta() {
      var d = Math.pow(10, st.ld), v = st.H * d, z = v * 1e3 / C, beta = z, zr = Math.sqrt((1 + beta) / (1 - beta)) - 1, edad = MPC / (st.H * 1e3) / AN, dH = C / 1e3 / st.H, ml = d * MPC / C / AN / 1e6;   // millones de años
      g.limpiar();
      g.horizontal(300000, { clase: "c-red", dash: "4 4" });
      g.texto(60, 300000, "v = c", { clase: "red", dy: -5 });
      g.polilinea([[0, 0], [5000, 5000 * st.H]], { clase: "c-pen" });
      g.punto(d, Math.min(v, 399000), { clase: "c-ok", r: 6 });
      lectura.innerHTML =
        lec("Velocidad de recesión v = H₀·d", (v >= 1e5 ? ci(v, 3) : fmt(v, 0)) + " km/s", "pen") +
        lec("Corrimiento al rojo z ≈ v/c", z < 1 ? fmt(z, 4) : fmt(z, 2), z < 0.1 ? "ok" : "red") +
        lec("Hα (656 nm) se observa en", fmt(LAMHA * (1 + z), 1) + " nm", "") +
        lec("La luz salió hace (≈ d/c)", (ml < 1e3 ? fmt(ml, 0) + " millones de años" : fmt(ml / 1e3, 2) + " miles de millones de años") + (z >= 0.1 ? " (burda)" : ""), "") +
        lec("Edad estimada 1/H₀", fmt(edad / 1e9, 2) + " miles de millones de años", "ok") +
        lec("Radio de Hubble c/H₀", fmt(dH, 0) + " Mpc", "");
      pie.innerHTML = (z >= 0.1 ? "<b>Aviso:</b> con z ≥ 0,1 las fórmulas v = H₀d y v ≈ cz son aproximaciones cada vez peores (en cosmología seria se usa la relatividad general). " : "Para galaxias cercanas (z &lt; 0,1) v = H₀d y v ≈ c·z funcionan bien. ") +
        (v > C / 1e3 ? "Más allá de c/H₀ la «velocidad» supera a c: no viola la relatividad porque es el espacio el que se estira, no la galaxia la que se mueve por él. " : "") +
        "H₀ vale 67 (fondo de microondas) o 73 (cefeidas y supernovas): es la «tensión de Hubble» y aún no se sabe por qué no coinciden.";
    }
    pinta();
  };

  // ============================================================
  // F2_CRONOLOGIA
  // ============================================================
  B.w.f2_cronologia = function (host) {
    var cuerpo = B.caja(host, "Línea del tiempo", "Historia del universo en escala logarítmica");
    cuerpo.innerHTML = '<div data-f></div><div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { lt: 13.08 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl;
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -44.6, xmax: 18.5, ymin: 0, ymax: 34, w: 600, h: 230, etx: "log₁₀ t (s)", ety: "log₁₀ T (K)", etiqueta: "Temperatura del universo frente al tiempo (escala logarítmica en los dos ejes)" });
    U.fichas(cuerpo.querySelector("[data-f]"), PRESETS, "13.08", function (k) { st.lt = +k; sl.set(st.lt); pinta(); });
    sl = U.slider(ctl, { et: "t", etq: "Tiempo desde el Big Bang (escala logarítmica)", min: -44, max: 17.64, step: 0.01, val: st.lt, on: function (v) { st.lt = v; pinta(); }, fmt: function (v) { return tiempo(Math.pow(10, v)); } });
    function pinta() {
      var t = Math.pow(10, st.lt), ep = epocaDe(t), lT = logT(st.lt), T = Math.pow(10, lT);
      g.limpiar();
      EPOCAS.forEach(function (e, i) {
        var a = e.t0 > 0 ? Math.log10(e.t0) : -44.6, b = Math.log10(e.t1);
        g.rect(a, 0, b, 34, { clase: e === ep ? "z-ok" : "z-hl" });
        if (i > 0) g.vertical(a, { clase: "c-faint" });
      });
      g.polilinea(ANCLAS.map(function (p) { return [p[0], p[1]]; }), { clase: "c-pen" });
      g.vertical(st.lt, { clase: "c-red" });
      g.punto(st.lt, lT, { clase: "c-red", r: 5 });
      var Tt = T >= 1e4 ? ci(T, 1) : T >= 100 ? fmt(T, 0) : fmt(T, 2);
      lectura.innerHTML =
        lec("Tiempo desde el Big Bang", tiempo(t), "pen") +
        lec("Era", ep.nombre, "ok") +
        lec("Temperatura (orden de magnitud)", "≈ " + Tt + " K", "red") +
        lec("Energía típica kB·T", (function () { var E = 1.38e-23 * T / 1.6e-19; return E >= 1e9 ? num(E / 1e9, 2) + " GeV" : E >= 1e6 ? fmt(E / 1e6, 1) + " MeV" : E >= 1e3 ? fmt(E / 1e3, 1) + " keV" : fmt(E, E < 1 ? 4 : 2) + " eV"; })(), "") +
        lec("Interacciones ya separadas", ep.nint + " de 4", ep.nint === 4 ? "ok" : "");
      pie.innerHTML = "<b>Qué ocurre:</b> " + ep.ev + " <i>Las temperaturas son órdenes de magnitud y las eras anteriores a 10⁻¹² s son teorías sin confirmar.</i>";
    }
    pinta();
  };

  // ============================================================
  // F2_ESTRELLAS
  // ============================================================
  B.w.f2_estrellas = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Vida y final de una estrella según su masa");
    cuerpo.innerHTML = '<div data-f></div><div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { lm: 0 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl;
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -1.2, xmax: 1.85, ymin: 5, ymax: 13, w: 600, h: 230, etx: "log₁₀ (M/M☉)", ety: "log₁₀ vida (años)", etiqueta: "Vida de una estrella en la secuencia principal: t ≈ 10¹⁰ años · (M/M☉)⁻²ʼ⁵" });
    var PM = [{ k: "0.2", t: "Enana roja 0,2" }, { k: "1", t: "Sol 1" }, { k: "5", t: "5" }, { k: "15", t: "15" }, { k: "40", t: "40" }];
    U.fichas(cuerpo.querySelector("[data-f]"), PM, "1", function (k) { st.lm = Math.log10(+k); sl.set(st.lm); pinta(); });
    sl = U.slider(ctl, { et: "M", etq: "Masa de la estrella en masas solares (escala logarítmica)", min: -1.1, max: 1.7, step: 0.01, val: st.lm, on: function (v) { st.lm = v; pinta(); }, fmt: function (v) { var m = Math.pow(10, v); return fmt(m, m < 10 ? 2 : 1) + " M☉"; } });
    function pinta() {
      var m = Math.pow(10, st.lm), d = destino(m), t = vidaAn(m);
      g.limpiar();
      g.rect(-1.2, 5, Math.log10(0.08), 13, { clase: "z-hl" });
      g.rect(Math.log10(8), 5, Math.log10(25), 13, { clase: "z-pen" });
      g.rect(Math.log10(25), 5, 1.85, 13, { clase: "z-ok" });
      g.curva(function (x) { return 10 + (-2.5) * x; }, { clase: "c-pen" });
      g.texto(Math.log10(8) + 0.02, 12.3, "SN + E. n.", { clase: "faint" });
      g.texto(Math.log10(25) + 0.02, 12.3, "SN + A. n.", { clase: "faint" });
      g.vertical(st.lm, { clase: "c-red", dash: "3 4" });
      g.punto(st.lm, Math.max(5.1, Math.min(12.9, 10 - 2.5 * st.lm)), { clase: "c-red", r: 6 });
      lectura.innerHTML =
        lec("Vida en la secuencia principal", m < 0.08 ? "no es una estrella" : t >= 1e9 ? fmt(t / 1e9, 2) + " miles de millones de años" : fmt(t / 1e6, t < 1e7 ? 1 : 0) + " millones de años", "pen") +
        lec("Luminosidad ≈ M³ʼ⁵", num(lumin(m), 3) + " L☉", "") +
        lec("Tipo", d.n, d.clase) +
        lec("Fusión", d.fus, "") +
        lec("Final", d.fin, "red");
      pie.innerHTML = "Cuanta más masa, más presión y temperatura en el núcleo, más deprisa gasta el combustible y <b>menos vive</b>. Los umbrales (8 y 25 M☉) son orientativos y la fórmula es un modelo simple (SN = supernova; E. n. = estrella de neutrones; A. n. = agujero negro).";
    }
    pinta();
  };

  // ============================================================
  // F2_AGUJERO
  // ============================================================
  B.w.f2_agujero = function (host) {
    var cuerpo = B.caja(host, "Calculadora", "Agujeros negros: el radio de Schwarzschild");
    cuerpo.innerHTML = '<div data-f></div><div data-ctl></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { lm: Math.log10(MSOL) }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl;
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 24, xmax: 41, ymin: -3, ymax: 14, w: 600, h: 230, etx: "log₁₀ M (kg)", ety: "log₁₀ Rs (m)", etiqueta: "Radio de Schwarzschild frente a la masa: Rs = 2GM/c²" });
    U.fichas(cuerpo.querySelector("[data-f]"), OBJ.map(function (o) { return { k: o.k, t: o.t }; }), "sol", function (k) { var o = OBJ.filter(function (x) { return x.k === k; })[0]; st.lm = Math.log10(o.m); sl.set(st.lm); pinta(); });
    sl = U.slider(ctl, { et: "M", etq: "Masa del objeto (escala logarítmica)", min: 24, max: 40.2, step: 0.01, val: st.lm, on: function (v) { st.lm = v; pinta(); }, fmt: function (v) { var m = Math.pow(10, v), x = m / MSOL; return (x >= 1e4 ? ci(x, 2) : fmt(x, x < 1 ? 4 : x < 100 ? 2 : 0)) + " M☉"; } });
    function pinta() {
      var m = Math.pow(10, st.lm), r = rs(m), rho = m / (4 / 3 * Math.PI * Math.pow(r, 3));
      g.limpiar();
      g.polilinea([[24, Math.log10(rs(1e24))], [41, Math.log10(rs(1e41))]], { clase: "c-pen" });
      OBJ.forEach(function (o) { g.punto(Math.log10(o.m), Math.log10(rs(o.m)), { clase: "c-faint", r: 3 }); });
      g.punto(st.lm, Math.log10(r), { clase: "c-red", r: 6 });
      lectura.innerHTML =
        lec("Masa", num(m, 3) + " kg  (" + (m / MSOL < 1e-2 || m / MSOL >= 1e4 ? ci(m / MSOL, 2) : fmt(m / MSOL, m / MSOL < 10 ? 3 : 0)) + " M☉)", "pen") +
        lec("Radio de Schwarzschild Rs = 2GM/c²", r < 1 ? num(r * 1000, 3) + " mm" : r < 1e4 ? fmt(r, 0) + " m" : r < 1e9 ? fmt(r / 1000, 1) + " km" : num(r, 2) + " m", "red") +
        lec("Densidad media dentro de Rs", num(rho, 2) + " kg/m³", "") +
        lec("Velocidad de escape en Rs", "c = 3·10⁸ m/s", "ok") +
        lec("Relación Rs / M", fmt(r / m * MSOL / 1000, 3) + " km por cada M☉", "");
      pie.innerHTML = "Si toda la masa cabe dentro de su Rs, ni la luz escapa: es un agujero negro. Rs es <b>proporcional a M</b>; cuanto más masivo, <b>menos denso</b> (el de M87* es menos denso que el agua). El Sol <b>no</b> se convertirá en agujero negro: es muy poco masivo.";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
