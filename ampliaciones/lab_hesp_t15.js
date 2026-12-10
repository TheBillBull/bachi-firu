/* ============================================================
   Historia de España · tema 15 · un interactivo
   hesp15_linea: hitos de España en Europa y en el mundo (1953-2022) con filtro por ámbito
   y modo «Pregúntame: ¿cuándo?» (opciones cercanas en el tiempo, para entrenar el orden).
   Estilos inyectados desde aquí (no en estilos.css). Datos verificados con herramientas/verificar_historia_esp_t15.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".h15-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".h15-ch, .h15-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".h15-ch:hover, .h15-op:hover { border-color: var(--pen); }",
    ".h15-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".h15-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".h15-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".h15-ch:focus-visible, .h15-op:focus-visible, .h15-it:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h15-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".h15-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".h15-res { margin-top: 8px; font-weight: 600; }",
    ".h15-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".h15-it { display: block; width: 100%; text-align: left; border: 0; border-left: 4px solid var(--line); background: none; color: var(--ink); font: 14px/1.4 var(--body); padding: 6px 10px; margin: 2px 0; cursor: pointer; }",
    ".h15-it:hover { background: var(--sheet); }",
    ".h15-it.sel { background: var(--sheet); font-weight: 600; }",
    ".h15-it[data-t=e] { border-left-color: var(--pen); }",
    ".h15-it[data-t=a] { border-left-color: var(--red, #c0392b); }",
    ".h15-it[data-t=x] { border-left-color: var(--ok); }",
    ".h15-it b { margin-right: 6px; }",
    ".h15-d { margin: 2px 0 6px 14px; font-size: 13.5px; color: var(--ink); line-height: 1.5; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h15-css")) return;
    var s = document.createElement("style"); s.id = "h15-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // t: e = Europa y euro, a = OTAN y relación con EE. UU., x = Iberoamérica, Mediterráneo, ONU y asuntos pendientes
  // k = fecha ISO para ordenar y verificar; f = fecha que se muestra; c = clave de HECHOS (verificador)
  var HITOS = [
    { c: "pactos53", k: "1953-09-26", f: "26 de septiembre de 1953", t: "a", n: "Pactos de Madrid con EE. UU.", d: "Bases norteamericanas a cambio de ayuda económica y militar." },
    { c: "onu55", k: "1955-12-14", f: "14 de diciembre de 1955", t: "x", n: "Ingreso en la ONU", d: "Fin del aislamiento diplomático del primer franquismo." },
    { c: "solicitud62", k: "1962-02-09", f: "9 de febrero de 1962", t: "e", n: "Solicitud de asociación a la CEE", d: "Presentada por el ministro Castiella; no prosperó por ser una dictadura." },
    { c: "acuerdo70", k: "1970-06-29", f: "29 de junio de 1970", t: "e", n: "Acuerdo Preferencial con la CEE", d: "Rebaja de aranceles, sin adhesión." },
    { c: "sahara75", k: "1975-11-14", f: "14 de noviembre de 1975", t: "x", n: "Acuerdos de Madrid sobre el Sáhara", d: "España, Marruecos y Mauritania: España abandona la administración del territorio." },
    { c: "solicitud77", k: "1977-07-28", f: "28 de julio de 1977", t: "e", n: "Solicitud formal de adhesión a la CEE", d: "Con Suárez, tras las primeras elecciones democráticas." },
    { c: "consejo_europa", k: "1977-11-24", f: "24 de noviembre de 1977", t: "e", n: "Ingreso en el Consejo de Europa", d: "Organización de derechos humanos y democracia." },
    { c: "negoc79", k: "1979-02-05", f: "5 de febrero de 1979", t: "e", n: "Apertura de las negociaciones de adhesión", d: "Se abren en Bruselas; durarán más de seis años." },
    { c: "otan_congreso", k: "1981-10-29", f: "29 de octubre de 1981", t: "a", n: "El Congreso aprueba el ingreso en la OTAN", d: "Con el voto en contra de PSOE y PCE." },
    { c: "otan82", k: "1982-05-30", f: "30 de mayo de 1982", t: "a", n: "Ingreso en la OTAN", d: "España, miembro número 16; decidido por la UCD sin referéndum." },
    { c: "decalogo", k: "1984-10-23", f: "23 de octubre de 1984", t: "a", n: "Decálogo de paz y seguridad", d: "Felipe González fija las condiciones para permanecer en la OTAN." },
    { c: "verja85", k: "1985-02-05", f: "5 de febrero de 1985", t: "x", n: "Reapertura de la verja de Gibraltar", d: "Cerrada desde 1969." },
    { c: "cee_firma", k: "1985-06-12", f: "12 de junio de 1985", t: "e", n: "Firma del Tratado de Adhesión a la CEE", d: "En Madrid y Lisboa; el ingreso será el 1 de enero de 1986." },
    { c: "cee_entrada", k: "1986-01-01", f: "1 de enero de 1986", t: "e", n: "Ingreso en la CEE", d: "Junto con Portugal: miembros 11.º y 12.º." },
    { c: "acta_unica", k: "1986-02-17", f: "17 de febrero de 1986", t: "e", n: "Acta Única Europea", d: "Marca el objetivo del mercado único para 1992." },
    { c: "otan_ref", k: "1986-03-12", f: "12 de marzo de 1986", t: "a", n: "Referéndum de la OTAN", d: "Gana el «sí» con el 52,54 %, con tres condiciones." },
    { c: "elec_pe87", k: "1987-06-10", f: "10 de junio de 1987", t: "e", n: "Primeras elecciones europeas en España", d: "Se eligen 60 eurodiputados." },
    { c: "convenio88", k: "1988-12-01", f: "1 de diciembre de 1988", t: "a", n: "Convenio de Defensa con EE. UU.", d: "Reduce la presencia norteamericana." },
    { c: "sme89", k: "1989-06-19", f: "19 de junio de 1989", t: "e", n: "La peseta entra en el SME", d: "Primer paso hacia la moneda única." },
    { c: "minurso91", k: "1991-04-29", f: "29 de abril de 1991", t: "x", n: "Creación de la MINURSO", d: "Misión de la ONU para el referéndum del Sáhara, aún sin celebrar." },
    { c: "schengen_adh", k: "1991-06-25", f: "25 de junio de 1991", t: "e", n: "España se adhiere al Acuerdo de Schengen", d: "Los controles de fronteras interiores desaparecerán en 1995." },
    { c: "marruecos91", k: "1991-07-04", f: "4 de julio de 1991", t: "x", n: "Tratado de Amistad con Marruecos", d: "Buena vecindad y cooperación." },
    { c: "cumbre91", k: "1991-07-18", f: "18 de julio de 1991", t: "x", n: "I Cumbre Iberoamericana", d: "Guadalajara (México); dos jornadas." },
    { c: "madrid91", k: "1991-10-30", f: "30 de octubre de 1991", t: "x", n: "Conferencia de Paz de Madrid", d: "Sobre Oriente Próximo." },
    { c: "maastricht", k: "1992-02-07", f: "7 de febrero de 1992", t: "e", n: "Tratado de Maastricht", d: "Crea la Unión Europea y la ciudadanía europea." },
    { c: "maastricht_vigor", k: "1993-11-01", f: "1 de noviembre de 1993", t: "e", n: "Maastricht entra en vigor", d: "Nace oficialmente la Unión Europea." },
    { c: "schengen95", k: "1995-03-26", f: "26 de marzo de 1995", t: "e", n: "Se suprimen los controles de Schengen", d: "Libre circulación de personas entre los países del espacio Schengen." },
    { c: "barcelona95", k: "1995-11-27", f: "27 de noviembre de 1995", t: "x", n: "Conferencia Euromediterránea de Barcelona", d: "Nace el Proceso de Barcelona (declaración del día 28)." },
    { c: "madrid95", k: "1995-12-15", f: "15 de diciembre de 1995", t: "e", n: "Consejo Europeo de Madrid", d: "Se decide el nombre «euro» y el calendario de la moneda única." },
    { c: "madrid_otan97", k: "1997-07-08", f: "8 de julio de 1997", t: "a", n: "Cumbre de la OTAN en Madrid", d: "Invita a Polonia, Hungría y la República Checa." },
    { c: "euro_decision", k: "1998-05-02", f: "2 de mayo de 1998", t: "e", n: "Decisión sobre los países del euro", d: "España queda entre los once fundadores." },
    { c: "euro_cuenta", k: "1999-01-01", f: "1 de enero de 1999", t: "e", n: "El euro, moneda de cuenta", d: "Se fija el cambio: 166,386 pesetas por euro." },
    { c: "ley_ext00", k: "2000-01-11", f: "11 de enero de 2000", t: "x", n: "Ley Orgánica 4/2000 de Extranjería", d: "Derechos y libertades de los extranjeros." },
    { c: "euro_fisico", k: "2002-01-01", f: "1 de enero de 2002", t: "e", n: "Monedas y billetes en euros", d: "Entran en circulación." },
    { c: "peseta_fin", k: "2002-02-28", f: "28 de febrero de 2002", t: "e", n: "Fin del curso legal de la peseta", d: "Desde esa fecha solo vale el euro." },
    { c: "sevilla02", k: "2002-06-21", f: "21 de junio de 2002", t: "e", n: "Consejo Europeo de Sevilla", d: "Bajo presidencia española; la inmigración, en el centro." },
    { c: "perejil02", k: "2002-07-11", f: "11 de julio de 2002", t: "x", n: "Crisis de Perejil", d: "Marruecos ocupa el islote; España lo desaloja días después." },
    { c: "consulta_gib02", k: "2002-11-07", f: "7 de noviembre de 2002", t: "x", n: "Consulta en Gibraltar", d: "Rechazo masivo a la soberanía compartida." },
    { c: "azores", k: "2003-03-16", f: "16 de marzo de 2003", t: "a", n: "Foto de las Azores", d: "Apoyo español a la guerra de Irak." },
    { c: "ampliacion04", k: "2004-05-01", f: "1 de mayo de 2004", t: "e", n: "Ampliación de la UE a diez países", d: "Casi todos del este de Europa." },
    { c: "ref_const05", k: "2005-02-20", f: "20 de febrero de 2005", t: "e", n: "Referéndum sobre la Constitución Europea", d: "Gana el «sí» (76,7 %) con participación del 42 %." },
    { c: "lisboa", k: "2007-12-13", f: "13 de diciembre de 2007", t: "e", n: "Firma del Tratado de Lisboa", d: "Sustituye al Tratado Constitucional." },
    { c: "upm08", k: "2008-07-13", f: "13 de julio de 2008", t: "x", n: "Unión por el Mediterráneo", d: "Se crea en París, con secretariado en Barcelona." },
    { c: "lisboa_vigor", k: "2009-12-01", f: "1 de diciembre de 2009", t: "e", n: "Tratado de Lisboa en vigor", d: "Presidencia estable del Consejo Europeo y Alto Representante." },
    { c: "ypf12", k: "2012-04-16", f: "16 de abril de 2012", t: "x", n: "Argentina expropia YPF a Repsol", d: "Tensión con una gran empresa española en Iberoamérica." },
    { c: "cop25", k: "2019-12-02", f: "2 de diciembre de 2019", t: "x", n: "Cumbre del clima COP25 en Madrid", d: "Se abre en Madrid, tras trasladarse desde Chile." },
    { c: "brexit", k: "2020-01-31", f: "31 de enero de 2020", t: "e", n: "Brexit", d: "El Reino Unido sale de la Unión Europea." },
    { c: "ngeu", k: "2020-07-21", f: "21 de julio de 2020", t: "e", n: "Acuerdo sobre Next Generation EU", d: "750.000 millones de euros para la recuperación tras la pandemia." },
    { c: "gib_acuerdo20", k: "2020-12-31", f: "31 de diciembre de 2020", t: "x", n: "Acuerdo de principio sobre Gibraltar", d: "Entre España y Reino Unido, tras el Brexit." },
    { c: "sahara22", k: "2022-03-18", f: "18 de marzo de 2022", t: "x", n: "Carta sobre el Sáhara Occidental", d: "Se hace pública la posición de España sobre el plan marroquí de autonomía." }
  ];
  var NOM = { e: "Europa y euro", a: "OTAN y EE. UU.", x: "Mundo y asuntos pendientes" };

  B.w.hesp15_linea = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "España en Europa y en el mundo, hito a hito");
    cuerpo.innerHTML = '<p class="w-intro">Filtra por tipo y pulsa un hito para leerlo. Luego prueba el modo «Pregúntame».</p>' +
      '<div class="h15-fich">' + [["", "Todos"], ["e", "Europa y euro"], ["a", "OTAN y EE. UU."], ["x", "Mundo y asuntos pendientes"]].map(function (f, i) {
        return '<button type="button" class="h15-ch' + (i ? "" : " sel") + '" data-f="' + f[0] + '">' + f[1] + "</button>"; }).join("") + "</div>" +
      '<ul class="h15-lista" data-l></ul>' +
      '<div class="h15-q"><button type="button" class="chip-btn" data-preg>Pregúntame: ¿cuándo?</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Truco: 1982 es el ingreso en la OTAN y 1986 el referéndum; 1985 es la firma de la CEE y 1986 el ingreso; 1999 es el euro como moneda de cuenta y 2002 el de monedas y billetes.</p>';
    var filtro = "", abierto = -1, ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    var qq = cuerpo.querySelector("[data-qq]");
    function lista() {
      cuerpo.querySelector("[data-l]").innerHTML = HITOS.map(function (h, i) {
        if (filtro && h.t !== filtro) return "";
        return '<li><button type="button" class="h15-it' + (i === abierto ? " sel" : "") + '" data-t="' + h.t + '" data-i="' + i + '"><b>' + h.f + "</b>" + h.n + "</button>" +
          (i === abierto ? '<div class="h15-d"><i>' + NOM[h.t] + ".</i> " + h.d + "</div>" : "") + "</li>";
      }).join("");
    }
    cuerpo.addEventListener("click", function (ev) {
      var f = ev.target.closest("[data-f]");
      if (f) {
        filtro = f.getAttribute("data-f"); abierto = -1;
        Array.prototype.forEach.call(cuerpo.querySelectorAll("[data-f]"), function (x) { x.classList.toggle("sel", x === f); });
        lista(); return;
      }
      var it = ev.target.closest(".h15-it");
      if (it) { var i = +it.getAttribute("data-i"); abierto = abierto === i ? -1 : i; lista(); return; }
      if (ev.target.closest("[data-preg]")) {
        actual = (turno * 7 + 3) % HITOS.length; turno++; contada = false;
        var ops = [actual], d = 1;
        while (ops.length < 4 && d < HITOS.length) {
          [actual + d, actual - d].forEach(function (j) { if (ops.length < 4 && j >= 0 && j < HITOS.length && ops.indexOf(j) < 0) ops.push(j); });
          d++;
        }
        ops.sort(function (x, y) { return x - y; });
        qq.innerHTML = "<p><b>¿Cuándo?</b> " + HITOS[actual].n + '</p><div class="h15-fich">' +
          ops.map(function (j) { return '<button type="button" class="h15-op" data-o="' + j + '">' + HITOS[j].f + "</button>"; }).join("") + '</div><div class="h15-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".h15-op");
      if (o && actual >= 0 && !qq.querySelector(".h15-op.ok")) {
        var a = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (a === actual) ac++; }
        if (a === actual) { o.classList.add("ok"); res.textContent = "Correcto: " + HITOS[actual].d; }
        else { o.classList.add("mal"); res.textContent = "No es esa fecha; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
    lista();
  };
  B.hesp15 = { HITOS: HITOS };
})(typeof window !== "undefined" ? window : this);
