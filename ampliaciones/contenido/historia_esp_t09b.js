/* ============================================================
   Historia de España · ampliaciones · Tema 9 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla HECHOS
   de herramientas/verificar_historia_esp_t9.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t9/" + ref); }
  var S = B.parte.hesp9a.secciones;
  S[0] += "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");

  var resumen = [
    "Con <b>Alfonso XIII</b> (rey desde 1902) el turnismo se rompe: partidos fragmentados, caciquismo agotado y nuevas fuerzas (republicanos, nacionalistas, <b>CNT</b>, 1910). Ni la «revolución desde arriba» de <b>Maura</b> ni las reformas de <b>Canalejas</b> lo salvan.",
    "La <b>Semana Trágica (1909)</b>, la <b>crisis de 1917</b> (Juntas de Defensa, Asamblea de Parlamentarios, huelga general) y el <b>pistolerismo</b> (La Canadiense, 1919) muestran un sistema sin respuesta.",
    "La guerra de <b>Marruecos</b> (Barranco del Lobo 1909, <b>Annual 1921</b>, expediente Picasso) desgasta al Ejército y amenaza al rey.",
    "El <b>13 de septiembre de 1923</b> Primo de Rivera da un golpe con el apoyo de Alfonso XIII: <b>Directorio Militar</b> (Alhucemas, 1925) y <b>Directorio Civil</b> con la <b>Unión Patriótica</b>.",
    "Tras la dimisión de Primo (1930) y la «dictablanda» de Berenguer, el <b>Pacto de San Sebastián</b>, Jaca y las <b>municipales del 12 de abril de 1931</b> llevan a la República el <b>14 de abril</b>."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "Crisis de la Restauración y caída de la monarquía · 1902-1931",
    autores: [
      { n: "Alfonso XIII", f: "1902-1931", l: "Rey que juró la Constitución en 1902 y se exilió el 14 de abril" },
      { n: "Primo de Rivera", f: "1923-1930", l: "Dictadura con apoyo del rey" },
      { n: "Berenguer y Aznar", f: "1930-1931", l: "Dictablanda y últimos gobiernos" }
    ],
    obras: ["Constitución de 1876", "Pacto de San Sebastián (1930)"],
    bloques: [
      { t: "El turnismo se agota", frases: ["Los partidos se fragmentan sin Cánovas ni Sagasta.", "Maura y Canalejas reforman desde arriba, sin éxito.", "Ganan fuerza republicanos, nacionalistas y obreros."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1902", "Alfonso XIII jura la Constitución"], ["1909", "Semana Trágica de Barcelona"], ["1912", "Asesinato de Canalejas"]] } },
      { t: "Marruecos", frases: ["Guerra impopular y cara en vidas.", "Hace caer gobiernos y desprestigia al Ejército.", "Annual es el gran desastre."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1906", "Conferencia de Algeciras"], ["1912", "Tratado de Fez y Protectorado"], ["1921", "Desastre de Annual"], ["1925", "Desembarco de Alhucemas"]] } },
      { t: "Conflicto social", frases: ["Más inflación que salario en la guerra mundial.", "Huelga general de 1917 y pistolerismo.", "La Canadiense logra la jornada de 8 horas."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1910", "Se funda la CNT"], ["1917", "Triple crisis y huelga general"], ["1919", "Huelga de La Canadiense"], ["1921", "Asesinato de Dato"]] } },
      { t: "Nacionalismos", frases: ["La Lliga Regionalista pide autonomía.", "La Mancomunidad es la primera institución autonómica.", "El PNV de Sabino Arana nace en 1895."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1901", "Lliga Regionalista"], ["1906", "Solidaridad Catalana"], ["1914", "Mancomunidad de Cataluña"], ["1925", "Primo disuelve la Mancomunidad"]] } },
      { t: "Dictadura de Primo de Rivera", frases: ["Golpe de Estado con el consentimiento del rey.", "Directorio Militar y luego Directorio Civil.", "Obras públicas, Unión Patriótica y censura."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1923", "Golpe de Estado (13 de septiembre)"], ["1924", "Unión Patriótica"], ["1925", "Directorio Civil"], ["1930", "Dimisión de Primo de Rivera"]] } },
      { t: "Caída de la monarquía", frases: ["La dictablanda de Berenguer no restaura el turno.", "Los republicanos y el PSOE pactan en San Sebastián.", "Las municipales del 12 de abril lo precipitan."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1930", "Pacto de San Sebastián"], ["1930", "Sublevación de Jaca"], ["1931", "Elecciones municipales"], ["1931", "Proclamación de la República"]] } }
    ],
    resumen: [
      "El sistema de 1876 se vacía por dentro: <b>partidos rotos</b>, <b>caciquismo agotado</b> y sociedad más moderna que su política.",
      "<b>Marruecos</b> y el <b>conflicto social</b> convierten al Ejército en árbitro; <b>Annual</b> empuja al golpe de 1923.",
      "Al apoyar la <b>Dictadura</b>, Alfonso XIII ata su suerte a ella: cae Primo (1930) y cae la <b>monarquía</b> (1931)."
    ],
    conecta: [
      { con: "Tema 7 (Restauración, 1874-1902):", rel: "el turnismo y el desastre de 1898 son el origen de la crisis." },
      { con: "Tema 10 (Segunda República):", rel: "empieza el 14 de abril de 1931." }
    ],
    claves: [
      ["Regeneracionismo", "Movimiento que pedía acabar con el caciquismo y modernizar España tras 1898"],
      ["Revolución desde arriba", "Idea de Maura: reformar desde el Estado para evitar la revolución"],
      ["Juntas de Defensa", "Asociaciones de oficiales que presionaron al Gobierno en 1917"],
      ["Pistolerismo", "Violencia de pistoleros patronales y sindicales en Barcelona (1917-1923)"],
      ["Expediente Picasso", "Informe sobre las responsabilidades del Desastre de Annual"],
      ["Directorio Militar", "Gobierno de generales de la Dictadura (1923-1925)"],
      ["Unión Patriótica", "Partido único creado por Primo de Rivera en 1924"],
      ["Dictablanda", "Gobierno de Berenguer (1930-1931), dictadura suavizada"],
      ["Pacto de San Sebastián", "Acuerdo republicano de agosto de 1930 para derribar la monarquía"],
      ["Mancomunidad", "Unión de las diputaciones catalanas (1914), disuelta en 1925"]
    ],
    cita: { txt: "Las elecciones celebradas el domingo me revelan claramente que no tengo el amor de mi pueblo.", autor: "Alfonso XIII", obra: "manifiesto del 14 de abril de 1931 (fragmento adaptado)" }
  };

  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Antonio Maura", "Presidente conservador de la «revolución desde arriba» y de la Semana Trágica"],
        ["José Canalejas", "Presidente liberal asesinado en 1912; Ley del Candado"],
        ["Francisco Ferrer Guardia", "Pedagogo anarquista fusilado tras la Semana Trágica"],
        ["Manuel Fernández Silvestre", "General derrotado en el Desastre de Annual (1921)"],
        ["Abd el-Krim", "Líder rifeño que derrotó a España en 1921"],
        ["Miguel Primo de Rivera", "General que dio el golpe de 1923 y dirigió la Dictadura"],
        ["Dámaso Berenguer", "General al frente de la «dictablanda» (1930-1931)"],
        ["Niceto Alcalá-Zamora", "Presidente del Comité revolucionario y del Gobierno provisional de 1931"]
      ]
    },
    fuente9: {
      titulo: "Comenta la fuente",
      preguntas: [
        { q: "El manifiesto de Primo de Rivera del 13 de septiembre de 1923 es un texto…", op: ["político y propagandístico", "jurídico: una ley", "literario: una novela", "económico: un presupuesto"], ok: 0, porque: "Es un manifiesto público que justifica un golpe de Estado." },
        { q: "¿Qué contexto explica ese manifiesto?", op: ["La crisis de la Restauración, el pistolerismo y el expediente Picasso", "La Guerra Civil", "La Constitución de 1812", "El Sexenio Democrático"], ok: 0, porque: "El golpe llega en 1923, tras Annual y con el debate sobre las responsabilidades a punto de empezar." },
        { q: "En su manifiesto del 14 de abril de 1931, Alfonso XIII…", op: ["reconoce que ha perdido el apoyo y se aparta de España sin abdicar", "declara la guerra a la República", "proclama una dictadura", "abdica en favor de su hijo"], ok: 0, porque: "Dice que suspende el ejercicio del poder real y se marcha." },
        { q: "¿Qué relación tienen los dos manifiestos?", op: ["El rey que apoyó el golpe de 1923 cae como consecuencia de la Dictadura", "Son de la misma fecha", "Los dos son de Primo de Rivera", "Ninguna"], ok: 0, porque: "El apoyo del rey a Primo de Rivera arrastró a la monarquía en 1931." }
      ]
    },
    orden9: {
      titulo: "De la Semana Trágica a la República",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Semana Trágica de Barcelona (1909)" },
        { t: "Fundación de la CNT (1910)" },
        { t: "Triple crisis de 1917 (1917)" },
        { t: "Desastre de Annual (1921)" },
        { t: "Golpe de Estado de Primo de Rivera (1923)" },
        { t: "Desembarco de Alhucemas (1925)" },
        { t: "Pacto de San Sebastián (1930)" },
        { t: "Proclamación de la Segunda República (1931)" }
      ]
    },
    quiz9: {
      titulo: "Test del tema 9",
      preguntas: [
        { q: "La Semana Trágica de Barcelona fue en…", op: ["1909", "1917", "1921", "1923"], ok: 0, porque: "Del 26 de julio al 2 de agosto de 1909." },
        { q: "El detonante de la Semana Trágica fue…", op: ["el envío de reservistas a Marruecos", "la subida del precio del pan", "el golpe de Primo de Rivera", "la muerte del rey"], ok: 0, porque: "Los reservistas y la redención en metálico irritaron a los obreros." },
        { q: "¿Quién fue fusilado en 1909 por la Semana Trágica?", op: ["Francisco Ferrer Guardia", "Largo Caballero", "Pablo Iglesias", "Abd el-Krim"], ok: 0, porque: "El 13 de octubre de 1909, tras un juicio sumarísimo." },
        { q: "Las Juntas de Defensa fueron…", op: ["asociaciones de oficiales del Ejército", "sindicatos obreros", "partidos republicanos", "milicias carlistas"], ok: 0, porque: "Pedían mejoras salariales y ascensos por antigüedad." },
        { q: "¿Dónde se reunió la Asamblea de Parlamentarios de 1917?", op: ["Barcelona", "Madrid", "Valencia", "Sevilla"], ok: 0, porque: "El 19 de julio de 1917, convocada por la Lliga." },
        { q: "La huelga general de agosto de 1917 fue convocada por…", op: ["UGT y PSOE", "El Ejército", "La Lliga", "La Iglesia"], ok: 0, porque: "La CNT se sumó después." },
        { q: "La huelga de La Canadiense (1919) logró…", op: ["la jornada de 8 horas", "el sufragio femenino", "la Constitución de 1931", "el fin del turnismo"], ok: 0, porque: "Decreto del 3 de abril de 1919." },
        { q: "El Desastre de Annual tuvo lugar en…", op: ["1921", "1909", "1925", "1930"], ok: 0, porque: "El 22 de julio de 1921, ante las fuerzas de Abd el-Krim." },
        { q: "El expediente Picasso investigaba…", op: ["las responsabilidades del Desastre de Annual", "la Semana Trágica", "el asesinato de Dato", "la caída de Primo de Rivera"], ok: 0, porque: "Salpicaba a altos mandos y, políticamente, al rey." },
        { q: "El golpe de Estado de Primo de Rivera fue el…", op: ["13 de septiembre de 1923", "14 de abril de 1931", "28 de enero de 1930", "12 de abril de 1931"], ok: 0, porque: "Se pronunció en Barcelona, como capitán general de Cataluña." },
        { q: "El desembarco de Alhucemas fue en…", op: ["1925", "1921", "1930", "1909"], ok: 0, porque: "El 8 de septiembre de 1925, con ayuda de Francia." },
        { q: "El partido único de la Dictadura fue…", op: ["la Unión Patriótica", "la Lliga", "el PNV", "el Partido Radical"], ok: 0, porque: "Creado en 1924 desde el Gobierno." },
        { q: "El Pacto de San Sebastián (1930) reunió a…", op: ["republicanos que acordaron derribar la monarquía", "monárquicos y carlistas", "militares golpistas", "nacionalistas vascos únicamente"], ok: 0, porque: "El 17 de agosto de 1930; los socialistas se sumaron en octubre." },
        { q: "La Segunda República se proclamó el…", op: ["14 de abril de 1931", "12 de abril de 1931", "28 de enero de 1930", "13 de septiembre de 1923"], ok: 0, porque: "Dos días después de las municipales." }
      ]
    },
    errores9: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["La Semana Trágica fue en 1917", "La Semana Trágica fue en 1909", "Ferrer Guardia fue fusilado tras ella", "Estalló por el envío de reservistas a Marruecos"], ok: 0, porque: "La Semana Trágica es de 1909; 1917 es la triple crisis." },
        { q: "¿Cuál es FALSA?", op: ["Annual fue una victoria española", "Annual fue en 1921", "Annual fue una derrota ante Abd el-Krim", "Tras Annual hubo un expediente Picasso"], ok: 0, porque: "Annual fue un desastre militar español." },
        { q: "¿Cuál es FALSA?", op: ["Alfonso XIII defendió la Constitución en 1923", "Alfonso XIII nombró a Primo jefe del Gobierno", "El golpe fue el 13 de septiembre de 1923", "El golpe se dio en Barcelona"], ok: 0, porque: "El rey respaldó el golpe y la Constitución quedó suspendida." },
        { q: "¿Cuál es FALSA?", op: ["La CNT se fundó en 1888", "La CNT se fundó en 1910", "La UGT es socialista", "La CNT era anarcosindicalista"], ok: 0, porque: "La UGT es de 1888; la CNT, de 1910." },
        { q: "¿Cuál es FALSA?", op: ["El Directorio Civil es anterior al Militar", "El Directorio Militar es de 1923-1925", "Alhucemas es de 1925", "La Unión Patriótica es de 1924"], ok: 0, porque: "Primero fue el Directorio Militar y después el Civil." },
        { q: "¿Cuál es FALSA?", op: ["Primo de Rivera dimitió en 1931", "Primo dimitió en enero de 1930", "Le sucedió Berenguer", "Murió poco después en París"], ok: 0, porque: "Dimitió el 28 de enero de 1930." },
        { q: "¿Cuál es FALSA?", op: ["El 12 de abril de 1931 hubo elecciones generales", "El 12 de abril de 1931 hubo elecciones municipales", "El 14 de abril se proclamó la República", "Ganaron los republicanos en las grandes ciudades"], ok: 0, porque: "Fueron elecciones municipales." },
        { q: "¿Cuál es FALSA?", op: ["La Mancomunidad fue creada por Primo de Rivera", "La Mancomunidad se constituyó en 1914", "Primo la disolvió en 1925", "La presidió Prat de la Riba"], ok: 0, porque: "Primo la suprimió; no la creó." }
      ]
    },
    tarjetas9: {
      titulo: "Tarjetas del tema 9",
      cartas: [
        { a: "Regeneracionismo", b: "Corriente crítica tras 1898; Joaquín Costa" },
        { a: "Revolución desde arriba", b: "Maura: reformar desde el Estado" },
        { a: "Ley de Jurisdicciones (1906)", b: "Los delitos contra el Ejército pasan a tribunales militares" },
        { a: "Solidaridad Catalana (1906)", b: "Frente catalanista contra la Ley de Jurisdicciones" },
        { a: "Semana Trágica (1909)", b: "Revuelta en Barcelona contra el envío de reservistas a Marruecos" },
        { a: "Ferrer Guardia", b: "Fundador de la Escuela Moderna; fusilado el 13 de octubre de 1909" },
        { a: "CNT (1910)", b: "Sindicato anarcosindicalista fundado en Barcelona" },
        { a: "Canalejas", b: "Presidente liberal; Ley del Candado; asesinado en 1912" },
        { a: "Mancomunidad (1914)", b: "Unión de las diputaciones catalanas; Prat de la Riba" },
        { a: "Neutralidad", b: "Posición de España en la Primera Guerra Mundial" },
        { a: "Juntas de Defensa", b: "Asociaciones de oficiales peninsulares (1917)" },
        { a: "Asamblea de Parlamentarios", b: "Barcelona, 19 de julio de 1917; pedía Cortes constituyentes" },
        { a: "Huelga general de 1917", b: "13-18 de agosto; UGT y PSOE; reprimida por el Ejército" },
        { a: "La Canadiense (1919)", b: "Huelga en Barcelona; jornada de 8 horas" },
        { a: "Pistolerismo", b: "Asesinatos de patronos, sindicalistas y políticos (1917-1923)" },
        { a: "Trienio bolchevique", b: "Conflictos agrarios en Andalucía (1918-1920)" },
        { a: "Annual (1921)", b: "Derrota ante Abd el-Krim; general Silvestre" },
        { a: "Expediente Picasso", b: "Informe sobre las responsabilidades de Annual" },
        { a: "Golpe de 1923", b: "13 de septiembre, Primo de Rivera, con apoyo del rey" },
        { a: "Directorio Militar", b: "1923-1925; Alhucemas" },
        { a: "Directorio Civil", b: "1925-1930; Unión Patriótica" },
        { a: "Unión Patriótica", b: "Partido único de la Dictadura (1924)" },
        { a: "Somatén", b: "Milicia civil de voluntarios, extendida a toda España" },
        { a: "Dictablanda", b: "Gobierno de Berenguer (1930-1931)" },
        { a: "Pacto de San Sebastián", b: "17 de agosto de 1930; Comité revolucionario" },
        { a: "Jaca (1930)", b: "Sublevación de Galán y García Hernández; fracasó" },
        { a: "Municipales de 1931", b: "12 de abril; ganan los republicanos en las ciudades" },
        { a: "14 de abril de 1931", b: "Proclamación de la República; el rey se exilia" }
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
  O("hc1", 1, "¿En qué año fue la Semana Trágica de Barcelona?", ["1909", "1917", "1921", "1923"], 0, ["Del 26 de julio al 2 de agosto de 1909."]);
  O("hc2", 1, "¿Qué provocó la Semana Trágica?", ["El envío de reservistas a la guerra de Marruecos", "Una subida del precio del pan", "La proclamación de la República", "El golpe de Estado de Primo de Rivera"], 0, ["Huelga general contra el embarque de reservistas, con redención en metálico para los ricos."]);
  T("hc3", 1, "Completa: el Desastre de Annual fue en el año ______.", "Año =", ["1921"], ["22 de julio de 1921, ante las fuerzas de Abd el-Krim."]);
  O("hc4", 1, "¿Quién dio el golpe de Estado de septiembre de 1923?", ["Miguel Primo de Rivera", "Dámaso Berenguer", "Antonio Maura", "Niceto Alcalá-Zamora"], 0, ["Primo de Rivera, capitán general de Cataluña, el 13 de septiembre."]);
  M("hc5", 1, "Empareja cada protagonista con su papel.", [
    C("Maura", ["Revolución desde arriba", "Ley del Candado", "Rebelión en el Rif", "Unión Patriótica"], 0),
    C("Canalejas", ["Revolución desde arriba", "Ley del Candado", "Rebelión en el Rif", "Unión Patriótica"], 1),
    C("Abd el-Krim", ["Revolución desde arriba", "Ley del Candado", "Rebelión en el Rif", "Unión Patriótica"], 2),
    C("Primo de Rivera", ["Revolución desde arriba", "Ley del Candado", "Rebelión en el Rif", "Unión Patriótica"], 3)],
    ["Maura, revolución desde arriba; Canalejas, Ley del Candado (1910); Abd el-Krim, la resistencia rifeña; Primo de Rivera, la Unión Patriótica (1924)."], "Maura–revolución desde arriba; Canalejas–Ley del Candado; Abd el-Krim–Rif; Primo–UP");
  T("hc6", 1, "Completa: el Pacto de San Sebastián es del año ______.", "Año =", ["1930"], ["17 de agosto de 1930."]);
  O("hc7", 1, "¿Cuándo se proclamó la Segunda República?", ["14 de abril de 1931", "12 de abril de 1931", "28 de enero de 1930", "13 de septiembre de 1923"], 0, ["Dos días después de las municipales del 12 de abril."]);
  O("hc8", 1, "¿Quién fue fusilado tras la Semana Trágica?", ["Francisco Ferrer Guardia", "Pablo Iglesias", "Largo Caballero", "Salvador Seguí"], 0, ["13 de octubre de 1909."]);
  O("hc9", 1, "¿En qué año se fundó la CNT?", ["1910", "1888", "1879", "1923"], 0, ["Se fundó en Barcelona en 1910; la UGT es de 1888."]);
  O("hc10", 1, "Las Juntas de Defensa de 1917 eran…", ["asociaciones de oficiales del Ejército", "sindicatos obreros", "partidos políticos", "órdenes religiosas"], 0, ["Pedían mejoras salariales y ascensos por antigüedad."]);
  O("hc11", 1, "¿En qué año fue el desembarco de Alhucemas?", ["1925", "1909", "1921", "1930"], 0, ["8 de septiembre de 1925."]);
  T("hc12", 1, "Completa: el partido único de la Dictadura de Primo de Rivera se llamó Unión ______.", "Palabra =", ["Patriótica"], ["Creada en 1924 desde el Gobierno."]);
  O("hc13", 1, "¿Quién presidió la Mancomunidad de Cataluña?", ["Enric Prat de la Riba", "Francesc Macià", "Lluís Companys", "Francesc Cambó"], 0, ["Prat de la Riba, desde 1914."]);
  O("hc14", 1, "¿Qué se llamó «dictablanda»?", ["El Gobierno de Berenguer (1930-1931)", "El Directorio Militar", "La Semana Trágica", "El Gobierno de Maura"], 0, ["Un régimen autoritario suavizado tras la caída de Primo de Rivera."]);
  M("hc15", 1, "Empareja cada hecho con su etapa.", [
    C("Semana Trágica", ["1902-1917", "1917-1923", "1923-1930", "1930-1931"], 0),
    C("Annual", ["1902-1917", "1917-1923", "1923-1930", "1930-1931"], 1),
    C("Alhucemas", ["1902-1917", "1917-1923", "1923-1930", "1930-1931"], 2),
    C("Pacto de San Sebastián", ["1902-1917", "1917-1923", "1923-1930", "1930-1931"], 3)],
    ["Semana Trágica, 1909; Annual, 1921; Alhucemas, 1925; San Sebastián, 1930."], "Semana Trágica A; Annual B; Alhucemas C; San Sebastián D");

  // ---- nivel 2
  V("hc16", 2, "Alfonso XIII defendió la Constitución de 1876 ante el golpe de Primo de Rivera.", false, [
    "Es falso: el rey apoyó el golpe y la Constitución quedó suspendida.",
    "Es verdadero: ordenó detener a Primo de Rivera.",
    "Es verdadero: disolvió el Directorio.",
    "Es falso: no hubo golpe de Estado."], 0, ["El rey nombró jefe del Gobierno a Primo de Rivera un día después."], "Falso");
  V("hc17", 2, "La huelga general de agosto de 1917 la convocaron la UGT y el PSOE.", true, [
    "Es verdadero: la apoyó después la CNT, y la reprimió el Ejército.",
    "Es falso: la convocó el Ejército.",
    "Es falso: la convocó la Lliga.",
    "Es verdadero: pero fue en 1909."], 0, ["13-18 de agosto de 1917; el Comité fue condenado y luego amnistiado."], "Verdadero");
  V("hc18", 2, "La Semana Trágica fue una huelga por los salarios.", false, [
    "Es falso: fue una protesta contra el envío de reservistas a Marruecos.",
    "Es verdadero: era una protesta por los sueldos.",
    "Es verdadero: la convocó la CNT en 1919.",
    "Es falso: ocurrió en 1923."], 0, ["El detonante fue Marruecos y la injusticia de la «redención en metálico»."], "Falso");
  V("hc19", 2, "En Annual el ejército español fue derrotado por las kabilas de Abd el-Krim.", true, [
    "Es verdadero: ocurrió en 1921 y mandaba el general Silvestre.",
    "Es falso: fue una victoria.",
    "Es falso: fue en 1925.",
    "Es verdadero: pero Abd el-Krim era español."], 0, ["22 de julio de 1921; miles de muertos."], "Verdadero");
  O("hc20", 2, "Empareja cada acontecimiento con su año.", ["Semana Trágica 1909; Juntas de Defensa 1917; Annual 1921; golpe 1923", "Semana Trágica 1917; Juntas de Defensa 1909; Annual 1923; golpe 1921", "Semana Trágica 1921; Juntas de Defensa 1923; Annual 1909; golpe 1917", "Semana Trágica 1923; Juntas de Defensa 1921; Annual 1917; golpe 1909"], 0, ["1909, 1917, 1921, 1923."]);
  O("hc21", 2, "Ordena de más antiguo a más reciente: Annual, golpe de Primo, Semana Trágica y crisis de 1917.", ["Semana Trágica → crisis de 1917 → Annual → golpe de Primo", "crisis de 1917 → Semana Trágica → Annual → golpe de Primo", "Semana Trágica → Annual → crisis de 1917 → golpe de Primo", "Annual → Semana Trágica → golpe de Primo → crisis de 1917"], 0, ["1909, 1917, 1921, 1923."]);
  O("hc22", 2, "Ordena: dimisión de Primo, Alhucemas, municipales del 12 de abril y Pacto de San Sebastián.", ["Alhucemas → dimisión de Primo → Pacto de San Sebastián → municipales", "dimisión de Primo → Alhucemas → Pacto de San Sebastián → municipales", "Alhucemas → Pacto de San Sebastián → dimisión de Primo → municipales", "Pacto de San Sebastián → Alhucemas → municipales → dimisión de Primo"], 0, ["1925, enero de 1930, agosto de 1930, abril de 1931."]);
  O("hc23", 2, "¿Quién formaba parte del Comité de huelga de 1917 condenado a cadena perpetua?", ["Francisco Largo Caballero", "Francesc Cambó", "Antonio Maura", "Eduardo Dato"], 0, ["Con Besteiro, Saborit y Anguiano; fueron amnistiados tras ser elegidos diputados en 1918."]);
  O("hc24", 2, "La huelga de La Canadiense (1919) terminó con…", ["la jornada de 8 horas", "el sufragio femenino", "la abolición de la monarquía", "el fin de la guerra de Marruecos"], 0, ["Decreto del 3 de abril de 1919, con Romanones."]);
  O("hc25", 2, "El «expediente Picasso» investigaba…", ["las responsabilidades del Desastre de Annual", "las causas de la Semana Trágica", "el asesinato de Canalejas", "la dimisión de Primo de Rivera"], 0, ["Salpicaba a mandos militares y, políticamente, al rey."]);
  O("hc26", 2, "El presidente del Gobierno Eduardo Dato fue asesinado en…", ["1921", "1912", "1923", "1930"], 0, ["8 de marzo de 1921, por anarquistas; Canalejas lo fue en 1912."]);
  V("hc27", 2, "La Mancomunidad de Cataluña se constituyó en 1914 y Primo de Rivera la suprimió en 1925.", true, [
    "Es verdadero: era una institución administrativa de las cuatro diputaciones.",
    "Es falso: la creó Primo de Rivera.",
    "Es falso: se constituyó en 1931.",
    "Es verdadero: pero la presidió Macià."], 0, ["Prat de la Riba la presidió desde 1914; Primo la disolvió en 1925."], "Verdadero");
  T("hc28", 2, "Completa: la huelga de «La ______» (1919) paralizó Barcelona.", "Palabra =", ["Canadiense"], ["Compañía eléctrica de capital canadiense."]);
  O("hc29", 2, "El Directorio Civil comenzó en…", ["diciembre de 1925", "septiembre de 1923", "enero de 1930", "abril de 1931"], 0, ["El Directorio Militar fue de 1923 a 1925."]);
  O("hc30", 2, "¿Quién presidió el Comité revolucionario y el Gobierno provisional de 1931?", ["Niceto Alcalá-Zamora", "Manuel Azaña", "Alejandro Lerroux", "Indalecio Prieto"], 0, ["Alcalá-Zamora presidió ambos."]);
  V("hc31", 2, "El 12 de abril de 1931 hubo elecciones generales.", false, [
    "Es falso: fueron municipales, aunque se vivieron como plebiscito.",
    "Es verdadero: se eligieron diputados a Cortes.",
    "Es verdadero: ganaron los monárquicos en todas partes.",
    "Es falso: no hubo elecciones."], 0, ["Aznar convocó municipales primero."], "Falso");
  O("hc32", 2, "En las municipales de 1931 los republicanos y socialistas ganaron sobre todo en…", ["las grandes ciudades y capitales", "el campo, por el voto de los caciques", "Marruecos", "los cuarteles"], 0, ["Ganaron en 41 de las 50 capitales; el voto rural quedó con los monárquicos."]);

  // ---- nivel 3
  NU("hc33", 3, "¿Cuántos años pasaron entre la Semana Trágica (1909) y el desembarco de Alhucemas (1925)?", 16, "años", ["1925 − 1909 = 16."], "16 años");
  NU("hc34", 3, "La Mancomunidad se constituyó en 1914 y se disolvió en 1925. ¿Cuántos años duró?", 11, "años", ["1925 − 1914 = 11."], "11 años");
  NU("hc35", 3, "Canalejas murió asesinado en 1912 y Dato en 1921. ¿Cuántos años separan los dos atentados?", 9, "años", ["1921 − 1912 = 9."], "9 años");
  NU("hc36", 3, "Las municipales fueron el 12 de abril de 1931 y la República se proclamó el 14. ¿Cuántos días pasaron?", 2, "días", ["14 − 12 = 2."], "2 días");
  NU("hc37", 3, "Primo de Rivera gobernó del 13 de septiembre de 1923 al 28 de enero de 1930. ¿Cuántos años completos fueron?", 6, "años", ["De septiembre de 1923 a septiembre de 1929 hay 6 años; hasta enero de 1930 se añaden unos 4 meses, sin llegar a 7."], "6 años completos");
  NU("hc38", 3, "La población pasó de 18,6 millones (1900) a 23,5 millones (1930). ¿Cuántos millones creció?", 4.9, "millones", ["23,5 − 18,6 = 4,9."], "4,9 millones", 0.01);
  O("hc39", 3, "Ordena las tres crisis de 1917 en el tiempo.", ["Juntas de Defensa → Asamblea de Parlamentarios → huelga general", "huelga general → Juntas de Defensa → Asamblea de Parlamentarios", "Asamblea de Parlamentarios → huelga general → Juntas de Defensa", "Juntas de Defensa → huelga general → Asamblea de Parlamentarios"], 0, ["Junio, 19 de julio y 13-18 de agosto."]);
  O("hc40", 3, "¿Qué relación hay entre Annual y el golpe de 1923?", ["La discusión de las responsabilidades de Annual amenazaba al rey y al Ejército y precipitó el golpe", "Annual fue una consecuencia del golpe", "No tienen relación", "Annual ocurrió después de la Dictadura"], 0, ["Annual (1921) → expediente Picasso → debate en Cortes → golpe de 1923."]);
  R("hc41", "Explica la crisis de 1917. (Pregunta tipo PAU)", 9, [
    { t: "Contexto: sistema debilitado y neutralidad en la guerra mundial", p: 0.3 },
    { t: "Crisis militar: Juntas de Defensa", p: 0.4 },
    { t: "Crisis política: Asamblea de Parlamentarios (Barcelona, 19 de julio)", p: 0.4 },
    { t: "Crisis social: huelga general (13-18 de agosto) de UGT y PSOE", p: 0.5 },
    { t: "Consecuencias: Ejército como árbitro; once gobiernos hasta 1923", p: 0.4 }],
    ["Contexto.", "Militar.", "Política.", "Social.", "Consecuencias."], "Triple crisis; el sistema se salva, pero queda dañado");
  R("hc42", "Explica la Dictadura de Primo de Rivera (1923-1930). (Pregunta tipo PAU)", 9, [
    { t: "Causas: crisis del sistema, pistolerismo, Marruecos y apoyo del rey", p: 0.4 },
    { t: "Directorio Militar (1923-1925) y Alhucemas", p: 0.4 },
    { t: "Directorio Civil (1925-1930): Unión Patriótica y obras públicas", p: 0.5 },
    { t: "Oposición y crisis económica de 1929", p: 0.4 },
    { t: "Dimisión (28-1-1930) y consecuencias para el rey", p: 0.3 }],
    ["Causas.", "Militar.", "Civil.", "Oposición.", "Final."], "Dictadura con apoyo del rey que arrastra a la monarquía");
  R("hc43", "Explica el papel de Marruecos en la crisis del sistema. (Pregunta tipo PAU)", 9, [
    { t: "Protectorado: Algeciras (1906) y Fez (1912)", p: 0.4 },
    { t: "Semana Trágica (1909) y Barranco del Lobo", p: 0.4 },
    { t: "Annual (1921) y expediente Picasso", p: 0.5 },
    { t: "Alhucemas (1925) y fin de la guerra", p: 0.4 },
    { t: "Consecuencias políticas (Juntas, golpe)", p: 0.3 }],
    ["Protectorado.", "1909.", "1921.", "1925.", "Consecuencias."], "Marruecos desestabilizó el régimen");
  R("hc44", "Explica la caída de la monarquía de Alfonso XIII. (Pregunta tipo PAU)", 9, [
    { t: "Desgaste del sistema y apoyo del rey a la Dictadura", p: 0.5 },
    { t: "Dictablanda de Berenguer", p: 0.3 },
    { t: "Pacto de San Sebastián y Jaca (1930)", p: 0.5 },
    { t: "Elecciones municipales del 12 de abril de 1931", p: 0.4 },
    { t: "Proclamación de la República el 14 de abril", p: 0.3 }],
    ["Causas.", "Dictablanda.", "Oposición.", "Municipales.", "14 de abril."], "El rey perdió el apoyo de ciudades y Ejército");
  R("hc45", "Explica la Semana Trágica de 1909. (Pregunta tipo PAU)", 9, [
    { t: "Contexto: guerra de Marruecos y reservistas", p: 0.4 },
    { t: "Huelga general y revuelta antimilitarista y anticlerical", p: 0.4 },
    { t: "Represión y ejecución de Ferrer Guardia", p: 0.5 },
    { t: "Consecuencias: caída de Maura y radicalización", p: 0.5 },
    { t: "Conclusión: ruptura del turno", p: 0.2 }],
    ["Contexto.", "Hechos.", "Represión.", "Consecuencias.", "Conclusión."], "Una revuelta que rompe el turno");
  O("hc46", 3, "El manifiesto de Primo de Rivera de 1923 es una fuente…", ["política, pública y propagandística", "jurídica, una ley", "económica, un presupuesto", "literaria, una novela"], 0, ["Se clasifica por tipo de texto, carácter y finalidad."]);
  O("hc47", 3, "¿Qué idea principal expresa el rey en su manifiesto del 14 de abril de 1931?", ["Reconoce que ha perdido el apoyo y se aparta de España sin abdicar", "Declara la guerra a la República", "Abdica en su hijo", "Pide ayuda al Ejército"], 0, ["Suspende el ejercicio del Poder Real."]);
  V("hc48", 3, "La República se proclamó porque los republicanos ganaron las elecciones en toda España.", false, [
    "Es falso: ganaron en las ciudades; el rey perdió el apoyo del Ejército y de la opinión urbana.",
    "Es verdadero: ganaron en todas las provincias.",
    "Es verdadero: se votó en referéndum.",
    "Es falso: hubo golpe militar."], 0, ["Ganaron los monárquicos en el conjunto de concejales, pero las capitales eligieron republicanos."], "Falso");
  O("hc49", 3, "La causa más profunda de la caída de la monarquía fue…", ["la identificación del rey con la Dictadura y el desgaste del sistema", "la Primera Guerra Mundial", "la guerra carlista", "la Constitución de Cádiz"], 0, ["Al apoyar el golpe de 1923, el rey ató su suerte a la Dictadura."]);
  T("hc50", 3, "Completa: la huelga de La Canadiense consiguió la jornada de ______ horas.", "Número =", ["8", "ocho"], ["Decreto del 3 de abril de 1919."], "8");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Cuatro etapas, 1902-1931", ancha: true,
      tabla: { cab: ["Etapa", "Años", "Clave"], filas: [
        ["A", "1902-1917", "Turnismo en crisis; Semana Trágica"],
        ["B", "1917-1923", "Triple crisis, pistolerismo, Annual"],
        ["C", "1923-1930", "Dictadura de Primo de Rivera"],
        ["D", "1930-1931", "Dictablanda y fin de la monarquía"]
      ] } },
    { titulo: "La crisis de 1917", ancha: true,
      tabla: { cab: ["Crisis", "Protagonista", "Fecha"], filas: [
        ["Militar", "Juntas de Defensa", "Junio"],
        ["Política", "Asamblea de Parlamentarios", "19 de julio"],
        ["Social", "UGT y PSOE (huelga general)", "13-18 de agosto"]
      ] } },
    { titulo: "Directorio Militar y Civil", ancha: true,
      tabla: { cab: ["", "Militar", "Civil"], filas: [
        ["Años", "1923-1925", "1925-1930"],
        ["Hito", "Alhucemas (1925)", "Unión Patriótica y obras públicas"],
        ["Gobierno", "Generales", "Con civiles (Calvo Sotelo)"]
      ] } },
    { titulo: "Marruecos, fecha a fecha", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["1906", "Conferencia de Algeciras"],
        ["1909", "Barranco del Lobo y Semana Trágica"],
        ["1912", "Tratado de Fez: Protectorado"],
        ["1921", "Desastre de Annual"],
        ["1925", "Desembarco de Alhucemas"]
      ] } },
    { titulo: "Camino a la República", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["28-I-1930", "Dimisión de Primo"],
        ["17-VIII-1930", "Pacto de San Sebastián"],
        ["12-XII-1930", "Jaca"],
        ["12-IV-1931", "Elecciones municipales"],
        ["14-IV-1931", "República"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "La Semana Trágica fue en 1917", bien: "Fue en 1909; 1917 es la triple crisis", por: "Detonante: reservistas a Marruecos." },
        { mal: "Primo de Rivera dio el golpe contra el rey", bien: "Lo dio con el consentimiento de Alfonso XIII", por: "El rey lo nombró jefe del Gobierno." },
        { mal: "El 12 de abril de 1931 hubo elecciones generales", bien: "Fueron municipales", por: "La República se proclamó el 14." }
      ] }
  ];

  B.registrar("historia_esp", "t9", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: B.parte.hesp9a.nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
