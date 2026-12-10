/* ============================================================
   Historia de España · ampliaciones · Tema 3 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta y todas las fechas se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t3.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;

  var resumen = [
    "Entre 1474 y 1700 la Península pasa de dos reinos unidos por un matrimonio (<b>Reyes Católicos</b>) a una <b>Monarquía Hispánica</b> con dominios en cuatro continentes.",
    "1492 (Granada, expulsión de los judíos, Colón) y <b>Tordesillas (1494)</b> abren la etapa americana: Casa de Contratación (1503), Consejo de Indias (1524), virreinatos, encomienda y Leyes Nuevas (1542).",
    "<b>Carlos I</b> (1516-1556) hereda cuatro coronas y es emperador desde 1519; vence a los comuneros en Villalar (1521) y lucha contra Francia, los protestantes y los turcos. <b>Felipe II</b> (1556-1598) gobierna con Consejos, gana Lepanto (1571), anexiona Portugal (1580) y fracasa con la Armada (1588).",
    "En el siglo XVII, con los validos, la Hacienda quiebra y la Unión de Armas provoca la crisis de <b>1640</b>; Westfalia (1648) y los Pirineos (1659) cierran la hegemonía y <b>Carlos II</b> muere sin hijos en 1700."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "1474-1700 · de los Reyes Católicos al último Austria",
    autores: [
      { n: "Reyes Católicos", f: "1474-1516", l: "Unión dinástica de Castilla y Aragón" },
      { n: "Carlos I", f: "1516-1556", l: "Emperador desde 1519 (Carlos V)" },
      { n: "Felipe II", f: "1556-1598", l: "Apogeo: Portugal en 1580" },
      { n: "Felipe III, Felipe IV, Carlos II", f: "1598-1700", l: "Validos, crisis de 1640 y fin de la dinastía" }
    ],
    obras: ["Gran Memorial (Olivares, 1624)", "Don Quijote (1605 y 1615)"],
    bloques: [
      { t: "Reyes Católicos (1474-1516)", frases: ["Unión dinástica: cada reino conserva sus leyes.", "Inquisición (1478): única institución común.", "Consejo Real de letrados, Santa Hermandad, corregidores."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1469", "Matrimonio de Isabel y Fernando"], ["1478", "Inquisición"], ["1512", "Conquista de Navarra"]] } },
      { t: "1492 y América", frases: ["Granada (2 de enero), judíos (31 de marzo), Colón (12 de octubre).", "Tordesillas (1494): línea a 370 leguas de Cabo Verde.", "Casa de Contratación (1503), Consejo de Indias (1524), virreinatos."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1492", "Granada, judíos y Colón"], ["1494", "Tratado de Tordesillas"], ["1542", "Leyes Nuevas"]] } },
      { t: "Carlos I (1516-1556)", frases: ["Hereda cuatro coronas; emperador en 1519.", "Comunidades (Villalar, 1521) y Germanías (Valencia y Mallorca).", "Guerras contra Francia, protestantes y turcos; abdica en 1556."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1519", "Elegido emperador"], ["1521", "Villalar"], ["1556", "Abdicación"]] } },
      { t: "Felipe II (1556-1598)", frases: ["Corte en Madrid (1561); sistema de Consejos.", "Lepanto (1571); Portugal (1580); Armada (1588).", "Rebelión de Flandes y bancarrotas."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1571", "Lepanto"], ["1580", "Portugal"], ["1588", "Armada"]] } },
      { t: "Siglo XVII (1598-1700)", frases: ["Validos: Lerma, Olivares; moriscos expulsados (1609).", "1640: Cataluña y Portugal; Westfalia (1648) y Pirineos (1659).", "Carlos II muere sin hijos (1700)."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1640", "Cataluña y Portugal"], ["1648", "Westfalia"], ["1700", "Muere Carlos II"]] } },
      { t: "Economía, sociedad y cultura", frases: ["Plata americana, inflación y bancarrotas.", "Sociedad estamental: honra y limpieza de sangre.", "Siglo de Oro: Cervantes, Lope, Calderón, Velázquez."] }
    ],
    resumen: [
      "De la <b>unión dinástica</b> (1469) a un imperio mundial: América, Italia, Flandes y, desde 1580, Portugal.",
      "El imperio se sostiene con la plata de América y los impuestos de <b>Castilla</b>, pero la Hacienda quiebra una y otra vez.",
      "El intento de uniformar los reinos (Olivares) provoca <b>1640</b>; con <b>Carlos II</b> (1700) acaba la dinastía y empieza la Guerra de Sucesión."
    ],
    conecta: [
      { con: "Tema 2 (al-Ándalus y reinos cristianos):", rel: "Granada (1492) cierra la Reconquista." },
      { con: "Tema 4 (siglo XVIII):", rel: "los Borbones llegan tras el testamento de 1700 y uniformarán las leyes." }
    ],
    claves: [
      ["Unión dinástica", "Los reinos comparten monarcas pero conservan leyes e instituciones propias"],
      ["Inquisición", "Tribunal de los Reyes Católicos (1478) para vigilar la ortodoxia religiosa"],
      ["Encomienda", "Indígenas confiados a un colono que debía protegerlos y evangelizarlos"],
      ["Casa de Contratación", "Organismo de Sevilla (1503) que controlaba el comercio con América"],
      ["Sistema polisinodial", "Gobierno de la Monarquía mediante Consejos territoriales y temáticos"],
      ["Comunidades", "Revuelta de las ciudades castellanas contra Carlos I, vencida en Villalar (1521)"],
      ["Valido", "Noble de confianza del rey que gobierna en su nombre en el siglo XVII"],
      ["Unión de Armas", "Proyecto de Olivares (1626): todos los reinos aportan hombres y dinero"],
      ["Bancarrota", "Suspensión de pagos de la Hacienda real por no poder devolver los préstamos"]
    ],
    cita: { txt: "Que no se contente Vuestra Majestad con ser rey de Portugal, de Aragón, de Valencia, conde de Barcelona, sino que trabaje por reducir estos reinos al estilo y leyes de Castilla.", autor: "Conde-duque de Olivares", obra: "Gran Memorial, 1624 (fragmento adaptado)" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    indias: {
      titulo: "Instituciones y conceptos de las Indias",
      consigna: "Une cada institución o concepto con su definición.",
      pares: [
        ["Casa de Contratación (1503)", "Monopolio del comercio con América, en Sevilla"],
        ["Consejo de Indias (1524)", "Gobierna y legisla para América"],
        ["Encomienda", "Indígenas confiados a un colono que debe protegerlos y evangelizarlos"],
        ["Mita", "Trabajo obligatorio por turnos en las minas andinas"],
        ["Leyes Nuevas (1542)", "Prohíben esclavizar indios y limitan las encomiendas"],
        ["Virreinato de Nueva España (1535)", "Primer virreinato americano, con capital en México"]
      ]
    },
    reinados: {
      titulo: "¿De qué reinado es?",
      consigna: "Toca un hecho y después el reinado al que corresponde.",
      categorias: ["Carlos I", "Felipe II", "Austrias menores"],
      items: [
        { t: "Derrota de los comuneros en Villalar (1521)", c: 0 },
        { t: "Paz de Augsburgo (1555)", c: 0 },
        { t: "Victoria de Pavía contra Francisco I (1525)", c: 0 },
        { t: "Batalla naval de Lepanto (1571)", c: 1 },
        { t: "Anexión de Portugal (1580)", c: 1 },
        { t: "Fracaso de la Armada «Invencible» (1588)", c: 1 },
        { t: "Expulsión de los moriscos (decreto de 1609)", c: 2 },
        { t: "Corpus de Sangre en Barcelona (1640)", c: 2 },
        { t: "Paz de los Pirineos con Francia (1659)", c: 2 },
        { t: "Testamento a favor de Felipe de Anjou (1700)", c: 2 }
      ]
    },
    felipe2: {
      titulo: "El reinado de Felipe II por ámbitos",
      consigna: "Clasifica cada hecho en su ámbito.",
      categorias: ["Interior y Hacienda", "Religión", "Política exterior"],
      items: [
        { t: "La Corte se fija en Madrid (1561)", c: 0 },
        { t: "Gobierno mediante Consejos y secretarios", c: 0 },
        { t: "Bancarrota de 1575", c: 0 },
        { t: "Aplicación del Concilio de Trento", c: 1 },
        { t: "Guerra de las Alpujarras contra los moriscos (1568-1571)", c: 1 },
        { t: "Persecución de los núcleos protestantes por la Inquisición", c: 1 },
        { t: "Victoria de Lepanto contra los turcos (1571)", c: 2 },
        { t: "Unión con Portugal (1580)", c: 2 },
        { t: "El duque de Alba y la rebelión de los Países Bajos", c: 2 },
        { t: "La Armada contra Inglaterra (1588)", c: 2 }
      ]
    },
    orden3: {
      titulo: "De Felipe III a Carlos II",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Expulsión de los moriscos (1609)" },
        { t: "Sublevaciones de Cataluña y Portugal (1640)" },
        { t: "Paz de Westfalia (1648)" },
        { t: "Paz de los Pirineos (1659)" },
        { t: "Paz de Nimega (1678)" },
        { t: "Muerte de Carlos II (1700)" }
      ]
    },
    orden3b: {
      titulo: "De los Reyes Católicos a Felipe II",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Creación de la Inquisición (1478)" },
        { t: "Llegada de Colón a América (1492)" },
        { t: "Tratado de Tordesillas (1494)" },
        { t: "Derrota de los comuneros en Villalar (1521)" },
        { t: "Batalla de Lepanto (1571)" },
        { t: "Fracaso de la Armada «Invencible» (1588)" }
      ]
    },
    quiz3: {
      titulo: "Test del tema 3",
      preguntas: [
        { q: "La unión de Castilla y Aragón con los Reyes Católicos fue…", op: ["dinástica: los reinos conservaron sus leyes", "territorial: un solo Estado con leyes comunes", "una unión con un único Parlamento", "una unión impuesta por el papa"], ok: 0, porque: "Solo se unían las personas de los reyes; cada reino mantuvo sus Cortes, leyes y fueros." },
        { q: "¿Qué institución fue común a Castilla y Aragón?", op: ["La Inquisición (1478)", "Las Cortes", "La moneda", "Las Chancillerías"], ok: 0, porque: "La Inquisición, creada en 1478, fue la única institución común a ambas coronas." },
        { q: "¿Qué ocurrió el 2 de enero de 1492?", op: ["Rendición de Granada", "Llegada de Colón", "Decreto de expulsión de los judíos", "Tratado de Tordesillas"], ok: 0, porque: "Boabdil entregó Granada; el decreto de la Alhambra es del 31 de marzo y Colón llegó el 12 de octubre." },
        { q: "La línea del Tratado de Tordesillas (1494) estaba…", op: ["a 370 leguas al oeste de Cabo Verde", "en el ecuador", "en los Pirineos", "en el Estrecho de Gibraltar"], ok: 0, porque: "Lo situado al oeste de la línea era de Castilla; lo del este, de Portugal." },
        { q: "¿Qué organismo controlaba el comercio con América desde Sevilla?", op: ["La Casa de Contratación", "El Consejo de Indias", "La Santa Hermandad", "La Mesta"], ok: 0, porque: "La Casa de Contratación (1503) tenía el monopolio comercial; el Consejo de Indias (1524) gobernaba." },
        { q: "Las Leyes Nuevas de 1542 se dictaron…", op: ["a petición de Las Casas, para proteger a los indígenas", "para expulsar a los moriscos", "para crear el virreinato del Perú en 1492", "para castigar a los comuneros"], ok: 0, porque: "Limitaron la encomienda y prohibieron esclavizar a los indios; la reacción de los colonos obligó a suavizarlas." },
        { q: "Las Comunidades de Castilla fueron derrotadas en…", op: ["Villalar (1521)", "Pavía (1525)", "Lepanto (1571)", "Mühlberg (1547)"], ok: 0, porque: "En Villalar fueron capturados y ejecutados Padilla, Bravo y Maldonado." },
        { q: "¿Qué rey fijó la Corte en Madrid en 1561?", op: ["Felipe II", "Carlos I", "Felipe III", "Fernando el Católico"], ok: 0, porque: "Felipe II fijó la Corte en Madrid y construyó El Escorial." },
        { q: "En Lepanto (1571) la Liga Santa derrotó a…", op: ["los turcos", "los ingleses", "los holandeses", "los franceses"], ok: 0, porque: "España, Venecia y el papado vencieron a la flota turca; la dirigió don Juan de Austria." },
        { q: "El conde-duque de Olivares fue valido de…", op: ["Felipe IV", "Felipe III", "Carlos II", "Felipe II"], ok: 0, porque: "Fue valido de Felipe IV entre 1621 y 1643." },
        { q: "La Paz de los Pirineos (1659) se firmó con…", op: ["Francia", "Holanda", "Inglaterra", "el Imperio otomano"], ok: 0, porque: "Con Francia; la independencia de Holanda se reconoció en Westfalia (1648)." },
        { q: "¿A quién nombró heredero Carlos II en su testamento?", op: ["A Felipe de Anjou", "Al archiduque Carlos", "A José Fernando de Baviera", "A Luis XIV"], ok: 0, porque: "Nombró a Felipe de Anjou, nieto de Luis XIV; así empezó la Guerra de Sucesión." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["Con los Reyes Católicos Castilla y Aragón formaron un único Estado con las mismas leyes", "Los Reyes Católicos crearon la Inquisición en 1478", "Cada reino conservó sus Cortes", "La unión fue dinástica"], ok: 0, porque: "Fue una unión dinástica: cada reino mantuvo sus leyes e instituciones." },
        { q: "¿Cuál es FALSA?", op: ["La expulsión de los judíos y la llegada de Colón ocurrieron el mismo día", "Granada se rindió el 2 de enero de 1492", "El decreto de la Alhambra es del 31 de marzo de 1492", "Colón llegó a América el 12 de octubre de 1492"], ok: 0, porque: "Son tres hechos distintos del mismo año: 2 de enero, 31 de marzo y 12 de octubre." },
        { q: "¿Cuál es FALSA?", op: ["Las Germanías fueron una revuelta de Castilla contra los flamencos", "Las Comunidades fueron derrotadas en Villalar", "Las Germanías ocurrieron en Valencia y Mallorca", "Las Comunidades fueron una revuelta de ciudades castellanas"], ok: 0, porque: "Las Germanías (Valencia y Mallorca) fueron de gremios contra la nobleza; las Comunidades son las de Castilla." },
        { q: "¿Cuál es FALSA?", op: ["Carlos I fue emperador con el nombre de Carlos IV", "Carlos I fue elegido emperador en 1519", "Fue Carlos V del Sacro Imperio", "Abdicó en 1556"], ok: 0, porque: "Fue Carlos I de España y Carlos V del Imperio." },
        { q: "¿Cuál es FALSA?", op: ["Tras 1588 España perdió definitivamente su poder naval y su imperio", "La Armada fracasó por los ingleses y las tormentas", "España siguió siendo potencia tras la Armada", "Portugal se había anexionado en 1580"], ok: 0, porque: "La Armada fue un golpe de prestigio, pero España reconstruyó la flota y siguió siendo potencia." },
        { q: "¿Cuál es FALSA?", op: ["La Paz de Westfalia (1648) puso fin a la guerra con Francia", "Westfalia reconoció la independencia de las Provincias Unidas", "La guerra con Francia terminó en 1659", "Los Pirineos supusieron la pérdida del Rosellón"], ok: 0, porque: "España siguió en guerra con Francia hasta la Paz de los Pirineos (1659)." },
        { q: "¿Cuál es FALSA?", op: ["Portugal se independizó definitivamente con la Paz de Westfalia", "La revuelta portuguesa empezó el 1 de diciembre de 1640", "Juan IV fue de la casa de Braganza", "España reconoció la independencia en 1668"], ok: 0, porque: "Portugal se alzó en 1640 y España la reconoció en 1668; no tuvo que ver con Westfalia." },
        { q: "¿Cuál es FALSA?", op: ["Cervantes publicó el Quijote bajo Felipe II", "Velázquez pintó Las Meninas en 1656", "Calderón escribió La vida es sueño", "Lope de Vega fue creador de la comedia nueva"], ok: 0, porque: "El Quijote es de 1605 y 1615, bajo Felipe III, no bajo Felipe II." }
      ]
    },
    tarjetas3: {
      titulo: "Tarjetas del tema 3",
      cartas: [
        { a: "Unión dinástica", b: "Isabel y Fernando reinan juntos, pero cada reino conserva sus leyes" },
        { a: "Inquisición", b: "1478: tribunal dependiente del rey; única institución común a Castilla y Aragón" },
        { a: "2 de enero de 1492", b: "Rendición de Granada (Boabdil)" },
        { a: "31 de marzo de 1492", b: "Decreto de la Alhambra: expulsión de los judíos" },
        { a: "12 de octubre de 1492", b: "Llegada de Colón a América" },
        { a: "Tordesillas (1494)", b: "Reparto entre Castilla y Portugal: línea a 370 leguas de Cabo Verde" },
        { a: "Casa de Contratación", b: "1503: monopolio del comercio con América, en Sevilla" },
        { a: "Consejo de Indias", b: "1524: gobierna y legisla para América" },
        { a: "Leyes Nuevas", b: "1542: limitan la encomienda; las impulsa Las Casas" },
        { a: "Encomienda", b: "Indios confiados a un colono que debe protegerlos y evangelizarlos" },
        { a: "Carlos I", b: "1516-1556: hereda cuatro coronas; emperador desde 1519" },
        { a: "Villalar (1521)", b: "Derrota de las Comunidades de Castilla" },
        { a: "Germanías", b: "Revuelta de gremios en Valencia y Mallorca contra la nobleza" },
        { a: "Paz de Augsburgo (1555)", b: "Cada príncipe alemán elige la religión de su territorio" },
        { a: "Felipe II", b: "1556-1598: Madrid (1561), Lepanto, Portugal, Armada" },
        { a: "Sistema polisinodial", b: "Gobierno mediante Consejos territoriales y temáticos" },
        { a: "Lepanto (1571)", b: "Victoria de la Liga Santa sobre los turcos; don Juan de Austria" },
        { a: "1580", b: "Felipe II, rey de Portugal; unión dinástica" },
        { a: "Armada (1588)", b: "Fracaso de la expedición contra Inglaterra" },
        { a: "Valido", b: "Noble de confianza que gobierna por el rey (Lerma, Olivares)" },
        { a: "Unión de Armas (1626)", b: "Plan de Olivares: todos los reinos aportan hombres y dinero" },
        { a: "1640", b: "Corpus de Sangre (Cataluña) y Juan IV de Braganza (Portugal)" },
        { a: "Westfalia (1648)", b: "Se reconoce la independencia de las Provincias Unidas" },
        { a: "Pirineos (1659)", b: "Paz con Francia: cesión del Rosellón; boda de María Teresa con Luis XIV" },
        { a: "Testamento de 1700", b: "Carlos II nombra heredero a Felipe de Anjou" }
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
  function NU(id, enun, valor, pasos) {
    N.push({ id: id, nivel: 3, enunciado: enun, check: { tipo: "num", etiqueta: "Años", valor: valor, unidad: "años" }, pasos: pasos, resultado: valor + " años" });
  }

  // ---- nivel 1
  O("hm1", 1, "¿En qué año se casaron Isabel de Castilla y Fernando de Aragón?", ["1469", "1474", "1479", "1492"], 0, ["1469 es el matrimonio; 1474 es el inicio del reinado de Isabel y 1479 el de Fernando en Aragón."]);
  O("hm2", 1, "¿Cuál fue la única institución común a las coronas de Castilla y Aragón con los Reyes Católicos?", ["La Inquisición", "Las Cortes", "El Consejo Real", "La Mesta"], 0, ["La Inquisición (1478) funcionaba en los dos reinos; lo demás era distinto en cada uno."]);
  O("hm3", 1, "¿Cómo se llamaba el último rey nazarí de Granada, que se rindió el 2 de enero de 1492?", ["Boabdil", "Abderramán III", "Almanzor", "Tariq"], 0, ["Boabdil entregó Granada a los Reyes Católicos."]);
  T("hm4", 1, "Completa: el decreto de 1492 que expulsó a los judíos se llama Decreto de la ______.", "Lugar =", ["Alhambra"], ["Se firmó el 31 de marzo de 1492 en el palacio de la Alhambra (Granada)."]);
  M("hm5", 1, "Empareja cada personaje con su hazaña.", [
    C("Cristóbal Colón", ["Llega a las Bahamas (1492)", "Avista el Pacífico (1513)", "Conquista el imperio azteca (1521)", "Captura al inca Atahualpa (1532)"], 0),
    C("Vasco Núñez de Balboa", ["Llega a las Bahamas (1492)", "Avista el Pacífico (1513)", "Conquista el imperio azteca (1521)", "Captura al inca Atahualpa (1532)"], 1),
    C("Hernán Cortés", ["Llega a las Bahamas (1492)", "Avista el Pacífico (1513)", "Conquista el imperio azteca (1521)", "Captura al inca Atahualpa (1532)"], 2),
    C("Francisco Pizarro", ["Llega a las Bahamas (1492)", "Avista el Pacífico (1513)", "Conquista el imperio azteca (1521)", "Captura al inca Atahualpa (1532)"], 3)],
    ["Colón, 1492; Balboa, 1513; Cortés, México, 1521; Pizarro, Perú, 1532."], "Colón–Bahamas; Balboa–Pacífico; Cortés–aztecas; Pizarro–Atahualpa");
  O("hm6", 1, "¿Qué tratado repartió en 1494 el Atlántico entre Castilla y Portugal?", ["Tordesillas", "Alcáçovas", "Cateau-Cambrésis", "Westfalia"], 0, ["Tordesillas (1494): línea a 370 leguas al oeste de Cabo Verde. Alcáçovas (1479) fue anterior."]);
  O("hm7", 1, "¿En qué ciudad tenía su sede la Casa de Contratación?", ["Sevilla", "Madrid", "Valladolid", "Cádiz"], 0, ["En Sevilla, que tenía el monopolio del comercio con América."]);
  O("hm8", 1, "¿En qué año fue elegido emperador Carlos I?", ["1519", "1516", "1521", "1556"], 0, ["1516: hereda Castilla y Aragón; 1519: es elegido emperador; 1556: abdica."]);
  O("hm9", 1, "¿En qué batalla fueron derrotados los comuneros castellanos?", ["Villalar", "Pavía", "Lepanto", "Mühlberg"], 0, ["Villalar, el 23 de abril de 1521."]);
  T("hm10", 1, "Completa: en 1561 Felipe II fijó la Corte en ______.", "Ciudad =", ["Madrid"], ["Hasta entonces la Corte era itinerante."]);
  O("hm11", 1, "¿Qué batalla naval ganó la Liga Santa a los turcos en 1571?", ["Lepanto", "Trafalgar", "Pavía", "San Quintín"], 0, ["Lepanto, 7 de octubre de 1571, con don Juan de Austria."]);
  O("hm12", 1, "¿Qué corona pasó a Felipe II en 1580?", ["La de Portugal", "La de Navarra", "La de Francia", "La de Inglaterra"], 0, ["Por la muerte sin hijos del cardenal-rey Enrique; Felipe II era nieto de Manuel I."]);
  O("hm13", 1, "¿Quién fue el valido de Felipe III?", ["El duque de Lerma", "El conde-duque de Olivares", "Don Juan José de Austria", "El cardenal Cisneros"], 0, ["Lerma con Felipe III; Olivares con Felipe IV."]);
  O("hm14", 1, "¿Quién heredó el trono tras la muerte de Carlos II en 1700?", ["Felipe de Anjou", "Carlos de Austria", "Luis XIV", "José Fernando de Baviera"], 0, ["Felipe de Anjou, nombrado en el testamento, sería Felipe V."]);

  // ---- nivel 2
  V("hm15", 2, "«Con los Reyes Católicos, Castilla y Aragón formaron un único Estado con leyes comunes.»", false, [
    "Falso: fue una unión dinástica; cada reino conservó sus leyes e instituciones",
    "Verdadero: tenían las mismas Cortes",
    "Verdadero: el Consejo Real gobernaba Aragón",
    "Falso: Aragón no existía como reino"], 0,
    ["Los reyes eran comunes; las leyes, Cortes y fueros no. Solo la Inquisición era común."], "Falso: unión dinástica, no territorial");
  V("hm16", 2, "«La expulsión de los judíos (31 de marzo de 1492) se decretó antes de la llegada de Colón a América.»", true, [
    "Verdadero: el decreto es de marzo y Colón llegó el 12 de octubre de ese año",
    "Falso: Colón llegó antes, en enero",
    "Falso: la expulsión fue en 1502",
    "Verdadero: ocurrieron el mismo día"], 0,
    ["31 de marzo < 12 de octubre de 1492."], "Verdadero: marzo antes que octubre de 1492");
  M("hm17", 2, "Diferencia cada organismo de la política americana.", [
    C("Casa de Contratación (1503)", ["Monopolio del comercio", "Gobierno y legislación"], 0),
    C("Consejo de Indias (1524)", ["Monopolio del comercio", "Gobierno y legislación"], 1)],
    ["La Casa de Contratación controlaba el comercio (Sevilla); el Consejo de Indias gobernaba desde España."], "Casa = comercio; Consejo = gobierno");
  O("hm18", 2, "¿Cuál de estas características NO corresponde a la unión de los Reyes Católicos?", ["Leyes y Cortes comunes a los dos reinos", "Reyes comunes", "Inquisición común", "Cada reino con sus fueros"], 0, ["Las leyes y las Cortes seguían siendo distintas en cada reino."], "Leyes y Cortes comunes a los dos reinos");
  O("hm19", 2, "¿Qué pretendían las Leyes Nuevas (1542)?", ["Proteger a los indígenas y limitar la encomienda", "Expulsar a los moriscos", "Crear la Casa de Contratación", "Permitir esclavizar a los indios"], 0, ["Las impulsó Las Casas; los encomenderos se resistieron y se suavizaron."]);
  V("hm20", 2, "«Las Germanías fueron una revuelta de las ciudades de Castilla contra Carlos I.»", false, [
    "Falso: fueron de Valencia y Mallorca y de gremios contra la nobleza",
    "Verdadero: las dirigió Padilla",
    "Verdadero: terminaron en Villalar",
    "Falso: fueron de Cataluña en 1640"], 0,
    ["Comunidades = Castilla (Villalar, 1521); Germanías = Valencia y Mallorca (1519-1523)."], "Falso: son de Valencia y Mallorca");
  O("hm21", 2, "Ordena de más antiguo a más reciente: Inquisición, Granada, Tordesillas, Navarra.", [
    "Inquisición → Granada → Tordesillas → Navarra",
    "Granada → Inquisición → Navarra → Tordesillas",
    "Tordesillas → Granada → Inquisición → Navarra",
    "Inquisición → Tordesillas → Granada → Navarra"], 0,
    ["Inquisición (1478), Granada (1492), Tordesillas (1494), Navarra (1512)."]);
  O("hm22", 2, "Ordena de más antiguo a más reciente: Villalar, Pavía, Mühlberg, abdicación de Carlos I.", [
    "Villalar → Pavía → Mühlberg → abdicación",
    "Pavía → Villalar → Mühlberg → abdicación",
    "Villalar → Mühlberg → Pavía → abdicación",
    "Mühlberg → Pavía → Villalar → abdicación"], 0,
    ["Villalar (1521), Pavía (1525), Mühlberg (1547), abdicación (1556)."]);
  O("hm23", 2, "Ordena de más antiguo a más reciente: San Quintín, Lepanto, Portugal, Armada.", [
    "San Quintín → Lepanto → Portugal → Armada",
    "Lepanto → San Quintín → Portugal → Armada",
    "San Quintín → Portugal → Lepanto → Armada",
    "San Quintín → Lepanto → Armada → Portugal"], 0,
    ["San Quintín (1557), Lepanto (1571), Portugal (1580), Armada (1588)."]);
  M("hm24", 2, "Une cada rey con su hecho.", [
    C("Felipe II", ["Gana Lepanto", "Expulsa a los moriscos", "Firma Westfalia", "Nombra a Felipe de Anjou en su testamento"], 0),
    C("Felipe III", ["Gana Lepanto", "Expulsa a los moriscos", "Firma Westfalia", "Nombra a Felipe de Anjou en su testamento"], 1),
    C("Felipe IV", ["Gana Lepanto", "Expulsa a los moriscos", "Firma Westfalia", "Nombra a Felipe de Anjou en su testamento"], 2),
    C("Carlos II", ["Gana Lepanto", "Expulsa a los moriscos", "Firma Westfalia", "Nombra a Felipe de Anjou en su testamento"], 3)],
    ["Lepanto (1571), moriscos (1609), Westfalia (1648), testamento (1700)."], "F. II–Lepanto; F. III–moriscos; F. IV–Westfalia; Carlos II–testamento");
  O("hm25", 2, "¿Qué NO fue una causa de la rebelión de los Países Bajos?", ["El deseo de unirse a Francia", "El calvinismo", "Los impuestos para la guerra", "El rechazo a la centralización y a las tropas españolas"], 0, ["Fueron causas religiosas, fiscales y políticas; no buscaban unirse a Francia."], "El deseo de unirse a Francia");
  V("hm26", 2, "«Felipe II respetó las leyes e instituciones de Portugal tras 1580.»", true, [
    "Verdadero: fue otra unión dinástica y Portugal conservó sus leyes",
    "Falso: las abolió en las Cortes de Tomar",
    "Falso: Portugal pasó a gobernarse por el Consejo de Castilla",
    "Verdadero: Portugal fue una colonia"], 0,
    ["Cortes de Tomar (1581): Felipe II juró respetar leyes y lengua; creó el Consejo de Portugal."], "Verdadero: unión dinástica respetuosa");
  O("hm27", 2, "¿En qué consistía la Unión de Armas de Olivares (1626)?", ["En que todos los reinos aportaran hombres y dinero según su población", "En unir los ejércitos de España y Francia", "En alistar solo a castellanos", "En crear una armada contra Inglaterra"], 0, ["Era repartir la carga de la guerra, que hasta entonces soportaba sobre todo Castilla."]);
  O("hm28", 2, "El Corpus de Sangre (7 de junio de 1640) fue una revuelta de…", ["Cataluña", "Portugal", "Valencia", "Nápoles"], 0, ["Los segadores se alzaron en Barcelona y mataron al virrey."]);
  V("hm29", 2, "«España firmó la paz con Francia en 1648, en Westfalia.»", false, [
    "Falso: la paz con Francia fue en 1659, en los Pirineos",
    "Verdadero: Westfalia puso fin a todas las guerras",
    "Verdadero: Francia perdió el Rosellón",
    "Falso: nunca hubo guerra con Francia"], 0,
    ["En 1648 se reconoció a Holanda; con Francia la guerra siguió hasta 1659."], "Falso: fue en 1659");
  T("hm30", 2, "Completa: Portugal se separó con el rey Juan IV, de la casa de ______.", "Casa =", ["Braganza"], ["Juan IV de Braganza, aclamado el 1 de diciembre de 1640."]);
  O("hm31", 2, "¿Qué efecto tuvo la reforma monetaria de 1680?", ["Estabilizó la moneda de vellón y frenó la inflación", "Creó la Casa de Contratación", "Declaró la bancarrota", "Expulsó a los moriscos"], 0, ["Con Carlos II se estabilizó la moneda y empezó una recuperación, sobre todo en la periferia."]);
  O("hm32", 2, "¿Cuál de los candidatos a la sucesión de Carlos II era de la casa de Borbón?", ["Felipe de Anjou", "El archiduque Carlos", "José Fernando de Baviera", "Don Juan José de Austria"], 0, ["Felipe de Anjou, nieto de Luis XIV; el archiduque Carlos era Habsburgo."]);

  // ---- nivel 3
  NU("hm33", "Los Austrias reinaron de 1516 a 1700. ¿Cuántos años duró su dinastía?", 184, ["1700 − 1516 = 184."]);
  NU("hm34", "Felipe II reinó de 1556 a 1598. ¿Cuántos años duró su reinado?", 42, ["1598 − 1556 = 42."]);
  NU("hm35", "¿Cuántos años pasaron entre la creación de la Casa de Contratación (1503) y la del Consejo de Indias (1524)?", 21, ["1524 − 1503 = 21."]);
  NU("hm36", "¿Cuántos años pasaron entre la sublevación de Portugal (1640) y el reconocimiento de su independencia (1668)?", 28, ["1668 − 1640 = 28."]);
  NU("hm37", "¿Cuántos años pasaron entre la Paz de Westfalia (1648) y la de los Pirineos (1659)?", 11, ["1659 − 1648 = 11."]);
  O("hm38", 3, "¿Qué distingue a las Comunidades de las Germanías?", [
    "Las Comunidades fueron de ciudades castellanas contra el gobierno del rey; las Germanías, de gremios valencianos y mallorquines contra la nobleza",
    "Las Comunidades fueron de gremios contra la nobleza; las Germanías, de ciudades castellanas",
    "Las dos fueron de Castilla y terminaron en Villalar",
    "Las dos fueron revueltas de moriscos"], 0,
    ["Dónde (Castilla / Valencia y Mallorca), quién y contra qué."], "Distinto lugar, protagonistas y enemigo");
  O("hm39", 3, "El sistema de gobierno de Felipe II se llama «polisinodial» porque…", ["se basaba en muchos Consejos que asesoraban al rey", "el rey gobernaba sin consejeros", "las Cortes elegían al rey", "los virreyes gobernaban sin el rey"], 0, ["Polisinodial = gobierno por muchos sínodos o Consejos; la decisión final era del rey."]);
  O("hm40", 3, "¿Por qué la plata americana no resolvió los problemas de la Hacienda?", [
    "Porque los gastos de las guerras eran mayores y provocó inflación sin impulsar la industria",
    "Porque nunca llegó a Sevilla",
    "Porque Felipe II la entregaba a América",
    "Porque la nobleza pagaba todos los impuestos"], 0,
    ["Gastos > ingresos; los privilegiados no pagaban; la inflación encareció la producción castellana."], "Gastos mayores que ingresos e inflación");
  O("hm41", 3, "Un mapa muestra bajo un mismo rey la Península entera, Nápoles, Sicilia, Milán, los Países Bajos, América y Filipinas. ¿De qué época es?", ["Felipe II, tras 1580", "Reyes Católicos, 1492", "Carlos II, 1700", "Felipe V"], 0, ["Con Portugal (1580) la Monarquía alcanzó su máxima extensión."], "Felipe II, tras 1580");
  O("hm42", 3, "«Que no se contente Vuestra Majestad con ser rey de Portugal, de Aragón… sino que trabaje por reducir estos reinos al estilo y leyes de Castilla.» ¿De quién es y a qué proyecto responde?", [
    "De Olivares; la Unión de Armas y la uniformización de los reinos",
    "De Isabel la Católica; la unión dinástica",
    "De Carlos I; la lucha contra los comuneros",
    "De Carlos II; el testamento de 1700"], 0,
    ["Es el Gran Memorial de Olivares a Felipe IV (1624)."], "Olivares y la Unión de Armas");
  O("hm43", 3, "Texto: «Mandamos a todos los judíos y judías, de cualquier edad, que hasta fin de julio de este año de 1492 salgan de todos nuestros reinos y señoríos con sus hijos e hijas» (fragmento adaptado). ¿Qué es?", [
    "Un texto jurídico de los Reyes Católicos: el Decreto de la Alhambra",
    "Una carta privada de Colón",
    "Una crónica de las Germanías",
    "Una ley de Felipe II"], 0,
    ["Texto jurídico, público, de los Reyes Católicos; contexto: Granada y unidad religiosa."], "El Decreto de la Alhambra");
  O("hm44", 3, "Texto: «…una raya o línea derecha de polo a polo, a trescientas setenta leguas de las islas de Cabo Verde hacia poniente» (fragmento adaptado). ¿Qué trata?", [
    "El reparto del Atlántico entre Castilla y Portugal (Tordesillas, 1494)",
    "La paz con Francia (1659)",
    "La independencia de Holanda (1648)",
    "El reparto de la herencia de Carlos II"], 0,
    ["Es Tordesillas: lo del oeste, para Castilla; lo del este, para Portugal."], "Tordesillas (1494)");
  R("hm45", "Explica la unión dinástica de los Reyes Católicos y sus instituciones. (Pregunta tipo PAU)", 9, [
    { t: "Matrimonio (1469) y reinados: Isabel (1474) y Fernando (1479)", p: 0.3 },
    { t: "Explica que fue una unión dinástica y no territorial: cada reino conserva leyes, Cortes y fueros", p: 0.5 },
    { t: "Instituciones: Consejo Real, Santa Hermandad, corregidores, Inquisición (1478)", p: 0.5 },
    { t: "Política religiosa: Inquisición, Granada y expulsión de los judíos (1492)", p: 0.4 },
    { t: "Conclusión: monarquía autoritaria y base de la expansión", p: 0.3 }],
    ["Introducción con fechas.", "Dinástica, no territorial.", "Instituciones.", "Religión.", "Conclusión."], "Unión de personas, no de leyes; refuerzo del poder real con letrados, Hermandad e Inquisición");
  R("hm46", "Explica la organización de los territorios americanos y sus consecuencias. (Pregunta tipo PAU)", 9, [
    { t: "Tordesillas (1494) y la conquista: Cortés y Pizarro", p: 0.3 },
    { t: "Instituciones: Casa de Contratación (1503), Consejo de Indias (1524), virreinatos y audiencias", p: 0.5 },
    { t: "Economía: plata, encomienda, mita, monopolio y flotas", p: 0.4 },
    { t: "Debate sobre los indios: Las Casas y Leyes Nuevas (1542)", p: 0.4 },
    { t: "Consecuencias para América y para España (inflación)", p: 0.4 }],
    ["Conquista.", "Instituciones.", "Economía.", "Debate.", "Consecuencias."], "Reinos de la Corona de Castilla gobernados por virreyes, con monopolio comercial y trabajo indígena");
  R("hm47", "Explica el reinado de Carlos I: herencia, revueltas y política exterior. (Pregunta tipo PAU)", 9, [
    { t: "Herencia de cuatro abuelos y elección imperial (1519)", p: 0.4 },
    { t: "Comunidades (Villalar, 1521) y Germanías: causas y resultados", p: 0.5 },
    { t: "Frentes: Francia, protestantes y turcos, con algún hecho", p: 0.5 },
    { t: "Financiación y coste para Castilla", p: 0.2 },
    { t: "Abdicación (1556) y reparto; balance", p: 0.4 }],
    ["Herencia.", "Revueltas.", "Guerras.", "Coste.", "Abdicación y balance."], "Un imperio universal que Castilla pagó, con revueltas interiores y guerras en tres frentes");
  R("hm48", "Explica el reinado de Felipe II: gobierno, política exterior y problemas. (Pregunta tipo PAU)", 9, [
    { t: "Madrid (1561), Escorial y sistema polisinodial", p: 0.4 },
    { t: "Religión: Trento, Inquisición y moriscos (Alpujarras)", p: 0.3 },
    { t: "Exterior: Lepanto (1571), Portugal (1580), Armada (1588)", p: 0.5 },
    { t: "Rebelión de los Países Bajos: causas y evolución", p: 0.5 },
    { t: "Bancarrotas y límites del imperio", p: 0.3 }],
    ["Gobierno.", "Religión.", "Exterior.", "Flandes.", "Hacienda."], "Apogeo territorial con una Hacienda que no podía sostenerlo");
  R("hm49", "Explica la crisis del siglo XVII: validos, 1640, Westfalia y Pirineos, y el fin de los Austrias. (Pregunta tipo PAU)", 11, [
    { t: "Validos (Lerma y Olivares) y la Unión de Armas", p: 0.4 },
    { t: "Crisis de 1640: Cataluña (Corpus de Sangre) y Portugal (Braganza)", p: 0.5 },
    { t: "Westfalia (1648) y Pirineos (1659): qué se pierde y con quién", p: 0.5 },
    { t: "Carlos II, problema sucesorio y testamento de 1700", p: 0.4 },
    { t: "Matiza el declive: Castilla y periferia", p: 0.2 }],
    ["Validos.", "1640.", "Paces.", "Carlos II.", "Matiz."], "Guerras, quiebra y rechazo a la uniformización llevan a la pérdida de hegemonía");
  R("hm50", "Comenta el «Gran Memorial» de Olivares: clasifica el texto, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: memorial político privado de Olivares, valido, a Felipe IV (1624)", p: 0.4 },
    { t: "Contexto: guerra de los Treinta Años, agotamiento de Castilla", p: 0.4 },
    { t: "Ideas: ser rey de España, uniformar leyes, secreto, poder", p: 0.5 },
    { t: "Relación: Unión de Armas y revueltas de 1640", p: 0.4 },
    { t: "Conclusión: centralismo frente a reinos con fueros; Nueva Planta", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Programa de uniformización que provoca la crisis de 1640");
  R("hm51", "Comenta el Decreto de la Alhambra (1492): «Mandamos a todos los judíos y judías… que hasta fin de julio salgan de todos nuestros reinos» (fragmento adaptado).", 11, [
    { t: "Clasifica: texto jurídico público de los Reyes Católicos (31 de marzo de 1492)", p: 0.4 },
    { t: "Contexto: conquista de Granada, unidad religiosa y Inquisición", p: 0.4 },
    { t: "Ideas: bautizarse o salir antes de fin de julio", p: 0.4 },
    { t: "Relación: política de unidad religiosa, sefardíes, limpieza de sangre", p: 0.5 },
    { t: "Conclusión: consecuencias demográficas y valoración", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Medida de unidad religiosa con destierro de decenas de miles de judíos");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Reyes Católicos y 1492", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["1469", "Matrimonio de Isabel y Fernando"],
        ["1478", "Inquisición"],
        ["2 de enero de 1492", "Rendición de Granada"],
        ["31 de marzo de 1492", "Decreto de la Alhambra"],
        ["12 de octubre de 1492", "Llegada de Colón"],
        ["1494", "Tordesillas"],
        ["1512", "Navarra"]
      ] } },
    { titulo: "La organización de América", ancha: true,
      tabla: { cab: ["Institución", "Fecha", "Función"], filas: [
        ["Casa de Contratación", "1503", "Comercio (Sevilla)"],
        ["Consejo de Indias", "1524", "Gobierno y leyes"],
        ["Virreinato de Nueva España", "1535", "México"],
        ["Virreinato del Perú", "1542", "Lima"],
        ["Leyes Nuevas", "1542", "Limitan la encomienda"]
      ] } },
    { titulo: "Carlos I frente a Felipe II", ancha: true,
      tabla: { cab: ["", "Carlos I (1516-1556)", "Felipe II (1556-1598)"], filas: [
        ["Capital", "Corte itinerante", "Madrid, 1561"],
        ["Revueltas", "Comunidades y Germanías", "Alpujarras y Flandes"],
        ["Frentes", "Francia, protestantes, turcos", "Turcos, Flandes, Inglaterra"],
        ["Hitos", "Imperio (1519), Villalar (1521)", "Lepanto (1571), Portugal (1580), Armada (1588)"]
      ] } },
    { titulo: "La crisis de 1640",
      pasos: ["Guerra de los Treinta Años: Castilla agotada.", "Olivares propone la Unión de Armas (1626).", "Cataluña se alza: Corpus de Sangre (1640).", "Portugal aclama a Juan IV (1640).", "Cae Olivares (1643); España reconoce Portugal en 1668."],
      nota: "Guerra + impuestos + fueros = revuelta." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Los Reyes Católicos unificaron España con leyes comunes", bien: "Fue una unión dinástica", por: "Cada reino conservó sus leyes." },
        { mal: "Villalar fue la derrota de las Germanías", bien: "Villalar (1521) fue la derrota de las Comunidades", por: "Las Germanías son de Valencia y Mallorca." },
        { mal: "Westfalia (1648) cerró la guerra con Francia", bien: "La guerra con Francia acabó en 1659", por: "En 1648 se reconoce a Holanda." }
      ] }
  ];

  B.registrar("historia_esp", "t3", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.hesp3a.secciones,
    nuevas: B.parte.hesp3a.nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
