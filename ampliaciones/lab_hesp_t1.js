/* ============================================================
   Historia de España · tema 1 · dos interactivos
   hesp_eras:      barra proporcional del tiempo (1100 a. C. – 711 d. C.); pulsa una etapa y lee quién, qué y cómo acaba.
   hesp_conquista: control deslizante 218 → 19 a. C.; muestra qué hitos han ocurrido ya y qué parte de Hispania controla Roma.
   Estilos inyectados desde aquí (no en estilos.css). Los datos se verifican con herramientas/verificar_historia_esp_t1.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".he-barra { display: flex; gap: 2px; margin: 4px 0 12px; }",
    ".he-seg { flex: 0 0 auto; min-width: 16px; border: 1.5px solid var(--line); border-radius: 6px; height: 46px; padding: 0; cursor: pointer; background: var(--bg-soft, var(--sheet)); color: var(--ink); font: 700 11px/1 var(--body); overflow: hidden; }",
    ".he-seg:hover { border-color: var(--pen); }",
    ".he-seg.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".he-seg:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".he-eje { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink-faint); margin: -6px 0 10px; }",
    ".he-det { border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; background: var(--sheet); }",
    ".he-det h5 { margin: 0 0 4px; font: 700 16px/1.3 var(--body); color: var(--ink); }",
    ".he-det .he-f { font-size: 12.5px; color: var(--pen); font-weight: 700; letter-spacing: .02em; }",
    ".he-det ul { margin: 6px 0 0 18px; padding: 0; } .he-det li { margin: 3px 0; line-height: 1.45; }",
    ".he-nav { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }",
    ".he-sl { width: 100%; accent-color: var(--pen); }",
    ".he-ano { font: 700 22px/1.2 var(--body); color: var(--ink); } .he-ano small { font-size: 13px; color: var(--ink-faint); font-weight: 500; }",
    ".he-prog { height: 14px; border-radius: 7px; background: var(--line); overflow: hidden; margin: 6px 0 4px; }",
    ".he-prog > i { display: block; height: 100%; background: var(--ok); transition: width .2s; }",
    ".he-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".he-lista li { padding: 6px 10px; margin: 4px 0; border-left: 3px solid var(--line); border-radius: 4px; color: var(--ink-faint); line-height: 1.4; }",
    ".he-lista li.ya { border-left-color: var(--ok); color: var(--ink); background: var(--sheet); }",
    ".he-lista li.ahora { border-left-color: var(--pen); font-weight: 600; }",
    ".he-lista b { margin-right: 6px; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("he-css")) return;
    var s = document.createElement("style"); s.id = "he-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  function anyo(a) { return a < 0 ? (-a) + " a. C." : a + " d. C."; }

  // ---------------------------------------------------------------- etapas
  var ETAPAS = [
    { n: "Colonizadores", c: "Colonizaciones y pueblos prerromanos", d: -1100, h: -218,
      l: ["Fenicios (Gadir, h. 1100 a. C., fecha tradicional), griegos (Emporion, h. 575 a. C.) y cartagineses (desde el s. VII a. C., fuertes tras 237 a. C.).", "Íberos (sur y levante), celtas (norte y oeste), celtíberos (interior) y la cultura de Tartessos.", "Acaba cuando Roma desembarca en Emporion, en 218 a. C."] },
    { n: "Conquista", c: "Conquista romana", d: -218, h: -19,
      l: ["Empieza en la Segunda Guerra Púnica para cortar los recursos de Aníbal.", "Dura casi 200 años: Viriato, Numancia (133 a. C.), Sertorio.", "Acaba con las Guerras Cántabras (29–19 a. C.) de Augusto."] },
    { n: "Alto Imperio", c: "Alto Imperio: la Hispania próspera", d: -19, h: 235,
      l: ["Paz romana: ciudades, calzadas, minas y exportaciones de aceite, vino y garum.", "Latín y derecho romano; en 74 d. C. Vespasiano da el derecho latino; en 212 Caracalla, la ciudadanía a todos los libres.", "Hispanos ilustres: Séneca, Marcial, Quintiliano y los emperadores Trajano y Adriano."] },
    { n: "Crisis", c: "Crisis del siglo III", d: 235, h: 284,
      l: ["Anarquía militar, inflación, menos comercio y ciudades que se encogen.", "Hacia 260, francos y alamanes saquean la Península (Tarraco).", "Los ricos se van al campo: nace la villa, germen del mundo medieval."] },
    { n: "Bajo Imperio", c: "Bajo Imperio", d: 284, h: 409,
      l: ["Reformas de Diocleciano: Hispania se divide en más provincias.", "Cristianismo: Edicto de Milán (313) y religión oficial (380, Teodosio).", "Ruralización y presión fiscal; el Imperio ya no protege bien sus fronteras."] },
    { n: "Invasiones", c: "Invasiones y primeros visigodos", d: 409, h: 507,
      l: ["409: suevos, vándalos y alanos cruzan los Pirineos y se reparten la Península.", "Roma pacta con los visigodos (foedus de 418), que se asientan en Aquitania (reino de Tolosa).", "507: los francos vencen en Vouillé; los visigodos pasan a Hispania."] },
    { n: "Reino de Toledo", c: "Reino visigodo de Toledo", d: 507, h: 711,
      l: ["Leovigildo (568–586) unifica el territorio; Recaredo (586–601) se convierte al catolicismo (587) y reúne el III Concilio de Toledo (589).", "Liber Iudiciorum (654): un mismo derecho para godos e hispanorromanos.", "Acaba en 711 con Guadalete y la llegada de los musulmanes."] }
  ];

  B.w.hesp_eras = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Del 1100 a. C. al 711: las siete etapas");
    var total = 711 - (-1100);
    cuerpo.innerHTML = '<p class="w-intro">La barra respeta la duración real de cada etapa. Pulsa una etapa (o usa Anterior y Siguiente) y ponle fecha de inicio y de fin.</p>' +
      '<div class="he-barra">' + ETAPAS.map(function (e, i) {
        return '<button type="button" class="he-seg" data-i="' + i + '" style="flex-grow:' + (e.h - e.d) + '" title="' + e.c + '">' + e.n.slice(0, 3) + "</button>";
      }).join("") + '</div><div class="he-eje"><span>1100 a. C.</span><span>0</span><span>711 d. C.</span></div>' +
      '<div class="he-det" aria-live="polite"></div>' +
      '<div class="he-nav"><button type="button" class="chip-btn" data-ant>← Anterior</button><button type="button" class="chip-btn" data-sig>Siguiente →</button></div>' +
      '<p class="w-pie">Duración total de la barra: ' + total + ' años. Fíjate en lo breve que es la «crisis» frente a lo largo que fue la conquista.</p>';
    var det = cuerpo.querySelector(".he-det"), segs = cuerpo.querySelectorAll(".he-seg"), cur = 0;
    function mostrar(i) {
      cur = Math.max(0, Math.min(ETAPAS.length - 1, i));
      var e = ETAPAS[cur];
      Array.prototype.forEach.call(segs, function (s, k) { s.classList.toggle("sel", k === cur); });
      det.innerHTML = "<h5>" + e.c + '</h5><div class="he-f">' + anyo(e.d) + " → " + anyo(e.h) + " · " + (e.h - e.d) + " años</div><ul>" +
        e.l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    }
    cuerpo.addEventListener("click", function (ev) {
      var s = ev.target.closest(".he-seg");
      if (s) return mostrar(+s.getAttribute("data-i"));
      if (ev.target.closest("[data-ant]")) mostrar(cur - 1);
      if (ev.target.closest("[data-sig]")) mostrar(cur + 1);
    });
    mostrar(0);
  };

  // ---------------------------------------------------------------- conquista
  var HITOS = [
    { a: -218, t: "Desembarco de Cneo Escipión en Emporion", z: 5 },
    { a: -206, t: "Batalla de Ilipa: Cartago expulsada; se funda Itálica", z: 25 },
    { a: -197, t: "Se crean dos provincias: Citerior y Ulterior", z: 30 },
    { a: -139, t: "Muere Viriato, asesinado; la resistencia lusitana se apaga", z: 45 },
    { a: -133, t: "Caída de Numancia ante Escipión Emiliano", z: 60 },
    { a: -72, t: "Muere Sertorio, el último gran rival romano en Hispania", z: 68 },
    { a: -45, t: "Munda: César liquida a los pompeyanos en Hispania", z: 72 },
    { a: -19, t: "Fin de las Guerras Cántabras: toda la Península es romana", z: 100 }
  ];
  B.w.hesp_conquista = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "La conquista romana, año a año (218 → 19 a. C.)");
    cuerpo.innerHTML = '<p class="w-intro">Mueve el control: verás qué hitos han pasado ya y qué parte de la Península controlaba Roma (una estimación para visualizar el ritmo, no una cifra histórica).</p>' +
      '<div class="he-ano"><span data-a>218 a. C.</span> <small data-d></small></div>' +
      '<input class="he-sl" type="range" min="0" max="199" step="1" value="0" aria-label="Años transcurridos desde 218 a. C.">' +
      '<div class="he-prog"><i style="width:0"></i></div><div class="lectura anch" data-z></div>' +
      '<ul class="he-lista">' + HITOS.map(function (h, i) { return '<li data-i="' + i + '"><b>' + (-h.a) + " a. C.</b>" + h.t + "</li>"; }).join("") + "</ul>" +
      '<p class="w-pie">Roma tardó casi dos siglos: no fue una conquista, fueron muchas guerras.</p>';
    var sl = cuerpo.querySelector(".he-sl"), lis = cuerpo.querySelectorAll(".he-lista li");
    function pintar() {
      var ano = -218 + (+sl.value);          // 218 a. C. = -218; se avanza hacia 19 a. C. = -19
      var pasados = HITOS.filter(function (h) { return h.a <= ano; });
      var z = pasados.length ? pasados[pasados.length - 1].z : 0, ult = pasados.length - 1;
      cuerpo.querySelector("[data-a]").textContent = (-ano) + " a. C.";
      cuerpo.querySelector("[data-d]").textContent = "· llevan " + (+sl.value) + " años de guerra";
      cuerpo.querySelector(".he-prog > i").style.width = z + "%";
      cuerpo.querySelector("[data-z]").textContent = "Control estimado de Roma: " + z + " % de la Península · hitos cumplidos: " + pasados.length + " de " + HITOS.length;
      Array.prototype.forEach.call(lis, function (li, i) { li.classList.toggle("ya", i <= ult); li.classList.toggle("ahora", i === ult); });
    }
    sl.addEventListener("input", pintar);
    pintar();
  };
})(typeof window !== "undefined" ? window : this);
