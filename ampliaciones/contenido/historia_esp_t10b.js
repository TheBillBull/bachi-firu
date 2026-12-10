/* ============================================================
   Historia de España · ampliaciones · Tema 10 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t10.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t10/" + ref); }
  var S = B.parte.hesp10a.secciones, NU_ = B.parte.hesp10a.nuevas;
  S[0] += "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");
  NU_[1].html += "<h5>Practica: ¿qué bando recibe cada ayuda?</h5>" + w("clasificar", "apoyos");
  NU_[3].html += "<h5>Practica: ¿qué zona?</h5>" + w("clasificar", "zonas");

  var resumen = [
    "La <b>Segunda República</b> (14 de abril de 1931) aprueba una <b>Constitución</b> democrática (9 de diciembre de 1931): Estado integral, laicismo, sufragio universal con voto femenino, una sola cámara.",
    "El <b>bienio reformista</b> (Azaña, 1931-1933) emprende reformas militar, agraria (1932), religiosa, educativa y el <b>Estatuto de Cataluña</b>; choca con la Sanjurjada (1932) y Casas Viejas (1933).",
    "El <b>bienio radical-cedista</b> (1933-1935) frena las reformas; la <b>Revolución de Asturias</b> (octubre de 1934) y el estraperlo precipitan las elecciones de febrero de 1936, que gana el <b>Frente Popular</b>.",
    "El <b>golpe del 17-18 de julio de 1936</b> deja a España dividida en dos zonas y abre una guerra internacionalizada (No Intervención; Alemania e Italia con los sublevados, URSS y Brigadas con la República) que acaba el <b>1 de abril de 1939</b>.",
    "En la zona republicana se pasa de la revolución social al Estado de <b>Largo Caballero</b> y <b>Negrín</b>; en la sublevada, al mando único de <b>Franco</b> y al partido único (Decreto de Unificación, 1937). Consecuencias: cientos de miles de muertos, exilio, represión y dictadura."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "Segunda República y Guerra Civil · 1931-1939",
    autores: [
      { n: "Segunda República", f: "1931-1936", l: "Alcalá-Zamora, Azaña, Lerroux, Gil Robles" },
      { n: "Guerra Civil", f: "1936-1939", l: "Largo Caballero, Negrín; Franco" }
    ],
    obras: ["Constitución de 1931", "Reforma Agraria (1932)"],
    bloques: [
      { t: "Proclamación y Constitución", frases: ["Las municipales de abril de 1931 hunden la monarquía.", "Constitución: Estado integral, laicismo y voto femenino.", "Una sola cámara; presidente de la República."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["14 abr 1931", "Proclamación de la Segunda República"], ["1 oct 1931", "Se aprueba el voto femenino"], ["9 dic 1931", "Constitución"]] } },
      { t: "Bienio reformista (Azaña)", frases: ["Reformas militar, agraria, religiosa, educativa y territorial.", "Oposición de Iglesia, terratenientes y parte del ejército.", "La izquierda anarquista la considera insuficiente."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["10 ago 1932", "Sanjurjada"], ["9 sep 1932", "Reforma Agraria y Estatuto de Cataluña"], ["ene 1933", "Casas Viejas"]] } },
      { t: "Radical-cedista y Frente Popular", frases: ["La derecha gana en 1933 y frena las reformas.", "Octubre de 1934: Asturias y Cataluña.", "El Frente Popular gana en febrero de 1936."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["19 nov 1933", "Elecciones: gana la derecha"], ["5 oct 1934", "Revolución de Asturias"], ["16 feb 1936", "Triunfo del Frente Popular"]] } },
      { t: "Golpe y fases militares", frases: ["Golpe parcial: España queda dividida en dos zonas.", "Los sublevados avanzan; la República ataca para romper el cerco.", "Ebro (1938) y Cataluña (1939) deciden la guerra."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["17 jul 1936", "Golpe de Estado"], ["26 abr 1937", "Bombardeo de Guernica"], ["25 jul 1938", "Comienza la batalla del Ebro"], ["1 abr 1939", "Fin de la guerra"]] } },
      { t: "Dos zonas, apoyos exteriores", frases: ["Sublevados: mando de Franco y partido único.", "República: de la revolución al Estado de Negrín.", "No Intervención; ayuda alemana e italiana frente a la soviética."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1 oct 1936", "Franco, jefe del Gobierno del Estado"], ["19 abr 1937", "Decreto de Unificación"], ["17 may 1937", "Gobierno de Negrín"]] } },
      { t: "Consecuencias", frases: ["Cientos de miles de muertos (cifras discutidas).", "Unas 450.000 personas al exilio en 1939.", "Represión de posguerra y comienzo de la dictadura."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["26 ene 1939", "Cae Barcelona"], ["9 feb 1939", "Ley de Responsabilidades Políticas"], ["28 mar 1939", "Los sublevados entran en Madrid"]] } }
    ],
    resumen: [
      "La República modernizó el marco legal, pero <b>polarizó</b> a una sociedad desigual y con mucho poder de la Iglesia y del ejército.",
      "El <b>golpe de 1936</b> contra un Gobierno legítimo se convirtió en <b>guerra larga</b> por el reparto del país y la ayuda exterior.",
      "La victoria sublevada llevó a una <b>dictadura</b>, al exilio y a una represión que duró años."
    ],
    conecta: [
      { con: "Tema 9 (Restauración, Dictadura de Primo de Rivera):", rel: "la caída de la monarquía." },
      { con: "Tema 11 (el franquismo):", rel: "nace de la victoria de 1939." }
    ],
    claves: [
      ["Estado integral", "Modelo territorial de 1931: ni unitario ni federal, con autonomías"],
      ["Laicismo", "El Estado no tiene religión oficial (art. 3)"],
      ["Reforma agraria", "Ley de 1932 para expropiar latifundios y asentar campesinos"],
      ["Sanjurjada", "Golpe fracasado del general Sanjurjo en Sevilla (1932)"],
      ["CEDA", "Confederación Española de Derechas Autónomas, de Gil Robles"],
      ["Frente Popular", "Coalición de izquierdas que ganó en febrero de 1936"],
      ["No Intervención", "Acuerdo de 1936 para no enviar armas a España"],
      ["Brigadas Internacionales", "Voluntarios extranjeros que lucharon por la República"],
      ["Decreto de Unificación", "Fusión de Falange y carlistas en un partido único (1937)"],
      ["Exilio republicano", "Salida de cientos de miles de españoles tras la guerra"]
    ],
    cita: { txt: "El Estado español no tiene religión oficial.", autor: "Constitución de 1931", obra: "artículo 3" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Niceto Alcalá-Zamora", "Presidente del Gobierno provisional y luego de la República (1931)"],
        ["Manuel Azaña", "Presidente del Gobierno en el bienio reformista"],
        ["Alejandro Lerroux", "Líder del Partido Radical que gobernó con apoyo de la CEDA"],
        ["José María Gil Robles", "Líder de la CEDA"],
        ["Francisco Largo Caballero", "Socialista; presidente del Gobierno republicano (1936-1937)"],
        ["Juan Negrín", "Socialista; presidente del Gobierno republicano (1937-1939)"],
        ["Emilio Mola", "El «Director» de la conspiración militar de 1936"],
        ["Francisco Franco", "Generalísimo y jefe del Estado en la zona sublevada desde 1936"]
      ]
    },
    reformas: {
      titulo: "Reformas del bienio reformista",
      consigna: "Clasifica cada medida.",
      categorias: ["Religiosa y educativa", "Agraria y laboral"],
      items: [
        { t: "Disolución de la Compañía de Jesús", c: 0 },
        { t: "Ley de Bases de la Reforma Agraria (1932)", c: 1 },
        { t: "Ley del divorcio", c: 0 },
        { t: "Jurados mixtos de Largo Caballero", c: 1 },
        { t: "Misiones Pedagógicas", c: 0 },
        { t: "Instituto de Reforma Agraria", c: 1 },
        { t: "Jornada de 8 horas en el campo", c: 1 },
        { t: "Ley de Confesiones y Congregaciones Religiosas", c: 0 }
      ]
    },
    apoyos: {
      titulo: "Apoyos exteriores",
      consigna: "¿A qué bando ayudó cada uno?",
      categorias: ["Sublevados", "República"],
      items: [
        { t: "Legión Cóndor alemana", c: 0 },
        { t: "Brigadas Internacionales", c: 1 },
        { t: "Corpo Truppe Volontarie italiano", c: 0 },
        { t: "Tanques y aviones soviéticos", c: 1 },
        { t: "Aviación italiana desde Mallorca", c: 0 },
        { t: "Ayuda del México de Cárdenas", c: 1 },
        { t: "Voluntarios portugueses («Viriatos»)", c: 0 },
        { t: "Asesores militares soviéticos", c: 1 }
      ]
    },
    zonas: {
      titulo: "Dos zonas",
      consigna: "Clasifica cada rasgo.",
      categorias: ["Zona sublevada", "Zona republicana"],
      items: [
        { t: "Decreto de Unificación (1937)", c: 0 },
        { t: "Gobierno de Negrín", c: 1 },
        { t: "Junta de Defensa Nacional en Burgos", c: 0 },
        { t: "Colectivizaciones en Cataluña y Aragón", c: 1 },
        { t: "Franco, jefe del Gobierno del Estado (1936)", c: 0 },
        { t: "Hechos de Mayo de 1937 en Barcelona", c: 1 },
        { t: "Fuero del Trabajo (1938)", c: 0 },
        { t: "Estatuto del País Vasco y lehendakari Aguirre", c: 1 }
      ]
    },
    orden10: {
      titulo: "De la proclamación al final de la guerra",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Proclamación de la Segunda República (1931)" },
        { t: "Sanjurjada (1932)" },
        { t: "Revolución de Asturias (1934)" },
        { t: "Victoria del Frente Popular (1936)" },
        { t: "Batalla de Guadalajara (1937)" },
        { t: "Batalla del Ebro (1938)" },
        { t: "Fin de la Guerra Civil (1939)" }
      ]
    },
    quiz10: {
      titulo: "Test del tema 10",
      preguntas: [
        { q: "La Constitución de la Segunda República se aprobó en…", op: ["1931", "1933", "1936", "1939"], ok: 0, porque: "El 9 de diciembre de 1931." },
        { q: "¿Qué modelo territorial estableció la Constitución de 1931?", op: ["Estado integral", "Estado federal", "Estado unitario sin autonomías", "Confederación"], ok: 0, porque: "El Estado integral permitía Estatutos de autonomía." },
        { q: "¿En qué año votaron por primera vez las mujeres en España?", op: ["1933", "1931", "1936", "1923"], ok: 0, porque: "El voto se aprobó en 1931, pero se ejerció por primera vez en las elecciones de noviembre de 1933." },
        { q: "El primer Estatuto de autonomía de la República fue el de…", op: ["Cataluña", "País Vasco", "Galicia", "Andalucía"], ok: 0, porque: "Cataluña, en septiembre de 1932." },
        { q: "La Sanjurjada fue…", op: ["un golpe fracasado de 1932", "una huelga de 1934", "una batalla de 1938", "una ley de 1933"], ok: 0, porque: "Un pronunciamiento en Sevilla el 10 de agosto de 1932." },
        { q: "¿Qué partido liderado por Gil Robles ganó las elecciones de 1933?", op: ["La CEDA", "La Falange", "Esquerra", "El PCE"], ok: 0, porque: "La CEDA fue el partido con más diputados." },
        { q: "La Revolución de Asturias se produjo en…", op: ["octubre de 1934", "febrero de 1936", "julio de 1936", "abril de 1931"], ok: 0, porque: "Fue la respuesta a la entrada de la CEDA en el Gobierno." },
        { q: "¿Qué coalición ganó las elecciones de febrero de 1936?", op: ["El Frente Popular", "La CEDA", "El Partido Radical", "La Falange"], ok: 0, porque: "Republicanos de izquierda, socialistas y comunistas, entre otros." },
        { q: "¿Qué hecho precipitó la decisión final de los conspiradores en julio de 1936?", op: ["El asesinato de Calvo Sotelo", "La Revolución de Asturias", "La Sanjurjada", "El estraperlo"], ok: 0, porque: "Fue el 13 de julio, aunque la conspiración ya existía." },
        { q: "¿Qué batalla supuso una derrota del cuerpo expedicionario italiano?", op: ["Guadalajara", "Jarama", "Ebro", "Teruel"], ok: 0, porque: "En marzo de 1937." },
        { q: "¿Qué ciudad fue bombardeada en abril de 1937 por la Legión Cóndor?", op: ["Guernica", "Teruel", "Badajoz", "Toledo"], ok: 0, porque: "El bombardeo inspiró el cuadro de Picasso." },
        { q: "¿Qué batalla fue la más larga de la guerra?", op: ["El Ebro", "El Jarama", "Brunete", "Teruel"], ok: 0, porque: "Del 25 de julio al 16 de noviembre de 1938." },
        { q: "El Decreto de Unificación (1937) creó…", op: ["FET y de las JONS", "la CEDA", "el Ejército Popular", "la Junta de Defensa Nacional"], ok: 0, porque: "Fusionó Falange y carlistas bajo Franco." },
        { q: "La guerra terminó oficialmente el…", op: ["1 de abril de 1939", "28 de marzo de 1939", "26 de enero de 1939", "16 de noviembre de 1938"], ok: 0, porque: "El 28 de marzo entraron en Madrid; el 1 de abril, último parte de guerra." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["Las mujeres votaron por primera vez en 1931", "La Constitución es de 1931", "El voto femenino se aprobó en 1931", "Las mujeres votaron en 1933"], ok: 0, porque: "Se aprobó en 1931, pero votaron en noviembre de 1933." },
        { q: "¿Cuál es FALSA?", op: ["La Constitución de 1931 estableció un Estado federal", "La Constitución estableció un Estado integral", "Admitía Estatutos de autonomía", "Tenía una sola cámara"], ok: 0, porque: "Era integral, no federal." },
        { q: "¿Cuál es FALSA?", op: ["La Reforma Agraria repartió masivamente la tierra", "Se aprobó en 1932", "Creó el Instituto de Reforma Agraria", "Asentó a pocas familias"], ok: 0, porque: "Fue lenta y asentó a pocas familias." },
        { q: "¿Cuál es FALSA?", op: ["La Sanjurjada triunfó en 1932", "Sanjurjo se sublevó en Sevilla", "La Sanjurjada fracasó", "Fue en agosto de 1932"], ok: 0, porque: "Fracasó en un día." },
        { q: "¿Cuál es FALSA?", op: ["La Revolución de Asturias fue en 1936", "Fue en octubre de 1934", "Fue reprimida por el ejército", "Companys proclamó el Estado Catalán el 6 de octubre"], ok: 0, porque: "Fue en 1934." },
        { q: "¿Cuál es FALSA?", op: ["Franco fue nombrado jefe del Estado en 1939", "Franco fue nombrado jefe del Estado en octubre de 1936", "El Decreto de Unificación es de 1937", "Mola dirigió la conspiración"], ok: 0, porque: "Fue en octubre de 1936; la guerra terminó en 1939." },
        { q: "¿Cuál es FALSA?", op: ["Francia y Reino Unido enviaron armas a la República", "Alemania e Italia ayudaron a los sublevados", "La URSS ayudó a la República", "Francia y Reino Unido promovieron la No Intervención"], ok: 0, porque: "Mantuvieron la No Intervención." },
        { q: "¿Cuál es FALSA?", op: ["Negrín gobernó antes que Largo Caballero", "Largo Caballero presidió el Gobierno desde septiembre de 1936", "Negrín presidió el Gobierno desde mayo de 1937", "Giral presidió el primer Gobierno de la guerra"], ok: 0, porque: "Largo Caballero fue antes; Negrín lo sustituyó en 1937." }
      ]
    },
    tarjetas10: {
      titulo: "Tarjetas del tema 10",
      cartas: [
        { a: "14 de abril de 1931", b: "Proclamación de la Segunda República" },
        { a: "Constitución de 1931", b: "9 de diciembre; Estado integral, laicismo, voto femenino" },
        { a: "Estado integral", b: "Ni unitario ni federal; permite autonomías" },
        { a: "Artículo 26", b: "Sin financiación a la Iglesia y disolución de órdenes con voto especial" },
        { a: "Ley de Bases de la Reforma Agraria", b: "9 de septiembre de 1932; IRA" },
        { a: "Estatuto de Cataluña", b: "Aprobado en septiembre de 1932; Macià presidente de la Generalitat" },
        { a: "Sanjurjada", b: "Golpe fracasado en Sevilla, 10 de agosto de 1932" },
        { a: "Casas Viejas", b: "Enero de 1933; represión de una insurrección anarquista" },
        { a: "CEDA", b: "Partido de derechas de Gil Robles, fundado en 1933" },
        { a: "Bienio radical-cedista", b: "Dic. 1933 – dic. 1935; paraliza reformas" },
        { a: "Revolución de Asturias", b: "Octubre de 1934; mineros; reprimida con el ejército" },
        { a: "Estraperlo", b: "Escándalo de 1935 que hundió al Partido Radical" },
        { a: "Frente Popular", b: "Coalición de izquierdas; gana el 16 de febrero de 1936" },
        { a: "Mola", b: "El «Director» de la conspiración" },
        { a: "Calvo Sotelo", b: "Jefe monárquico asesinado el 13 de julio de 1936" },
        { a: "17-18 de julio de 1936", b: "Golpe de Estado; comienza la Guerra Civil" },
        { a: "No Intervención", b: "Acuerdo de 1936 impulsado por Francia y Reino Unido" },
        { a: "Legión Cóndor", b: "Aviación alemana al servicio de Franco" },
        { a: "Brigadas Internacionales", b: "Voluntarios extranjeros por la República (unos 35.000)" },
        { a: "Largo Caballero", b: "Presidente del Gobierno republicano desde septiembre de 1936" },
        { a: "Negrín", b: "Presidente del Gobierno desde mayo de 1937; «resistir es vencer»" },
        { a: "Hechos de Mayo (1937)", b: "Enfrentamientos en Barcelona entre CNT-POUM y el Gobierno" },
        { a: "Decreto de Unificación (1937)", b: "FET y de las JONS, partido único" },
        { a: "Guernica", b: "Bombardeo del 26 de abril de 1937" },
        { a: "Batalla del Ebro", b: "25 julio – 16 noviembre de 1938" },
        { a: "Barcelona", b: "Cae el 26 de enero de 1939" },
        { a: "1 de abril de 1939", b: "Último parte de guerra de Franco" },
        { a: "La Retirada", b: "Exilio de unas 450.000 personas a Francia en 1939" }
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
  O("hr1", 1, "¿En qué año se proclamó la Segunda República?", ["1931", "1923", "1936", "1939"], 0, ["14 de abril de 1931, tras las elecciones municipales del 12."]);
  O("hr2", 1, "¿Quién presidió el Gobierno provisional de 1931?", ["Niceto Alcalá-Zamora", "Manuel Azaña", "Alejandro Lerroux", "Juan Negrín"], 0, ["Alcalá-Zamora; Azaña presidió después el Gobierno del bienio reformista."]);
  M("hr3", 1, "Empareja cada protagonista con su cargo o papel.", [
    C("Azaña", ["Presidente del Gobierno en el bienio reformista", "Líder de la CEDA", "Director de la conspiración de 1936", "Presidente del Gobierno desde mayo de 1937"], 0),
    C("Gil Robles", ["Presidente del Gobierno en el bienio reformista", "Líder de la CEDA", "Director de la conspiración de 1936", "Presidente del Gobierno desde mayo de 1937"], 1),
    C("Mola", ["Presidente del Gobierno en el bienio reformista", "Líder de la CEDA", "Director de la conspiración de 1936", "Presidente del Gobierno desde mayo de 1937"], 2),
    C("Negrín", ["Presidente del Gobierno en el bienio reformista", "Líder de la CEDA", "Director de la conspiración de 1936", "Presidente del Gobierno desde mayo de 1937"], 3)],
    ["Azaña, bienio reformista; Gil Robles, CEDA; Mola, «el Director»; Negrín, desde mayo de 1937."], "Azaña–bienio reformista; Gil Robles–CEDA; Mola–conspiración; Negrín–1937");
  T("hr4", 1, "Completa: la Constitución de la Segunda República es del año ______.", "Año =", ["1931"], ["Se aprobó el 9 de diciembre de 1931."]);
  O("hr5", 1, "¿Qué estatuto de autonomía se aprobó en 1932?", ["El de Cataluña", "El del País Vasco", "El de Galicia", "El de Andalucía"], 0, ["Septiembre de 1932; el vasco se aprobó ya en la guerra, en 1936."]);
  T("hr6", 1, "Completa: la Revolución de Asturias fue en el año ______.", "Año =", ["1934"], ["Octubre de 1934."]);
  O("hr7", 1, "¿Qué partido lideraba Gil Robles?", ["La CEDA", "El Partido Radical", "Izquierda Republicana", "La Falange"], 0, ["La Confederación Española de Derechas Autónomas, fundada en 1933."]);
  O("hr8", 1, "¿Quién ganó las elecciones de febrero de 1936?", ["El Frente Popular", "La CEDA", "El Partido Radical", "La Falange"], 0, ["Coalición de republicanos de izquierda, socialistas y comunistas, entre otros."]);
  O("hr9", 1, "¿Qué fecha marca el comienzo del golpe de Estado de 1936?", ["17-18 de julio", "14 de abril", "16 de febrero", "1 de abril"], 0, ["Melilla el 17 y el resto de África y de la Península el 18."]);
  O("hr10", 1, "¿Quién fue nombrado Generalísimo y jefe del Gobierno del Estado en la zona sublevada en octubre de 1936?", ["Francisco Franco", "Emilio Mola", "Gonzalo Queipo de Llano", "Miguel Cabanellas"], 0, ["Franco, el 1 de octubre de 1936 en Burgos."]);
  O("hr11", 1, "¿Qué país envió la Legión Cóndor?", ["Alemania", "Italia", "La URSS", "Portugal"], 0, ["Alemania nazi, con aviación y asesores."]);
  O("hr12", 1, "¿A qué bando apoyaron las Brigadas Internacionales?", ["A la República", "A los sublevados", "A ninguno: eran neutrales", "A la Falange"], 0, ["Fueron voluntarios extranjeros que lucharon junto a la República."]);
  T("hr13", 1, "Completa: la guerra terminó en el año ______.", "Año =", ["1939"], ["El 1 de abril de 1939 se firmó el último parte."]);
  T("hr14", 1, "Completa: el Decreto de Unificación es de ______.", "Año =", ["1937"], ["19 de abril de 1937."]);
  O("hr15", 1, "¿Qué ciudad fue bombardeada en abril de 1937 por la aviación alemana?", ["Guernica", "Toledo", "Teruel", "Badajoz"], 0, ["Guernica, el 26 de abril de 1937."]);

  // ---- nivel 2
  V("hr16", 2, "Las mujeres votaron por primera vez en las elecciones de 1931.", false, [
    "Es falso: el voto se aprobó en 1931, pero se estrenó en noviembre de 1933.",
    "Es verdadero: lo reconocía la Constitución y se aplicó enseguida.",
    "Es verdadero: votaron en las municipales de abril de 1931.",
    "Es falso: no votaron hasta la Transición."], 0, ["El artículo 36 reconoció el voto, pero no hubo elecciones generales hasta 1933."], "Falso");
  V("hr17", 2, "La Constitución de 1931 estableció un Estado federal.", false, [
    "Es falso: estableció un Estado integral, con posibilidad de Estatutos.",
    "Es verdadero: reconoció la soberanía de las regiones.",
    "Es verdadero: igual que EE. UU.",
    "Es falso: era un Estado unitario sin autonomías."], 0, ["El Estado integral no es ni unitario ni federal."], "Falso");
  V("hr18", 2, "La Reforma Agraria de 1932 repartió masivamente la tierra entre los jornaleros.", false, [
    "Es falso: fue lenta y asentó a pocas familias.",
    "Es verdadero: se repartieron todos los latifundios.",
    "Es verdadero: solucionó el problema agrario.",
    "Es falso: no se llegó a aprobar ninguna ley."], 0, ["Se aprobó una ley (9 de septiembre de 1932), pero faltó dinero y rapidez."], "Falso");
  V("hr19", 2, "La Sanjurjada fracasó.", true, [
    "Es verdadero: el golpe en Sevilla duró poco y no tuvo apoyo suficiente.",
    "Es falso: derrocó el Gobierno de Azaña.",
    "Es falso: se produjo en 1934.",
    "Es verdadero: se produjo en Barcelona."], 0, ["10 de agosto de 1932, Sevilla; fracasó en un día."], "Verdadero");
  M("hr20", 2, "Empareja cada hecho con su año.", [
    C("Sanjurjada", ["1932", "1933", "1934", "1936"], 0),
    C("Casas Viejas", ["1932", "1933", "1934", "1936"], 1),
    C("Revolución de Asturias", ["1932", "1933", "1934", "1936"], 2),
    C("Victoria del Frente Popular", ["1932", "1933", "1934", "1936"], 3)],
    ["Sanjurjada, 1932; Casas Viejas, enero de 1933; Asturias, 1934; Frente Popular, febrero de 1936."], "Sanjurjada 1932; Casas Viejas 1933; Asturias 1934; Frente Popular 1936");
  O("hr21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Constitución → Sanjurjada → Asturias → Frente Popular",
    "Sanjurjada → Constitución → Asturias → Frente Popular",
    "Asturias → Constitución → Sanjurjada → Frente Popular",
    "Constitución → Asturias → Sanjurjada → Frente Popular"], 0, ["1931, 1932, 1934, 1936."]);
  O("hr22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Jarama → Teruel → Ebro → fin de la guerra",
    "Teruel → Jarama → Ebro → fin de la guerra",
    "Ebro → Jarama → Teruel → fin de la guerra",
    "Jarama → Ebro → Teruel → fin de la guerra"], 0, ["Febrero de 1937, febrero de 1938, julio de 1938 y abril de 1939."]);
  O("hr23", 2, "¿Qué dos países promovieron el acuerdo de No Intervención?", ["Francia y Reino Unido", "Alemania e Italia", "La URSS y México", "Portugal y Estados Unidos"], 0, ["Agosto de 1936; Alemania e Italia lo firmaron, pero no lo cumplieron."]);
  O("hr24", 2, "¿Cuál fue la consecuencia de la No Intervención para la República?", ["Le dificultó comprar armas, a pesar de ser el Gobierno legítimo", "Le dio la ayuda de las democracias", "Le permitió ganar la guerra", "No tuvo ningún efecto"], 0, ["Alemania e Italia ayudaron a los sublevados; las democracias no ayudaron a la República."]);
  O("hr25", 2, "¿Qué batalla supuso una derrota del cuerpo expedicionario italiano?", ["Guadalajara", "Jarama", "Teruel", "Brunete"], 0, ["Marzo de 1937."]);
  O("hr26", 2, "Los Hechos de Mayo de 1937 en Barcelona enfrentaron…", ["a la CNT y al POUM con el Gobierno y el PCE", "a la CEDA con la Falange", "al ejército con la Generalitat", "a Franco con Mola"], 0, ["Terminaron con la caída de Largo Caballero y la llegada de Negrín."]);
  M("hr27", 2, "Empareja cada término con su definición.", [
    C("Estado integral", ["Ni unitario ni federal; admite autonomías", "Escándalo de la ruleta que hundió a los radicales", "Acuerdo de no enviar armas a España", "Jefe del Estado en la zona sublevada"], 0),
    C("Estraperlo", ["Ni unitario ni federal; admite autonomías", "Escándalo de la ruleta que hundió a los radicales", "Acuerdo de no enviar armas a España", "Jefe del Estado en la zona sublevada"], 1),
    C("No Intervención", ["Ni unitario ni federal; admite autonomías", "Escándalo de la ruleta que hundió a los radicales", "Acuerdo de no enviar armas a España", "Jefe del Estado en la zona sublevada"], 2),
    C("Generalísimo", ["Ni unitario ni federal; admite autonomías", "Escándalo de la ruleta que hundió a los radicales", "Acuerdo de no enviar armas a España", "Jefe del Estado en la zona sublevada"], 3)],
    ["Estado integral, estraperlo, No Intervención y Generalísimo."], "Estado integral–autonomías; estraperlo–escándalo; No Intervención–acuerdo; Generalísimo–Franco");
  O("hr28", 2, "¿Cómo se denomina de forma más neutra al bando que se alzó el 18 de julio de 1936?", ["Sublevados", "Cruzados", "Facciosos", "Liberadores"], 0, ["«Sublevados» describe el hecho; los otros términos son valoraciones de uno u otro bando."]);
  O("hr29", 2, "¿Quién presidió el Gobierno republicano desde mayo de 1937?", ["Juan Negrín", "Francisco Largo Caballero", "José Giral", "Manuel Azaña"], 0, ["Negrín sustituyó a Largo Caballero tras los Hechos de Mayo."]);
  T("hr30", 2, "Completa: la batalla más larga de la guerra fue la del ______ (un río).", "Río =", ["Ebro"], ["Del 25 de julio al 16 de noviembre de 1938."]);
  O("hr31", 2, "¿Qué ocurrió el 6 de octubre de 1934 en Barcelona?", ["Companys proclamó el Estado Catalán dentro de la República Federal Española", "Sanjurjo se sublevó", "Se aprobó el Estatuto", "Cayó Barcelona"], 0, ["Fue sofocado en una noche y se suspendió el Estatuto."]);

  // ---- nivel 3
  NU("hr32", 3, "La batalla del Ebro duró del 25 de julio al 16 de noviembre de 1938. ¿Cuántos días pasaron entre ambas fechas?", 114, "días", ["Julio: 6 días (hasta el 31); agosto: 31; septiembre: 30; octubre: 31; noviembre: 16. Total: 6 + 31 + 30 + 31 + 16 = 114."], "114 días");
  NU("hr33", 3, "El voto femenino se aprobó el 1 de octubre de 1931 por 161 votos a favor y 121 en contra. ¿Cuántos votos de diferencia hubo?", 40, "votos", ["161 − 121 = 40."], "40 votos");
  NU("hr34", 3, "La guerra se extendió del 18 de julio de 1936 al 1 de abril de 1939. ¿Cuántos meses completos pasaron?", 32, "meses", ["Del 18 de julio de 1936 al 18 de marzo de 1939 hay 32 meses; hasta el 18 de abril serían 33, pero el 1 de abril es antes."], "32 meses completos");
  NU("hr35", 3, "La Constitución se aprobó el 9 de diciembre de 1931 y la Ley de Bases de la Reforma Agraria el 9 de septiembre de 1932. ¿Cuántos meses pasaron?", 9, "meses", ["De diciembre a septiembre del año siguiente: 9 meses exactos."], "9 meses");
  NU("hr36", 3, "Entre la proclamación de la República (1931) y el golpe de Estado (1936), ¿cuántos años transcurrieron?", 5, "años", ["1936 − 1931 = 5."], "5 años");
  NU("hr37", 3, "Entre el golpe de 1936 y el Decreto de Unificación (1937) pasaron unos meses; si el golpe fue en julio de 1936 y el Decreto en abril de 1937, ¿cuántos meses transcurrieron?", 9, "meses", ["De julio de 1936 a abril de 1937: 9 meses."], "9 meses");
  O("hr38", 3, "Texto: «El Estado español no tiene religión oficial» (fragmento). ¿De qué artículo de la Constitución de 1931 procede?", [
    "Del artículo 3",
    "Del artículo 36",
    "Del artículo 48",
    "Del artículo 1"], 0, ["Art. 3: sin religión oficial. El 36 trata del sufragio y el 48 de la enseñanza."], "Artículo 3");
  O("hr39", 3, "Texto: «Los ciudadanos de uno y otro sexo, mayores de veintitrés años, tendrán los mismos derechos electorales» (fragmento). ¿Qué consecuencia tuvo?", [
    "El voto de las mujeres en las elecciones de 1933",
    "El voto de las mujeres desde 1923",
    "La prohibición del voto femenino en 1934",
    "La unificación de los partidos"], 0, ["Art. 36. Las mujeres votaron por primera vez en noviembre de 1933."], "Voto femenino desde 1933");
  O("hr40", 3, "Texto: «Proclamo el Estado Catalán dentro de la República Federal Española» (fragmento adaptado). ¿Quién lo dijo y cuándo?", [
    "Companys, el 6 de octubre de 1934",
    "Macià, el 14 de abril de 1931",
    "Azaña, en 1932",
    "Companys, en julio de 1936"], 0, ["Octubre de 1934: la proclamación fue sofocada en una noche."], "Companys, 6 de octubre de 1934");
  O("hr41", 3, "¿Cuál fue el detonante de la huelga revolucionaria de octubre de 1934?", [
    "La entrada de ministros de la CEDA en el Gobierno",
    "El golpe de Sanjurjo",
    "La victoria del Frente Popular",
    "El asesinato de Calvo Sotelo"], 0, ["El 4 de octubre de 1934 entraron tres ministros de la CEDA."]);
  V("hr42", 3, "La conspiración militar contra la República empezó solo después del asesinato de Calvo Sotelo.", false, [
    "Es falso: el general Mola la organizaba desde la primavera de 1936.",
    "Es verdadero: no hubo ninguna planificación previa.",
    "Es verdadero: la preparó el Gobierno.",
    "Es falso: la conspiración fue de 1934."], 0, ["El asesinato (13 de julio) fue un detonante, pero la trama ya existía."], "Falso");
  V("hr43", 3, "Largo Caballero presidió el Gobierno republicano antes que Negrín.", true, [
    "Es verdadero: Largo Caballero desde septiembre de 1936 y Negrín desde mayo de 1937.",
    "Es falso: Negrín fue primero.",
    "Es falso: eran del mismo Gobierno.",
    "Es verdadero: lo sustituyó Azaña."], 0, ["Los Hechos de Mayo de 1937 provocaron el cambio."], "Verdadero");
  O("hr44", 3, "¿Por qué se debilitó el control del Estado republicano en el verano de 1936?", [
    "Porque el golpe dejó a la República sin parte del ejército y de la policía, y los sindicatos y comités tomaron la calle",
    "Porque el Gobierno disolvió voluntariamente los partidos",
    "Porque Franco ya gobernaba toda España",
    "Porque las Brigadas Internacionales tomaron el poder"], 0, ["La sublevación y el armamento de los sindicatos crearon poderes paralelos."]);
  R("hr45", "Explica los rasgos principales de la Constitución de 1931 y de las reformas del bienio reformista. (Pregunta tipo PAU)", 9, [
    { t: "Contexto: proclamación de la República (14 de abril de 1931) y Cortes constituyentes", p: 0.3 },
    { t: "Constitución (9 de diciembre de 1931): democracia, Estado integral, laicismo, voto femenino", p: 0.5 },
    { t: "Reformas: militar, agraria (1932), religiosa, educativa y Estatuto de Cataluña", p: 0.5 },
    { t: "Oposición y dificultades: Sanjurjada, Casas Viejas, Iglesia y terratenientes", p: 0.5 },
    { t: "Conclusión: modernización y polarización", p: 0.2 }],
    ["Contexto.", "Constitución.", "Reformas.", "Oposición.", "Conclusión."], "Modernizó el marco legal pero polarizó la sociedad");
  R("hr46", "Explica el bienio radical-cedista, la Revolución de Octubre de 1934 y el triunfo del Frente Popular. (Pregunta tipo PAU)", 9, [
    { t: "Elecciones de 1933: causas de la victoria de la derecha (izquierda dividida, abstención)", p: 0.4 },
    { t: "Política: paralización de reformas; Lerroux y la CEDA", p: 0.4 },
    { t: "Octubre de 1934: entrada de la CEDA, Asturias y Cataluña, represión", p: 0.5 },
    { t: "Estraperlo, disolución de las Cortes y Frente Popular (febrero de 1936)", p: 0.5 },
    { t: "Conclusión: polarización y pérdida de confianza", p: 0.2 }],
    ["Elecciones.", "Política.", "Octubre.", "Frente Popular.", "Conclusión."], "Polarización creciente entre 1933 y 1936");
  R("hr47", "Explica el golpe de Estado de julio de 1936 y la dimensión internacional de la Guerra Civil. (Pregunta tipo PAU)", 9, [
    { t: "Antecedentes: violencia política, conspiración (Mola) y asesinato de Calvo Sotelo", p: 0.4 },
    { t: "Golpe del 17-18 de julio: triunfa en unas zonas y fracasa en otras; dos zonas", p: 0.4 },
    { t: "No Intervención (Francia y Reino Unido)", p: 0.4 },
    { t: "Apoyos: Alemania e Italia con los sublevados; URSS y Brigadas con la República", p: 0.6 },
    { t: "Conclusión: la ayuda exterior alargó y condicionó la guerra", p: 0.2 }],
    ["Antecedentes.", "Golpe.", "No Intervención.", "Apoyos.", "Conclusión."], "Una guerra civil con dimensión europea");
  R("hr48", "Explica el desarrollo de la Guerra Civil y sus consecuencias. (Pregunta tipo PAU)", 9, [
    { t: "Fases: Madrid, Jarama y Guadalajara, norte, Teruel, Ebro y Cataluña", p: 0.5 },
    { t: "Zona republicana: Largo Caballero, Negrín y Hechos de Mayo", p: 0.4 },
    { t: "Zona sublevada: Franco, Decreto de Unificación, partido único", p: 0.4 },
    { t: "Consecuencias: víctimas, exilio (Retirada), represión y economía", p: 0.5 },
    { t: "Conclusión: victoria sublevada y comienzo de la dictadura", p: 0.2 }],
    ["Fases.", "Zona republicana.", "Zona sublevada.", "Consecuencias.", "Conclusión."], "De la guerra a la dictadura");
  R("hr49", "Comenta el texto de la Constitución de 1931 (arts. 1, 3, 26 y 36): clasifícalo, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: texto jurídico-político, público, Cortes constituyentes", p: 0.4 },
    { t: "Contexto: primer año de la República, tras Alfonso XIII y la Dictadura", p: 0.4 },
    { t: "Ideas: democracia, Estado integral, laicismo y voto de las mujeres", p: 0.5 },
    { t: "Relación: bienio reformista, polarización religiosa, elecciones de 1933", p: 0.4 },
    { t: "Conclusión: Constitución avanzada pero sin consenso", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Una constitución avanzada que no tuvo consenso");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Constitución de 1931", ancha: true,
      tabla: { cab: ["Tema", "Qué establece"], filas: [
        ["Fecha", "9 de diciembre de 1931 (125 artículos)"],
        ["Territorio", "Estado integral, con Estatutos"],
        ["Religión", "Sin religión oficial; art. 26"],
        ["Sufragio", "Universal desde los 23 años, con mujeres"],
        ["Cortes", "Una sola cámara"]
      ] } },
    { titulo: "Tres periodos de la República", ancha: true,
      tabla: { cab: ["", "Reformista", "Radical-cedista", "Frente Popular"], filas: [
        ["Años", "1931-1933", "1933-1935", "1936"],
        ["Líder", "Azaña", "Lerroux y Gil Robles", "Azaña y Casares Quiroga"],
        ["Hecho clave", "Sanjurjada, Casas Viejas", "Asturias (1934)", "Golpe (julio)"]
      ] } },
    { titulo: "Las fases de la guerra",
      pasos: ["Jul.-nov. 1936: Madrid resiste.", "1937: Jarama, Guadalajara y frente norte.", "1938: Teruel, Aragón y Ebro.", "1939: Cataluña, Madrid y fin (1 de abril)."],
      nota: "Los sublevados avanzan; la República ataca para romper el cerco." },
    { titulo: "Apoyos exteriores", ancha: true,
      tabla: { cab: ["", "Sublevados", "República"], filas: [
        ["Países", "Alemania e Italia", "URSS y México"],
        ["Fuerzas", "Legión Cóndor, CTV", "Brigadas Internacionales"],
        ["Democracias", "No intervienen", "No intervienen"]
      ] } },
    { titulo: "Dos zonas", ancha: true,
      tabla: { cab: ["", "Sublevada", "Republicana"], filas: [
        ["Mando", "Franco (1936)", "Giral, Largo Caballero y Negrín"],
        ["Partido", "FET y de las JONS (1937)", "Pluralismo"],
        ["Hecho clave", "Decreto de Unificación", "Hechos de Mayo (1937)"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Las mujeres votaron por primera vez en 1931", bien: "Votaron en noviembre de 1933", por: "El voto se aprobó en 1931." },
        { mal: "La Constitución de 1931 era federal", bien: "Estado integral", por: "Ni unitario ni federal." },
        { mal: "La guerra empezó en 1934 con Asturias", bien: "El golpe fue el 17-18 de julio de 1936", por: "Asturias (1934) es un antecedente." }
      ] }
  ];

  B.registrar("historia_esp", "t10", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: NU_,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
