/* ============================================================
   Historia de España · tema 14 · un interactivo
   hesp14_linea: hitos de los gobiernos constitucionales (1979-2023) con filtro por tipo
   y modo «Pregúntame: ¿cuándo?» (opciones cercanas en el tiempo, para entrenar el orden).
   Estilos inyectados desde aquí (no en estilos.css). Datos verificados con herramientas/verificar_historia_esp_t14.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".h14-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".h14-ch, .h14-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".h14-ch:hover, .h14-op:hover { border-color: var(--pen); }",
    ".h14-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".h14-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".h14-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".h14-ch:focus-visible, .h14-op:focus-visible, .h14-it:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h14-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".h14-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".h14-res { margin-top: 8px; font-weight: 600; }",
    ".h14-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".h14-it { display: block; width: 100%; text-align: left; border: 0; border-left: 4px solid var(--line); background: none; color: var(--ink); font: 14px/1.4 var(--body); padding: 6px 10px; margin: 2px 0; cursor: pointer; }",
    ".h14-it:hover { background: var(--sheet); }",
    ".h14-it.sel { background: var(--sheet); font-weight: 600; }",
    ".h14-it[data-t=g] { border-left-color: var(--pen); }",
    ".h14-it[data-t=r] { border-left-color: var(--red, #c0392b); }",
    ".h14-it[data-t=t] { border-left-color: var(--ok); }",
    ".h14-it b { margin-right: 6px; }",
    ".h14-d { margin: 2px 0 6px 14px; font-size: 13.5px; color: var(--ink); line-height: 1.5; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h14-css")) return;
    var s = document.createElement("style"); s.id = "h14-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // t: g = gobiernos y elecciones, r = reformas, economía y sociedad, t = territorio, terrorismo y seguridad
  // k = fecha ISO para ordenar y verificar; f = fecha que se muestra; c = clave de HECHOS (verificador)
  var HITOS = [
    { c: "elec79", k: "1979-03-01", f: "1 de marzo de 1979", t: "g", n: "Elecciones generales: gana la UCD", d: "168 escaños de 350, sin mayoría absoluta (176)." },
    { c: "estatutos79", k: "1979-12-18", f: "18 de diciembre de 1979", t: "t", n: "Estatutos de Cataluña y País Vasco", d: "Primeros pasos del Estado de las Autonomías." },
    { c: "dimision", k: "1981-01-29", f: "29 de enero de 1981", t: "g", n: "Dimisión de Suárez", d: "Sin apoyo en la UCD, deja la presidencia." },
    { c: "golpe", k: "1981-02-23", f: "23 de febrero de 1981", t: "t", n: "Golpe del 23-F", d: "Tejero ocupa el Congreso durante la investidura de Calvo-Sotelo; el golpe fracasa el día 24." },
    { c: "calvo", k: "1981-02-25", f: "25 de febrero de 1981", t: "g", n: "Investidura de Calvo-Sotelo", d: "Presidente de la UCD hasta las elecciones de 1982." },
    { c: "divorcio", k: "1981-07-07", f: "7 de julio de 1981", t: "r", n: "Ley del Divorcio", d: "Última gran reforma social de la UCD." },
    { c: "pactos_aut", k: "1981-07-31", f: "31 de julio de 1981", t: "t", n: "Pactos autonómicos", d: "UCD y PSOE acuerdan generalizar las autonomías." },
    { c: "otan82", k: "1982-05-30", f: "30 de mayo de 1982", t: "g", n: "Ingreso en la OTAN", d: "Decidido por el Gobierno de Calvo-Sotelo, sin referéndum." },
    { c: "elec82", k: "1982-10-28", f: "28 de octubre de 1982", t: "g", n: "Mayoría absoluta del PSOE", d: "202 escaños: alternancia pacífica que consolida la democracia." },
    { c: "gonzalez_inv", k: "1982-12-02", f: "2 de diciembre de 1982", t: "g", n: "Investidura de Felipe González", d: "Primer presidente de izquierda desde la Segunda República." },
    { c: "tc_loapa", k: "1983-08-05", f: "5 de agosto de 1983", t: "t", n: "Sentencia del TC sobre la LOAPA", d: "El Tribunal Constitucional anula varios artículos." },
    { c: "cee_firma", k: "1985-06-12", f: "12 de junio de 1985", t: "r", n: "Firma del Tratado de Adhesión a la CEE", d: "Se firma en Madrid; España ingresará el 1 de enero de 1986." },
    { c: "lode", k: "1985-07-03", f: "3 de julio de 1985", t: "r", n: "LODE", d: "Regula los conciertos educativos." },
    { c: "cee_entrada", k: "1986-01-01", f: "1 de enero de 1986", t: "r", n: "Ingreso en la CEE", d: "Junto con Portugal; comienza la integración europea." },
    { c: "otan_ref", k: "1986-03-12", f: "12 de marzo de 1986", t: "g", n: "Referéndum de la OTAN", d: "Gana el «sí» con algo más del 52 %, con condiciones." },
    { c: "sanidad", k: "1986-04-25", f: "25 de abril de 1986", t: "r", n: "Ley General de Sanidad", d: "Sistema Nacional de Salud de acceso universal." },
    { c: "huelga88", k: "1988-12-14", f: "14 de diciembre de 1988", t: "r", n: "Huelga general", d: "CC. OO. y UGT paralizan el país." },
    { c: "logse", k: "1990-10-03", f: "3 de octubre de 1990", t: "r", n: "LOGSE", d: "La educación obligatoria llega hasta los 16 años." },
    { c: "maastricht", k: "1992-02-07", f: "7 de febrero de 1992", t: "r", n: "Tratado de Maastricht", d: "Prepara la moneda única." },
    { c: "expo", k: "1992-04-20", f: "20 de abril de 1992", t: "r", n: "Expo de Sevilla", d: "Exposición Universal de 1992." },
    { c: "juegos", k: "1992-07-25", f: "25 de julio de 1992", t: "r", n: "Juegos Olímpicos de Barcelona", d: "Inauguración de los Juegos de 1992." },
    { c: "elec93", k: "1993-06-06", f: "6 de junio de 1993", t: "g", n: "Elecciones de 1993", d: "El PSOE gana con 159 escaños, sin mayoría absoluta." },
    { c: "elec96", k: "1996-03-03", f: "3 de marzo de 1996", t: "g", n: "Victoria del PP", d: "156 escaños frente a 141 del PSOE." },
    { c: "aznar_inv", k: "1996-05-04", f: "4 de mayo de 1996", t: "g", n: "Investidura de Aznar", d: "Apoyo de CiU, PNV y CC." },
    { c: "gal_sentencia", k: "1998-07-29", f: "29 de julio de 1998", t: "t", n: "Condena por el caso Marey (GAL)", d: "El Tribunal Supremo condena a un exministro y a un exsecretario de Estado." },
    { c: "euro_entrada", k: "1999-01-01", f: "1 de enero de 1999", t: "r", n: "El euro, moneda de cuenta", d: "Se fijan los tipos de cambio: 166,386 pesetas por euro." },
    { c: "elec00", k: "2000-03-12", f: "12 de marzo de 2000", t: "g", n: "Mayoría absoluta del PP", d: "183 escaños." },
    { c: "servicio_militar", k: "2001-12-31", f: "31 de diciembre de 2001", t: "r", n: "Fin del servicio militar obligatorio", d: "Profesionalización del Ejército." },
    { c: "euro_fisico", k: "2002-01-01", f: "1 de enero de 2002", t: "r", n: "Monedas y billetes en euros", d: "Se retira la peseta." },
    { c: "azores", k: "2003-03-16", f: "16 de marzo de 2003", t: "g", n: "Foto de las Azores", d: "Apoyo español a la guerra de Irak." },
    { c: "atentado11m", k: "2004-03-11", f: "11 de marzo de 2004", t: "t", n: "Atentados del 11-M", d: "192 muertos en trenes de Madrid." },
    { c: "elec04", k: "2004-03-14", f: "14 de marzo de 2004", t: "g", n: "Victoria del PSOE", d: "164 escaños; Zapatero será investido el 16 de abril." },
    { c: "violencia_genero", k: "2004-12-28", f: "28 de diciembre de 2004", t: "r", n: "Ley de Violencia de Género", d: "Protección integral." },
    { c: "matrimonio", k: "2005-07-01", f: "1 de julio de 2005", t: "r", n: "Matrimonio igualitario", d: "Ley 13/2005." },
    { c: "estatut_cat_ref", k: "2006-06-18", f: "18 de junio de 2006", t: "t", n: "Referéndum del Estatut de Cataluña", d: "Nuevo estatuto, recurrido ante el TC." },
    { c: "igualdad", k: "2007-03-22", f: "22 de marzo de 2007", t: "r", n: "Ley de Igualdad", d: "Igualdad efectiva de mujeres y hombres." },
    { c: "lehman", k: "2008-09-15", f: "15 de septiembre de 2008", t: "r", n: "Quiebra de Lehman Brothers", d: "Estalla la crisis financiera global." },
    { c: "ajuste", k: "2010-05-12", f: "12 de mayo de 2010", t: "r", n: "Plan de ajuste", d: "Recorte de sueldos públicos y congelación de pensiones." },
    { c: "stc_estatut", k: "2010-06-28", f: "28 de junio de 2010", t: "t", n: "Sentencia del TC sobre el Estatut", d: "Anula o reinterpreta varios artículos." },
    { c: "m15", k: "2011-05-15", f: "15 de mayo de 2011", t: "g", n: "Comienza el 15-M", d: "Movimiento de los indignados." },
    { c: "eta_cese", k: "2011-10-20", f: "20 de octubre de 2011", t: "t", n: "ETA cesa su actividad armada", d: "Cese definitivo." },
    { c: "elec11", k: "2011-11-20", f: "20 de noviembre de 2011", t: "g", n: "Mayoría absoluta de Rajoy", d: "186 escaños." },
    { c: "reforma_laboral", k: "2012-02-10", f: "10 de febrero de 2012", t: "r", n: "Reforma laboral", d: "Flexibiliza el despido y la negociación." },
    { c: "rescate", k: "2012-06-09", f: "9 de junio de 2012", t: "r", n: "Ayuda europea a la banca", d: "Hasta 100.000 millones; se usó menos de la mitad." },
    { c: "abdica_anuncio", k: "2014-06-02", f: "2 de junio de 2014", t: "g", n: "Anuncio de la abdicación", d: "Juan Carlos I decide abdicar." },
    { c: "felipe_proclamado", k: "2014-06-19", f: "19 de junio de 2014", t: "g", n: "Felipe VI, proclamado rey", d: "Tras la ley orgánica de abdicación." },
    { c: "elec15", k: "2015-12-20", f: "20 de diciembre de 2015", t: "g", n: "Elecciones de 2015", d: "Cuatro partidos principales; sin investidura." },
    { c: "rajoy_inv", k: "2016-10-29", f: "29 de octubre de 2016", t: "g", n: "Investidura de Rajoy", d: "Con la abstención del PSOE." },
    { c: "ref_1o", k: "2017-10-01", f: "1 de octubre de 2017", t: "t", n: "Referéndum del 1-O", d: "Sin garantías legales, en Cataluña." },
    { c: "art155", k: "2017-10-27", f: "27 de octubre de 2017", t: "t", n: "Artículo 155", d: "Declaración de independencia del Parlament y aplicación del 155 por el Senado." },
    { c: "eta_disolucion", k: "2018-05-02", f: "2 de mayo de 2018", t: "t", n: "ETA anuncia su disolución", d: "Fin de sus estructuras." },
    { c: "mocion", k: "2018-06-01", f: "1 de junio de 2018", t: "g", n: "Moción de censura", d: "180 votos a favor; Sánchez, presidente." },
    { c: "sentencia_proces", k: "2019-10-14", f: "14 de octubre de 2019", t: "t", n: "Sentencia del procés", d: "El Tribunal Supremo condena a los dirigentes independentistas juzgados." },
    { c: "coalicion", k: "2020-01-07", f: "7 de enero de 2020", t: "g", n: "Gobierno de coalición", d: "PSOE y Unidas Podemos." },
    { c: "alarma", k: "2020-03-14", f: "14 de marzo de 2020", t: "r", n: "Estado de alarma por la pandemia", d: "Confinamiento; duró hasta el 21 de junio." },
    { c: "vacuna", k: "2020-12-27", f: "27 de diciembre de 2020", t: "r", n: "Comienza la vacunación", d: "Contra la COVID-19." },
    { c: "elec23", k: "2023-07-23", f: "23 de julio de 2023", t: "g", n: "Elecciones generales de 2023", d: "PP 137 y PSOE 121." },
    { c: "inv23", k: "2023-11-16", f: "16 de noviembre de 2023", t: "g", n: "Investidura de Sánchez", d: "179 votos; aquí termina el relato." }
  ];
  var NOM = { g: "Gobiernos y elecciones", r: "Reformas, economía y sociedad", t: "Territorio, terrorismo y seguridad" };

  B.w.hesp14_linea = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "La democracia, hito a hito");
    cuerpo.innerHTML = '<p class="w-intro">Filtra por tipo y pulsa un hito para leerlo. Luego prueba el modo «Pregúntame».</p>' +
      '<div class="h14-fich">' + [["", "Todos"], ["g", "Gobiernos y elecciones"], ["r", "Reformas, economía y sociedad"], ["t", "Territorio y terrorismo"]].map(function (f, i) {
        return '<button type="button" class="h14-ch' + (i ? "" : " sel") + '" data-f="' + f[0] + '">' + f[1] + "</button>"; }).join("") + "</div>" +
      '<ul class="h14-lista" data-l></ul>' +
      '<div class="h14-q"><button type="button" class="chip-btn" data-preg>Pregúntame: ¿cuándo?</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Truco: 1981 (dimisión y 23-F), 1982 (OTAN y PSOE) y 1986 (CEE y referéndum) se confunden mucho; 2011 es el cese de ETA y 2018 su disolución.</p>';
    var filtro = "", abierto = -1, ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    var qq = cuerpo.querySelector("[data-qq]");
    function lista() {
      cuerpo.querySelector("[data-l]").innerHTML = HITOS.map(function (h, i) {
        if (filtro && h.t !== filtro) return "";
        return '<li><button type="button" class="h14-it' + (i === abierto ? " sel" : "") + '" data-t="' + h.t + '" data-i="' + i + '"><b>' + h.f + "</b>" + h.n + "</button>" +
          (i === abierto ? '<div class="h14-d"><i>' + NOM[h.t] + ".</i> " + h.d + "</div>" : "") + "</li>";
      }).join("");
    }
    cuerpo.addEventListener("click", function (ev) {
      var f = ev.target.closest("[data-f]");
      if (f) {
        filtro = f.getAttribute("data-f"); abierto = -1;
        Array.prototype.forEach.call(cuerpo.querySelectorAll("[data-f]"), function (x) { x.classList.toggle("sel", x === f); });
        lista(); return;
      }
      var it = ev.target.closest(".h14-it");
      if (it) { var i = +it.getAttribute("data-i"); abierto = abierto === i ? -1 : i; lista(); return; }
      if (ev.target.closest("[data-preg]")) {
        actual = (turno * 7 + 3) % HITOS.length; turno++; contada = false;
        var ops = [actual], d = 1;
        while (ops.length < 4 && d < HITOS.length) {
          [actual + d, actual - d].forEach(function (j) { if (ops.length < 4 && j >= 0 && j < HITOS.length && ops.indexOf(j) < 0) ops.push(j); });
          d++;
        }
        ops.sort(function (x, y) { return x - y; });
        qq.innerHTML = "<p><b>¿Cuándo?</b> " + HITOS[actual].n + '</p><div class="h14-fich">' +
          ops.map(function (j) { return '<button type="button" class="h14-op" data-o="' + j + '">' + HITOS[j].f + "</button>"; }).join("") + '</div><div class="h14-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".h14-op");
      if (o && actual >= 0 && !qq.querySelector(".h14-op.ok")) {
        var a = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (a === actual) ac++; }
        if (a === actual) { o.classList.add("ok"); res.textContent = "Correcto: " + HITOS[actual].d; }
        else { o.classList.add("mal"); res.textContent = "No es esa fecha; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
    lista();
  };
  B.hesp14 = { HITOS: HITOS };
})(typeof window !== "undefined" ? window : this);
