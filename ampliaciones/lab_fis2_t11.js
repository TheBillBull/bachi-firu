/* ============================================================
   Bachi para Firu · Física II, tema 11: física de partículas (widgets nuevos)
   f2_hadrones      → constructor de hadrones: elige quarks, ve carga, número bariónico y nombre (p, n, π, K, Σ…)
   f2_reacciones    → comprobador de reacciones: ¿se conservan Q, B y los números leptónicos? (ejemplos y reacción propia)
   f2_interacciones → las cuatro interacciones: mediador, alcance, intensidad relativa y qué partículas la sienten
   f2_beta          → desintegración β con quarks (d → u + W⁻ → e⁻ + ν̄ₑ), paso a paso, con el balance de Q, B y L
   f2_aceleradores  → energía de los haces del LHC: γ, velocidad, masa que se puede crear (E = mc²)
   Constantes de Madrid: c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C; m_p = 1,67·10⁻²⁷ kg. Sin estilos nuevos.
   Los datos (partículas, reacciones, hadrones) cuelgan de B.dat11 para que el verificador de Python los compruebe.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, U = B.ui, fmt = B.fmt;
  var C = 3e8, QE = 1.6e-19, MP = 1.67e-27;
  var MPC2 = MP * C * C / QE / 1e9;                         // GeV (con las constantes de Madrid): 0,939375
  function lec(r, v, c) { return U.lec(r, v, c); }
  function mas(n) { return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n); }
  function ci(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return fmt(m, d == null ? 2 : d) + "·10" + U.sup(e); }
  function num(x, d) { var a = Math.abs(x); return (a !== 0 && (a >= 1e5 || a < 1e-2)) ? ci(x, d == null ? 2 : d) : fmt(x, d == null ? 3 : d); }

  // ---------------------------------------------------------------- datos compartidos
  // Quarks: carga en tercios de e. Orden fijo para escribir la «clave» de un hadrón.
  var Q = { u: 2, d: -1, s: -1, c: 2, b: -1 }, ORD = "udscb";
  var SIMB = { u: "u", d: "d", s: "s", c: "c", b: "b" };
  var BAR = { uud: ["protón (p)", "antiprotón (p̄)"], udd: ["neutrón (n)", "antineutrón (n̄)"], uuu: ["Δ⁺⁺", "anti-Δ⁺⁺"], ddd: ["Δ⁻", "anti-Δ⁻"],
    uus: ["Σ⁺", "anti-Σ⁺"], uds: ["Λ⁰ (o Σ⁰)", "anti-Λ⁰ (o anti-Σ⁰)"], dds: ["Σ⁻", "anti-Σ⁻"], uss: ["Ξ⁰", "anti-Ξ⁰"], dss: ["Ξ⁻", "anti-Ξ⁻"],
    sss: ["Ω⁻", "anti-Ω⁻"], udc: ["Λc⁺", "anti-Λc⁺"], uuc: ["Σc⁺⁺", "anti-Σc⁺⁺"], udb: ["Λb⁰", "anti-Λb⁰"] };
  // Mesones: clave = quark + antiquark (letras de los quarks).
  var MES = { ud: "pión positivo (π⁺)", du: "pión negativo (π⁻)", uu: "pión neutro (π⁰, mezcla con dd̄)", dd: "pión neutro (π⁰, mezcla con uū)",
    us: "kaón positivo (K⁺)", su: "kaón negativo (K⁻)", ds: "kaón neutro (K⁰)", sd: "antikaón neutro (K̄⁰)", ss: "mesón φ", cc: "mesón J/ψ", bb: "mesón ϒ (Υ)",
    cd: "mesón D⁺", dc: "mesón D⁻", cu: "mesón D⁰", uc: "mesón D̄⁰", ub: "mesón B⁺", bu: "mesón B⁻" };
  function barra(l) { return l + "̄"; }

  // Partículas: Q (en e), B, Le, Lμ
  var PART = {
    "e-": { t: "e⁻", Q: -1, B: 0, Le: 1, Lm: 0 }, "e+": { t: "e⁺", Q: 1, B: 0, Le: -1, Lm: 0 },
    "nue": { t: "νₑ", Q: 0, B: 0, Le: 1, Lm: 0 }, "anue": { t: "ν̄ₑ", Q: 0, B: 0, Le: -1, Lm: 0 },
    "mu-": { t: "μ⁻", Q: -1, B: 0, Le: 0, Lm: 1 }, "mu+": { t: "μ⁺", Q: 1, B: 0, Le: 0, Lm: -1 },
    "numu": { t: "ν_μ", Q: 0, B: 0, Le: 0, Lm: 1 }, "anumu": { t: "ν̄_μ", Q: 0, B: 0, Le: 0, Lm: -1 },
    "p": { t: "p", Q: 1, B: 1, Le: 0, Lm: 0 }, "ap": { t: "p̄", Q: -1, B: -1, Le: 0, Lm: 0 },
    "n": { t: "n", Q: 0, B: 1, Le: 0, Lm: 0 }, "an": { t: "n̄", Q: 0, B: -1, Le: 0, Lm: 0 },
    "g": { t: "γ", Q: 0, B: 0, Le: 0, Lm: 0 },
    "pi+": { t: "π⁺", Q: 1, B: 0, Le: 0, Lm: 0 }, "pi-": { t: "π⁻", Q: -1, B: 0, Le: 0, Lm: 0 }, "pi0": { t: "π⁰", Q: 0, B: 0, Le: 0, Lm: 0 }
  };
  // Reacciones de ejemplo: izq, der, nota. (ok se calcula, no se escribe a mano)
  var REAC = [
    { k: "beta", t: "n → p + e⁻ + ν̄ₑ", i: ["n"], d: ["p", "e-", "anue"], nota: "Desintegración β⁻. Sin el antineutrino faltaría número leptónico." },
    { k: "anih", t: "e⁻ + e⁺ → γ + γ", i: ["e-", "e+"], d: ["g", "g"], nota: "Aniquilación electrón-positrón: toda la masa pasa a energía (la usa la tomografía PET)." },
    { k: "pp", t: "p + p̄ → γ + γ", i: ["p", "ap"], d: ["g", "g"], nota: "Aniquilación protón-antiprotón: B pasa de +1 −1 = 0 a 0." },
    { k: "pimu", t: "π⁻ → μ⁻ + ν̄_μ", i: ["pi-"], d: ["mu-", "anumu"], nota: "Desintegración del pión: el μ⁻ (L_μ = +1) viene con un antineutrino muónico (−1)." },
    { k: "mudes", t: "μ⁻ → e⁻ + ν̄ₑ + ν_μ", i: ["mu-"], d: ["e-", "anue", "numu"], nota: "Desintegración del muón: cada familia (electrónica y muónica) conserva su propio número." },
    { k: "cap", t: "p + e⁻ → n + νₑ", i: ["p", "e-"], d: ["n", "nue"], nota: "Captura electrónica: un núcleo atrapa un electrón de su corteza." },
    { k: "pion0", t: "p + p → p + p + π⁰", i: ["p", "p"], d: ["p", "p", "pi0"], nota: "Producción de un pión en un choque: la energía cinética se convierte en masa (E = mc²)." },
    { k: "anti", t: "p + p → p + p + p + p̄", i: ["p", "p"], d: ["p", "p", "p", "ap"], nota: "Así se produjo el primer antiprotón (1955): B se conserva porque aparece junto a un protón extra." },
    { k: "mal1", t: "n → p + e⁻", i: ["n"], d: ["p", "e-"], nota: "PROHIBIDA: falta el antineutrino; el número leptónico pasaría de 0 a +1." },
    { k: "mal2", t: "p → e⁺ + γ", i: ["p"], d: ["e+", "g"], nota: "PROHIBIDA: el protón desaparecería (B de 1 a 0) y habría número leptónico de la nada. El protón es estable hasta donde sabemos." },
    { k: "mal3", t: "p + p → p + n", i: ["p", "p"], d: ["p", "n"], nota: "PROHIBIDA: la carga pasaría de +2 a +1." },
    { k: "mal4", t: "μ⁻ → e⁻ + γ", i: ["mu-"], d: ["e-", "g"], nota: "PROHIBIDA por familias: L_μ pasaría de 1 a 0 y L_e de 0 a 1 (nunca se ha observado)." }
  ];
  var INTER = [
    { k: "fuerte", t: "Fuerte", med: "gluón (g)", masa: "0", alc: "≈ 10⁻¹⁵ m (el tamaño de un núcleo)", log: 0, rel: "1", act: "quarks (y gluones): carga de color", ej: "mantiene unidos los quarks en protones y neutrones y, como residuo, los nucleones en el núcleo", sien: { q: 1, e: 0, nu: 0, g: 0, p: 1 } },
    { k: "em", t: "Electromagnética", med: "fotón (γ)", masa: "0", alc: "infinito (cae como 1/r²)", log: -2, rel: "≈ 10⁻² (1/137)", act: "partículas con carga eléctrica", ej: "átomos, enlaces químicos, luz, electricidad, rozamiento", sien: { q: 1, e: 1, nu: 0, g: 0, p: 1 } },
    { k: "debil", t: "Débil", med: "bosones W⁺, W⁻ y Z⁰", masa: "80,4 y 91,2 GeV/c² (muy masivos)", alc: "≈ 10⁻¹⁸ m (menos que un protón)", log: -6, rel: "≈ 10⁻⁶", act: "todos los quarks y leptones, incluidos los neutrinos", ej: "desintegración β, reacciones del Sol, cambio de sabor de los quarks", sien: { q: 1, e: 1, nu: 1, g: 0, p: 1 } },
    { k: "grav", t: "Gravitatoria", med: "gravitón (hipotético, sin detectar)", masa: "0 (si existe)", alc: "infinito (cae como 1/r²)", log: -38, rel: "≈ 10⁻³⁸", act: "todo lo que tiene masa o energía", ej: "órbitas, mareas, estructura del universo", sien: { q: 1, e: 1, nu: 1, g: 1, p: 1 } }
  ];
  B.dat11 = { Q: Q, BAR: BAR, MES: MES, PART: PART, REAC: REAC, INTER: INTER, MPC2: MPC2 };

  function fq(t) { var s = t < 0 ? "−" : (t > 0 ? "+" : ""), a = Math.abs(t); return a % 3 === 0 ? s + (a / 3) : s + a + "/3"; }

  // ============================================================
  // F2_HADRONES
  // ============================================================
  B.w.f2_hadrones = function (host) {
    var cuerpo = B.caja(host, "Constructor", "Constructor de hadrones: elige los quarks");
    cuerpo.innerHTML = '<div data-m></div><div data-s0></div><div data-s1></div><div data-s2></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { modo: "bar", q: ["u", "u", "d"] };
    var lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 100, ymin: 0, ymax: 40, w: 600, h: 150, limpio: true, etiqueta: "Quarks elegidos y su carga" });
    var slots = [0, 1, 2].map(function (i) { return cuerpo.querySelector("[data-s" + i + "]"); });
    function anti(i) { return st.modo === "abar" || (st.modo === "mes" && i === 1); }
    function etq(i) { var l = st.modo === "mes" ? (i === 0 ? "Quark" : "Antiquark") : (st.modo === "abar" ? "Antiquark " + (i + 1) : "Quark " + (i + 1)); return l; }
    function montaSlots() {
      var n = st.modo === "mes" ? 2 : 3;
      for (var i = 0; i < 3; i++) {
        slots[i].style.display = i < n ? "" : "none";
        if (i >= n) continue;
        (function (i) {
          var cab = document.createElement("small"); cab.textContent = etq(i);
          var fil = document.createElement("div");
          slots[i].innerHTML = ""; slots[i].appendChild(cab); slots[i].appendChild(fil);
          var ops = "udscb".split("").map(function (l) { return { k: l, t: anti(i) ? barra(l) : l }; });
          if (st.q.length < 3) st.q = ["u", "u", "d"];
          U.fichas(fil, ops, st.q[i], function (k) { st.q[i] = k; pinta(); });
        })(i);
      }
    }
    U.fichas(cuerpo.querySelector("[data-m]"), [{ k: "bar", t: "Barión (3 quarks)" }, { k: "abar", t: "Antibarión (3 antiquarks)" }, { k: "mes", t: "Mesón (quark + antiquark)" }], "bar", function (k) {
      st.modo = k; st.q = k === "mes" ? ["u", "d", "u"] : ["u", "u", "d"]; montaSlots(); pinta();
    });
    function pinta() {
      var n = st.modo === "mes" ? 2 : 3, ls = st.q.slice(0, n), cs = [], i, tot = 0, B_ = 0, S_ = 0, nombre;
      for (i = 0; i < n; i++) {
        var a = anti(i), c = Q[ls[i]] * (a ? -1 : 1); cs.push(c); tot += c;
        B_ += (a ? -1 : 1) / 3 * (st.modo === "mes" ? 0 : 1);
        if (ls[i] === "s") S_ += a ? 1 : -1;
      }
      var orden = ls.slice().sort(function (x, y) { return ORD.indexOf(x) - ORD.indexOf(y); }).join("");
      if (st.modo === "bar") nombre = BAR[orden] ? BAR[orden][0] : "barión sin nombre habitual";
      else if (st.modo === "abar") nombre = BAR[orden] ? BAR[orden][1] : "antibarión sin nombre habitual";
      else nombre = MES[ls[0] + ls[1]] || "mesón sin nombre habitual";
      g.limpiar();
      var xs = n === 3 ? [22, 50, 78] : [36, 64];
      for (i = 0; i < n; i++) {
        g.punto(xs[i], 26, { r: 15, clase: cs[i] > 0 ? "c-red" : "c-pen" });
        g.texto(xs[i], 26, (anti(i) ? barra(ls[i]) : ls[i]), { ancla: "middle", dy: -22, clase: cs[i] > 0 ? "red" : "pen" });
        g.texto(xs[i], 8, fq(cs[i]) + " e", { ancla: "middle", dy: 4, clase: cs[i] > 0 ? "red" : "pen" });
      }
      var suma = cs.map(function (c, j) { return (j ? (c < 0 ? " − " : " + ") + fq(Math.abs(c)).replace("+", "") : fq(c)); }).join("");
      lectura.innerHTML =
        lec("Hadrón", nombre, "pen") +
        lec("Carga total", "(" + suma + ")  =  " + fq(tot) + " e", tot === 0 ? "" : "red") +
        lec("Número bariónico B", st.modo === "mes" ? "0 (mesón)" : (st.modo === "bar" ? "+1" : "−1"), "") +
        lec("Extrañeza (nº de s)", S_ === 0 ? "0" : mas(S_), "");
      pie.innerHTML = "<b>La carga de un hadrón siempre es un número entero de e</b>, aunque cada quark lleve un tercio o dos tercios. Prueba qqq con otras combinaciones: nunca sale fracción.";
      pie.innerHTML += " Sin nombre habitual no significa imposible: muchas combinaciones son resonancias de vida muy breve.";
    }
    montaSlots(); pinta();
  };

  // ============================================================
  // F2_REACCIONES
  // ============================================================
  var MAG = [["Q", "Carga (e)"], ["B", "Número bariónico B"], ["Le", "Número leptónico electrónico Lₑ"], ["Lm", "Número leptónico muónico L_μ"]];
  function balance(izq, der) {
    var r = { filas: [], malas: [], ok: true };
    MAG.forEach(function (m) {
      var a = 0, b = 0;
      izq.forEach(function (k) { a += PART[k][m[0]]; }); der.forEach(function (k) { b += PART[k][m[0]]; });
      r.filas.push({ k: m[0], et: m[1], a: a, b: b, ok: a === b });
      if (a !== b) { r.ok = false; r.malas.push(m[0]); }
    });
    return r;
  }
  B.dat11.balance = balance;
  B.w.f2_reacciones = function (host) {
    var cuerpo = B.caja(host, "Comprobador", "¿Es posible esta reacción? Q, B y L");
    cuerpo.innerHTML = '<div data-f></div><div class="lectura anch" data-eq></div><div data-tab></div><div class="lectura anch" data-ver></div><p class="w-nota"></p><p class="w-pie"></p><div data-ctl2></div>';
    var st = { izq: REAC[0].i.slice(), der: REAC[0].d.slice(), lado: "d", k: "beta" };
    var eq = cuerpo.querySelector("[data-eq]"), tab = cuerpo.querySelector("[data-tab]"), ver = cuerpo.querySelector("[data-ver]"), nota = cuerpo.querySelector(".w-nota"), pie = cuerpo.querySelector(".w-pie");
    var op = REAC.map(function (r) { return { k: r.k, t: r.t }; }); op.push({ k: "mia", t: "Construir la mía" });
    U.fichas(cuerpo.querySelector("[data-f]"), op, "beta", function (k) {
      st.k = k;
      if (k !== "mia") { var r = REAC.filter(function (x) { return x.k === k; })[0]; st.izq = r.i.slice(); st.der = r.d.slice(); }
      else { st.izq = []; st.der = []; }
      pinta();
    });
    var cc = cuerpo.querySelector("[data-ctl2]");
    cc.innerHTML = '<small>Construye tu reacción: elige el lado y pulsa las partículas.</small><div data-lado></div><div data-part></div><div data-acc></div>';
    U.fichas(cc.querySelector("[data-lado]"), [{ k: "i", t: "Añadir a la izquierda" }, { k: "d", t: "Añadir a la derecha" }], "d", function (k) { st.lado = k; });
    U.fichas(cc.querySelector("[data-part]"), Object.keys(PART).map(function (k) { return { k: k, t: PART[k].t }; }), "", function (k) {
      if (st.k !== "mia") { st.k = "mia"; st.izq = []; st.der = []; cuerpo.querySelector("[data-f]").querySelectorAll(".chip-btn").forEach(function (b) { var on = b.getAttribute("data-k") === "mia"; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); }
      (st.lado === "i" ? st.izq : st.der).push(k); pinta();
    });
    var bor = document.createElement("button"); bor.type = "button"; bor.className = "chip-btn"; bor.textContent = "Borrar la última"; bor.setAttribute("data-borrar", "");
    var vac = document.createElement("button"); vac.type = "button"; vac.className = "chip-btn"; vac.textContent = "Vaciar"; vac.setAttribute("data-vaciar", "");
    cc.querySelector("[data-acc]").appendChild(bor); cc.querySelector("[data-acc]").appendChild(vac);
    bor.onclick = function () { var l = st.lado === "i" ? st.izq : st.der; l.pop(); pinta(); };
    vac.onclick = function () { st.izq = []; st.der = []; pinta(); };
    function lado(l) { return l.length ? l.map(function (k) { return PART[k].t; }).join(" + ") : "…"; }
    function pinta() {
      var b = balance(st.izq, st.der), vacio = !st.izq.length || !st.der.length;
      eq.innerHTML = lec("Reacción", lado(st.izq) + "  ⟶  " + lado(st.der), "pen");
      var h = "<table class='lamina-table'><thead><tr><th>Magnitud</th><th>Antes</th><th>Después</th><th></th></tr></thead><tbody>";
      b.filas.forEach(function (f) { h += "<tr><td>" + f.et + "</td><td>" + mas(f.a) + "</td><td>" + mas(f.b) + "</td><td>" + (f.ok ? "✔" : "✘") + "</td></tr>"; });
      tab.innerHTML = h + "</tbody></table>";
      if (vacio) ver.innerHTML = lec("Veredicto", "añade partículas a los dos lados", "");
      else if (b.ok) ver.innerHTML = lec("Veredicto", "permitida: se conservan Q, B, Lₑ y L_μ", "ok");
      else ver.innerHTML = lec("Veredicto", "PROHIBIDA: no se conserva " + b.malas.map(function (m) { return MAG.filter(function (x) { return x[0] === m; })[0][0] === "Q" ? "la carga" : (m === "B" ? "B" : (m === "Le" ? "Lₑ" : "L_μ")); }).join(" ni "), "red");
      var r = REAC.filter(function (x) { return x.k === st.k; })[0];
      nota.innerHTML = r ? r.nota : "";
      pie.innerHTML = "Que se conserven Q, B y L es <b>necesario</b>, no suficiente: además hace falta energía (p. ej. un protón libre no se desintegra aunque lo permitiera la carga)." ;
    }
    pinta();
  };

  // ============================================================
  // F2_INTERACCIONES
  // ============================================================
  B.w.f2_interacciones = function (host) {
    var cuerpo = B.caja(host, "Tabla interactiva", "Las cuatro interacciones fundamentales");
    cuerpo.innerHTML = '<div data-f></div><div class="w-plot"></div><div class="lectura anch" data-l></div><div data-p></div><div class="lectura anch" data-l2></div><p class="w-pie"></p>';
    var st = { k: "fuerte", p: "q" };
    var l1 = cuerpo.querySelector("[data-l]"), l2 = cuerpo.querySelector("[data-l2]"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0.4, xmax: 4.6, ymin: -48, ymax: 8, w: 600, h: 230, limpio: true, etiqueta: "Intensidad relativa de las cuatro interacciones (escala logarítmica)" });
    var PP = [{ k: "q", t: "Quark" }, { k: "e", t: "Electrón" }, { k: "nu", t: "Neutrino" }, { k: "g", t: "Fotón" }, { k: "p", t: "Protón" }];
    U.fichas(cuerpo.querySelector("[data-f]"), INTER.map(function (x) { return { k: x.k, t: x.t }; }), "fuerte", function (k) { st.k = k; pinta(); });
    U.fichas(cuerpo.querySelector("[data-p]"), PP, "q", function (k) { st.p = k; pinta(); });
    function pinta() {
      var I = INTER.filter(function (x) { return x.k === st.k; })[0];
      g.limpiar();
      g.texto(0.45, 6, "log₁₀ de la intensidad relativa (fuerte = 1)", { clase: "faint", dy: 4 });
      g.horizontal(-40, { clase: "c-faint" });
      INTER.forEach(function (x, i) {
        g.texto(i + 1, -43, ["Fuerte", "Electromag.", "Débil", "Gravitatoria"][i], { ancla: "middle", dy: 8, clase: x.k === st.k ? "ok" : "pen" });
        g.rect(i + 1 - 0.3, -40, i + 1 + 0.3, x.log, { clase: x.k === st.k ? "z-ok" : "z-pen" });
        g.texto(i + 1, x.log, x.rel.replace(/≈ /, ""), { ancla: "middle", dy: -6, clase: x.k === st.k ? "ok" : "pen" });
      });
      l1.innerHTML = lec("Mediador", I.med, "pen") + lec("Alcance", I.alc, "") + lec("Intensidad relativa", I.rel, "red") + lec("Actúa sobre", I.act, "") + lec("Ejemplo", I.ej, "");
      var sien = I.sien[st.p], nom = PP.filter(function (x) { return x.k === st.p; })[0].t.toLowerCase();
      l2.innerHTML = lec("¿La siente el " + nom + "?", sien ? "sí" : "no", sien ? "ok" : "red");
      var porque = { fuerte: { q: "los quarks tienen carga de color", e: "los leptones no tienen carga de color", nu: "los leptones no tienen carga de color", g: "el fotón no tiene color", p: "es un conjunto de quarks (siente el residuo de la fuerte)" },
        em: { q: "tiene carga eléctrica (±1/3, ±2/3)", e: "tiene carga −1", nu: "carga 0", g: "es neutro (es el mediador, no la siente)", p: "tiene carga +1" },
        debil: { q: "la sienten quarks y leptones", e: "la sienten quarks y leptones", nu: "es su única interacción además de la gravedad", g: "el fotón no tiene carga débil", p: "sus quarks la sienten (así se desintegra el neutrón)" },
        grav: { q: "tiene energía", e: "tiene masa", nu: "tiene masa (muy pequeña)", g: "no tiene masa, pero la luz se curva por la energía", p: "tiene masa" } };
      pie.innerHTML = "<b>Por qué:</b> " + porque[st.k][st.p] + ". Escala logarítmica: de la fuerte a la gravitatoria hay unos 38 órdenes de magnitud (los valores varían un poco según el libro: ordenes de magnitud, no cifras exactas).";
    }
    pinta();
  };

  // ============================================================
  // F2_BETA
  // ============================================================
  B.w.f2_beta = function (host) {
    var cuerpo = B.caja(host, "Esquema paso a paso", "Desintegración β con quarks");
    cuerpo.innerHTML = '<div data-t></div><div data-e></div><div class="w-plot"></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { t: "bm", e: 3 };
    var lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie");
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: 0, xmax: 100, ymin: 0, ymax: 44, w: 600, h: 270, limpio: true, etiqueta: "Esquema de la desintegración beta con quarks, el tiempo avanza hacia la derecha" });
    U.fichas(cuerpo.querySelector("[data-t]"), [{ k: "bm", t: "β⁻: n → p + e⁻ + ν̄ₑ" }, { k: "bp", t: "β⁺: p → n + e⁺ + νₑ" }], "bm", function (k) { st.t = k; pinta(); });
    U.fichas(cuerpo.querySelector("[data-e]"), [{ k: "1", t: "1 · Antes" }, { k: "2", t: "2 · El quark cambia" }, { k: "3", t: "3 · Después" }], "3", function (k) { st.e = +k; pinta(); });
    function pinta() {
      var bm = st.t === "bm", e = st.e;
      var ini = bm ? ["u", "d", "d"] : ["u", "u", "d"], fin = bm ? ["u", "u", "d"] : ["u", "d", "d"];
      var nI = bm ? "neutrón (udd)" : "protón (uud)", nF = bm ? "protón (uud)" : "neutrón (udd)";
      var cam = bm ? "d" : "u", cam2 = bm ? "u" : "d", W = bm ? "W⁻" : "W⁺", L1 = bm ? "e⁻" : "e⁺", L2 = bm ? "ν̄ₑ" : "νₑ";
      g.limpiar();
      g.texto(2, 41, "tiempo ⟶", { clase: "faint" });
      // espectadores (dos quarks que no cambian) y el que cambia
      var ys = [36, 30, 14], xv = 42;
      var esp = ini.slice(); esp.splice(esp.lastIndexOf(cam), 1);       // los dos que no cambian
      for (var i = 0; i < 2; i++) {
        g.segmento(10, ys[i], e >= 2 ? 92 : 40, ys[i], { clase: "c-pen" });
        g.texto(8, ys[i], esp[i], { ancla: "end", dy: 4, clase: "pen" });
        if (e >= 3) g.texto(94, ys[i], esp[i], { dy: 4, clase: "pen" });
      }
      g.segmento(10, ys[2], xv, ys[2], { clase: "c-pen" });
      g.texto(8, ys[2], cam, { ancla: "end", dy: 4, clase: "pen" });
      g.texto(10, 6, "antes: " + nI, { clase: "pen" });
      if (e >= 2) {
        g.punto(xv, ys[2], { r: 5, clase: "c-red" });
        g.segmento(xv, ys[2], 92, ys[2], { clase: "c-pen" });
        g.texto(94, ys[2], cam2, { dy: 4, clase: "pen" });
        g.segmento(xv, ys[2], 64, 4, { clase: "c-red", dash: "5 4" });
        g.texto(50, 5, W, { ancla: "middle", clase: "red", dy: -4 });
        g.texto(xv - 2, ys[2], cam + " ⟶ " + cam2 + " + " + W, { ancla: "end", dy: -12, clase: "red" });
      }
      if (e >= 3) {
        g.punto(64, 4, { r: 4, clase: "c-red" });
        g.segmento(64, 4, 92, 11, { clase: "c-ok" }); g.texto(94, 11, L1, { dy: 4, clase: "ok" });
        g.segmento(64, 4, 92, 3, { clase: "c-ok", dash: "2 3" }); g.texto(94, 3, L2, { dy: 4, clase: "ok" });
        g.texto(62, 41, "después: " + nF + " + " + L1 + " + " + L2, { clase: "pen", ancla: "middle" });
        g.texto(94, 21, "", {});
      }
      var f = bm ? { qa: "0", qd: "+1 + (−1) + 0 = 0", ba: "1", bd: "1 + 0 + 0 = 1", la: "0", ld: "0 + 1 + (−1) = 0" } : { qa: "+1", qd: "0 + 1 + 0 = +1", ba: "1", bd: "1", la: "0", ld: "0 + (−1) + 1 = 0" };
      var cq = bm ? "d (−1/3) ⟶ u (+2/3) + W⁻ (−1)" : "u (+2/3) ⟶ d (−1/3) + W⁺ (+1)";
      lectura.innerHTML = lec("Paso 1 → 3", cq, "red") + lec("Carga antes → después", f.qa + "  →  " + f.qd, "ok") + lec("B antes → después", f.ba + "  →  " + f.bd, "ok") +
        lec("L antes → después", f.la + "  →  " + f.ld, "ok") + lec("W se desintegra en", W + " ⟶ " + L1 + " + " + L2, "pen");
      pie.innerHTML = "La interacción <b>débil</b> es la única que <b>cambia el sabor</b> de un quark. El " + W + " es virtual: vive tan poco que solo se ven el " + L1 + " y el " + L2 + "." + (bm ? "" : " La β⁺ solo ocurre dentro de núcleos: un protón libre es más ligero que un neutrón y no puede desintegrarse.");
    }
    pinta();
  };

  // ============================================================
  // F2_ACELERADORES
  // ============================================================
  var UMBRAL = [{ k: "pi0", t: "Pión neutro (π⁰)", gev: 0.135 }, { k: "ppbar", t: "Par protón-antiprotón", gev: 2 * MPC2 }, { k: "z", t: "Bosón Z⁰", gev: 91.2 },
    { k: "h", t: "Bosón de Higgs", gev: 125 }, { k: "tt", t: "Par top-antitop", gev: 346 }];
  B.dat11.UMBRAL = UMBRAL;
  B.w.f2_aceleradores = function (host) {
    var cuerpo = B.caja(host, "Simulador", "LHC: de la energía de los haces a las partículas que se pueden crear");
    cuerpo.innerHTML = '<div data-f></div><div class="w-plot"></div><div data-ctl></div><div data-p></div><div class="lectura anch"></div><p class="w-pie"></p>';
    var st = { x: Math.log10(6500), p: "h" }, ctl = U.ctl(cuerpo.querySelector("[data-ctl]")), lectura = cuerpo.querySelector(".lectura"), pie = cuerpo.querySelector(".w-pie"), sl;
    var g = new B.Plot(cuerpo.querySelector(".w-plot"), { xmin: -1, xmax: 4.2, ymin: 0, ymax: 10, w: 600, h: 210, etx: "log₁₀ √s (GeV)", etiqueta: "Energía de colisión frente a la energía en reposo de lo que se quiere crear" });
    var PRE = [{ k: "450", t: "Inyección (0,45 TeV/haz)", e: 450 }, { k: "4000", t: "2012 (4 TeV/haz)", e: 4000 }, { k: "6500", t: "Run 2 (6,5 TeV/haz)", e: 6500 }];
    U.fichas(cuerpo.querySelector("[data-f]"), PRE.map(function (p) { return { k: p.k, t: p.t }; }), "6500", function (k) { st.x = Math.log10(+k); sl.set(st.x); pinta(); });
    U.fichas(cuerpo.querySelector("[data-p]"), UMBRAL.map(function (u) { return { k: u.k, t: u.t }; }), "h", function (k) { st.p = k; pinta(); });
    sl = U.slider(ctl, { et: "E por haz", etq: "Energía de cada haz (escala logarítmica)", min: 0, max: 3.85, step: 0.01, val: st.x, on: function (v) { st.x = v; pinta(); }, fmt: function (v) { var E = Math.pow(10, v); return E < 1000 ? fmt(E, 1) + " GeV" : fmt(E / 1000, 2) + " TeV"; } });
    function pinta() {
      var Eb = Math.pow(10, st.x), gam = Eb / MPC2, v = C * Math.sqrt(1 - 1 / (gam * gam)), dif = C / (2 * gam * gam), rs = 2 * Eb;
      var u = UMBRAL.filter(function (z) { return z.k === st.p; })[0];
      g.limpiar();
      UMBRAL.forEach(function (z) { g.vertical(Math.log10(z.gev), { clase: z.k === st.p ? "c-ok" : "c-faint", dash: z.k === st.p ? "" : "3 5" }); });
      g.rect(-1, 3, Math.log10(rs), 7, { clase: rs >= u.gev ? "z-ok" : "z-pen" });
      g.vertical(Math.log10(rs), { clase: "c-red" });
      g.texto(Math.log10(u.gev), 9.2, u.t + " (" + (u.gev < 1 ? fmt(u.gev * 1000, 0) + " MeV" : fmt(u.gev, u.gev < 10 ? 2 : 0) + " GeV") + ")", { ancla: Math.log10(u.gev) > 2.4 ? "end" : "start", dx: Math.log10(u.gev) > 2.4 ? -4 : 4, clase: "ok" });
      g.texto(Math.log10(rs), 1.5, "√s = " + (rs < 1000 ? fmt(rs, 1) + " GeV" : fmt(rs / 1000, 2) + " TeV"), { ancla: Math.log10(rs) > 2.4 ? "end" : "start", dx: Math.log10(rs) > 2.4 ? -4 : 4, clase: "red" });
      lectura.innerHTML =
        lec("Energía de cada haz → √s", (Eb < 1000 ? fmt(Eb, 1) + " GeV" : fmt(Eb / 1000, 2) + " TeV") + "  →  " + (rs < 1000 ? fmt(rs, 1) + " GeV" : fmt(rs / 1000, 2) + " TeV"), "pen") +
        lec("γ de cada protón = E/(m_p c²)", fmt(gam, gam < 100 ? 3 : 1), "red") +
        lec("Velocidad del protón", gam < 20 ? fmt(v / C, 4) + " c" : fmt(v / C, 9) + " c", "") +
        lec("c − v", dif < 1e3 ? fmt(dif, 1) + " m/s" : num(dif, 2) + " m/s", "") +
        lec("Masa máxima que cabe en la colisión (√s/c²)", num(rs * 1e9 * QE / (C * C), 2) + " kg", "") +
        lec("¿Basta para crear " + u.t.toLowerCase() + "?", rs >= u.gev ? "sí: √s = " + fmt(rs / u.gev, 1) + " veces lo necesario" : "no: faltan " + fmt(u.gev - rs, 1) + " GeV", rs >= u.gev ? "ok" : "red");
      pie.innerHTML = "E = mc²: la energía de la colisión se convierte en masa de partículas nuevas. Un protón no es un punto: sus quarks se reparten la energía, así que en la práctica solo una parte está disponible en cada choque (por eso se necesitan muchísimos choques).";
    }
    pinta();
  };
})(typeof window !== "undefined" ? window : this);
