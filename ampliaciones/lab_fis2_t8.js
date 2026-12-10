/* ============================================================
   Bachi para Firu · Física II, tema 8: relatividad especial (widgets nuevos)
   f2_gamma    → factor de Lorentz γ(v/c): curva, ejemplos reales (avión, GPS, electrón, muón, protón del LHC)
   f2_relojes  → dilatación del tiempo y contracción de la longitud: tiempo propio / medido, longitud propia / medida
   f2_energia  → energía relativista: E₀ = mc², E_c = (γ−1)mc², E = γmc², pc; comparación con ½mv²
   Constantes de Madrid: c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C; mₑ = 9,1·10⁻³¹ kg; m_p = 1,67·10⁻²⁷ kg. Sin estilos nuevos.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var C = 3e8, QE = 1.6e-19, ME = 9.1e-31, MP = 1.67e-27;
  function lec(r, v, c) { return U.lec(r, v, c); }
  function gam(b) { return 1 / Math.sqrt(1 - b * b); }
  function ci(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return fmt(m, d == null ? 2 : d) + "·10" + U.sup(e); }
  function num(x, d) { var a = Math.abs(x); return (a !== 0 && (a >= 1e5 || a < 1e-2)) ? ci(x, d == null ? 2 : d) : fmt(x, d == null ? 3 : d); }

  // ============================================================
  // F2_GAMMA
  // ============================================================
  B.w.f2_gamma = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Factor de Lorentz γ: ¿cuándo importa la relatividad?");
    cuerpo.innerHTML = '<div data-f></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { b: 0.6 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl;
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 1, ymin: 0.8, ymax: 8, w: 600, h: 260, etx: "v/c", ety: "γ", etiqueta: "γ en función de v/c" });
    var PRE = [
      { k: "avion", t: "Avión (250 m/s)", b: 250 / C }, { k: "gps", t: "Satélite GPS (3,9 km/s)", b: 3900 / C },
      { k: "e06", t: "Electrón a 0,6c", b: 0.6 }, { k: "mu", t: "Muón a 0,998c", b: 0.998 },
      { k: "lhc", t: "Protón del LHC", b: 0.999999991 }
    ];
    U.fichas(cuerpo.querySelector("[data-f]"), PRE.map(function (p) { return { k: p.k, t: p.t }; }), "e06", function (k) {
      var p = PRE.filter(function (q) { return q.k === k; })[0]; st.b = p.b; sl.set(Math.min(p.b, 0.999)); pinta();
    });
    sl = U.slider(ctl, { et: "Velocidad v/c", min: 0, max: 0.999, step: 0.001, val: st.b, on: function (v) { st.b = v; pinta(); }, fmt: function (v) { return fmt(v, 3) + " c"; } });
    function pinta() {
      var b = st.b, G = gam(b), v = b * C;
      if (!isFinite(G)) G = 1e12;
      g.limpiar();
      g.horizontal(1, { clase: "c-faint", dash: "3 5" });
      g.curva(function (x) { return gam(x); }, { clase: "c-pen", x0: 0, x1: 0.992 });
      g.punto(Math.min(b, 0.999), Math.min(G, 7.9), { r: 7, clase: "c-red" });
      g.texto(Math.min(b, 0.999), Math.min(G, 7.9), "γ = " + (G < 1000 ? fmt(G, 2) : ci(G, 1)), { dx: b > 0.6 ? -10 : 10, ancla: b > 0.6 ? "end" : "start", dy: -10, clase: "red" });
      var efecto = G - 1, nota;
      if (efecto < 1e-6) nota = "la relatividad no se nota: γ − 1 = " + ci(efecto, 1) + " (se ve solo con relojes atómicos)";
      else if (efecto < 0.01) nota = "efecto de menos del 1 %: pequeño, pero medible";
      else if (efecto < 0.2) nota = "ya hay que usar la relatividad (efecto de " + fmt(efecto * 100, 0) + " %)";
      else nota = "régimen relativista: el efecto es enorme";
      lectura.innerHTML =
        lec("v", num(v, 3) + " m/s", "pen") +
        lec("γ = 1/√(1 − v²/c²)", G < 1e5 ? fmt(G, G < 1.001 ? 6 : 3) : ci(G, 2), "red") +
        lec("1 s propio visto desde fuera", G < 1e5 ? fmt(G, G < 1.001 ? 6 : 3) + " s" : ci(G, 2) + " s", "") +
        lec("1 m propio visto desde fuera", fmt(1 / G, 1 / G > 0.999 ? 6 : 3) + " m", "") +
        lec("¿Importa?", nota, "ok");
      pie.innerHTML = "<b>γ ≥ 1 siempre.</b> Para v ≪ c, γ ≈ 1 + v²/(2c²): por eso la mecánica de Newton funciona en la vida diaria. γ crece sin límite al acercarse a c, y por eso ningún cuerpo con masa llega a c. (Valores del avión y del GPS: aproximación de γ − 1 con v²/2c².)";
    }
    pinta();
  };

  // ============================================================
  // F2_RELOJES
  // ============================================================
  B.w.f2_relojes = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Relojes que se atrasan y reglas que se encogen");
    cuerpo.innerHTML = '<div data-f></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { b: 0.8, t0: 10, L0: 100 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sb;
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 100, ymin: 0, ymax: 4, w: 600, h: 230, limpio: true, etiqueta: "Tiempo y longitud: propios frente a medidos desde fuera" });
    U.fichas(cuerpo.querySelector("[data-f]"), [{ k: "0.6", t: "v = 0,6c" }, { k: "0.8", t: "v = 0,8c" }, { k: "0.9", t: "v = 0,9c" }, { k: "0.99", t: "v = 0,99c" }], "0.8", function (k) { st.b = +k; sb.set(st.b); pinta(); });
    sb = U.slider(ctl, { et: "Velocidad v/c", min: 0, max: 0.99, step: 0.01, val: st.b, on: function (v) { st.b = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " c"; } });
    U.slider(ctl, { et: "Tiempo propio Δt₀", min: 1, max: 20, step: 1, val: st.t0, on: function (v) { st.t0 = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " s"; } });
    U.slider(ctl, { et: "Longitud propia L₀", min: 10, max: 100, step: 10, val: st.L0, on: function (v) { st.L0 = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " m"; } });
    function pinta() {
      var G = gam(st.b), dt = G * st.t0, L = st.L0 / G, k = 100 / (Math.max(dt, 20) * 1.0);
      var kt = 96 / Math.max(dt, 20), kl = 96 / 100;
      g.limpiar();
      g.rect(0, 3.2, st.t0 * kt, 3.8, { clase: "z-ok" }); g.texto(2, 3.5, "Δt₀ = " + fmt(st.t0, 0) + " s  (propio: el reloj va contigo)", { clase: "ok", dy: -2 });
      g.rect(0, 2.3, dt * kt, 2.9, { clase: "z-pen" }); g.texto(2, 2.6, "Δt = " + fmt(dt, 2) + " s  (lo que mide quien te ve pasar)", { clase: "pen", dy: -2 });
      g.rect(0, 1.2, st.L0 * kl, 1.8, { clase: "z-ok" }); g.texto(2, 1.5, "L₀ = " + fmt(st.L0, 0) + " m  (propia: en reposo)", { clase: "ok", dy: -2 });
      g.rect(0, 0.3, L * kl, 0.9, { clase: "z-pen" }); g.texto(2, 0.6, "L = " + fmt(L, 2) + " m  (en movimiento, medida desde fuera)", { clase: "pen", dy: -2 });
      lectura.innerHTML =
        lec("γ", fmt(G, 3), "red") +
        lec("Δt = γ·Δt₀", fmt(dt, 2) + " s", "pen") +
        lec("L = L₀/γ", fmt(L, 2) + " m", "pen") +
        lec("Quién mide el tiempo propio", "el que ve los dos sucesos en el mismo lugar", "ok");
      pie.innerHTML = "El tiempo <b>propio</b> es el más corto posible y la longitud <b>propia</b> la más larga. Δt = γ·Δt₀ se aplica sobre el reloj que se mueve respecto a ti; la contracción solo ocurre a lo largo de la dirección del movimiento.";
    }
    pinta();
  };

  // ============================================================
  // F2_ENERGIA
  // ============================================================
  B.w.f2_energia = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Energía relativista: E₀, E_c, E y pc");
    cuerpo.innerHTML = '<div data-f></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var P = { e: { m: ME, n: "electrón" }, p: { m: MP, n: "protón" } };
    var st = { b: 0.6, k: "e" }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 1, ymin: 0, ymax: 4, w: 600, h: 250, etx: "v/c", ety: "E_c / E₀", etiqueta: "Energía cinética en unidades de la energía en reposo" });
    U.fichas(cuerpo.querySelector("[data-f]"), [{ k: "e", t: "Electrón" }, { k: "p", t: "Protón" }], "e", function (k) { st.k = k; pinta(); });
    U.slider(ctl, { et: "Velocidad v/c", min: 0, max: 0.99, step: 0.01, val: st.b, on: function (v) { st.b = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " c"; } });
    function pinta() {
      var m = P[st.k].m, b = st.b, G = gam(b), E0 = m * C * C, Ec = (G - 1) * E0, Ecl = 0.5 * m * b * b * C * C, Et = G * E0, pc = G * b * E0;
      var MeV = QE * 1e6;
      g.limpiar();
      g.curva(function (x) { return 0.5 * x * x; }, { clase: "c-faint", x0: 0, x1: 0.99 });
      g.curva(function (x) { return gam(x) - 1; }, { clase: "c-pen", x0: 0, x1: 0.97 });
      g.punto(b, G - 1 > 3.9 ? 3.9 : G - 1, { r: 7, clase: "c-red" });
      g.texto(0.05, 0.12 * 4, "gris: ½mv² (clásica)", { clase: "faint" });
      g.texto(0.05, 0.22 * 4, "azul: (γ − 1)·mc² (relativista)", { clase: "pen" });
      var err = b === 0 ? 0 : (Ec - Ecl) / Ec * 100;
      lectura.innerHTML =
        lec("E₀ = mc² (" + P[st.k].n + ")", fmt(E0 / MeV, 3) + " MeV = " + ci(E0, 3) + " J", "") +
        lec("γ", fmt(G, 4), "red") +
        lec("E_c = (γ − 1)mc²", fmt(Ec / MeV, 4) + " MeV", "pen") +
        lec("E = γmc²", fmt(Et / MeV, 4) + " MeV", "pen") +
        lec("pc = γ·mv·c", fmt(pc / MeV, 4) + " MeV", "ok") +
        lec("½mv² (clásica) · error", fmt(Ecl / MeV, 4) + " MeV · " + fmt(err, 1) + " %", "");
      pie.innerHTML = "Comprueba <b>E² = (pc)² + (mc²)²</b>: con estos valores, " + fmt(Et / MeV, 3) + "² = " + fmt(pc / MeV, 3) + "² + " + fmt(E0 / MeV, 3) + "². A velocidades bajas la curva azul se pega a la gris; cerca de c la energía necesaria se dispara.";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
