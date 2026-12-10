/* ============================================================
   Historia de España · ampliaciones · Tema 13 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t13.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t13/" + ref); }
  var S = B.parte.hesp13a.secciones, NU_ = B.parte.hesp13a.nuevas;
  S[0] += "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");
  S[1] += "<h5>Practica: ¿reforma o ruptura?</h5>" + w("clasificar", "vias");
  S[3] += "<h5>Practica: ¿qué dice cada artículo?</h5>" + w("emparejar", "articulos");

  var resumen = [
    "Tras la muerte de Franco (20-11-1975), <b>Juan Carlos I</b> fue proclamado rey (22-11-1975); el Gobierno de Arias Navarro fracasó y el rey nombró presidente a <b>Adolfo Suárez</b> (3-7-1976).",
    "La <b>Ley para la Reforma Política</b> (Cortes, 18-11-1976; referéndum, 15-12-1976) abrió el camino «de la ley a la ley»: reforma pactada con la oposición, entre reforma y ruptura.",
    "En 1977: matanza de <b>Atocha</b> (24-1), legalización del <b>PCE</b> (9-4), <b>elecciones</b> del 15-6 (UCD 165 escaños, PSOE 118), <b>Ley de Amnistía</b> (15-10) y <b>Pactos de la Moncloa</b> (25-10).",
    "La <b>Constitución de 1978</b> (Cortes 31-10; referéndum 6-12; BOE 29-12) nació del consenso: Estado social y democrático de Derecho, soberanía nacional, monarquía parlamentaria, derechos y Estado de las autonomías.",
    "Terrorismo (ETA, GRAPO, extrema derecha) y golpismo (Galaxia 1978, <b>23-F de 1981</b>) amenazaron la democracia; el fracaso del golpe, con el rey en defensa de la Constitución, la consolidó."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "La Transición y la Constitución de 1978 · 1975-1982",
    autores: [
      { n: "Juan Carlos I", f: "1975-2014", l: "Rey; impulsa el cambio y defiende la Constitución" },
      { n: "Adolfo Suárez", f: "1976-1981", l: "Presidente del Gobierno; UCD; Reforma Política y legalizaciones" }
    ],
    obras: ["Ley para la Reforma Política (1976)", "Constitución española (1978)"],
    bloques: [
      { t: "El punto de partida (1975-1976)", frases: ["Franco muere; Juan Carlos I es proclamado rey.", "Arias Navarro intenta una reforma limitada y fracasa.", "El rey nombra presidente a Adolfo Suárez."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["20 nov 1975", "Muere Franco"], ["22 nov 1975", "Juan Carlos I es proclamado rey"], ["1 jul 1976", "Dimite Arias Navarro"], ["3 jul 1976", "Suárez, presidente del Gobierno"]] } },
      { t: "De la ley a la ley (1976-1977)", frases: ["Reforma desde la legalidad franquista, pactada con la oposición.", "Las Cortes franquistas votan su propio final.", "Legalización de partidos y sindicatos."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["18 nov 1976", "Las Cortes aprueban la Ley para la Reforma Política"], ["15 dic 1976", "Referéndum de la Ley para la Reforma Política"], ["24 ene 1977", "Matanza de Atocha"], ["9 abr 1977", "Legalización del PCE"]] } },
      { t: "Elecciones y consenso (1977)", frases: ["Primeras elecciones libres desde 1936.", "La UCD gana pero sin mayoría absoluta.", "Amnistía y Pactos de la Moncloa: política de consenso."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["15 jun 1977", "Elecciones generales (UCD 165, PSOE 118)"], ["15 oct 1977", "Ley de Amnistía"], ["25 oct 1977", "Pactos de la Moncloa"]] } },
      { t: "La Constitución de 1978", frases: ["Siete ponentes redactan un texto de consenso.", "Estado social y democrático de Derecho; monarquía parlamentaria.", "Derechos, división de poderes y autonomías."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["31 oct 1978", "Las Cortes aprueban la Constitución"], ["6 dic 1978", "Referéndum constitucional (≈ 88 % de «sí»)"], ["29 dic 1978", "Entra en vigor la Constitución"]] } },
      { t: "Estado de las autonomías", frases: ["Art. 2: unidad de la Nación y derecho a la autonomía.", "Preautonomías y regreso de Tarradellas.", "Primeros Estatutos: País Vasco y Cataluña."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["29 sep 1977", "Se restablece la Generalitat"], ["23 oct 1977", "Regreso de Tarradellas"], ["18 dic 1979", "Estatutos del País Vasco y de Cataluña"]] } },
      { t: "Terrorismo y golpismo", frases: ["ETA, GRAPO y extrema derecha atentan.", "Operación Galaxia (1978) y golpe del 23-F.", "El rey y la sociedad defienden la Constitución."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["17 nov 1978", "Operación Galaxia"], ["29 ene 1981", "Dimite Suárez"], ["23 feb 1981", "Intento de golpe de Estado"], ["28 oct 1982", "Victoria del PSOE"]] } }
    ],
    resumen: [
      "La democracia llegó <b>desde la ley franquista</b>, pactada entre reformistas y oposición («de la ley a la ley»).",
      "La política de <b>consenso</b> (Moncloa, Constitución) cerró el paso a un nuevo enfrentamiento entre españoles.",
      "El golpe del 23-F fracasó y la Constitución de 1978 se consolidó como marco estable."
    ],
    conecta: [
      { con: "Tema 12 (franquismo: economía y sociedad):", rel: "una sociedad moderna y una crisis económica empujan al cambio." },
      { con: "Tema 14 (gobiernos constitucionales):", rel: "UCD, PSOE y la consolidación del Estado de las autonomías." }
    ],
    claves: [
      ["Reforma política", "Cambio de régimen desde dentro de la legalidad franquista"],
      ["Ruptura pactada", "Vía intermedia: se negocia con la oposición el paso a la democracia"],
      ["UCD", "Unión de Centro Democrático, el partido de Suárez (1977)"],
      ["Consenso", "Acuerdo entre fuerzas opuestas, base de Moncloa y Constitución"],
      ["Pactos de la Moncloa", "Acuerdos económicos y políticos de octubre de 1977"],
      ["Ley de Amnistía", "Ley de 1977 que liberó a presos políticos"],
      ["Monarquía parlamentaria", "El rey reina pero no gobierna (art. 1.3)"],
      ["Soberanía nacional", "El poder reside en el pueblo español (art. 1.2)"],
      ["Estado de las autonomías", "Organización territorial con Comunidades Autónomas"],
      ["23-F", "Intento de golpe de Estado del 23 de febrero de 1981"]
    ]
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Juan Carlos I", "Rey desde el 22 de noviembre de 1975"],
        ["Carlos Arias Navarro", "Presidente del Gobierno hasta julio de 1976"],
        ["Adolfo Suárez", "Presidente del Gobierno de 1976 a 1981; líder de la UCD"],
        ["Torcuato Fernández-Miranda", "Presidente de las Cortes y del Consejo del Reino; ideó «de la ley a la ley»"],
        ["Santiago Carrillo", "Secretario general del PCE; aceptó la monarquía"],
        ["Felipe González", "Líder del PSOE"],
        ["Josep Tarradellas", "Presidente de la Generalitat que regresó del exilio en 1977"],
        ["Antonio Tejero", "Teniente coronel que asaltó el Congreso el 23-F"],
        ["Manuel Gutiérrez Mellado", "Vicepresidente para la Defensa, partidario de la reforma"]
      ]
    },
    vias: {
      titulo: "Reforma o ruptura",
      consigna: "¿Qué vía defendía cada rasgo?",
      categorias: ["Reforma (Suárez, Fernández-Miranda)", "Ruptura (oposición democrática)"],
      items: [
        { t: "Cambiar desde las Leyes Fundamentales", c: 0 },
        { t: "Gobierno provisional y Cortes constituyentes", c: 1 },
        { t: "Ley para la Reforma Política votada por las Cortes franquistas", c: 0 },
        { t: "Coordinación Democrática (Platajunta)", c: 1 },
        { t: "«De la ley a la ley a través de la ley»", c: 0 },
        { t: "Ruptura inmediata con las instituciones del franquismo", c: 1 }
      ]
    },
    articulos: {
      titulo: "Artículos de la Constitución",
      consigna: "Une cada artículo con su contenido.",
      pares: [
        ["Artículo 1.1", "España es un Estado social y democrático de Derecho"],
        ["Artículo 1.2", "La soberanía nacional reside en el pueblo español"],
        ["Artículo 1.3", "La forma política del Estado es la monarquía parlamentaria"],
        ["Artículo 2", "Unidad de la Nación y derecho a la autonomía de nacionalidades y regiones"],
        ["Artículo 3", "El castellano es oficial; las demás lenguas lo son en sus comunidades"],
        ["Artículo 16.3", "Ninguna confesión tendrá carácter estatal"]
      ]
    },
    orden13: {
      titulo: "De Franco a la Constitución",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Muere Franco (1975)" },
        { t: "Suárez, presidente del Gobierno (1976)" },
        { t: "Ley para la Reforma Política (1976)" },
        { t: "Legalización del PCE (1977)" },
        { t: "Pactos de la Moncloa (1977)" },
        { t: "Constitución en referéndum (1978)" },
        { t: "Intento de golpe del 23-F (1981)" }
      ]
    },
    quiz13: {
      titulo: "Test del tema 13",
      preguntas: [
        { q: "¿Qué fecha tiene la proclamación de Juan Carlos I como rey?", op: ["22 de noviembre de 1975", "20 de noviembre de 1975", "15 de junio de 1977", "6 de diciembre de 1978"], ok: 0, porque: "Franco murió el 20; el rey fue proclamado el 22." },
        { q: "¿Quién fue nombrado presidente del Gobierno en julio de 1976?", op: ["Adolfo Suárez", "Carlos Arias Navarro", "Leopoldo Calvo-Sotelo", "Felipe González"], ok: 0, porque: "Arias dimitió el 1 de julio; Suárez fue nombrado el 3." },
        { q: "«De la ley a la ley» describe…", op: ["la reforma desde la legalidad franquista", "una ruptura revolucionaria", "la Constitución de 1931", "un golpe militar"], ok: 0, porque: "Se usó la legalidad del régimen para llegar a la democracia." },
        { q: "La Ley para la Reforma Política fue aprobada por las Cortes en…", op: ["noviembre de 1976", "junio de 1977", "octubre de 1978", "febrero de 1981"], ok: 0, porque: "El 18 de noviembre de 1976; referéndum el 15 de diciembre." },
        { q: "¿Qué partido fue legalizado el 9 de abril de 1977?", op: ["El PCE", "El PSOE", "Alianza Popular", "La UCD"], ok: 0, porque: "El Sábado Santo de 1977." },
        { q: "¿Qué partido ganó las elecciones del 15 de junio de 1977?", op: ["La UCD", "El PSOE", "El PCE", "Alianza Popular"], ok: 0, porque: "165 escaños, sin mayoría absoluta (176)." },
        { q: "Los Pactos de la Moncloa son de…", op: ["octubre de 1977", "junio de 1976", "diciembre de 1978", "febrero de 1981"], ok: 0, porque: "25 de octubre de 1977." },
        { q: "¿Qué ley amnistió a los presos políticos en 1977?", op: ["La Ley de Amnistía de 15 de octubre", "La Ley de Sucesión", "La Ley de Responsabilidades Políticas", "La Ley de Memoria Histórica"], ok: 0, porque: "Ley de Amnistía, 15 de octubre de 1977." },
        { q: "La Constitución se aprobó en referéndum el…", op: ["6 de diciembre de 1978", "15 de diciembre de 1976", "15 de junio de 1977", "23 de febrero de 1981"], ok: 0, porque: "6 de diciembre de 1978, con ≈ 88 % de «sí»." },
        { q: "La forma política del Estado es, según el artículo 1.3,…", op: ["la monarquía parlamentaria", "la república federal", "la monarquía absoluta", "el Estado confesional"], ok: 0, porque: "Art. 1.3." },
        { q: "¿Qué artículo reconoce el derecho a la autonomía de nacionalidades y regiones?", op: ["El artículo 2", "El artículo 8", "El artículo 155", "El artículo 168"], ok: 0, porque: "Art. 2, junto con la unidad de la Nación." },
        { q: "Los primeros Estatutos de autonomía (País Vasco y Cataluña) se promulgaron en…", op: ["1979", "1977", "1981", "1983"], ok: 0, porque: "Leyes orgánicas de 18 de diciembre de 1979." },
        { q: "El intento de golpe de Estado de Tejero fue el…", op: ["23 de febrero de 1981", "17 de noviembre de 1978", "15 de junio de 1977", "28 de octubre de 1982"], ok: 0, porque: "23-F." },
        { q: "¿Qué papel tuvo el rey el 23-F?", op: ["Ordenó por televisión mantener el orden constitucional", "Apoyó a los golpistas", "Disolvió las Cortes", "Dimitió"], ok: 0, porque: "Su mensaje de la madrugada del 24 fue decisivo." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["La Constitución se aprobó en referéndum en 1977", "La Constitución se aprobó en referéndum en 1978", "Fue de consenso", "Se publicó en el BOE el 29 de diciembre"], ok: 0, porque: "Es de 1978; en 1977 fueron las elecciones." },
        { q: "¿Cuál es FALSA?", op: ["Suárez fue presidente desde 1975", "Suárez fue nombrado en julio de 1976", "Arias Navarro dimitió antes", "Suárez lideró la UCD"], ok: 0, porque: "Desde noviembre de 1975 a julio de 1976 gobernó Arias Navarro." },
        { q: "¿Cuál es FALSA?", op: ["La Ley para la Reforma Política es la Constitución de 1978", "La Ley para la Reforma Política es de 1976", "La aprobaron las Cortes franquistas", "Se ratificó en referéndum"], ok: 0, porque: "Son dos textos distintos: la ley de 1976 y la Constitución de 1978." },
        { q: "¿Cuál es FALSA?", op: ["La UCD obtuvo mayoría absoluta en 1977", "La UCD ganó en 1977", "La UCD obtuvo 165 escaños", "La mayoría absoluta eran 176 escaños"], ok: 0, porque: "Le faltaron 11 escaños." },
        { q: "¿Cuál es FALSA?", op: ["El PCE se legalizó en 1975", "El PCE se legalizó en abril de 1977", "Carrillo aceptó la monarquía", "Fue una decisión de Suárez"], ok: 0, porque: "Fue el 9 de abril de 1977." },
        { q: "¿Cuál es FALSA?", op: ["Según el art. 1.2, la soberanía reside en el rey", "Según el art. 1.2, la soberanía reside en el pueblo", "El art. 1.3 fija la monarquía parlamentaria", "El art. 1.1 habla de Estado social y democrático de Derecho"], ok: 0, porque: "La soberanía nacional reside en el pueblo español." },
        { q: "¿Cuál es FALSA?", op: ["El castellano es la única lengua oficial en toda España", "El castellano es oficial en todo el Estado", "Las demás lenguas son oficiales en sus comunidades", "Las lenguas son un patrimonio cultural"], ok: 0, porque: "Art. 3: otras lenguas son también oficiales en sus comunidades." },
        { q: "¿Cuál es FALSA?", op: ["Los Pactos de la Moncloa son de 1981", "Los Pactos de la Moncloa son de 1977", "Hubo acuerdo económico y político", "Participaron varios partidos"], ok: 0, porque: "Octubre de 1977, no 1981 (año del 23-F)." },
        { q: "¿Cuál es FALSA?", op: ["El rey apoyó el golpe del 23-F", "Tejero entró en el Congreso", "El rey habló por televisión", "El golpe fracasó"], ok: 0, porque: "Defendió la Constitución." },
        { q: "¿Cuál es FALSA?", op: ["La Constitución tiene 69 artículos", "La Constitución tiene 169 artículos", "Tiene un Título Preliminar", "Incluye un título sobre el Tribunal Constitucional"], ok: 0, porque: "Son 169 artículos." }
      ]
    },
    tarjetas13: {
      titulo: "Tarjetas del tema 13",
      cartas: [
        { a: "20 de noviembre de 1975", b: "Muere Franco" },
        { a: "22 de noviembre de 1975", b: "Juan Carlos I, proclamado rey" },
        { a: "3 de marzo de 1976", b: "Sucesos de Vitoria; cinco trabajadores muertos" },
        { a: "1 de julio de 1976", b: "Dimite Arias Navarro" },
        { a: "3 de julio de 1976", b: "Adolfo Suárez, presidente del Gobierno" },
        { a: "18 de noviembre de 1976", b: "Las Cortes aprueban la Ley para la Reforma Política (425 votos a favor)" },
        { a: "15 de diciembre de 1976", b: "Referéndum de la Ley para la Reforma Política (≈ 94 % de «sí»)" },
        { a: "24 de enero de 1977", b: "Matanza de Atocha" },
        { a: "9 de abril de 1977", b: "Legalización del PCE" },
        { a: "15 de junio de 1977", b: "Primeras elecciones libres; gana la UCD" },
        { a: "15 de octubre de 1977", b: "Ley de Amnistía" },
        { a: "23 de octubre de 1977", b: "Regreso de Tarradellas" },
        { a: "25 de octubre de 1977", b: "Pactos de la Moncloa" },
        { a: "31 de octubre de 1978", b: "Las Cortes aprueban la Constitución" },
        { a: "6 de diciembre de 1978", b: "Referéndum de la Constitución (≈ 88 % de «sí»)" },
        { a: "29 de diciembre de 1978", b: "La Constitución entra en vigor (BOE)" },
        { a: "17 de noviembre de 1978", b: "Operación Galaxia" },
        { a: "1 de marzo de 1979", b: "Segundas elecciones generales; gana la UCD" },
        { a: "18 de diciembre de 1979", b: "Estatutos del País Vasco y de Cataluña" },
        { a: "29 de enero de 1981", b: "Dimite Adolfo Suárez" },
        { a: "23 de febrero de 1981", b: "Intento de golpe de Estado de Tejero" },
        { a: "28 de octubre de 1982", b: "Victoria del PSOE de Felipe González" },
        { a: "De la ley a la ley", b: "Reforma desde la legalidad franquista; idea de Fernández-Miranda" },
        { a: "Coordinación Democrática", b: "Plataforma de la oposición (marzo de 1976): ruptura" },
        { a: "Art. 1.1 CE", b: "Estado social y democrático de Derecho" },
        { a: "Art. 1.2 CE", b: "La soberanía nacional reside en el pueblo español" },
        { a: "Art. 1.3 CE", b: "Monarquía parlamentaria" },
        { a: "Art. 2 CE", b: "Unidad de la Nación y derecho a la autonomía" },
        { a: "Padres de la Constitución", b: "Cisneros, Pérez-Llorca, Herrero de Miñón, Peces-Barba, Fraga, Roca, Solé Tura" }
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
  O("ht1", 1, "¿Quién fue proclamado rey de España el 22 de noviembre de 1975?", ["Juan Carlos I", "Alfonso XIII", "Alfonso XII", "Fernando VII"], 0, ["Juan Carlos de Borbón, designado sucesor por Franco en 1969."]);
  T("ht2", 1, "Completa: la Constitución española se aprobó en referéndum en el año ______.", "Año =", ["1978"], ["6 de diciembre de 1978."]);
  M("ht3", 1, "Empareja cada hecho con su año.", [
    C("Ley para la Reforma Política", ["1976", "1977", "1978", "1981"], 0),
    C("Primeras elecciones libres", ["1976", "1977", "1978", "1981"], 1),
    C("Referéndum de la Constitución", ["1976", "1977", "1978", "1981"], 2),
    C("Golpe del 23-F", ["1976", "1977", "1978", "1981"], 3)],
    ["Ley de Reforma, 1976; elecciones, 1977; Constitución, 1978; 23-F, 1981."], "Reforma 1976; elecciones 1977; Constitución 1978; 23-F 1981");
  O("ht4", 1, "¿Quién presidió el Gobierno desde julio de 1976 y lideró la UCD?", ["Adolfo Suárez", "Carlos Arias Navarro", "Felipe González", "Manuel Fraga"], 0, ["Suárez, nombrado por el rey el 3 de julio de 1976."]);
  O("ht5", 1, "¿Qué partido fue legalizado en abril de 1977?", ["El Partido Comunista de España", "El PSOE", "La UCD", "Falange"], 0, ["El 9 de abril de 1977, bajo la dirección de Santiago Carrillo."]);
  T("ht6", 1, "Completa: los Pactos de la Moncloa se firmaron en octubre del año ______.", "Año =", ["1977"], ["25 de octubre de 1977."]);
  O("ht7", 1, "¿Quién era el líder del PSOE en 1977?", ["Felipe González", "Santiago Carrillo", "Manuel Fraga", "Josep Tarradellas"], 0, ["Felipe González, secretario general desde 1974."]);
  O("ht8", 1, "¿Quién irrumpió armado en el Congreso el 23 de febrero de 1981?", ["El teniente coronel Antonio Tejero", "El general Gutiérrez Mellado", "Santiago Carrillo", "El rey Juan Carlos I"], 0, ["Tejero con unos 200 guardias civiles."]);
  O("ht9", 1, "Según el artículo 1.3, la forma política del Estado español es…", ["la monarquía parlamentaria", "la república", "la monarquía absoluta", "el Estado federal"], 0, ["«La forma política del Estado español es la Monarquía parlamentaria»."]);
  O("ht10", 1, "¿Quién regresó del exilio como presidente de la Generalitat en 1977?", ["Josep Tarradellas", "Jordi Pujol", "Lluís Companys", "Francesc Macià"], 0, ["Tarradellas, el 23 de octubre de 1977."]);
  T("ht11", 1, "Completa: el Congreso de los Diputados tiene ______ diputados.", "Número =", ["350"], ["Número fijado por la ley electoral de 1977."]);
  O("ht12", 1, "¿Qué significa «de la ley a la ley»?", ["Reformar el sistema usando la propia legalidad franquista", "Romper con toda la legalidad", "Mantener las leyes de Franco", "Hacer un golpe"], 0, ["Idea de Fernández-Miranda, llevada a cabo por Suárez."]);
  O("ht13", 1, "¿Qué artículo de la Constitución dice que la soberanía nacional reside en el pueblo español?", ["El artículo 1.2", "El artículo 2", "El artículo 3", "El artículo 155"], 0, ["Art. 1.2."]);
  O("ht14", 1, "¿Qué ley de 1977 liberó a los presos políticos?", ["La Ley de Amnistía", "La Ley de Sucesión", "La Ley Electoral", "La Ley de Educación"], 0, ["Ley de Amnistía, 15 de octubre de 1977."]);
  O("ht15", 1, "¿Qué dijo el rey por televisión la madrugada del 24 de febrero de 1981?", ["Que se mantuviera el orden constitucional", "Que apoyaba a Tejero", "Que dimitía", "Que se disolvían las Cortes"], 0, ["Defendió la Constitución y frenó el golpe."]);

  // ---- nivel 2
  V("ht16", 2, "La Ley para la Reforma Política fue aprobada por las Cortes franquistas.", true, [
    "Es verdadero: las Cortes votaron su propio final.",
    "Es falso: la aprobaron las Cortes de 1977.",
    "Es falso: la impuso el ejército.",
    "Es verdadero: la aprobaron las Cortes republicanas."], 0, ["18 de noviembre de 1976: 425 votos a favor."], "Verdadero");
  V("ht17", 2, "La Constitución se aprobó en referéndum el 6 de diciembre de 1976.", false, [
    "Es falso: el referéndum constitucional fue el 6 de diciembre de 1978; el de 1976 fue el de la Ley para la Reforma Política.",
    "Es verdadero: el referéndum fue en 1976.",
    "Es verdadero: Suárez la sometió a referéndum en 1976.",
    "Es falso: no hubo referéndum."], 0, ["El de 1976 es el del 15 de diciembre sobre la Reforma Política."], "Falso");
  V("ht18", 2, "Los Pactos de la Moncloa fueron un acuerdo solo entre la UCD y la patronal.", false, [
    "Es falso: los firmaron el Gobierno y los principales partidos, incluidos PSOE y PCE, con apoyo de los sindicatos.",
    "Es verdadero: la oposición no participó.",
    "Es verdadero: los firmó solo Suárez.",
    "Es falso: los firmó el ejército."], 0, ["Eran un pacto de consenso."], "Falso");
  V("ht19", 2, "El PCE se legalizó antes de las elecciones del 15 de junio de 1977.", true, [
    "Es verdadero: se legalizó el 9 de abril de 1977.",
    "Es falso: se legalizó después de las elecciones.",
    "Es falso: no se legalizó hasta 1981.",
    "Es verdadero: se legalizó en 1975."], 0, ["Para que las elecciones fueran realmente democráticas."], "Verdadero");
  V("ht20", 2, "Según la Constitución de 1978, la soberanía nacional reside en el rey.", false, [
    "Es falso: reside en el pueblo español, del que emanan los poderes del Estado (art. 1.2).",
    "Es verdadero: el rey es el soberano.",
    "Es verdadero: lo dice el artículo 1.3.",
    "Es falso: reside en las Fuerzas Armadas."], 0, ["El rey es jefe del Estado, pero no el soberano."], "Falso");
  V("ht21", 2, "La UCD obtuvo la mayoría absoluta en las elecciones de 1977.", false, [
    "Es falso: obtuvo 165 escaños y la mayoría absoluta eran 176.",
    "Es verdadero: obtuvo 200 escaños.",
    "Es verdadero: ganó con más del 50 % de los votos.",
    "Es falso: ganó el PSOE."], 0, ["Ganó, pero tuvo que pactar."], "Falso");
  O("ht22", 2, "Ordena cronológicamente: (a) Ley para la Reforma Política, (b) legalización del PCE, (c) elecciones, (d) Pactos de la Moncloa.", [
    "Ley para la Reforma Política → Legalización del PCE → Elecciones → Pactos de la Moncloa",
    "Legalización del PCE → Ley para la Reforma Política → Elecciones → Pactos de la Moncloa",
    "Elecciones → Ley para la Reforma Política → Legalización del PCE → Pactos de la Moncloa",
    "Pactos de la Moncloa → Elecciones → Legalización del PCE → Ley para la Reforma Política"], 0, ["Noviembre de 1976, abril, junio y octubre de 1977."]);
  O("ht23", 2, "Ordena cronológicamente: (a) Operación Galaxia, (b) Constitución en el BOE, (c) Estatutos de País Vasco y Cataluña, (d) 23-F.", [
    "Operación Galaxia → Constitución en el BOE → Estatutos de País Vasco y Cataluña → 23-F",
    "Constitución en el BOE → Operación Galaxia → Estatutos de País Vasco y Cataluña → 23-F",
    "Estatutos de País Vasco y Cataluña → Operación Galaxia → 23-F → Constitución en el BOE",
    "23-F → Operación Galaxia → Constitución en el BOE → Estatutos de País Vasco y Cataluña"], 0, ["17 de noviembre de 1978; 29 de diciembre de 1978; 18 de diciembre de 1979; 23 de febrero de 1981."]);
  NU("ht24", 2, "Franco murió en 1975 y la Constitución se aprobó en referéndum en 1978. ¿Cuántos años pasaron?", 3, "años", ["1978 − 1975 = 3."], "3 años");
  NU("ht25", 2, "La mayoría absoluta del Congreso es de 176 diputados y la UCD tuvo 165. ¿Cuántos escaños le faltaron?", 11, "escaños", ["176 − 165 = 11."], "11 escaños");
  NU("ht26", 2, "La UCD logró 165 de los 350 escaños. ¿Qué porcentaje de los escaños fue? (un decimal)", 47.1, "%", ["165 ÷ 350 = 0,4714 → 47,1 %.", "Con ≈ 34 % de los votos: ventaja del sistema electoral."], "47,1 %", 0.01);
  NU("ht27", 2, "Las Cortes aprobaron la Ley para la Reforma Política con 425 votos a favor, 59 en contra y 13 abstenciones. ¿Cuántos votos se emitieron en total?", 497, "votos", ["425 + 59 + 13 = 497."], "497 votos");
  NU("ht28", 2, "Ley de Sucesión (1969) y muerte de Franco (1975): ¿cuántos años pasaron?", 6, "años", ["1975 − 1969 = 6."], "6 años");
  O("ht29", 2, "¿Cuál de estos NO fue ponente de la Constitución?", ["Adolfo Suárez", "Gregorio Peces-Barba", "Manuel Fraga", "Miquel Roca"], 0, ["Los siete: Cisneros, Pérez-Llorca, Herrero de Miñón, Peces-Barba, Fraga, Roca y Solé Tura. Suárez era presidente del Gobierno."]);
  O("ht30", 2, "¿Qué artículo contiene la vía «rápida» de acceso a la autonomía?", ["El artículo 151", "El artículo 143", "El artículo 1", "El artículo 168"], 0, ["143, vía lenta; 151, vía rápida."]);
  M("ht31", 2, "Empareja cada personaje con su papel.", [
    C("Torcuato Fernández-Miranda", ["Presidente de las Cortes y del Consejo del Reino", "Líder del PCE", "Vicepresidente para la Defensa", "Presidente de la Generalitat"], 0),
    C("Santiago Carrillo", ["Presidente de las Cortes y del Consejo del Reino", "Líder del PCE", "Vicepresidente para la Defensa", "Presidente de la Generalitat"], 1),
    C("Manuel Gutiérrez Mellado", ["Presidente de las Cortes y del Consejo del Reino", "Líder del PCE", "Vicepresidente para la Defensa", "Presidente de la Generalitat"], 2),
    C("Josep Tarradellas", ["Presidente de las Cortes y del Consejo del Reino", "Líder del PCE", "Vicepresidente para la Defensa", "Presidente de la Generalitat"], 3)],
    ["Cada nombre con su cargo."], "Fernández-Miranda: Cortes; Carrillo: PCE; Gutiérrez Mellado: Defensa; Tarradellas: Generalitat");
  O("ht32", 2, "¿Por qué la UCD obtuvo proporcionalmente más escaños que votos?", ["El sistema electoral (circunscripción provincial y regla D'Hondt) favorecía a los partidos grandes", "Porque la ley prohibía votar a otros partidos", "Porque el rey le dio escaños", "Porque no hubo elecciones libres"], 0, ["Con ≈ 34 % de los votos obtuvo ≈ 47 % de los escaños."]);
  V("ht33", 2, "La Ley de Amnistía es de 1977.", true, [
    "Es verdadero: es del 15 de octubre de 1977.",
    "Es falso: es de 1936.",
    "Es falso: es de 1981.",
    "Es verdadero: es de 1975."], 0, ["Aprobada por las primeras Cortes democráticas."], "Verdadero");
  O("ht34", 2, "La Operación Galaxia, con Tejero implicado, fue en…", ["noviembre de 1978", "febrero de 1981", "junio de 1977", "octubre de 1982"], 0, ["Fue un intento anterior, desarticulado el 17 de noviembre de 1978."]);

  // ---- nivel 3
  O("ht35", 3, "Texto (CE, art. 1.2): «La soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado». ¿Qué principio expresa?", ["La soberanía popular (nacional) y la ruptura con la legitimidad del régimen anterior", "La soberanía del rey", "La soberanía del ejército", "El federalismo"], 0, ["Fuente de legitimidad: los ciudadanos."]);
  O("ht36", 3, "Texto (CE, art. 2): «indisoluble unidad de la Nación española» y «derecho a la autonomía de las nacionalidades y regiones». ¿Qué equilibrio busca?", ["Entre la unidad del Estado y el reconocimiento de la diversidad territorial", "Entre república y monarquía", "Entre economía y religión", "Entre Iglesia y Estado"], 0, ["Estado de las autonomías."]);
  O("ht37", 3, "Texto (CE, art. 3.2): «Las demás lenguas españolas serán también oficiales en las respectivas Comunidades Autónomas de acuerdo con sus Estatutos». ¿Qué reconoce?", ["La cooficialidad lingüística en las comunidades con lengua propia", "Que el castellano no es oficial", "Que solo hay una lengua oficial", "La independencia lingüística"], 0, ["Frente a la prohibición del franquismo."]);
  O("ht38", 3, "¿Por qué fue decisiva la legalización del PCE en 1977?", ["Porque sin ella las elecciones no habrían incluido a una parte importante de la oposición y no habrían sido plenamente democráticas", "Porque el PCE ganó las elecciones", "Porque ETA dejó las armas", "Porque se proclamó la república"], 0, ["Legitimó las elecciones y fue un gesto de consenso (Carrillo aceptó la monarquía)."]);
  V("ht39", 3, "La Transición fue obra exclusiva del rey Juan Carlos I.", false, [
    "Es falso: intervinieron reformistas del régimen (Suárez, Fernández-Miranda), la oposición y la presión social.",
    "Es verdadero: nadie más participó.",
    "Es verdadero: la oposición no hizo nada.",
    "Es falso: fue obra de ETA."], 0, ["Una interpretación equilibrada reparte los papeles."], "Falso");
  O("ht40", 3, "¿Qué diferencia hay entre «reforma» y «ruptura»?", ["La reforma cambia desde la legalidad del régimen; la ruptura rompe con ella y crea un Gobierno provisional", "No hay diferencia", "La reforma es violenta", "La ruptura mantiene las instituciones"], 0, ["Por eso se habla de «ruptura pactada» como vía intermedia."]);
  O("ht41", 3, "¿Qué tienen en común los Pactos de la Moncloa y la Constitución?", ["Ambos son fruto del consenso entre fuerzas políticas opuestas", "Ambos los impuso la UCD sola", "Ambos fueron de 1981", "Ambos eran de la dictadura"], 0, ["Política de consenso, 1977-1978."]);
  O("ht42", 3, "¿Por qué fracasó el golpe del 23-F?", ["No lograron el apoyo del conjunto del ejército y del rey, y la sociedad y los partidos defendieron la Constitución", "Porque Tejero se rindió sin motivo", "Porque el Gobierno lo disolvió con tanques", "Porque ganó el PSOE"], 0, ["Mensaje del rey en televisión, madrugada del 24."]);
  O("ht43", 3, "¿Qué buscaba la matanza de Atocha (24 de enero de 1977) y qué provocó?", ["Frenar la reforma; provocó una respuesta de serenidad y la unidad de la izquierda en torno a la legalización", "Derribar el Gobierno con éxito", "Ayudar a la UCD", "Provocar una guerra civil con éxito"], 0, ["La manifestación silenciosa reforzó la legitimidad de la democracia."]);

  R("ht44", "Explica el proceso que llevó de la muerte de Franco (1975) a las elecciones de 1977. (Pregunta tipo PAU)", 9, [
    { t: "Punto de partida: muerte de Franco, Juan Carlos I rey y Gobierno de Arias Navarro", p: 0.4 },
    { t: "Suárez (julio de 1976) y estrategia «de la ley a la ley»", p: 0.4 },
    { t: "Ley para la Reforma Política: Cortes (18-11-1976) y referéndum (15-12-1976)", p: 0.5 },
    { t: "Legalizaciones (PCE, abril de 1977) y elecciones del 15-6-1977", p: 0.5 },
    { t: "Conclusión: reforma pactada entre reformistas y oposición", p: 0.2 }],
    ["Punto de partida.", "Estrategia.", "Ley.", "Legalizaciones y elecciones.", "Conclusión."], "De la dictadura a las elecciones por la vía de la reforma pactada");
  R("ht45", "Explica los Pactos de la Moncloa y la política de consenso. (Pregunta tipo PAU)", 9, [
    { t: "Contexto: crisis económica (inflación superior al 25 %) y paro", p: 0.4 },
    { t: "Contenido: acuerdo económico y acuerdo político", p: 0.5 },
    { t: "Firmantes: Gobierno, partidos (UCD, PSOE, PCE, AP) y sindicatos", p: 0.4 },
    { t: "Consecuencias: bajada de la inflación y clima de consenso", p: 0.5 },
    { t: "Conclusión: método del consenso aplicado después a la Constitución", p: 0.2 }],
    ["Contexto.", "Contenido.", "Firmantes.", "Consecuencias.", "Conclusión."], "Primer gran pacto entre izquierda y derecha");
  R("ht46", "Explica cómo se elaboró la Constitución de 1978 y cuáles son sus principios básicos. (Pregunta tipo PAU)", 9, [
    { t: "Elaboración: Cortes constituyentes, ponencia de siete diputados y consenso", p: 0.5 },
    { t: "Aprobación: Cortes (31-10-1978) y referéndum (6-12-1978)", p: 0.4 },
    { t: "Principios: Estado social y democrático de Derecho, soberanía nacional, monarquía parlamentaria", p: 0.5 },
    { t: "Derechos, división de poderes y Estado de las autonomías", p: 0.4 },
    { t: "Conclusión: la primera Constitución de consenso", p: 0.2 }],
    ["Elaboración.", "Aprobación.", "Principios.", "Estructura y autonomías.", "Conclusión."], "Una Constitución de todos");
  R("ht47", "Explica las amenazas a la democracia (terrorismo y golpismo) y cómo se superaron. (Pregunta tipo PAU)", 9, [
    { t: "Terrorismo: ETA, GRAPO y extrema derecha", p: 0.5 },
    { t: "Golpismo: Operación Galaxia (1978) y 23-F (1981)", p: 0.5 },
    { t: "Papel del rey y de la sociedad: mensaje televisado", p: 0.4 },
    { t: "Consecuencias: consolidación de la democracia", p: 0.4 },
    { t: "Conclusión", p: 0.2 }],
    ["Terrorismo.", "Golpismo.", "El rey y la sociedad.", "Consecuencias.", "Conclusión."], "La democracia salió reforzada");
  R("ht48", "Comenta los artículos 1, 2 y 3 de la Constitución: clasifícalos, sitúalos, expón sus ideas, relaciónalos con el tema y concluye.", 11, [
    { t: "Clasifica: texto jurídico-político, Constitución de 1978, Título Preliminar", p: 0.4 },
    { t: "Contexto: final de la Transición, consenso, tras las elecciones de 1977", p: 0.4 },
    { t: "Ideas: Estado social y democrático de Derecho; soberanía nacional; monarquía parlamentaria; unidad y autonomía; lenguas", p: 0.6 },
    { t: "Relación: democracia, Estado de las autonomías, pluralidad frente al franquismo", p: 0.4 },
    { t: "Conclusión: principios del régimen y equilibrio entre unidad y autonomía", p: 0.2 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Los tres artículos resumen el pacto de 1978");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Etapas de la Transición", ancha: true,
      tabla: { cab: ["Etapa", "Años", "Clave"], filas: [
        ["Arias Navarro", "1975-1976", "Reforma limitada y fracaso"],
        ["Reforma Política", "1976-1977", "Suárez; Ley para la Reforma Política"],
        ["Legalización y elecciones", "1977", "PCE (9 abr); elecciones (15 jun)"],
        ["Consenso y Constitución", "1977-1978", "Moncloa; Constitución (6 dic 1978)"],
        ["Consolidación", "1979-1982", "Estatutos, 23-F, victoria del PSOE"]
      ] } },
    { titulo: "De la ley a la ley",
      pasos: ["Suárez (julio de 1976).", "Ley para la Reforma Política (nov. de 1976).", "Referéndum (15-12-1976).", "Legalizaciones y elecciones de 1977.", "Cortes constituyentes y Constitución."],
      nota: "Reforma desde la legalidad franquista, pactada con la oposición." },
    { titulo: "Los padres de la Constitución", ancha: true,
      tabla: { cab: ["Ponente", "Grupo"], filas: [
        ["Gabriel Cisneros", "UCD"], ["José Pedro Pérez-Llorca", "UCD"], ["Miguel Herrero de Miñón", "UCD"], ["Gregorio Peces-Barba", "PSOE"],
        ["Manuel Fraga", "AP"], ["Miquel Roca", "Minoría Catalana"], ["Jordi Solé Tura", "PCE-PSUC"]
      ] } },
    { titulo: "Principios de la Constitución", ancha: true,
      tabla: { cab: ["Artículo", "Principio"], filas: [
        ["1.1", "Estado social y democrático de Derecho"],
        ["1.2", "Soberanía nacional (el pueblo español)"],
        ["1.3", "Monarquía parlamentaria"],
        ["2", "Unidad de la Nación y derecho a la autonomía"],
        ["3", "Castellano oficial; otras lenguas cooficiales"]
      ] } },
    { titulo: "Amenazas a la democracia", ancha: true,
      tabla: { cab: ["Amenaza", "Hechos"], filas: [
        ["ETA y GRAPO", "Atentados; años más mortíferos: 1978-1980"],
        ["Extrema derecha", "Atocha (1977)"],
        ["Golpismo", "Operación Galaxia (1978) y 23-F (1981)"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "La Constitución es de 1977", bien: "Es de 1978; en 1977 fueron las elecciones", por: "Cortes 31-10, referéndum 6-12, BOE 29-12 de 1978." },
        { mal: "La Ley para la Reforma Política es la Constitución", bien: "Es una ley de 1976 aprobada por las Cortes franquistas", por: "Es el puente legal hacia la democracia." },
        { mal: "La soberanía reside en el rey", bien: "Reside en el pueblo español (art. 1.2)", por: "El rey es jefe del Estado, no el soberano." }
      ] }
  ];

  B.registrar("historia_esp", "t13", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: NU_,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
