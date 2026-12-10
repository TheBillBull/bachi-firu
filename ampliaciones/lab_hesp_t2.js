/* ============================================================
   Historia de España · tema 2 · dos interactivos
   hesp_reconquista: control deslizante 711 → 1492; muestra la etapa de Al-Ándalus, la situación de los reinos cristianos y qué hitos han ocurrido ya.
   hesp_repoblacion: cuatro fichas (presura, concejos, órdenes militares, repartimientos) con cuándo, dónde, quién y resultado.
   Estilos inyectados desde aquí (no en estilos.css). Los datos se verifican con herramientas/verificar_historia_esp_t2.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".hr-ano { font: 700 22px/1.2 var(--body); color: var(--ink); } .hr-ano small { font-size: 13px; color: var(--ink-faint); font-weight: 500; }",
    ".hr-sl { width: 100%; accent-color: var(--pen); }",
    ".hr-caja { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 8px 0; }",
    "@media (max-width: 560px) { .hr-caja { grid-template-columns: 1fr; } }",
    ".hr-caja > div { border: 1.5px solid var(--line); border-radius: 10px; padding: 8px 12px; background: var(--sheet); line-height: 1.4; }",
    ".hr-caja h6 { margin: 0 0 2px; font: 700 12px/1.3 var(--body); color: var(--pen); text-transform: uppercase; letter-spacing: .04em; }",
    ".hr-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".hr-lista li { padding: 6px 10px; margin: 4px 0; border-left: 3px solid var(--line); border-radius: 4px; color: var(--ink-faint); line-height: 1.4; }",
    ".hr-lista li.ya { border-left-color: var(--ok); color: var(--ink); background: var(--sheet); }",
    ".hr-lista li.ahora { border-left-color: var(--pen); font-weight: 600; }",
    ".hr-lista b { margin-right: 6px; }",
    ".hr-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 10px; }",
    ".hr-tab { border: 1.5px solid var(--line); border-radius: 18px; padding: 6px 12px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); cursor: pointer; }",
    ".hr-tab.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hr-tab:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".hr-ficha { border: 1.5px solid var(--line); border-radius: 12px; padding: 4px 14px 10px; background: var(--sheet); }",
    ".hr-ficha dl { margin: 0; } .hr-ficha dt { font: 700 12px/1.3 var(--body); color: var(--pen); text-transform: uppercase; letter-spacing: .04em; margin-top: 8px; }",
    ".hr-ficha dd { margin: 2px 0 0; line-height: 1.45; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("hr-css")) return;
    var s = document.createElement("style"); s.id = "hr-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // ---------------------------------------------------------------- reconquista
  var HITOS = [
    { a: 711, t: "Guadalete: empieza Al-Ándalus" },
    { a: 722, t: "Covadonga: inicio simbólico de la resistencia (Asturias)" },
    { a: 756, t: "Abderramán I, emir independiente de Córdoba" },
    { a: 929, t: "Abderramán III proclama el califato" },
    { a: 1031, t: "Fin del califato: primeras taifas" },
    { a: 1085, t: "Alfonso VI toma Toledo" },
    { a: 1086, t: "Sagrajas: llegan los almorávides" },
    { a: 1212, t: "Las Navas de Tolosa: derrota almohade" },
    { a: 1230, t: "Unión definitiva de Castilla y León (Fernando III)" },
    { a: 1238, t: "Valencia (Jaime I) y nacimiento del reino nazarí" },
    { a: 1248, t: "Fernando III conquista Sevilla" },
    { a: 1492, t: "Conquista de Granada" }
  ];
  var ANDALUS = [
    { d: 711, n: "Emirato dependiente de Damasco" },
    { d: 756, n: "Emirato independiente de Córdoba" },
    { d: 929, n: "Califato de Córdoba" },
    { d: 1031, n: "Primeras taifas" },
    { d: 1086, n: "Almorávides (con segundas taifas al final)" },
    { d: 1172, n: "Almohades" },
    { d: 1212, n: "Hundimiento almohade y terceras taifas" },
    { d: 1238, n: "Reino nazarí de Granada" }
  ];
  var CRISTIANOS = [
    { d: 711, n: "Aún no hay reinos cristianos organizados" },
    { d: 722, n: "Reino de Asturias; Pamplona (824) y la Marca Hispánica en el Pirineo" },
    { d: 910, n: "Reino de León, condados de Castilla y de Barcelona, Navarra" },
    { d: 1035, n: "Reinos de León, Castilla, Navarra y Aragón; condados catalanes" },
    { d: 1137, n: "Castilla, León, Navarra, Portugal y la Corona de Aragón (Aragón y Cataluña)" },
    { d: 1230, n: "Corona de Castilla (con León), Corona de Aragón, Navarra y Portugal" }
  ];
  function ultimo(lista, a) {
    var r = lista[0];
    lista.forEach(function (x) { if (x.d <= a) r = x; });
    return r.n;
  }

  B.w.hesp_reconquista = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Reconquista año a año (711 → 1492)");
    cuerpo.innerHTML = '<p class="w-intro">Mueve el control: verás en qué etapa está Al-Ándalus, qué reinos cristianos existen y qué hitos han pasado ya.</p>' +
      '<div class="hr-ano"><span data-a>711</span> <small data-d></small></div>' +
      '<input class="hr-sl" type="range" min="0" max="781" step="1" value="0" aria-label="Años transcurridos desde 711">' +
      '<div class="hr-caja"><div><h6>Al-Ándalus</h6><span data-m></span></div><div><h6>Reinos cristianos</h6><span data-c></span></div></div>' +
      '<div class="lectura anch" data-z></div>' +
      '<ul class="hr-lista">' + HITOS.map(function (h, i) { return '<li data-i="' + i + '"><b>' + h.a + "</b>" + h.t + "</li>"; }).join("") + "</ul>" +
      '<p class="w-pie">Fíjate en los saltos: casi 400 años hasta Toledo (1085) y solo 36 entre Las Navas (1212) y Sevilla (1248).</p>';
    var sl = cuerpo.querySelector(".hr-sl"), lis = cuerpo.querySelectorAll(".hr-lista li");
    function pintar() {
      var ano = 711 + (+sl.value);
      var pasados = HITOS.filter(function (h) { return h.a <= ano; });
      var ult = pasados.length - 1;
      cuerpo.querySelector("[data-a]").textContent = String(ano);
      cuerpo.querySelector("[data-d]").textContent = "· han pasado " + (+sl.value) + " años desde Guadalete";
      cuerpo.querySelector("[data-m]").textContent = ultimo(ANDALUS, ano);
      cuerpo.querySelector("[data-c]").textContent = ultimo(CRISTIANOS, ano);
      cuerpo.querySelector("[data-z]").textContent = "Hitos cumplidos: " + pasados.length + " de " + HITOS.length;
      Array.prototype.forEach.call(lis, function (li, i) { li.classList.toggle("ya", i <= ult); li.classList.toggle("ahora", i === ult); });
    }
    sl.addEventListener("input", pintar);
    pintar();
  };

  // ---------------------------------------------------------------- repoblación
  var MODELOS = [
    { k: "Presura", cu: "Siglos VIII–X", don: "Cantábrico y valle del Duero", q: "Campesinos libres, monasterios y nobles ocupan tierra vacía (aprisio en Cataluña)", r: "Mucha pequeña y mediana propiedad; campesinos libres" },
    { k: "Concejos y fueros", cu: "Siglos XI–XII", don: "Entre el Duero y el Tajo (Extremadura castellana)", q: "El rey funda villas y les da un fuero: justicia propia, tierras y exenciones a cambio de defender la frontera", r: "Concejos fuertes con milicia propia; caballeros villanos" },
    { k: "Órdenes militares", cu: "Siglos XII–XIII", don: "La Mancha, Extremadura y el valle del Guadiana", q: "Calatrava (1158), Santiago (1170) y Alcántara (1176) reciben grandes zonas para defenderlas y poblarlas", r: "Grandes dominios ganaderos; mucho poder de los maestres" },
    { k: "Repartimientos", cu: "Siglo XIII", don: "Guadalquivir, Murcia, Valencia y Mallorca", q: "Tras la conquista, el rey reparte las tierras entre nobles, Iglesia, órdenes y colonos", r: "Latifundios en Andalucía; en Valencia, muchos mudéjares y pequeñas propiedades" }
  ];
  B.w.hesp_repoblacion = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Cuatro modelos de repoblación");
    cuerpo.innerHTML = '<p class="w-intro">Pulsa un modelo y compara cuándo, dónde, quién y qué resultado tuvo.</p>' +
      '<div class="hr-tabs" role="tablist">' + MODELOS.map(function (m, i) { return '<button type="button" class="hr-tab" data-i="' + i + '">' + m.k + "</button>"; }).join("") + "</div>" +
      '<div class="hr-ficha" aria-live="polite"></div>' +
      '<p class="w-pie">Regla para recordarlo: cuanto más al sur y más tarde, más grandes las propiedades.</p>';
    var tabs = cuerpo.querySelectorAll(".hr-tab"), fi = cuerpo.querySelector(".hr-ficha");
    function mostrar(i) {
      var m = MODELOS[i];
      Array.prototype.forEach.call(tabs, function (t, k) { t.classList.toggle("sel", k === i); });
      fi.innerHTML = "<dl><dt>Cuándo</dt><dd>" + m.cu + "</dd><dt>Dónde</dt><dd>" + m.don + "</dd><dt>Quién y cómo</dt><dd>" + m.q + "</dd><dt>Resultado</dt><dd>" + m.r + "</dd></dl>";
    }
    cuerpo.addEventListener("click", function (ev) {
      var t = ev.target.closest(".hr-tab");
      if (t) mostrar(+t.getAttribute("data-i"));
    });
    mostrar(0);
  };
})(typeof window !== "undefined" ? window : this);
