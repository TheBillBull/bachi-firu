/* ============================================================
   Historia de España · tema 8 · dos interactivos
   hesp8_cifras: barras con población, ferrocarril y Madrid; pulsa una barra para ver el cambio respecto a la anterior.
   hesp8_obrero: hitos del movimiento obrero (1821-1890) con filtro por corriente y modo «Pregúntame: ¿en qué año?».
   Estilos inyectados desde aquí (no en estilos.css). Datos verificados con herramientas/verificar_historia_esp_t8.py.
   Las cifras de población y ferrocarril son aproximadas (censos del INE y bibliografía), redondeadas.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".hf-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".hf-ch, .hf-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".hf-ch:hover, .hf-op:hover { border-color: var(--pen); }",
    ".hf-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hf-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".hf-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".hf-ch:focus-visible, .hf-op:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".hf-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".hf-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".hf-res { margin-top: 8px; font-weight: 600; }",
    ".h8-bars { margin: 8px 0; }",
    ".h8-row { display: flex; align-items: center; gap: 8px; width: 100%; border: 1.5px solid transparent; background: none; padding: 4px 6px; margin: 2px 0; border-radius: 8px; cursor: pointer; font: 600 13px/1.2 var(--body); color: var(--ink); text-align: left; }",
    ".h8-row:hover { border-color: var(--pen); }",
    ".h8-row.sel { border-color: var(--pen); background: var(--sheet); }",
    ".h8-row:focus-visible, .h8-it:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h8-a { flex: 0 0 44px; }",
    ".h8-pista { flex: 1 1 auto; background: var(--line); border-radius: 5px; height: 22px; overflow: hidden; min-width: 40px; }",
    ".h8-fill { display: block; height: 100%; background: var(--pen); border-radius: 5px; }",
    ".h8-v { flex: 0 0 auto; min-width: 82px; text-align: right; }",
    ".h8-lec { border: 1.5px solid var(--line); border-radius: 12px; padding: 10px 14px; background: var(--sheet); margin-top: 8px; line-height: 1.5; }",
    ".h8-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".h8-it { display: block; width: 100%; text-align: left; border: 0; border-left: 4px solid var(--line); background: none; color: var(--ink); font: 14px/1.4 var(--body); padding: 6px 10px; margin: 3px 0; cursor: pointer; border-radius: 4px; }",
    ".h8-it:hover { background: var(--sheet); }",
    ".h8-it.sel { background: var(--sheet); font-weight: 600; }",
    ".h8-it[data-t=a] { border-left-color: var(--red, #c0392b); }",
    ".h8-it[data-t=s] { border-left-color: var(--pen); }",
    ".h8-it[data-t=o] { border-left-color: var(--ok); }",
    ".h8-it b { margin-right: 6px; }",
    ".h8-d { margin: 2px 0 6px 14px; font-size: 13.5px; color: var(--ink); line-height: 1.5; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h8-css")) return;
    var s = document.createElement("style"); s.id = "h8-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  function num(x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function dec(x) { return String(x).replace(".", ","); }

  // ---------------------------------------------------------------- cifras (aproximadas)
  var SERIES = [
    { k: "Población", u: "millones de habitantes", dec: true, p: [[1797, 10.5], [1857, 15.5], [1900, 18.6]],
      n: "Censos de 1797 (Godoy), 1857 y 1900; cifras redondeadas." },
    { k: "Ferrocarril", u: "km de línea", dec: false, p: [[1848, 28], [1855, 475], [1866, 5000], [1900, 13000]],
      n: "Barcelona-Mataró (1848), y red en servicio en 1855, 1866 y 1900; cifras aproximadas." },
    { k: "Madrid", u: "habitantes", dec: false, p: [[1857, 280000], [1900, 540000]],
      n: "Madrid capital según los censos; cifras redondeadas." }
  ];

  B.w.hesp8_cifras = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Tres series en barras: población, ferrocarril y Madrid");
    cuerpo.innerHTML = '<p class="w-intro">Elige una serie y pulsa una barra: verás cuántas veces creció respecto a la anterior y a qué ritmo anual.</p>' +
      '<div class="hf-fich">' + SERIES.map(function (s, i) { return '<button type="button" class="hf-ch' + (i ? "" : " sel") + '" data-s="' + i + '">' + s.k + "</button>"; }).join("") + "</div>" +
      '<div class="h8-bars" data-b></div><div class="h8-lec" aria-live="polite" data-lec></div><p class="w-pie" data-n></p>';
    var cur = 0, sel = 0;
    function fmt(s, v) { return s.dec ? dec(v) : num(v); }
    function pintar() {
      var s = SERIES[cur], max = s.p[s.p.length - 1][1];
      cuerpo.querySelector("[data-b]").innerHTML = s.p.map(function (q, i) {
        return '<button type="button" class="h8-row' + (i === sel ? " sel" : "") + '" data-i="' + i + '"><span class="h8-a">' + q[0] + '</span><span class="h8-pista"><span class="h8-fill" style="width:' + Math.max(2, Math.round(100 * q[1] / max)) + '%"></span></span><span class="h8-v">' + fmt(s, q[1]) + "</span></button>";
      }).join("");
      var q = s.p[sel], t = "<b>" + q[0] + ":</b> ≈ " + fmt(s, q[1]) + " " + s.u + ".";
      if (sel > 0) {
        var a = s.p[sel - 1], f = q[1] / a[1], r = (Math.pow(f, 1 / (q[0] - a[0])) - 1) * 100;
        t += " Respecto a " + a[0] + " (" + (q[0] - a[0]) + " años): ×" + dec(f.toFixed(1)) + ", un " + dec(r.toFixed(1)) + " % anual.";
      } else { t += " Es el punto de partida de la serie."; }
      cuerpo.querySelector("[data-lec]").innerHTML = t;
      cuerpo.querySelector("[data-n]").textContent = s.n;
    }
    cuerpo.addEventListener("click", function (ev) {
      var c = ev.target.closest(".hf-ch");
      if (c) {
        cur = +c.getAttribute("data-s"); sel = SERIES[cur].p.length - 1;
        Array.prototype.forEach.call(cuerpo.querySelectorAll(".hf-ch"), function (x) { x.classList.toggle("sel", x === c); });
        pintar(); return;
      }
      var r = ev.target.closest(".h8-row");
      if (r) { sel = +r.getAttribute("data-i"); pintar(); }
    });
    sel = SERIES[0].p.length - 1;
    pintar();
  };

  // ---------------------------------------------------------------- movimiento obrero
  // t: o = antecedente o contexto legal, a = anarquismo, s = socialismo
  var OBRERO = [
    { a: 1821, t: "o", n: "Alcoy: destrucción de máquinas", d: "Ludismo: obreros textiles destruyen máquinas que temen que les quiten el empleo." },
    { a: 1835, t: "o", n: "Barcelona: incendio de la fábrica Bonaplata", d: "En una bullanga, la multitud incendia la primera fábrica de vapor de España (1832)." },
    { a: 1840, t: "o", n: "Sociedad de tejedores de Barcelona", d: "Primera asociación obrera estable: se pasa de romper máquinas a organizarse." },
    { a: 1855, t: "o", n: "Primera huelga general", d: "En Cataluña, con el lema «Asociación o muerte», durante el Bienio Progresista." },
    { a: 1864, t: "o", n: "Se funda la AIT en Londres", d: "La Primera Internacional reúne a marxistas y anarquistas bajo un mismo nombre." },
    { a: 1868, t: "a", n: "Llega Fanelli a Madrid y Barcelona", d: "El italiano Giuseppe Fanelli, discípulo de Bakunin, funda los primeros grupos de la AIT en España." },
    { a: 1870, t: "a", n: "Federación Regional Española", d: "Congreso obrero de Barcelona: nace la FRE, rama española de la AIT y de mayoría anarquista." },
    { a: 1879, t: "s", n: "Se funda el PSOE", d: "El 2 de mayo, en Madrid, con Pablo Iglesias: partido marxista para conquistar el poder político." },
    { a: 1881, t: "a", n: "Federación de Trabajadores de la Región Española", d: "Con Sagasta se legalizan las asociaciones y los anarquistas fundan la FTRE en Barcelona." },
    { a: 1887, t: "o", n: "Ley de Asociaciones", d: "Sagasta da un cauce legal a partidos y sindicatos." },
    { a: 1888, t: "s", n: "Se funda la UGT", d: "En Barcelona, el 12 de agosto: sindicato socialista, que crecerá en Madrid, Vizcaya y Asturias." },
    { a: 1890, t: "o", n: "Primer 1 de mayo y sufragio universal masculino", d: "Los trabajadores celebran por primera vez su día; ese año se aprueba el sufragio universal masculino." }
  ];
  var NOM = { o: "Antecedentes y leyes", a: "Anarquismo", s: "Socialismo" };

  B.w.hesp8_obrero = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "El movimiento obrero, hito a hito");
    cuerpo.innerHTML = '<p class="w-intro">Filtra por corriente y pulsa un hito para leerlo. Luego prueba el modo «Pregúntame».</p>' +
      '<div class="hf-fich">' + [["", "Todos"], ["o", "Antecedentes y leyes"], ["a", "Anarquismo"], ["s", "Socialismo"]].map(function (f, i) { return '<button type="button" class="hf-ch' + (i ? "" : " sel") + '" data-f="' + f[0] + '">' + f[1] + "</button>"; }).join("") + "</div>" +
      '<ul class="h8-lista" data-l></ul>' +
      '<div class="hf-q"><button type="button" class="chip-btn" data-preg>Pregúntame: ¿en qué año?</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Truco: anarquismo = FRE (1870) y FTRE (1881); socialismo = PSOE (1879) y UGT (1888).</p>';
    var filtro = "", abierto = -1, ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    var qq = cuerpo.querySelector("[data-qq]");
    function lista() {
      cuerpo.querySelector("[data-l]").innerHTML = OBRERO.map(function (h, i) {
        if (filtro && h.t !== filtro) return "";
        return '<li><button type="button" class="h8-it' + (i === abierto ? " sel" : "") + '" data-t="' + h.t + '" data-i="' + i + '"><b>' + h.a + "</b>" + h.n + "</button>" +
          (i === abierto ? '<div class="h8-d"><i>' + NOM[h.t] + ".</i> " + h.d + "</div>" : "") + "</li>";
      }).join("");
    }
    cuerpo.addEventListener("click", function (ev) {
      var f = ev.target.closest("[data-f]");
      if (f) {
        filtro = f.getAttribute("data-f"); abierto = -1;
        Array.prototype.forEach.call(cuerpo.querySelectorAll("[data-f]"), function (x) { x.classList.toggle("sel", x === f); });
        lista(); return;
      }
      var it = ev.target.closest(".h8-it");
      if (it) { var i = +it.getAttribute("data-i"); abierto = abierto === i ? -1 : i; lista(); return; }
      if (ev.target.closest("[data-preg]")) {
        var orden = [5, 7, 10, 3, 6, 8, 1, 11];
        actual = orden[turno % orden.length]; turno++; contada = false;
        var anyos = [], k = 0;
        OBRERO.forEach(function (h) { if (anyos.indexOf(h.a) < 0 && h.a !== OBRERO[actual].a) anyos.push(h.a); });
        var ops = [OBRERO[actual].a], j = (actual * 3 + turno) % anyos.length;
        while (ops.length < 4) { if (ops.indexOf(anyos[j]) < 0) ops.push(anyos[j]); j = (j + 3) % anyos.length; if (++k > 50) break; }
        ops.sort(function (x, y) { return x - y; });
        qq.innerHTML = "<p><b>¿En qué año?</b> " + OBRERO[actual].n + '</p><div class="hf-fich">' +
          ops.map(function (a) { return '<button type="button" class="hf-op" data-o="' + a + '">' + a + "</button>"; }).join("") + '</div><div class="hf-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".hf-op");
      if (o && actual >= 0 && !qq.querySelector(".hf-op.ok")) {
        var a = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (a === OBRERO[actual].a) ac++; }
        if (a === OBRERO[actual].a) { o.classList.add("ok"); res.textContent = "Correcto: " + OBRERO[actual].d; }
        else { o.classList.add("mal"); res.textContent = "No es ese año; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
    lista();
  };
  B.hesp8 = { SERIES: SERIES, OBRERO: OBRERO };
})(typeof window !== "undefined" ? window : this);
