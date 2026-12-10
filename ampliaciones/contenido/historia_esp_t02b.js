/* ============================================================
   Historia de España · ampliaciones · Tema 2 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta y todas las fechas se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t2.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;

  var resumen = [
    "De <b>711 a 1474</b>, Al-Ándalus pasa de emirato a califato (929), taifas, imperios norteafricanos y, al final, solo el reino nazarí de Granada (1238–1492).",
    "En el norte nacen Asturias-León, Navarra, Castilla, Aragón y los condados catalanes; su avance hacia el sur (Toledo 1085, <b>Las Navas 1212</b>, Sevilla 1248) se apoya en la repoblación: presura, concejos, órdenes militares y repartimientos.",
    "Los reinos cristianos son <b>señoriales y estamentales</b>; las Cortes limitan al rey, sobre todo en la Corona de Aragón (pactismo).",
    "La <b>crisis del siglo XIV</b> (peste de 1348, guerra civil, Trastámara con Montiel 1369) y el <b>Compromiso de Caspe (1412)</b> preparan la unión dinástica del siglo XV."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "711 – 1474 · Al-Ándalus y los reinos cristianos",
    autores: [
      { n: "Abderramán I", f: "756–788", l: "Emir independiente de Córdoba" },
      { n: "Abderramán III", f: "912–961", l: "Califa desde 929" },
      { n: "Alfonso VI", f: "1065–1109", l: "Toma Toledo (1085)" },
      { n: "Fernando III", f: "1217–1252", l: "Córdoba 1236 · Sevilla 1248" },
      { n: "Jaime I", f: "1213–1276", l: "Mallorca 1229 · Valencia 1238" }
    ],
    obras: ["Siete Partidas (Alfonso X)", "Privilegio General (1283)"],
    bloques: [
      { t: "Al-Ándalus: etapas", frases: ["Emirato dependiente (711) e independiente (756).", "Califato (929) y crisis: 1031.", "Taifas, almorávides (1086), almohades (1172), nazarí (1238)."], tabla: { cab: ["Fecha", "Hecho"], filas: [["711", "Guadalete"], ["756", "Abderramán I, emir"], ["929", "Califato de Córdoba"], ["1031", "Fin del califato"]] } },
      { t: "Economía y cultura andalusí", frases: ["Regadío, ciudades y comercio.", "Sociedad plural: muladíes, mozárabes, judíos.", "Mezquita de Córdoba, Averroes, Maimónides."] },
      { t: "Núcleos cristianos", frases: ["Asturias (Covadonga, 722), luego León.", "Navarra, Aragón y Castilla; en 1035 nacen Castilla y Aragón como reinos.", "Condados catalanes: Marca Hispánica."] },
      { t: "Reconquista y repoblación", frases: ["Toledo (1085), Las Navas (1212), Sevilla (1248).", "Presura, concejos, órdenes militares, repartimientos."], tabla: { cab: ["Fecha", "Hecho"], filas: [["722", "Covadonga"], ["1085", "Toledo"], ["1212", "Las Navas de Tolosa"], ["1248", "Sevilla"]] } },
      { t: "Sociedad y poder", frases: ["Sociedad estamental y señorial.", "Cortes: León, 1188.", "Castilla, monarquía más autoritaria; Aragón, pactismo."], tabla: { cab: ["Castilla", "Aragón"], filas: [["Rey con más poder", "Pacto rey–reino"], ["Cortes para impuestos", "Cortes, Justicia Mayor"]] } },
      { t: "Crisis y expansión", frases: ["Peste negra (1348) y guerra civil: Montiel (1369).", "Mediterráneo: Sicilia 1282, Nápoles 1442.", "Caspe (1412): Trastámara en Aragón."], tabla: { cab: ["Fecha", "Hecho"], filas: [["1348", "Peste negra"], ["1369", "Montiel: Trastámara"], ["1412", "Compromiso de Caspe"], ["1474", "Isabel, reina de Castilla"]] } }
    ],
    resumen: [
      "Al-Ándalus se debilita (taifas, 1031) y los reinos cristianos avanzan: <b>Toledo 1085, Las Navas 1212, Sevilla 1248</b>; solo queda Granada.",
      "Cada avance se repuebla: pequeña propiedad en el norte, latifundios y señoríos en el sur.",
      "Los reinos son estamentales; la Corona de Aragón es pactista y Castilla más autoritaria.",
      "La crisis del siglo XIV lleva a los Trastámara a Castilla (<b>1369</b>) y Aragón (<b>1412</b>)."
    ],
    conecta: [
      { con: "Tema 1 (hasta 711):", rel: "Guadalete es el punto de partida de Al-Ándalus." },
      { con: "Tema 3 (Reyes Católicos):", rel: "1474 e Isabel; 1492 y la conquista de Granada." }
    ],
    claves: [
      ["Taifas", "Reinos musulmanes pequeños que surgen al hundirse el califato"],
      ["Parias", "Tributos que pagaban los reinos musulmanes a los cristianos"],
      ["Mozárabes / mudéjares", "Cristianos en tierra musulmana / musulmanes en tierra cristiana"],
      ["Presura", "Ocupación libre de tierras vacías en el Duero"],
      ["Fuero", "Privilegios que el rey da a una villa para poblarla"],
      ["Estamentos", "Grupos por nacimiento: nobleza, clero y estado llano"],
      ["Señorío jurisdiccional", "El señor ejerce la justicia y cobra impuestos"],
      ["Cortes", "Asamblea de estamentos convocada por el rey"],
      ["Pactismo", "El rey gobierna pactando con cada reino de la Corona de Aragón"]
    ],
    cita: { txt: "Juro que no haré guerra ni paz ni tratado sin el consejo de los obispos, nobles y hombres buenos por cuyo consejo debo guiarme.", autor: "Alfonso IX de León", obra: "Cortes de León, 1188 (fragmento adaptado)" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    etapas_and: {
      titulo: "¿Qué etapa de Al-Ándalus es?",
      consigna: "Toca una frase y después la etapa a la que corresponde.",
      categorias: ["Emirato y califato", "Taifas", "Almorávides y almohades", "Reino nazarí"],
      items: [
        { t: "Abderramán III se proclama califa en 929", c: 0 },
        { t: "Abderramán I se independiza de Bagdad (756)", c: 0 },
        { t: "Reinos pequeños que pagan parias a Castilla", c: 1 },
        { t: "Reino de Sevilla, Badajoz o Zaragoza tras 1031", c: 1 },
        { t: "Imperio bereber vencido en Las Navas de Tolosa (1212)", c: 2 },
        { t: "Vencen en Sagrajas (1086) tras la toma de Toledo", c: 2 },
        { t: "Construye la Alhambra y cae en 1492", c: 3 },
        { t: "Fundado por Muhammad I; vasallo de Castilla", c: 3 }
      ]
    },
    nucleos: {
      titulo: "¿De qué núcleo cristiano se trata?",
      consigna: "Toca cada frase y después el núcleo al que corresponde.",
      categorias: ["Asturias-León", "Navarra", "Castilla", "Aragón y Cataluña"],
      items: [
        { t: "Pelayo y Covadonga (722)", c: 0 },
        { t: "En 910 la capital se traslada a León", c: 0 },
        { t: "Iñigo Arista, rey de Pamplona (824)", c: 1 },
        { t: "Sancho III el Mayor (1004–1035)", c: 1 },
        { t: "Condado de castillos fronterizo, dependiente de León", c: 2 },
        { t: "Fernán González lo hace casi independiente", c: 2 },
        { t: "Marca Hispánica carolingia (Barcelona, 801)", c: 3 },
        { t: "Alfonso I el Batallador toma Zaragoza (1118)", c: 3 }
      ]
    },
    estamentos: {
      titulo: "Nobleza, clero o estado llano",
      consigna: "Toca una frase y después el estamento al que se refiere.",
      categorias: ["Nobleza", "Clero", "Estado llano"],
      items: [
        { t: "Pelea y aconseja al rey; infanzones e hidalgos", c: 0 },
        { t: "Ricoshombres con grandes señoríos", c: 0 },
        { t: "Cobra el diezmo y tiene tribunales propios", c: 1 },
        { t: "Obispos y abades", c: 1 },
        { t: "Campesinos, artesanos y burgueses", c: 2 },
        { t: "Paga los impuestos directos", c: 2 },
        { t: "Mudéjares y judíos de las ciudades", c: 2 }
      ]
    },
    repoblacion_pares: {
      titulo: "Modelo de repoblación y rasgo",
      consigna: "Une cada modelo con su rasgo.",
      pares: [
        ["Presura", "Campesinos libres ocupan tierra vacía en el Duero"],
        ["Concejos y fueros", "Villas con privilegios y milicia propia entre el Duero y el Tajo"],
        ["Órdenes militares", "Calatrava, Santiago y Alcántara defienden y pueblan La Mancha y Extremadura"],
        ["Repartimientos", "Reparto de tierras en el Guadalquivir y Valencia entre nobles, Iglesia y colonos"]
      ]
    },
    orden2: {
      titulo: "Del 722 al 1248",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Covadonga (722)" },
        { t: "Abderramán III se proclama califa (929)" },
        { t: "Alfonso VI toma Toledo (1085)" },
        { t: "Las Navas de Tolosa (1212)" },
        { t: "Fernando III conquista Sevilla (1248)" }
      ]
    },
    orden_crisis: {
      titulo: "La crisis, de 1348 a 1474",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Peste negra (1348)" },
        { t: "Montiel: Enrique de Trastámara vence a Pedro I (1369)" },
        { t: "Pogromos contra los judíos (1391)" },
        { t: "Compromiso de Caspe (1412)" },
        { t: "Isabel es proclamada reina de Castilla (1474)" }
      ]
    },
    orden_caspe: {
      titulo: "La Corona de Aragón y el Mediterráneo",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Jaime I conquista Mallorca (1229)" },
        { t: "Jaime I conquista Valencia (1238)" },
        { t: "Pedro III en Sicilia (1282)" },
        { t: "Jaime II conquista Cerdeña (1323)" },
        { t: "Compromiso de Caspe (1412)" },
        { t: "Alfonso V conquista Nápoles (1442)" }
      ]
    },
    quiz_aragon: {
      titulo: "Test: la Corona de Aragón",
      preguntas: [
        { q: "¿Quién fue elegido rey de Aragón en el Compromiso de Caspe (1412)?", op: ["Fernando de Antequera, de la dinastía Trastámara", "Jaime de Urgel", "Alfonso V", "Pedro IV"], ok: 0, porque: "Los nueve compromisarios eligieron a Fernando de Antequera (Fernando I de Aragón)." },
        { q: "¿Qué rey conquistó Mallorca (1229) y Valencia (1238)?", op: ["Jaime I", "Pedro III", "Jaime II", "Alfonso V"], ok: 0, porque: "Jaime I «el Conquistador» (1213–1276)." },
        { q: "¿Qué reino conquistó Alfonso V el Magnánimo en 1442?", op: ["Nápoles", "Sicilia", "Cerdeña", "Mallorca"], ok: 0, porque: "Sicilia es de 1282 (Pedro III) y Cerdeña de 1323 (Jaime II)." },
        { q: "El Privilegio General (1283) fue concedido por…", op: ["Pedro III", "Jaime I", "Alfonso V", "Pedro IV"], ok: 0, porque: "Pedro III tuvo que conceder garantías a nobles y ciudades." },
        { q: "El pactismo significa que…", op: ["el rey gobierna pactando con las Cortes y fueros de cada reino", "el rey es absoluto", "no hay Cortes", "el rey es elegido por el Papa"], ok: 0, porque: "Es el rasgo de la Corona de Aragón." }
      ]
    },
    quiz2: {
      titulo: "Test del tema 2",
      preguntas: [
        { q: "¿Quién proclamó el califato de Córdoba?", op: ["Abderramán III, en 929", "Abderramán I, en 756", "Almanzor, en 1002", "Muhammad I, en 1238"], ok: 0, porque: "Abderramán I fundó el emirato independiente; Abderramán III, el califato." },
        { q: "¿Cuál fue la consecuencia de la caída del califato en 1031?", op: ["La formación de los reinos de taifas", "La llegada de los almohades", "El nacimiento del reino nazarí", "La conquista de Sevilla"], ok: 0, porque: "El califato se hundió en una guerra civil y se partió en taifas." },
        { q: "Los mozárabes eran…", op: ["cristianos que vivían en territorio musulmán", "musulmanes en territorio cristiano", "judíos de Toledo", "bereberes del norte de África"], ok: 0, porque: "Los musulmanes bajo dominio cristiano eran mudéjares." },
        { q: "¿Qué batalla abrió a los cristianos el valle del Guadalquivir?", op: ["Las Navas de Tolosa (1212)", "Covadonga (722)", "Sagrajas (1086)", "Guadalete (711)"], ok: 0, porque: "Tras la victoria sobre los almohades, Fernando III tomó Córdoba y Sevilla." },
        { q: "La presura fue…", op: ["la ocupación libre de tierras vacías del Duero por campesinos libres", "el reparto de tierras en el Guadalquivir", "un tributo a los musulmanes", "una orden militar"], ok: 0, porque: "Los repartimientos son del siglo XIII." },
        { q: "¿Qué orden militar fue fundada en 1158?", op: ["Calatrava", "Santiago", "Alcántara", "El Temple"], ok: 0, porque: "Calatrava, 1158; Santiago, 1170; Alcántara, 1176." },
        { q: "¿Qué es un señorío jurisdiccional?", op: ["Aquel en el que el señor ejerce la justicia y cobra impuestos", "Uno que solo posee tierras", "Una ciudad libre", "Un tipo de tributo"], ok: 0, porque: "El territorial es de propiedad; el jurisdiccional añade poder político." },
        { q: "¿Qué institución limita al rey de Aragón en el siglo XIII?", op: ["El Justicia Mayor y las Cortes", "La Inquisición", "El Consejo de Castilla", "Los corregidores"], ok: 0, porque: "El pactismo se apoya en Cortes, fueros y privilegios." },
        { q: "Pedro I fue vencido y muerto en…", op: ["Montiel (1369)", "Caspe (1412)", "Las Navas (1212)", "Épila (1348)"], ok: 0, porque: "En Montiel Enrique de Trastámara venció a su hermanastro." },
        { q: "¿Cuándo llegó la peste negra a la Península?", op: ["1348", "1212", "1412", "1474"], ok: 0, porque: "La gran epidemia de peste negra es de 1348." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["Los almorávides fueron derrotados en Las Navas de Tolosa", "Los almohades fueron derrotados en Las Navas de Tolosa", "Las Navas fueron en 1212", "En Las Navas lucharon Castilla, Aragón y Navarra"], ok: 0, porque: "Los vencidos fueron los almohades; los almorávides llegaron en 1086." },
        { q: "¿Cuál es FALSA?", op: ["Las Navas de Tolosa puso fin a la Reconquista", "Las Navas abrió el camino de Andalucía", "Granada resistió hasta 1492", "Fernando III conquistó Sevilla en 1248"], ok: 0, porque: "Tras Las Navas aún quedaba el reino nazarí." },
        { q: "¿Cuál es FALSA?", op: ["Abderramán I proclamó el califato en 929", "Abderramán I fundó el emirato independiente en 756", "Abderramán III proclamó el califato en 929", "El califato terminó en 1031"], ok: 0, porque: "El califato lo proclamó Abderramán III." },
        { q: "¿Cuál es FALSA?", op: ["Los mudéjares eran cristianos que vivían en Al-Ándalus", "Los mozárabes eran cristianos en Al-Ándalus", "Los mudéjares eran musulmanes bajo dominio cristiano", "Los muladíes eran convertidos al islam"], ok: 0, porque: "Mozárabes y mudéjares se confunden mucho." },
        { q: "¿Cuál es FALSA?", op: ["El Compromiso de Caspe eligió rey a Jaime de Urgel", "El Compromiso de Caspe es de 1412", "Eligió a Fernando de Antequera", "Fue un ejemplo de pactismo"], ok: 0, porque: "Eligió a Fernando de Antequera (Trastámara)." },
        { q: "¿Cuál es FALSA?", op: ["Alfonso X ganó Sevilla en 1248", "Fernando III ganó Sevilla en 1248", "Jaime I ganó Valencia en 1238", "Alfonso VI ganó Toledo en 1085"], ok: 0, porque: "Sevilla la tomó Fernando III, padre de Alfonso X." }
      ]
    },
    tarjetas2: {
      titulo: "Tarjetas del tema 2",
      cartas: [
        { a: "711", b: "Guadalete: empieza Al-Ándalus" },
        { a: "722", b: "Covadonga: inicio simbólico de la resistencia (reino de Asturias)" },
        { a: "756", b: "Abderramán I: emirato independiente de Córdoba" },
        { a: "929", b: "Abderramán III: califato de Córdoba" },
        { a: "1031", b: "Fin del califato: primeras taifas" },
        { a: "1085", b: "Alfonso VI toma Toledo" },
        { a: "1086", b: "Sagrajas: llegan los almorávides" },
        { a: "1172", b: "Los almohades controlan Al-Ándalus" },
        { a: "1212", b: "Las Navas de Tolosa: derrota almohade" },
        { a: "1229 y 1238", b: "Jaime I conquista Mallorca y Valencia" },
        { a: "1236 y 1248", b: "Fernando III conquista Córdoba y Sevilla" },
        { a: "1238", b: "Muhammad I funda el reino nazarí de Granada" },
        { a: "Taifas", b: "Reinos musulmanes pequeños que pagan parias" },
        { a: "Presura", b: "Ocupación libre de tierra vacía en el Duero" },
        { a: "Repartimiento", b: "Reparto de tierras tras la conquista (siglo XIII)" },
        { a: "Estamentos", b: "Nobleza, clero y estado llano" },
        { a: "1188", b: "Cortes de León: primeras con representantes de ciudades" },
        { a: "Pactismo", b: "Rey y reinos pactan (Aragón): Privilegio General (1283)" },
        { a: "1348", b: "Peste negra" },
        { a: "1369", b: "Montiel: Enrique II inaugura los Trastámara en Castilla" },
        { a: "1412", b: "Compromiso de Caspe: Fernando de Antequera, rey de Aragón" },
        { a: "1474", b: "Muere Enrique IV; Isabel, proclamada reina" }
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
  function NUM(id, nv, enun, valor, pasos) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "num", etiqueta: "Años", valor: valor, unidad: "años" }, pasos: pasos, resultado: valor + " años" });
  }

  // ---- nivel 1
  O("hm1", 1, "¿Cuál fue la capital de Al-Ándalus desde el siglo VIII hasta el califato?", ["Córdoba", "Granada", "Toledo", "Sevilla"], 0, ["Hacia el 716 la capital pasó de Sevilla a Córdoba."]);
  O("hm2", 1, "¿Quién proclamó el califato de Córdoba en 929?", ["Abderramán III", "Abderramán I", "Almanzor", "Muhammad I"], 0, ["Abderramán I funda el emirato independiente (756); Abderramán III el califato (929)."]);
  V("hm3", 1, "Los reinos de taifas eran militarmente muy fuertes.", false, ["Eran débiles, por eso pagaban parias", "Eran fuertes y cobraban parias", "Eran un solo reino unido", "No existieron"], 0, ["Se formaron al hundirse el califato (1031) y eran pequeños y débiles."], "Falso: eran débiles y pagaban parias");
  M("hm4", 1, "Empareja cada etapa con su año de inicio.", [
    C("Emirato independiente", ["756", "929", "1031", "1238"], 0),
    C("Califato de Córdoba", ["756", "929", "1031", "1238"], 1),
    C("Primeras taifas", ["756", "929", "1031", "1238"], 2),
    C("Reino nazarí", ["756", "929", "1031", "1238"], 3)],
    ["Emirato independiente 756, califato 929, taifas 1031, nazarí 1238."], "756, 929, 1031 y 1238");
  T("hm5", 1, "¿Cómo se llamaba a los cristianos que vivían en Al-Ándalus conservando su religión?", "Término", ["mozárabes", "mozárabe"], ["Mozárabes = cristianos bajo dominio musulmán. Los mudéjares son lo contrario."]);
  O("hm6", 1, "¿Qué eran los muladíes?", ["Hispanovisigodos convertidos al islam", "Cristianos que mantenían su fe", "Musulmanes bajo dominio cristiano", "Judíos de Córdoba"], 0, ["Muladíes = convertidos al islam, mayoritarios con el tiempo."]);
  O("hm7", 1, "La batalla de Covadonga (722) se considera el inicio de…", ["La resistencia cristiana y el reino de Asturias", "El califato de Córdoba", "Las taifas", "La Corona de Aragón"], 0, ["Covadonga: Pelayo, inicio simbólico de la Reconquista."]);
  T("hm8", 1, "¿En qué año fue la batalla de Las Navas de Tolosa?", "Año", ["1212"], ["Las Navas: 16 de julio de 1212."]);
  O("hm9", 1, "¿Qué fue la presura?", ["Ocupación libre de tierras vacías por campesinos", "Un impuesto sobre la lana", "Una orden militar", "Un reparto de tierras entre nobles"], 0, ["Presura (aprisio en Cataluña): siglos VIII–X, valle del Duero."]);
  O("hm10", 1, "¿Cuáles eran los estamentos privilegiados?", ["Nobleza y clero", "Burguesía y campesinado", "Nobleza y burguesía", "Clero y artesanos"], 0, ["Privilegiados: nobleza y clero. Estado llano: el resto."]);
  O("hm11", 1, "¿Cuál fue la capital del reino nazarí?", ["Granada", "Córdoba", "Sevilla", "Zaragoza"], 0, ["Muhammad I fundó el reino en Granada (1238)."]);
  O("hm12", 1, "El pactismo es un rasgo de…", ["La Corona de Aragón", "La Corona de Castilla", "El califato de Córdoba", "El reino visigodo"], 0, ["Aragón: pacto del rey con las Cortes y fueros de cada reino."]);
  O("hm13", 1, "El Compromiso de Caspe (1412) eligió rey a…", ["Fernando de Antequera", "Jaime de Urgel", "Pedro IV", "Alfonso V"], 0, ["Nueve compromisarios eligieron a Fernando de Antequera (Trastámara)."]);
  V("hm14", 1, "La peste negra llegó a la Península en 1348.", true, ["Fue la gran mortandad del siglo XIV", "Fue en 1212", "Fue en 1412", "No llegó a la Península"], 0, ["1348: la peste negra, con gran despoblación."], "Verdadero: peste negra, 1348");

  // ---- nivel 2
  O("hm15", 2, "¿Por qué llegaron los almorávides a la Península?", ["Las taifas los llamaron tras la caída de Toledo (1085)", "Los invitó Abderramán I", "Los trajo Fernando III", "Los llamó el califa de Bagdad"], 0, ["Tras Toledo (1085) las taifas pidieron ayuda; vencieron en Sagrajas (1086)."]);
  M("hm16", 2, "Empareja cada personaje con su hecho.", [
    C("Abderramán I", ["Emirato independiente (756)", "Toma Toledo (1085)", "Toma Sevilla (1248)", "Conquista Mallorca (1229)"], 0),
    C("Alfonso VI", ["Emirato independiente (756)", "Toma Toledo (1085)", "Toma Sevilla (1248)", "Conquista Mallorca (1229)"], 1),
    C("Fernando III", ["Emirato independiente (756)", "Toma Toledo (1085)", "Toma Sevilla (1248)", "Conquista Mallorca (1229)"], 2),
    C("Jaime I", ["Emirato independiente (756)", "Toma Toledo (1085)", "Toma Sevilla (1248)", "Conquista Mallorca (1229)"], 3)],
    ["756 Abderramán I; 1085 Alfonso VI; 1248 Fernando III; 1229 Jaime I."], "Abderramán I–756; Alfonso VI–Toledo; Fernando III–Sevilla; Jaime I–Mallorca");
  O("hm17", 2, "Ordena las etapas de Al-Ándalus.", [
    "Califato → taifas → almorávides → almohades → nazarí",
    "Taifas → califato → almorávides → almohades → nazarí",
    "Califato → almorávides → taifas → almohades → nazarí",
    "Califato → taifas → almohades → almorávides → nazarí"], 0,
    ["929, 1031, 1086, 1172, 1238."], "Califato → taifas → almorávides → almohades → nazarí");
  O("hm18", 2, "Ordena: Covadonga, Toma de Toledo, Las Navas, Sevilla.", [
    "Covadonga → Toledo → Las Navas → Sevilla",
    "Toledo → Covadonga → Las Navas → Sevilla",
    "Covadonga → Las Navas → Toledo → Sevilla",
    "Covadonga → Toledo → Sevilla → Las Navas"], 0,
    ["722, 1085, 1212, 1248."], "Covadonga → Toledo → Las Navas → Sevilla");
  V("hm19", 2, "En Las Navas de Tolosa solo participó el ejército de Castilla.", false, ["Participaron también Aragón y Navarra", "Solo Castilla, con ayuda de Portugal", "Los ejércitos cristianos perdieron", "Se luchó contra los almorávides"], 0, ["Alfonso VIII (Castilla), Pedro II (Aragón) y Sancho VII (Navarra)."], "Falso: también Aragón y Navarra");
  O("hm20", 2, "En un señorío jurisdiccional, el señor…", ["Ejerce justicia y cobra impuestos en su territorio", "Solo posee tierras", "Es elegido por los campesinos", "No depende del rey"], 0, ["El jurisdiccional añade poderes políticos al territorial."]);
  O("hm21", 2, "El Privilegio General de Aragón (1283) lo concedió…", ["Pedro III", "Jaime I", "Alfonso III", "Pedro IV"], 0, ["1283: Pedro III; los Privilegios de la Unión (1287), Alfonso III."]);
  O("hm22", 2, "Un fuero era…", ["Un conjunto de privilegios que el rey daba a una villa para poblarla", "Un impuesto", "Una orden militar", "Un tipo de señorío"], 0, ["Fuero: justicia propia, tierras y exenciones a cambio de defender la frontera."]);
  O("hm23", 2, "¿De qué reino dependía el condado de Castilla antes de ser reino?", ["De León", "De Navarra", "De Aragón", "De Asturias-Galicia"], 0, ["Condado fronterizo de castillos que dependía de León."]);
  V("hm24", 2, "Los mudéjares eran cristianos que vivían en Al-Ándalus.", false, ["Eran musulmanes que vivían en reinos cristianos", "Eran judíos", "Eran bereberes", "Eran visigodos"], 0, ["Mozárabes = cristianos en tierra musulmana; mudéjares = lo contrario."], "Falso: eran musulmanes bajo dominio cristiano");
  O("hm25", 2, "¿Quién conquistó Sicilia en 1282?", ["Pedro III", "Jaime I", "Jaime II", "Alfonso V"], 0, ["1282: Pedro III; Cerdeña 1323 (Jaime II); Nápoles 1442 (Alfonso V)."]);
  O("hm26", 2, "¿Cuál NO es una orden militar de la Reconquista?", ["Cluny", "Calatrava", "Santiago", "Alcántara"], 0, ["Cluny es un monasterio benedictino, no una orden militar."], "Cluny");
  O("hm27", 2, "El Honrado Concejo de la Mesta (1273) fue creado por…", ["Alfonso X", "Fernando III", "Jaime I", "Alfonso XI"], 0, ["Alfonso X (1252–1284) organizó a los ganaderos trashumantes."]);
  O("hm28", 2, "¿Quién ganó la guerra civil castellana (1366–1369)?", ["Enrique de Trastámara", "Pedro I", "Juan II", "Enrique IV"], 0, ["Montiel (1369): muere Pedro I y reina Enrique II."]);
  V("hm29", 2, "Los judíos del reino pagaban sus impuestos directamente al rey.", true, ["Eran del rey, que los protegía a cambio de tributos", "Estaban exentos", "Pagaban a la Inquisición", "Pagaban a los nobles"], 0, ["Las aljamas pagaban al rey, que las protegía."], "Verdadero");

  // ---- nivel 3
  NUM("hm30", 3, "El califato de Córdoba se proclamó en 929 y se abolió en 1031. Calcula cuántos años duró.", 102, ["1031 − 929 = 102."]);
  NUM("hm31", 3, "Desde Guadalete (711) hasta la conquista de Granada (1492), ¿cuántos años pasaron?", 781, ["1492 − 711 = 781: casi ocho siglos."]);
  NUM("hm32", 3, "¿Cuántos años pasaron entre Covadonga (722) y la toma de Toledo (1085)?", 363, ["1085 − 722 = 363."]);
  NUM("hm33", 3, "¿Cuántos años pasaron entre Las Navas de Tolosa (1212) y la conquista de Sevilla (1248)?", 36, ["1248 − 1212 = 36."]);
  NUM("hm34", 3, "¿Cuántos años pasaron entre la peste negra (1348) y el Compromiso de Caspe (1412)?", 64, ["1412 − 1348 = 64."]);
  NUM("hm35", 3, "Entre el Compromiso de Caspe (1412) y la proclamación de Isabel (1474), ¿cuántos años pasaron?", 62, ["1474 − 1412 = 62."]);
  O("hm36", 3, "¿Por qué Las Navas de Tolosa fue decisiva?", ["Hundió el poder almohade y abrió el Guadalquivir a Castilla", "Acabó con la Reconquista", "Unió Castilla y Aragón", "Derrotó a los almorávides"], 0, ["Tras 1212 cayeron Córdoba (1236) y Sevilla (1248)."]);
  O("hm37", 3, "¿Por qué la Corona de Aragón se considera una confederación?", ["Cada reino tenía sus propias leyes y Cortes, unidos por el rey", "Tenía un solo parlamento", "El rey era absoluto", "Solo tenía un reino"], 0, ["Aragón, Cataluña y Valencia, cada uno con sus instituciones."]);
  O("hm38", 3, "Un mapa muestra Toledo en manos cristianas y Andalucía y Murcia musulmanas. ¿De qué época es?", ["Entre 1085 y 1212", "Hacia 800", "Hacia 1250", "Hacia 1480"], 0, ["Después de 1085 y antes de las conquistas de Fernando III."], "Entre 1085 y 1212");
  O("hm39", 3, "Una gráfica de población cae bruscamente a mediados del siglo XIV. ¿Qué lo explica?", ["La peste negra (1348)", "La conquista de Granada", "Las Navas", "Los Reyes Católicos"], 0, ["La peste de 1348 provocó una mortandad enorme."]);
  O("hm40", 3, "Al comentar el juramento de Alfonso IX (Cortes de León, 1188), ¿cómo clasificas el texto?", ["Fuente primaria, jurídico-política: un juramento del rey", "Fuente secundaria, historiográfica", "Texto literario", "Crónica de un cronista musulmán"], 0, ["Es una fuente primaria, jurídica y pública."]);
  O("hm41", 3, "¿Qué idea del texto de 1188 muestra una limitación del poder del rey?", ["No hará guerra ni paz sin el consejo de obispos, nobles y hombres buenos", "Que es rey de León", "Que reina en nombre de Dios", "Que el reino es hereditario"], 0, ["Se compromete a consultar a los estamentos."]);
  O("hm42", 3, "¿Qué NO es una consecuencia de Las Navas de Tolosa?", ["La conquista de Granada", "La conquista de Córdoba", "La crisis almohade", "La conquista de Sevilla"], 0, ["Granada cayó en 1492; las otras sí son consecuencia (1236, 1248)."], "La conquista de Granada");
  O("hm43", 3, "Compara presura y repartimientos: ¿cuál es la diferencia?", ["La presura creó pequeños propietarios y los repartimientos latifundios", "Son lo mismo", "La presura fue en Andalucía y los repartimientos en el Duero", "Los repartimientos fueron anteriores"], 0, ["Presura (siglos VIII–X, Duero) frente a repartimientos (siglo XIII, Guadalquivir)."]);
  R("hm44", "Explica las etapas políticas de Al-Ándalus. (Pregunta tipo PAU)", 9, [
    { t: "Emirato dependiente (711) e independiente (756, Abderramán I)", p: 0.4 },
    { t: "Califato de Córdoba (929, Abderramán III) y su esplendor", p: 0.5 },
    { t: "Fin del califato (1031) y taifas; parias", p: 0.4 },
    { t: "Almorávides (1086), almohades (1172) y nazarí (1238–1492)", p: 0.5 },
    { t: "Conclusión: alternancia unidad/fragmentación", p: 0.2 }],
    ["Orden cronológico.", "Fechas.", "Conclusión."], "Emirato, califato, taifas, almorávides, almohades y reino nazarí");
  R("hm45", "Explica la Reconquista y los modelos de repoblación. (Pregunta tipo PAU)", 9, [
    { t: "Fases: Duero, Tajo (Toledo, 1085), Guadalquivir (Las Navas, 1212; Sevilla, 1248) y Granada", p: 0.6 },
    { t: "Las Navas de Tolosa: coalición, almohades, consecuencias", p: 0.4 },
    { t: "Presura y concejos con fueros", p: 0.4 },
    { t: "Órdenes militares y repartimientos", p: 0.4 },
    { t: "Consecuencias: señoríos y latifundios", p: 0.2 }],
    ["Fases.", "Navas.", "Modelos.", "Consecuencias."], "Cuatro fases y cuatro modelos de repoblación");
  R("hm46", "Compara la Corona de Castilla y la Corona de Aragón. (Pregunta tipo PAU)", 9, [
    { t: "Castilla: monarquía más autoritaria, Cortes para impuestos", p: 0.5 },
    { t: "Aragón: pactismo, Cortes separadas, fueros", p: 0.5 },
    { t: "Instituciones: Justicia Mayor, Privilegio General (1283)", p: 0.4 },
    { t: "Expansión: Castilla al sur, Aragón al Mediterráneo", p: 0.4 },
    { t: "Conclusión", p: 0.2 }],
    ["Castilla.", "Aragón.", "Instituciones.", "Expansión."], "Dos modelos políticos y dos orientaciones expansivas");
  R("hm47", "Explica la crisis del siglo XIV y el Compromiso de Caspe. (Pregunta tipo PAU)", 9, [
    { t: "Causas: hambre, peste de 1348, tensiones sociales", p: 0.5 },
    { t: "Guerra civil castellana: Pedro I y Enrique de Trastámara, Montiel (1369)", p: 0.5 },
    { t: "Pogromos de 1391 y revueltas", p: 0.3 },
    { t: "Caspe (1412): Fernando de Antequera", p: 0.5 },
    { t: "Consecuencias: los Trastámara en Castilla y Aragón", p: 0.2 }],
    ["Causas.", "Castilla.", "Aragón.", "Consecuencias."], "La crisis lleva a los Trastámara a ambas coronas");
  R("hm48", "Comenta el juramento de Alfonso IX (Cortes de León, 1188): clasifica el texto, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: fuente primaria, jurídico-política; autor Alfonso IX; juramento ante las Cortes", p: 0.4 },
    { t: "Contexto: León 1188, rey joven, ciudades en auge", p: 0.4 },
    { t: "Ideas: no guerra ni paz sin consejo de obispos, nobles y hombres buenos", p: 0.5 },
    { t: "Relaciona: Cortes, estamentos, pactismo", p: 0.4 },
    { t: "Concluye: origen del parlamentarismo y sus límites", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Las Cortes limitan el poder del rey, aunque sin democracia");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Etapas de Al-Ándalus", ancha: true,
      tabla: { cab: ["Etapa", "Fechas", "Rasgo"], filas: [
        ["Emirato dependiente", "711–756", "Gobernadores de Damasco"],
        ["Emirato independiente", "756–929", "Abderramán I, Córdoba"],
        ["Califato", "929–1031", "Abderramán III, esplendor"],
        ["Taifas, almorávides y almohades", "1031–1238", "Fragmentación y reunificaciones"],
        ["Reino nazarí", "1238–1492", "Granada, vasallo de Castilla"]
      ] } },
    { titulo: "Hitos de la Reconquista", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["722", "Covadonga"],
        ["1085", "Alfonso VI toma Toledo"],
        ["1212", "Las Navas de Tolosa"],
        ["1236", "Fernando III toma Córdoba"],
        ["1248", "Fernando III toma Sevilla"]
      ] } },
    { titulo: "Modelos de repoblación", ancha: true,
      tabla: { cab: ["Modelo", "Dónde y cuándo", "Resultado"], filas: [
        ["Presura", "Duero, siglos VIII–X", "Pequeña propiedad"],
        ["Concejos y fueros", "Duero–Tajo, siglos XI–XII", "Villas con milicia"],
        ["Órdenes militares", "La Mancha y Extremadura, siglos XII–XIII", "Grandes dominios"],
        ["Repartimientos", "Guadalquivir y Valencia, siglo XIII", "Latifundios y señoríos"]
      ] } },
    { titulo: "Castilla frente a Aragón", ancha: true,
      tabla: { cab: ["", "Castilla", "Aragón"], filas: [
        ["Poder real", "Más autoritario", "Pactismo"],
        ["Cortes", "Una por reino; impuestos", "Separadas; aprueban leyes"],
        ["Control del rey", "Escaso", "Justicia Mayor"],
        ["Privilegios", "Fueros locales", "General (1283) y Unión (1287)"]
      ] } },
    { titulo: "La crisis del siglo XIV",
      pasos: ["Hambrunas a comienzos del siglo.", "Peste negra (1348).", "Pogromos (1391) y revueltas.", "Montiel (1369): los Trastámara reinan en Castilla.", "Caspe (1412): los Trastámara reinan en Aragón."],
      nota: "Causas → hechos → consecuencias." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Las Navas de Tolosa acabaron con la Reconquista", bien: "Quedaba Granada, hasta 1492", por: "Fue un hito decisivo, no el final." },
        { mal: "Abderramán I proclamó el califato", bien: "Abderramán I: emirato independiente (756); Abderramán III: califato (929)", por: "Dos hitos distintos." },
        { mal: "Los mudéjares eran cristianos en Al-Ándalus", bien: "Eran musulmanes en reinos cristianos; los cristianos en Al-Ándalus eran mozárabes", por: "Se confunden mucho." }
      ] }
  ];

  B.registrar("historia_esp", "t2", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.hesp2a.secciones,
    nuevas: B.parte.hesp2a.nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
