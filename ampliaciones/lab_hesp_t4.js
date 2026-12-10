/* ============================================================
   Historia de España · tema 4 · dos interactivos
   hesp_borbones: barra proporcional de los tres reinados (1700-1788) + control deslizante por años: quién reina y qué hitos han pasado.
   hesp_nplanta: los seis territorios de la Nueva Planta: pulsa uno para ver su decreto, qué perdió y qué conservó; modo «Pregúntame».
   Estilos inyectados desde aquí (no en estilos.css). Los datos se verifican con herramientas/verificar_historia_esp_t4.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".hb-barra { display: flex; gap: 2px; margin: 4px 0 6px; }",
    ".hb-seg { flex: 0 0 auto; min-width: 18px; border: 1.5px solid var(--line); border-radius: 6px; height: 46px; padding: 0; cursor: pointer; background: var(--bg-soft, var(--sheet)); color: var(--ink); font: 700 11px/1 var(--body); overflow: hidden; }",
    ".hb-seg:hover { border-color: var(--pen); }",
    ".hb-seg.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hb-seg:focus-visible, .hb-op:focus-visible, .hb-ch:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".hb-eje { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink-faint); margin: 0 0 10px; }",
    ".hb-det { border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; background: var(--sheet); margin-top: 8px; }",
    ".hb-det h5 { margin: 0 0 4px; font: 700 16px/1.3 var(--body); color: var(--ink); }",
    ".hb-det .hb-f { font-size: 12.5px; color: var(--pen); font-weight: 700; letter-spacing: .02em; }",
    ".hb-det ul { margin: 6px 0 0 18px; padding: 0; } .hb-det li { margin: 3px 0; line-height: 1.45; }",
    ".hb-sl { width: 100%; accent-color: var(--pen); }",
    ".hb-ano { font: 700 22px/1.2 var(--body); color: var(--ink); margin-top: 8px; } .hb-ano small { font-size: 13px; color: var(--ink-faint); font-weight: 500; }",
    ".hb-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".hb-lista li { padding: 6px 10px; margin: 4px 0; border-left: 3px solid var(--line); border-radius: 4px; color: var(--ink-faint); line-height: 1.4; }",
    ".hb-lista li.ya { border-left-color: var(--ok); color: var(--ink); background: var(--sheet); }",
    ".hb-lista li.ahora { border-left-color: var(--pen); font-weight: 600; }",
    ".hb-lista b { margin-right: 6px; }",
    ".hb-gr { margin: 8px 0 4px; font: 700 12px/1.3 var(--body); color: var(--ink-faint); text-transform: uppercase; letter-spacing: .04em; }",
    ".hb-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".hb-ch, .hb-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".hb-ch:hover, .hb-op:hover { border-color: var(--pen); }",
    ".hb-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hb-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".hb-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".hb-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".hb-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".hb-res { margin-top: 8px; font-weight: 600; }",
    ".hb-ins { display: inline-block; font: 700 11.5px/1 var(--body); padding: 4px 8px; border-radius: 10px; margin-right: 6px; border: 1.5px solid var(--line); color: var(--ink); }",
    ".hb-ins.leal { border-color: var(--ok); } .hb-ins.reb { border-color: var(--red, #c0392b); }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("hb-css")) return;
    var s = document.createElement("style"); s.id = "hb-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // ---------------------------------------------------------------- reinados
  var REINADOS = [
    { n: "Felipe V", c: "Felipe V (con el paréntesis de Luis I, 1724)", d: 1700, h: 1746,
      l: ["Guerra de Sucesión y Paz de Utrecht (1713); Nueva Planta (1707-1716).", "Secretarías de Despacho (1714) e intendentes (1718); Pactos de Familia (1733, 1743).", "Abdica en Luis I en enero de 1724; Luis muere en agosto y Felipe vuelve a reinar."] },
    { n: "Fernando VI", c: "Fernando VI", d: 1746, h: 1759,
      l: ["Neutralidad: paz con Francia y Gran Bretaña.", "Ensenada: Catastro (1749), intendentes restablecidos, Marina.", "Concordato de 1753; Tratado de Madrid con Portugal (1750)."] },
    { n: "Carlos III", c: "Carlos III", d: 1759, h: 1788,
      l: ["Despotismo ilustrado: Aranda, Campomanes, Floridablanca.", "Motín de Esquilache (1766) y expulsión de los jesuitas (1767).", "Libre comercio con América (1778) y Sierra Morena; muere el 14 de diciembre de 1788."] }
  ];
  var HITOS = [
    { a: 1700, t: "Muere Carlos II: Felipe de Anjou, heredero" }, { a: 1707, t: "Almansa y primeros Decretos de Nueva Planta" },
    { a: 1713, t: "Paz de Utrecht" }, { a: 1714, t: "Secretarías de Estado y del Despacho" },
    { a: 1718, t: "Ordenanza de intendentes" }, { a: 1733, t: "Primer Pacto de Familia" },
    { a: 1746, t: "Fernando VI, rey" }, { a: 1749, t: "Catastro de Ensenada" },
    { a: 1753, t: "Concordato con la Santa Sede" }, { a: 1759, t: "Carlos III, rey" },
    { a: 1766, t: "Motín de Esquilache" }, { a: 1767, t: "Expulsión de los jesuitas" },
    { a: 1778, t: "Libre comercio con América" }, { a: 1783, t: "Paz de Versalles: Menorca y Florida" },
    { a: 1788, t: "Muere Carlos III" }
  ];
  function reyEn(a) {
    for (var i = REINADOS.length - 1; i >= 0; i--) if (a >= REINADOS[i].d) return REINADOS[i];
    return REINADOS[0];
  }
  var TOTAL = 1788 - 1700;
  var ETQ = ["Felipe V", "FVI", "Carlos III"];

  B.w.hesp_borbones = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Los " + TOTAL + " años de 1700 a 1788, reinado a reinado");
    cuerpo.innerHTML = '<p class="w-intro">La barra respeta la duración real de cada reinado. Pulsa uno para leer sus ideas clave o mueve el control para ver quién reina en cada año.</p>' +
      '<div class="hb-barra">' + REINADOS.map(function (r, i) {
        return '<button type="button" class="hb-seg" data-i="' + i + '" style="flex-grow:' + (r.h - r.d) + '" title="' + r.c + '">' + ETQ[i] + "</button>";
      }).join("") + '</div><div class="hb-eje"><span>1700</span><span>1746</span><span>1759</span><span>1788</span></div>' +
      '<div class="hb-det" aria-live="polite"></div>' +
      '<div class="hb-ano"><span data-a>1700</span> <small data-r></small></div>' +
      '<input class="hb-sl" type="range" min="1700" max="1788" step="1" value="1700" aria-label="Año entre 1700 y 1788">' +
      '<div class="lectura anch" data-z></div>' +
      '<ul class="hb-lista">' + HITOS.map(function (h, i) { return '<li data-i="' + i + '"><b>' + h.a + "</b>" + h.t + "</li>"; }).join("") + "</ul>" +
      '<p class="w-pie">Felipe V reina más años (46) que Fernando VI y Carlos III juntos (42). Mucho de lo que parece «de los Borbones» nace en su largo reinado.</p>';
    var det = cuerpo.querySelector(".hb-det"), segs = cuerpo.querySelectorAll(".hb-seg"), sl = cuerpo.querySelector(".hb-sl"), lis = cuerpo.querySelectorAll(".hb-lista li");
    function ficha(r) {
      Array.prototype.forEach.call(segs, function (s, k) { s.classList.toggle("sel", REINADOS[k] === r); });
      det.innerHTML = "<h5>" + r.c + '</h5><div class="hb-f">' + r.d + " → " + r.h + " · " + (r.h - r.d) + " años</div><ul>" +
        r.l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    }
    function pintar() {
      var a = +sl.value, r = reyEn(a);
      var pas = HITOS.filter(function (h) { return h.a <= a; }), ult = pas.length - 1;
      cuerpo.querySelector("[data-a]").textContent = a;
      cuerpo.querySelector("[data-r]").textContent = "· reina " + r.n + " (año " + (a - r.d + 1) + " de su reinado)";
      cuerpo.querySelector("[data-z]").textContent = "Hitos cumplidos: " + pas.length + " de " + HITOS.length + " · han pasado " + (a - 1700) + " años desde 1700";
      Array.prototype.forEach.call(lis, function (li, i) { li.classList.toggle("ya", i <= ult); li.classList.toggle("ahora", i === ult); });
      ficha(r);
    }
    cuerpo.addEventListener("click", function (ev) {
      var s = ev.target.closest(".hb-seg");
      if (s) { var r = REINADOS[+s.getAttribute("data-i")]; sl.value = r.d; pintar(); }
    });
    sl.addEventListener("input", pintar);
    pintar();
  };

  // ---------------------------------------------------------------- Nueva Planta
  var NP = [
    { k: "Valencia", bando: "Austracista", a: 1707, f: "29 de junio de 1707", pierde: "Fueros, Cortes, Generalitat y también su derecho propio", cons: "Casi nada: se rige por las leyes de Castilla",
      q: "Su decreto es de 1707 y se aplicó con más dureza: perdió hasta su derecho propio." },
    { k: "Aragón", bando: "Austracista", a: 1707, f: "29 de junio de 1707", pierde: "Fueros, Cortes, Diputación y el Consejo de Aragón (suprimido ese año)", cons: "Derecho civil propio (restituido en 1711)",
      q: "Decreto de 1707 junto con Valencia, pero en 1711 recuperó su derecho civil." },
    { k: "Mallorca", bando: "Austracista", a: 1715, f: "28 de noviembre de 1715", pierde: "Instituciones propias del reino", cons: "Parte de su derecho civil",
      q: "Fue el último foco austracista en rendirse (1715) y su decreto es de ese año." },
    { k: "Cataluña", bando: "Austracista", a: 1716, f: "16 de enero de 1716", pierde: "Cortes, Generalitat, Consell de Cent y universidades propias", cons: "Buena parte del derecho civil; se crea la Audiencia, el capitán general y la Universidad de Cervera",
      q: "Su decreto es de 1716, tras la caída de Barcelona; se crea una Audiencia en castellano y la Universidad de Cervera." },
    { k: "Navarra", bando: "Borbónico", a: 0, f: "Sin decreto", pierde: "Nada esencial: sigue siendo un reino con sus instituciones", cons: "Cortes propias, virrey, derecho propio y sistema fiscal",
      q: "Leal a Felipe V: mantiene sus Cortes, su virrey y su régimen fiscal." },
    { k: "País Vasco", bando: "Borbónico", a: 0, f: "Sin decreto", pierde: "Nada importante", cons: "Fueros, Juntas Generales, Diputaciones y exenciones fiscales",
      q: "Álava, Vizcaya y Guipúzcoa: fieles a Felipe V, conservan sus Juntas y fueros." }
  ];
  B.hesp4 = { REINADOS: REINADOS, HITOS: HITOS, NP: NP };

  B.w.hesp_nplanta = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "La Nueva Planta, territorio a territorio");
    function fichas(leal) {
      return NP.map(function (c, i) { return (c.a === 0) === leal ? '<button type="button" class="hb-ch" data-i="' + i + '">' + c.k + "</button>" : ""; }).join("");
    }
    cuerpo.innerHTML = '<p class="w-intro">Cada territorio tuvo su fecha y su suerte, según el bando en la guerra. Pulsa uno para ver qué perdió y qué conservó.</p>' +
      '<div class="hb-gr">Apoyaron al archiduque: pierden sus instituciones</div><div class="hb-fich">' + fichas(false) + "</div>" +
      '<div class="hb-gr">Apoyaron a Felipe V: conservan sus fueros</div><div class="hb-fich">' + fichas(true) + "</div>" +
      '<div class="hb-det" aria-live="polite" data-det><p>Pulsa un territorio.</p></div>' +
      '<div class="hb-q"><button type="button" class="chip-btn" data-preg>Pregúntame</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Idea para la PAU: no hay una fecha única de la Nueva Planta (1707-1716). Aragón y Valencia, 1707; Mallorca, 1715; Cataluña, 1716.</p>';
    var det = cuerpo.querySelector("[data-det]"), btns = cuerpo.querySelectorAll(".hb-ch"), qq = cuerpo.querySelector("[data-qq]");
    var ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    cuerpo.addEventListener("click", function (ev) {
      var b = ev.target.closest(".hb-ch");
      if (b) {
        var c = NP[+b.getAttribute("data-i")];
        Array.prototype.forEach.call(btns, function (x) { x.classList.toggle("sel", x === b); });
        det.innerHTML = "<h5>" + c.k + '</h5><div class="hb-f"><span class="hb-ins ' + (c.a ? "reb" : "leal") + '">' + (c.a ? "Bando austracista" : "Bando borbónico") + "</span>" +
          (c.a ? "Decreto: " + c.f : "Sin decreto de Nueva Planta") + "</div><ul><li><b>Pierde:</b> " + c.pierde + "</li><li><b>Conserva:</b> " + c.cons + "</li></ul>";
        return;
      }
      if (ev.target.closest("[data-preg]")) {
        var orden = [3, 4, 0, 2, 5, 1];   // recorrido fijo: salen todos una vez
        actual = orden[turno % orden.length]; turno++; contada = false;
        var ops = [actual], k = (actual + 2) % NP.length;
        while (ops.length < 4) { if (ops.indexOf(k) < 0) ops.push(k); k = (k + 1) % NP.length; }
        ops.sort(function (x, y) { return ((x * 5 + turno) % 7) - ((y * 5 + turno) % 7); });
        qq.innerHTML = "<p><b>¿Qué territorio es?</b> " + NP[actual].q + '</p><div class="hb-fich">' +
          ops.map(function (i) { return '<button type="button" class="hb-op" data-o="' + i + '">' + NP[i].k + "</button>"; }).join("") + '</div><div class="hb-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".hb-op");
      if (o && actual >= 0 && !qq.querySelector(".hb-op.ok")) {
        var i = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (i === actual) ac++; }
        if (i === actual) { o.classList.add("ok"); res.textContent = "Correcto: " + NP[actual].k + (NP[actual].a ? " (decreto de " + NP[actual].a + ")." : ", que conservó sus fueros."); }
        else { o.classList.add("mal"); res.textContent = "No es ese; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
  };
})(typeof window !== "undefined" ? window : this);
