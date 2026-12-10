/* ============================================================
   Historia de España · tema 3 · dos interactivos
   hesp_reinados: barra proporcional de los reinados (1474-1700) + control deslizante por años: quién reina y qué hitos han pasado.
   hesp_consejos: esquema del sistema polisinodial: pulsa un Consejo y lee qué hacía; modo «Pregúntame» para practicar.
   Estilos inyectados desde aquí (no en estilos.css). Los datos se verifican con herramientas/verificar_historia_esp_t3.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".hm-barra { display: flex; gap: 2px; margin: 4px 0 6px; }",
    ".hm-seg { flex: 0 0 auto; min-width: 18px; border: 1.5px solid var(--line); border-radius: 6px; height: 46px; padding: 0; cursor: pointer; background: var(--bg-soft, var(--sheet)); color: var(--ink); font: 700 11px/1 var(--body); overflow: hidden; }",
    ".hm-seg:hover { border-color: var(--pen); }",
    ".hm-seg.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hm-seg:focus-visible, .hm-op:focus-visible, .hm-ch:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".hm-eje { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink-faint); margin: 0 0 10px; }",
    ".hm-det { border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; background: var(--sheet); margin-top: 8px; }",
    ".hm-det h5 { margin: 0 0 4px; font: 700 16px/1.3 var(--body); color: var(--ink); }",
    ".hm-det .hm-f { font-size: 12.5px; color: var(--pen); font-weight: 700; letter-spacing: .02em; }",
    ".hm-det ul { margin: 6px 0 0 18px; padding: 0; } .hm-det li { margin: 3px 0; line-height: 1.45; }",
    ".hm-sl { width: 100%; accent-color: var(--pen); }",
    ".hm-ano { font: 700 22px/1.2 var(--body); color: var(--ink); margin-top: 8px; } .hm-ano small { font-size: 13px; color: var(--ink-faint); font-weight: 500; }",
    ".hm-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".hm-lista li { padding: 6px 10px; margin: 4px 0; border-left: 3px solid var(--line); border-radius: 4px; color: var(--ink-faint); line-height: 1.4; }",
    ".hm-lista li.ya { border-left-color: var(--ok); color: var(--ink); background: var(--sheet); }",
    ".hm-lista li.ahora { border-left-color: var(--pen); font-weight: 600; }",
    ".hm-lista b { margin-right: 6px; }",
    ".hm-rey { text-align: center; font: 700 14px/1.3 var(--body); border: 2px solid var(--pen); color: var(--pen); border-radius: 10px; padding: 8px 10px; margin: 4px auto 10px; max-width: 320px; }",
    ".hm-gr { margin: 8px 0 4px; font: 700 12px/1.3 var(--body); color: var(--ink-faint); text-transform: uppercase; letter-spacing: .04em; }",
    ".hm-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".hm-ch, .hm-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".hm-ch:hover, .hm-op:hover { border-color: var(--pen); }",
    ".hm-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hm-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".hm-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".hm-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".hm-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".hm-res { margin-top: 8px; font-weight: 600; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("hm-css")) return;
    var s = document.createElement("style"); s.id = "hm-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // ---------------------------------------------------------------- reinados
  var REINADOS = [
    { n: "Reyes Católicos", c: "Isabel y Fernando", d: 1474, h: 1516,
      l: ["Isabel, reina de Castilla desde 1474; Fernando, rey de Aragón desde 1479: unión dinástica.", "Inquisición (1478), Granada y la expulsión de los judíos (1492), Colón y Tordesillas (1494).", "Navarra se conquista en 1512; Fernando muere en 1516 y hereda su nieto Carlos."] },
    { n: "Carlos I", c: "Carlos I (Carlos V del Imperio)", d: 1516, h: 1556,
      l: ["Reúne la herencia de cuatro abuelos y es elegido emperador en 1519.", "Comunidades (derrota de Villalar, 1521) y Germanías: revueltas interiores.", "Guerras contra Francia, los protestantes y los turcos; abdica en 1556 y muere en Yuste en 1558."] },
    { n: "Felipe II", c: "Felipe II", d: 1556, h: 1598,
      l: ["Corte fija en Madrid (1561), El Escorial y sistema de Consejos (polisinodial).", "Lepanto (1571), rebelión de Flandes, anexión de Portugal (1580) y Armada (1588).", "Cuatro bancarrotas: el imperio cuesta más de lo que Castilla puede pagar."] },
    { n: "Felipe III", c: "Felipe III", d: 1598, h: 1621,
      l: ["Gobierna con un valido, el duque de Lerma.", "Paz con Inglaterra (1604), tregua de los Doce Años con Holanda (1609).", "Expulsión de los moriscos (1609-1614)."] },
    { n: "Felipe IV", c: "Felipe IV", d: 1621, h: 1665,
      l: ["Valido: el conde-duque de Olivares (1621-1643) y su Unión de Armas.", "Guerra de los Treinta Años; crisis de 1640 (Cataluña y Portugal).", "Westfalia (1648), Paz de los Pirineos (1659); Velázquez y Calderón."] },
    { n: "Carlos II", c: "Carlos II «el Hechizado»", d: 1665, h: 1700,
      l: ["Rey niño: regencia de su madre, Mariana de Austria, hasta 1675.", "Guerras perdidas contra Luis XIV; estabilización monetaria en 1680.", "Muere en 1700 sin hijos y sin que haya acuerdo sobre su sucesor: fin de los Austrias."] }
  ];
  var HITOS = [
    { a: 1478, t: "Inquisición" }, { a: 1492, t: "Granada, expulsión de los judíos y llegada de Colón a América" },
    { a: 1494, t: "Tratado de Tordesillas" }, { a: 1516, t: "Muere Fernando; hereda Carlos I" },
    { a: 1519, t: "Carlos I, elegido emperador" }, { a: 1521, t: "Villalar: derrota de los comuneros" },
    { a: 1556, t: "Abdica Carlos I; reina Felipe II" }, { a: 1571, t: "Batalla de Lepanto" },
    { a: 1580, t: "Felipe II, rey de Portugal" }, { a: 1588, t: "Fracaso de la Armada «Invencible»" },
    { a: 1609, t: "Expulsión de los moriscos y tregua de los Doce Años" }, { a: 1640, t: "Sublevaciones de Cataluña y Portugal" },
    { a: 1648, t: "Paz de Westfalia: se reconoce Holanda" }, { a: 1659, t: "Paz de los Pirineos con Francia" },
    { a: 1700, t: "Muere Carlos II sin hijos" }
  ];
  function reyEn(a) {
    for (var i = REINADOS.length - 1; i >= 0; i--) if (a >= REINADOS[i].d) return REINADOS[i];
    return REINADOS[0];
  }
  var TOTAL = 1700 - 1474;
  var ETQ = ["RRCC", "CI", "FII", "FIII", "FIV", "CII"];   // etiquetas cortas de la barra (el título completo está en title)

  B.w.hesp_reinados = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Los " + TOTAL + " años de 1474 a 1700, reinado a reinado");
    cuerpo.innerHTML = '<p class="w-intro">La barra respeta la duración real de cada reinado. Pulsa uno para leer sus ideas clave o mueve el control para ver quién reina en cada año.</p>' +
      '<div class="hm-barra">' + REINADOS.map(function (r, i) {
        return '<button type="button" class="hm-seg" data-i="' + i + '" style="flex-grow:' + (r.h - r.d) + '" title="' + r.c + '">' + ETQ[i] + "</button>";
      }).join("") + '</div><div class="hm-eje"><span>1474</span><span>1556</span><span>1700</span></div>' +
      '<div class="hm-det" aria-live="polite"></div>' +
      '<div class="hm-ano"><span data-a>1474</span> <small data-r></small></div>' +
      '<input class="hm-sl" type="range" min="1474" max="1700" step="1" value="1474" aria-label="Año entre 1474 y 1700">' +
      '<div class="lectura anch" data-z></div>' +
      '<ul class="hm-lista">' + HITOS.map(function (h, i) { return '<li data-i="' + i + '"><b>' + h.a + "</b>" + h.t + "</li>"; }).join("") + "</ul>" +
      '<p class="w-pie">Los Austrias mayores (Carlos I y Felipe II) suman 82 años; los menores, 102. Fíjate en que ¡reinan más tiempo los de la decadencia!</p>';
    var det = cuerpo.querySelector(".hm-det"), segs = cuerpo.querySelectorAll(".hm-seg"), sl = cuerpo.querySelector(".hm-sl"), lis = cuerpo.querySelectorAll(".hm-lista li");
    function ficha(r) {
      Array.prototype.forEach.call(segs, function (s, k) { s.classList.toggle("sel", REINADOS[k] === r); });
      det.innerHTML = "<h5>" + r.c + '</h5><div class="hm-f">' + r.d + " → " + r.h + " · " + (r.h - r.d) + " años</div><ul>" +
        r.l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    }
    function pintar() {
      var a = +sl.value, r = reyEn(a);
      var pas = HITOS.filter(function (h) { return h.a <= a; }), ult = pas.length - 1;
      cuerpo.querySelector("[data-a]").textContent = a;
      cuerpo.querySelector("[data-r]").textContent = "· reina " + r.c + " (año " + (a - r.d + 1) + " de su reinado)";
      cuerpo.querySelector("[data-z]").textContent = "Hitos cumplidos: " + pas.length + " de " + HITOS.length + " · han pasado " + (a - 1474) + " años desde 1474";
      Array.prototype.forEach.call(lis, function (li, i) { li.classList.toggle("ya", i <= ult); li.classList.toggle("ahora", i === ult); });
      ficha(r);
    }
    cuerpo.addEventListener("click", function (ev) {
      var s = ev.target.closest(".hm-seg");
      if (s) { var r = REINADOS[+s.getAttribute("data-i")]; sl.value = r.d; pintar(); }
    });
    sl.addEventListener("input", pintar);
    pintar();
  };

  // ---------------------------------------------------------------- consejos (sistema polisinodial)
  var CONSEJOS = [
    { k: "Castilla", g: 0, c: "Consejo de Castilla", q: "Reyes Católicos (reorganizado en 1480)", f: "El más importante: gobierno, justicia y administración de la Corona de Castilla; propone cargos y asesora al rey." },
    { k: "Aragón", g: 0, c: "Consejo de Aragón", q: "Reyes Católicos", f: "Gobierna los reinos de la Corona de Aragón (Aragón, Valencia, Cataluña), respetando sus leyes propias o fueros." },
    { k: "Indias", g: 0, c: "Consejo de Indias", q: "Carlos I (1524)", f: "Gobierna y legisla para América: propone virreyes y gobernadores, y es el tribunal supremo de las Indias." },
    { k: "Italia", g: 0, c: "Consejo de Italia", q: "Carlos I (≈1555)", f: "Se ocupa de los territorios italianos: Nápoles, Sicilia, Cerdeña y Milán." },
    { k: "Portugal", g: 0, c: "Consejo de Portugal", q: "Felipe II (1582)", f: "Gobierna Portugal y su imperio tras la unión de 1580, que respeta sus leyes." },
    { k: "Flandes", g: 0, c: "Consejo de Flandes", q: "Felipe II (1588)", f: "Se ocupa de los Países Bajos y del Franco Condado." },
    { k: "Estado", g: 1, c: "Consejo de Estado", q: "Carlos I (≈1526; reformado desde 1521)", f: "Política exterior: guerra, paz y diplomacia. Lo forman nobles y consejeros de confianza del rey." },
    { k: "Guerra", g: 1, c: "Consejo de Guerra", q: "Carlos I", f: "Organiza el ejército y la defensa de la Monarquía." },
    { k: "Hacienda", g: 1, c: "Consejo de Hacienda", q: "Carlos I (1523)", f: "Administra los ingresos y gastos de la Corona y negocia los préstamos con los banqueros." },
    { k: "Inquisición", g: 1, c: "Consejo de la Suprema Inquisición", q: "Reyes Católicos (1483)", f: "Dirige la Inquisición, el único tribunal con jurisdicción en toda la Monarquía." },
    { k: "Órdenes", g: 1, c: "Consejo de Órdenes", q: "Reyes Católicos", f: "Administra las Órdenes Militares (Santiago, Calatrava, Alcántara), cuyas tierras controla el rey." }
  ];
  B.hesp3 = { REINADOS: REINADOS, HITOS: HITOS, CONSEJOS: CONSEJOS };

  B.w.hesp_consejos = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "El sistema polisinodial de Felipe II");
    function fichas(g) {
      return CONSEJOS.map(function (c, i) { return c.g === g ? '<button type="button" class="hm-ch" data-i="' + i + '">' + c.k + "</button>" : ""; }).join("");
    }
    cuerpo.innerHTML = '<p class="w-intro">Polisinodial = gobierno por muchos Consejos (<i>sínodos</i>). El rey decide, pero oye a sus Consejos y firma lo que le proponen. Pulsa uno para ver qué hacía.</p>' +
      '<div class="hm-rey">EL REY (decide) · Secretarios y validos</div>' +
      '<div class="hm-gr">Consejos territoriales (por lugar)</div><div class="hm-fich">' + fichas(0) + "</div>" +
      '<div class="hm-gr">Consejos temáticos (por materia)</div><div class="hm-fich">' + fichas(1) + "</div>" +
      '<div class="hm-det" aria-live="polite" data-det><p>Pulsa un Consejo.</p></div>' +
      '<div class="hm-q"><button type="button" class="chip-btn" data-preg>Pregúntame</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Idea para la PAU: los Consejos dan unidad a la Monarquía sin uniformarla; cada territorio conserva sus leyes. Eso explica también las revueltas de 1640.</p>';
    var det = cuerpo.querySelector("[data-det]"), btns = cuerpo.querySelectorAll(".hm-ch"), qq = cuerpo.querySelector("[data-qq]");
    var ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    cuerpo.addEventListener("click", function (ev) {
      var b = ev.target.closest(".hm-ch");
      if (b) {
        var c = CONSEJOS[+b.getAttribute("data-i")];
        Array.prototype.forEach.call(btns, function (x) { x.classList.toggle("sel", x === b); });
        det.innerHTML = "<h5>" + c.c + '</h5><div class="hm-f">' + (c.g ? "Por materia" : "Por territorio") + " · creado por: " + c.q + "</div><p>" + c.f + "</p>";
        return;
      }
      if (ev.target.closest("[data-preg]")) {
        var orden = [3, 6, 9, 0, 8, 2, 7, 5, 1, 10, 4];   // un recorrido fijo: todos los Consejos salen una vez
        actual = orden[turno % orden.length]; turno++; contada = false;
        var ops = [actual], k = (actual + 3) % CONSEJOS.length;
        while (ops.length < 4) { if (ops.indexOf(k) < 0) ops.push(k); k = (k + 2) % CONSEJOS.length; }
        ops.sort(function (x, y) { return ((x * 7 + turno) % 11) - ((y * 7 + turno) % 11); });
        qq.innerHTML = "<p><b>¿Qué Consejo es?</b> " + CONSEJOS[actual].f + '</p><div class="hm-fich">' +
          ops.map(function (i) { return '<button type="button" class="hm-op" data-o="' + i + '">' + CONSEJOS[i].k + "</button>"; }).join("") + '</div><div class="hm-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".hm-op");
      if (o && actual >= 0 && !qq.querySelector(".hm-op.ok")) {
        var i = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (i === actual) ac++; }
        if (i === actual) {
          o.classList.add("ok"); res.textContent = "Correcto: " + CONSEJOS[actual].c + ", creado por " + CONSEJOS[actual].q + ".";
          cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
        } else { o.classList.add("mal"); res.textContent = "No es ese; prueba otra vez."; cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n; }
      }
    });
  };
})(typeof window !== "undefined" ? window : this);
