/* ============================================================
   Historia de España · ampliaciones · Tema 4 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta y todas las fechas se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t4.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;

  var resumen = [
    "Entre 1700 y 1788 los <b>Borbones</b> llegan al trono tras la <b>Guerra de Sucesión</b> (1701-1713): una guerra europea y una guerra civil. Utrecht (1713) reconoce a Felipe V, pero España pierde Italia y Flandes y cede Gibraltar y Menorca.",
    "Los <b>Decretos de Nueva Planta</b> (1707-1716) suprimen las instituciones de la Corona de Aragón; solo Navarra y el País Vasco conservan sus fueros. Nacen las secretarías de despacho (1714) y los intendentes (1718).",
    "<b>Felipe V</b> centraliza y firma los Pactos de Familia; <b>Fernando VI</b> mantiene la paz y Ensenada elabora el Catastro (1749); <b>Carlos III</b> (1759-1788) es el rey del despotismo ilustrado: libre comercio (1778), Sierra Morena, Esquilache (1766) y los jesuitas (1767).",
    "La Ilustración española es práctica y moderada: «todo para el pueblo, pero sin el pueblo». Sus límites: estamentos privilegiados, tierra amortizada e Inquisición."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "1700-1788 · los primeros Borbones",
    autores: [
      { n: "Felipe V", f: "1700-1746", l: "Guerra de Sucesión y Nueva Planta" },
      { n: "Fernando VI", f: "1746-1759", l: "Paz y reformas de Ensenada" },
      { n: "Carlos III", f: "1759-1788", l: "Despotismo ilustrado" }
    ],
    obras: ["Decreto de Nueva Planta (1707)", "Catastro de Ensenada (1749)"],
    bloques: [
      { t: "La Guerra de Sucesión", frases: ["Carlos II muere sin hijos y nombra heredero a Felipe de Anjou.", "Felipe V (Castilla, Francia) contra el archiduque Carlos (Aragón, Inglaterra).", "Utrecht: Gibraltar y Menorca a Gran Bretaña; Italia y Flandes a Austria."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1700", "Testamento y muerte de Carlos II"], ["1707", "Almansa"], ["1713", "Paz de Utrecht"]] } },
      { t: "Nueva Planta y centralización", frases: ["Se abolen los fueros de Aragón, Valencia, Mallorca y Cataluña.", "Navarra y País Vasco los conservan por ser leales.", "Capitanes generales, Audiencias, intendentes y secretarías."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1707", "Aragón y Valencia"], ["1715", "Mallorca"], ["1716", "Cataluña"], ["1714", "Secretarías de Despacho"]] } },
      { t: "Felipe V y Fernando VI", frases: ["Ministros franceses e italianos; Isabel de Farnesio.", "Pactos de Familia con Francia.", "Fernando VI: neutralidad, Ensenada y Concordato de 1753."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1733", "Primer Pacto de Familia"], ["1749", "Catastro de Ensenada"], ["1753", "Concordato"]] } },
      { t: "Carlos III (1759-1788)", frases: ["Ministros: Esquilache, Aranda, Campomanes, Floridablanca.", "Motín de Esquilache (1766) y expulsión de los jesuitas (1767).", "Libre comercio con América (1778) y Sierra Morena."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1766", "Motín de Esquilache"], ["1767", "Expulsión de los jesuitas"], ["1778", "Libre comercio"]] } },
      { t: "Economía y sociedad", frases: ["La población crece de 7-8 a 10,4 millones.", "Mayorazgos y manos muertas bloquean la agricultura.", "Cataluña despega con las indianas."] },
      { t: "Ilustración y límites", frases: ["Razón, ciencia y progreso, pero moderados y católicos.", "Academias, Sociedades Económicas, Feijoo, Campomanes, Jovellanos.", "Límites: privilegios, Inquisición y absolutismo."] }
    ],
    resumen: [
      "Los Borbones <b>centralizan</b> España con las leyes de Castilla y crean un Estado de funcionarios (secretarios, intendentes).",
      "España pierde su imperio europeo (1713) y se centra en <b>América</b>; el libre comercio (1778) lo refuerza.",
      "El <b>despotismo ilustrado</b> reforma desde arriba, sin tocar los privilegios de fondo: «todo para el pueblo, pero sin el pueblo»."
    ],
    conecta: [
      { con: "Tema 3 (Monarquía Hispánica):", rel: "el testamento de 1700 abre la guerra; Olivares ya había querido uniformar los reinos." },
      { con: "Tema 5 (Antiguo Régimen en crisis):", rel: "tras 1788 llegan Carlos IV, la Revolución francesa y la Guerra de la Independencia." }
    ],
    claves: [
      ["Guerra de Sucesión", "Conflicto europeo y civil (1701-1713) por el trono de Carlos II"],
      ["Paz de Utrecht", "Tratado de 1713: reconoce a Felipe V; Gibraltar y Menorca pasan a Gran Bretaña"],
      ["Decretos de Nueva Planta", "Decretos de 1707-1716 que suprimen las instituciones de la Corona de Aragón"],
      ["Secretarías de Despacho", "Ministerios incipientes (1714) que sustituyen el poder de los Consejos"],
      ["Intendente", "Agente del rey en cada provincia para Hacienda y fomento (1718, 1749)"],
      ["Pactos de Familia", "Alianzas entre los Borbones de España y Francia (1733, 1743, 1761)"],
      ["Regalismo", "Defensa del poder del rey frente al del papa y de la Iglesia"],
      ["Despotismo ilustrado", "Reformas racionales desde un rey absoluto: todo para el pueblo, pero sin el pueblo"],
      ["Motín de Esquilache", "Revuelta de Madrid (1766) por el precio del pan y un bando sobre las capas"]
    ],
    cita: { txt: "Reducir todos mis reinos de España a la uniformidad de unas mismas leyes, usos, costumbres y tribunales, gobernándose igualmente todos por las leyes de Castilla.", autor: "Felipe V", obra: "Decreto de Nueva Planta de Valencia y Aragón, 1707 (fragmento adaptado)" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    ministros: {
      titulo: "Ministros e ilustrados de Carlos III",
      consigna: "Une cada personaje con su papel.",
      pares: [
        ["Marqués de Esquilache", "Ministro de Hacienda y Guerra; cae tras el motín de 1766"],
        ["Conde de Aranda", "Presidente del Consejo de Castilla desde 1766"],
        ["Campomanes", "Fiscal del Consejo de Castilla; regalista"],
        ["Floridablanca", "Secretario de Estado (1777-1792) y Junta Suprema de Estado (1787)"],
        ["Olavide", "Organizador de las colonias de Sierra Morena; procesado por la Inquisición"],
        ["Feijoo", "Autor del Teatro crítico universal, contra las supersticiones"]
      ]
    },
    utrecht: {
      titulo: "Qué cede España en Utrecht",
      consigna: "Toca cada cesión y después quién la recibe.",
      categorias: ["Gran Bretaña", "Austria", "Saboya"],
      items: [
        { t: "Gibraltar", c: 0 },
        { t: "Menorca", c: 0 },
        { t: "Asiento de negros y navío de permiso", c: 0 },
        { t: "Milán", c: 1 },
        { t: "Nápoles", c: 1 },
        { t: "Cerdeña", c: 1 },
        { t: "Países Bajos españoles", c: 1 },
        { t: "Sicilia", c: 2 }
      ]
    },
    reinados4: {
      titulo: "¿De qué reinado es?",
      consigna: "Toca un hecho y después el reinado al que corresponde.",
      categorias: ["Felipe V", "Fernando VI", "Carlos III"],
      items: [
        { t: "Paz de Utrecht (1713)", c: 0 },
        { t: "Decreto de Nueva Planta de Cataluña (1716)", c: 0 },
        { t: "Primer Pacto de Familia (1733)", c: 0 },
        { t: "Ordenanza de intendentes (1718)", c: 0 },
        { t: "Catastro de Ensenada (1749)", c: 1 },
        { t: "Tratado de Madrid con Portugal (1750)", c: 1 },
        { t: "Concordato con la Santa Sede (1753)", c: 1 },
        { t: "Motín de Esquilache (1766)", c: 2 },
        { t: "Expulsión de los jesuitas (1767)", c: 2 },
        { t: "Libre comercio con América (1778)", c: 2 },
        { t: "Banco de San Carlos (1782)", c: 2 }
      ]
    },
    orden4: {
      titulo: "De la guerra a las intendencias",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Muere Carlos II (1700)" },
        { t: "Los ingleses toman Gibraltar (1704)" },
        { t: "Victoria borbónica en Almansa (1707)" },
        { t: "Paz de Utrecht (1713)" },
        { t: "Decreto de Nueva Planta de Cataluña (1716)" },
        { t: "Ordenanza de intendentes (1718)" }
      ]
    },
    orden4b: {
      titulo: "De Fernando VI a Carlos III",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Catastro de Ensenada (1749)" },
        { t: "Concordato con la Santa Sede (1753)" },
        { t: "Motín de Esquilache (1766)" },
        { t: "Expulsión de los jesuitas (1767)" },
        { t: "Libre comercio con América (1778)" },
        { t: "Paz de Versalles (1783)" }
      ]
    },
    quiz4: {
      titulo: "Test del tema 4",
      preguntas: [
        { q: "¿A quién nombró heredero Carlos II en su testamento?", op: ["A Felipe de Anjou", "Al archiduque Carlos", "A Luis XIV", "Al duque de Baviera"], ok: 0, porque: "Felipe de Anjou, nieto de Luis XIV, reinaría como Felipe V." },
        { q: "¿Qué territorios cede España a Gran Bretaña en Utrecht?", op: ["Gibraltar y Menorca", "Gibraltar y Mallorca", "Menorca y Cerdeña", "Ceuta y Gibraltar"], ok: 0, porque: "Gibraltar y Menorca; Cerdeña, Milán y Nápoles fueron a Austria." },
        { q: "¿Qué apoyó a Felipe V en la guerra?", op: ["Castilla, Navarra y País Vasco", "La Corona de Aragón", "Inglaterra y Holanda", "El Imperio"], ok: 0, porque: "La Corona de Aragón apoyó al archiduque, como Inglaterra, Holanda y el Imperio." },
        { q: "Los Decretos de Nueva Planta…", op: ["suprimen las instituciones propias de la Corona de Aragón", "abolen los fueros de toda España", "crean las Cortes de Cádiz", "restablecen las Cortes de Aragón"], ok: 0, porque: "Fueron entre 1707 y 1716 y no afectaron a Navarra ni al País Vasco." },
        { q: "¿Qué eran las intendencias?", op: ["Delegados del rey para Hacienda y fomento en cada provincia", "Tribunales de la Inquisición", "Consejos de nobles", "Compañías comerciales"], ok: 0, porque: "Los intendentes (1718, definitivos desde 1749) eran agentes directos del rey." },
        { q: "¿Qué rey reinó de 1746 a 1759?", op: ["Fernando VI", "Felipe V", "Carlos III", "Carlos IV"], ok: 0, porque: "Fernando VI, el reinado de la paz y de Ensenada." },
        { q: "El Catastro de Ensenada pretendía…", op: ["una única contribución proporcional a la riqueza", "expulsar a los jesuitas", "liberar el comercio con América", "crear la Casa de Contratación"], ok: 0, porque: "Quería sustituir los impuestos por una única contribución; los privilegiados lo frenaron." },
        { q: "¿Qué provocó el Motín de Esquilache (1766)?", op: ["La carestía del pan y un bando sobre capas y sombreros", "La expulsión de los jesuitas", "El Concordato de 1753", "El libre comercio con América"], ok: 0, porque: "La expulsión de los jesuitas es posterior (1767) y se atribuyó al motín." },
        { q: "El Reglamento de libre comercio de 1778…", op: ["acabó con el monopolio de Cádiz sobre el comercio con América", "abrió América a todas las naciones", "creó la Casa de Contratación", "suprimió los aranceles en España"], ok: 0, porque: "Los puertos peninsulares podían comerciar con América, pero seguía el monopolio español." },
        { q: "El lema del despotismo ilustrado es…", op: ["todo para el pueblo, pero sin el pueblo", "libertad, igualdad, fraternidad", "un rey, una ley, una fe", "el Estado soy yo"], ok: 0, porque: "El rey reforma, pero sin compartir el poder." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["Los Decretos de Nueva Planta abolieron los fueros de toda España", "Los Decretos afectaron a Aragón, Valencia, Mallorca y Cataluña", "Navarra y el País Vasco conservaron sus fueros", "El primero es de 1707"], ok: 0, porque: "Solo se suprimieron en la Corona de Aragón; Navarra y el País Vasco, leales, los conservaron." },
        { q: "¿Cuál es FALSA?", op: ["Felipe V unió las coronas de España y Francia", "Felipe V renunció a sus derechos al trono francés", "Utrecht es de 1713", "Felipe V era nieto de Luis XIV"], ok: 0, porque: "Utrecht impidió la unión: Felipe V renunció al trono francés." },
        { q: "¿Cuál es FALSA?", op: ["España cedió Gibraltar y Menorca a Austria", "España cedió Gibraltar y Menorca a Gran Bretaña", "Milán y Nápoles pasaron a Austria", "Gran Bretaña obtuvo el asiento de negros"], ok: 0, porque: "Gibraltar y Menorca fueron para Gran Bretaña, no para Austria." },
        { q: "¿Cuál es FALSA?", op: ["El Motín de Esquilache ocurrió en 1767", "La expulsión de los jesuitas es de 1767", "El motín fue en Madrid en 1766", "Esquilache era ministro de Carlos III"], ok: 0, porque: "El motín es de 1766; en 1767 se expulsó a los jesuitas." },
        { q: "¿Cuál es FALSA?", op: ["El Catastro de Ensenada se hizo con Carlos III", "El Catastro es de 1749", "Ensenada fue ministro de Fernando VI", "Buscaba una única contribución"], ok: 0, porque: "Se hizo con Fernando VI (1749); Carlos III empieza a reinar en 1759." },
        { q: "¿Cuál es FALSA?", op: ["El libre comercio de 1778 abrió América a todas las naciones europeas", "El libre comercio acabó con el monopolio de Cádiz", "Benefició sobre todo a la periferia", "Mantuvo el monopolio español sobre las colonias"], ok: 0, porque: "Solo se liberalizó el comercio entre los puertos españoles y América." },
        { q: "¿Cuál es FALSA?", op: ["Felipe V abdicó definitivamente en 1724", "Luis I murió en 1724", "Felipe V volvió a reinar tras la muerte de Luis I", "Felipe V reinó hasta 1746"], ok: 0, porque: "La abdicación fue temporal: Luis I murió ese año y Felipe V volvió al trono." },
        { q: "¿Cuál es FALSA?", op: ["El despotismo ilustrado implicaba compartir el poder con unas Cortes", "El rey seguía siendo absoluto", "Las reformas venían de arriba", "El lema es «todo para el pueblo, pero sin el pueblo»"], ok: 0, porque: "El despotismo ilustrado mantiene el poder absoluto del rey; no hay participación popular." }
      ]
    },
    tarjetas4: {
      titulo: "Tarjetas del tema 4",
      cartas: [
        { a: "Testamento de Carlos II (1700)", b: "Nombra heredero a Felipe de Anjou, nieto de Luis XIV" },
        { a: "Guerra de Sucesión", b: "1701-1713: guerra europea y guerra civil" },
        { a: "Bando borbónico", b: "Castilla, Francia, Navarra y País Vasco" },
        { a: "Bando austracista", b: "Corona de Aragón, Inglaterra, Holanda, Imperio" },
        { a: "Gibraltar (1704)", b: "Tomada por una flota anglo-holandesa; cedida en Utrecht" },
        { a: "Almansa (1707)", b: "Victoria borbónica que abre la puerta a la Nueva Planta" },
        { a: "Utrecht (1713)", b: "Reconoce a Felipe V; Gibraltar y Menorca a Gran Bretaña; Italia y Flandes a Austria" },
        { a: "11 de septiembre de 1714", b: "Cae Barcelona" },
        { a: "Nueva Planta (1707-1716)", b: "Abolición de las instituciones de la Corona de Aragón" },
        { a: "Aragón y Valencia", b: "Decreto del 29 de junio de 1707" },
        { a: "Mallorca", b: "Decreto de 1715" },
        { a: "Cataluña", b: "Decreto de 1716; Audiencia, capitán general y Universidad de Cervera" },
        { a: "Navarra y País Vasco", b: "Conservan sus fueros por su lealtad a Felipe V" },
        { a: "Secretarías de Despacho (1714)", b: "Antecedente de los ministerios" },
        { a: "Intendentes (1718)", b: "Delegados del rey en cada provincia; definitivos desde 1749" },
        { a: "Pactos de Familia", b: "Alianzas con Francia: 1733, 1743, 1761" },
        { a: "Fernando VI", b: "1746-1759: neutralidad y reformas de Ensenada" },
        { a: "Catastro de Ensenada (1749)", b: "Encuesta de riqueza para una única contribución; no se aplicó" },
        { a: "Concordato (1753)", b: "El rey obtiene el patronato regio sobre la Iglesia" },
        { a: "Carlos III", b: "1759-1788: despotismo ilustrado" },
        { a: "Motín de Esquilache (1766)", b: "Revuelta en Madrid; cae Esquilache" },
        { a: "Expulsión de los jesuitas (1767)", b: "Pragmática Sanción del 2 de abril" },
        { a: "Sierra Morena (1767)", b: "Nuevas Poblaciones con colonos extranjeros; La Carolina" },
        { a: "Libre comercio (1778)", b: "Fin del monopolio de Cádiz con América" },
        { a: "Paz de Versalles (1783)", b: "España recupera Menorca y Florida" },
        { a: "Despotismo ilustrado", b: "Todo para el pueblo, pero sin el pueblo" }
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
  O("hb1", 1, "¿A quién nombró heredero Carlos II en su testamento de 1700?", ["Felipe de Anjou", "El archiduque Carlos", "Luis XIV", "José Fernando de Baviera"], 0, ["Felipe de Anjou, nieto de Luis XIV, sería Felipe V."]);
  O("hb2", 1, "¿Qué tratado puso fin en 1713 a la Guerra de Sucesión española?", ["Utrecht", "Westfalia", "Tordesillas", "Versalles"], 0, ["Utrecht (1713); Westfalia es de 1648, Tordesillas de 1494 y Versalles de 1783."]);
  O("hb3", 1, "¿Qué dos territorios cedió España a Gran Bretaña en Utrecht?", ["Gibraltar y Menorca", "Gibraltar y Mallorca", "Menorca y Cerdeña", "Ceuta y Gibraltar"], 0, ["Gibraltar (tomada en 1704) y la isla de Menorca."]);
  T("hb4", 1, "Completa: la Corona de Aragón apoyó en la guerra al archiduque ______ de Austria.", "Nombre =", ["Carlos"], ["El archiduque Carlos, hijo del emperador Leopoldo I; se proclamó rey de España como Carlos III."]);
  O("hb5", 1, "¿En qué año se promulgó el decreto de Nueva Planta para Aragón y Valencia?", ["1707", "1700", "1713", "1716"], 0, ["1707, tras la victoria de Almansa. Cataluña fue en 1716."]);
  O("hb6", 1, "¿Qué territorios conservaron sus fueros tras la Nueva Planta?", ["Navarra y el País Vasco", "Cataluña y Aragón", "Valencia y Mallorca", "Castilla y Andalucía"], 0, ["Los que apoyaron a Felipe V: Navarra y las provincias vascas."]);
  T("hb7", 1, "Completa: las ______ de Estado y del Despacho (1714) son el antecedente de los ministerios.", "Palabra =", ["Secretarías", "Secretarias"], ["Los secretarios de despacho sustituyen poco a poco a los Consejos."]);
  O("hb8", 1, "¿Qué rey reinó entre 1759 y 1788?", ["Carlos III", "Carlos IV", "Fernando VI", "Felipe V"], 0, ["Carlos III murió el 14 de diciembre de 1788."]);
  O("hb9", 1, "¿Qué ministro de Fernando VI promovió el Catastro (1749)?", ["Ensenada", "Floridablanca", "Aranda", "Campomanes"], 0, ["Ensenada era ministro de Hacienda, Guerra, Marina e Indias."]);
  M("hb10", 1, "Empareja cada personaje con su papel.", [
    C("Esquilache", ["Cae tras el motín de 1766", "Preside el Consejo de Castilla desde 1766", "Fiscal del Consejo de Castilla", "Secretario de Estado (1777-1792)"], 0),
    C("Aranda", ["Cae tras el motín de 1766", "Preside el Consejo de Castilla desde 1766", "Fiscal del Consejo de Castilla", "Secretario de Estado (1777-1792)"], 1),
    C("Campomanes", ["Cae tras el motín de 1766", "Preside el Consejo de Castilla desde 1766", "Fiscal del Consejo de Castilla", "Secretario de Estado (1777-1792)"], 2),
    C("Floridablanca", ["Cae tras el motín de 1766", "Preside el Consejo de Castilla desde 1766", "Fiscal del Consejo de Castilla", "Secretario de Estado (1777-1792)"], 3)],
    ["Esquilache, 1766; Aranda, presidente del Consejo; Campomanes, fiscal; Floridablanca, Estado."], "Esquilache–cae; Aranda–Consejo; Campomanes–fiscal; Floridablanca–Estado");
  O("hb11", 1, "¿En qué año fue el Motín de Esquilache?", ["1766", "1759", "1767", "1778"], 0, ["1766; la expulsión de los jesuitas fue un año después."]);
  O("hb12", 1, "¿En qué año se expulsó a los jesuitas de España?", ["1767", "1766", "1759", "1773"], 0, ["Pragmática Sanción del 2 de abril de 1767. En 1773 el papa suprimió la Compañía."]);
  O("hb13", 1, "¿En qué año se aprobó el libre comercio con América?", ["1778", "1713", "1749", "1788"], 0, ["Reglamento de 1778, con Carlos III."]);
  O("hb14", 1, "¿Quién escribió el «Teatro crítico universal» contra las supersticiones?", ["Feijoo", "Jovellanos", "Campomanes", "Olavide"], 0, ["Feijoo, monje benedictino, desde 1726."]);
  O("hb15", 1, "¿Qué lema resume el despotismo ilustrado?", ["Todo para el pueblo, pero sin el pueblo", "Un rey, una ley, una fe", "Libertad, igualdad, fraternidad", "El Estado soy yo"], 0, ["Reformas desde el rey absoluto, sin participación popular."]);

  // ---- nivel 2
  V("hb16", 2, "«La Guerra de Sucesión fue solo una guerra entre potencias europeas.»", false, [
    "Falso: fue también una guerra civil entre españoles (Castilla y Corona de Aragón)",
    "Verdadero: los españoles no participaron",
    "Falso: solo fue una guerra civil",
    "Verdadero: todas las tropas eran extranjeras"], 0,
    ["Tuvo dimensión internacional y civil: Castilla con Felipe V y la Corona de Aragón con el archiduque."], "Falso: internacional y civil");
  V("hb17", 2, "«En Utrecht Felipe V renunció a sus derechos al trono de Francia.»", true, [
    "Verdadero: así se evitaba la unión de las dos coronas",
    "Falso: Francia y España quedaron unidas",
    "Falso: renunció al trono español",
    "Verdadero: porque el archiduque ya era emperador"], 0,
    ["Era la condición para que Gran Bretaña aceptara a un Borbón en Madrid."], "Verdadero: evita la unión de coronas");
  V("hb18", 2, "«Los Decretos de Nueva Planta abolieron también los fueros de Navarra.»", false, [
    "Falso: Navarra y el País Vasco los conservaron por apoyar a Felipe V",
    "Verdadero: afectaron a toda España",
    "Verdadero: Navarra apoyó al archiduque",
    "Falso: Navarra no tenía fueros"], 0,
    ["Los fueros se suprimieron en la Corona de Aragón, derrotada; Navarra y el País Vasco fueron leales."], "Falso: Navarra mantuvo sus fueros");
  M("hb19", 2, "Empareja cada territorio con el año de su decreto de Nueva Planta.", [
    C("Valencia", ["1707", "1715", "1716"], 0),
    C("Mallorca", ["1707", "1715", "1716"], 1),
    C("Cataluña", ["1707", "1715", "1716"], 2)],
    ["Aragón y Valencia, 1707; Mallorca, 1715; Cataluña, 1716."], "Valencia 1707; Mallorca 1715; Cataluña 1716");
  O("hb20", 2, "¿Cuál NO fue una consecuencia de la Paz de Utrecht?", ["España conservó Milán y Nápoles", "Gibraltar pasó a Gran Bretaña", "Felipe V fue reconocido rey", "España perdió Flandes"], 0, ["Milán, Nápoles y Cerdeña pasaron a Austria."]);
  O("hb21", 2, "¿Cuál es el orden cronológico correcto?", [
    "Gibraltar → Almansa → Utrecht → Intendentes",
    "Almansa → Gibraltar → Utrecht → Intendentes",
    "Utrecht → Gibraltar → Almansa → Intendentes",
    "Gibraltar → Utrecht → Almansa → Intendentes"], 0, ["Gibraltar (1704), Almansa (1707), Utrecht (1713) e intendentes (1718)."]);
  O("hb22", 2, "¿Cuál es el orden cronológico correcto?", [
    "Catastro → Concordato → Esquilache → Libre comercio con América",
    "Concordato → Catastro → Esquilache → Libre comercio con América",
    "Catastro → Esquilache → Concordato → Libre comercio con América",
    "Catastro → Concordato → Libre comercio con América → Esquilache"], 0, ["Catastro (1749), Concordato (1753), Esquilache (1766) y libre comercio (1778)."]);
  O("hb23", 2, "¿Cuál es el orden cronológico correcto?", [
    "Pacto de Familia de 1733 → Fernando VI → Carlos III → Versalles",
    "Fernando VI → Pacto de Familia de 1733 → Carlos III → Versalles",
    "Pacto de Familia de 1733 → Carlos III → Fernando VI → Versalles",
    "Pacto de Familia de 1733 → Fernando VI → Versalles → Carlos III"], 0, ["1733, 1746 (Fernando VI), 1759 (Carlos III) y 1783 (Versalles)."]);
  O("hb24", 2, "¿Qué diferencia a un intendente de un capitán general?", ["El intendente se ocupa de Hacienda y fomento; el capitán general de lo militar", "El intendente manda el ejército", "El capitán general recauda impuestos", "No hay diferencia"], 0, ["El capitán general mandaba las tropas y presidía la Audiencia; el intendente, la Hacienda y el fomento."]);
  M("hb25", 2, "Empareja cada Pacto de Familia con su resultado.", [
    C("Primero (1733)", ["Nápoles y Sicilia para el infante Carlos", "Parma para el infante Felipe", "Guerra de los Siete Años y pérdida de Florida"], 0),
    C("Segundo (1743)", ["Nápoles y Sicilia para el infante Carlos", "Parma para el infante Felipe", "Guerra de los Siete Años y pérdida de Florida"], 1),
    C("Tercero (1761)", ["Nápoles y Sicilia para el infante Carlos", "Parma para el infante Felipe", "Guerra de los Siete Años y pérdida de Florida"], 2)],
    ["Nápoles y Sicilia (1734), Parma (1748) y Florida cedida en 1763."], "1733–Nápoles; 1743–Parma; 1761–Siete Años");
  V("hb26", 2, "«Ensenada logró implantar la única contribución en Castilla.»", false, [
    "Falso: el Catastro se hizo, pero los privilegiados lo frenaron y no se aplicó",
    "Verdadero: desde 1749 todos pagaron lo mismo",
    "Verdadero: la Iglesia lo apoyó",
    "Falso: nunca se hizo ningún catastro"], 0,
    ["El Catastro (1749) fue una gran encuesta; la reforma fiscal no se llevó a cabo."], "Falso: no se aplicó");
  O("hb27", 2, "¿Qué medida fue la chispa del Motín de Esquilache?", ["El bando sobre capas largas y sombreros de ala ancha", "La expulsión de los jesuitas", "El libre comercio con América", "El Concordato de 1753"], 0, ["Se sumó a la carestía del pan; el bando era de seguridad pública."]);
  V("hb28", 2, "«El Concordato de 1753 reconoció al rey el patronato sobre la Iglesia.»", true, [
    "Verdadero: fue un triunfo del regalismo con Fernando VI",
    "Falso: lo firmó Carlos III",
    "Falso: dio más poder al papa",
    "Verdadero: lo firmó Felipe V"], 0,
    ["Fernando VI obtuvo el derecho de presentar a casi todos los obispos."], "Verdadero: regalismo");
  O("hb29", 2, "¿Qué es el regalismo?", ["La defensa del poder del rey frente al del papa", "El poder de los validos", "La unión de Castilla y Aragón", "La libertad de comercio"], 0, ["El rey controla a la Iglesia: patronato (1753) y expulsión de los jesuitas (1767)."]);
  O("hb30", 2, "¿Qué fueron las Nuevas Poblaciones de Sierra Morena (1767)?", ["Colonias de agricultores extranjeros, con La Carolina como capital", "Fábricas reales de tapices", "Colonias penales en América", "Una escuela militar"], 0, ["Se organizaron con Olavide para poblar y asegurar el camino de Andalucía."]);
  V("hb31", 2, "«Con el libre comercio de 1778 las colonias podían comerciar con cualquier país.»", false, [
    "Falso: solo se abrió el comercio entre varios puertos españoles y América",
    "Verdadero: se acabó el monopolio español",
    "Verdadero: Inglaterra comerciaba con las Indias",
    "Falso: se prohibió comerciar con América"], 0,
    ["Se acabó el monopolio de Cádiz, no el monopolio español."], "Falso: seguía el monopolio español");
  O("hb32", 2, "¿Qué política exterior siguió Fernando VI?", ["Neutralidad", "Guerra con Gran Bretaña", "Alianza con Austria", "Expansión en Italia"], 0, ["Fernando VI (1746-1759) mantuvo la paz con Francia y Gran Bretaña."]);
  O("hb33", 2, "¿Qué territorio recuperó su derecho civil en 1711?", ["Aragón", "Valencia", "Navarra", "Galicia"], 0, ["Aragón recuperó su derecho civil; Valencia, no."]);

  // ---- nivel 3
  NU("hb34", "¿Cuántos años reinó Carlos III (1759-1788)?", 29, ["1788 − 1759 = 29."]);
  NU("hb35", "¿Cuántos años duró el reinado de Felipe V (1700-1746), incluyendo el breve de Luis I?", 46, ["1746 − 1700 = 46."]);
  NU("hb36", "¿Cuántos años pasaron entre el primer (1707) y el último (1716) Decreto de Nueva Planta?", 9, ["1716 − 1707 = 9."]);
  NU("hb37", "¿Cuántos años separan el Motín de Esquilache (1766) del libre comercio con América (1778)?", 12, ["1778 − 1766 = 12."]);
  T("hb38", 3, "Completa: en 1763 España cedió Florida a Gran Bretaña en el Tratado de ______.", "Ciudad =", ["París", "Paris"], ["Fue el fin de la Guerra de los Siete Años; Francia compensó a España con Luisiana."]);
  O("hb39", 3, "¿Qué diferencia hay entre el centralismo de Olivares (1624) y el de Felipe V (1707)?", ["Felipe V pudo imponerlo tras vencer en la guerra; Olivares provocó revueltas", "Olivares lo logró y Felipe V no", "Felipe V respetó los fueros", "No hay diferencia"], 0, ["Olivares (1640) fracasó; Felipe V aplicó el derecho de conquista."]);
  V("hb40", 3, "«Carlos III compartió el poder con unas Cortes.»", false, [
    "Falso: gobernó como rey absoluto con ministros ilustrados",
    "Verdadero: sus ministros formaban un parlamento",
    "Verdadero: restableció las Cortes de Aragón",
    "Falso: no tuvo ministros"], 0,
    ["Despotismo ilustrado: reformas desde arriba, sin participación popular."], "Falso: absolutismo");
  O("hb41", 3, "En el Decreto de 1707, ¿qué argumento justifica abolir los fueros de Aragón y Valencia?", ["El derecho de conquista por haberse rebelado", "El acuerdo de las Cortes", "La petición del papa", "El tratado de Utrecht"], 0, ["«Considerando haber perdido los reinos [...] por la rebelión que cometieron, el derecho de la conquista»."]);
  M("hb42", 3, "Comentario del Decreto de 1707: relaciona cada paso con su idea.", [
    C("Clasificación", ["Texto jurídico-político y público: un decreto real", "Guerra de Sucesión tras Almansa", "Decretos de Nueva Planta; centralismo y uniformidad"], 0),
    C("Contexto", ["Texto jurídico-político y público: un decreto real", "Guerra de Sucesión tras Almansa", "Decretos de Nueva Planta; centralismo y uniformidad"], 1),
    C("Relación con el tema", ["Texto jurídico-político y público: un decreto real", "Guerra de Sucesión tras Almansa", "Decretos de Nueva Planta; centralismo y uniformidad"], 2)],
    ["Clasifica la fuente, sitúala en 1707 y relaciónala con la Nueva Planta."], "Clasificación, contexto y relación");
  R("hb43", "Explica la Guerra de Sucesión y la Paz de Utrecht. (Pregunta tipo PAU)", 9, [
    { t: "Causa: muerte de Carlos II sin hijos (1700) y testamento a favor de Felipe de Anjou", p: 0.4 },
    { t: "Bandos: Felipe V (Francia, Castilla) y archiduque Carlos (Inglaterra, Holanda, Imperio, Corona de Aragón); doble carácter internacional y civil", p: 0.5 },
    { t: "Desarrollo: Gran Alianza (1701), Gibraltar (1704), Almansa (1707), Barcelona (1714)", p: 0.4 },
    { t: "Utrecht (1713): Felipe V reconocido y renuncia a Francia; Gibraltar y Menorca; Italia y Flandes", p: 0.5 },
    { t: "Conclusión: fin del imperio europeo y centralización", p: 0.2 }],
    ["Causas.", "Bandos.", "Desarrollo.", "Utrecht.", "Conclusión."], "Una sucesión que se convierte en guerra europea y civil y acaba en Utrecht con una España centrada en América");
  R("hb44", "Explica los Decretos de Nueva Planta y la centralización borbónica. (Pregunta tipo PAU)", 9, [
    { t: "Fechas: 1707 (Aragón y Valencia), 1715 (Mallorca), 1716 (Cataluña) y por qué (derecho de conquista)", p: 0.5 },
    { t: "Qué se suprime: fueros, Cortes e instituciones propias; leyes de Castilla", p: 0.4 },
    { t: "Excepciones: Navarra y País Vasco", p: 0.3 },
    { t: "Nuevo gobierno: capitán general, Audiencia, intendentes (1718) y secretarías (1714)", p: 0.5 },
    { t: "Conclusión: monarquía absoluta y uniforme; modelo francés", p: 0.3 }],
    ["Fechas y causa.", "Qué se suprime.", "Excepciones.", "Instituciones.", "Conclusión."], "Una monarquía absoluta y uniforme impuesta por derecho de conquista, salvo en Navarra y País Vasco");
  R("hb45", "Explica el reformismo de Carlos III y sus límites. (Pregunta tipo PAU)", 9, [
    { t: "Despotismo ilustrado y ministros (Aranda, Campomanes, Floridablanca)", p: 0.4 },
    { t: "Economía: libre comercio (1778), Sierra Morena, obras públicas, Banco de San Carlos", p: 0.5 },
    { t: "Iglesia: regalismo y expulsión de los jesuitas (1767)", p: 0.4 },
    { t: "Resistencias: Motín de Esquilache (1766)", p: 0.4 },
    { t: "Límites: estamentos, tierra amortizada, Inquisición", p: 0.3 }],
    ["Marco.", "Economía.", "Iglesia.", "Esquilache.", "Límites."], "Reformas de un rey absoluto que no cambiaron la estructura estamental");
  R("hb46", "Explica la política exterior de los primeros Borbones y los Pactos de Familia. (Pregunta tipo PAU)", 9, [
    { t: "Idea: alianza con Francia frente a Gran Bretaña y Austria", p: 0.4 },
    { t: "Primero (1733) y segundo (1743): Nápoles y Sicilia, y Parma", p: 0.5 },
    { t: "Tercero (1761): Guerra de los Siete Años y pérdida de Florida (1763)", p: 0.5 },
    { t: "Recuperación de Menorca y Florida en 1783", p: 0.4 },
    { t: "Conclusión: balance desigual", p: 0.2 }],
    ["Idea.", "Primeros pactos.", "Tercero.", "Versalles.", "Balance."], "Alianza familiar con Francia con resultados desiguales");
  R("hb47", "Comenta el texto del Decreto de Nueva Planta de 1707 (clasificación, contexto, ideas, relación y conclusión).", 9, [
    { t: "Clasificación: texto jurídico-político y público; autor Felipe V", p: 0.4 },
    { t: "Contexto: Guerra de Sucesión, victoria de Almansa (1707), derecho de conquista", p: 0.4 },
    { t: "Ideas: uniformidad de leyes, leyes de Castilla, abolición de fueros", p: 0.5 },
    { t: "Relación: Decretos de Nueva Planta, Navarra y País Vasco como excepción, Olivares", p: 0.4 },
    { t: "Conclusión: absolutismo y centralismo borbónico", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación.", "Conclusión."], "Un decreto que abolió los fueros de Aragón y Valencia por derecho de conquista");
  R("hb48", "Compara el Motín de Esquilache (1766) y la expulsión de los jesuitas (1767): causas y consecuencias. (Pregunta tipo PAU)", 9, [
    { t: "Esquilache: carestía del pan y bando sobre capas; cae el ministro", p: 0.5 },
    { t: "Jesuitas: Pragmática Sanción de 1767, acusados de instigar el motín", p: 0.4 },
    { t: "Causas profundas: regalismo, poder de la Compañía, cuarto voto al papa", p: 0.4 },
    { t: "Relación entre ambos hechos: el motín como pretexto", p: 0.4 },
    { t: "Consecuencias: Aranda al frente del Consejo y refuerzo del rey sobre la Iglesia", p: 0.3 }],
    ["Esquilache.", "Jesuitas.", "Regalismo.", "Relación.", "Consecuencias."], "Un motín de subsistencias que sirvió de pretexto para un golpe regalista");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Cronología del tema 4", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["1700", "Muere Carlos II"],
        ["1707", "Almansa; Nueva Planta de Aragón y Valencia"],
        ["1713", "Paz de Utrecht"],
        ["1714", "Secretarías de Despacho"],
        ["1716", "Nueva Planta de Cataluña"],
        ["1749", "Catastro de Ensenada"],
        ["1766", "Motín de Esquilache"],
        ["1767", "Expulsión de los jesuitas"],
        ["1778", "Libre comercio con América"],
        ["1788", "Muere Carlos III"]
      ] } },
    { titulo: "La Paz de Utrecht", ancha: true,
      tabla: { cab: ["Qué", "Quién"], filas: [
        ["Gibraltar y Menorca", "Gran Bretaña"],
        ["Asiento de negros", "Gran Bretaña"],
        ["Milán, Nápoles, Cerdeña y Flandes", "Austria"],
        ["Sicilia", "Saboya"],
        ["Corona de España", "Felipe V, con renuncia al trono francés"]
      ] } },
    { titulo: "Nueva Planta por territorios", ancha: true,
      tabla: { cab: ["Territorio", "Decreto", "Suerte"], filas: [
        ["Aragón y Valencia", "1707", "Pierden fueros (Aragón recupera su derecho civil en 1711)"],
        ["Mallorca", "1715", "Pierde sus instituciones"],
        ["Cataluña", "1716", "Pierde sus instituciones; Audiencia y capitán general"],
        ["Navarra y País Vasco", "—", "Conservan sus fueros"]
      ] } },
    { titulo: "Los tres reyes", ancha: true,
      tabla: { cab: ["", "Felipe V", "Fernando VI", "Carlos III"], filas: [
        ["Reinado", "1700-1746", "1746-1759", "1759-1788"],
        ["Rasgo", "Guerra y centralización", "Paz y Ensenada", "Despotismo ilustrado"],
        ["Hito", "Nueva Planta, Utrecht", "Catastro (1749), Concordato (1753)", "Esquilache (1766), libre comercio (1778)"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "La Nueva Planta abolió los fueros de toda España", bien: "Solo los de la Corona de Aragón", por: "Navarra y el País Vasco los conservaron." },
        { mal: "El Catastro de Ensenada es de Carlos III", bien: "Es de Fernando VI (1749)", por: "Carlos III reina desde 1759." },
        { mal: "Gibraltar y Menorca se cedieron a Austria", bien: "A Gran Bretaña", por: "Austria recibió Italia y Flandes." }
      ] }
  ];

  B.registrar("historia_esp", "t4", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.hesp4a.secciones,
    nuevas: B.parte.hesp4a.nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
