/* ============================================================
   Historia de España · ampliaciones · Tema 14 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t14.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t14/" + ref); }
  var S = B.parte.hesp14a.secciones, NU_ = B.parte.hesp14a.nuevas;

  var resumen = [
    "La democracia se consolidó con la dimisión de <b>Suárez</b> (enero de 1981), el fracaso del golpe del <b>23-F</b> y la victoria por mayoría absoluta del <b>PSOE</b> en octubre de 1982: por primera vez el poder cambiaba de signo sin traumas.",
    "<b>Felipe González</b> (1982-1996) modernizó el país: reconversión industrial, sanidad y educación universales, ingreso en la <b>CEE</b> (1986), referéndum de la <b>OTAN</b> (1986), Expo y Juegos Olímpicos (1992); se desgastó por el paro, el GAL y la corrupción.",
    "<b>Aznar</b> (1996-2004) cumplió los criterios del <b>euro</b>, acabó con la mili obligatoria (2001) y apoyó la guerra de Irak; tras los atentados del <b>11-M</b> (2004) ganó el PSOE de <b>Zapatero</b>, que amplió derechos (matrimonio igualitario, igualdad, dependencia).",
    "La <b>crisis de 2008</b> trajo paro superior al 26 %, ajustes, rescate bancario (2012) y el <b>15-M</b>; con <b>Rajoy</b> (2011-2018) terminó ETA (cese en 2011, disolución en 2018), abdicó Juan Carlos I (2014) y estalló la crisis catalana (artículo 155, 2017).",
    "Desde 2015 el bipartidismo se rompió; en 2018 triunfó la primera <b>moción de censura</b> (Sánchez) y en 2020 llegó el primer Gobierno de coalición y la pandemia. El relato se cierra con la investidura de noviembre de 2023."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "Los gobiernos constitucionales · 1979-2023",
    autores: [
      { n: "De UCD al PSOE", f: "1979-1996", l: "Suárez, Calvo-Sotelo y Felipe González" },
      { n: "Alternancia y crisis", f: "1996-2023", l: "Aznar, Zapatero, Rajoy y Sánchez" }
    ],
    obras: ["Constitución de 1978", "Reyes: Juan Carlos I y Felipe VI"],
    bloques: [
      { t: "UCD y el 23-F (1979-1982)", frases: ["Sin mayoría absoluta; la UCD se descompone.", "Dimite Suárez y fracasa el golpe de Tejero.", "Calvo-Sotelo: divorcio, pactos autonómicos y OTAN."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1 mar 1979", "Elecciones generales: gana la UCD"], ["29 ene 1981", "Dimisión de Suárez"], ["23 feb 1981", "Golpe del 23-F"], ["25 feb 1981", "Investidura de Calvo-Sotelo"], ["30 may 1982", "Ingreso en la OTAN"]] } },
      { t: "Gobiernos del PSOE (1982-1996)", frases: ["Mayoría absoluta y modernización.", "Reconversión, sanidad y educación universales.", "Desgaste por paro, GAL y corrupción."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["28 oct 1982", "Victoria del PSOE por mayoría absoluta"], ["1 ene 1986", "Ingreso en la CEE"], ["12 mar 1986", "Referéndum de la OTAN"], ["14 dic 1988", "Huelga general"], ["25 jul 1992", "Juegos Olímpicos de Barcelona"]] } },
      { t: "Aznar (1996-2004)", frases: ["Equilibrio presupuestario y entrada en el euro.", "Mayoría absoluta en 2000 y guerra de Irak.", "Terminó con el atentado del 11-M."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["3 mar 1996", "Victoria del PP"], ["1 ene 1999", "El euro, moneda de cuenta"], ["31 dic 2001", "Fin del servicio militar obligatorio"], ["16 mar 2003", "Foto de las Azores"], ["11 mar 2004", "Atentados del 11-M"]] } },
      { t: "Zapatero (2004-2011)", frases: ["Amplía derechos y retira las tropas de Irak.", "Estatut de 2006 y crisis de 2008.", "Ajuste en 2010 y reforma del artículo 135."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["14 mar 2004", "Victoria del PSOE"], ["1 jul 2005", "Matrimonio igualitario"], ["22 mar 2007", "Ley de Igualdad"], ["15 sep 2008", "Quiebra de Lehman Brothers"], ["12 may 2010", "Plan de ajuste"]] } },
      { t: "Rajoy (2011-2018)", frases: ["Reforma laboral y rescate bancario.", "Fin de ETA, abdicación y crisis catalana.", "Cae por la primera moción de censura."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["20 oct 2011", "ETA anuncia el cese definitivo"], ["19 jun 2014", "Felipe VI, proclamado rey"], ["27 oct 2017", "Artículo 155 en Cataluña"], ["2 may 2018", "ETA anuncia su disolución"], ["1 jun 2018", "Moción de censura"]] } },
      { t: "Sánchez desde 2018", frases: ["Primer Gobierno de coalición desde 1936.", "Pandemia y fondos europeos.", "Relato cerrado en noviembre de 2023."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["7 ene 2020", "Gobierno de coalición"], ["14 mar 2020", "Estado de alarma por la pandemia"], ["27 dic 2020", "Comienza la vacunación"], ["23 jul 2023", "Elecciones generales"], ["16 nov 2023", "Investidura de Sánchez"]] } }
    ],
    resumen: [
      "Entre 1981 y 1982 la democracia se <b>consolidó</b>: golpe fracasado y alternancia pacífica.",
      "Los gobiernos de PSOE y PP se turnaron hasta 2015; Europa fue el proyecto común (CEE, euro).",
      "La <b>crisis de 2008</b> rompió el bipartidismo y la crisis catalana puso a prueba el Estado de las Autonomías."
    ],
    conecta: [
      { con: "Tema 13 (Transición y Constitución):", rel: "las reglas del juego que aquí se aplican." },
      { con: "Tema 15 (España en Europa y el mundo):", rel: "la política exterior que aquí solo se menciona." }
    ],
    claves: [
      ["Investidura", "Votación del Congreso que elige al presidente del Gobierno (art. 99)"],
      ["Moción de censura constructiva", "Derriba al Gobierno solo si propone un candidato alternativo (art. 113)"],
      ["23-F", "Golpe de Estado fracasado del 23 de febrero de 1981"],
      ["Reconversión industrial", "Cierre y ajuste de sectores en crisis en los años 80"],
      ["GAL", "Grupos Antiterroristas de Liberación: terrorismo de Estado, 1983-1987"],
      ["Convergencia", "Criterios para entrar en el euro (déficit por debajo del 3 %)"],
      ["11-M", "Atentados yihadistas en los trenes de Madrid (2004)"],
      ["Bipartidismo", "Alternancia de dos grandes partidos, PSOE y PP"],
      ["Artículo 155", "Permite al Gobierno, con el Senado, obligar a una comunidad a cumplir la ley"],
      ["Estado de alarma", "Situación de emergencia prevista en el art. 116 (2020: pandemia)"]
    ],
    cita: { txt: "La Corona, símbolo de la permanencia y unidad de la Patria, no puede tolerar en forma alguna acciones o actitudes de personas que pretendan interrumpir por la fuerza el proceso democrático.", autor: "Juan Carlos I, mensaje del 24 de febrero de 1981", obra: "fragmento adaptado" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Adolfo Suárez", "Presidente de la UCD; dimitió antes del 23-F"],
        ["Leopoldo Calvo-Sotelo", "Presidente tras el 23-F; ingreso en la OTAN"],
        ["Antonio Tejero", "Teniente coronel de la Guardia Civil que ocupó el Congreso"],
        ["Felipe González", "Presidente socialista durante catorce años"],
        ["José María Aznar", "Presidente del PP; euro y fin de la mili"],
        ["José Luis Rodríguez Zapatero", "Presidente del PSOE; leyes de igualdad y matrimonio igualitario"],
        ["Mariano Rajoy", "Presidente del PP en la crisis; perdió la moción de censura"],
        ["Pedro Sánchez", "Presidente tras la moción de censura de 2018"]
      ]
    },
    territorio: {
      titulo: "Territorio y terrorismo",
      consigna: "¿Pertenece a la construcción autonómica o al terrorismo?",
      categorias: ["Construcción autonómica y conflicto territorial", "Terrorismo"],
      items: [
        { t: "Estatutos de Cataluña y País Vasco (1979)", c: 0 },
        { t: "Atentado de Hipercor (1987)", c: 1 },
        { t: "Pactos autonómicos (1981)", c: 0 },
        { t: "Asesinato de Miguel Ángel Blanco (1997)", c: 1 },
        { t: "Sentencia del Tribunal Constitucional sobre el Estatut (2010)", c: 0 },
        { t: "Atentados del 11-M (2004)", c: 1 },
        { t: "Aplicación del artículo 155 (2017)", c: 0 },
        { t: "Atentados de Barcelona y Cambrils (2017)", c: 1 }
      ]
    },
    gobiernos: {
      titulo: "¿Qué Gobierno lo hizo?",
      consigna: "Clasifica cada medida según el partido del presidente.",
      categorias: ["Gobierno del PSOE", "Gobierno del PP"],
      items: [
        { t: "Reconversión industrial (1984)", c: 0 },
        { t: "Entrada en el euro (1999)", c: 1 },
        { t: "Ley General de Sanidad (1986)", c: 0 },
        { t: "Fin del servicio militar obligatorio (2001)", c: 1 },
        { t: "Matrimonio igualitario (2005)", c: 0 },
        { t: "Reforma laboral (2012)", c: 1 },
        { t: "Ley de Dependencia (2006)", c: 0 },
        { t: "Rescate bancario (2012)", c: 1 }
      ]
    },
    leyes14: {
      titulo: "Antes o después de la crisis",
      consigna: "¿Se aprobó antes de la crisis de 2008 o después?",
      categorias: ["Antes de 2008", "Desde 2008"],
      items: [
        { t: "Ley de Igualdad (2007)", c: 0 },
        { t: "Reforma del artículo 135 (2011)", c: 1 },
        { t: "Ley de Dependencia (2006)", c: 0 },
        { t: "Reforma laboral (2012)", c: 1 },
        { t: "Matrimonio igualitario (2005)", c: 0 },
        { t: "Ley del aborto de plazos (2010)", c: 1 },
        { t: "Ley de Violencia de Género (2004)", c: 0 },
        { t: "Rescate bancario (2012)", c: 1 }
      ]
    },
    orden14: {
      titulo: "Seis hitos en orden",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Golpe del 23-F (1981)" },
        { t: "Ingreso en la CEE (1986)" },
        { t: "Juegos Olímpicos de Barcelona (1992)" },
        { t: "Atentados del 11-M (2004)" },
        { t: "Aplicación del artículo 155 (2017)" },
        { t: "Gobierno de coalición PSOE-Unidas Podemos (2020)" }
      ]
    },
    quiz14: {
      titulo: "Test del tema 14",
      preguntas: [
        { q: "¿Qué ocurrió el 23 de febrero de 1981?", op: ["Tejero entró en el Congreso durante la investidura de Calvo-Sotelo", "Dimitió Suárez", "Ganó el PSOE las elecciones", "España ingresó en la OTAN"], ok: 0, porque: "Fue un golpe de Estado fracasado; Suárez había dimitido el 29 de enero." },
        { q: "¿Cuántos escaños sacó el PSOE el 28 de octubre de 1982?", op: ["202", "168", "176", "186"], ok: 0, porque: "202 de 350, mayoría absoluta (176)." },
        { q: "¿Cuándo ingresó España en la CEE?", op: ["El 1 de enero de 1986", "En 1982", "El 12 de marzo de 1986", "En 1992"], ok: 0, porque: "El tratado se firmó el 12 de junio de 1985 y entró en vigor el 1 de enero de 1986." },
        { q: "¿Qué se votó el 12 de marzo de 1986?", op: ["La permanencia en la OTAN", "La Constitución", "El ingreso en la CEE", "El Estatut de Cataluña"], ok: 0, porque: "Ganó el «sí», con condiciones." },
        { q: "¿Qué ocurrió el 14 de diciembre de 1988?", op: ["Una huelga general convocada por CC. OO. y UGT", "El referéndum de la OTAN", "Un atentado de ETA", "La moción de censura"], ok: 0, porque: "Paralizó el país y obligó al Gobierno a negociar." },
        { q: "¿Qué dos acontecimientos coincidieron en 1992?", op: ["Expo de Sevilla y Juegos Olímpicos de Barcelona", "Euro y Maastricht", "OTAN y CEE", "11-M y Prestige"], ok: 0, porque: "Fue el año de la imagen de modernidad; el 7 de febrero se firmó Maastricht." },
        { q: "¿Qué decisión se aplicó el 31 de diciembre de 2001?", op: ["Fin del servicio militar obligatorio", "Entrada del euro en circulación", "Retirada de Irak", "Ley de Igualdad"], ok: 0, porque: "El euro en circulación fue el 1 de enero de 2002." },
        { q: "¿Qué ley aprobó Zapatero el 1 de julio de 2005?", op: ["Matrimonio entre personas del mismo sexo", "Ley de Dependencia", "Ley de Memoria Histórica", "Ley del aborto de plazos"], ok: 0, porque: "Fue la Ley 13/2005." },
        { q: "¿Qué reforma constitucional se aprobó en 2011?", op: ["La del artículo 135 (estabilidad presupuestaria)", "La del artículo 155", "La del artículo 2", "La de la Corona"], ok: 0, porque: "Fue la segunda, tras la de 1992." },
        { q: "¿Qué anunció ETA el 20 de octubre de 2011?", op: ["El cese definitivo de su actividad armada", "Su disolución", "Una tregua temporal", "El desarme"], ok: 0, porque: "La disolución se comunicó el 2 de mayo de 2018." },
        { q: "¿Qué ocurrió el 27 de octubre de 2017?", op: ["El Parlament votó la independencia y el Senado aprobó el artículo 155", "Se celebró el referéndum del 1-O", "Se dictó la sentencia del procés", "Se disolvió ETA"], ok: 0, porque: "El referéndum fue el 1 de octubre; la sentencia, el 14 de octubre de 2019." },
        { q: "¿Qué tuvo de especial la moción de censura del 1 de junio de 2018?", op: ["Fue la primera que prosperó en democracia", "Fue la primera de la historia", "La ganó el PP", "Se rechazó"], ok: 0, porque: "Sánchez obtuvo 180 votos y desplazó a Rajoy." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["Suárez dimitió después del 23-F", "Suárez dimitió en enero de 1981", "Calvo-Sotelo fue investido el 25 de febrero de 1981", "El golpe ocurrió durante la investidura de Calvo-Sotelo"], ok: 0, porque: "Dimitió el 29 de enero, antes del golpe del 23 de febrero." },
        { q: "¿Cuál es FALSA?", op: ["España ingresó en la OTAN en 1986", "España ingresó en la OTAN el 30 de mayo de 1982", "En 1986 hubo un referéndum sobre la permanencia", "El referéndum se celebró con el PSOE en el Gobierno"], ok: 0, porque: "El ingreso fue en 1982 (UCD); en 1986 se votó la permanencia." },
        { q: "¿Cuál es FALSA?", op: ["El euro entró en circulación en 1999", "El euro fue moneda de cuenta desde 1999", "Monedas y billetes llegaron en 2002", "Antes hubo que cumplir los criterios de convergencia"], ok: 0, porque: "En 1999 solo se fijaron los tipos; la circulación fue en 2002." },
        { q: "¿Cuál es FALSA?", op: ["Los atentados del 11-M fueron obra de ETA", "Fueron en 2004", "Eran atentados yihadistas", "Murieron 192 personas"], ok: 0, porque: "Fue un atentado yihadista." },
        { q: "¿Cuál es FALSA?", op: ["ETA se disolvió en 2011", "ETA cesó su actividad armada en 2011", "ETA se disolvió en 2018", "Mató a más de 800 personas"], ok: 0, porque: "2011 fue el cese; la disolución es de 2018." },
        { q: "¿Cuál es FALSA?", op: ["El artículo 155 se aplicó en Cataluña en 1981", "Se aplicó en 2017", "Exige la aprobación del Senado", "Se convocaron elecciones el 21 de diciembre de 2017"], ok: 0, porque: "Se aplicó por primera vez en 2017." },
        { q: "¿Cuál es FALSA?", op: ["Felipe VI fue proclamado rey en 1975", "Fue proclamado el 19 de junio de 2014", "Sucedió a su padre, Juan Carlos I", "Juan Carlos I abdicó en 2014"], ok: 0, porque: "En 1975 fue proclamado Juan Carlos I." },
        { q: "¿Cuál es FALSA?", op: ["Rajoy ganó la moción de censura de 2018", "Sánchez ganó con 180 votos", "Fue la primera moción exitosa", "Se presentó tras la sentencia del caso Gürtel"], ok: 0, porque: "Rajoy la perdió." }
      ]
    },
    tarjetas14: {
      titulo: "Tarjetas del tema 14",
      cartas: [
        { a: "Elecciones de 1979", b: "1 de marzo de 1979: gana la UCD con 168 escaños" },
        { a: "Dimisión de Suárez", b: "29 de enero de 1981" },
        { a: "23-F", b: "23 de febrero de 1981: Tejero en el Congreso; fracasa el golpe" },
        { a: "Calvo-Sotelo", b: "Presidente 1981-1982; investido el 25 de febrero de 1981" },
        { a: "Ingreso en la OTAN", b: "30 de mayo de 1982, con la UCD" },
        { a: "Victoria del PSOE", b: "28 de octubre de 1982: 202 escaños, mayoría absoluta" },
        { a: "Felipe González", b: "Presidente de 1982 a 1996" },
        { a: "Ingreso en la CEE", b: "1 de enero de 1986" },
        { a: "Referéndum de la OTAN", b: "12 de marzo de 1986; ganó el «sí»" },
        { a: "Huelga general", b: "14 de diciembre de 1988, CC. OO. y UGT" },
        { a: "1992", b: "Expo de Sevilla y Juegos de Barcelona; Maastricht (7 de febrero)" },
        { a: "GAL", b: "1983-1987: terrorismo de Estado; condena en 1998" },
        { a: "Aznar", b: "Presidente de 1996 a 2004; investido el 4 de mayo de 1996" },
        { a: "Euro", b: "1999 (cuenta) y 1 de enero de 2002 (monedas y billetes)" },
        { a: "Fin de la mili", b: "31 de diciembre de 2001" },
        { a: "Foto de las Azores", b: "16 de marzo de 2003; apoyo a la guerra de Irak" },
        { a: "11-M", b: "11 de marzo de 2004; 192 muertos en los trenes de Madrid" },
        { a: "Zapatero", b: "Presidente de 2004 a 2011; investido el 16 de abril de 2004" },
        { a: "Matrimonio igualitario", b: "Ley 13/2005, de 1 de julio" },
        { a: "Lehman Brothers", b: "15 de septiembre de 2008: crisis financiera global" },
        { a: "Plan de ajuste", b: "12 de mayo de 2010: recortes y congelación de pensiones" },
        { a: "15-M", b: "15 de mayo de 2011: indignados y fin del bipartidismo" },
        { a: "Cese de ETA", b: "20 de octubre de 2011" },
        { a: "Disolución de ETA", b: "2 de mayo de 2018" },
        { a: "Abdicación", b: "Anuncio el 2 de junio de 2014; Felipe VI el 19 de junio" },
        { a: "Artículo 155", b: "Aplicado el 27 de octubre de 2017 en Cataluña" },
        { a: "Moción de censura", b: "1 de junio de 2018: 180 votos; Sánchez presidente" },
        { a: "Estado de alarma", b: "14 de marzo de 2020, por la pandemia de COVID-19" }
      ]
    }
  };

  // ---------------------------------------------------------------- ejercicios
  var N = [];
  function O(id, nv, enun, ops, ok, pasos, res, et) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "opcion", etiqueta: et || "Tu respuesta", opciones: ops, ok: ok }, pasos: pasos, resultado: res || ops[ok] });
  }
  function C(et, ops, ok) { return { tipo: "opcion", etiqueta: et, opciones: ops, ok: ok }; }
  function M(id, nv, enun, campos, pasos, res) { N.push({ id: id, nivel: nv, enunciado: enun, check: campos, pasos: pasos, resultado: res }); }
  var VF = ["Verdadero", "Falso"];
  function V(id, nv, enun, ver, justif, ok, pasos, res) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: [C("¿Verdadero o falso?", VF, ver ? 0 : 1), C("Justificación", justif, ok)], pasos: pasos, resultado: res });
  }
  function T(id, nv, enun, et, valores, pasos, res) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "texto", etiqueta: et, valores: valores }, pasos: pasos, resultado: res || valores[0] });
  }
  function R(id, enun, filas, items, pasos, res) {
    N.push({ id: id, nivel: 3, enunciado: enun, check: { tipo: "rubrica", etiqueta: "Tu respuesta", filas: filas, items: items }, pasos: pasos, resultado: res });
  }
  function NU(id, nv, enun, valor, unidad, pasos, res, tol) {
    var c = { tipo: "num", etiqueta: unidad, valor: valor, unidad: unidad };
    if (tol) c.tol = tol;
    N.push({ id: id, nivel: nv, enunciado: enun, check: c, pasos: pasos, resultado: res });
  }

  // ---- nivel 1
  O("gc1", 1, "¿Qué partido ganó las elecciones generales del 1 de marzo de 1979?", ["UCD", "PSOE", "Alianza Popular", "PCE"], 0, ["La UCD de Suárez obtuvo 168 escaños, sin mayoría absoluta."]);
  T("gc2", 1, "Completa: Adolfo Suárez dimitió en enero del año ______.", "Año =", ["1981"], ["29 de enero de 1981."]);
  O("gc3", 1, "¿Quién ocupó el Congreso el 23 de febrero de 1981?", ["El teniente coronel Antonio Tejero", "El general Armada en solitario", "El presidente Calvo-Sotelo", "Los diputados de la UCD"], 0, ["Tejero entró con guardias civiles durante la votación de investidura."]);
  T("gc4", 1, "Completa: el PSOE ganó con mayoría absoluta en el año ______.", "Año =", ["1982"], ["28 de octubre de 1982: 202 escaños."]);
  O("gc5", 1, "¿Quién presidió el Gobierno entre 1982 y 1996?", ["Felipe González", "José María Aznar", "Adolfo Suárez", "Mariano Rajoy"], 0, ["Fueron catorce años, desde la investidura del 2 de diciembre de 1982."]);
  T("gc6", 1, "Completa: España ingresó en la CEE en el año ______.", "Año =", ["1986"], ["1 de enero de 1986."]);
  O("gc7", 1, "¿Qué entró en circulación el 1 de enero de 2002?", ["Las monedas y billetes en euros", "La peseta", "La moneda de cuenta del euro", "La Constitución"], 0, ["En 1999 el euro fue solo moneda de cuenta."]);
  O("gc8", 1, "¿Qué ocurrió el 11 de marzo de 2004?", ["Atentados yihadistas en trenes de Madrid", "El golpe del 23-F", "La moción de censura", "La abdicación del Rey"], 0, ["Murieron 192 personas."]);
  O("gc9", 1, "¿Quién presidió el Gobierno de 2004 a 2011?", ["José Luis Rodríguez Zapatero", "Mariano Rajoy", "Felipe González", "Pedro Sánchez"], 0, ["Fue investido el 16 de abril de 2004."]);
  T("gc10", 1, "Completa: ETA anunció el cese definitivo de su actividad armada en el año ______.", "Año =", ["2011"], ["20 de octubre de 2011."]);
  T("gc11", 1, "Completa: ETA anunció su disolución en el año ______.", "Año =", ["2018"], ["2 de mayo de 2018."]);
  O("gc12", 1, "¿Quién fue proclamado rey el 19 de junio de 2014?", ["Felipe VI", "Juan Carlos I", "Don Juan", "Alfonso XIII"], 0, ["Sucedió a su padre tras su abdicación."]);
  O("gc13", 1, "¿Qué artículo de la Constitución se aplicó en Cataluña en 2017?", ["El artículo 155", "El artículo 99", "El artículo 113", "El artículo 135"], 0, ["Lo aprobó el Senado el 27 de octubre de 2017."]);
  M("gc14", 1, "Empareja cada presidente con un hecho de su Gobierno.", [
    C("Calvo-Sotelo", ["Ingreso en la OTAN (1982)", "Ingreso en la CEE (1986)", "Entrada en el euro (1999)", "Matrimonio igualitario (2005)"], 0),
    C("Felipe González", ["Ingreso en la OTAN (1982)", "Ingreso en la CEE (1986)", "Entrada en el euro (1999)", "Matrimonio igualitario (2005)"], 1),
    C("Aznar", ["Ingreso en la OTAN (1982)", "Ingreso en la CEE (1986)", "Entrada en el euro (1999)", "Matrimonio igualitario (2005)"], 2),
    C("Zapatero", ["Ingreso en la OTAN (1982)", "Ingreso en la CEE (1986)", "Entrada en el euro (1999)", "Matrimonio igualitario (2005)"], 3)],
    ["OTAN con la UCD; CEE con el PSOE de González; euro con Aznar; matrimonio igualitario con Zapatero."], "Calvo-Sotelo–OTAN; González–CEE; Aznar–euro; Zapatero–matrimonio igualitario");
  O("gc15", 1, "¿Cuántos diputados son la mayoría absoluta en un Congreso de 350?", ["176", "175", "150", "200"], 0, ["La mitad más uno de 350."]);

  // ---- nivel 2
  V("gc16", 2, "Suárez dimitió después del golpe del 23-F.", false, [
    "Es falso: dimitió el 29 de enero de 1981, casi un mes antes.",
    "Es verdadero: dimitió el 24 de febrero de 1981.",
    "Es verdadero: dimitió el 25 de febrero de 1981.",
    "Es falso: no dimitió nunca."], 0, ["El golpe se produjo durante la investidura de su sucesor."], "Falso");
  V("gc17", 2, "El referéndum de 1986 sobre la OTAN se celebró con el PSOE en el Gobierno.", true, [
    "Es verdadero: gobernaba Felipe González.",
    "Es falso: gobernaba Calvo-Sotelo.",
    "Es falso: gobernaba Aznar.",
    "Es verdadero: gobernaba Suárez."], 0, ["El ingreso de 1982 se hizo con la UCD, sin consulta."], "Verdadero");
  V("gc18", 2, "El Rey apoyó el golpe del 23-F.", false, [
    "Es falso: ordenó mantener el orden constitucional y apareció en televisión para frenarlo.",
    "Es verdadero: ordenó a los capitanes generales respaldar a Tejero.",
    "Es verdadero: aprobó la declaración de excepción.",
    "Es falso: estaba fuera de España."], 0, ["Fue clave en el fracaso del golpe."], "Falso");
  V("gc19", 2, "La moción de censura de 2018 fue la primera que prosperó en la democracia española.", true, [
    "Es verdadero: Rajoy perdió el cargo por 180 votos a favor.",
    "Es falso: Suárez la perdió en 1980.",
    "Es falso: la ganó el PP.",
    "Es verdadero: se celebró en 1987."], 0, ["La moción es constructiva: Sánchez fue el candidato alternativo."], "Verdadero");
  M("gc20", 2, "Empareja cada ley con su año.", [
    C("Ley de Violencia de Género", ["2004", "2005", "2006", "2007"], 0),
    C("Matrimonio igualitario", ["2004", "2005", "2006", "2007"], 1),
    C("Ley de Dependencia", ["2004", "2005", "2006", "2007"], 2),
    C("Ley de Igualdad", ["2004", "2005", "2006", "2007"], 3)],
    ["Violencia de Género, 28 de diciembre de 2004; matrimonio, 1 de julio de 2005; dependencia, 14 de diciembre de 2006; igualdad, 22 de marzo de 2007."], "Violencia 2004; matrimonio 2005; dependencia 2006; igualdad 2007");
  O("gc21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Dimisión de Suárez → 23-F → ingreso en la OTAN → victoria del PSOE",
    "23-F → dimisión de Suárez → ingreso en la OTAN → victoria del PSOE",
    "Dimisión de Suárez → ingreso en la OTAN → 23-F → victoria del PSOE",
    "Victoria del PSOE → dimisión de Suárez → 23-F → ingreso en la OTAN"], 0, ["Enero de 1981, febrero de 1981, mayo de 1982 y octubre de 1982."]);
  O("gc22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Ingreso en la CEE → Maastricht → euro → fin de la mili",
    "Maastricht → ingreso en la CEE → euro → fin de la mili",
    "Ingreso en la CEE → euro → Maastricht → fin de la mili",
    "Ingreso en la CEE → Maastricht → fin de la mili → euro"], 0, ["1986, 1992, 1999 y 2001."]);
  O("gc23", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "11-M → Ley de Violencia de Género → quiebra de Lehman → cese de ETA",
    "Ley de Violencia de Género → 11-M → quiebra de Lehman → cese de ETA",
    "11-M → quiebra de Lehman → Ley de Violencia de Género → cese de ETA",
    "11-M → Ley de Violencia de Género → cese de ETA → quiebra de Lehman"], 0, ["Marzo de 2004, diciembre de 2004, septiembre de 2008 y octubre de 2011."]);
  O("gc24", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Abdicación → elecciones de 2015 → referéndum del 1-O → moción de censura",
    "Elecciones de 2015 → abdicación → referéndum del 1-O → moción de censura",
    "Abdicación → referéndum del 1-O → elecciones de 2015 → moción de censura",
    "Abdicación → elecciones de 2015 → moción de censura → referéndum del 1-O"], 0, ["2014, 2015, 2017 y 2018."]);
  O("gc25", 2, "¿Por qué se considera clave la victoria del PSOE en 1982?", ["Porque el poder cambió de signo por las urnas y todos lo aceptaron", "Porque se aprobó la Constitución", "Porque desapareció el terrorismo", "Porque España ingresó en la CEE"], 0, ["Es la prueba de la consolidación democrática, tras el 23-F."]);
  O("gc26", 2, "¿Qué fue el 15-M?", ["Un movimiento ciudadano de protesta («indignados») iniciado en 2011", "Un atentado terrorista", "Una moción de censura", "Un plan económico"], 0, ["Criticaba los recortes y la corrupción; fue el germen de nuevos partidos."]);
  O("gc27", 2, "¿Qué incluyó el plan de ajuste de mayo de 2010?", ["Recorte del sueldo de los funcionarios y congelación de pensiones", "Subida de pensiones", "Reforma del artículo 155", "Retirada de Irak"], 0, ["Respondió a la presión de los mercados y de la UE."]);
  O("gc28", 2, "¿Qué caracteriza a la moción de censura constructiva?", ["Debe proponer un candidato alternativo a la presidencia", "Solo se puede presentar una vez", "La vota el Rey", "Exige elecciones inmediatas"], 0, ["Está en el artículo 113 y evita el vacío de poder."]);
  O("gc29", 2, "¿Qué fue el GAL?", ["Una organización ilegal que cometió asesinatos entre 1983 y 1987", "Un partido vasco", "Un sindicato", "Una unidad del Ejército republicano"], 0, ["Fue terrorismo de Estado, condenado judicialmente en 1998."]);
  O("gc30", 2, "¿En qué años se reformó la Constitución de 1978?", ["En 1992 (artículo 13.2) y 2011 (artículo 135)", "En 1982 y 1986", "En 1999 y 2002", "Nunca"], 0, ["Hubo dos reformas puntuales hasta 2023."]);
  M("gc31", 2, "Empareja cada término con su definición.", [
    C("Reconversión industrial", ["Ajuste de sectores en crisis en los años 80", "Alternancia de dos grandes partidos", "Mecanismo para obligar a una comunidad a cumplir la ley", "Situación de emergencia prevista en el artículo 116"], 0),
    C("Bipartidismo", ["Ajuste de sectores en crisis en los años 80", "Alternancia de dos grandes partidos", "Mecanismo para obligar a una comunidad a cumplir la ley", "Situación de emergencia prevista en el artículo 116"], 1),
    C("Artículo 155", ["Ajuste de sectores en crisis en los años 80", "Alternancia de dos grandes partidos", "Mecanismo para obligar a una comunidad a cumplir la ley", "Situación de emergencia prevista en el artículo 116"], 2),
    C("Estado de alarma", ["Ajuste de sectores en crisis en los años 80", "Alternancia de dos grandes partidos", "Mecanismo para obligar a una comunidad a cumplir la ley", "Situación de emergencia prevista en el artículo 116"], 3)],
    ["Reconversión, bipartidismo, artículo 155 y estado de alarma."], "Reconversión–ajuste; bipartidismo–dos partidos; 155–obligar a cumplir la ley; alarma–emergencia");

  // ---- nivel 3
  NU("gc32", 3, "Calvo-Sotelo fue investido el 25 de febrero de 1981 y el golpe fue el 23 de febrero. ¿Cuántos días pasaron?", 2, "días", ["25 − 23 = 2."], "2 días");
  NU("gc33", 3, "Felipe González fue investido el 2 de diciembre de 1982 y Aznar el 4 de mayo de 1996. ¿Cuántos años completos pasaron entre ambas investiduras?", 13, "años", ["De diciembre de 1982 a diciembre de 1995 hay 13 años; faltan cinco meses para cumplir 14."], "13 años");
  NU("gc34", 3, "El 11-M fue el 11 de marzo de 2004 y las elecciones el 14 de marzo. ¿Cuántos días pasaron?", 3, "días", ["14 − 11 = 3."], "3 días");
  NU("gc35", 3, "El Rey anunció su abdicación el 2 de junio de 2014 y Felipe VI fue proclamado el 19 de junio. ¿Cuántos días pasaron?", 17, "días", ["19 − 2 = 17."], "17 días");
  NU("gc36", 3, "Rajoy fue investido el 29 de octubre de 2016 y perdió la moción de censura el 1 de junio de 2018. ¿Cuántos meses completos pasaron?", 19, "meses", ["De octubre de 2016 a mayo de 2018 hay 19 meses, y el día 1 de junio aún no completa el siguiente."], "19 meses");
  NU("gc37", 3, "El primer estado de alarma duró del 14 de marzo al 21 de junio de 2020. ¿Cuántos días pasaron entre ambas fechas?", 99, "días", ["Quedan 17 días de marzo, 30 de abril, 31 de mayo y 21 de junio: 17 + 30 + 31 + 21 = 99."], "99 días");
  NU("gc38", 3, "ETA anunció el cese el 20 de octubre de 2011 y su disolución el 2 de mayo de 2018. ¿Cuántos años completos pasaron?", 6, "años", ["De octubre de 2011 a octubre de 2017 son 6 años; el 2 de mayo de 2018 aún no cumple el séptimo."], "6 años");
  NU("gc39", 3, "En 1982 el PSOE obtuvo 202 escaños y la mayoría absoluta es de 176. ¿Cuántos escaños tuvo por encima de ella?", 26, "escaños", ["202 − 176 = 26."], "26 escaños");
  O("gc40", 3, "Texto: «La Corona […] no puede tolerar en forma alguna acciones o actitudes de personas que pretendan interrumpir por la fuerza el proceso democrático» (24 de febrero de 1981, fragmento adaptado). ¿Qué muestra?", [
    "Que el Rey se puso del lado de la Constitución y contra el golpe",
    "Que el Rey apoyó a Tejero",
    "Que se declaró el estado de excepción",
    "Que se disolvieron las Cortes"], 0, ["Es el mensaje televisado de Juan Carlos I tras el 23-F."], "El Rey defendió el orden constitucional");
  O("gc41", 3, "Texto: «[…] con la aprobación por mayoría absoluta del Senado, podrá adoptar las medidas necesarias para obligar a aquélla al cumplimiento forzoso de dichas obligaciones» (fragmento adaptado). ¿Qué artículo es?", [
    "El 155 (coerción estatal sobre una comunidad)",
    "El 99 (investidura)",
    "El 113 (moción de censura)",
    "El 135 (estabilidad presupuestaria)"], 0, ["Se aplicó una vez, el 27 de octubre de 2017."], "El artículo 155");
  V("gc42", 3, "ETA se disolvió en 2011.", false, [
    "Es falso: en 2011 anunció el cese definitivo de la actividad armada y se disolvió en 2018.",
    "Es verdadero: se disolvió el 20 de octubre de 2011.",
    "Es verdadero: se disolvió tras el 11-M.",
    "Es falso: sigue activa hoy."], 0, ["Dos fechas distintas: 2011 y 2018."], "Falso");
  O("gc43", 3, "¿Qué ayuda a explicar la ruptura del bipartidismo entre 2011 y 2015?", [
    "La crisis, la corrupción y el 15-M, que dieron paso a nuevos partidos",
    "La aprobación de la Constitución",
    "El ingreso en la CEE",
    "El fin de ETA exclusivamente"], 0, ["Podemos y Ciudadanos entran con fuerza en 2015."]);
  R("gc44", "Explica el golpe del 23-F y por qué se considera clave para la consolidación de la democracia. (Pregunta tipo PAU)", 9, [
    { t: "Contexto: dimisión de Suárez, crisis de la UCD, terrorismo y malestar militar", p: 0.4 },
    { t: "Hechos: Tejero en el Congreso, Milans del Bosch en Valencia, Armada", p: 0.5 },
    { t: "Papel del Rey y fracaso del golpe", p: 0.4 },
    { t: "Consecuencias: Calvo-Sotelo, pactos autonómicos, OTAN y victoria del PSOE en 1982", p: 0.4 },
    { t: "Conclusión sobre la consolidación y vocabulario neutro", p: 0.3 }],
    ["Contexto.", "Hechos.", "Rey.", "Consecuencias.", "Conclusión."], "Un golpe fracasado que afianzó la democracia");
  R("gc45", "Explica los gobiernos de Felipe González (1982-1996). (Pregunta tipo PAU)", 9, [
    { t: "Marco: mayoría absoluta en 1982 y 1986, minoría en 1993", p: 0.4 },
    { t: "Economía: reconversión industrial, crecimiento, crisis de 1992", p: 0.4 },
    { t: "Sociedad: sanidad, educación (LODE y LOGSE), aborto parcial", p: 0.4 },
    { t: "Europa y OTAN: CEE y referéndum de 1986; Expo y JJ. OO. de 1992", p: 0.4 },
    { t: "Desgaste: huelga de 1988, GAL, corrupción; conclusión", p: 0.4 }],
    ["Marco.", "Economía.", "Sociedad.", "Europa.", "Desgaste."], "Modernización e integración europea con desgaste final");
  R("gc46", "Explica la crisis económica de 2008 y sus consecuencias políticas. (Pregunta tipo PAU)", 9, [
    { t: "Causas internas y externas: burbuja inmobiliaria, deuda, Lehman Brothers", p: 0.5 },
    { t: "Respuestas: estímulos, ajuste de 2010, artículo 135, reforma laboral y rescate bancario", p: 0.5 },
    { t: "Consecuencias sociales: paro superior al 26 %, 15-M", p: 0.4 },
    { t: "Consecuencias políticas: nuevos partidos y fin del bipartidismo", p: 0.4 },
    { t: "Conclusión neutral, sin juzgar las políticas", p: 0.2 }],
    ["Causas.", "Respuestas.", "Consecuencias sociales.", "Consecuencias políticas.", "Conclusión."], "Una crisis económica convertida en crisis de representación");
  R("gc47", "Explica el Estado de las Autonomías y la crisis catalana de 2017. (Pregunta tipo PAU)", 9, [
    { t: "Construcción: Estatutos de 1979, pactos de 1981, LOAPA y sentencia de 1983", p: 0.5 },
    { t: "Tensiones: Estatut de 2006 y sentencia de 2010", p: 0.4 },
    { t: "Hechos de 2017: referéndum del 1-O, declaración de independencia y artículo 155", p: 0.5 },
    { t: "Consecuencias: elecciones de diciembre de 2017, sentencia de 2019 e indultos de 2021", p: 0.4 },
    { t: "Dos lecturas expuestas con neutralidad", p: 0.2 }],
    ["Construcción.", "Tensiones.", "2017.", "Consecuencias.", "Neutralidad."], "Un modelo flexible con un conflicto territorial abierto");
  R("gc48", "Comenta el mensaje del Rey del 24 de febrero de 1981: clasifícalo, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: texto político, público; mensaje televisado del Jefe del Estado", p: 0.4 },
    { t: "Contexto: dimisión de Suárez y golpe del 23-F", p: 0.4 },
    { t: "Ideas: serenidad, orden constitucional, Corona, no tolerar la fuerza", p: 0.5 },
    { t: "Relación: consolidación de la democracia y papel del Rey", p: 0.4 },
    { t: "Conclusión: fracaso del golpe y alternancia de 1982", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "El Rey se puso del lado de la Constitución y frenó el golpe");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Presidentes del Gobierno", ancha: true,
      tabla: { cab: ["Presidente", "Partido", "Años"], filas: [
        ["Suárez y Calvo-Sotelo", "UCD", "1979-1982"],
        ["Felipe González", "PSOE", "1982-1996"],
        ["Aznar", "PP", "1996-2004"],
        ["Zapatero", "PSOE", "2004-2011"],
        ["Rajoy", "PP", "2011-2018"],
        ["Sánchez", "PSOE", "desde 2018"]
      ] } },
    { titulo: "Del 23-F a 1982", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["29 de enero de 1981", "Dimite Suárez"],
        ["23 de febrero de 1981", "Golpe del 23-F"],
        ["30 de mayo de 1982", "Ingreso en la OTAN"],
        ["28 de octubre de 1982", "Mayoría absoluta del PSOE"]
      ] } },
    { titulo: "Camino a Europa",
      pasos: ["1982: ingreso en la OTAN.", "1986: ingreso en la CEE y referéndum de la OTAN.", "1992: Maastricht, Expo y Juegos de Barcelona.", "1999-2002: el euro."],
      nota: "La integración europea se estudia a fondo en el tema 15." },
    { titulo: "ETA y el territorio", ancha: true,
      tabla: { cab: ["Año", "Hecho"], filas: [
        ["1979", "Estatutos de Cataluña y País Vasco"],
        ["2011", "Cese definitivo de ETA"],
        ["2017", "Referéndum del 1-O y artículo 155"],
        ["2018", "Disolución de ETA"]
      ] } },
    { titulo: "Crisis y cambio político", ancha: true,
      tabla: { cab: ["Año", "Hecho"], filas: [
        ["2008", "Quiebra de Lehman Brothers"],
        ["2010", "Plan de ajuste"],
        ["2011", "15-M y reforma del artículo 135"],
        ["2012", "Rescate bancario"],
        ["2018", "Moción de censura"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Suárez dimitió después del 23-F", bien: "Dimitió el 29 de enero de 1981", por: "El golpe fue el 23 de febrero." },
        { mal: "Ingreso en la OTAN en 1986", bien: "1982; en 1986 hubo referéndum", por: "El ingreso fue con la UCD." },
        { mal: "ETA se disolvió en 2011", bien: "Cese en 2011; disolución en 2018", por: "Son dos fechas distintas." }
      ] }
  ];

  B.registrar("historia_esp", "t14", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: NU_,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
