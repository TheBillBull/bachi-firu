/* ============================================================
   Historia de España · ampliaciones · Tema 1 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta y todas las fechas se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t1.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;

  var resumen = [
    "Hasta 711 la Península pasa de cazadores-recolectores a <b>Roma</b> (conquista 218–19 a. C.) y de ahí al <b>reino visigodo de Toledo</b>.",
    "Antes de Roma: íberos (sur y levante), celtas (norte y oeste) y celtíberos (interior); y los colonizadores fenicios, griegos y cartagineses.",
    "La <b>romanización</b> deja latín, derecho, ciudades y cristianismo; la crisis del siglo III ruraliza el Imperio.",
    "Los visigodos (<b>Leovigildo</b>, <b>Recaredo</b>, III Concilio de Toledo en 589, Liber Iudiciorum en 654) unifican el reino, pero lo debilitan las luchas nobiliarias: cae en <b>711</b> (Guadalete)."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "Prehistoria – 711 · de los cazadores al reino visigodo",
    autores: [
      { n: "Roma en Hispania", f: "218 a. C. – 409 d. C.", l: "Conquista y romanización" },
      { n: "Leovigildo", f: "568–586", l: "Reino de Toledo" },
      { n: "Recaredo", f: "586–601", l: "Conversión: 587 · III Concilio 589" },
      { n: "Rodrigo", f: "710–711", l: "Último rey: Guadalete" }
    ],
    obras: ["Etimologías (Isidoro de Sevilla)", "Liber Iudiciorum (654)"],
    bloques: [
      { t: "Prehistoria", frases: ["Paleolítico: caza y recolección, nómadas.", "Neolítico (h. 6000 a. C.): agricultura y sedentarismo.", "Metales: cobre, bronce, hierro; sociedad jerarquizada."], tabla: { cab: ["Arte", "Dónde y cuándo"], filas: [["Cantábrico", "cuevas · Paleolítico (Altamira)"], ["Levantino", "abrigos · Mesolítico/Neolítico"]] } },
      { t: "Pueblos y colonizadores", frases: ["Tartessos, íberos, celtas y celtíberos.", "Fenicios (Gadir), griegos (Emporion), cartagineses (Qart Hadasht)."], tabla: { cab: ["Pueblo", "Zona"], filas: [["Íberos", "sur y levante"], ["Celtas", "norte y oeste"], ["Celtíberos", "interior"]] } },
      { t: "Conquista romana", frases: ["218 a. C.: Escipión desembarca en Emporion.", "Resisten Viriato (139 a. C.) y Numancia (133 a. C.).", "19 a. C.: fin de las Guerras Cántabras (199 años)."] },
      { t: "Romanización", frases: ["Latín, derecho, ciudades, calzadas, cristianismo.", "74 d. C. derecho latino; 212 ciudadanía de Caracalla.", "Desigual: más en la Bética y levante."] },
      { t: "Crisis e invasiones", frases: ["Siglo III: inflación, ruralización, villas.", "409: suevos, vándalos y alanos cruzan los Pirineos.", "418 foedus con los visigodos (Tolosa)."] },
      { t: "Reino visigodo de Toledo", frases: ["Monarquía electiva: golpes y guerras civiles.", "Recaredo católico (587); III Concilio de Toledo (589).", "Liber Iudiciorum (654): un derecho para todos."] }
    ],
    resumen: [
      "Del Paleolítico a 711: cada etapa añade una capa (agricultura, metales, colonizadores, Roma, visigodos).",
      "Roma deja la base cultural: <b>latín, derecho, ciudades y cristianismo</b>.",
      "El reino visigodo unifica territorio, fe y leyes, pero la monarquía electiva y la nobleza lo debilitan: <b>711</b>."
    ],
    conecta: [
      { con: "Tema 2 (al-Ándalus):", rel: "empieza con Guadalete y la llegada musulmana en 711." },
      { con: "Historia de la Filosofía:", rel: "la cultura romana y cristiana que heredan los visigodos (Isidoro de Sevilla)." }
    ],
    claves: [
      ["Romanización", "Adopción de la lengua, derecho y vida urbana de Roma"],
      ["Foedus", "Pacto por el que Roma da tierras a un pueblo a cambio de defender la frontera"],
      ["Arrianismo", "Doctrina cristiana que niega que Cristo sea igual al Padre; profesada por los godos"],
      ["Monarquía electiva", "Rey elegido por los nobles, no hereditario"],
      ["Concilio de Toledo", "Asamblea de obispos y nobles que legisla; III (589) = conversión de Recaredo"],
      ["Liber Iudiciorum", "Código de Recesvinto (654) para godos y romanos"],
      ["Hispania", "Nombre romano de la Península; provincias Tarraconense, Bética, Lusitania"],
      ["Guadalete", "Batalla de 711: derrota de Rodrigo ante Tariq"]
    ],
    cita: { txt: "De todas las tierras que se extienden desde el Occidente hasta la India, tú eres la más hermosa, oh sagrada España, madre siempre feliz de príncipes y de pueblos.", autor: "Isidoro de Sevilla", obra: "Alabanza de España (fragmento adaptado)" }
  };
  // cronología mínima (se añade como séptimo bloque: la ficha muestra 4–6 bloques en cuadrícula; aquí va una tabla de fechas en el bloque 3)
  vistazo.bloques[2].tabla = { cab: ["Fecha", "Hecho"], filas: [["218 a. C.", "desembarco en Emporion"], ["133 a. C.", "cae Numancia"], ["19 a. C.", "fin de las Cántabras"]] };
  vistazo.bloques[5].tabla = { cab: ["Fecha", "Hecho"], filas: [["507", "Vouillé; pérdida de la Galia"], ["587", "Recaredo, católico"], ["589", "III Concilio de Toledo"], ["654", "Liber Iudiciorum"], ["711", "Guadalete"]] };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    pueblos: {
      titulo: "¿Íberos, celtas o celtíberos?",
      consigna: "Toca una frase y después el pueblo al que corresponde.",
      categorias: ["Íberos", "Celtas", "Celtíberos"],
      items: [
        { t: "Escritura propia y escultura como la Dama de Elche", c: 0 },
        { t: "Poblados en altura (castros) y economía ganadera", c: 1 },
        { t: "Numancia resistió a Roma hasta el 133 a. C.", c: 2 },
        { t: "Vivían en el levante y el sur, en ciudades amuralladas", c: 0 },
        { t: "Habitaban Galicia, Asturias y la Meseta occidental", c: 1 },
        { t: "Cultura mixta de celtas e íberos en el interior", c: 2 }
      ]
    },
    colonizadores: {
      titulo: "Colonizador y colonia",
      consigna: "Une cada colonizador con su ciudad o su fundador.",
      pares: [
        ["Fenicios", "Gadir (Cádiz), hacia 1100 a. C. (fecha tradicional)"],
        ["Griegos", "Emporion (Ampurias), hacia 575 a. C."],
        ["Cartagineses", "Qart Hadasht (Cartagena), fundada en 227 a. C."],
        ["Amílcar Barca", "Desembarca en 237 a. C. para compensar la pérdida de Sicilia"]
      ]
    },
    orden1: {
      titulo: "Del 218 a. C. al 711",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Roma desembarca en Emporion (218 a. C.)" },
        { t: "Cae Numancia (133 a. C.)" },
        { t: "Fin de las Guerras Cántabras (19 a. C.)" },
        { t: "Edicto de Milán (313)" },
        { t: "Entrada de suevos, vándalos y alanos (409)" },
        { t: "Recaredo se convierte al catolicismo (587)" },
        { t: "Liber Iudiciorum de Recesvinto (654)" },
        { t: "Batalla de Guadalete (711)" }
      ]
    },
    quiz1: {
      titulo: "Test del tema 1",
      preguntas: [
        { q: "¿Qué rasgo caracteriza al Neolítico?", op: ["Agricultura, ganadería y sedentarismo", "Caza y recolección nómadas", "Uso del hierro", "Escritura alfabética"], ok: 0, porque: "El Neolítico es la etapa en que se produce alimento y se vive en aldeas." },
        { q: "¿Qué colonizadores fundaron Emporion?", op: ["Los griegos", "Los fenicios", "Los cartagineses", "Los romanos"], ok: 0, porque: "Emporion (Ampurias) la fundaron foceos griegos, hacia 575 a. C." },
        { q: "La conquista romana de la Península comenzó en…", op: ["218 a. C., con la Segunda Guerra Púnica", "133 a. C., con Numancia", "19 a. C., con las Guerras Cántabras", "409 d. C."], ok: 0, porque: "Escipión desembarca en Emporion en 218 a. C." },
        { q: "¿Qué ciudad celtíbera resistió a Roma hasta 133 a. C.?", op: ["Numancia", "Gadir", "Emporion", "Itálica"], ok: 0, porque: "Numancia cayó en 133 a. C. tras un largo asedio de Escipión Emiliano." },
        { q: "El latín fue importante porque…", op: ["es el origen del castellano y de otras lenguas romances", "lo hablaban solo los soldados", "era el idioma de los celtas", "se prohibió en las ciudades"], ok: 0, porque: "El latín se extendió con la romanización y dio lugar a las lenguas romances." },
        { q: "¿Qué pacto estableció a los visigodos en el sur de la Galia?", op: ["El foedus de 418", "El Edicto de Milán", "El Tratado del Ebro", "El III Concilio de Toledo"], ok: 0, porque: "En 418 Roma pactó con los visigodos y les dio tierras en Aquitania." },
        { q: "¿Qué rey se convirtió al catolicismo en 587?", op: ["Recaredo", "Leovigildo", "Recesvinto", "Wamba"], ok: 0, porque: "Recaredo (586–601) abandonó el arrianismo; el III Concilio de Toledo lo confirmó en 589." },
        { q: "El Liber Iudiciorum fue…", op: ["un código único para godos y romanos, de 654", "un tratado de agricultura", "el pacto de 418", "una crónica de Isidoro"], ok: 0, porque: "Recesvinto lo promulgó en 654." },
        { q: "¿Por qué se llama «electiva» a la monarquía visigoda?", op: ["Porque el rey lo elegían los nobles", "Porque lo elegía el pueblo", "Porque lo elegía el Papa", "Porque era hereditaria"], ok: 0, porque: "Cada sucesión podía provocar un golpe o una guerra civil." },
        { q: "El 711 es la fecha de…", op: ["Guadalete y el fin del reino visigodo", "la conversión de Recaredo", "la fundación de Toledo", "las Guerras Cántabras"], ok: 0, porque: "Tariq derrota a Rodrigo en julio de 711." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["El arte levantino es del Paleolítico y está en cuevas profundas", "El arte cantábrico representa sobre todo animales", "Altamira es un ejemplo de arte cantábrico", "El arte levantino muestra escenas de caza y vida cotidiana"], ok: 0, porque: "El levantino es posterior (Mesolítico/Neolítico) y se pinta en abrigos al aire libre." },
        { q: "¿Cuál es FALSA?", op: ["Los fenicios fundaron Emporion", "Los fenicios fundaron Gadir", "Los griegos fundaron Emporion", "Los cartagineses fundaron Qart Hadasht"], ok: 0, porque: "Emporion fue una colonia griega; los fenicios fundaron Gadir." },
        { q: "¿Cuál es FALSA?", op: ["La conquista romana terminó en 133 a. C. con la caída de Numancia", "Numancia cayó en 133 a. C.", "Las Guerras Cántabras terminaron en 19 a. C.", "La conquista empezó en 218 a. C."], ok: 0, porque: "En 133 a. C. cayó Numancia, pero la conquista acabó en 19 a. C." },
        { q: "¿Cuál es FALSA?", op: ["Recaredo reunió el III Concilio de Toledo en 654", "Recaredo se convirtió al catolicismo en 587", "El III Concilio de Toledo fue en 589", "Recesvinto promulgó el Liber Iudiciorum en 654"], ok: 0, porque: "El III Concilio fue en 589; 654 es el Liber Iudiciorum." },
        { q: "¿Cuál es FALSA?", op: ["La romanización fue igual de intensa en toda la Península", "La romanización fue más intensa en la Bética y el levante", "Se difundió por ciudades, calzadas y ciudadanía", "El latín es origen del castellano"], ok: 0, porque: "Fue desigual: más intensa en el sur y el este." },
        { q: "¿Cuál es FALSA?", op: ["Los visigodos eran católicos antes de Recaredo", "Los visigodos eran arrianos antes de Recaredo", "Recaredo se convirtió en 587", "El III Concilio de Toledo oficializó la conversión"], ok: 0, porque: "Antes de Recaredo eran arrianos; los hispanorromanos eran católicos." },
        { q: "¿Cuál es FALSA?", op: ["La monarquía visigoda era hereditaria y evitaba las luchas por el trono", "La monarquía visigoda era electiva", "Los Concilios de Toledo ayudaban a legislar", "Las sucesiones provocaban conflictos"], ok: 0, porque: "Era electiva, y por eso las luchas fueron constantes." }
      ]
    },
    tarjetas1: {
      titulo: "Tarjetas del tema 1",
      cartas: [
        { a: "Neolítico", b: "Agricultura, ganadería, sedentarismo, piedra pulida (h. 6000 a. C.)" },
        { a: "Atapuerca", b: "Yacimiento de Burgos: Homo antecessor (Gran Dolina) y Sima de los Huesos" },
        { a: "Altamira", b: "Cueva cántabra, arte paleolítico con bisontes policromados" },
        { a: "Gadir", b: "Colonia fenicia (Cádiz), hacia 1100 a. C. (fecha tradicional)" },
        { a: "Emporion", b: "Colonia griega (Ampurias), hacia 575 a. C." },
        { a: "Aníbal y Sagunto", b: "Toma Sagunto en 219 a. C.: empieza la Segunda Guerra Púnica" },
        { a: "218 a. C.", b: "Escipión desembarca en Emporion: empieza la conquista romana" },
        { a: "133 a. C.", b: "Cae Numancia" },
        { a: "19 a. C.", b: "Fin de las Guerras Cántabras: toda la Península es romana" },
        { a: "Romanización", b: "Adopción de latín, derecho, ciudades y costumbres de Roma" },
        { a: "Edicto de Milán", b: "313: tolerancia al cristianismo" },
        { a: "Edicto de Tesalónica", b: "380: el cristianismo, religión oficial (Teodosio)" },
        { a: "409", b: "Suevos, vándalos y alanos entran en la Península" },
        { a: "Vouillé", b: "507: los francos vencen a los visigodos" },
        { a: "Leovigildo", b: "568–586: unifica el reino, vence a los suevos" },
        { a: "Recaredo", b: "586–601: se convierte al catolicismo (587); III Concilio de Toledo (589)" },
        { a: "Liber Iudiciorum", b: "654: Recesvinto, un único código para todo el reino" },
        { a: "Guadalete", b: "711: derrota de Rodrigo ante Tariq" }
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

  // ---- nivel 1
  O("he1", 1, "¿En qué provincia está el yacimiento de Atapuerca?", ["Burgos", "Cantabria", "Almería", "Cádiz"], 0, ["Atapuerca está en Burgos (Gran Dolina y Sima de los Huesos)."]);
  O("he2", 1, "¿Qué cambio define al Neolítico?", ["Se empieza a producir alimentos (agricultura y ganadería)", "Se descubre el fuego", "Aparece la escritura", "Se empieza a usar el hierro"], 0, ["Agricultura y ganadería permiten el sedentarismo."]);
  M("he3", 1, "Clasifica cada tipo de arte rupestre.", [
    C("Cuevas del norte, animales realistas (Altamira)", ["Cantábrico", "Levantino"], 0),
    C("Abrigos del este, escenas de caza y danza", ["Cantábrico", "Levantino"], 1)],
    ["Cantábrico: Paleolítico, cuevas, animales. Levantino: Mesolítico/Neolítico, abrigos, escenas."], "Cantábrico = cuevas del norte; levantino = abrigos del este");
  M("he4", 1, "Empareja cada colonizador con su colonia.", [
    C("Fenicios", ["Gadir", "Emporion", "Qart Hadasht"], 0),
    C("Griegos", ["Gadir", "Emporion", "Qart Hadasht"], 1),
    C("Cartagineses", ["Gadir", "Emporion", "Qart Hadasht"], 2)],
    ["Fenicios: Gadir. Griegos: Emporion. Cartagineses: Qart Hadasht (Cartagena)."], "Fenicios–Gadir, griegos–Emporion, cartagineses–Qart Hadasht");
  T("he5", 1, "Completa: en el 197 a. C. se crearon las provincias Hispania Citerior y Hispania ______.", "Provincia =", ["Ulterior"], ["Citerior (más próxima a Roma) y Ulterior (más lejana)."]);
  O("he6", 1, "¿En qué año desembarcó Roma en la Península para combatir a Aníbal?", ["218 a. C.", "133 a. C.", "19 a. C.", "409 d. C."], 0, ["218 a. C.: Escipión en Emporion."]);
  O("he7", 1, "¿Qué conflicto aprovechó Roma para entrar en la Península?", ["La Segunda Guerra Púnica", "Las Guerras Cántabras", "La Primera Guerra Púnica", "La crisis del siglo III"], 0, ["Roma entró para cortar los recursos de Cartago en la Segunda Guerra Púnica."]);
  T("he8", 1, "Completa: la ciudad celtíbera que resistió hasta el 133 a. C. fue ______.", "Ciudad =", ["Numancia"], ["Numancia cayó ante Escipión Emiliano."]);
  O("he9", 1, "¿Qué calzada unía Mérida con Astorga?", ["La Vía de la Plata", "La Vía Augusta", "La Vía Apia", "El Camino de Santiago"], 0, ["La Vía de la Plata; la Vía Augusta recorría la costa mediterránea."]);
  O("he10", 1, "El Edicto de Milán (313) estableció…", ["Tolerancia al cristianismo", "Religión oficial del Imperio", "Persecución de cristianos", "La división del Imperio"], 0, ["313 = tolerancia; 380 = religión oficial (Teodosio)."]);
  O("he11", 1, "¿Cuál fue la capital del reino visigodo?", ["Toledo", "Córdoba", "Mérida", "Tarragona"], 0, ["Toledo, consolidada con Leovigildo."]);
  O("he12", 1, "¿En qué año se celebró el III Concilio de Toledo?", ["589", "587", "654", "711"], 0, ["589: consagra la conversión de Recaredo (587)."]);
  O("he13", 1, "¿En qué año se promulgó el Liber Iudiciorum?", ["654", "589", "711", "507"], 0, ["654, con Recesvinto."]);
  O("he14", 1, "¿Qué batalla puso fin al reino visigodo?", ["Guadalete", "Vouillé", "Covadonga", "Numancia"], 0, ["Guadalete, 711: derrota de Rodrigo ante Tariq."]);

  // ---- nivel 2
  V("he15", 2, "«Los íberos vivían sobre todo en el interior y el norte.»", false, [
    "Falso: los íberos ocupaban el sur y el levante; los celtas, el norte y el oeste",
    "Verdadero: eran pastores del norte",
    "Verdadero: la Dama de Elche es del norte",
    "Falso: los íberos no tenían escritura"], 0,
    ["Íberos: sur y levante (Dama de Elche). Celtas: norte y oeste. Celtíberos: interior."], "Falso: íberos en sur y levante");
  V("he16", 2, "«Los cartagineses fundaron Emporion.»", false, [
    "Falso: Emporion es una colonia griega",
    "Verdadero: Emporion está en el levante",
    "Verdadero: los cartagineses controlaban el norte",
    "Falso: Emporion es una ciudad romana"], 0,
    ["Emporion = griegos. Cartagineses = Ibiza y Cartagena."], "Falso");
  V("he17", 2, "«La conquista romana terminó con la caída de Numancia en 133 a. C.»", false, [
    "Falso: acabó en 19 a. C. con las Guerras Cántabras",
    "Verdadero: tras Numancia no hubo más guerras",
    "Verdadero: Viriato la completó",
    "Falso: acabó en 218 a. C."], 0,
    ["Numancia (133 a. C.) fue un hito; quedaban el norte (Cántabras 29–19 a. C.) y otras guerras."], "Falso: terminó en 19 a. C.");
  V("he18", 2, "«La romanización fue igual de rápida en toda la Península.»", false, [
    "Falso: fue más rápida en el sur y el este que en el norte",
    "Verdadero: Roma impuso el latín a la vez",
    "Verdadero: las calzadas llegaron a todas partes por igual",
    "Falso: el latín no se extendió"], 0,
    ["Más intensa en la Bética y el levante; más lenta en el norte y la Meseta."], "Falso");
  V("he19", 2, "«Recaredo reunió el III Concilio de Toledo para consagrar la conversión del reino al catolicismo.»", true, [
    "Verdadero: la conversión de 587 se oficializó en 589",
    "Falso: el III Concilio fue de Leovigildo",
    "Falso: fue un concilio arriano",
    "Verdadero: tuvo lugar en 654"], 0,
    ["Conversión en 587, III Concilio en 589."], "Verdadero");
  V("he20", 2, "«El Liber Iudiciorum solo se aplicaba a los visigodos.»", false, [
    "Falso: se aplicaba a todos los habitantes del reino, godos y romanos",
    "Verdadero: los romanos tenían el Breviario de Alarico",
    "Verdadero: era un código germánico",
    "Falso: lo promulgó Leovigildo"], 0,
    ["Fue una ley territorial para todos (654)."], "Falso");
  O("he21", 2, "Ordena cronológicamente (de más antiguo a más reciente): Numancia, Emporion (romanos), Cántabras, Guadalete.",
    ["Emporion → Numancia → Cántabras → Guadalete", "Numancia → Emporion → Cántabras → Guadalete", "Emporion → Cántabras → Numancia → Guadalete", "Guadalete → Cántabras → Numancia → Emporion"], 0,
    ["218 a. C., 133 a. C., 19 a. C., 711."], "Emporion → Numancia → Cántabras → Guadalete");
  O("he22", 2, "Ordena: Vouillé, III Concilio de Toledo, Liber Iudiciorum, Guadalete.",
    ["Vouillé → III Concilio → Liber Iudiciorum → Guadalete", "III Concilio → Vouillé → Liber Iudiciorum → Guadalete", "Vouillé → Liber Iudiciorum → III Concilio → Guadalete", "Liber Iudiciorum → Vouillé → III Concilio → Guadalete"], 0,
    ["507, 589, 654, 711."], "Vouillé → III Concilio → Liber Iudiciorum → Guadalete");
  O("he23", 2, "Ordena: Edicto de Milán, invasión de suevos y alanos, foedus con los visigodos, caída del Imperio de Occidente.",
    ["Milán → invasión → foedus → caída", "Invasión → Milán → foedus → caída", "Milán → foedus → invasión → caída", "Caída → Milán → invasión → foedus"], 0,
    ["313, 409, 418, 476."], "Milán → invasión → foedus → caída");
  M("he24", 2, "Empareja cada rey con su hecho.", [
    C("Leovigildo", ["Se convierte al catolicismo", "Unifica el reino y vence a los suevos", "Promulga el Liber Iudiciorum", "Es derrotado en Guadalete"], 1),
    C("Recaredo", ["Se convierte al catolicismo", "Unifica el reino y vence a los suevos", "Promulga el Liber Iudiciorum", "Es derrotado en Guadalete"], 0),
    C("Recesvinto", ["Se convierte al catolicismo", "Unifica el reino y vence a los suevos", "Promulga el Liber Iudiciorum", "Es derrotado en Guadalete"], 2),
    C("Rodrigo", ["Se convierte al catolicismo", "Unifica el reino y vence a los suevos", "Promulga el Liber Iudiciorum", "Es derrotado en Guadalete"], 3)],
    ["Leovigildo 568–586, Recaredo 586–601, Recesvinto 653–672, Rodrigo 710–711."], "Leovigildo–suevos, Recaredo–catolicismo, Recesvinto–Liber, Rodrigo–Guadalete");
  O("he25", 2, "Los visigodos fueron arrianos hasta…", ["Recaredo (587)", "Leovigildo (568)", "Recesvinto (654)", "Rodrigo (711)"], 0, ["Recaredo abandona el arrianismo en 587."], "Recaredo (587)");
  O("he26", 2, "¿Qué dos provincias creó Roma en 197 a. C.?", ["Citerior y Ulterior", "Bética y Lusitania", "Tarraconense y Bética", "Gallaecia y Cartaginense"], 0, ["197 a. C.: Citerior y Ulterior. Bética y Lusitania llegan con Augusto (h. 27 a. C.)."]);
  O("he27", 2, "¿Qué consecuencia tuvo la crisis del siglo III?", ["Ruralización: la gente se refugió en las villas", "Creció el comercio marítimo", "Se fundaron nuevas ciudades", "Desapareció la nobleza"], 0, ["Inflación y menos comercio llevaron al campo y a las villas."]);
  O("he28", 2, "El Concilio de Toledo es…", ["Una asamblea de obispos y nobles que legislaba", "Un ejército visigodo", "Un código legal", "Un impuesto"], 0, ["Los concilios mezclaban religión y política."]);
  O("he29", 2, "¿Qué fue el foedus de 418?", ["Un pacto de Roma con los visigodos, que se asentaron en Tolosa", "Un tratado con los cartagineses", "Una ley de Recesvinto", "Un edicto de tolerancia"], 0, ["Foedus = pacto; Roma les cede tierras a cambio de defender el Imperio."]);

  // ---- nivel 3
  N.push({ id: "he30", nivel: 3, enunciado: "La conquista romana empezó en 218 a. C. y terminó en 19 a. C. Calcula cuántos años duró.",
    check: { tipo: "num", etiqueta: "Años", valor: 199, unidad: "años" }, pasos: ["De 218 a. C. a 19 a. C.: 218 − 19 = 199 (en a. C. el año menor es el posterior; no hay año 0)."], resultado: "199 años" });
  N.push({ id: "he31", nivel: 3, enunciado: "Entre el Liber Iudiciorum (654) y la batalla de Guadalete (711), ¿cuántos años pasaron?",
    check: { tipo: "num", etiqueta: "Años", valor: 57, unidad: "años" }, pasos: ["711 − 654 = 57."], resultado: "57 años" });
  N.push({ id: "he32", nivel: 3, enunciado: "¿Cuántos años pasaron entre el III Concilio de Toledo (589) y el fin del reino visigodo (711)?",
    check: { tipo: "num", etiqueta: "Años", valor: 122, unidad: "años" }, pasos: ["711 − 589 = 122."], resultado: "122 años" });
  N.push({ id: "he33", nivel: 3, enunciado: "Las Guerras Cántabras fueron entre 29 y 19 a. C.: ¿cuántos años duraron?",
    check: { tipo: "num", etiqueta: "Años", valor: 10, unidad: "años" }, pasos: ["29 − 19 = 10."], resultado: "10 años" });
  O("he34", 3, "¿Cuál es la causa principal de que la monarquía visigoda fuera inestable?",
    ["Ser electiva: cada sucesión abría una disputa entre clanes nobles", "Que los reyes fueran arrianos", "Que Toledo estuviera en el interior", "Que no hubiera leyes escritas"], 0,
    ["Electiva + nobleza fuerte = golpes y guerras civiles."]);
  O("he35", 3, "¿Qué desencadenó directamente la crisis política de 710–711?",
    ["La muerte de Witiza y la disputa por el trono entre Rodrigo y los partidarios de su familia", "La conversión de Recaredo", "El Liber Iudiciorum", "La derrota de Vouillé"], 0,
    ["Muerte de Witiza (710) → Rodrigo elegido → partidarios de Witiza descontentos → Tariq desembarca (711)."]);
  O("he36", 3, "Compara los edictos de 313 y 380: ¿cuál es la diferencia?",
    ["Milán (313) tolera el cristianismo; Tesalónica (380) lo declara religión oficial", "Milán (313) lo declara religión oficial; Tesalónica (380) lo tolera", "Los dos lo prohíben, con distinta dureza", "Los dos son de Recaredo"], 0,
    ["Primero tolerancia (Constantino y Licinio, 313); después religión oficial (Teodosio, 380)."], "Milán tolera; Tesalónica lo hace oficial");
  O("he37", 3, "En el comentario de «Alabanza de España», ¿qué debes decir de Isidoro?",
    ["Que era obispo de Sevilla y exaltaba la unidad del reino, a modo de propaganda", "Que era un rey visigodo", "Que era un historiador romano", "Que escribió el Liber Iudiciorum"], 0,
    ["Isidoro (h. 560–636): obispo, autor de las Etimologías; su texto es un elogio con intención política."]);
  O("he38", 3, "Un mapa muestra el reino visigodo con capital en Toledo y territorios bizantinos en el sureste. ¿De qué época es?",
    ["Mediados del siglo VI (h. 552–625)", "Siglo III", "Siglo I a. C.", "Después de 711"], 0,
    ["Los bizantinos ocuparon el sureste desde 552 hasta que Suintila los expulsó (h. 625)."], "Mediados del siglo VI (h. 552–625)");
  O("he39", 3, "¿Qué NO es una causa de la caída del reino visigodo?",
    ["La leyenda del conde don Julián como causa documentada", "La monarquía electiva", "La sociedad dividida", "La expansión islámica"], 0,
    ["La leyenda no es un hecho histórico documentado."], "La leyenda del conde don Julián");
  O("he40", 3, "Una pregunta de la PAU pide «causas y consecuencias»; ¿cómo la estructuras?",
    ["Causas internas, causas externas, hecho central, consecuencias", "Solo un resumen de hechos", "Una lista de fechas", "Una opinión personal"], 0,
    ["Siempre: causas (internas y externas) → hecho → consecuencias."]);
  R("he41", "Explica la romanización: qué fue, cómo se produjo y qué dejó. (Pregunta tipo PAU)", 9, [
    { t: "Define romanización (adopción de lengua, derecho, ciudades y costumbres romanas)", p: 0.4 },
    { t: "Explica los factores: ejército, ciudades, calzadas, ciudadanía (74 y 212)", p: 0.5 },
    { t: "Distingue el ritmo desigual (más en la Bética y el levante)", p: 0.3 },
    { t: "Cita el legado: latín, derecho, urbanismo, cristianismo", p: 0.5 },
    { t: "Concluye con una valoración", p: 0.3 }],
    ["Define el término.", "Factores y ritmos.", "Legado.", "Conclusión."], "La romanización adoptó la lengua, el derecho y la vida urbana de Roma; fue desigual y dejó latín, derecho, ciudades y cristianismo");
  R("he42", "Explica la monarquía visigoda y el papel de los Concilios de Toledo. (Pregunta tipo PAU)", 9, [
    { t: "Monarquía electiva elegida por la nobleza y sus consecuencias (golpes, inestabilidad)", p: 0.5 },
    { t: "Capital en Toledo y Aula Regia", p: 0.3 },
    { t: "Concilios: obispos y nobles; legislan y confirman reyes", p: 0.4 },
    { t: "Recaredo, 587 y III Concilio, 589: unidad religiosa", p: 0.5 },
    { t: "Poder de la Iglesia y relación con el rey", p: 0.3 }],
    ["Electiva → inestable.", "Concilios.", "Recaredo y 589.", "Iglesia y rey."], "Monarquía electiva y Concilios de Toledo: Iglesia y Estado unidos");
  R("he43", "Explica las causas y consecuencias de la caída del reino visigodo en 711. (Pregunta tipo PAU)", 9, [
    { t: "Causas internas: monarquía electiva y crisis sucesoria, poder de la nobleza, sociedad dividida", p: 0.6 },
    { t: "Causa externa: expansión islámica (Tariq, 711)", p: 0.4 },
    { t: "Hecho: batalla de Guadalete (711)", p: 0.3 },
    { t: "Consecuencias: al-Ándalus y resistencia cristiana en el norte", p: 0.5 },
    { t: "Conclusión: no fue solo una invasión", p: 0.2 }],
    ["Internas + externa + desencadenante.", "Guadalete.", "Consecuencias."], "Debilidad interna e invasión islámica provocaron la caída del reino en 711");
  R("he44", "Compara el legado de Roma y el de los visigodos en la Península. (Pregunta tipo PAU)", 9, [
    { t: "Roma: latín, derecho, ciudades, calzadas, cristianismo", p: 0.5 },
    { t: "Visigodos: unidad religiosa, Concilios, Liber Iudiciorum, ruralización", p: 0.5 },
    { t: "Señala qué hereda el reino visigodo de Roma (derecho, latín, Iglesia)", p: 0.4 },
    { t: "Compara la profundidad del legado", p: 0.3 },
    { t: "Concluye", p: 0.3 }],
    ["Roma.", "Visigodos.", "Lo heredado.", "Conclusión."], "Roma deja la base cultural y los visigodos la hacen suya añadiendo la unidad político-religiosa");
  R("he45", "Comenta la «Alabanza de España» de Isidoro de Sevilla: clasifica el texto, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: autor (Isidoro de Sevilla, obispo), tipo (elogio historiográfico) y finalidad", p: 0.4 },
    { t: "Contexto: reinado de Suintila, unidad territorial y religiosa", p: 0.4 },
    { t: "Ideas: excepcionalidad de España, los godos la merecen, unidad política", p: 0.5 },
    { t: "Relaciona: unificación del reino, Concilios, relación Iglesia–monarquía", p: 0.4 },
    { t: "Concluye: valor como fuente y carácter de propaganda", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Elogio de España que legitima el dominio godo");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Pueblos y colonizadores", ancha: true,
      tabla: { cab: ["Pueblo", "Zona y rasgo", "Fecha clave"], filas: [
        ["Íberos", "sur y levante; escritura propia", "—"],
        ["Celtas", "norte y oeste; castros", "—"],
        ["Celtíberos", "interior; Numancia", "133 a. C."],
        ["Fenicios", "Gadir (Cádiz)", "h. 1100 a. C."],
        ["Griegos", "Emporion (Ampurias)", "h. 575 a. C."],
        ["Cartagineses", "Qart Hadasht (Cartagena)", "227 a. C."]
      ] } },
    { titulo: "La conquista romana", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["218 a. C.", "Escipión desembarca en Emporion"],
        ["206 a. C.", "Ilipa; fundación de Itálica"],
        ["197 a. C.", "Citerior y Ulterior"],
        ["139 a. C.", "Muere Viriato"],
        ["133 a. C.", "Cae Numancia"],
        ["29–19 a. C.", "Guerras Cántabras"]
      ] } },
    { titulo: "Reino visigodo de Toledo", ancha: true,
      tabla: { cab: ["Rey / fecha", "Hecho"], filas: [
        ["507", "Vouillé"],
        ["Leovigildo, 568–586", "Unifica el reino"],
        ["Recaredo, 587 y 589", "Conversión; III Concilio de Toledo"],
        ["Recesvinto, 654", "Liber Iudiciorum"],
        ["Rodrigo, 711", "Guadalete: fin del reino"]
      ] } },
    { titulo: "Por qué cae el reino visigodo",
      pasos: ["Monarquía electiva: cada sucesión, una crisis.", "Nobleza y Iglesia poderosas; rey débil.", "Sociedad dividida: siervos y judíos.", "Muere Witiza (710); disputa por el trono.", "Tariq desembarca (711): Guadalete."],
      nota: "Causas internas + causa externa + desencadenante." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "La conquista romana terminó en 133 a. C. (Numancia)", bien: "Terminó en 19 a. C. (Cántabras)", por: "Numancia es un hito, no el final." },
        { mal: "Recaredo convocó el concilio de 654", bien: "III Concilio de Toledo = 589; Liber Iudiciorum = 654", por: "Dos fechas distintas." },
        { mal: "Emporion es fenicia", bien: "Es griega; los fenicios fundaron Gadir", por: "Cada colonizador, su colonia." }
      ] }
  ];

  B.registrar("historia_esp", "t1", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.hesp1a.secciones,
    nuevas: B.parte.hesp1a.nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
