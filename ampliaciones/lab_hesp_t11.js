/* ============================================================
   Historia de España · tema 11 · un interactivo
   hesp11_linea: hitos de la Dictadura franquista (1938-1975) con filtro por tipo
   y modo «Pregúntame: ¿cuándo?» (opciones cercanas en el tiempo, para entrenar el orden).
   Estilos inyectados desde aquí (no en estilos.css). Datos verificados con herramientas/verificar_historia_esp_t11.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".h11-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".h11-ch, .h11-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".h11-ch:hover, .h11-op:hover { border-color: var(--pen); }",
    ".h11-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".h11-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".h11-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".h11-ch:focus-visible, .h11-op:focus-visible, .h11-it:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h11-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".h11-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".h11-res { margin-top: 8px; font-weight: 600; }",
    ".h11-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".h11-it { display: block; width: 100%; text-align: left; border: 0; border-left: 4px solid var(--line); background: none; color: var(--ink); font: 14px/1.4 var(--body); padding: 6px 10px; margin: 2px 0; cursor: pointer; }",
    ".h11-it:hover { background: var(--sheet); }",
    ".h11-it.sel { background: var(--sheet); font-weight: 600; }",
    ".h11-it[data-t=l] { border-left-color: var(--pen); }",
    ".h11-it[data-t=r] { border-left-color: var(--red, #c0392b); }",
    ".h11-it[data-t=e] { border-left-color: var(--ok); }",
    ".h11-it b { margin-right: 6px; }",
    ".h11-d { margin: 2px 0 6px 14px; font-size: 13.5px; color: var(--ink); line-height: 1.5; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h11-css")) return;
    var s = document.createElement("style"); s.id = "h11-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // t: l = régimen y leyes, r = represión y oposición, e = política exterior
  // k = fecha ISO (o año-mes) para ordenar y verificar; f = fecha que se muestra
  var HITOS = [
    { k: "1938-03-09", f: "9 de marzo de 1938", t: "l", n: "Fuero del Trabajo", d: "Primera Ley Fundamental: sindicato único y vertical, inspirado en la Carta del Lavoro italiana." },
    { k: "1939-02-09", f: "9 de febrero de 1939", t: "r", n: "Ley de Responsabilidades Políticas", d: "Castiga con efecto retroactivo a quienes habían apoyado a la República: multas, pérdida de bienes e inhabilitación." },
    { k: "1939-04-01", f: "1 de abril de 1939", t: "l", n: "Fin de la guerra y comienzo de la dictadura", d: "Franco firma el último parte de guerra y concentra todo el poder, sin constitución ni partidos." },
    { k: "1940-03-01", f: "1 de marzo de 1940", t: "r", n: "Ley de Represión de la Masonería y el Comunismo", d: "Persigue con penas de prisión la pertenencia a esas organizaciones." },
    { k: "1940-06-12", f: "12 de junio de 1940", t: "e", n: "No beligerancia", d: "España abandona la neutralidad y se declara no beligerante, favorable al Eje sin combatir." },
    { k: "1940-10-15", f: "15 de octubre de 1940", t: "r", n: "Fusilamiento de Companys", d: "El presidente de la Generalitat, entregado por la Gestapo, es fusilado en Barcelona." },
    { k: "1940-10-23", f: "23 de octubre de 1940", t: "e", n: "Entrevista de Hendaya", d: "Franco y Hitler se reúnen; Franco pide mucho a cambio de entrar en la guerra y no hay acuerdo." },
    { k: "1941-07", f: "Julio de 1941", t: "e", n: "La División Azul parte hacia Rusia", d: "Voluntarios españoles combaten junto a Alemania contra la URSS; la división sería retirada en octubre de 1943." },
    { k: "1942-07-17", f: "17 de julio de 1942", t: "l", n: "Ley Constitutiva de las Cortes", d: "Cortes de procuradores no elegidos libremente; no controlan al Gobierno." },
    { k: "1943-10", f: "Octubre de 1943", t: "e", n: "Vuelta a la neutralidad", d: "Con el Eje en retirada, Franco abandona la no beligerancia y retira la División Azul." },
    { k: "1944-10", f: "Octubre de 1944", t: "r", n: "Invasión del Valle de Arán", d: "Guerrilleros comunistas entran desde Francia; fracasa porque no hay levantamiento popular." },
    { k: "1945-03-19", f: "19 de marzo de 1945", t: "r", n: "Manifiesto de Lausana", d: "Don Juan de Borbón pide a Franco que se retire y se restaure la monarquía." },
    { k: "1945-07-17", f: "17 de julio de 1945", t: "l", n: "Fuero de los Españoles", d: "Declaración de derechos y deberes, limitados por los principios del régimen." },
    { k: "1945-10-22", f: "22 de octubre de 1945", t: "l", n: "Ley del Referéndum Nacional", d: "Permite consultar a los españoles sobre leyes importantes cuando lo decida Franco." },
    { k: "1946-12-12", f: "12 de diciembre de 1946", t: "e", n: "La ONU condena al régimen", d: "La Asamblea General recomienda retirar a los embajadores; comienza el aislamiento más duro." },
    { k: "1947-07-06", f: "6 de julio de 1947", t: "l", n: "Referéndum de la Ley de Sucesión", d: "Aprobado oficialmente por una gran mayoría; declara a España Reino, con Franco Jefe del Estado vitalicio. Se promulga el 26 de julio." },
    { k: "1948-08-25", f: "25 de agosto de 1948", t: "l", n: "Entrevista del Azor", d: "Franco y Don Juan acuerdan que el príncipe Juan Carlos se eduque en España." },
    { k: "1950-11-04", f: "4 de noviembre de 1950", t: "e", n: "La ONU revoca la condena", d: "Vuelven los embajadores: primer paso del fin del aislamiento, en plena Guerra Fría." },
    { k: "1953-08-27", f: "27 de agosto de 1953", t: "e", n: "Concordato con la Santa Sede", d: "Reconoce el catolicismo como religión oficial y da privilegios a la Iglesia." },
    { k: "1953-09-26", f: "26 de septiembre de 1953", t: "e", n: "Pactos de Madrid con EE. UU.", d: "Bases militares estadounidenses a cambio de ayuda económica y militar." },
    { k: "1955-12-14", f: "14 de diciembre de 1955", t: "e", n: "Ingreso en la ONU", d: "Fin formal del aislamiento diplomático." },
    { k: "1957-02-25", f: "25 de febrero de 1957", t: "l", n: "Gobierno de los tecnócratas", d: "Entran ministros vinculados al Opus Dei; modernizar la economía sin abrir la política." },
    { k: "1958-05-17", f: "17 de mayo de 1958", t: "l", n: "Principios del Movimiento Nacional", d: "Doctrina del régimen: «permanentes e inalterables»; monarquía tradicional, católica, social y representativa." },
    { k: "1959-07-31", f: "31 de julio de 1959", t: "r", n: "Nace ETA", d: "Organización nacionalista vasca que desde 1968 cometerá atentados mortales." },
    { k: "1962-06-05", f: "5 de junio de 1962", t: "r", n: "Reunión de Múnich", d: "Opositores del interior y del exilio piden democracia; el régimen la llama «contubernio»." },
    { k: "1963-04-20", f: "20 de abril de 1963", t: "r", n: "Fusilamiento de Julián Grimau", d: "Dirigente comunista condenado por un consejo de guerra; la protesta internacional fue muy amplia." },
    { k: "1963-12-02", f: "2 de diciembre de 1963", t: "r", n: "Tribunal de Orden Público", d: "Tribunal especial para delitos políticos, que sustituye en parte a la justicia militar." },
    { k: "1966-03-18", f: "18 de marzo de 1966", t: "l", n: "Ley de Prensa e Imprenta", d: "Fraga suprime la censura previa, pero se mantienen sanciones y secuestros." },
    { k: "1966-12-14", f: "14 de diciembre de 1966", t: "l", n: "Referéndum de la Ley Orgánica del Estado", d: "Consulta sin libertad de campaña; la ley se promulga el 10 de enero de 1967 y separa Jefe del Estado y Presidente del Gobierno." },
    { k: "1969-01-24", f: "24 de enero de 1969", t: "r", n: "Estado de excepción", d: "Respuesta a las protestas estudiantiles y obreras de aquel invierno." },
    { k: "1969-07-22", f: "22 de julio de 1969", t: "l", n: "Juan Carlos, sucesor a título de rey", d: "Las Cortes aceptan la propuesta de Franco, saltándose a Don Juan." },
    { k: "1970-12-03", f: "3 de diciembre de 1970", t: "r", n: "Proceso de Burgos", d: "Consejo de guerra contra miembros de ETA; las penas de muerte se conmutan el 30 de diciembre." },
    { k: "1973-06-08", f: "8 de junio de 1973", t: "l", n: "Carrero Blanco, presidente del Gobierno", d: "Por primera vez Franco separa la Jefatura del Estado de la Presidencia del Gobierno." },
    { k: "1973-12-20", f: "20 de diciembre de 1973", t: "r", n: "Asesinato de Carrero Blanco", d: "ETA asesina al presidente del Gobierno en Madrid (Operación Ogro)." },
    { k: "1974-02-12", f: "12 de febrero de 1974", t: "l", n: "Espíritu del 12 de febrero", d: "Arias Navarro promete una apertura que el «búnker» frena." },
    { k: "1974-03-02", f: "2 de marzo de 1974", t: "r", n: "Ejecución de Puig Antich", d: "Anarquista catalán ejecutado a garrote vil." },
    { k: "1975-09-27", f: "27 de septiembre de 1975", t: "r", n: "Últimas ejecuciones", d: "Cinco fusilados (tres del FRAP y dos de ETA); Europa retira embajadores." },
    { k: "1975-11-06", f: "6 de noviembre de 1975", t: "e", n: "Marcha Verde", d: "Marruecos organiza una marcha civil hacia el Sáhara; el 14 de noviembre, Acuerdos de Madrid." },
    { k: "1975-11-20", f: "20 de noviembre de 1975", t: "l", n: "Muere Franco", d: "Dos días después, las Cortes proclaman rey a Juan Carlos I." }
  ];
  var NOM = { l: "Régimen y leyes", r: "Represión y oposición", e: "Política exterior" };

  B.w.hesp11_linea = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "El franquismo, hito a hito");
    cuerpo.innerHTML = '<p class="w-intro">Filtra por tipo y pulsa un hito para leerlo. Luego prueba el modo «Pregúntame».</p>' +
      '<div class="h11-fich">' + [["", "Todos"], ["l", "Régimen y leyes"], ["r", "Represión y oposición"], ["e", "Política exterior"]].map(function (f, i) {
        return '<button type="button" class="h11-ch' + (i ? "" : " sel") + '" data-f="' + f[0] + '">' + f[1] + "</button>"; }).join("") + "</div>" +
      '<ul class="h11-lista" data-l></ul>' +
      '<div class="h11-q"><button type="button" class="chip-btn" data-preg>Pregúntame: ¿cuándo?</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Truco: 1953 (Concordato y Pactos) y 1955 (ONU) rompen el aislamiento; 1969 (Juan Carlos) abre el final del régimen.</p>';
    var filtro = "", abierto = -1, ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    var qq = cuerpo.querySelector("[data-qq]");
    function lista() {
      cuerpo.querySelector("[data-l]").innerHTML = HITOS.map(function (h, i) {
        if (filtro && h.t !== filtro) return "";
        return '<li><button type="button" class="h11-it' + (i === abierto ? " sel" : "") + '" data-t="' + h.t + '" data-i="' + i + '"><b>' + h.f + "</b>" + h.n + "</button>" +
          (i === abierto ? '<div class="h11-d"><i>' + NOM[h.t] + ".</i> " + h.d + "</div>" : "") + "</li>";
      }).join("");
    }
    cuerpo.addEventListener("click", function (ev) {
      var f = ev.target.closest("[data-f]");
      if (f) {
        filtro = f.getAttribute("data-f"); abierto = -1;
        Array.prototype.forEach.call(cuerpo.querySelectorAll("[data-f]"), function (x) { x.classList.toggle("sel", x === f); });
        lista(); return;
      }
      var it = ev.target.closest(".h11-it");
      if (it) { var i = +it.getAttribute("data-i"); abierto = abierto === i ? -1 : i; lista(); return; }
      if (ev.target.closest("[data-preg]")) {
        actual = (turno * 7 + 3) % HITOS.length; turno++; contada = false;
        var ops = [actual], d = 1;
        while (ops.length < 4 && d < HITOS.length) {
          [actual + d, actual - d].forEach(function (j) { if (ops.length < 4 && j >= 0 && j < HITOS.length && ops.indexOf(j) < 0) ops.push(j); });
          d++;
        }
        ops.sort(function (x, y) { return x - y; });
        qq.innerHTML = "<p><b>¿Cuándo?</b> " + HITOS[actual].n + '</p><div class="h11-fich">' +
          ops.map(function (j) { return '<button type="button" class="h11-op" data-o="' + j + '">' + HITOS[j].f + "</button>"; }).join("") + '</div><div class="h11-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".h11-op");
      if (o && actual >= 0 && !qq.querySelector(".h11-op.ok")) {
        var a = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (a === actual) ac++; }
        if (a === actual) { o.classList.add("ok"); res.textContent = "Correcto: " + HITOS[actual].d; }
        else { o.classList.add("mal"); res.textContent = "No es esa fecha; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
    lista();
  };
  B.hesp11 = { HITOS: HITOS };
})(typeof window !== "undefined" ? window : this);
