/* ============================================================
   Historia de España · tema 9 · dos interactivos
   hesp9_etapas: 17 hitos de 1902 a 1931 con filtro por etapa y modo «Pregúntame: ¿a qué etapa pertenece?».
   hesp9_crisis17: las tres crisis de 1917 (militar, política, social) en tres pestañas: quién, cuándo, qué pedían, cómo acabó.
   Estilos inyectados desde aquí (no en estilos.css). Datos verificados con herramientas/verificar_historia_esp_t9.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var ETAPAS = {
    A: "1902-1917 · Turnismo en crisis",
    B: "1917-1923 · Descomposición",
    C: "1923-1930 · Dictadura",
    D: "1930-1931 · Caída de la monarquía"
  };
  var EVENTOS = [
    { a: 1902, e: "A", n: "Alfonso XIII jura la Constitución", d: "El 17 de mayo de 1902, con 16 años, empieza a reinar de verdad." },
    { a: 1909, e: "A", n: "Semana Trágica de Barcelona", d: "Del 26 de julio al 2 de agosto: revuelta contra el envío de reservistas a Marruecos; Ferrer Guardia es fusilado el 13 de octubre." },
    { a: 1910, e: "A", n: "Se funda la CNT", d: "Sindicato anarcosindicalista, nacido en Barcelona; defiende la acción directa y la huelga general." },
    { a: 1912, e: "A", n: "Asesinato de Canalejas", d: "El 12 de noviembre, un anarquista mata al presidente liberal en la Puerta del Sol." },
    { a: 1914, e: "A", n: "Mancomunidad de Cataluña", d: "Unión de las cuatro diputaciones catalanas, presidida por Prat de la Riba; la disuelve Primo de Rivera en 1925." },
    { a: 1917, e: "B", n: "Triple crisis: Juntas, Asamblea y huelga general", d: "Verano de 1917: crisis militar, política y social a la vez." },
    { a: 1919, e: "B", n: "Huelga de La Canadiense", d: "Paraliza Barcelona y logra la jornada de 8 horas (decreto del 3 de abril)." },
    { a: 1921, e: "B", n: "Desastre de Annual", d: "El 22 de julio, derrota ante Abd el-Krim; miles de muertos y expediente Picasso." },
    { a: 1923, e: "C", n: "Golpe de Estado de Primo de Rivera", d: "El 13 de septiembre en Barcelona; el rey lo nombra jefe del Gobierno y se suspende la Constitución." },
    { a: 1924, e: "C", n: "Unión Patriótica", d: "Partido único oficialista, creado desde el Gobierno." },
    { a: 1925, e: "C", n: "Desembarco de Alhucemas", d: "El 8 de septiembre, con ayuda de Francia; abre el camino al fin de la guerra del Rif." },
    { a: 1929, e: "C", n: "Exposiciones de Barcelona y Sevilla", d: "Escaparate de las obras públicas y del Estado empresario de la Dictadura." },
    { a: 1930, e: "D", n: "Dimisión de Primo de Rivera", d: "El 28 de enero; le sigue la «dictablanda» de Berenguer." },
    { a: 1930, e: "D", n: "Pacto de San Sebastián", d: "El 17 de agosto: los republicanos pactan derribar la monarquía y forman un Comité revolucionario." },
    { a: 1930, e: "D", n: "Sublevación de Jaca", d: "El 12 de diciembre; fracasa y fusilan a Galán y García Hernández." },
    { a: 1931, e: "D", n: "Elecciones municipales", d: "El 12 de abril: las candidaturas republicano-socialistas ganan en las grandes ciudades." },
    { a: 1931, e: "D", n: "Proclamación de la Segunda República", d: "El 14 de abril; Alfonso XIII sale de España." }
  ];
  var CRISIS = [
    { k: "m", t: "Militar", quien: "Las Juntas de Defensa: oficiales del Ejército en la Península.", cuando: "Junio de 1917", pedian: "Mejores sueldos y ascensos por antigüedad, no por méritos de guerra en África.", fin: "El Gobierno de Dato las reconoció y cedió: el Ejército se hizo árbitro político." },
    { k: "p", t: "Política", quien: "Parlamentarios de la Lliga, republicanos y socialistas, con Cambó.", cuando: "19 de julio de 1917", pedian: "Cortes constituyentes y reformas para acabar con el turnismo.", fin: "El Gobierno la disolvió con la fuerza pública; no logró cambios inmediatos." },
    { k: "s", t: "Social", quien: "UGT y PSOE (después, también la CNT): Largo Caballero, Besteiro…", cuando: "13-18 de agosto de 1917", pedian: "Un gobierno provisional y cambios políticos y económicos; contra la carestía.", fin: "El Ejército la reprimió; el Comité de huelga fue condenado, y luego amnistiado." }
  ];

  var CSS = [
    ".h9-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".h9-ch, .h9-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".h9-ch:hover, .h9-op:hover { border-color: var(--pen); }",
    ".h9-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".h9-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".h9-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".h9-ch:focus-visible, .h9-op:focus-visible, .h9-it:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h9-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".h9-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".h9-res { margin-top: 8px; font-weight: 600; }",
    ".h9-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".h9-it { display: block; width: 100%; text-align: left; border: 0; border-left: 4px solid var(--line); background: none; color: var(--ink); font: 14px/1.4 var(--body); padding: 6px 10px; margin: 3px 0; cursor: pointer; border-radius: 4px; }",
    ".h9-it:hover, .h9-it.sel { background: var(--sheet); }",
    ".h9-it.sel { font-weight: 600; }",
    ".h9-it[data-e=A] { border-left-color: var(--ok); }",
    ".h9-it[data-e=B] { border-left-color: var(--pen); }",
    ".h9-it[data-e=C] { border-left-color: var(--red, #c0392b); }",
    ".h9-it[data-e=D] { border-left-color: var(--ink); }",
    ".h9-it b { margin-right: 6px; }",
    ".h9-d { margin: 2px 0 6px 14px; font-size: 13.5px; line-height: 1.5; }",
    ".h9-card { border: 1.5px solid var(--line); border-radius: 12px; padding: 10px 14px; background: var(--sheet); margin-top: 8px; line-height: 1.5; }",
    ".h9-card dt { font-weight: 700; margin-top: 6px; }",
    ".h9-card dd { margin: 0; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h9-css")) return;
    var s = document.createElement("style"); s.id = "h9-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  B.w.hesp9_etapas = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Las cuatro etapas, hito a hito");
    cuerpo.innerHTML = '<p class="w-intro">Filtra por etapa y pulsa un hito. Luego prueba el modo «Pregúntame».</p>' +
      '<div class="h9-fich">' + [["", "Todas"], ["A", "A · 1902-1917"], ["B", "B · 1917-1923"], ["C", "C · 1923-1930"], ["D", "D · 1930-1931"]].map(function (f, i) {
        return '<button type="button" class="h9-ch' + (i ? "" : " sel") + '" data-f="' + f[0] + '">' + f[1] + "</button>";
      }).join("") + "</div>" +
      '<ul class="h9-lista" data-l></ul>' +
      '<div class="h9-q"><button type="button" class="chip-btn" data-preg>Pregúntame: ¿a qué etapa pertenece?</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Truco: A = turnismo en crisis; B = 1917; C = Primo de Rivera; D = dictablanda y República.</p>';
    var filtro = "", abierto = -1, ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    var qq = cuerpo.querySelector("[data-qq]");
    function lista() {
      cuerpo.querySelector("[data-l]").innerHTML = EVENTOS.map(function (h, i) {
        if (filtro && h.e !== filtro) return "";
        return '<li><button type="button" class="h9-it' + (i === abierto ? " sel" : "") + '" data-e="' + h.e + '" data-i="' + i + '"><b>' + h.a + "</b>" + h.n + "</button>" +
          (i === abierto ? '<div class="h9-d"><i>' + ETAPAS[h.e] + ".</i> " + h.d + "</div>" : "") + "</li>";
      }).join("");
    }
    cuerpo.addEventListener("click", function (ev) {
      var f = ev.target.closest("[data-f]");
      if (f) {
        filtro = f.getAttribute("data-f"); abierto = -1;
        Array.prototype.forEach.call(cuerpo.querySelectorAll("[data-f]"), function (x) { x.classList.toggle("sel", x === f); });
        lista(); return;
      }
      var it = ev.target.closest(".h9-it");
      if (it) { var i = +it.getAttribute("data-i"); abierto = abierto === i ? -1 : i; lista(); return; }
      if (ev.target.closest("[data-preg]")) {
        var orden = [7, 3, 12, 9, 1, 15, 5, 10, 14, 0, 13, 6];
        actual = orden[turno % orden.length]; turno++; contada = false;
        qq.innerHTML = "<p><b>¿A qué etapa pertenece?</b> " + EVENTOS[actual].n + " (" + EVENTOS[actual].a + ')</p><div class="h9-fich">' +
          ["A", "B", "C", "D"].map(function (e) { return '<button type="button" class="h9-op" data-o="' + e + '">' + ETAPAS[e] + "</button>"; }).join("") + '</div><div class="h9-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".h9-op");
      if (o && actual >= 0 && !qq.querySelector(".h9-op.ok")) {
        var e = o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (e === EVENTOS[actual].e) ac++; }
        if (e === EVENTOS[actual].e) { o.classList.add("ok"); res.textContent = "Correcto: " + EVENTOS[actual].d; }
        else { o.classList.add("mal"); res.textContent = "No es esa etapa; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
    lista();
  };

  B.w.hesp9_crisis17 = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "La triple crisis de 1917");
    cuerpo.innerHTML = '<p class="w-intro">Pulsa cada crisis para ver quién la protagonizó, cuándo ocurrió, qué pedía y cómo acabó.</p>' +
      '<div class="h9-fich">' + CRISIS.map(function (c, i) { return '<button type="button" class="h9-ch' + (i ? "" : " sel") + '" data-c="' + i + '">' + c.t + "</button>"; }).join("") + "</div>" +
      '<dl class="h9-card" data-card></dl>' +
      '<p class="w-pie">Las tres se sofocaron, pero el Ejército salió reforzado y el sistema, tocado.</p>';
    function pinta(i) {
      var c = CRISIS[i];
      cuerpo.querySelector("[data-card]").innerHTML = "<dt>¿Quién?</dt><dd>" + c.quien + "</dd><dt>¿Cuándo?</dt><dd>" + c.cuando + "</dd><dt>¿Qué pedían?</dt><dd>" + c.pedian + "</dd><dt>¿Cómo acabó?</dt><dd>" + c.fin + "</dd>";
    }
    cuerpo.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-c]");
      if (!b) return;
      Array.prototype.forEach.call(cuerpo.querySelectorAll("[data-c]"), function (x) { x.classList.toggle("sel", x === b); });
      pinta(+b.getAttribute("data-c"));
    });
    pinta(0);
  };

  B.hesp9 = { EVENTOS: EVENTOS, CRISIS: CRISIS, ETAPAS: ETAPAS };
})(typeof window !== "undefined" ? window : this);
