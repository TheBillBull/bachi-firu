/* ============================================================
   Bachi para Firu · Física II, tema 5: ondas y sonido (widgets nuevos)
   f2_onda         → onda viajera y(x,t) = A·sen(ωt ∓ kx + φ₀): ecuación, λ, T, v, velocidad de vibración frente a la de propagación
   f2_fase         → diferencia de fase entre dos puntos: Δφ = k·Δx (concordancia / oposición)
   f2_intensidad   → I = P/(4πr²) y nivel de intensidad β = 10·log(I/I₀)
   f2_estacionaria → onda estacionaria por reflexión (extremo fijo o libre): nodos, vientres, y = 2A·sen(kx)·cos(ωt)
   f2_armonicos    → armónicos de una cuerda y de tubos (abierto-abierto, cerrado-abierto): f_n y λ_n
   f2_doppler      → efecto Doppler: frentes de onda, f′ = f·(v + v_o)/(v − v_s)
   Constantes de Madrid: v(sonido) = 340 m/s, I₀ = 1,0·10⁻¹² W/m². Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var PI = Math.PI, VS = 340, I0 = 1e-12;
  function cient(x, d) { return U.cient(x, d == null ? 3 : d); }
  function lec(r, v, c) { return U.lec(r, v, c); }
  function ci(x) { var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return fmt(m, 2) + "·10" + U.sup(e); }
  function f3(x) { return fmt(x, 3); }
  function signo(x) { return x < 0 ? " − " + f3(-x) : " + " + f3(x); }
  function gr(x) { return fmt(x * 180 / PI, 0) + "°"; }

  // ============================================================
  // F2_ONDA: onda viajera con su ecuación
  // ============================================================
  B.w.f2_onda = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Onda viajera: y(x,t) = A·sen(ωt ∓ kx + φ₀)");
    cuerpo.innerHTML = '<div data-sen></div><div class="w-plot" data-gx></div><div class="w-plot" data-gt></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { A: 0.05, lam: 2, T: 1, ph: 0, dir: 1, x0: 1, t: 0 }, sl = {}, an;
    var ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var gx = new B.Plot(cuerpo.querySelector("[data-gx]"), { xmin: 0, xmax: 4, ymin: -0.11, ymax: 0.11, w: 600, h: 240, etx: "x (m)", ety: "y (m)", etiqueta: "Foto de la onda en un instante: y frente a x" });
    var gt = new B.Plot(cuerpo.querySelector("[data-gt]"), { xmin: 0, xmax: 4, ymin: -0.11, ymax: 0.11, w: 600, h: 200, etx: "t (s)", ety: "y (m)", sinY: true, etiqueta: "Vídeo de un solo punto: y frente a t" });
    U.fichas(cuerpo.querySelector("[data-sen]"), [{ k: "1", t: "Avanza hacia +x  (ωt − kx)" }, { k: "-1", t: "Avanza hacia −x  (ωt + kx)" }], "1", function (k) { st.dir = +k; pinta(); });
    sl.A = U.slider(ctl, { et: "Amplitud A", min: 0.01, max: 0.1, step: 0.01, val: st.A, on: function (v) { st.A = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " m"; } });
    sl.lam = U.slider(ctl, { et: "Long. de onda λ", min: 0.5, max: 3.5, step: 0.1, val: st.lam, on: function (v) { st.lam = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    sl.T = U.slider(ctl, { et: "Periodo T", min: 0.5, max: 2.5, step: 0.1, val: st.T, on: function (v) { st.T = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " s"; } });
    sl.ph = U.slider(ctl, { et: "Fase inicial φ₀", min: -180, max: 180, step: 15, val: 0, on: function (v) { st.ph = v * PI / 180; pinta(); }, fmt: function (v) { return fmt(v, 0) + "°"; } });
    sl.x0 = U.slider(ctl, { et: "Punto x₀", min: 0, max: 4, step: 0.1, val: st.x0, on: function (v) { st.x0 = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    sl.t = U.slider(ctl, { et: "Tiempo t", min: 0, max: 10, step: 0.05, val: 0, on: function (v) { st.t = v; if (an) an.t = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " s"; } });
    an = U.animar(ctl, function (t, dt, reinicio) {
      if (reinicio) { st.t = 0; sl.t.set(0); pinta(); return; }
      if (dt) { if (t > 10) { an.t = t = t - 10; } st.t = t; sl.t.set(t); pinta(); }
    }, { auto: true });
    function y(x, t) { var w = 2 * PI / st.T, k = 2 * PI / st.lam; return st.A * Math.sin(w * t - st.dir * k * x + st.ph); }
    function pinta() {
      var w = 2 * PI / st.T, k = 2 * PI / st.lam, v = st.lam / st.T, t = st.t, A = st.A, i, n = 240, pts = [], th = w * t - st.dir * k * st.x0 + st.ph;
      var y0 = A * Math.sin(th), vy = A * w * Math.cos(th);
      gx.limpiar();
      gx.horizontal(0, { clase: "c-faint" });
      gx.segmento(0, A, 4, A, { clase: "c-faint", dash: "3 5" }); gx.segmento(0, -A, 4, -A, { clase: "c-faint", dash: "3 5" });
      for (i = 0; i <= n; i++) pts.push([4 * i / n, y(4 * i / n, t)]);
      gx.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      // cresta y λ: la fase π/2 + 2πm
      var xc = ((st.dir * (w * t + st.ph - PI / 2) / k) % st.lam + st.lam) % st.lam;
      if (xc + st.lam <= 4) {
        gx.segmento(xc, A * 1.18, xc + st.lam, A * 1.18, { clase: "c-ok" }).setAttribute("stroke-width", 2);
        gx.segmento(xc, A * 1.05, xc, A * 1.3, { clase: "c-ok" }); gx.segmento(xc + st.lam, A * 1.05, xc + st.lam, A * 1.3, { clase: "c-ok" });
        gx.texto(xc + st.lam / 2, A * 1.18, "λ", { ancla: "middle", dy: -6, clase: "ok" });
      }
      gx.texto(0.05, A, "+A", { dy: -5, clase: "faint" });
      var vmaxAbs = A * w, esc = 0.055 / Math.max(vmaxAbs, 1e-9);
      gx.punto(st.x0, y0, { r: 6, clase: "c-red" });
      if (Math.abs(vy) > 1e-4) { U.flecha(gx, st.x0, y0, st.x0, y0 + vy * esc, { clase: "c-red", grosor: 3 }); gx.texto(st.x0, y0 + vy * esc, "v vibración", { dx: 8, dy: vy > 0 ? -2 : 10, clase: "red" }); }
      U.flecha(gx, 2.8, -0.095, 2.8 + st.dir * 0.8, -0.095, { clase: "c-ok", grosor: 3 }); gx.texto(2.8 + st.dir * 0.4, -0.095, "v propagación", { ancla: "middle", dy: -8, clase: "ok" });
      // y(t) en x0: ventana de 4 s que acompaña al tiempo
      var t0 = t - 3;
      gt.rango(t0, t0 + 4, -0.11, 0.11); gt.limpiar();
      gt.horizontal(0, { clase: "c-faint" });
      gt.segmento(t0, A, t0 + 4, A, { clase: "c-faint", dash: "3 5" }); gt.segmento(t0, -A, t0 + 4, -A, { clase: "c-faint", dash: "3 5" });
      pts = [];
      for (i = 0; i <= n; i++) { var ti = t0 + 4 * i / n; pts.push([ti, y(st.x0, ti)]); }
      gt.polilinea(pts, { clase: "c-red" }).setAttribute("stroke-width", 3);
      var tc = (PI / 2 - st.ph + st.dir * k * st.x0) / w; tc = tc + Math.ceil((t - 3 - st.T - tc) / st.T) * st.T;
      if (tc + st.T <= t + 0.001 && tc >= t0) {
        gt.segmento(tc, A * 1.18, tc + st.T, A * 1.18, { clase: "c-ok" }).setAttribute("stroke-width", 2);
        gt.segmento(tc, A * 1.05, tc, A * 1.3, { clase: "c-ok" }); gt.segmento(tc + st.T, A * 1.05, tc + st.T, A * 1.3, { clase: "c-ok" });
        gt.texto(tc + st.T / 2, A * 1.18, "T", { ancla: "middle", dy: -6, clase: "ok" });
      }
      gt.punto(t, y0, { r: 6, clase: "c-red" });
      var ec = "y(x,t) = " + f3(A) + "·sen(" + f3(w) + "·t " + (st.dir > 0 ? "−" : "+") + " " + f3(k) + "·x" + signo(st.ph) + ")";
      lectura.innerHTML =
        lec("Ecuación (SI)", ec, "ancho") +
        lec("Amplitud A", fmt(A, 3) + " m", "pen") + lec("Longitud de onda λ = 2π/k", fmt(st.lam, 2) + " m", "ok") +
        lec("Periodo T = 2π/ω · f = 1/T", fmt(st.T, 2) + " s · " + fmt(1 / st.T, 3) + " Hz", "ok") +
        lec("ω = 2πf · k = 2π/λ", f3(w) + " rad/s · " + f3(k) + " rad/m", "pen") +
        lec("v propagación = λ/T = ω/k", fmt(v, 3) + " m/s (constante, hacia " + (st.dir > 0 ? "+x" : "−x") + ")", "ok") +
        lec("v vibración en x₀ ahora", fmt(vy, 3) + " m/s (máx. A·ω = " + fmt(A * w, 3) + " m/s)", "red") +
        lec("y(x₀, t) ahora", fmt(y0, 4) + " m", "red");
      pie.innerHTML = "Arriba, una <b>foto</b> de la onda (mide <b>λ</b>); abajo, el <b>vídeo</b> de un solo punto (mide <b>T</b>). La onda avanza con <b>v = λ/T</b>, constante; el punto rojo sólo sube y baja con una velocidad que varía (<b>máx. A·ω</b>). Con <b>ωt − kx</b> la onda va hacia +x; con <b>ωt + kx</b>, hacia −x. Una φ₀ positiva adelanta la fase: el patrón se desplaza hacia la izquierda en t = 0.";
    }
    pinta();
  };

  // ============================================================
  // F2_FASE: diferencia de fase entre dos puntos
  // ============================================================
  B.w.f2_fase = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Diferencia de fase entre dos puntos de una onda");
    cuerpo.innerHTML = '<div class="w-plot" data-gx></div><div class="w-plot" data-gt></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { lam: 2, x1: 0.5, x2: 1.5, t: 0 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), T = 1;
    var gx = new B.Plot(cuerpo.querySelector("[data-gx]"), { xmin: 0, xmax: 4, ymin: -1.3, ymax: 1.3, w: 600, h: 230, etx: "x (m)", ety: "y (u. a.)", etiqueta: "Onda en un instante con dos puntos marcados" });
    var gt = new B.Plot(cuerpo.querySelector("[data-gt]"), { xmin: 0, xmax: 3, ymin: -1.3, ymax: 1.3, w: 600, h: 200, etx: "t (s)", ety: "y (u. a.)", etiqueta: "Movimiento de cada punto en el tiempo" });
    U.slider(ctl, { et: "Long. de onda λ", min: 0.5, max: 4, step: 0.1, val: st.lam, on: function (v) { st.lam = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    U.slider(ctl, { et: "Punto 1: x₁", min: 0, max: 4, step: 0.05, val: st.x1, on: function (v) { st.x1 = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " m"; } });
    U.slider(ctl, { et: "Punto 2: x₂", min: 0, max: 4, step: 0.05, val: st.x2, on: function (v) { st.x2 = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " m"; } });
    U.slider(ctl, { et: "Tiempo t", min: 0, max: 3, step: 0.05, val: 0, on: function (v) { st.t = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " s"; } });
    function y(x, t) { return Math.sin(2 * PI * (t / T - x / st.lam)); }
    function pinta() {
      var k = 2 * PI / st.lam, dx = Math.abs(st.x2 - st.x1), dphi = k * dx, q = dx / st.lam, i, n = 240, pts = [], pt = [], pu = [];
      gx.limpiar(); gt.limpiar();
      gx.horizontal(0, { clase: "c-faint" }); gt.horizontal(0, { clase: "c-faint" });
      for (i = 0; i <= n; i++) pts.push([4 * i / n, y(4 * i / n, st.t)]);
      gx.polilinea(pts, { clase: "c-pen" }).setAttribute("stroke-width", 3);
      gx.segmento(st.x1, -1.2, st.x1, 1.2, { clase: "c-red", dash: "3 4" }); gx.segmento(st.x2, -1.2, st.x2, 1.2, { clase: "c-ok", dash: "3 4" });
      gx.punto(st.x1, y(st.x1, st.t), { r: 6, clase: "c-red" }); gx.punto(st.x2, y(st.x2, st.t), { r: 6, clase: "c-ok" });
      gx.texto(st.x1, 1.2, "1", { ancla: "middle", dy: 4, clase: "red" }); gx.texto(st.x2, 1.2, "2", { ancla: "middle", dy: 4, clase: "ok" });
      for (i = 0; i <= n; i++) { var ti = 3 * i / n; pt.push([ti, y(st.x1, ti)]); pu.push([ti, y(st.x2, ti)]); }
      gt.polilinea(pt, { clase: "c-red" }).setAttribute("stroke-width", 3); gt.polilinea(pu, { clase: "c-ok" }).setAttribute("stroke-width", 3);
      gt.segmento(st.t, -1.2, st.t, 1.2, { clase: "c-faint", dash: "3 4" });
      gt.punto(st.t, y(st.x1, st.t), { r: 5, clase: "c-red" }); gt.punto(st.t, y(st.x2, st.t), { r: 5, clase: "c-ok" });
      var fr = q - Math.floor(q), rel;
      if (dx < 1e-9) rel = "el mismo punto";
      else if (Math.abs(fr) < 0.015 || Math.abs(fr - 1) < 0.015) rel = "<b>en fase</b> (concordancia): Δx = nλ, Δφ = 2πn";
      else if (Math.abs(fr - 0.5) < 0.015) rel = "<b>en oposición de fase</b>: Δx = (2n+1)·λ/2, Δφ = (2n+1)π";
      else if (Math.abs(fr - 0.25) < 0.015 || Math.abs(fr - 0.75) < 0.015) rel = "<b>en cuadratura</b>: desfase de un cuarto de ciclo (±π/2)";
      else rel = "desfase intermedio";
      lectura.innerHTML =
        lec("Distancia Δx = |x₂ − x₁|", fmt(dx, 2) + " m  (= " + fmt(q, 2) + " λ)", "pen") +
        lec("Δφ = k·Δx = 2π·Δx/λ", f3(dphi) + " rad  (" + fmt(dphi * 180 / PI, 0) + "°)", "ok") +
        lec("Δφ reducido a [0, 2π)", f3(dphi % (2 * PI)) + " rad", "ok") +
        lec("Retraso Δt = Δx/v  (v = λ/T = " + fmt(st.lam / T, 2) + " m/s)", fmt(dx / (st.lam / T), 3) + " s", "red") +
        lec("Relación entre los puntos", rel, "ancho");
      pie.innerHTML = "Se ha fijado T = 1 s. Arriba, los dos puntos en la foto; abajo, cada uno en el tiempo: el punto más alejado de la fuente repite el movimiento del otro <b>con retraso Δt = Δx/v</b>, que equivale a un desfase <b>Δφ = kΔx</b>. Prueba Δx = λ/2 (curvas opuestas) y Δx = λ (curvas iguales).";
    }
    pinta();
  };

  // ============================================================
  // F2_INTENSIDAD: I = P/4πr², β = 10 log(I/I0)
  // ============================================================
  B.w.f2_intensidad = function (host) {
    var cuerpo = B.caja(host, "Pruébalo", "Intensidad y nivel de intensidad de una fuente sonora puntual");
    cuerpo.innerHTML = '<div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { lp: 0.3, r: 2, N: 1 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 50, ymin: 20, ymax: 140, w: 600, h: 300, etx: "distancia r (m)", ety: "β (dB)", etiqueta: "Nivel de intensidad sonora frente a la distancia" });
    U.slider(ctl, { et: "Potencia P", min: -2, max: 2, step: 0.1, val: st.lp, on: function (v) { st.lp = v; pinta(); }, fmt: function (v) { return cient(Math.pow(10, v), 2) + " W"; } });
    U.slider(ctl, { et: "Distancia r", min: 0.5, max: 50, step: 0.5, val: st.r, on: function (v) { st.r = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    U.slider(ctl, { et: "Nº de fuentes", min: 1, max: 10, step: 1, val: 1, on: function (v) { st.N = v; pinta(); }, fmt: function (v) { return fmt(v, 0); } });
    function beta(P, r) { return 10 * Math.log10(P / (4 * PI * r * r) / I0); }
    function pinta() {
      var P = Math.pow(10, st.lp), r = st.r, I = P / (4 * PI * r * r), b = 10 * Math.log10(I / I0), bN = b + 10 * Math.log10(st.N);
      g.limpiar();
      g.horizontal(120, { clase: "c-red", dash: "4 4" }); g.texto(49, 120, "umbral de dolor 120 dB", { ancla: "end", dy: -6, clase: "red" });
      g.horizontal(60, { clase: "c-faint", dash: "3 5" }); g.texto(49, 60, "conversación 60 dB", { ancla: "end", dy: -6, clase: "faint" });
      g.curva(function (x) { return beta(P, Math.max(x, 0.2)); }, { clase: "c-pen", n: 240 }).setAttribute("stroke-width", 3);
      if (st.N > 1) g.curva(function (x) { return beta(P, Math.max(x, 0.2)) + 10 * Math.log10(st.N); }, { clase: "c-ok", n: 240 }).setAttribute("stroke-width", 2);
      g.segmento(r, 20, r, b, { clase: "c-faint", dash: "3 4" }); g.segmento(0, b, r, b, { clase: "c-faint", dash: "3 4" });
      g.punto(r, b, { r: 6, clase: "c-red" });
      var r0 = Math.sqrt(P / (4 * PI * I0)), rd = Math.sqrt(P / (4 * PI * 1));
      lectura.innerHTML =
        lec("Intensidad I = P/(4πr²)", ci(I) + " W/m²", "pen") +
        lec("Nivel β = 10·log(I/I₀)", fmt(b, 1) + " dB", "red") +
        lec("A doble distancia (2r)", ci(I / 4) + " W/m² · " + fmt(b - 10 * Math.log10(4), 1) + " dB  (−6 dB)", "ok") +
        lec("Amplitud relativa a 1 m (∝ 1/r)", fmt(1 / r, 3), "ok") +
        lec(st.N + (st.N === 1 ? " fuente" : " fuentes iguales") + " a esa distancia", fmt(bN, 1) + " dB  (+" + fmt(10 * Math.log10(st.N), 1) + " dB)", "red") +
        lec("Distancia a la que β = 0 dB (umbral)", cient(r0, 3) + " m", "") +
        lec("Distancia a la que β = 120 dB (dolor)", cient(rd, 3) + " m", "");
      pie.innerHTML = "I₀ = 1,0·10⁻¹² W/m² es el umbral de audición. <b>Al doblar la distancia la intensidad baja 4 veces (−6 dB)</b>; al doblar la potencia sube 2 veces (+3 dB); con 10 fuentes iguales, +10 dB. Los decibelios se suman <b>sumando intensidades</b>, nunca dB con dB.";
    }
    pinta();
  };

  // ============================================================
  // F2_ESTACIONARIA: onda estacionaria por reflexión
  // ============================================================
  B.w.f2_estacionaria = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Onda estacionaria: incidente + reflejada");
    cuerpo.innerHTML = '<div data-sen></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { A: 0.04, lam: 2, fijo: 1, t: 0, T: 2, ver: 1 }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -0.1, xmax: 4, ymin: -0.11, ymax: 0.11, w: 600, h: 300, etx: "x (m)", ety: "y (m)", etiqueta: "Onda incidente, reflejada y su suma (onda estacionaria)" });
    U.fichas(cuerpo.querySelector("[data-sen]"), [{ k: "1", t: "Extremo fijo (invierte la onda)" }, { k: "0", t: "Extremo libre (no la invierte)" }], "1", function (k) { st.fijo = +k; pinta(); });
    U.slider(ctl, { et: "Amplitud A", min: 0.01, max: 0.05, step: 0.01, val: st.A, on: function (v) { st.A = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " m"; } });
    U.slider(ctl, { et: "Long. de onda λ", min: 0.5, max: 4, step: 0.1, val: st.lam, on: function (v) { st.lam = v; pinta(); }, fmt: function (v) { return fmt(v, 1) + " m"; } });
    U.animar(ctl, function (t, dt, reinicio) { st.t = t; pinta(); }, { auto: true });
    function pinta() {
      var w = 2 * PI / st.T, k = 2 * PI / st.lam, A = st.A, t = st.t, i, n = 300, a = [], b = [], s = [], env = [], env2 = [];
      for (i = 0; i <= n; i++) {
        var x = 4 * i / n, yi = A * Math.sin(w * t + k * x), yr = st.fijo ? -A * Math.sin(w * t - k * x) : A * Math.sin(w * t - k * x);
        a.push([x, yi]); b.push([x, yr]); s.push([x, yi + yr]);
        var e = st.fijo ? 2 * A * Math.abs(Math.sin(k * x)) : 2 * A * Math.abs(Math.cos(k * x)); env.push([x, e]); env2.push([x, -e]);
      }
      g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      g.polilinea(env, { clase: "c-faint", dash: "4 4" }); g.polilinea(env2, { clase: "c-faint", dash: "4 4" });
      g.polilinea(a, { clase: "c-pen" }); g.polilinea(b, { clase: "c-ok" });
      g.polilinea(s, { clase: "c-red" }).setAttribute("stroke-width", 4);
      g.segmento(0, -0.1, 0, 0.1, { clase: st.fijo ? "c-ink" : "c-faint", dash: st.fijo ? null : "3 4" }).setAttribute("stroke-width", st.fijo ? 5 : 2);
      var nodos = [], vientres = [], d = st.lam / 2, j;
      var x0n = st.fijo ? 0 : st.lam / 4, x0v = st.fijo ? st.lam / 4 : 0;
      for (j = 0; x0n + j * d <= 4.0001; j++) nodos.push(x0n + j * d);
      for (j = 0; x0v + j * d <= 4.0001; j++) vientres.push(x0v + j * d);
      nodos.forEach(function (x) { g.punto(x, 0, { r: 5, clase: "c-ink" }); });
      vientres.forEach(function (x) { g.segmento(x, -2 * A, x, 2 * A, { clase: "c-faint", dash: "2 4" }); });
      var lista = function (v) { return v.slice(0, 5).map(function (x) { return fmt(x, 2); }).join(" · ") + (v.length > 5 ? " …" : "") + " m"; };
      lectura.innerHTML =
        lec("Ecuación de la onda estacionaria", st.fijo ? "y = 2A·sen(kx)·cos(ωt) = " + fmt(2 * A, 2) + "·sen(" + f3(k) + "·x)·cos(" + f3(w) + "·t)" : "y = 2A·cos(kx)·sen(ωt) = " + fmt(2 * A, 2) + "·cos(" + f3(k) + "·x)·sen(" + f3(w) + "·t)", "ancho") +
        lec("Amplitud en los vientres 2A", fmt(2 * A, 3) + " m", "red") +
        lec("Nodos (puntos negros), x =", lista(nodos), "") +
        lec("Vientres (líneas de puntos), x =", lista(vientres), "") +
        lec("Distancia entre nodos (o vientres) consecutivos", fmt(d, 2) + " m = λ/2", "ok") +
        lec("Onda viajera de cada una · v = λ/T", fmt(st.lam / st.T, 2) + " m/s · f = 0,5 Hz (T = 2 s)", "pen");
      pie.innerHTML = "Azul: onda incidente (viaja hacia el extremo, a la izquierda). Verde: onda reflejada. <b>Rojo: su suma</b>, que no avanza: los nodos no se mueven nunca y todos los demás puntos vibran en fase o en oposición, cada uno con su amplitud <b>2A·|sen kx|</b>. Con extremo <b>fijo</b> hay un nodo en la pared; con extremo <b>libre</b>, un vientre.";
    }
    pinta();
  };

  // ============================================================
  // F2_ARMONICOS: cuerdas y tubos
  // ============================================================
  var MODOS = {
    cuerda: { t: "Cuerda, extremos fijos", v: 100, etq: "cuerda de longitud L con los dos extremos fijos", imp: false },
    abierto: { t: "Tubo abierto por los dos extremos", v: 340, etq: "tubo abierto en ambos extremos", imp: false },
    cerrado: { t: "Tubo cerrado por un extremo", v: 340, etq: "tubo cerrado por la izquierda y abierto por la derecha", imp: true }
  };
  B.w.f2_armonicos = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Armónicos de una cuerda y de un tubo");
    cuerpo.innerHTML = '<div data-sen></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { tipo: "cuerda", L: 1, v: 100, m: 1, t: 0 }, sl = {}, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -0.1, xmax: 1.1, ymin: -1.4, ymax: 1.4, w: 600, h: 260, etx: "x (m)", ety: "desplazamiento", etiqueta: "Modo de vibración" });
    U.fichas(cuerpo.querySelector("[data-sen]"), Object.keys(MODOS).map(function (k) { return { k: k, t: MODOS[k].t }; }), "cuerda", function (k) { st.tipo = k; st.v = MODOS[k].v; sl.v.set(st.v); pinta(); });
    sl.L = U.slider(ctl, { et: "Longitud L", min: 0.2, max: 2, step: 0.05, val: st.L, on: function (v) { st.L = v; pinta(); }, fmt: function (v) { return fmt(v, 2) + " m"; } });
    sl.v = U.slider(ctl, { et: "Velocidad v", min: 50, max: 400, step: 10, val: st.v, on: function (v) { st.v = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " m/s"; } });
    sl.m = U.slider(ctl, { et: "Modo (1.º, 2.º …)", min: 1, max: 6, step: 1, val: 1, on: function (v) { st.m = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + "º"; } });
    U.animar(ctl, function (t) { st.t = t; pinta(); }, { auto: true });
    function pinta() {
      var M = MODOS[st.tipo], L = st.L, n = M.imp ? 2 * st.m - 1 : st.m, lam = M.imp ? 4 * L / n : 2 * L / n, f = st.v / lam, f1 = M.imp ? st.v / (4 * L) : st.v / (2 * L);
      var forma = function (x) { return st.tipo === "cuerda" ? Math.sin(n * PI * x / L) : st.tipo === "abierto" ? Math.cos(n * PI * x / L) : Math.sin(n * PI * x / (2 * L)); };
      var c = Math.cos(2 * PI * 0.5 * st.t), i, N = 240, p = [], e1 = [], e2 = [], nodos = [], vientres = [], j;
      g.rango(-0.1 * L, 1.1 * L, -1.4, 1.4); g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      for (i = 0; i <= N; i++) { var x = L * i / N; p.push([x, forma(x) * c]); e1.push([x, forma(x)]); e2.push([x, -forma(x)]); }
      g.polilinea(e1, { clase: "c-faint", dash: "4 4" }); g.polilinea(e2, { clase: "c-faint", dash: "4 4" });
      g.polilinea(p, { clase: "c-pen" }).setAttribute("stroke-width", 4);
      var izqCerrado = st.tipo !== "abierto";
      g.segmento(0, -1.25, 0, 1.25, { clase: izqCerrado ? "c-ink" : "c-faint", dash: izqCerrado ? null : "3 4" }).setAttribute("stroke-width", izqCerrado ? 5 : 2);
      var derCerrado = st.tipo === "cuerda";
      g.segmento(L, -1.25, L, 1.25, { clase: derCerrado ? "c-ink" : "c-faint", dash: derCerrado ? null : "3 4" }).setAttribute("stroke-width", derCerrado ? 5 : 2);
      if (st.tipo === "cuerda") { for (j = 0; j <= n; j++) nodos.push(j * L / n); for (j = 0; j < n; j++) vientres.push((2 * j + 1) * L / (2 * n)); }
      else if (st.tipo === "abierto") { for (j = 0; j < n; j++) nodos.push((2 * j + 1) * L / (2 * n)); for (j = 0; j <= n; j++) vientres.push(j * L / n); }
      else { for (j = 0; 2 * j * L / n <= L + 1e-9; j++) nodos.push(2 * j * L / n); for (j = 0; (2 * j + 1) * L / n <= L + 1e-9; j++) vientres.push((2 * j + 1) * L / n); }
      nodos.forEach(function (x) { g.punto(x, 0, { r: 5, clase: "c-ink" }); });
      var fl = [], q;
      for (q = 1; q <= 4; q++) fl.push(fmt(M.imp ? (2 * q - 1) * f1 : q * f1, 1));
      lectura.innerHTML =
        lec("Armónico n.º", fmt(n, 0) + (M.imp ? "  (solo impares: 1, 3, 5 …)" : "  (todos: 1, 2, 3 …)"), "pen") +
        lec("Long. de onda λ", fmt(lam, 3) + " m  = " + (M.imp ? "4L/" + n : "2L/" + n), "ok") +
        lec("Frecuencia f = v/λ", fmt(f, 1) + " Hz  = " + n + "·f₁", "red") +
        lec("Fundamental f₁", fmt(f1, 2) + " Hz  = v/(" + (M.imp ? "4L" : "2L") + ")", "pen") +
        lec("Nodos (puntos negros): " + nodos.length + " · vientres: " + vientres.length, "L = " + (M.imp ? n + "·λ/4" : n + "·λ/2") + " = " + fmt(L, 2) + " m", "") +
        lec("Cuatro primeras frecuencias permitidas", fl.join(" · ") + " Hz", "ancho");
      pie.innerHTML = "<b>Cuerda fija y tubo abierto</b>: L = n·λ/2, f<sub>n</sub> = n·v/(2L), todos los armónicos. <b>Tubo cerrado por un extremo</b>: nodo en el cerrado y vientre en el abierto, L = (2n−1)·λ/4, f<sub>n</sub> = (2n−1)·v/(4L): sólo impares y una octava más grave que el abierto de la misma longitud. Los puntos negros son nodos de desplazamiento.";
    }
    pinta();
  };

  // ============================================================
  // F2_DOPPLER: efecto Doppler con frentes de onda
  // ============================================================
  B.w.f2_doppler = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Efecto Doppler: frentes de onda y frecuencia percibida");
    cuerpo.innerHTML = '<div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { f: 500, vs: 100, vo: 0, t: 4 }, sl = {}, an, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -9, xmax: 9, ymin: -3.2, ymax: 3.2, w: 600, h: 230, limpio: true, etiqueta: "Frentes de onda emitidos por una fuente en movimiento" });
    sl.f = U.slider(ctl, { et: "Frecuencia f", min: 200, max: 1000, step: 10, val: st.f, on: function (v) { st.f = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " Hz"; } });
    sl.vs = U.slider(ctl, { et: "Fuente v<sub>s</sub>", etq: "Velocidad de la fuente", min: -200, max: 200, step: 10, val: st.vs, on: function (v) { st.vs = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " m/s"; } });
    sl.vo = U.slider(ctl, { et: "Observ. v<sub>o</sub>", etq: "Velocidad del observador", min: -100, max: 100, step: 10, val: st.vo, on: function (v) { st.vo = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " m/s"; } });
    an = U.animar(ctl, function (t, dt, reinicio) { if (t > 8) { an.t = t = t - 8; } st.t = t; pinta(); }, { auto: true });
    function pinta() {
      var u = st.vs / VS, uo = st.vo / VS, t = st.t, tau = 0.9, xc = -4, xo = 6;
      var xs = function (te) { return xc + u * (te - 4); };
      var k0 = Math.ceil((t - 11) / tau), k;
      g.limpiar();
      g.horizontal(0, { clase: "c-faint", dash: "2 6" });
      for (k = k0; k * tau < t; k++) {
        var te = k * tau, r = t - te;
        if (r > 0.05) g.arco(xs(te), 0, r, 0, 360, { clase: "c-pen" });
      }
      var xso = xs(t), xob = xo - uo * (t - 4);
      g.punto(xso, 0, { r: 8, clase: "c-red" }); g.texto(xso, 0, "fuente", { ancla: "middle", dy: 26, clase: "red" });
      g.punto(xob, 0, { r: 8, clase: "c-ok" }); g.texto(xob, 0, "observador", { ancla: "middle", dy: 26, clase: "ok" });
      if (Math.abs(u) > 0.01) U.flecha(g, xso, 0.9, xso + u * 4, 0.9, { clase: "c-red", grosor: 3 });
      if (Math.abs(uo) > 0.01) U.flecha(g, xob, 0.9, xob - uo * 4, 0.9, { clase: "c-ok", grosor: 3 });
      var fp = st.f * (VS + st.vo) / (VS - st.vs), lamD = (VS - st.vs) / st.f, lamT = (VS + st.vs) / st.f;
      var txt = Math.abs(fp - st.f) < 0.5 ? "igual que la emitida (sin movimiento relativo)" : fp > st.f ? "más <b>aguda</b> (se acercan)" : "más <b>grave</b> (se alejan)";
      lectura.innerHTML =
        lec("f′ = f·(v + v<sub>o</sub>)/(v − v<sub>s</sub>)", fmt(fp, 1) + " Hz  (v = 340 m/s)", "red") +
        lec("Variación respecto a la emitida", fmt(fp - st.f, 1) + " Hz · se oye " + txt, "ok") +
        lec("λ delante de la fuente · detrás", fmt(lamD, 3) + " m · " + fmt(lamT, 3) + " m  (λ = " + fmt(VS / st.f, 3) + " m en reposo)", "pen") +
        lec("v<sub>s</sub> / v (Mach)", fmt(Math.abs(st.vs) / VS, 2), "");
      pie.innerHTML = "<b>Convenio de signos:</b> v<sub>s</sub> &gt; 0 si la fuente se acerca al observador, v<sub>o</sub> &gt; 0 si el observador se acerca a la fuente (acercarse = más agudo). Cada circunferencia es un frente emitido en un instante, con centro en el punto donde estaba la fuente entonces. Delante de la fuente se <b>amontonan</b> (λ menor, f′ mayor); detrás se <b>separan</b>. Si el que se mueve es el observador, la longitud de onda no cambia, pero recibe los frentes más o menos deprisa. La velocidad del sonido <b>v depende del medio</b>, no del movimiento de la fuente.";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
