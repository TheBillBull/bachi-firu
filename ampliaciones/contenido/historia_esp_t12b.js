/* ============================================================
   Historia de España · ampliaciones · Tema 12 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t12.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t12/" + ref); }
  var S = B.parte.hesp12a.secciones, NU_ = B.parte.hesp12a.nuevas;
  S[1] += "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");
  S[0] += "<h5>Practica: ¿autarquía o desarrollismo?</h5>" + w("clasificar", "etapas");
  S[4] += "<h5>Practica: ¿cambio económico o social?</h5>" + w("clasificar", "cambios");

  var resumen = [
    "La <b>autarquía</b> (1939-1959) —intervencionismo, racionamiento (hasta 1952), estraperlo, INI (1941) y aislamiento— llevó a una economía estancada y casi en bancarrota en 1957.",
    "Tras la crisis de 1956-57, los <b>tecnócratas</b> (Ullastres, Navarro Rubio, López Rodó) aprobaron el <b>Plan de Estabilización</b> (21 de julio de 1959): devaluación, liberalización y apertura al exterior, con el FMI, el Banco Mundial y la OECE.",
    "El <b>desarrollismo</b> (1959-1973) creció a un ≈ 7 % anual con los Planes de Desarrollo (desde 1964) y tres motores: <b>turismo, remesas de la emigración e inversión extranjera</b>; con desequilibrios regionales y sociales.",
    "La sociedad cambió: <b>éxodo rural, urbanización, clases medias y consumo</b> (SEAT 600, televisión), Ley General de Educación (1970), cambios en la situación de la mujer y secularización tras el Concilio Vaticano II.",
    "La <b>crisis del petróleo</b> (octubre de 1973) cortó el ciclo y dejó inflación y paro; el régimen político apenas cambió, y esa distancia con la sociedad pesó en la Transición."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "El franquismo: economía y sociedad · 1939-1975",
    autores: [
      { n: "Autarquía", f: "1939-1959", l: "Falange y militares; INI (Suanzes)" },
      { n: "Desarrollismo", f: "1959-1973", l: "Tecnócratas: Ullastres, Navarro Rubio, López Rodó" }
    ],
    obras: ["Plan de Estabilización (1959)", "Planes de Desarrollo (1964-1975)"],
    bloques: [
      { t: "Autarquía (1939-1959)", frases: ["Autosuficiencia, intervencionismo y aislamiento.", "Hambre, cartilla de racionamiento y estraperlo.", "El Estado crea industria con el INI."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1941", "Se crea el INI; RENFE"], ["12 dic 1946", "La ONU recomienda retirar embajadores"], ["1952", "Fin del racionamiento"]] } },
      { t: "Apertura y crisis de los años 50", frases: ["EE. UU. apoya a Franco en la Guerra Fría.", "Inflación y falta de divisas en 1956-57.", "Gobierno de tecnócratas en 1957."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["26 sep 1953", "Pactos de Madrid con EE. UU."], ["14 dic 1955", "España ingresa en la ONU"], ["25 feb 1957", "Gobierno de tecnócratas"]] } },
      { t: "Plan de Estabilización (1959)", frases: ["Devaluación de la peseta (42 a 60 por dólar).", "Liberalización y apertura a la inversión extranjera.", "Apoyo del FMI, el Banco Mundial y la OECE."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1958", "Ingreso en el FMI y el Banco Mundial"], ["21 jul 1959", "Decreto-ley de Ordenación Económica"]] } },
      { t: "Desarrollismo (1959-1973)", frases: ["PIB ≈ 7 % anual (aproximado).", "Planes de Desarrollo y polos industriales.", "Motores: turismo, remesas e inversión extranjera."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1957", "Sale el SEAT 600"], ["1964", "I Plan de Desarrollo"], ["1959-1973", "Turistas: de ≈ 4 a ≈ 34 millones"]] } },
      { t: "Cambios sociales", frases: ["Éxodo rural y ciudades que crecen sin plan.", "Clases medias, consumo y televisión (1956).", "Educación, mujer y Iglesia: Concilio Vaticano II."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1961", "Ley de Derechos Políticos, Profesionales y de Trabajo de la Mujer"], ["4 ago 1970", "Ley General de Educación"], ["1975", "Se suprime la licencia marital"]] } },
      { t: "Crisis de 1973", frases: ["El petróleo se encarece en octubre de 1973.", "Vuelven emigrantes; turismo e inversión se frenan.", "El modelo se agota cuando el régimen entra en crisis."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["oct 1973", "Crisis del petróleo"], ["20 nov 1975", "Muere Franco"]] } }
    ],
    resumen: [
      "De la <b>autarquía</b> al <b>desarrollismo</b>: el giro de 1959 abrió la economía, no la política.",
      "El crecimiento (≈ 7 % anual) se apoyó en <b>turismo, remesas e inversión extranjera</b>, y trajo desequilibrios.",
      "La sociedad se modernizó (ciudades, clases medias, educación) mucho más rápido que el régimen."
    ],
    conecta: [
      { con: "Tema 11 (política y represión del franquismo):", rel: "el marco político de este modelo económico." },
      { con: "Tema 13 (Transición):", rel: "la sociedad modernizada y la crisis económica pesan en el cambio de régimen." }
    ],
    claves: [
      ["Autarquía", "Política de autosuficiencia con intervencionismo y comercio restringido"],
      ["Estraperlo", "Mercado negro de productos racionados"],
      ["INI", "Instituto Nacional de Industria (1941): empresas públicas"],
      ["Tecnócratas", "Ministros técnicos, varios del Opus Dei, que desmontaron la autarquía"],
      ["Plan de Estabilización", "Decreto-ley de 1959: devaluación, liberalización y apertura"],
      ["Desarrollismo", "Crecimiento de 1959-1973 con Planes de Desarrollo"],
      ["Polos de desarrollo", "Ciudades con incentivos para atraer industria"],
      ["Remesas", "Dinero que los emigrantes enviaban a sus familias"],
      ["Éxodo rural", "Migración del campo a las ciudades industriales"],
      ["Sección Femenina", "Organización de Falange que educaba a la mujer en el modelo tradicional"]
    ]
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Juan Antonio Suanzes", "Impulsor y presidente del INI (1941)"],
        ["Alberto Ullastres", "Ministro de Comercio del Gobierno tecnócrata de 1957"],
        ["Mariano Navarro Rubio", "Ministro de Hacienda del Gobierno de 1957"],
        ["Laureano López Rodó", "Impulsor de los Planes de Desarrollo"],
        ["Manuel Fraga", "Ministro de Información y Turismo (1962-1969)"],
        ["Pilar Primo de Rivera", "Dirigió la Sección Femenina de Falange"],
        ["José Luis Villar Palasí", "Ministro de la Ley General de Educación de 1970"],
        ["Vicente Enrique y Tarancón", "Cardenal que impulsó el distanciamiento de la Iglesia respecto del régimen"]
      ]
    },
    etapas: {
      titulo: "Dos modelos económicos",
      consigna: "¿A qué etapa pertenece cada rasgo?",
      categorias: ["Autarquía (1939-1959)", "Desarrollismo (1959-1973)"],
      items: [
        { t: "Cartilla de racionamiento", c: 0 },
        { t: "Auge del turismo", c: 1 },
        { t: "Estraperlo", c: 0 },
        { t: "Planes de Desarrollo", c: 1 },
        { t: "Cambios múltiples de la peseta", c: 0 },
        { t: "Remesas de emigrantes", c: 1 },
        { t: "Aislamiento internacional tras la ONU de 1946", c: 0 },
        { t: "Polos de desarrollo", c: 1 }
      ]
    },
    cambios: {
      titulo: "Economía y sociedad",
      consigna: "Clasifica cada hecho.",
      categorias: ["Cambio económico", "Cambio social"],
      items: [
        { t: "Devaluación de la peseta", c: 0 },
        { t: "Éxodo rural", c: 1 },
        { t: "Planes de Desarrollo", c: 0 },
        { t: "Ley General de Educación", c: 1 },
        { t: "Ingresos del turismo", c: 0 },
        { t: "Secularización", c: 1 },
        { t: "Remesas de emigrantes", c: 0 },
        { t: "Chabolismo en las periferias urbanas", c: 1 }
      ]
    },
    orden12: {
      titulo: "De la autarquía a la crisis",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Creación del INI (1941)" },
        { t: "Fin del racionamiento (1952)" },
        { t: "Pactos de Madrid con EE. UU. (1953)" },
        { t: "Plan de Estabilización (1959)" },
        { t: "I Plan de Desarrollo (1964)" },
        { t: "Ley General de Educación (1970)" },
        { t: "Crisis del petróleo (1973)" }
      ]
    },
    quiz12: {
      titulo: "Test del tema 12",
      preguntas: [
        { q: "La política económica de autosuficiencia del primer franquismo se llama…", op: ["autarquía", "desarrollismo", "liberalismo", "planificación indicativa"], ok: 0, porque: "Autarquía: autosuficiencia con intervencionismo y comercio restringido." },
        { q: "El Instituto Nacional de Industria (INI) se creó en…", op: ["1941", "1939", "1953", "1959"], ok: 0, porque: "En 1941, bajo impulso de Suanzes." },
        { q: "¿Cómo se llamaba el mercado negro de productos racionados?", op: ["Estraperlo", "Cartilla", "Cupo", "Polo"], ok: 0, porque: "Estraperlo." },
        { q: "El racionamiento se suprimió en…", op: ["1952", "1939", "1959", "1964"], ok: 0, porque: "En 1952, ya con la ayuda de EE. UU. en marcha." },
        { q: "Los Pactos de Madrid de 1953 se firmaron con…", op: ["EE. UU.", "Alemania", "la URSS", "Francia"], ok: 0, porque: "Bases militares a cambio de ayuda económica y militar." },
        { q: "El Plan de Estabilización se aprobó en…", op: ["1959", "1957", "1964", "1973"], ok: 0, porque: "Decreto-ley de 21 de julio de 1959." },
        { q: "¿Qué medida del Plan abarató las exportaciones y atrajo turistas?", op: ["La devaluación de la peseta", "El racionamiento", "El INI", "La Sección Femenina"], ok: 0, porque: "De 42 a 60 pesetas por dólar." },
        { q: "¿Quiénes impulsaron el Plan de 1959?", op: ["Los tecnócratas", "Los falangistas", "Los monárquicos carlistas", "Los sindicatos verticales"], ok: 0, porque: "Ullastres, Navarro Rubio y López Rodó, entre otros." },
        { q: "¿Qué motor NO financió el crecimiento de los años 60?", op: ["El racionamiento", "El turismo", "Las remesas de emigrantes", "La inversión extranjera"], ok: 0, porque: "El racionamiento fue de la autarquía." },
        { q: "El primer Plan de Desarrollo empezó en…", op: ["1964", "1959", "1970", "1973"], ok: 0, porque: "I Plan de Desarrollo: 1964-1967." },
        { q: "El PIB creció entre 1960 y 1973 en torno a…", op: ["el 7 % anual", "el 1 % anual", "el 20 % anual", "el 0,5 % anual"], ok: 0, porque: "Cifra aproximada, de historia económica." },
        { q: "La Ley General de Educación de 1970 creó…", op: ["la EGB obligatoria hasta los 14 años", "el servicio social femenino", "la Seguridad Social", "los polos de desarrollo"], ok: 0, porque: "EGB, BUP, COU y FP." },
        { q: "El Concilio Vaticano II provocó en España…", op: ["el distanciamiento de parte de la Iglesia respecto del régimen", "el Concordato de 1953", "la creación del INI", "la devaluación de 1959"], ok: 0, porque: "Libertad religiosa y renovación; curas obreros y obispos como Tarancón." },
        { q: "¿Qué acontecimiento exterior golpeó al modelo en octubre de 1973?", op: ["La crisis del petróleo", "El Plan Marshall", "El fin del racionamiento", "Los Pactos de Madrid"], ok: 0, porque: "El petróleo se encareció cuatro veces." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["El Plan de Estabilización fue de 1964", "El Plan de Estabilización fue de 1959", "Devaluó la peseta", "Fue obra de los tecnócratas"], ok: 0, porque: "El Plan de Estabilización es de 1959; en 1964 empieza el I Plan de Desarrollo." },
        { q: "¿Cuál es FALSA?", op: ["El racionamiento duró hasta 1975", "El racionamiento terminó en 1952", "Empezó en 1939", "Dio lugar al estraperlo"], ok: 0, porque: "Terminó en 1952." },
        { q: "¿Cuál es FALSA?", op: ["El INI se creó en 1959", "El INI se creó en 1941", "Creó empresas públicas", "Lo impulsó Suanzes"], ok: 0, porque: "El INI es de 1941, de la autarquía." },
        { q: "¿Cuál es FALSA?", op: ["La autarquía fue una idea de los tecnócratas", "La autarquía fue una política del primer franquismo", "Los tecnócratas la abandonaron", "Provocó el estraperlo"], ok: 0, porque: "Los tecnócratas la desmontaron." },
        { q: "¿Cuál es FALSA?", op: ["El Plan de 1959 democratizó el régimen", "El Plan de 1959 liberalizó la economía", "El Plan de 1959 devaluó la peseta", "El Plan de 1959 atrajo inversión extranjera"], ok: 0, porque: "Fue un cambio económico, no político." },
        { q: "¿Cuál es FALSA?", op: ["Los Planes de Desarrollo eran obligatorios para las empresas privadas", "Eran obligatorios para el sector público", "Se aprobaron desde 1964", "Incluían polos de desarrollo"], ok: 0, porque: "Para las privadas eran orientativos." },
        { q: "¿Cuál es FALSA?", op: ["Los emigrantes iban sobre todo a América del Norte", "Muchos iban a Alemania, Francia y Suiza", "Enviaban remesas", "La emigración aliviaba el paro"], ok: 0, porque: "El destino principal fue Europa." },
        { q: "¿Cuál es FALSA?", op: ["La televisión llegó a España en 1975", "TVE empezó en 1956", "La televisión se extendió en los 60 y 70", "Fue también propaganda"], ok: 0, porque: "TVE empezó a emitir en 1956." },
        { q: "¿Cuál es FALSA?", op: ["La licencia marital se suprimió en 1931", "La licencia marital se suprimió en 1975", "La ley de 1961 amplió derechos de la mujer", "La Sección Femenina promovía el modelo de esposa y madre"], ok: 0, porque: "Se suprimió en 1975; en 1931 la República aprobó el voto femenino." }
      ]
    },
    tarjetas12: {
      titulo: "Tarjetas del tema 12",
      cartas: [
        { a: "Autarquía", b: "Autosuficiencia con intervencionismo; 1939-1959" },
        { a: "Estraperlo", b: "Mercado negro de los años del hambre" },
        { a: "INI", b: "Instituto Nacional de Industria, creado en 1941 (Suanzes)" },
        { a: "12 de diciembre de 1946", b: "La ONU recomienda retirar embajadores de Madrid" },
        { a: "1952", b: "Fin del racionamiento" },
        { a: "26 de septiembre de 1953", b: "Pactos de Madrid con EE. UU." },
        { a: "27 de agosto de 1953", b: "Concordato con la Santa Sede" },
        { a: "14 de diciembre de 1955", b: "España ingresa en la ONU" },
        { a: "25 de febrero de 1957", b: "Gobierno con ministros tecnócratas" },
        { a: "Tecnócratas", b: "Ullastres (Comercio), Navarro Rubio (Hacienda), López Rodó" },
        { a: "21 de julio de 1959", b: "Plan de Estabilización" },
        { a: "Devaluación de 1959", b: "De 42 a 60 pesetas por dólar" },
        { a: "Desarrollismo", b: "1959-1973; PIB ≈ 7 % anual" },
        { a: "I Plan de Desarrollo", b: "1964-1967" },
        { a: "Polos de desarrollo", b: "Burgos y Huelva (1964), luego Vigo, Zaragoza, Valladolid…" },
        { a: "Turismo", b: "De ≈ 4 millones de visitantes en 1959 a ≈ 34 en 1973" },
        { a: "Remesas", b: "Dinero de los emigrantes a Alemania, Francia y Suiza" },
        { a: "SEAT 600", b: "Símbolo del consumo; sale en 1957" },
        { a: "TVE", b: "Comienzan las emisiones el 28 de octubre de 1956" },
        { a: "Éxodo rural", b: "Del campo a Madrid, Barcelona, Bilbao" },
        { a: "Ley General de Educación", b: "4 de agosto de 1970; EGB" },
        { a: "Sección Femenina", b: "Pilar Primo de Rivera; Servicio Social" },
        { a: "Licencia marital", b: "Se suprime en 1975" },
        { a: "Concilio Vaticano II", b: "1962-1965; libertad religiosa" },
        { a: "Ley de Convenios Colectivos", b: "1958" },
        { a: "Crisis del petróleo", b: "Octubre de 1973; inflación y paro" }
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
  O("hf1", 1, "¿Cómo se llama la política económica de autosuficiencia que aplicó el primer franquismo?", ["Autarquía", "Desarrollismo", "Liberalismo", "Estabilización"], 0, ["Autarquía: autosuficiencia, intervencionismo estatal y comercio exterior restringido."]);
  T("hf2", 1, "Completa: el INI (Instituto Nacional de Industria) se creó en el año ______.", "Año =", ["1941"], ["Ley de 25 de septiembre de 1941."]);
  M("hf3", 1, "Empareja cada hecho con su año.", [
    C("Creación del INI", ["1941", "1959", "1970", "1973"], 0),
    C("Plan de Estabilización", ["1941", "1959", "1970", "1973"], 1),
    C("Ley General de Educación", ["1941", "1959", "1970", "1973"], 2),
    C("Crisis del petróleo", ["1941", "1959", "1970", "1973"], 3)],
    ["INI, 1941; Plan, 1959; Ley General de Educación, 1970; petróleo, 1973."], "INI 1941; Plan 1959; Ley de Educación 1970; petróleo 1973");
  O("hf4", 1, "¿Cómo se llamaba el mercado negro de los años del hambre?", ["Estraperlo", "Cupo", "Polo", "Convenio"], 0, ["Estraperlo: venta ilegal de productos racionados."]);
  O("hf5", 1, "¿En qué año se suprimió el racionamiento?", ["1952", "1939", "1959", "1964"], 0, ["En 1952."]);
  O("hf6", 1, "¿Quién fue ministro de Comercio en el Gobierno de tecnócratas de 1957?", ["Alberto Ullastres", "Manuel Fraga", "Luis Carrero Blanco", "Juan Antonio Suanzes"], 0, ["Ullastres; Navarro Rubio fue ministro de Hacienda."]);
  O("hf7", 1, "¿Qué moneda se devaluó con el Plan de 1959?", ["La peseta", "El franco", "El dólar", "El marco"], 0, ["De 42 a 60 pesetas por dólar."]);
  O("hf8", 1, "¿Cuál de estos NO fue un motor del crecimiento de los años 60?", ["La autarquía", "El turismo", "Las remesas de los emigrantes", "La inversión extranjera"], 0, ["La autarquía fue el modelo anterior, que se abandonó."]);
  T("hf9", 1, "Completa: el I Plan de Desarrollo comenzó en el año ______.", "Año =", ["1964"], ["I Plan: 1964-1967."]);
  O("hf10", 1, "El SEAT 600 es el símbolo de…", ["la sociedad de consumo de los años 60", "la autarquía", "el racionamiento", "el Plan Marshall"], 0, ["Primer coche asequible para las clases medias."]);
  O("hf11", 1, "¿Con qué país firmó España los Pactos de Madrid de 1953?", ["Estados Unidos", "Alemania", "La URSS", "Francia"], 0, ["Bases militares a cambio de ayuda."]);
  T("hf12", 1, "Completa: la Ley General de Educación es del año ______.", "Año =", ["1970"], ["4 de agosto de 1970."]);
  O("hf13", 1, "¿Quién dirigió la Sección Femenina de Falange?", ["Pilar Primo de Rivera", "Clara Campoamor", "Victoria Kent", "Dolores Ibárruri"], 0, ["Pilar Primo de Rivera."]);
  O("hf14", 1, "El Concilio Vaticano II defendió…", ["la libertad religiosa", "la unión de Iglesia y Estado", "el racionamiento", "el sindicato vertical"], 0, ["Ayudó a que parte de la Iglesia se alejara del régimen."]);
  O("hf15", 1, "¿En qué año empezó la crisis del petróleo?", ["1973", "1959", "1964", "1957"], 0, ["En octubre de 1973."]);

  // ---- nivel 2
  V("hf16", 2, "El Plan de Estabilización de 1959 fue obra de los falangistas.", false, [
    "Es falso: lo impulsaron los tecnócratas, que desplazaron a los falangistas del control económico.",
    "Es verdadero: Falange diseñó el Plan.",
    "Es verdadero: lo redactó la Sección Femenina.",
    "Es falso: lo hizo la República."], 0, ["Ullastres, Navarro Rubio y López Rodó eran técnicos."], "Falso");
  V("hf17", 2, "Entre 1939 y 1952 hubo cartillas de racionamiento en España.", true, [
    "Es verdadero: se mantuvieron hasta 1952.",
    "Es falso: se suprimieron en 1939.",
    "Es falso: solo existieron en la Guerra Civil.",
    "Es verdadero: duraron hasta 1975."], 0, ["Racionamiento desde 1939 hasta 1952."], "Verdadero");
  V("hf18", 2, "El Plan de Estabilización supuso un cambio hacia la democracia política.", false, [
    "Es falso: fue un cambio económico; el régimen político siguió siendo autoritario.",
    "Es verdadero: se convocaron elecciones libres.",
    "Es verdadero: se legalizaron los partidos.",
    "Es falso: no cambió nada en la economía."], 0, ["Se liberalizó la economía, no la política."], "Falso");
  V("hf19", 2, "Entre 1960 y 1973 el PIB creció en torno al 7 % anual.", true, [
    "Es verdadero: es la cifra aproximada habitual de los historiadores económicos.",
    "Es falso: no creció.",
    "Es falso: creció un 1 % anual.",
    "Es verdadero: creció un 20 % anual."], 0, ["Cifra aproximada de las estimaciones de historia económica."], "Verdadero");
  M("hf20", 2, "Empareja cada rasgo con su etapa.", [
    C("Cartilla de racionamiento", ["Autarquía", "Estabilización", "Desarrollismo", "Crisis"], 0),
    C("Devaluación a 60 pesetas por dólar", ["Autarquía", "Estabilización", "Desarrollismo", "Crisis"], 1),
    C("Polos de desarrollo", ["Autarquía", "Estabilización", "Desarrollismo", "Crisis"], 2),
    C("Encarecimiento del petróleo", ["Autarquía", "Estabilización", "Desarrollismo", "Crisis"], 3)],
    ["Racionamiento: autarquía; devaluación: 1959; polos: planes de desarrollo; petróleo: 1973."], "Racionamiento: autarquía; devaluación: estabilización; polos: desarrollismo; petróleo: crisis");
  O("hf21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "INI → Pactos de Madrid → Plan de Estabilización → Ley General de Educación",
    "Pactos de Madrid → INI → Plan de Estabilización → Ley General de Educación",
    "INI → Plan de Estabilización → Pactos de Madrid → Ley General de Educación",
    "INI → Pactos de Madrid → Ley General de Educación → Plan de Estabilización"], 0, ["1941, 1953, 1959 y 1970."]);
  O("hf22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Fin del racionamiento → televisión → Plan de Estabilización → I Plan de Desarrollo",
    "Televisión → fin del racionamiento → Plan de Estabilización → I Plan de Desarrollo",
    "Fin del racionamiento → Plan de Estabilización → televisión → I Plan de Desarrollo",
    "Fin del racionamiento → televisión → I Plan de Desarrollo → Plan de Estabilización"], 0, ["1952, 1956, 1959 y 1964."]);
  O("hf23", 2, "¿Para qué servían los polos de desarrollo?", ["Para atraer industria a ciertas ciudades con incentivos", "Para racionar los alimentos", "Para devaluar la peseta", "Para controlar los sindicatos"], 0, ["Burgos y Huelva fueron los primeros (1964)."]);
  O("hf24", 2, "¿Qué son las remesas?", ["El dinero que los emigrantes enviaban a sus familias", "Las cartillas de racionamiento", "Los impuestos del turismo", "Las ayudas de EE. UU."], 0, ["Fueron una fuente de divisas."]);
  O("hf25", 2, "¿A qué países fue sobre todo la emigración exterior de los años 60?", ["Alemania, Francia y Suiza", "Estados Unidos y Canadá", "Rusia y Polonia", "Portugal y Marruecos"], 0, ["Europa occidental."]);
  O("hf26", 2, "¿Qué organismo internacional respaldó el Plan de 1959?", ["El Fondo Monetario Internacional", "La OTAN", "La Sociedad de Naciones", "El Comintern"], 0, ["También el Banco Mundial y la OECE."]);
  O("hf27", 2, "¿Hacia qué zonas se dirigió sobre todo el éxodo rural?", ["Madrid, Cataluña y el País Vasco", "Extremadura y las Castillas", "Galicia interior", "Las islas"], 0, ["Las regiones industriales."]);
  M("hf28", 2, "Empareja cada protagonista con su papel.", [
    C("Navarro Rubio", ["Ministro de Hacienda de 1957", "Ministro de Comercio de 1957", "Dirigió la Sección Femenina", "Presidente del INI"], 0),
    C("López Rodó", ["Ministro de Hacienda de 1957", "Impulsor de los Planes de Desarrollo", "Dirigió la Sección Femenina", "Presidente del INI"], 1),
    C("Pilar Primo de Rivera", ["Ministro de Hacienda de 1957", "Impulsora de los Planes de Desarrollo", "Dirigió la Sección Femenina", "Presidente del INI"], 2),
    C("Suanzes", ["Ministro de Hacienda de 1957", "Impulsor de los Planes de Desarrollo", "Dirigió la Sección Femenina", "Presidente del INI"], 3)],
    ["Navarro Rubio, Hacienda; López Rodó, Planes; Pilar Primo de Rivera, Sección Femenina; Suanzes, INI."], "Navarro Rubio, Hacienda; López Rodó, Planes; Primo de Rivera, Sección Femenina; Suanzes, INI");
  T("hf29", 2, "Completa: la licencia marital se suprimió en el año ______.", "Año =", ["1975"], ["Reforma del Código Civil, 2 de mayo de 1975."]);
  O("hf30", 2, "¿Qué rasgo es propio de la autarquía?", ["Intervencionismo y comercio exterior restringido", "Libertad de comercio", "Planes de Desarrollo", "Auge del turismo"], 0, ["Autosuficiencia con control estatal."]);
  O("hf31", 2, "¿Qué ocurría en España a comienzos de 1957?", ["Las reservas de divisas casi se habían agotado", "El PIB crecía un 7 %", "Se acababa de suprimir la autarquía", "Se aprobaba el III Plan de Desarrollo"], 0, ["La crisis de 1956-57 llevó al Gobierno de tecnócratas."]);

  // ---- nivel 3
  NU("hf32", 3, "Antes de 1959 el dólar costaba 42 pesetas y tras la devaluación, 60. ¿Cuántas pesetas más costaba un dólar?", 18, "pesetas", ["60 − 42 = 18."], "18 pesetas más");
  NU("hf33", 3, "Con esos mismos datos (42 a 60 pesetas por dólar), ¿en qué porcentaje subió el precio del dólar en pesetas? Redondea a la unidad.", 43, "%", ["(60 − 42) / 42 = 18 / 42 ≈ 0,4286, es decir, ≈ 43 %."], "≈ 43 %", 1);
  NU("hf34", 3, "Los visitantes pasaron de unos 4 millones en 1959 a unos 34 millones en 1973. ¿Cuántos millones más (aproximadamente)?", 30, "millones", ["34 − 4 = 30 millones (cifras aproximadas)."], "≈ 30 millones más");
  NU("hf35", 3, "Si el PIB crece un 7 % anual, ¿en cuántos años se duplica aproximadamente? (regla del 72)", 10, "años", ["72 / 7 ≈ 10,3; con el cálculo exacto, ln 2 / ln 1,07 ≈ 10,2 años."], "≈ 10 años", 1);
  NU("hf36", 3, "A un 7 % anual durante 13 años (1960-1973), ¿por cuánto se multiplica el PIB? Redondea a dos decimales.", 2.41, "veces", ["1,07^13 ≈ 2,41."], "≈ 2,41 veces", 0.03);
  NU("hf37", 3, "Según la tabla de la sección 10, la agricultura pasó del 48 % en 1950 al 22 % en 1975. ¿Cuántos puntos porcentuales perdió?", 26, "puntos", ["48 − 22 = 26."], "26 puntos");
  NU("hf38", 3, "El racionamiento duró desde 1939 hasta 1952. ¿Cuántos años?", 13, "años", ["1952 − 1939 = 13."], "13 años");
  NU("hf39", 3, "El analfabetismo bajó de cerca del 23 % en 1940 a cerca del 9 % en 1970 (cifras aproximadas). ¿Cuántos puntos bajó?", 14, "puntos", ["23 − 9 = 14."], "≈ 14 puntos");
  O("hf40", 3, "Texto (Decreto-ley de 1959, fragmento adaptado): «Se modifica el tipo de cambio de la peseta, que se fija en 60 pesetas por dólar». ¿A qué medida del Plan de Estabilización se refiere?", ["A la devaluación de la peseta", "Al racionamiento", "A los polos de desarrollo", "A la creación del INI"], 0, ["Pasar de 42 a 60 pesetas por dólar es devaluar la peseta."]);
  O("hf41", 3, "Texto (Fuero del Trabajo, 1938, fragmento adaptado): el Estado «liberará a la mujer casada del taller y de la fábrica». ¿Qué modelo de mujer refleja?", ["El de esposa y madre dedicada al hogar", "El de trabajadora autónoma", "El de la mujer con voto y cargos políticos", "El de la mujer emigrante"], 0, ["Es el modelo de la Sección Femenina y del primer franquismo."]);
  V("hf42", 3, "La crisis del petróleo de 1973 afectó especialmente a España porque dependía del petróleo importado.", true, [
    "Es verdadero: la energía era casi toda importada y los tres motores se frenaron.",
    "Es falso: España exportaba petróleo.",
    "Es falso: no afectó a España.",
    "Es verdadero: la provocó el Plan de 1959."], 0, ["Dependencia exterior del modelo."], "Verdadero");
  V("hf43", 3, "Los Planes de Desarrollo eran obligatorios para todas las empresas privadas.", false, [
    "Es falso: eran obligatorios para el sector público y solo orientativos para el privado.",
    "Es verdadero: lo ordenaba el INI.",
    "Es verdadero: lo exigía la Sección Femenina.",
    "Es falso: eran voluntarios incluso para el Estado."], 0, ["Planificación indicativa."], "Falso");
  O("hf44", 3, "Según la tabla de población activa (sección 10), ¿entre qué años los servicios superan por primera vez a la agricultura?", ["Entre 1960 y 1970", "Entre 1950 y 1960", "Entre 1970 y 1975", "Ya lo superaban en 1950"], 0, ["En 1960: 26 % frente a 42 %; en 1970: 34 % frente a 29 %."]);
  R("hf45", "Explica la autarquía del primer franquismo: causas, medidas y consecuencias. (Pregunta tipo PAU)", 9, [
    { t: "Definición y causas: guerra, ideología y aislamiento internacional", p: 0.4 },
    { t: "Medidas: intervencionismo, racionamiento (1939-1952), INI (1941)", p: 0.5 },
    { t: "Consecuencias: hambre, estraperlo, estancamiento", p: 0.5 },
    { t: "Crisis de 1956-57 y apertura de los 50", p: 0.4 },
    { t: "Conclusión: fracaso que llevó al Plan de 1959", p: 0.2 }],
    ["Definición.", "Medidas.", "Consecuencias.", "Final.", "Conclusión."], "Autosuficiencia que condujo al estancamiento");
  R("hf46", "Explica el Plan de Estabilización de 1959: contexto, medidas y efectos. (Pregunta tipo PAU)", 9, [
    { t: "Contexto: crisis de 1956-57 y Gobierno de los tecnócratas", p: 0.4 },
    { t: "Medidas: devaluación, austeridad, liberalización, inversión extranjera", p: 0.6 },
    { t: "Apoyo internacional: FMI, Banco Mundial y OECE", p: 0.3 },
    { t: "Efectos: recesión inicial, emigración y crecimiento posterior", p: 0.5 },
    { t: "Conclusión: cambio económico sin cambio político", p: 0.2 }],
    ["Contexto.", "Medidas.", "Apoyo exterior.", "Efectos.", "Conclusión."], "Fin de la autarquía");
  R("hf47", "Explica el desarrollismo (1959-1973): planes, motores y desequilibrios. (Pregunta tipo PAU)", 9, [
    { t: "Planes de Desarrollo (1964) y polos de desarrollo", p: 0.4 },
    { t: "Crecimiento: PIB ≈ 7 % anual; industria y construcción", p: 0.4 },
    { t: "Motores: turismo, remesas e inversión extranjera", p: 0.6 },
    { t: "Desequilibrios: regionales, sectoriales, sociales", p: 0.4 },
    { t: "Final: crisis del petróleo de 1973", p: 0.2 }],
    ["Planes.", "Crecimiento.", "Motores.", "Desequilibrios.", "Final."], "Crecimiento rápido con dependencia");
  R("hf48", "Explica los cambios sociales del franquismo de los años 60 y 70. (Pregunta tipo PAU)", 9, [
    { t: "Éxodo rural y urbanización (Madrid, Barcelona, Bilbao)", p: 0.4 },
    { t: "Clases medias y consumo (SEAT 600, televisión)", p: 0.4 },
    { t: "Educación: Ley General de Educación (1970)", p: 0.4 },
    { t: "Mujer e Iglesia: leyes de 1961 y 1975; Concilio Vaticano II", p: 0.6 },
    { t: "Conclusión: sociedad moderna frente a régimen autoritario", p: 0.2 }],
    ["Éxodo rural.", "Consumo.", "Educación.", "Mujer e Iglesia.", "Conclusión."], "Una sociedad que cambió más que el régimen");
  R("hf49", "Comenta el texto del Decreto-ley de 1959 (fragmento adaptado): clasifícalo, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: texto jurídico-económico, decreto-ley del Gobierno", p: 0.4 },
    { t: "Contexto: crisis de 1956-57 y tecnócratas", p: 0.4 },
    { t: "Ideas: desequilibrios, liberalización, inversión extranjera y devaluación", p: 0.5 },
    { t: "Relación: fin de la autarquía y paso al desarrollismo", p: 0.4 },
    { t: "Conclusión: giro económico sin cambio político", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Un giro de modelo hecho por técnicos");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Cinco etapas económicas", ancha: true,
      tabla: { cab: ["Etapa", "Años", "Clave"], filas: [
        ["Autarquía", "1939-1951", "Intervencionismo, INI (1941), racionamiento"],
        ["Apertura limitada", "1951-1957", "Pactos de Madrid (1953), fin del racionamiento (1952)"],
        ["Estabilización", "1957-1959", "Plan (21 jul. 1959)"],
        ["Desarrollismo", "1960-1973", "Planes de Desarrollo, ≈ 7 % anual"],
        ["Crisis", "1973-1975", "Petróleo"]
      ] } },
    { titulo: "El Plan de Estabilización",
      pasos: ["Crisis de 1956-57.", "Gobierno de tecnócratas (1957).", "Decreto-ley del 21 de julio de 1959.", "Devaluación, austeridad y liberalización."],
      nota: "Cambio económico, no político." },
    { titulo: "Tres motores del crecimiento", ancha: true,
      tabla: { cab: ["Motor", "Qué es", "Dato aproximado"], filas: [
        ["Turismo", "Visitantes europeos", "≈ 4 millones (1959) a ≈ 34 (1973)"],
        ["Emigración", "Remesas de trabajadores", "≈ un millón en Europa"],
        ["Inversión extranjera", "Capital atraído por 1959", "Creciente"]
      ] } },
    { titulo: "Población activa por sectores (%)", ancha: true,
      tabla: { cab: ["Año", "Agricultura", "Industria", "Servicios"], filas: [
        ["1950", "48", "26", "26"], ["1960", "42", "32", "26"], ["1970", "29", "37", "34"], ["1975", "22", "37", "41"]
      ] } },
    { titulo: "Cambios sociales", ancha: true,
      tabla: { cab: ["Ámbito", "Cambio"], filas: [
        ["Territorio", "Éxodo rural y urbanización"],
        ["Consumo", "Televisión (1956) y SEAT 600"],
        ["Educación", "Ley General de Educación (1970)"],
        ["Mujer", "Ley de 1961; licencia marital suprimida en 1975"],
        ["Iglesia", "Concilio Vaticano II; secularización"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "El Plan de Estabilización es de 1964", bien: "Es de 1959; los Planes de Desarrollo empiezan en 1964", por: "No confundas estabilización y desarrollo." },
        { mal: "Lo hicieron los falangistas", bien: "Lo impulsaron los tecnócratas", por: "Falange defendía la autarquía." },
        { mal: "El Plan democratizó el régimen", bien: "Cambió la economía, no la política", por: "Siguió la dictadura hasta 1975." }
      ] }
  ];

  B.registrar("historia_esp", "t12", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: NU_,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
