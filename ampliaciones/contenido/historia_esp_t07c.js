/* ============================================================
   Historia de España · ampliaciones · Tema 7 (parte C)
   Ficha de un vistazo, resumen, actividades, ejercicios nuevos (r1-r40), lámina y fusión con el registro de
   historia_esp_t07.js (que conserva su contenido: línea del tiempo, diagramas, comentario guiado y 7 ejercicios).
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla HECHOS
   de herramientas/verificar_historia_esp_t7.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t7/" + ref); }
  B.parte = B.parte || {};
  var P = B.parte.hesp7b, S = P.secciones, NU = P.nuevas;
  function sec(n) { return NU.filter(function (x) { return x.h.indexOf(n + ". ") === 0; })[0]; }

  sec(9).html += "<h5>Practica: ¿a quién pertenece cada hecho?</h5>" + w("clasificar", "clas7") + w("emparejar", "personajes7");
  sec(10).html += "<h5>Practica: ordena la guerra del 98</h5>" + w("orden", "orden98");
  sec(12).html += "<h5>Comprueba el comentario</h5>" + w("quiz", "fuente7");

  var resumen = [
    "El <b>pronunciamiento de Sagunto</b> (29 de diciembre de 1874) restaura a los Borbones en <b>Alfonso XII</b>; <b>Cánovas</b> diseña un sistema para dar estabilidad a las élites: <b>Constitución de 1876</b> (soberanía compartida, vigente hasta 1923).",
    "El <b>turnismo</b> (Cánovas, conservadores; Sagasta, liberales) se sostiene con el <b>caciquismo</b> y el <b>pucherazo</b>. El <b>Pacto del Pardo (1885)</b> salva el sistema ante la muerte del rey y abre la <b>regencia de María Cristina</b>; el <b>sufragio universal masculino (1890)</b> no lo democratiza.",
    "Quedan fuera republicanos, carlistas y el <b>movimiento obrero</b> (PSOE 1879, UGT 1888, anarquismo) y surgen los <b>nacionalismos</b>: <b>Bases de Manresa (1892)</b> y <b>PNV (1895)</b>.",
    "La guerra de Cuba (<b>Grito de Baire, 1895</b>), el <b>Maine</b> y las derrotas de Cavite y Santiago acaban en el <b>Tratado de París (10 de diciembre de 1898)</b>: se pierden Cuba, Puerto Rico, Guam y Filipinas.",
    "El 98 deja el <b>regeneracionismo</b> (Costa, <em>Oligarquía y caciquismo</em>, 1901) y la Generación del 98; el sistema sobrevive, desprestigiado, hasta <b>1923</b>."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "La Restauración borbónica · 1874-1902",
    autores: [
      { n: "Alfonso XII", f: "1875-1885", l: "Rey «pacificador»; muere con 27 años" },
      { n: "María Cristina", f: "1885-1902", l: "Regente hasta la mayoría de edad de Alfonso XIII" },
      { n: "Cánovas y Sagasta", f: "1875-1902", l: "Jefes de los partidos Conservador y Liberal" }
    ],
    obras: ["Constitución de 1876", "Oligarquía y caciquismo (1901)"],
    bloques: [
      { t: "Inicio y Constitución", frases: ["Cánovas prepara el regreso de los Borbones.", "Sagunto restaura a Alfonso XII.", "La Constitución de 1876 es flexible y duradera."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1874", "Manifiesto de Sandhurst y pronunciamiento de Sagunto"], ["1876", "Constitución (soberanía compartida)"], ["1876", "Fin de la guerra carlista"], ["1878", "Paz de Zanjón"]] } },
      { t: "Turnismo y caciquismo", frases: ["Conservadores y liberales se turnan pactando.", "El caciquismo y el pucherazo falsean las elecciones.", "El sufragio universal masculino no cambia nada."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1881", "Primer turno: Sagasta"], ["1885", "Pacto del Pardo y regencia"], ["1890", "Sufragio universal masculino"], ["1897", "Asesinato de Cánovas"]] } },
      { t: "Oposición al sistema", frases: ["Republicanos y carlistas pierden peso.", "Crece el movimiento obrero.", "Nacen los nacionalismos catalán y vasco."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1879", "Fundación del PSOE"], ["1888", "Fundación de la UGT"], ["1892", "Bases de Manresa"], ["1895", "Fundación del PNV"]] } },
      { t: "Cuba y el desastre del 98", frases: ["La insurrección cubana desgasta a España.", "EE. UU. interviene tras el Maine.", "El Tratado de París liquida el imperio."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1895", "Grito de Baire"], ["1898", "Explosión del Maine"], ["1898", "Tratado de París"], ["1899", "Venta de las islas del Pacífico a Alemania"]] } },
      { t: "Economía y sociedad", frases: ["Sociedad agraria con élites propietarias.", "Industria textil catalana y siderurgia vasca.", "Proteccionismo: arancel de 1891."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1878", "La filoxera llega a España"], ["1887", "Ley de Asociaciones"], ["1889", "Código Civil"], ["1891", "Arancel proteccionista"]] } },
      { t: "Regeneracionismo y balance", frases: ["Costa critica la oligarquía y el caciquismo.", "La Generación del 98 reflexiona sobre España.", "El sistema sobrevive hasta 1923."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1890", "Mallada: Los males de la patria"], ["1900", "Costa: Liga Nacional de Productores"], ["1901", "Costa: Oligarquía y caciquismo"], ["1902", "Alfonso XIII jura la Constitución"]] } }
    ],
    resumen: [
      "Un sistema <b>estable pero no democrático</b>: turno pactado, caciquismo y pucherazo.",
      "Deja fuera al movimiento obrero, a los republicanos y a los nacionalismos.",
      "El <b>98</b> no derriba el sistema, pero lo desprestigia y abre el regeneracionismo."
    ],
    conecta: [
      { con: "Tema 6 (Sexenio Democrático):", rel: "el fracaso de la República lleva a Sagunto." },
      { con: "Tema 9 (crisis de la Restauración):", rel: "continúa con el desgaste del turnismo desde 1902." }
    ],
    claves: [
      ["Turnismo", "Alternancia pactada en el poder entre conservadores y liberales"],
      ["Caciquismo", "Red de notables locales que controla el voto a cambio de favores"],
      ["Pucherazo", "Manipulación de actas y votos para dar el resultado previsto"],
      ["Encasillado", "Reparto previo de candidatos por distrito desde Gobernación"],
      ["Soberanía compartida", "Principio de 1876: el poder lo ejercen el Rey y las Cortes"],
      ["Pacto del Pardo", "Acuerdo de 1885 entre Cánovas y Sagasta para salvar el turno"],
      ["Regeneracionismo", "Movimiento que pedía modernizar España tras el 98"],
      ["Bases de Manresa", "Programa autonomista catalán de 1892"],
      ["Desastre del 98", "Pérdida de Cuba, Puerto Rico, Guam y Filipinas"]
    ],
    cita: { txt: "Sea cual fuere mi suerte, no dejaré de ser buen español, ni, como todos mis antepasados, buen católico, ni, como hombre del siglo, verdaderamente liberal.", autor: "Alfonso de Borbón", obra: "Manifiesto de Sandhurst, 1 de diciembre de 1874 (fragmento adaptado)" }
  };

  // ---------------------------------------------------------------- actividades
  var datos = {
    personajes7: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Antonio Cánovas del Castillo", "Arquitecto del sistema y jefe conservador"],
        ["Práxedes Mateo Sagasta", "Jefe liberal y gobierno del Parlamento largo"],
        ["Arsenio Martínez Campos", "General de Sagunto (1874) y de la Paz de Zanjón (1878)"],
        ["María Cristina de Habsburgo", "Regente de Alfonso XIII (1885-1902)"],
        ["José Martí", "Organizador de la insurrección cubana de 1895"],
        ["Valeriano Weyler", "Capitán general de Cuba (1896): la reconcentración"],
        ["Joaquín Costa", "Regeneracionista, autor de Oligarquía y caciquismo"],
        ["Michele Angiolillo", "Anarquista que asesinó a Cánovas (1897)"]
      ]
    },
    clas7: {
      titulo: "Fuera del sistema: ¿qué fuerza es?",
      consigna: "Clasifica cada dato en su corriente.",
      categorias: ["Movimiento obrero", "Nacionalismos"],
      items: [
        { t: "PSOE (1879)", c: 0 }, { t: "UGT (1888)", c: 0 }, { t: "Atentado del Liceo (1893)", c: 0 }, { t: "Pablo Iglesias", c: 0 },
        { t: "Bases de Manresa (1892)", c: 1 }, { t: "PNV (1895)", c: 1 }, { t: "Sabino Arana", c: 1 }, { t: "Centre Català (1882)", c: 1 }
      ]
    },
    orden98: {
      titulo: "De Zanjón al Tratado de París",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Paz de Zanjón (1878)" },
        { t: "Abolición de la esclavitud en Cuba (1886)" },
        { t: "Grito de Baire (1895)" },
        { t: "Weyler, capitán general de Cuba (1896)" },
        { t: "Autonomía para Cuba y Puerto Rico (1897)" },
        { t: "Explosión del Maine, Cavite y Santiago (1898)" },
        { t: "Tratado de París (1898)" }
      ]
    },
    fuente7: {
      titulo: "Comenta la fuente",
      preguntas: [
        { q: "El Manifiesto de Sandhurst es un texto…", op: ["político: un manifiesto público", "jurídico: una ley", "literario: una novela", "económico: un presupuesto"], ok: 0, porque: "Es una fuente primaria política con la que Alfonso se presenta a los españoles." },
        { q: "¿Quién lo redactó realmente?", op: ["Cánovas del Castillo", "Sagasta", "Martínez Campos", "Pablo Iglesias"], ok: 0, porque: "Lo firma Alfonso, pero lo escribe Cánovas." },
        { q: "¿Por qué se presenta Alfonso como «católico» y «liberal» a la vez?", op: ["Para atraer a la Iglesia y a los moderados y progresistas", "Para convocar una República", "Para pedir la ayuda de Estados Unidos", "Para apoyar a los carlistas"], ok: 0, porque: "Busca ser el rey de todos y no de una sola facción." },
        { q: "¿Qué ocurrió pocas semanas después del manifiesto?", op: ["El pronunciamiento de Sagunto (29 de diciembre de 1874)", "La Constitución de 1869", "La Paz de Zanjón", "El Tratado de París"], ok: 0, porque: "Martínez Campos proclamó rey a Alfonso XII." }
      ]
    },
    quiz7b: {
      titulo: "Test del tema 7 (segunda parte)",
      preguntas: [
        { q: "¿En qué año se promulgó la Constitución de la Restauración?", op: ["1876", "1869", "1845", "1888"], ok: 0, porque: "El 30 de junio de 1876; estuvo vigente hasta 1923." },
        { q: "¿Qué partido lideraba Sagasta?", op: ["El Liberal", "El Conservador", "El Carlista", "El PNV"], ok: 0, porque: "Cánovas, el Conservador; Sagasta, el Liberal." },
        { q: "El Pacto del Pardo se firmó en…", op: ["1885", "1874", "1895", "1902"], ok: 0, porque: "Noviembre de 1885, al morir Alfonso XII." },
        { q: "¿Qué ley reconoció el sufragio universal masculino?", op: ["La de 1890, de un gobierno liberal", "La de 1876, de Cánovas", "La de 1869", "La de 1931"], ok: 0, porque: "Fue una ley liberal de 1890: los varones de más de 25 años." },
        { q: "¿Qué fundó Pablo Iglesias en 1879?", op: ["El PSOE", "La UGT", "El PNV", "La CNT"], ok: 0, porque: "La UGT es de 1888 y la CNT, de 1910." },
        { q: "Las Bases de Manresa eran…", op: ["un programa autonomista catalán", "un programa vasco independentista", "una ley de Cánovas", "una alianza obrera"], ok: 0, porque: "Aprobadas en 1892 por la Unió Catalanista." },
        { q: "El PNV lo funda…", op: ["Sabino Arana, en 1895", "Valentí Almirall, en 1882", "Joaquín Costa, en 1901", "Pablo Iglesias, en 1879"], ok: 0, porque: "El nacionalismo vasco nace con Arana." },
        { q: "El Grito de Baire fue en…", op: ["1895", "1868", "1878", "1898"], ok: 0, porque: "24 de febrero de 1895, en Cuba." },
        { q: "El Tratado de París se firmó el…", op: ["10 de diciembre de 1898", "15 de febrero de 1898", "1 de mayo de 1898", "24 de febrero de 1895"], ok: 0, porque: "Puso fin a la guerra con Estados Unidos." },
        { q: "¿Qué territorio NO perdió España en 1898?", op: ["Marruecos (el Protectorado es de 1912)", "Cuba", "Puerto Rico", "Filipinas"], ok: 0, porque: "El Protectorado de Marruecos es posterior (1912)." },
        { q: "¿Quién escribió «Oligarquía y caciquismo»?", op: ["Joaquín Costa", "Miguel de Unamuno", "Sabino Arana", "Sagasta"], ok: 0, porque: "Costa, en 1901." },
        { q: "El regeneracionismo pedía…", op: ["modernizar España y acabar con el caciquismo", "restaurar la Inquisición", "una república federal", "unirse a Estados Unidos"], ok: 0, porque: "Escuela, despensa y fin de la oligarquía." },
        { q: "La regencia de María Cristina terminó en…", op: ["1902", "1885", "1898", "1923"], ok: 0, porque: "Cuando Alfonso XIII cumplió 16 años." },
        { q: "El anarquista Angiolillo asesinó en 1897 a…", op: ["Cánovas", "Sagasta", "Alfonso XII", "Weyler"], ok: 0, porque: "En el balneario de Santa Águeda." }
      ]
    },
    errores7: {
      titulo: "Encuentra el error (segunda tanda)",
      preguntas: [
        { q: "«El Manifiesto de Sandhurst proclamó rey a Alfonso XII.»", op: ["Falso: lo proclamó el pronunciamiento de Sagunto", "Es correcto", "Falso: lo proclamó Sagasta", "Falso: fue en 1895"], ok: 0, porque: "El manifiesto anuncia el programa; el pronunciamiento de Sagunto (29 de diciembre de 1874) lo hace rey." },
        { q: "«La Constitución de 1876 estableció la soberanía nacional.»", op: ["Falso: fue soberanía compartida entre Rey y Cortes", "Es correcto", "Falso: fue soberanía del Rey", "Falso: era de 1845"], ok: 0, porque: "La soberanía nacional es de 1869." },
        { q: "«Sagasta era el jefe de los conservadores.»", op: ["Falso: Cánovas era conservador y Sagasta liberal", "Es correcto", "Falso: lo eran los dos", "Falso: ninguno"], ok: 0, porque: "Apréndelos en pareja." },
        { q: "«El sufragio universal de 1890 incluyó a las mujeres.»", op: ["Falso: fue solo masculino; las mujeres votan en 1933", "Es correcto", "Falso: no existió", "Falso: fue en 1876"], ok: 0, porque: "Para varones de más de 25 años." },
        { q: "«Las Bases de Manresa son de 1895 y del País Vasco.»", op: ["Falso: son de 1892 y de Cataluña; 1895 es el PNV", "Es correcto", "Falso: son de Galicia", "Falso: son de 1876"], ok: 0, porque: "No cruces los dos nacionalismos." },
        { q: "«El Tratado de París se firmó en 1895.»", op: ["Falso: fue el 10 de diciembre de 1898", "Es correcto", "Falso: fue en 1878", "Falso: fue en 1902"], ok: 0, porque: "1895 es el Grito de Baire." },
        { q: "«Costa fundó el PSOE.»", op: ["Falso: lo fundó Pablo Iglesias en 1879", "Es correcto", "Falso: lo fundó Sagasta", "Falso: lo fundó Cánovas"], ok: 0, porque: "Costa es el regeneracionista de «escuela y despensa»." },
        { q: "«Tras el 98 el sistema de la Restauración desapareció.»", op: ["Falso: sobrevivió, desprestigiado, hasta 1923", "Es correcto", "Falso: cayó en 1902", "Falso: se reforzó mucho"], ok: 0, porque: "Hubo crisis, no derrumbe inmediato." }
      ]
    },
    tj7b: {
      titulo: "Tarjetas del tema 7",
      cartas: [
        { a: "Sandhurst", b: "Manifiesto de Alfonso de Borbón (1 de diciembre de 1874), redactado por Cánovas" },
        { a: "Sagunto", b: "Pronunciamiento de Martínez Campos, 29 de diciembre de 1874" },
        { a: "Constitución de 1876", b: "Soberanía compartida; vigente hasta 1923" },
        { a: "Fin de la guerra carlista", b: "Febrero de 1876: derrota de Carlos VII" },
        { a: "Ley de 21 de julio de 1876", b: "Abolición de los fueros vascos" },
        { a: "Paz de Zanjón", b: "1878: fin de la guerra de los Diez Años en Cuba" },
        { a: "PSOE", b: "1879, Pablo Iglesias" },
        { a: "Primer turno", b: "1881: gobierno de Sagasta" },
        { a: "Pacto del Pardo", b: "1885: salvar el turno tras la muerte de Alfonso XII" },
        { a: "María Cristina", b: "Regente de 1885 a 1902" },
        { a: "Alfonso XIII", b: "Nace el 17 de mayo de 1886; jura la Constitución en 1902" },
        { a: "UGT", b: "1888: sindicato socialista" },
        { a: "Parlamento largo", b: "Sagasta, 1885-1890: Asociaciones, Jurado, Código Civil, sufragio" },
        { a: "Sufragio universal masculino", b: "1890: varones mayores de 25 años" },
        { a: "Arancel de 1891", b: "Proteccionista: trigo, textil y hierro" },
        { a: "Bases de Manresa", b: "1892: autonomía para Cataluña" },
        { a: "Liceo", b: "Atentado anarquista en Barcelona, 1893" },
        { a: "PNV", b: "1895: Sabino Arana" },
        { a: "Grito de Baire", b: "24 de febrero de 1895: insurrección cubana" },
        { a: "Weyler", b: "Capitán general de Cuba (1896): reconcentración" },
        { a: "Angiolillo", b: "Anarquista que asesinó a Cánovas el 8 de agosto de 1897" },
        { a: "Maine", b: "Acorazado de EE. UU. que explota en La Habana (15 de febrero de 1898)" },
        { a: "Cavite y Santiago", b: "Escuadras destruidas el 1 de mayo y el 3 de julio de 1898" },
        { a: "Tratado de París", b: "10 de diciembre de 1898: se pierden Cuba, Puerto Rico, Guam y Filipinas" },
        { a: "Costa", b: "Regeneracionista: Oligarquía y caciquismo (1901)" }
      ]
    }
  };

  // ---------------------------------------------------------------- ejercicios nuevos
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
  function NUM(id, nv, enun, valor, unidad, pasos, res) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "num", etiqueta: unidad, valor: valor, unidad: unidad }, pasos: pasos, resultado: res });
  }

  // ---- nivel 1
  O("r1", 1, "¿Quién redactó el Manifiesto de Sandhurst (1 de diciembre de 1874), firmado por Alfonso de Borbón?", ["Cánovas del Castillo", "Sagasta", "Martínez Campos", "Pablo Iglesias"], 0, ["Alfonso lo firma desde Sandhurst, pero el texto es obra de Cánovas, que preparaba la restauración «legal»."]);
  T("r2", 1, "Completa: la Constitución de 1876 estuvo en vigor hasta ______ (año).", "Año =", ["1923"], ["Se promulgó en 1876 y duró 47 años, hasta 1923."]);
  O("r3", 1, "¿Qué partido dirigía Sagasta?", ["El Partido Liberal", "El Partido Conservador", "El Partido Carlista", "El PNV"], 0, ["Cánovas dirigía el Conservador y Sagasta el Liberal."]);
  M("r4", 1, "Empareja cada personaje con su organización.", [
    C("Cánovas", ["Partido Conservador", "Partido Liberal", "PSOE y UGT", "PNV"], 0),
    C("Sagasta", ["Partido Conservador", "Partido Liberal", "PSOE y UGT", "PNV"], 1),
    C("Pablo Iglesias", ["Partido Conservador", "Partido Liberal", "PSOE y UGT", "PNV"], 2),
    C("Sabino Arana", ["Partido Conservador", "Partido Liberal", "PSOE y UGT", "PNV"], 3)],
    ["Cánovas, conservadores; Sagasta, liberales; Pablo Iglesias, PSOE (1879) y UGT (1888); Sabino Arana, PNV (1895)."], "Cánovas–Conservador; Sagasta–Liberal; Iglesias–PSOE/UGT; Arana–PNV");
  O("r5", 1, "¿En qué año se firmó la Paz de Zanjón?", ["1878", "1868", "1895", "1898"], 0, ["Puso fin a la guerra de los Diez Años (1868-1878)."]);
  O("r6", 1, "¿Qué es el «pucherazo»?", ["Manipulación de actas o votos para dar el resultado previsto", "Un impuesto sobre el trigo", "El reparto de candidatos entre distritos", "Una ley de prensa"], 0, ["El reparto de candidatos es el encasillado; el pucherazo es el fraude en las actas."]);
  T("r7", 1, "Completa: el Tratado de París se firmó en el año ______.", "Año =", ["1898"], ["10 de diciembre de 1898."]);
  O("r8", 1, "¿Qué acorazado de Estados Unidos explotó en La Habana el 15 de febrero de 1898?", ["El Maine", "El Reina Cristina", "El Virginia", "El Numancia"], 0, ["Estados Unidos culpó a España y declaró la guerra en abril. El Reina Cristina era el buque de Montojo en Cavite."]);
  O("r9", 1, "Por el Tratado de París, España perdió…", ["Cuba, Puerto Rico, Guam y Filipinas", "Cuba y Marruecos", "Las islas Canarias", "Solo Cuba"], 0, ["Las Carolinas, Marianas y Palaos se vendieron a Alemania en 1899."]);
  T("r10", 1, "Completa: el sufragio universal de 1890 era solo ______.", "Palabra =", ["masculino"], ["Votaban los varones mayores de 25 años; las mujeres, desde 1933."]);
  O("r11", 1, "¿Quién fundó el PSOE?", ["Pablo Iglesias", "Sabino Arana", "Joaquín Costa", "Cánovas"], 0, ["El PSOE es de 1879 y la UGT, de 1888."]);
  O("r12", 1, "Las Bases de Manresa (1892) pedían…", ["Autonomía política para Cataluña", "La independencia del País Vasco", "La abolición de la monarquía", "El sufragio femenino"], 0, ["Eran el programa del catalanismo de la Unió Catalanista."]);
  M("r13", 1, "Empareja cada hecho con su año.", [
    C("PSOE", ["1879", "1888", "1892", "1895"], 0),
    C("UGT", ["1879", "1888", "1892", "1895"], 1),
    C("Bases de Manresa", ["1879", "1888", "1892", "1895"], 2),
    C("PNV", ["1879", "1888", "1892", "1895"], 3)],
    ["PSOE 1879; UGT 1888; Bases de Manresa 1892; PNV 1895."], "PSOE 1879; UGT 1888; Manresa 1892; PNV 1895");
  O("r14", 1, "«Escuela y despensa» es una expresión de…", ["Joaquín Costa", "Unamuno", "Cánovas", "Martínez Campos"], 0, ["Resume el programa regeneracionista de Costa."]);

  // ---- nivel 2
  V("r15", 2, "La Constitución de 1876 estableció la soberanía nacional.", false, [
    "Es falso: estableció la soberanía compartida entre el Rey y las Cortes.",
    "Es verdadero: es copia de la de 1869.",
    "Es verdadero: no había rey.",
    "Es falso: no existió Constitución."], 0, ["La soberanía nacional es de 1869."], "Falso");
  V("r16", 2, "El Pacto del Pardo (1885) garantizó la regencia de María Cristina y la continuidad del turno.", true, [
    "Es verdadero: Cánovas cedió el gobierno a Sagasta.",
    "Es falso: lo firmaron republicanos y carlistas.",
    "Es falso: acabó con los partidos dinásticos.",
    "Es verdadero: se firmó en 1898."], 0, ["Se hizo al morir Alfonso XII, el 25 de noviembre de 1885."], "Verdadero");
  V("r17", 2, "El caciquismo funcionaba mejor en el campo que en las grandes ciudades.", true, [
    "Es verdadero: en las ciudades el voto era más difícil de controlar.",
    "Es falso: solo existía en las ciudades.",
    "Es falso: funcionaba igual en todas partes.",
    "Es verdadero: solo existía en Cataluña."], 0, ["En ciudades como Barcelona o Valencia los republicanos obtuvieron escaños."], "Verdadero");
  V("r18", 2, "El desastre del 98 provocó la caída inmediata del sistema de la Restauración.", false, [
    "Es falso: el sistema sobrevivió, desprestigiado, hasta 1923.",
    "Es verdadero: se proclamó la República en 1898.",
    "Es verdadero: Sagasta dimitió y el turno desapareció.",
    "Es falso: el sistema se reforzó mucho."], 0, ["Hubo crisis y críticas, pero no derrumbe."], "Falso");
  O("r19", 2, "¿Qué opción ordena bien estos hitos: Paz de Zanjón, fundación de la UGT, Grito de Baire y Tratado de París?", [
    "Zanjón → UGT → Baire → París", "UGT → Zanjón → Baire → París", "Zanjón → Baire → UGT → París", "Baire → Zanjón → UGT → París"], 0,
    ["Zanjón, 1878; UGT, 1888; Baire, 1895; París, 1898."], "Zanjón → UGT → Baire → París");
  O("r20", 2, "¿Qué opción ordena bien: Tratado de París, Cavite, hundimiento del Maine y Santiago de Cuba?", [
    "Maine → Cavite → Santiago → París", "Cavite → Maine → Santiago → París", "Maine → Santiago → Cavite → París", "París → Maine → Cavite → Santiago"], 0,
    ["Maine, 15 de febrero; Cavite, 1 de mayo; Santiago, 3 de julio; París, 10 de diciembre."], "Maine → Cavite → Santiago → París");
  O("r21", 2, "¿Qué diferencia al regeneracionismo de la Generación del 98?", [
    "El regeneracionismo propone reformas políticas y sociales; la Generación del 98 reflexiona literariamente sobre el «problema de España»",
    "El regeneracionismo es de 1812 y la Generación del 98 de 1931",
    "El regeneracionismo defiende el caciquismo",
    "No hay ninguna diferencia"], 0, ["Costa es el político y pensador; Unamuno, Machado o Baroja, los escritores."]);
  O("r22", 2, "¿Por qué el sufragio universal masculino de 1890 no democratizó el sistema?", [
    "Porque el caciquismo y el pucherazo seguían controlando el voto",
    "Porque lo derogó Cánovas al día siguiente",
    "Porque solo votaban los militares",
    "Porque no se celebraron elecciones"], 0, ["Hubo más electores, pero no más libertad al votar."]);
  NUM("r23", 2, "Alfonso XII nació el 28 de noviembre de 1857 y murió el 25 de noviembre de 1885. ¿Cuántos años cumplidos tenía al morir?", 27, "años", ["De 1857 a 1885 hay 28 años de diferencia, pero no había cumplido aún el cumpleaños de 1885 (28 de noviembre): 27."], "27 años");
  NUM("r24", 2, "¿Cuántos años pasaron entre la Paz de Zanjón (1878) y el Grito de Baire (1895)?", 17, "años", ["1895 − 1878 = 17."], "17 años");
  NUM("r25", 2, "¿Cuántos meses completos pasaron entre la explosión del Maine (15 de febrero de 1898) y el Tratado de París (10 de diciembre de 1898)?", 9, "meses", ["Del 15 de febrero al 15 de noviembre hay 9 meses; el 10 de diciembre aún no llega al día 15 del décimo mes."], "9 meses");
  NUM("r26", 2, "¿Cuántos años pasaron entre la Constitución de 1876 y el sufragio universal masculino de 1890?", 14, "años", ["1890 − 1876 = 14."], "14 años");
  M("r27", 2, "Empareja cada hecho con su territorio.", [
    C("Bases de Manresa", ["Cataluña", "País Vasco", "Galicia", "Cuba"], 0),
    C("PNV", ["Cataluña", "País Vasco", "Galicia", "Cuba"], 1),
    C("Cantares gallegos", ["Cataluña", "País Vasco", "Galicia", "Cuba"], 2),
    C("Grito de Baire", ["Cataluña", "País Vasco", "Galicia", "Cuba"], 3)],
    ["Manresa, Cataluña; PNV, País Vasco; Cantares gallegos de Rosalía de Castro (1863), Galicia; Baire, Cuba."], "Manresa–Cataluña; PNV–País Vasco; Cantares–Galicia; Baire–Cuba");
  T("r28", 2, "Completa: en agosto de 1897 el anarquista Angiolillo asesinó a ______.", "Nombre =", ["Cánovas", "Cánovas del Castillo", "Antonio Cánovas del Castillo"], ["Ocurrió en el balneario de Santa Águeda, el 8 de agosto de 1897."], "Cánovas");

  // ---- nivel 3
  O("r29", 3, "En «Oligarquía y caciquismo» (1901), Costa sostiene que…", [
    "el sistema parlamentario formal oculta el dominio de una oligarquía sostenida por caciques",
    "el sistema canovista es la democracia más perfecta de Europa",
    "hay que restaurar la Inquisición",
    "solo hay que cambiar al rey"], 0, ["Es una crítica al turnismo y al fraude electoral."]);
  O("r30", 3, "Cuando Alfonso se declara «buen católico» y «verdaderamente liberal» en Sandhurst, busca…", [
    "atraer a la Iglesia y a los moderados y progresistas: ser rey de todos",
    "preparar una república",
    "restaurar el absolutismo",
    "pedir la ayuda de Estados Unidos"], 0, ["Es el programa de conciliación de Cánovas."]);
  O("r31", 3, "Una consecuencia directa del Desastre del 98 fue…", [
    "el auge del regeneracionismo y de la crítica al sistema",
    "la proclamación de la Segunda República",
    "la creación del Protectorado de Marruecos",
    "el sufragio femenino"], 0, ["La República llegó en 1931; el regeneracionismo fue la reacción inmediata."]);
  O("r32", 3, "¿Cuál es la mejor definición de turnismo?", [
    "Alternancia pactada en el poder entre los dos partidos dinásticos, garantizada por el fraude",
    "Sistema de elecciones libres cada cuatro años",
    "Alternancia entre rey y presidente",
    "Rotación de ministros en el Ejército"], 0, ["No era alternancia por resultado electoral, sino por acuerdo."]);
  V("r33", 3, "El Ejército fue protagonista de la política interior bajo Cánovas, como en el reinado de Isabel II.", false, [
    "Es falso: Cánovas retiró a los militares de la política (el de Sagunto fue el último pronunciamiento triunfante).",
    "Es verdadero: gobernaban los generales.",
    "Es verdadero: había un pronunciamiento cada año.",
    "Es falso: el Ejército no existía."], 0, ["Esta pieza del sistema se rompe en 1923."], "Falso");
  V("r34", 3, "La regencia de María Cristina terminó en 1902, cuando Alfonso XIII cumplió 16 años.", true, [
    "Es verdadero: juró la Constitución el 17 de mayo de 1902.",
    "Es falso: terminó en 1898.",
    "Es falso: duró hasta 1923.",
    "Es verdadero: pero fue en 1885."], 0, ["Nació el 17 de mayo de 1886 y fue rey desde su nacimiento."], "Verdadero");
  R("r35", "Comenta este fragmento adaptado de Joaquín Costa, <i>Oligarquía y caciquismo como la forma actual de gobierno en España</i> (1901): «[…] En España el régimen parlamentario es una apariencia; el gobierno real lo ejercen la oligarquía de Madrid y el caciquismo de cada pueblo […]».", 9, [
    { t: "Clasifica: texto político-ensayístico, fuente primaria, de Costa, 1901", p: 0.5 },
    { t: "Idea principal: el sistema parlamentario es una fachada; el poder lo ejercen la oligarquía y los caciques", p: 0.5 },
    { t: "Contexto: tras el desastre del 98, regeneracionismo, fraude electoral y turnismo", p: 0.5 },
    { t: "Conclusión: crítica influyente que no derribó el sistema pero lo desprestigió y anticipó su crisis", p: 0.5 }],
    ["<b>Clasificación</b>: ensayo político de Joaquín Costa, 1901.", "<b>Idea</b>: lo formal (Cortes, partidos) oculta una oligarquía y una red de caciques.", "<b>Contexto</b>: el sistema canovista y el trauma del 98.", "<b>Conclusión</b>: alimenta el regeneracionismo, pero el sistema sobrevive hasta 1923."],
    "Un texto de Costa (1901) que critica la fachada parlamentaria del sistema, en el clima del regeneracionismo tras el 98.");
  R("r36", "Explica la oposición al sistema de la Restauración: republicanos, carlistas, movimiento obrero y nacionalismos.", 9, [
    { t: "Republicanos y carlistas: fuera del turno, divididos y con pocos escaños por el fraude", p: 0.5 },
    { t: "Movimiento obrero: PSOE (1879), UGT (1888) y anarquismo (atentados y represión)", p: 0.5 },
    { t: "Nacionalismos: Bases de Manresa (1892) y PNV (1895)", p: 0.5 },
    { t: "Conclusión: el sistema marginó a fuerzas que lo desbordarán después", p: 0.5 }],
    ["Empieza por los republicanos y carlistas.", "Sigue con el movimiento obrero y sus fechas.", "Cierra con los nacionalismos y una conclusión."],
    "Un sistema de notables que dejó fuera a republicanos, carlistas, obreros y nacionalistas.");
  R("r37", "Compara el Sexenio Democrático (1868-1874) con la Restauración (1874-1902).", 9, [
    { t: "Constitución de 1869 (soberanía nacional) frente a 1876 (soberanía compartida)", p: 0.5 },
    { t: "Inestabilidad del Sexenio frente a estabilidad del turno", p: 0.5 },
    { t: "Papel del Ejército: protagonista en el Sexenio, fuera de la política con Cánovas", p: 0.5 },
    { t: "Conclusión: la Restauración logra estabilidad a costa de la democracia real", p: 0.5 }],
    ["Compara Constitución, estabilidad y Ejército.", "Concluye con una valoración."],
    "Estabilidad con fraude frente a experimentos democráticos inestables.");
  O("r38", 3, "¿Qué explica mejor que el turnismo durase décadas?", [
    "Conservadores y liberales representaban a las mismas élites y el Ejército estaba fuera de la política",
    "Las elecciones eran totalmente libres",
    "La oposición republicana ganaba cada vez",
    "Alfonso XII gobernaba solo"], 0, ["Intereses compartidos, fraude y un Ejército subordinado."]);
  T("r39", 3, "Completa: la ley de 21 de julio de ______ abolió los fueros vascos tras la guerra carlista.", "Año =", ["1876"], ["Se hizo tras la derrota de Carlos VII; en 1878 se creó el concierto económico."]);
  O("r40", 3, "El hecho que NO pertenece a la Restauración es…", [
    "la proclamación de la Primera República (1873)",
    "el Pacto del Pardo (1885)",
    "las Bases de Manresa (1892)",
    "el Tratado de París (1898)"], 0, ["La Primera República (1873-1874) es del Sexenio Democrático."]);

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Tres etapas, 1874-1902", ancha: true,
      tabla: { cab: ["Etapa", "Años", "Clave"], filas: [
        ["Construcción", "1874-1885", "Alfonso XII, Constitución de 1876, Zanjón"],
        ["Consolidación", "1885-1898", "Regencia, Pardo, Parlamento largo, sufragio"],
        ["Crisis", "1895-1902", "Cuba, Tratado de París, Costa"]
      ] } },
    { titulo: "Conservadores y liberales", ancha: true,
      tabla: { cab: ["", "Conservadores", "Liberales"], filas: [
        ["Jefe", "Cánovas", "Sagasta"],
        ["Obras", "Constitución 1876, arancel 1891", "Asociaciones, Jurado, Código Civil, sufragio 1890"]
      ] } },
    { titulo: "Fuerzas fuera del sistema", ancha: true,
      tabla: { cab: ["Fuerza", "Fecha clave"], filas: [
        ["PSOE", "1879"], ["UGT", "1888"], ["Bases de Manresa", "1892"], ["PNV", "1895"]
      ] } },
    { titulo: "Cuba, fecha a fecha", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["1878", "Paz de Zanjón"],
        ["1895", "Grito de Baire"],
        ["1898", "Maine, Cavite, Santiago"],
        ["10-XII-1898", "Tratado de París"]
      ] } },
    { titulo: "Regeneracionismo y 98", ancha: true,
      tabla: { cab: ["Corriente", "Quiénes", "Idea"], filas: [
        ["Regeneracionismo", "Costa, Mallada", "Reformas y europeización"],
        ["Generación del 98", "Unamuno, Machado, Baroja", "El problema de España"]
      ] } },
    { titulo: "Errores típicos (segunda tanda)", ancha: true,
      errores: [
        { mal: "Sandhurst proclamó rey a Alfonso XII", bien: "Lo proclamó Sagunto (29-XII-1874)", por: "Sandhurst es el manifiesto." },
        { mal: "Bases de Manresa en el País Vasco", bien: "Son de Cataluña (1892)", por: "El PNV es de 1895." },
        { mal: "El 98 acabó con el sistema", bien: "Sobrevivió, desprestigiado, hasta 1923", por: "Hubo crisis, no derrumbe." }
      ] }
  ];

  // ---------------------------------------------------------------- fusión con el registro de historia_esp_t07.js
  var hecho = false;
  function fusionar() {
    if (hecho) return;
    var d = B.ampl.historia_esp && B.ampl.historia_esp.t7;
    if (!d) return;
    hecho = true;
    Object.keys(S).forEach(function (i) { d.secciones[i] = (d.secciones[i] || "") + S[i]; });
    var viejas = d.nuevas.filter(function (x) { return /^[78]\. /.test(x.h); });   // «¿Qué falla aquí?» y «Autocomprobación»
    var resto = d.nuevas.filter(function (x) { return viejas.indexOf(x) < 0; });
    viejas.forEach(function (x) { x.h = x.h.replace(/^7\. /, "15. ").replace(/^8\. /, "16. "); });
    viejas.forEach(function (x) {
      if (x.h.indexOf("15. ") === 0) x.html += w("quiz", "errores7");
      if (x.h.indexOf("16. ") === 0) x.html += "<p>Una segunda tanda de preguntas y las tarjetas para memorizar fechas y términos:</p>" + w("quiz", "quiz7b") + w("tarjetas", "tj7b");
    });
    d.nuevas = resto.concat(NU, viejas);
    Object.keys(datos).forEach(function (k) { d.datos[k] = datos[k]; });
    d.ejercicios = d.ejercicios.concat(N);
    d.lamina = d.lamina.concat(lamina);
    d.resumen = resumen;
    d.vistazo = vistazo;
  }
  B.parte.hesp7x = fusionar;
  fusionar();   // si el registro de historia_esp_t07.js ya está hecho; si no, lo llamará ese archivo
})(typeof window !== "undefined" ? window : this);
