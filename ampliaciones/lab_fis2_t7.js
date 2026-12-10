/* ============================================================
   Bachi para Firu · Física II, tema 7: óptica geométrica (widgets nuevos)
   f2_snell     → reflexión y refracción (ley de Snell), ángulo límite y reflexión total
   f2_lamina    → lámina de caras paralelas: ángulo refractado y desplazamiento lateral
   f2_dioptrio  → dioptrio plano y esférico (n′/s′ − n/s = (n′ − n)/R) con trazado de rayos
   f2_lente     → trazador de rayos de una lente delgada (1/s′ − 1/s = 1/f′), objeto arrastrable
   f2_espejo    → trazador de rayos de un espejo plano o esférico (1/s′ + 1/s = 1/f), objeto arrastrable
   f2_ojo       → ojo reducido: acomodación, miopía, hipermetropía y lente correctora
   Criterio de signos: normas DIN (luz de izquierda a derecha, origen en el elemento, distancias en cm).
   Constantes: c = 3·10⁸ m/s; ojo reducido: potencia relajada 1000/17 D, acomodación máx. 4 D.
   Sin estilos nuevos en estilos.css.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var PI = Math.PI, RAD = PI / 180;
  var PREL = 1000 / 17, ACOM = 4;       // ojo reducido: potencia relajada (D) y acomodación máxima (D)
  function lec(r, v, c) { return U.lec(r, v, c); }
  function f1(x) { return fmt(x, 1); }
  function f2(x) { return fmt(x, 2); }
  function sg(x, d) { return (x > 0 ? "+" : x < 0 ? "−" : "") + fmt(Math.abs(x), d == null ? 1 : d); }   // número con signo explícito (criterio DIN)
  function deg(x) { return fmt(x / RAD, 1) + "°"; }

  // recorta el segmento al marco del dibujo (Liang-Barsky) y lo dibuja
  function seg(g, x1, y1, x2, y2, o) {
    var c = g.c, dx = x2 - x1, dy = y2 - y1, t0 = 0, t1 = 1, p = [-dx, dx, -dy, dy], q = [x1 - c.xmin, c.xmax - x1, y1 - c.ymin, c.ymax - y1], i;
    for (i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return null; }
      else { var r = q[i] / p[i]; if (p[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; } }
    }
    if (t1 <= t0) return null;
    return g.segmento(x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy, o);
  }
  function grosor(e, w) { if (e) e.setAttribute("stroke-width", w); return e; }
  function flecha(g, x, y0, y1, clase, punteada) {
    var c = g.c, yy = Math.max(c.ymin * 0.96, Math.min(c.ymax * 0.96, y1));
    var l = U.flecha(g, x, y0, x, yy, { clase: clase, grosor: 4 });
    if (punteada) l.setAttribute("stroke-dasharray", "5 4");
    return l;
  }

  // ============================================================
  // F2_SNELL: reflexión y refracción
  // ============================================================
  B.w.f2_snell = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Reflexión y refracción: ley de Snell");
    cuerpo.innerHTML = '<div data-pre></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { n1: 1, n2: 1.5, th: 40 }, sl = {};
    var ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { w: 600, h: 300, xmin: -2.4, xmax: 2.4, ymin: -1.2, ymax: 1.2, sinEjes: true, etiqueta: "Rayo incidente, reflejado y refractado en la superficie entre dos medios" });
    var PRE = {
      av: { t: "aire → vidrio", a: 1, b: 1.5 }, aa: { t: "aire → agua", a: 1, b: 1.33 },
      wa: { t: "agua → aire", a: 1.33, b: 1 }, va: { t: "vidrio → aire", a: 1.5, b: 1 }, vd: { t: "vidrio → diamante", a: 1.5, b: 2.42 }
    };
    U.fichas(cuerpo.querySelector("[data-pre]"), Object.keys(PRE).map(function (k) { return { k: k, t: PRE[k].t }; }), "av", function (k) {
      st.n1 = PRE[k].a; st.n2 = PRE[k].b; sl.n1.set(st.n1); sl.n2.set(st.n2); pinta();
    });
    sl.n1 = U.slider(ctl, { et: "Índice n₁ (arriba)", min: 1, max: 2.5, step: 0.01, val: st.n1, on: function (v) { st.n1 = v; pinta(); }, fmt: function (v) { return f2(v); } });
    sl.n2 = U.slider(ctl, { et: "Índice n₂ (abajo)", min: 1, max: 2.5, step: 0.01, val: st.n2, on: function (v) { st.n2 = v; pinta(); }, fmt: function (v) { return f2(v); } });
    sl.th = U.slider(ctl, { et: "Ángulo de incidencia θ₁", min: 0, max: 89, step: 1, val: st.th, on: function (v) { st.th = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + "°"; } });
    function pinta() {
      var t1 = st.th * RAD, s2 = st.n1 * Math.sin(t1) / st.n2, total = s2 > 1 + 1e-12, t2 = total ? null : Math.asin(Math.min(1, s2)), L = 1.1;
      var lim = st.n1 > st.n2 ? Math.asin(st.n2 / st.n1) : null;
      g.limpiar();
      g.rect(-2.4, -1.2, 2.4, 0, { clase: "z-pen" });
      g.segmento(-2.4, 0, 2.4, 0, { clase: "c-ink" });
      g.segmento(0, -1.1, 0, 1.1, { clase: "c-faint", dash: "4 4" });
      g.texto(2.35, 0.1, "n₁ = " + f2(st.n1), { ancla: "end", clase: "faint" });
      g.texto(2.35, -0.18, "n₂ = " + f2(st.n2), { ancla: "end", clase: "faint" });
      grosor(g.segmento(-L * Math.sin(t1), L * Math.cos(t1), 0, 0, { clase: "c-pen" }), 3.5);
      grosor(g.segmento(0, 0, L * Math.sin(t1), L * Math.cos(t1), { clase: total ? "c-red" : "c-faint", dash: total ? null : "6 4" }), total ? 3.5 : 2);
      if (!total) grosor(g.segmento(0, 0, L * Math.sin(t2), -L * Math.cos(t2), { clase: "c-ok" }), 3.5);
      g.texto(-0.1, 0.62, "θ₁", { ancla: "end", clase: "pen" });
      if (!total) g.texto(0.1, -0.62, "θ₂", { clase: "ok" });
      g.texto(0.1, 0.62, "θ₁′", { clase: "faint" });
      var sentido = total ? "no hay rayo refractado" : (st.n2 > st.n1 ? "se acerca a la normal (θ₂ < θ₁)" : st.n2 < st.n1 ? "se aleja de la normal (θ₂ > θ₁)" : "no se desvía");
      lectura.innerHTML =
        lec("Velocidades v = c/n", f2(3 / st.n1) + " y " + f2(3 / st.n2) + " ·10⁸ m/s", "pen") +
        lec("n₁·sen θ₁", fmt(st.n1 * Math.sin(t1), 3), "pen") +
        lec("Reflejado θ₁′ = θ₁", deg(t1), "faint") +
        lec("Refractado θ₂ (n₁ sen θ₁ = n₂ sen θ₂)", total ? "no existe" : deg(t2), total ? "red" : "ok") +
        lec("Ángulo límite θ_L = arcsen(n₂/n₁)", lim == null ? "no existe (n₁ ≤ n₂)" : deg(lim), "") +
        lec("Qué ocurre", total ? "REFLEXIÓN TOTAL: toda la luz se refleja" : sentido, total ? "red" : "ok");
      pie.innerHTML = "Los ángulos se miden <b>respecto a la normal</b> (línea discontinua), nunca respecto a la superficie. El rayo reflejado (gris) siempre existe y cumple θ₁′ = θ₁; el refractado (verde) solo si n₁·sen θ₁ ≤ n₂. Prueba «vidrio → aire» y sube el ángulo por encima de 41,8°.";
    }
    pinta();
  };

  // ============================================================
  // F2_LAMINA: lámina de caras paralelas
  // ============================================================
  B.w.f2_lamina = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Lámina de caras paralelas: el rayo sale paralelo, pero desplazado");
    cuerpo.innerHTML = '<div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { n: 1.5, e: 4, th: 45 };
    var ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { w: 600, h: 300, xmin: -9, xmax: 9, ymin: -8.5, ymax: 3.5, sinEjes: true, etiqueta: "Rayo que atraviesa una lámina de caras paralelas en el aire" });
    U.slider(ctl, { et: "Índice de la lámina n", min: 1.1, max: 2.4, step: 0.01, val: st.n, on: function (v) { st.n = v; pinta(); }, fmt: function (v) { return f2(v); } });
    U.slider(ctl, { et: "Espesor e", min: 1, max: 6, step: 0.5, val: st.e, on: function (v) { st.e = v; pinta(); }, fmt: function (v) { return f1(v) + " cm"; } });
    U.slider(ctl, { et: "Ángulo de incidencia θ₁", min: 0, max: 80, step: 1, val: st.th, on: function (v) { st.th = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + "°"; } });
    function pinta() {
      var t1 = st.th * RAD, t2 = Math.asin(Math.sin(t1) / st.n), e = st.e, d = e * Math.sin(t1 - t2) / Math.cos(t2), xe = e * Math.tan(t2), xo = e * Math.tan(t1);
      g.limpiar();
      g.rect(-9, -e, 9, 0, { clase: "z-pen" });
      g.segmento(-9, 0, 9, 0, { clase: "c-ink" }); g.segmento(-9, -e, 9, -e, { clase: "c-ink" });
      g.segmento(0, -e - 1.5, 0, 1.5, { clase: "c-faint", dash: "4 4" });
      g.segmento(xe, -e - 1.5, xe, 1.5 - e, { clase: "c-faint", dash: "4 4" });
      var a = 3.2, b = 4;
      grosor(g.segmento(-a * Math.sin(t1), a * Math.cos(t1), 0, 0, { clase: "c-pen" }), 3.5);
      grosor(g.segmento(0, 0, xe, -e, { clase: "c-ok" }), 3.5);
      grosor(g.segmento(xe, -e, xe + b * Math.sin(t1), -e - b * Math.cos(t1), { clase: "c-pen" }), 3.5);
      g.segmento(0, 0, xo + b * Math.sin(t1), -e - b * Math.cos(t1) + (xe - xo) * 0, { clase: "c-faint", dash: "5 5" });
      g.punto(xo, -e, { r: 4, clase: "c-faint" }); g.punto(xe, -e, { r: 4, clase: "c-red" });
      g.texto(-0.3, 1.3, "θ₁", { ancla: "end", clase: "pen" }); g.texto(0.2, -1.4, "θ₂", { clase: "ok" });
      g.texto(8.8, -e / 2, "n = " + f2(st.n), { ancla: "end", clase: "faint" });
      lectura.innerHTML =
        lec("θ₂ (sen θ₂ = sen θ₁ / n)", deg(t2), "ok") +
        lec("Ángulo de salida", deg(t1) + " (igual que θ₁: rayo paralelo)", "pen") +
        lec("Camino dentro de la lámina e/cos θ₂", f2(e / Math.cos(t2)) + " cm", "") +
        lec("Desplazamiento d = e·sen(θ₁ − θ₂)/cos θ₂", f2(d) + " cm", "red") +
        lec("Reflexión total en la 2.ª cara", "imposible: el ángulo allí es θ₂ < θ_L", "");
      pie.innerHTML = "La lámina <b>no cambia la dirección</b> del rayo (sale paralelo al incidente), solo lo <b>desplaza</b> lateralmente la distancia d (entre la línea discontinua y el rayo de salida). Con incidencia normal (0°) no hay desplazamiento.";
    }
    pinta();
  };

  // ============================================================
  // Trazado de rayos: lente, espejo y dioptrio (óptica paraxial, normas DIN)
  // ============================================================
  var XM = 64, YM = 16;
  function plotTraza(cuerpo, etq) {
    return new B.Plot(cuerpo.querySelector(".w-plot"), { w: 640, h: 320, xmin: -XM, xmax: XM, ymin: -YM, ymax: YM, etx: "x (cm)", ety: "y (cm)", etiqueta: etq });
  }
  // dibuja los rayos: cada rayo parte de la punta del objeto, llega al elemento (x = 0) a la altura h y sale hacia la punta de la imagen
  function rayos(g, o) {
    var cls = ["c-red", "c-pen", "c-hl"], i, h, m, ext = o.espejo ? -XM : XM;
    for (i = 0; i < o.hits.length; i++) {
      h = o.hits[i]; if (h == null) continue;
      grosor(seg(g, o.s, o.y, 0, h, { clase: cls[i] }), 2.4);
      if (o.inf) { m = o.mInf; grosor(seg(g, 0, h, ext, h + m * ext, { clase: cls[i] }), 2.4); continue; }
      m = (o.yp - h) / o.sp;                      // pendiente del rayo saliente: pasa por (0, h) y por la punta de la imagen
      var visibleReal = o.espejo ? o.sp < 0 : o.sp > 0;
      if (visibleReal) {
        grosor(seg(g, 0, h, o.sp, o.yp, { clase: cls[i] }), 2.4);
        seg(g, o.sp, o.yp, ext, h + m * ext, { clase: cls[i], dash: "2 5" });
      } else {
        grosor(seg(g, 0, h, ext, h + m * ext, { clase: cls[i] }), 2.4);
        seg(g, 0, h, o.sp, o.yp, { clase: cls[i], dash: "5 4" });
      }
    }
  }
  function clasifica(real, ML) {
    var tam = Math.abs(Math.abs(ML) - 1) < 0.005 ? "igual" : Math.abs(ML) > 1 ? "mayor" : "menor";
    return (real ? "real" : "virtual") + " · " + (ML < 0 ? "invertida" : "derecha") + " · " + tam;
  }

  function trazador(host, modo) {
    var esp = modo === "espejo";
    var cuerpo = B.caja(host, "Simulador", esp ? "Trazador de rayos: espejo plano y esférico" : "Trazador de rayos: lente delgada");
    cuerpo.innerHTML = '<div data-tipo></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = esp ? { tipo: "conc", F: 10, d: 30, y: 3 } : { tipo: "conv", F: 10, d: 30, y: 3 }, sl = {};
    var ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = plotTraza(cuerpo, esp ? "Objeto, espejo, rayos notables e imagen" : "Objeto, lente, rayos notables e imagen");
    var tipos = esp ? [{ k: "conc", t: "Cóncavo (f < 0)" }, { k: "conv", t: "Convexo (f > 0)" }, { k: "plano", t: "Plano" }] : [{ k: "conv", t: "Convergente (f′ > 0)" }, { k: "div", t: "Divergente (f′ < 0)" }];
    U.fichas(cuerpo.querySelector("[data-tipo]"), tipos, st.tipo, function (k) { st.tipo = k; if (sl.F) sl.F.input.disabled = k === "plano"; pinta(); });
    sl.d = U.slider(ctl, { et: "Distancia del objeto |s|", min: 2, max: 60, step: 1, val: st.d, on: function (v) { st.d = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " cm"; } });
    sl.F = U.slider(ctl, { et: esp ? "Distancia focal |f|" : "Distancia focal |f′|", min: 5, max: 30, step: 1, val: st.F, on: function (v) { st.F = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " cm"; } });
    var asa = g.punto(-st.d, st.y, { r: 9, clase: "c-red", capa: "top" });
    g.arrastrar(asa, function (x) { st.d = Math.max(2, Math.min(60, Math.round(-x))); sl.d.set(st.d); pinta(); }, { get: function () { return -st.d; }, paso: 1, etiqueta: "Posición del objeto (arrastra o usa las flechas)" });

    function pinta() {
      var y = st.y, s = -st.d, F = st.F, plano = st.tipo === "plano", f, invf, den, sp, inf, ML, yp, hits, mInf = 0, real, real0;
      if (esp) { f = plano ? Infinity : (st.tipo === "conc" ? -F : F); invf = plano ? 0 : 1 / f; den = invf - 1 / s; }
      else { f = st.tipo === "conv" ? F : -F; invf = 1 / f; den = invf + 1 / s; }
      inf = Math.abs(den) < 1e-9;
      sp = inf ? Infinity : 1 / den;
      ML = inf ? Infinity : (esp ? -sp / s : sp / s);
      yp = ML * y;
      real = esp ? sp < 0 : sp > 0;
      g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      // elemento óptico
      if (esp) {
        var Rr = plano ? Infinity : 2 * f, pts = [], yy;
        for (yy = -14; yy <= 14; yy += 1) pts.push([plano ? 0 : yy * yy / (2 * Rr), yy]);
        grosor(g.polilinea(pts, { clase: "c-ink" }), 4);
        for (yy = -13; yy <= 13; yy += 2.6) g.segmento(plano ? 0 : yy * yy / (2 * Rr), yy, (plano ? 0 : yy * yy / (2 * Rr)) + 2.6, yy - 1.6, { clase: "c-faint" });
      } else {
        var conv = f > 0, p = conv ? 1 : -1;
        grosor(g.segmento(0, -14, 0, 14, { clase: "c-ink" }), 3);
        [[-14, 1], [14, -1]].forEach(function (a) {
          g.segmento(0, a[0], -2.6, a[0] + a[1] * 2.4 * p, { clase: "c-ink" }); g.segmento(0, a[0], 2.6, a[0] + a[1] * 2.4 * p, { clase: "c-ink" });
        });
      }
      // focos y centro
      function marca(x, t) { if (Math.abs(x) < XM) { g.punto(x, 0, { r: 3.5, clase: "c-ink" }); g.texto(x, 0, t, { ancla: "middle", dy: 17 }); } }
      if (esp) { if (!plano) { marca(f, "F"); marca(2 * f, "C"); } }
      else { marca(f, "F′"); marca(-f, "F"); }
      // objeto
      var fo = U.flecha(g, s, 0, s, y, { clase: "c-ink", grosor: 4 });
      g.texto(s, 0, "O", { ancla: "middle", dy: 17 });
      g.mover(asa, s, y);
      // rayos notables
      var inf3 = null;
      if (esp) {
        var hF = plano ? -y / 2 : (Math.abs(s - f) < 1e-9 ? null : -f * y / (s - f));
        hits = [y, 0, hF];
        mInf = y / s;
      } else {
        hits = [y, 0, Math.abs(s + f) < 1e-9 ? null : y * f / (s + f)];
        mInf = y / s;
      }
      if (esp && plano) { /* el plano: tres rayos a tres alturas distintas, todos reflejados como si vinieran de la imagen */ }
      rayos(g, { s: s, y: y, sp: sp, yp: yp, hits: hits, espejo: esp, inf: inf, mInf: esp ? -y / s : mInf });
      // imagen
      if (!inf && Math.abs(sp) < XM) {
        var fi = flecha(g, sp, 0, yp, "c-ok", !real);
        g.texto(sp, 0, "I", { ancla: "middle", dy: yp > 0 ? 17 : -8, clase: "ok" });
      }
      // lectura
      var lectS = lec("Objeto: s (DIN, negativa a la izquierda)", sg(s, 0) + " cm", "pen");
      var lectF = esp ? lec("Distancia focal f = R/2", plano ? "∞ (espejo plano)" : sg(f, 0) + " cm (" + (f < 0 ? "cóncavo" : "convexo") + ")", "") : lec("Distancia focal f′ · potencia P = 1/f′", sg(f, 0) + " cm · " + sg(100 / f, 1) + " D", "");
      var info;
      if (inf) info = lec("Imagen", "en el infinito (el objeto está en el foco: rayos salientes paralelos)", "red");
      else info =
        lec("Imagen: s′ (" + (esp ? "1/s′ + 1/s = 1/f" : "1/s′ − 1/s = 1/f′") + ")", sg(sp, 2) + " cm", "ok") +
        lec("Aumento lateral ML = " + (esp ? "−s′/s" : "s′/s"), sg(ML, 2), "ok") +
        lec("Tamaño de la imagen y′ = ML·y", sg(yp, 2) + " cm (objeto: +" + f1(y) + " cm)", "") +
        lec("La imagen es", clasifica(real, ML), "red") +
        lec("Con los símbolos del libro (p = −s, q = " + (esp ? "−s′" : "s′") + ")", "p = " + f1(-s) + " cm · q = " + sg(esp ? -sp : sp, 2) + " cm", "faint");
      lectura.innerHTML = lectS + lectF + info;
      var pista = esp
        ? "Rayos: <span style='color:var(--red)'>paralelo al eje → pasa por F</span>, <span style='color:var(--pen)'>al vértice → sale simétrico</span>, <b>por F → sale paralelo</b>. Línea discontinua = prolongación (imagen virtual, detrás del espejo, x &gt; 0)."
        : "Rayos: <span style='color:var(--red)'>paralelo al eje → pasa por F′</span>, <span style='color:var(--pen)'>por el centro → no se desvía</span>, <b>por F → sale paralelo</b>. Línea discontinua = prolongación (imagen virtual, en el lado del objeto).";
      pie.innerHTML = pista + " Arrastra la bola roja (o usa las flechas del teclado) para mover el objeto.";
    }
    pinta();
  }
  B.w.f2_lente = function (host) { trazador(host, "lente"); };
  B.w.f2_espejo = function (host) { trazador(host, "espejo"); };

  // ============================================================
  // F2_DIOPTRIO: dioptrio plano y esférico
  // ============================================================
  B.w.f2_dioptrio = function (host) {
    var cuerpo = B.caja(host, "Simulador", "Dioptrio plano y esférico: n′/s′ − n/s = (n′ − n)/R");
    cuerpo.innerHTML = '<div data-tipo></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { tipo: "conv", n: 1, np: 1.5, R: 10, d: 60 }, sl = {};
    var ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = plotTraza(cuerpo, "Dioptrio entre dos medios, objeto, rayos paraxiales e imagen");
    U.fichas(cuerpo.querySelector("[data-tipo]"), [{ k: "conv", t: "Convexo (R > 0)" }, { k: "conc", t: "Cóncavo (R < 0)" }, { k: "plano", t: "Plano (R = ∞)" }], "conv", function (k) { st.tipo = k; sl.R.input.disabled = k === "plano"; pinta(); });
    sl.n = U.slider(ctl, { et: "Medio del objeto n", min: 1, max: 2, step: 0.01, val: st.n, on: function (v) { st.n = v; pinta(); }, fmt: function (v) { return f2(v); } });
    sl.np = U.slider(ctl, { et: "Medio de la imagen n′", min: 1, max: 2, step: 0.01, val: st.np, on: function (v) { st.np = v; pinta(); }, fmt: function (v) { return f2(v); } });
    sl.R = U.slider(ctl, { et: "Radio |R|", min: 5, max: 30, step: 1, val: st.R, on: function (v) { st.R = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " cm"; } });
    sl.d = U.slider(ctl, { et: "Distancia del objeto |s|", min: 5, max: 60, step: 1, val: st.d, on: function (v) { st.d = v; pinta(); }, fmt: function (v) { return fmt(v, 0) + " cm"; } });
    function pinta() {
      var n = st.n, np = st.np, s = -st.d, y = 3, plano = st.tipo === "plano", R = plano ? Infinity : (st.tipo === "conv" ? st.R : -st.R);
      var pot = plano ? 0 : (np - n) / R, den = np / s * 0 + n / s + pot, inf = Math.abs(den) < 1e-9, sp = inf ? Infinity : np / den;
      var ML = inf ? Infinity : n * sp / (np * s), yp = ML * y, hits = [y, 0];
      g.limpiar();
      g.horizontal(0, { clase: "c-faint" });
      var pts = [], yy, a = plano ? 14 : Math.min(14, Math.abs(R) * 0.9);
      for (yy = -a; yy <= a; yy += 0.7) pts.push([plano ? 0 : yy * yy / (2 * R), yy]);
      var zona = pts.concat([[XM, a], [XM, -a]]);
      g.poligono(zona.slice().reverse(), { clase: "z-pen" });
      grosor(g.polilinea(pts, { clase: "c-ink" }), 3.5);
      g.texto(-XM + 1, YM - 2, "n = " + f2(n), { clase: "faint" }); g.texto(XM - 1, YM - 2, "n′ = " + f2(np), { ancla: "end", clase: "faint" });
      if (!plano) { g.punto(R, 0, { r: 3.5, clase: "c-ink" }); g.texto(R, 0, "C", { ancla: "middle", dy: 17 }); }
      U.flecha(g, s, 0, s, y, { clase: "c-ink", grosor: 4 }); g.texto(s, 0, "O", { ancla: "middle", dy: 17 });
      // rayo 1: paralelo al eje; rayo 2: al vértice. Ambos se refractan hacia la punta de la imagen
      var mInf = np > 0 ? (n / np) * y / s : 0;
      var cls = ["c-red", "c-pen"], real = !inf && sp > 0, i, h, m;
      for (i = 0; i < 2; i++) {
        h = hits[i];
        grosor(seg(g, s, y, 0, h, { clase: cls[i] }), 2.4);
        if (inf) { grosor(seg(g, 0, h, XM, h + mInf * XM, { clase: cls[i] }), 2.4); continue; }
        m = (yp - h) / sp;
        if (real) { grosor(seg(g, 0, h, sp, yp, { clase: cls[i] }), 2.4); seg(g, sp, yp, XM, h + m * XM, { clase: cls[i], dash: "2 5" }); }
        else { grosor(seg(g, 0, h, XM, h + m * XM, { clase: cls[i] }), 2.4); seg(g, 0, h, sp, yp, { clase: cls[i], dash: "5 4" }); }
      }
      if (!inf && Math.abs(sp) < XM) { flecha(g, sp, 0, yp, "c-ok", !real); g.texto(sp, 0, "I", { ancla: "middle", dy: yp > 0 ? 17 : -8, clase: "ok" }); }
      lectura.innerHTML =
        lec("Objeto s (DIN) · radio R", sg(s, 0) + " cm · " + (plano ? "∞" : sg(R, 0) + " cm"), "pen") +
        lec("Potencia del dioptrio (n′ − n)/R", plano ? "0 D" : sg(100 * pot, 1) + " D", "") +
        (inf ? lec("Imagen", "en el infinito", "red") :
          lec("Imagen s′ = n′/[n/s + (n′ − n)/R]", sg(sp, 2) + " cm", "ok") +
          lec("Aumento lateral ML = n·s′/(n′·s)", sg(ML, 3), "ok") +
          lec("La imagen es", real ? clasifica(true, ML) : clasifica(false, ML), "red"));
      pie.innerHTML = "Con «Plano» y n = 1,33, n′ = 1: <b>profundidad aparente</b> (s′ = s·n′/n, siempre virtual y derecha, ML = 1). Rayos en rojo (paralelo al eje) y azul (al vértice); la imagen está donde se cortan ellos o sus prolongaciones.";
    }
    pinta();
  };

  // ============================================================
  // F2_OJO: ojo reducido y su corrección
  // ============================================================
  B.w.f2_ojo = function (host) {
    var cuerpo = B.caja(host, "Simulador", "El ojo: acomodación, miopía, hipermetropía y lente correctora");
    cuerpo.innerHTML = '<div data-obj></div><div data-cor></div><div class="w-plot"></div><div data-ctl></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { L: 18, inv: 0, cor: 0 }, sl = {};
    var ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { w: 640, h: 300, xmin: -14, xmax: 30, ymin: -13, ymax: 13, sinEjes: true, etiqueta: "Ojo reducido: lente, retina y punto donde converge la luz" });
    U.fichas(cuerpo.querySelector("[data-obj]"), [{ k: "0", t: "Objeto lejano (∞)" }, { k: "0.5", t: "a 2 m" }, { k: "2", t: "a 50 cm" }, { k: "4", t: "a 25 cm" }, { k: "10", t: "a 10 cm" }], "0", function (k) { st.inv = +k; pinta(); });
    U.fichas(cuerpo.querySelector("[data-cor]"), [{ k: "0", t: "Sin lente correctora" }, { k: "1", t: "Con lente correctora (para ver de lejos)" }], "0", function (k) { st.cor = +k; pinta(); });
    sl.L = U.slider(ctl, { et: "Longitud del ojo", min: 16, max: 19, step: 0.5, val: st.L, on: function (v) { st.L = v; pinta(); }, fmt: function (v) { return f1(v) + " mm" + (v === 17 ? " (normal)" : v > 17 ? " (miope)" : " (hipermétrope)"); } });
    function pinta() {
      var L = st.L, Pc = st.cor ? 1000 / L - PREL : 0, inv = st.inv, base = 1000 / L + inv - Pc - PREL;    // base = acomodación necesaria (D)
      var A = Math.max(0, Math.min(ACOM, base)), Pt = PREL + A + Pc, v = 1000 / (Pt - inv);
      var nitido = base >= -1e-9 && base <= ACOM + 1e-9, i;
      var inRem = PREL + Pc - 1000 / L, inPro = PREL + ACOM + Pc - 1000 / L;
      var pr = inRem > 1e-9 ? 100 / inRem : Infinity, pp = inPro > 1e-9 ? 100 / inPro : Infinity;
      g.limpiar();
      // retina y córnea-cristalino
      var ret = [], yy;
      for (yy = -11; yy <= 11; yy += 1) ret.push([L - 12 + Math.sqrt(144 - yy * yy), yy]);
      grosor(g.polilinea(ret, { clase: "c-red" }), 5);
      g.texto(L + 0.6, 10.5, "retina", { clase: "red" });
      grosor(g.segmento(0, -11, 0, 11, { clase: "c-ink" }), 3);
      [[-11, 1], [11, -1]].forEach(function (a) { g.segmento(0, a[0], -1.6, a[0] + a[1] * 1.6, { clase: "c-ink" }); g.segmento(0, a[0], 1.6, a[0] + a[1] * 1.6, { clase: "c-ink" }); });
      if (st.cor) {
        var div = Pc < 0, xc = -3;
        grosor(g.segmento(xc, -10, xc, 10, { clase: "c-pen" }), 3);
        [[-10, 1], [10, -1]].forEach(function (a) { var q = div ? -1 : 1; g.segmento(xc, a[0], xc - 1.6, a[0] + a[1] * 1.6 * q, { clase: "c-pen" }); g.segmento(xc, a[0], xc + 1.6, a[0] + a[1] * 1.6 * q, { clase: "c-pen" }); });
        g.texto(xc, 11.5, "lente " + (div ? "divergente" : "convergente"), { ancla: "middle", clase: "pen" });
      }
      g.texto(-1, -8.5, "cristalino", { ancla: "end", clase: "faint" });
      // rayos
      [-6, 0, 6].forEach(function (h) {
        grosor(g.segmento(-14, h, 0, h, { clase: "c-faint" }), 2);
        var m = -h / v;
        grosor(seg(g, 0, h, v, 0, { clase: nitido ? "c-ok" : "c-red" }), 3);
        if (Math.abs(v - L) > 0.05) seg(g, v, 0, v + (v > L ? 4 : 5) * 1, m * (v > L ? 4 : 5), { clase: nitido ? "c-ok" : "c-red", dash: "3 4" });
      });
      g.punto(v, 0, { r: 5.5, clase: nitido ? "c-ok" : "c-red" });
      var d = inv === 0 ? "∞" : fmt(100 / inv, 0) + " cm";
      var estado = nitido ? "nítida" + (A > 0.05 ? " (acomodando " + f1(A) + " D)" : " (ojo relajado)") : (base < 0 ? "borrosa: la luz converge ANTES de la retina" : "borrosa: la luz convergería DESPUÉS de la retina");
      var tipoOjo = Math.abs(L - 17) < 1e-9 ? "normal" : L > 17 ? "miope" : "hipermétrope";
      lectura.innerHTML =
        lec("Ojo (sin corregir) y objeto", tipoOjo + " · objeto a " + d, "pen") +
        lec("Acomodación necesaria (de 0 a " + ACOM + " D)", sg(base, 2) + " D", "") +
        lec("Imagen del objeto", estado, nitido ? "ok" : "red") +
        lec("Converge a " + f1(v) + " mm del cristalino", "retina a " + f1(L) + " mm", "") +
        lec("Lente para ver bien de lejos: P = " + "1000/L − 1000/17", sg(1000 / L - PREL, 2) + " D" + (Math.abs(1000 / L - PREL) < 0.005 ? " (no necesita)" : 1000 / L - PREL < 0 ? " (divergente)" : " (convergente)"), "red") +
        lec("Punto remoto · punto próximo" + (st.cor ? " (con la lente)" : ""), (pr === Infinity ? "∞" : f1(pr) + " cm") + " · " + (pp === Infinity ? "∞" : f1(pp) + " cm"), "ok");
      pie.innerHTML = "Modelo muy simplificado: el ojo es una lente de <b>potencia variable</b> (58,8 D relajado, hasta +4 D acomodando) y una pantalla (la retina) a L mm. <b>Miopía</b>: ojo largo (L &gt; 17 mm), el foco cae antes de la retina; se corrige con lente <b>divergente</b>. <b>Hipermetropía</b>: ojo corto, el foco cae detrás; lente <b>convergente</b>.";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
