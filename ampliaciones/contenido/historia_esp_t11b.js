/* ============================================================
   Historia de España · ampliaciones · Tema 11 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t11.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t11/" + ref); }
  var S = B.parte.hesp11a.secciones, NU_ = B.parte.hesp11a.nuevas;

  var resumen = [
    "El régimen de <b>Franco</b> (1939-1975) fue una dictadura personal sin partidos, elecciones libres ni separación de poderes, apoyada en el <b>Ejército</b>, la <b>Iglesia</b> (nacionalcatolicismo), <b>Falange</b>, los monárquicos y, desde 1957, los <b>tecnócratas</b>.",
    "No tuvo constitución: lo regularon las <b>Leyes Fundamentales</b> (Fuero del Trabajo 1938, Cortes 1942, Fuero de los Españoles 1945, Referéndum 1945, Sucesión 1947, Principios del Movimiento 1958 y Ley Orgánica del Estado 1966-1967).",
    "La <b>represión</b> fue sistemática desde 1939 (Responsabilidades Políticas, Masonería y Comunismo, consejos de guerra, cárceles, exilio) y cambió con el tiempo (maquis hasta los años 50, TOP desde 1963, estados de excepción).",
    "En política exterior pasó de la simpatía al Eje (neutralidad, no beligerancia, División Azul) al <b>aislamiento</b> de 1945-1950 y a la normalización de 1953-1955 (Concordato, Pactos de Madrid con EE. UU., ingreso en la ONU).",
    "Los años 60 trajeron una <b>apertura limitada</b> (Ley de Prensa 1966, LOE) y una oposición creciente (CC. OO., universitarios, nacionalistas, ETA); desde 1969 Juan Carlos fue el sucesor, y tras el asesinato de Carrero Blanco (1973) y el fracaso de Arias Navarro, Franco murió el <b>20 de noviembre de 1975</b>."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "La Dictadura franquista · 1939-1975",
    autores: [
      { n: "Dictadura de Franco", f: "1939-1975", l: "Francisco Franco, Jefe del Estado" },
      { n: "Sucesor designado", f: "1969-1975", l: "Juan Carlos de Borbón; rey desde el 22-11-1975" }
    ],
    obras: ["Leyes Fundamentales (1938-1967)", "Ley de Sucesión (1947)"],
    bloques: [
      { t: "Naturaleza y apoyos", frases: ["Poder personal: Jefe del Estado, del Gobierno y del Movimiento.", "Familias: Ejército, Iglesia, Falange, monárquicos y tecnócratas.", "Sin partidos, sin elecciones libres, con censura."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["30 ene 1938", "Primer Gobierno de Franco"], ["9 mar 1938", "Fuero del Trabajo"], ["1 abr 1939", "Fin de la guerra"]] } },
      { t: "Leyes Fundamentales", frases: ["No hubo constitución: leyes sueltas y reformables por Franco.", "Se promulgan para dar imagen de institución.", "La Ley de Sucesión declara el Reino, sin rey."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["17 jul 1942", "Ley Constitutiva de las Cortes"], ["17 jul 1945", "Fuero de los Españoles"], ["26 jul 1947", "Ley de Sucesión"], ["17 may 1958", "Principios del Movimiento"], ["10 ene 1967", "Ley Orgánica del Estado"]] } },
      { t: "Represión", frases: ["Castigo a los vencidos: consejos de guerra, cárceles y exilio.", "Responsabilidades Políticas (1939) y Masonería y Comunismo (1940).", "Después, TOP y estados de excepción."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["9 feb 1939", "Ley de Responsabilidades Políticas"], ["1 mar 1940", "Ley de Represión de la Masonería y el Comunismo"], ["oct 1944", "Invasión del Valle de Arán"], ["20 abr 1963", "Fusilamiento de Grimau"], ["2 dic 1963", "Tribunal de Orden Público"]] } },
      { t: "Política exterior", frases: ["Neutralidad, no beligerancia y vuelta a la neutralidad.", "Aislamiento tras 1945 por la cercanía al Eje.", "La Guerra Fría lo rompe: EE. UU. y la ONU."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["12 jun 1940", "No beligerancia"], ["23 oct 1940", "Entrevista de Hendaya"], ["12 dic 1946", "La ONU recomienda retirar embajadores"], ["27 ago 1953", "Concordato"], ["26 sep 1953", "Pactos de Madrid"], ["14 dic 1955", "Ingreso en la ONU"]] } },
      { t: "Oposición y apertura limitada", frases: ["Oposición: exilio, maquis, obreros, estudiantes, nacionalistas.", "Apertura de los 60: Ley de Prensa y LOE.", "Limitada: sin partidos ni elecciones libres."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["19 mar 1945", "Manifiesto de Lausana"], ["31 jul 1959", "Nace ETA"], ["5 jun 1962", "Reunión de Múnich"], ["18 mar 1966", "Ley de Prensa e Imprenta"]] } },
      { t: "Tardofranquismo y final", frases: ["1969: Juan Carlos, sucesor a título de rey.", "Carrero Blanco muere en atentado; Arias Navarro no abre.", "1975: últimas ejecuciones y muerte de Franco."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["22 jul 1969", "Juan Carlos, sucesor a título de rey"], ["20 dic 1973", "Asesinato de Carrero Blanco"], ["12 feb 1974", "Discurso de Arias Navarro"], ["27 sep 1975", "Últimas ejecuciones"], ["20 nov 1975", "Muere Franco"]] } }
    ],
    resumen: [
      "Franco ejerció un <b>poder personal</b> apoyado en Ejército, Iglesia y partido único, sin constitución ni libertades.",
      "El régimen <b>cambió de rostro</b> (fascistización, nacionalcatolicismo, tecnócratas) sin cambiar de naturaleza.",
      "Con la <b>sucesión</b> en Juan Carlos (1969) quiso sobrevivir a Franco; su muerte en 1975 abre el camino a la Transición."
    ],
    conecta: [
      { con: "Tema 10 (Segunda República y Guerra Civil):", rel: "la victoria de 1939 da origen al régimen." },
      { con: "Tema 12 (economía y sociedad del franquismo) y tema 13 (Transición):", rel: "el contexto y el desenlace." }
    ],
    claves: [
      ["Nacionalcatolicismo", "Alianza entre régimen e Iglesia: la religión como base moral y educativa"],
      ["Movimiento Nacional", "Partido único (FET y de las JONS) y sus organizaciones"],
      ["Leyes Fundamentales", "Siete leyes (1938-1967) que sustituyen a una constitución"],
      ["Sindicato vertical", "Organización única de obreros y patronos bajo control del Estado"],
      ["Autarquía", "Política económica de aislamiento y control estatal (años 40)"],
      ["No beligerancia", "Postura de 1940: favorable al Eje pero sin combatir"],
      ["Pactos de Madrid", "Acuerdos de 1953 con EE. UU.: bases a cambio de ayuda"],
      ["Maquis", "Guerrilla antifranquista de los años 40"],
      ["TOP", "Tribunal de Orden Público (1963): juzga delitos políticos"],
      ["Tardofranquismo", "Etapa final (1969-1975): crisis de sucesión y endurecimiento"]
    ],
    cita: { txt: "España, como unidad política, es un Estado católico, social y representativo que, de acuerdo con su tradición, se declara constituido en Reino.", autor: "Ley de Sucesión (1947)", obra: "artículo 1" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Francisco Franco", "Caudillo: Jefe del Estado y del Gobierno"],
        ["Ramón Serrano Suñer", "Ministro falangista y cuñado de Franco; hombre fuerte hasta 1942"],
        ["Alberto Martín Artajo", "Ministro católico de Asuntos Exteriores desde 1945"],
        ["Luis Carrero Blanco", "Brazo derecho de Franco; presidente del Gobierno en 1973"],
        ["Manuel Fraga", "Ministro de Información; impulsó la Ley de Prensa de 1966"],
        ["Carlos Arias Navarro", "Presidente del Gobierno tras Carrero Blanco (1974)"],
        ["Don Juan de Borbón", "Hijo de Alfonso XIII; pretendiente al trono; Manifiesto de Lausana"],
        ["Marcelino Camacho", "Dirigente de Comisiones Obreras"]
      ]
    },
    oposicion: {
      titulo: "Tipos de oposición",
      consigna: "¿Fue una oposición pacífica o armada/violenta?",
      categorias: ["Pacífica (política, sindical, estudiantil)", "Armada o violenta"],
      items: [
        { t: "Comisiones Obreras", c: 0 },
        { t: "Invasión del Valle de Arán (1944)", c: 1 },
        { t: "Reunión de Múnich (1962)", c: 0 },
        { t: "Guerrilla de Quico Sabaté", c: 1 },
        { t: "Caputxinada (1966)", c: 0 },
        { t: "Asesinato de Carrero Blanco (1973)", c: 1 },
        { t: "Manifiesto de Lausana (1945)", c: 0 },
        { t: "Asesinatos de policías por el FRAP (1975)", c: 1 }
      ]
    },
    leyes: {
      titulo: "¿Ley Fundamental o no?",
      consigna: "Clasifica cada ley.",
      categorias: ["Ley Fundamental", "No es Ley Fundamental"],
      items: [
        { t: "Fuero de los Españoles (1945)", c: 0 },
        { t: "Ley de Responsabilidades Políticas (1939)", c: 1 },
        { t: "Ley de Sucesión (1947)", c: 0 },
        { t: "Ley de Prensa e Imprenta (1966)", c: 1 },
        { t: "Principios del Movimiento Nacional (1958)", c: 0 },
        { t: "Ley de Convenios Colectivos (1958)", c: 1 },
        { t: "Ley Orgánica del Estado (1967)", c: 0 },
        { t: "Ley de Represión de la Masonería y el Comunismo (1940)", c: 1 }
      ]
    },
    orden11: {
      titulo: "Las Leyes Fundamentales en orden",
      consigna: "Ordena de más antigua a más reciente.",
      items: [
        { t: "Fuero del Trabajo (1938)" },
        { t: "Ley Constitutiva de las Cortes (1942)" },
        { t: "Fuero de los Españoles (1945)" },
        { t: "Ley de Sucesión (1947)" },
        { t: "Principios del Movimiento Nacional (1958)" },
        { t: "Ley Orgánica del Estado (1967)" }
      ]
    },
    quiz11: {
      titulo: "Test del tema 11",
      preguntas: [
        { q: "¿Qué ley de 1939 permitió castigar con efecto retroactivo a quienes apoyaron a la República?", op: ["Ley de Responsabilidades Políticas", "Fuero del Trabajo", "Ley de Prensa", "Ley Orgánica del Estado"], ok: 0, porque: "Se aprobó el 9 de febrero de 1939, antes del final de la guerra." },
        { q: "¿Cuál NO fue una de las «familias» del régimen?", op: ["La CNT", "Falange", "La Iglesia", "El Ejército"], ok: 0, porque: "La CNT fue perseguida por el régimen." },
        { q: "¿Qué postura adoptó Franco en junio de 1940?", op: ["La no beligerancia", "La neutralidad", "La entrada en la guerra", "La alianza con la URSS"], ok: 0, porque: "Favorable al Eje, pero sin combatir; en 1943 volvió a la neutralidad." },
        { q: "¿Qué fue la División Azul?", op: ["Voluntarios españoles que combatieron junto a Alemania contra la URSS", "Un cuerpo de la Guardia Civil", "La guerrilla antifranquista", "La aviación alemana en España"], ok: 0, porque: "Se formó en 1941 y fue retirada en 1943." },
        { q: "¿Qué ocurrió en la entrevista de Hendaya (1940)?", op: ["Franco y Hitler se reunieron y no hubo acuerdo para que España entrase en la guerra", "Franco declaró la guerra a Francia", "Se firmó un pacto con la URSS", "Hitler visitó Madrid"], ok: 0, porque: "El 23 de octubre de 1940; las peticiones de Franco eran muy altas." },
        { q: "¿Qué hizo la ONU en diciembre de 1946?", op: ["Recomendó retirar a los embajadores de España", "Admitió a España", "Reconoció a Franco", "Impuso un bloqueo militar"], ok: 0, porque: "Fue el 12 de diciembre de 1946; la medida se revocó en 1950." },
        { q: "¿Qué dos acuerdos se firmaron en 1953?", op: ["El Concordato y los Pactos de Madrid", "La ONU y la CEE", "El Fuero y la Ley de Sucesión", "La OTAN y el Plan Marshall"], ok: 0, porque: "Concordato (27 de agosto) y Pactos de Madrid con EE. UU. (26 de septiembre)." },
        { q: "¿Cuándo ingresó España en la ONU?", op: ["1955", "1946", "1953", "1975"], ok: 0, porque: "El 14 de diciembre de 1955." },
        { q: "La Ley de Sucesión de 1947 declaró a España…", op: ["Reino, con Franco como Jefe del Estado vitalicio", "República presidencialista", "Estado federal", "Monarquía con rey desde 1947"], ok: 0, porque: "Era un Reino sin rey, y Franco elegiría al sucesor." },
        { q: "¿Qué tribunal juzgaba delitos políticos desde 1963?", op: ["El TOP", "El Tribunal Supremo de la República", "El Consejo del Reino", "Las Cortes"], ok: 0, porque: "El Tribunal de Orden Público se creó el 2 de diciembre de 1963." },
        { q: "¿Qué limitaba la apertura de los años 60?", op: ["Seguía sin haber partidos ni elecciones libres", "La derogación del Fuero", "El fin del Ejército", "La libertad total de huelga"], ok: 0, porque: "La Ley de Prensa y la LOE no cambiaron la naturaleza del régimen." },
        { q: "¿En qué año se fundó ETA?", op: ["1959", "1946", "1969", "1973"], ok: 0, porque: "El 31 de julio de 1959; sus primeros atentados mortales fueron de 1968." },
        { q: "¿Qué ocurrió el 20 de diciembre de 1973?", op: ["ETA asesinó a Carrero Blanco", "Murió Franco", "Se aprobó la LOE", "Arias Navarro pronunció su discurso"], ok: 0, porque: "El atentado dejó sin su principal apoyo a Franco." },
        { q: "¿Qué designó Franco en 1969?", op: ["A Juan Carlos como sucesor a título de rey", "A Don Juan como rey", "A Carrero Blanco como regente", "A Arias Navarro como sucesor"], ok: 0, porque: "Las Cortes lo aceptaron el 22 de julio de 1969." },
        { q: "¿Qué pasó con la Marcha Verde en noviembre de 1975?", op: ["Marruecos presionó para que España saliera del Sáhara", "Fue una huelga de mineros asturianos", "Fue un viaje de Juan Carlos", "Fue una manifestación a favor de Franco"], ok: 0, porque: "El 6 de noviembre; después se firmaron los Acuerdos de Madrid." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["Franco aprobó una Constitución en 1947", "La Ley de Sucesión es de 1947", "Las Leyes Fundamentales sustituyeron a una constitución", "La Ley Orgánica del Estado se promulgó en 1967"], ok: 0, porque: "El franquismo nunca tuvo constitución: tuvo Leyes Fundamentales." },
        { q: "¿Cuál es FALSA?", op: ["España entró en la Segunda Guerra Mundial junto al Eje", "España se declaró neutral en 1939", "En 1940 pasó a la no beligerancia", "En 1943 volvió a la neutralidad"], ok: 0, porque: "Nunca entró oficialmente; envió voluntarios (División Azul)." },
        { q: "¿Cuál es FALSA?", op: ["La entrevista de Hendaya selló la entrada de España en la guerra", "Hendaya fue en octubre de 1940", "Se reunieron Franco y Hitler", "No hubo acuerdo"], ok: 0, porque: "No hubo acuerdo." },
        { q: "¿Cuál es FALSA?", op: ["Los Pactos de Madrid son de 1955", "Se firmaron con Estados Unidos", "Permitieron bases militares", "Son de 1953"], ok: 0, porque: "Son de 1953; 1955 es el año del ingreso en la ONU." },
        { q: "¿Cuál es FALSA?", op: ["El aislamiento duró hasta la muerte de Franco", "La ONU condenó el régimen en 1946", "El aislamiento se rompió en los años 50", "El ingreso en la ONU fue en 1955"], ok: 0, porque: "Se superó en los años 50 gracias a la Guerra Fría." },
        { q: "¿Cuál es FALSA?", op: ["La Ley de Prensa de 1966 suprimió toda la censura y restableció la libertad de expresión", "La Ley de Prensa es de 1966", "Fue impulsada por Fraga", "Suprimió la censura previa"], ok: 0, porque: "Mantuvo sanciones y secuestros: fue una apertura limitada." },
        { q: "¿Cuál es FALSA?", op: ["Juan Carlos fue proclamado rey en 1969", "Fue designado sucesor en 1969", "Fue proclamado rey en 1975", "Su padre era Don Juan"], ok: 0, porque: "En 1969 fue designado sucesor; fue rey desde el 22 de noviembre de 1975." },
        { q: "¿Cuál es FALSA?", op: ["Carrero Blanco fue asesinado en 1975", "Fue asesinado por ETA", "Era presidente del Gobierno", "Fue en 1973"], ok: 0, porque: "El atentado fue el 20 de diciembre de 1973." }
      ]
    },
    tarjetas11: {
      titulo: "Tarjetas del tema 11",
      cartas: [
        { a: "Caudillo", b: "Título de Franco: Jefe del Estado, del Gobierno y Generalísimo" },
        { a: "Nacionalcatolicismo", b: "Alianza entre régimen e Iglesia; control de la educación y la moral" },
        { a: "Fuero del Trabajo (1938)", b: "Sindicato vertical; inspirado en la Carta del Lavoro italiana" },
        { a: "Ley de Cortes (1942)", b: "Cortes de procuradores no elegidos libremente" },
        { a: "Fuero de los Españoles (1945)", b: "Derechos limitados por los principios del régimen" },
        { a: "Ley de Sucesión (1947)", b: "España, Reino; Franco Jefe del Estado vitalicio; elige al sucesor" },
        { a: "Principios del Movimiento (1958)", b: "Principios «permanentes e inalterables»; monarquía tradicional" },
        { a: "Ley Orgánica del Estado (1967)", b: "Separa Jefe del Estado y Presidente del Gobierno" },
        { a: "Ley de Responsabilidades Políticas", b: "9 de febrero de 1939; castigo retroactivo a los republicanos" },
        { a: "Ley de la Masonería y el Comunismo", b: "1 de marzo de 1940; persigue esas organizaciones" },
        { a: "Maquis", b: "Guerrilla antifranquista; Valle de Arán, octubre de 1944" },
        { a: "Hendaya", b: "23 de octubre de 1940; Franco y Hitler, sin acuerdo" },
        { a: "No beligerancia", b: "12 de junio de 1940; favorable al Eje sin combatir" },
        { a: "División Azul", b: "Voluntarios españoles contra la URSS; 1941-1943" },
        { a: "Aislamiento", b: "Condena de la ONU, 12 de diciembre de 1946" },
        { a: "Concordato", b: "27 de agosto de 1953; privilegios de la Iglesia" },
        { a: "Pactos de Madrid", b: "26 de septiembre de 1953; bases de EE. UU." },
        { a: "Ingreso en la ONU", b: "14 de diciembre de 1955" },
        { a: "Tecnócratas", b: "Ministros del Opus Dei desde 1957; López Rodó" },
        { a: "Ley de Prensa (1966)", b: "Fraga; suprime la censura previa, no la censura" },
        { a: "TOP", b: "Tribunal de Orden Público, 2 de diciembre de 1963" },
        { a: "Contubernio de Múnich", b: "5-8 de junio de 1962; opositores piden democracia" },
        { a: "Comisiones Obreras", b: "Sindicato clandestino; Marcelino Camacho" },
        { a: "ETA", b: "Fundada el 31 de julio de 1959" },
        { a: "Carrero Blanco", b: "Presidente del Gobierno, asesinado el 20 de diciembre de 1973" },
        { a: "«Espíritu del 12 de febrero»", b: "Discurso de Arias Navarro, 1974: promesa de apertura" },
        { a: "Últimas ejecuciones", b: "27 de septiembre de 1975: tres del FRAP y dos de ETA" },
        { a: "20 de noviembre de 1975", b: "Muere Franco; el 22 de noviembre es proclamado rey Juan Carlos I" }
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
  O("fr1", 1, "¿Cuál de estos grupos fue uno de los apoyos del régimen de Franco?", ["El Ejército", "La CNT", "El PSOE", "Esquerra Republicana"], 0, ["Ejército, Iglesia, Falange, monárquicos y carlistas; después, los tecnócratas."]);
  O("fr2", 1, "¿Qué ley de 1939 castigaba retroactivamente a quienes habían apoyado a la República?", ["Ley de Responsabilidades Políticas", "Fuero del Trabajo", "Ley de Prensa", "Ley Orgánica del Estado"], 0, ["Se aprobó el 9 de febrero de 1939."]);
  T("fr3", 1, "Completa: la Ley de Represión de la Masonería y el Comunismo es del año ______.", "Año =", ["1940"], ["Se aprobó el 1 de marzo de 1940."]);
  O("fr4", 1, "¿Qué ley fundamental de 1947 declaró a España Reino, sin rey?", ["Ley de Sucesión", "Fuero de los Españoles", "Principios del Movimiento", "Ley de Cortes"], 0, ["La Ley de Sucesión (26 de julio de 1947) declara el Reino y fija que Franco será Jefe del Estado vitalicio."]);
  T("fr5", 1, "Completa: los Pactos de Madrid con Estados Unidos se firmaron en ______.", "Año =", ["1953"], ["26 de septiembre de 1953."]);
  T("fr6", 1, "Completa: España ingresó en la ONU en ______.", "Año =", ["1955"], ["14 de diciembre de 1955."]);
  O("fr7", 1, "En junio de 1940, ¿qué postura adoptó el régimen ante la II Guerra Mundial?", ["La no beligerancia", "La neutralidad estricta", "La declaración de guerra a Gran Bretaña", "La alianza con la URSS"], 0, ["El 12 de junio de 1940; en 1943 volvió a la neutralidad."]);
  O("fr8", 1, "¿Qué fue la División Azul?", ["Voluntarios españoles que combatieron junto a Alemania contra la URSS", "La guerrilla antifranquista", "La aviación alemana en España", "Un cuerpo del Ejército republicano"], 0, ["Se formó en 1941 y fue retirada en 1943."]);
  O("fr9", 1, "¿Qué organización fue fundada en 1959?", ["ETA", "CC. OO.", "La Falange", "La Junta Democrática"], 0, ["31 de julio de 1959."]);
  O("fr10", 1, "¿Quién fue designado en 1969 sucesor de Franco a título de rey?", ["Juan Carlos de Borbón", "Don Juan de Borbón", "Carrero Blanco", "Arias Navarro"], 0, ["Las Cortes lo aprobaron el 22 de julio de 1969."]);
  O("fr11", 1, "¿Qué ministro impulsó la Ley de Prensa de 1966?", ["Manuel Fraga", "Carrero Blanco", "Serrano Suñer", "Martín Artajo"], 0, ["Fraga, ministro de Información y Turismo."]);
  T("fr12", 1, "Completa: el almirante Carrero Blanco fue asesinado en el año ______.", "Año =", ["1973"], ["20 de diciembre de 1973."]);
  O("fr13", 1, "¿Cuándo murió Franco?", ["El 20 de noviembre de 1975", "El 1 de abril de 1939", "El 22 de julio de 1969", "El 20 de diciembre de 1973"], 0, ["20 de noviembre de 1975; el 22 fue proclamado rey Juan Carlos I."]);
  M("fr14", 1, "Empareja cada protagonista con su papel.", [
    C("Carrero Blanco", ["Presidente del Gobierno asesinado en 1973", "Presidente del Gobierno desde 1974", "Ministro católico de Exteriores desde 1945", "Pretendiente al trono, hijo de Alfonso XIII"], 0),
    C("Arias Navarro", ["Presidente del Gobierno asesinado en 1973", "Presidente del Gobierno desde 1974", "Ministro católico de Exteriores desde 1945", "Pretendiente al trono, hijo de Alfonso XIII"], 1),
    C("Martín Artajo", ["Presidente del Gobierno asesinado en 1973", "Presidente del Gobierno desde 1974", "Ministro católico de Exteriores desde 1945", "Pretendiente al trono, hijo de Alfonso XIII"], 2),
    C("Don Juan", ["Presidente del Gobierno asesinado en 1973", "Presidente del Gobierno desde 1974", "Ministro católico de Exteriores desde 1945", "Pretendiente al trono, hijo de Alfonso XIII"], 3)],
    ["Carrero, asesinado en 1973; Arias Navarro, presidente en 1974; Martín Artajo, Exteriores; Don Juan, pretendiente."], "Carrero–asesinado en 1973; Arias Navarro–1974; Martín Artajo–Exteriores; Don Juan–pretendiente");
  O("fr15", 1, "¿Cómo se llamó el sindicato único y obligatorio del régimen?", ["Sindicato vertical (Organización Sindical)", "UGT", "CNT", "Comisiones Obreras"], 0, ["Integraba a obreros y patronos bajo el control del Estado."]);

  // ---- nivel 2
  V("fr16", 2, "El Fuero de los Españoles (1945) garantizaba plenamente la libertad de expresión.", false, [
    "Es falso: reconocía derechos pero los limitaba si atentaban a los principios del Estado.",
    "Es verdadero: reconocía la libertad de prensa sin límites.",
    "Es verdadero: lo aprobaron unas Cortes elegidas libremente.",
    "Es falso: no decía nada de derechos."], 0, ["Art. 12: libre expresión «mientras no atenten a los principios fundamentales del Estado»."], "Falso");
  V("fr17", 2, "Los Pactos de Madrid (1953) permitieron instalar bases militares estadounidenses en España.", true, [
    "Es verdadero: bases a cambio de ayuda económica y militar.",
    "Es falso: solo regulaban el turismo.",
    "Es falso: eran un pacto con la URSS.",
    "Es verdadero: fueron firmados en 1946."], 0, ["Torrejón, Zaragoza, Morón y Rota; 26 de septiembre de 1953."], "Verdadero");
  V("fr18", 2, "En la entrevista de Hendaya (1940), Franco y Hitler acordaron la entrada de España en la guerra.", false, [
    "Es falso: no hubo acuerdo; las exigencias de Franco eran muy altas.",
    "Es verdadero: España declaró la guerra al día siguiente.",
    "Es verdadero: se firmó un tratado militar.",
    "Es falso: Franco no asistió a la reunión."], 0, ["Reunión del 23 de octubre de 1940."], "Falso");
  V("fr19", 2, "El régimen se apoyaba únicamente en el Ejército.", false, [
    "Es falso: se apoyaba también en la Iglesia, Falange, monárquicos y otros grupos.",
    "Es verdadero: solo militares formaban el Gobierno.",
    "Es verdadero: Falange fue disuelta en 1939.",
    "Es falso: no tenía ningún apoyo social."], 0, ["Franco actuó de árbitro entre varias «familias»."], "Falso");
  M("fr20", 2, "Empareja cada Ley Fundamental con su año.", [
    C("Fuero del Trabajo", ["1938", "1942", "1945", "1947"], 0),
    C("Ley Constitutiva de las Cortes", ["1938", "1942", "1945", "1947"], 1),
    C("Fuero de los Españoles", ["1938", "1942", "1945", "1947"], 2),
    C("Ley de Sucesión", ["1938", "1942", "1945", "1947"], 3)],
    ["Fuero del Trabajo, 1938; Cortes, 1942; Fuero de los Españoles, 1945; Sucesión, 1947."], "Trabajo 1938; Cortes 1942; Españoles 1945; Sucesión 1947");
  O("fr21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Hendaya → División Azul → condena de la ONU → Pactos de Madrid",
    "División Azul → Hendaya → condena de la ONU → Pactos de Madrid",
    "Hendaya → condena de la ONU → División Azul → Pactos de Madrid",
    "Pactos de Madrid → Hendaya → División Azul → condena de la ONU"], 0, ["1940, 1941, 1946 y 1953."]);
  O("fr22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Ley de Sucesión → Principios del Movimiento → Ley de Prensa → Juan Carlos sucesor",
    "Principios del Movimiento → Ley de Sucesión → Ley de Prensa → Juan Carlos sucesor",
    "Ley de Sucesión → Ley de Prensa → Principios del Movimiento → Juan Carlos sucesor",
    "Ley de Prensa → Ley de Sucesión → Principios del Movimiento → Juan Carlos sucesor"], 0, ["1947, 1958, 1966 y 1969."]);
  O("fr23", 2, "¿Qué fue la reunión de Múnich de 1962?", ["Una reunión de opositores del interior y del exilio que pidió democracia", "Un acuerdo entre Franco y Hitler", "Una huelga de mineros", "Un congreso de Falange"], 0, ["IV Congreso del Movimiento Europeo; el régimen la llamó «contubernio»."]);
  O("fr24", 2, "¿Qué tribunal, creado en 1963, juzgaba los delitos políticos?", ["El Tribunal de Orden Público (TOP)", "El Consejo del Reino", "El Tribunal Constitucional", "Las Cortes"], 0, ["2 de diciembre de 1963."]);
  O("fr25", 2, "¿En qué se diferencia la no beligerancia de la neutralidad?", ["En que favorece a un bando sin combatir", "En que implica combatir", "En que no existe diferencia", "En que es una alianza militar"], 0, ["En 1940 España favoreció al Eje; en 1943 volvió a una neutralidad más estricta."]);
  O("fr26", 2, "¿Por qué se considera limitada la apertura de los años 60?", ["Porque no se legalizaron los partidos ni hubo elecciones libres", "Porque se derogó la Ley de Prensa", "Porque se abolió la monarquía", "Porque se disolvió el Ejército"], 0, ["Cambió la forma, no la naturaleza del régimen."]);
  M("fr27", 2, "Empareja cada término con su definición.", [
    C("Nacionalcatolicismo", ["Alianza entre régimen e Iglesia", "Guerrilla antifranquista", "Organización única de obreros y patronos", "Teoría de la participación por familia, municipio y sindicato"], 0),
    C("Maquis", ["Alianza entre régimen e Iglesia", "Guerrilla antifranquista", "Organización única de obreros y patronos", "Teoría de la participación por familia, municipio y sindicato"], 1),
    C("Sindicato vertical", ["Alianza entre régimen e Iglesia", "Guerrilla antifranquista", "Organización única de obreros y patronos", "Teoría de la participación por familia, municipio y sindicato"], 2),
    C("Democracia orgánica", ["Alianza entre régimen e Iglesia", "Guerrilla antifranquista", "Organización única de obreros y patronos", "Teoría de la participación por familia, municipio y sindicato"], 3)],
    ["Nacionalcatolicismo, maquis, sindicato vertical y democracia orgánica."], "Nacionalcatolicismo–Iglesia; maquis–guerrilla; sindicato vertical–obreros y patronos; democracia orgánica–familia, municipio, sindicato");
  O("fr28", 2, "¿Qué país mantuvo relaciones y ayuda de trigo y créditos con España durante el aislamiento?", ["La Argentina de Perón", "Francia", "El Reino Unido", "La URSS"], 0, ["Argentina fue un apoyo clave a mediados de los años 40."]);
  T("fr29", 2, "Completa: a la guerrilla antifranquista de los años 40 se le llama ______.", "Término =", ["maquis"], ["Los guerrilleros se refugiaban en las montañas."]);
  O("fr30", 2, "¿Qué grupo adquirió peso en los gobiernos a partir de 1957?", ["Los tecnócratas, muchos del Opus Dei", "Los falangistas", "Los republicanos", "Los anarquistas"], 0, ["López Rodó, Navarro Rubio y Ullastres, con Carrero Blanco."]);
  O("fr31", 2, "¿Qué ocurrió el 22 de julio de 1969?", ["Las Cortes aceptaron a Juan Carlos como sucesor a título de rey", "Murió Franco", "Se aprobó la Ley de Prensa", "Se proclamó la República"], 0, ["Ley 62/1969; Juan Carlos juró los Principios del Movimiento."]);

  // ---- nivel 3
  NU("fr32", 3, "La dictadura comenzó al terminar la guerra (1939) y Franco murió en 1975. ¿Cuántos años median entre ambas fechas?", 36, "años", ["1975 − 1939 = 36."], "36 años");
  NU("fr33", 3, "La Ley de Sucesión se aprobó en referéndum el 6 de julio de 1947 y se promulgó el 26 de julio de 1947. ¿Cuántos días pasaron?", 20, "días", ["26 − 6 = 20."], "20 días");
  NU("fr34", 3, "Carrero Blanco fue asesinado el 20 de diciembre de 1973 y Arias Navarro pronunció su discurso el 12 de febrero de 1974. ¿Cuántos días pasaron?", 54, "días", ["Del 20 al 31 de diciembre: 11 días; enero: 31; del 1 al 12 de febrero: 12. Total: 11 + 31 + 12 = 54."], "54 días");
  NU("fr35", 3, "La ONU recomendó retirar a los embajadores el 12 de diciembre de 1946 y revocó la medida el 4 de noviembre de 1950. ¿Cuántos meses completos pasaron?", 46, "meses", ["De diciembre de 1946 a diciembre de 1950 hay 48 meses; hasta el 12 de octubre de 1950 son 46, y el 4 de noviembre aún no llega al 12 de noviembre."], "46 meses completos");
  NU("fr36", 3, "Franco fue Jefe del Estado desde el 1 de octubre de 1936 hasta su muerte (20 de noviembre de 1975). ¿Cuántos años completos fueron?", 39, "años", ["De octubre de 1936 a octubre de 1975 hay 39 años; el 20 de noviembre ya es posterior al 1 de octubre."], "39 años completos");
  O("fr37", 3, "Texto: «Los españoles podrán expresar libremente sus ideas mientras no atenten a los principios fundamentales del Estado» (fragmento adaptado). ¿Qué muestra?", [
    "Que los derechos estaban subordinados a los principios del régimen",
    "Que existía plena libertad de prensa",
    "Que había elecciones libres",
    "Que se reconocían los partidos"], 0, ["Es el Fuero de los Españoles (1945), art. 12."], "Derechos reconocidos pero limitados");
  O("fr38", 3, "Texto: «[España] se declara constituida en Reino» (Ley de Sucesión, 1947). ¿Qué significaba en la práctica?", [
    "Una monarquía sin rey, con Franco como Jefe del Estado vitalicio",
    "La restauración de Alfonso XIII",
    "La coronación de Don Juan",
    "La abolición del régimen"], 0, ["No hubo rey hasta 1975; Franco decidía el sucesor."], "Reino sin rey, con Franco");
  V("fr39", 3, "Juan Carlos fue rey de España desde 1969.", false, [
    "Es falso: en 1969 fue designado sucesor; fue rey desde el 22 de noviembre de 1975.",
    "Es verdadero: Franco abdicó en él.",
    "Es verdadero: lo proclamó la ONU.",
    "Es falso: reinó desde 1947."], 0, ["Franco murió el 20 de noviembre de 1975 y el 22 las Cortes proclamaron rey a Juan Carlos."], "Falso");
  O("fr40", 3, "¿Qué explica que el régimen superase el aislamiento en los años 50?", [
    "La Guerra Fría: EE. UU. quiso un aliado anticomunista en el sur de Europa",
    "La democratización completa del régimen",
    "La victoria aliada en 1945",
    "La entrada en la CEE"], 0, ["Pactos de Madrid (1953) e ingreso en la ONU (1955)."]);
  R("fr41", "Explica la naturaleza del régimen franquista, sus apoyos y las Leyes Fundamentales. (Pregunta tipo PAU)", 9, [
    { t: "Naturaleza: dictadura personal, sin partidos ni elecciones libres ni separación de poderes", p: 0.5 },
    { t: "Apoyos: Ejército, Iglesia (nacionalcatolicismo), Falange, monárquicos, tecnócratas", p: 0.5 },
    { t: "Leyes Fundamentales: Fuero del Trabajo, Cortes, Fuero de los Españoles, Sucesión, Principios, LOE", p: 0.5 },
    { t: "Evolución: etapas y adaptación sin cambio de naturaleza", p: 0.3 },
    { t: "Conclusión coherente y vocabulario neutro", p: 0.2 }],
    ["Naturaleza.", "Apoyos.", "Leyes.", "Evolución.", "Conclusión."], "Dictadura personal con apoyos plurales y leyes que no limitaban el poder de Franco");
  R("fr42", "Explica la represión franquista y la oposición al régimen. (Pregunta tipo PAU)", 9, [
    { t: "Leyes represivas: Responsabilidades Políticas (1939), Masonería y Comunismo (1940)", p: 0.4 },
    { t: "Instrumentos: consejos de guerra, cárceles, depuración, exilio; TOP (1963)", p: 0.4 },
    { t: "Oposición: exilio, maquis, obreros (CC. OO.), universidad, Iglesia, nacionalistas, ETA", p: 0.6 },
    { t: "Cambios en el tiempo: de la posguerra a los años 60-70", p: 0.4 },
    { t: "Cautela con las cifras y conclusión", p: 0.2 }],
    ["Leyes.", "Instrumentos.", "Oposición.", "Cambios.", "Conclusión."], "Represión sistemática y oposición creciente pero dividida");
  R("fr43", "Explica la política exterior del franquismo hasta 1955. (Pregunta tipo PAU)", 9, [
    { t: "II Guerra Mundial: neutralidad, no beligerancia, Hendaya, División Azul", p: 0.5 },
    { t: "Aislamiento: condena de la ONU (1946), exclusión del Plan Marshall", p: 0.5 },
    { t: "Salida: Guerra Fría, Concordato y Pactos de Madrid (1953), ONU (1955)", p: 0.6 },
    { t: "Conclusión sobre la adaptación del régimen", p: 0.4 }],
    ["Guerra Mundial.", "Aislamiento.", "Salida.", "Conclusión."], "Del Eje a EE. UU. sin cambiar de naturaleza");
  R("fr44", "Explica el final del franquismo (1969-1975). (Pregunta tipo PAU)", 9, [
    { t: "Sucesión: Ley de Sucesión (1947) y Juan Carlos (1969)", p: 0.4 },
    { t: "Crisis: Proceso de Burgos (1970), asesinato de Carrero Blanco (1973)", p: 0.5 },
    { t: "Arias Navarro: espíritu del 12 de febrero (1974) y su fracaso", p: 0.4 },
    { t: "1975: últimas ejecuciones, Marcha Verde, muerte de Franco", p: 0.4 },
    { t: "Conclusión: apertura hacia la Transición", p: 0.3 }],
    ["Sucesión.", "Crisis.", "Arias.", "1975.", "Conclusión."], "Un régimen sin salida tras la muerte de Franco");
  R("fr45", "Comenta el texto de la Ley de Sucesión (arts. 1, 2 y 6): clasifícalo, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: texto jurídico-político, público, Ley Fundamental de 1947", p: 0.4 },
    { t: "Contexto: tras 1945 y la condena de la ONU; Manifiesto de Lausana; referéndum", p: 0.4 },
    { t: "Ideas: Estado católico, social y representativo; Reino; Franco vitalicio; elección del sucesor", p: 0.5 },
    { t: "Relación: Leyes Fundamentales, Juan Carlos (1969), imagen del régimen", p: 0.4 },
    { t: "Conclusión: cambio de forma, no de fondo", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Un Reino sin rey que mantenía todo el poder en Franco");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Leyes Fundamentales", ancha: true,
      tabla: { cab: ["Ley", "Año", "Idea clave"], filas: [
        ["Fuero del Trabajo", "1938", "Sindicato vertical"],
        ["Ley de Cortes", "1942", "Procuradores no elegidos"],
        ["Fuero de los Españoles", "1945", "Derechos limitados"],
        ["Ley de Sucesión", "1947", "Reino sin rey"],
        ["Principios del Movimiento", "1958", "«Inalterables»"],
        ["Ley Orgánica del Estado", "1967", "Separa Jefe del Estado y Gobierno"]
      ] } },
    { titulo: "Cuatro etapas", ancha: true,
      tabla: { cab: ["Años", "Etapa", "Rasgo"], filas: [
        ["1939-1945", "Fascistización", "Falange y autarquía"],
        ["1945-1957", "Nacionalcatolicismo", "Aislamiento y salida"],
        ["1957-1969", "Tecnócratas", "Desarrollo y apertura limitada"],
        ["1969-1975", "Tardofranquismo", "Crisis y sucesión"]
      ] } },
    { titulo: "Política exterior",
      pasos: ["1939-1943: neutralidad, no beligerancia y vuelta a la neutralidad.", "1945-1950: aislamiento y condena de la ONU.", "1953: Concordato y Pactos de Madrid.", "1955: ingreso en la ONU."],
      nota: "La Guerra Fría rompió el aislamiento." },
    { titulo: "Represión", ancha: true,
      tabla: { cab: ["Medida", "Año"], filas: [
        ["Ley de Responsabilidades Políticas", "1939"],
        ["Ley de Represión de la Masonería y el Comunismo", "1940"],
        ["Tribunal de Orden Público", "1963"]
      ] } },
    { titulo: "Del régimen a la muerte de Franco", ancha: true,
      tabla: { cab: ["Año", "Hecho"], filas: [
        ["1969", "Juan Carlos, sucesor"],
        ["1973", "Asesinato de Carrero Blanco"],
        ["1974", "Espíritu del 12 de febrero"],
        ["1975", "Últimas ejecuciones y muerte de Franco"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Franco tuvo una Constitución en 1947", bien: "Leyes Fundamentales", por: "El franquismo no tuvo constitución." },
        { mal: "Los Pactos de Madrid son de 1955", bien: "Son de 1953", por: "1955 es el ingreso en la ONU." },
        { mal: "Juan Carlos fue rey desde 1969", bien: "Rey desde noviembre de 1975", por: "En 1969 fue designado sucesor." }
      ] }
  ];


  B.registrar("historia_esp", "t11", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: NU_,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
