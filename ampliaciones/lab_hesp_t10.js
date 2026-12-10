/* ============================================================
   Historia de España · tema 10 · un interactivo
   hesp10_linea: hitos de la Segunda República y la Guerra Civil (1931-1939) con filtro por tipo
   y modo «Pregúntame: ¿cuándo?» (opciones cercanas en el tiempo, para entrenar el orden).
   Estilos inyectados desde aquí (no en estilos.css). Datos verificados con herramientas/verificar_historia_esp_t10.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".h10-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".h10-ch, .h10-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".h10-ch:hover, .h10-op:hover { border-color: var(--pen); }",
    ".h10-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".h10-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".h10-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".h10-ch:focus-visible, .h10-op:focus-visible, .h10-it:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h10-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".h10-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".h10-res { margin-top: 8px; font-weight: 600; }",
    ".h10-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".h10-it { display: block; width: 100%; text-align: left; border: 0; border-left: 4px solid var(--line); background: none; color: var(--ink); font: 14px/1.4 var(--body); padding: 6px 10px; margin: 2px 0; cursor: pointer; }",
    ".h10-it:hover { background: var(--sheet); }",
    ".h10-it.sel { background: var(--sheet); font-weight: 600; }",
    ".h10-it[data-t=r] { border-left-color: var(--pen); }",
    ".h10-it[data-t=g] { border-left-color: var(--red, #c0392b); }",
    ".h10-it[data-t=p] { border-left-color: var(--ok); }",
    ".h10-it b { margin-right: 6px; }",
    ".h10-d { margin: 2px 0 6px 14px; font-size: 13.5px; color: var(--ink); line-height: 1.5; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h10-css")) return;
    var s = document.createElement("style"); s.id = "h10-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // t: r = República (1931-1936), g = frentes y batallas, p = política e internacional durante la guerra
  // k = fecha ISO (o año-mes) para ordenar y verificar; f = fecha que se muestra
  var HITOS = [
    { k: "1931-04-14", f: "14 de abril de 1931", t: "r", n: "Se proclama la Segunda República", d: "Tras las municipales del 12 de abril, Alfonso XIII abandona España y se forma el Gobierno provisional de Alcalá-Zamora." },
    { k: "1931-12-09", f: "9 de diciembre de 1931", t: "r", n: "Constitución de la República", d: "Estado integral, laicismo, sufragio universal desde los 23 años (con voto femenino) y Cortes de una sola cámara." },
    { k: "1932-08-10", f: "10 de agosto de 1932", t: "r", n: "Sanjurjada", d: "El general Sanjurjo se sublevó en Sevilla; fracasó en un día." },
    { k: "1932-09-09", f: "9 de septiembre de 1932", t: "r", n: "Reforma Agraria y Estatuto de Cataluña", d: "Las Cortes aprueban la Ley de Bases de la Reforma Agraria y el primer Estatuto de autonomía." },
    { k: "1933-01", f: "Enero de 1933", t: "r", n: "Casas Viejas", d: "Represión de una insurrección anarquista en un pueblo de Cádiz; desgasta al Gobierno de Azaña." },
    { k: "1933-11-19", f: "19 de noviembre de 1933", t: "r", n: "Elecciones: gana la derecha", d: "Primeras con voto femenino; la CEDA es el partido con más diputados y gobierna Lerroux con su apoyo." },
    { k: "1934-10-05", f: "5 de octubre de 1934", t: "r", n: "Revolución de Asturias", d: "Huelga general revolucionaria tras la entrada de la CEDA en el Gobierno; los mineros asturianos toman la cuenca y son reprimidos por el ejército." },
    { k: "1936-02-16", f: "16 de febrero de 1936", t: "r", n: "Triunfo del Frente Popular", d: "Elecciones muy ajustadas en votos; el Frente Popular logra mayoría clara de escaños y Azaña forma Gobierno." },
    { k: "1936-07-13", f: "13 de julio de 1936", t: "r", n: "Asesinato de Calvo Sotelo", d: "Un día después del asesinato del teniente Castillo, es asesinado el jefe monárquico; precipita la decisión de los conspiradores." },
    { k: "1936-07-17", f: "17-18 de julio de 1936", t: "g", n: "Golpe de Estado", d: "Sublevación en Melilla el 17 y en Canarias y la Península el 18: triunfa en unas zonas, fracasa en otras y España queda dividida en dos." },
    { k: "1936-08", f: "Agosto de 1936", t: "p", n: "Acuerdo de No Intervención", d: "Francia y Reino Unido promueven un acuerdo de 27 países para no enviar armas; Alemania e Italia no lo cumplen." },
    { k: "1936-08-14", f: "14 de agosto de 1936", t: "g", n: "Toma de Badajoz", d: "Las columnas de África unen las dos zonas sublevadas; hubo una dura represión en la ciudad." },
    { k: "1936-09-04", f: "4 de septiembre de 1936", t: "p", n: "Gobierno de Largo Caballero", d: "Gobierno de socialistas, republicanos y comunistas; en noviembre entran anarquistas y se traslada a Valencia." },
    { k: "1936-09-27", f: "27 de septiembre de 1936", t: "g", n: "Toma de Toledo", d: "Los sublevados liberan el Alcázar y se acercan a Madrid." },
    { k: "1936-10-01", f: "1 de octubre de 1936", t: "p", n: "Franco, jefe del Gobierno del Estado", d: "En Burgos, Franco es proclamado Generalísimo y jefe del Estado en la zona sublevada." },
    { k: "1936-11", f: "Noviembre de 1936", t: "g", n: "Ofensiva sobre Madrid", d: "La capital resiste con la Junta de Defensa (Miaja, Rojo), milicianos y las primeras Brigadas Internacionales." },
    { k: "1937-02", f: "Febrero de 1937", t: "g", n: "Batalla del Jarama", d: "Intento de cortar la carretera de Valencia; muy sangrienta y sin vencedor claro." },
    { k: "1937-03", f: "Marzo de 1937", t: "g", n: "Batalla de Guadalajara", d: "Derrota del cuerpo expedicionario italiano ante el Ejército republicano." },
    { k: "1937-04-19", f: "19 de abril de 1937", t: "p", n: "Decreto de Unificación", d: "Franco fusiona Falange y carlistas en FET y de las JONS, partido único bajo su mando." },
    { k: "1937-04-26", f: "26 de abril de 1937", t: "g", n: "Bombardeo de Guernica", d: "La Legión Cóndor destruye la villa vasca; Picasso lo pintará para el pabellón de París." },
    { k: "1937-05-03", f: "3-8 de mayo de 1937", t: "p", n: "Hechos de Mayo y Gobierno de Negrín", d: "Combates en Barcelona entre CNT y POUM, por un lado, y el Gobierno y el PCE, por otro; cae Largo Caballero y llega Negrín el 17 de mayo." },
    { k: "1937-06-19", f: "19 de junio de 1937", t: "g", n: "Cae Bilbao", d: "Primer gran golpe en el frente norte, rico en industria y minas." },
    { k: "1937-10-21", f: "21 de octubre de 1937", t: "g", n: "Cae Gijón", d: "Fin del frente norte: toda la cornisa cantábrica queda en poder de los sublevados." },
    { k: "1938-02-22", f: "22 de febrero de 1938", t: "g", n: "Franco recupera Teruel", d: "Los republicanos la habían tomado el 8 de enero de 1938." },
    { k: "1938-04-15", f: "15 de abril de 1938", t: "g", n: "Los sublevados llegan al Mediterráneo", d: "En Vinaroz parten en dos la zona republicana: Cataluña, por un lado; el centro-sur, por otro." },
    { k: "1938-07-25", f: "25 de julio de 1938", t: "g", n: "Comienza la batalla del Ebro", d: "La República cruza el río; la batalla dura hasta el 16 de noviembre y desgasta a su ejército." },
    { k: "1938-10-28", f: "28 de octubre de 1938", t: "p", n: "Despedida de las Brigadas Internacionales", d: "Desfilan en Barcelona antes de ser retiradas, tras el Pacto de Múnich." },
    { k: "1939-01-26", f: "26 de enero de 1939", t: "g", n: "Cae Barcelona", d: "Tras la ofensiva sobre Cataluña iniciada el 23 de diciembre, unas 450.000 personas huyen hacia Francia." },
    { k: "1939-03-05", f: "5 de marzo de 1939", t: "p", n: "Golpe del coronel Casado", d: "Casado y otros militares y políticos se alzan contra Negrín en Madrid para negociar la paz." },
    { k: "1939-03-28", f: "28 de marzo de 1939", t: "g", n: "Entran los sublevados en Madrid", d: "Sin resistencia, tras el golpe de Casado." },
    { k: "1939-04-01", f: "1 de abril de 1939", t: "g", n: "Fin de la guerra", d: "Franco firma el último parte de guerra: victoria completa del bando sublevado." }
  ];
  var NOM = { r: "República", g: "Frentes de guerra", p: "Política e internacional" };

  B.w.hesp10_linea = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "La República y la guerra, hito a hito");
    cuerpo.innerHTML = '<p class="w-intro">Filtra por tipo y pulsa un hito para leerlo. Luego prueba el modo «Pregúntame».</p>' +
      '<div class="h10-fich">' + [["", "Todos"], ["r", "República"], ["g", "Frentes de guerra"], ["p", "Política e internacional"]].map(function (f, i) {
        return '<button type="button" class="h10-ch' + (i ? "" : " sel") + '" data-f="' + f[0] + '">' + f[1] + "</button>"; }).join("") + "</div>" +
      '<ul class="h10-lista" data-l></ul>' +
      '<div class="h10-q"><button type="button" class="chip-btn" data-preg>Pregúntame: ¿cuándo?</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Truco: la República son los hitos hasta febrero de 1936; el golpe de julio parte el tiempo en antes y después.</p>';
    var filtro = "", abierto = -1, ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    var qq = cuerpo.querySelector("[data-qq]");
    function lista() {
      cuerpo.querySelector("[data-l]").innerHTML = HITOS.map(function (h, i) {
        if (filtro && h.t !== filtro) return "";
        return '<li><button type="button" class="h10-it' + (i === abierto ? " sel" : "") + '" data-t="' + h.t + '" data-i="' + i + '"><b>' + h.f + "</b>" + h.n + "</button>" +
          (i === abierto ? '<div class="h10-d"><i>' + NOM[h.t] + ".</i> " + h.d + "</div>" : "") + "</li>";
      }).join("");
    }
    cuerpo.addEventListener("click", function (ev) {
      var f = ev.target.closest("[data-f]");
      if (f) {
        filtro = f.getAttribute("data-f"); abierto = -1;
        Array.prototype.forEach.call(cuerpo.querySelectorAll("[data-f]"), function (x) { x.classList.toggle("sel", x === f); });
        lista(); return;
      }
      var it = ev.target.closest(".h10-it");
      if (it) { var i = +it.getAttribute("data-i"); abierto = abierto === i ? -1 : i; lista(); return; }
      if (ev.target.closest("[data-preg]")) {
        actual = (turno * 7 + 3) % HITOS.length; turno++; contada = false;
        var ops = [actual], d = 1;
        while (ops.length < 4 && d < HITOS.length) {
          [actual + d, actual - d].forEach(function (j) { if (ops.length < 4 && j >= 0 && j < HITOS.length && ops.indexOf(j) < 0) ops.push(j); });
          d++;
        }
        ops.sort(function (x, y) { return x - y; });
        qq.innerHTML = "<p><b>¿Cuándo?</b> " + HITOS[actual].n + '</p><div class="h10-fich">' +
          ops.map(function (j) { return '<button type="button" class="h10-op" data-o="' + j + '">' + HITOS[j].f + "</button>"; }).join("") + '</div><div class="h10-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".h10-op");
      if (o && actual >= 0 && !qq.querySelector(".h10-op.ok")) {
        var a = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (a === actual) ac++; }
        if (a === actual) { o.classList.add("ok"); res.textContent = "Correcto: " + HITOS[actual].d; }
        else { o.classList.add("mal"); res.textContent = "No es esa fecha; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
    lista();
  };
  B.hesp10 = { HITOS: HITOS };
})(typeof window !== "undefined" ? window : this);
