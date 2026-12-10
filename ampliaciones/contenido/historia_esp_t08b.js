/* ============================================================
   Historia de España · ampliaciones · Tema 8 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con las tablas
   HECHOS y CIFRAS de herramientas/verificar_historia_esp_t8.py (las cifras son aproximadas).
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t8/" + ref); }
  var S = B.parte.hesp8a.secciones;
  S[0] += "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");

  var resumen = [
    "Las <b>desamortizaciones</b> de <b>Mendizábal (1836)</b> y <b>Madoz (1855)</b> sacan a subasta bienes de la Iglesia y de los ayuntamientos; dan ingresos al Estado, pero refuerzan el <b>latifundismo</b> y no crean pequeños propietarios.",
    "La industrialización fue <b>tardía y desigual</b>: textil catalán, siderurgia vasca, hulla asturiana y minería con <b>capital extranjero</b> (Ley de Minas de 1868); el resto del país, agrario.",
    "El <b>ferrocarril</b> (Barcelona-Mataró, 1848; Ley General de 1855; ancho de 1,668 m) crea mercado nacional, pero con red radial, material importado y capital francés.",
    "Entre el <b>librecambio</b> (arancel Figuerola, 1869) y el <b>proteccionismo</b> (arancel Cánovas, 1891) se impone la protección; en 1868 nace la <b>peseta</b>.",
    "La sociedad estamental pasa a <b>sociedad de clases</b>: oligarquía, clases medias, proletariado y campesinado; el <b>movimiento obrero</b> (AIT y Fanelli, 1868; PSOE, 1879; UGT, 1888) está dividido entre anarquismo y socialismo."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "Siglo XIX · economía y sociedad",
    autores: [
      { n: "Isabel II", f: "1833-1868", l: "Desamortizaciones y primer ferrocarril" },
      { n: "Sexenio Democrático", f: "1868-1874", l: "Peseta, Ley de Minas, AIT" },
      { n: "Restauración", f: "1874-1900", l: "PSOE, UGT, arancel Cánovas" }
    ],
    obras: ["Ley General de Ferrocarriles (1855)", "Arancel Figuerola (1869)"],
    bloques: [
      { t: "Tierra y desamortizaciones", frases: ["Se subasta la tierra amortizada de Iglesia y municipios.", "Compra la burguesía; los jornaleros siguen sin tierra.", "Se refuerza el latifundio del sur."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1836", "Desamortización de Mendizábal"], ["1851", "Concordato con la Iglesia"], ["1855", "Desamortización de Madoz"]] } },
      { t: "Población", frases: ["Régimen antiguo: mucha natalidad y mucha mortalidad.", "Crecimiento lento (≈ 0,5 % anual) y éxodo rural.", "Cifras aproximadas de los censos."],
        tabla: { cab: ["Año", "Habitantes"], filas: [["1797", "≈ 10,5 millones"], ["1857", "≈ 15,5 millones"], ["1900", "≈ 18,6 millones"]] } },
      { t: "Industria y minería", frases: ["Tardía, lenta y desigual.", "Textil catalán, hierro vasco, hulla asturiana.", "Minas con capital extranjero tras la ley de 1868."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1832", "Fábrica Bonaplata en Barcelona"], ["1868", "Ley de Minas"], ["1873", "Se vende Riotinto a ingleses"]] } },
      { t: "Ferrocarril y comercio", frases: ["Red radial desde Madrid y ancho de 1,668 m.", "Material importado sin aranceles y capital francés.", "Del librecambio (1869) al proteccionismo (1891)."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1848", "Barcelona-Mataró"], ["1855", "Ley General de Ferrocarriles"], ["1869", "Arancel Figuerola"], ["1891", "Arancel Cánovas"]] } },
      { t: "Sociedad de clases", frases: ["Se acaban los privilegios legales de los estamentos.", "Cuenta la riqueza, no la cuna.", "La desigualdad económica sigue."],
        tabla: { cab: ["Grupo", "Rasgo"], filas: [["Oligarquía", "Nobles y alta burguesía; controlan la política"], ["Clases medias", "Pocas y urbanas"], ["Proletariado", "Jornadas de 12 a 14 horas"], ["Campesinado", "Minifundio y jornaleros sin tierra"]] } },
      { t: "Movimiento obrero", frases: ["Del ludismo a la organización (1840, 1855).", "La AIT llega en 1868 con Fanelli.", "El anarquismo es mayoritario; el socialismo crece despacio."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1868", "Llega Fanelli, AIT"], ["1879", "Se funda el PSOE"], ["1888", "Se funda la UGT"]] } }
    ],
    resumen: [
      "El siglo XIX cambia <b>quién es el dueño de la tierra</b> y cómo se organiza la sociedad, pero España sigue siendo un país <b>agrario</b> con unas pocas islas industriales.",
      "El Estado liberal se financia con <b>desamortizaciones</b> y <b>capital extranjero</b> (ferrocarril, minas) y protege su mercado con aranceles.",
      "La nueva sociedad de clases genera un <b>movimiento obrero</b> dividido en anarquismo y socialismo."
    ],
    conecta: [
      { con: "Tema 7 (Isabel II y la guerra carlista):", rel: "la deuda de la guerra explica Mendizábal." },
      { con: "Tema 9 (Sexenio y Restauración):", rel: "Gloriosa, turnismo y las leyes sociales de fin de siglo." }
    ],
    claves: [
      ["Desamortización", "Expropiar bienes amortizados y venderlos en subasta pública"],
      ["Latifundio", "Finca muy grande, típica de Andalucía y Extremadura"],
      ["Jornalero", "Campesino sin tierra que cobra por días de trabajo"],
      ["Arancel", "Impuesto sobre los productos que se importan"],
      ["Proteccionismo", "Aranceles altos para proteger la producción nacional"],
      ["Librecambio", "Comercio sin aranceles o con aranceles bajos"],
      ["Ancho ibérico", "Ancho de vía español de 1,668 m, distinto del europeo (1,435 m)"],
      ["Proletariado", "Obreros asalariados de fábricas y minas"],
      ["Ludismo", "Destrucción de máquinas por los obreros"],
      ["AIT", "Primera Internacional obrera, fundada en Londres en 1864"]
    ],
    cita: { txt: "[…] crear una copiosa familia de propietarios, cuyos goces y cuya existencia se apoyen en el triunfo de nuestras instituciones.", autor: "Mendizábal", obra: "exposición del decreto de 1836 (fragmento adaptado)" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Juan Álvarez Mendizábal", "Ministro que impulsó la desamortización de 1836"],
        ["Pascual Madoz", "Ministro de Hacienda de la desamortización de 1855"],
        ["Laureano Figuerola", "Creó la peseta (1868) y dio nombre al arancel librecambista de 1869"],
        ["Antonio Cánovas del Castillo", "Presidente del Gobierno del arancel proteccionista de 1891"],
        ["Giuseppe Fanelli", "Anarquista italiano que trajo la AIT en 1868"],
        ["Pablo Iglesias", "Tipógrafo que fundó el PSOE en 1879"],
        ["Hermanos Pereire", "Banqueros franceses del ferrocarril del Norte"],
        ["Rio Tinto Company", "Compañía británica que explotó Riotinto desde 1873"]
      ]
    },
    desam: {
      titulo: "Dos desamortizaciones",
      consigna: "Clasifica cada rasgo según la desamortización.",
      categorias: ["Mendizábal (1836)", "Madoz (1855)"],
      items: [
        { t: "Afecta sobre todo al clero regular", c: 0 },
        { t: "Afecta sobre todo a bienes de los ayuntamientos", c: 1 },
        { t: "Se hace en la regencia de María Cristina", c: 0 },
        { t: "Se aprueba en el Bienio Progresista", c: 1 },
        { t: "Quiere pagar la guerra carlista", c: 0 },
        { t: "Busca financiar el ferrocarril", c: 1 },
        { t: "Admite el pago con títulos de deuda", c: 0 },
        { t: "Exige el pago en dinero y a plazos", c: 1 }
      ]
    },
    obrero: {
      titulo: "Anarquismo y socialismo",
      consigna: "Toca un rasgo y después la corriente a la que pertenece.",
      categorias: ["Anarquismo", "Socialismo"],
      items: [
        { t: "Inspirado en Bakunin", c: 0 },
        { t: "Inspirado en Marx", c: 1 },
        { t: "Federación Regional Española (1870)", c: 0 },
        { t: "PSOE (1879)", c: 1 },
        { t: "UGT (1888)", c: 1 },
        { t: "Suprimir el Estado cuanto antes", c: 0 },
        { t: "Conquistar el poder político", c: 1 },
        { t: "Mucha fuerza entre los jornaleros andaluces", c: 0 },
        { t: "Fundado por Pablo Iglesias", c: 1 },
        { t: "Difundido por Fanelli (1868)", c: 0 }
      ]
    },
    orden8: {
      titulo: "De Mendizábal al arancel Cánovas",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Desamortización de Mendizábal (1836)" },
        { t: "Primer ferrocarril de la península, Barcelona-Mataró (1848)" },
        { t: "Ley General de Ferrocarriles (1855)" },
        { t: "Creación de la peseta (1868)" },
        { t: "Fundación del PSOE (1879)" },
        { t: "Fundación de la UGT (1888)" },
        { t: "Arancel Cánovas (1891)" }
      ]
    },
    quiz8: {
      titulo: "Test del tema 8",
      preguntas: [
        { q: "La desamortización de Mendizábal afectó sobre todo a…", op: ["bienes del clero regular", "bienes comunales de los pueblos", "la nobleza titulada", "tierras de la Corona"], ok: 0, porque: "Se vendieron los bienes de las órdenes religiosas suprimidas." },
        { q: "¿Qué ley de 1855 financió el ferrocarril con la venta de bienes de los ayuntamientos?", op: ["La de Madoz", "La de Mendizábal", "La de Figuerola", "La de Cánovas"], ok: 0, porque: "Madoz, ministro de Hacienda del Bienio Progresista." },
        { q: "Una consecuencia de las desamortizaciones fue…", op: ["el refuerzo del latifundio en el sur", "una reforma agraria con reparto de tierras", "la desaparición de los jornaleros", "el fin de la Iglesia"], ok: 0, porque: "Compraron quienes tenían capital; los jornaleros siguieron sin tierra." },
        { q: "La primera fábrica de vapor de Barcelona fue…", op: ["Bonaplata", "Duro y Compañía", "Riotinto", "La Maquinista"], ok: 0, porque: "Bonaplata, de 1832, fue incendiada en 1835." },
        { q: "La Ley de Minas de 1868 favoreció…", op: ["la entrada de capital extranjero", "la nacionalización de las minas", "el cierre de las minas de Huelva", "la huelga de Riotinto"], ok: 0, porque: "Dio facilidades y seguridad a las concesiones." },
        { q: "El primer tren de la península unió…", op: ["Barcelona y Mataró", "Madrid y Aranjuez", "Madrid y Barcelona", "Bilbao y Santander"], ok: 0, porque: "Se inauguró el 28 de octubre de 1848." },
        { q: "El ancho de vía español es…", op: ["1,668 m", "1,435 m", "1,000 m", "1,520 m"], ok: 0, porque: "El ancho europeo estándar es 1,435 m." },
        { q: "La Ley General de Ferrocarriles de 1855 estableció…", op: ["una red radial y libre importación de material", "una red nacionalizada", "el ancho europeo", "un monopolio del Estado"], ok: 0, porque: "Concesiones a compañías privadas, subvenciones y material importado sin aranceles." },
        { q: "El arancel de 1869 fue…", op: ["librecambista", "proteccionista", "prohibicionista", "militar"], ok: 0, porque: "El arancel Figuerola bajó los aranceles." },
        { q: "El arancel de Cánovas (1891) protegió sobre todo…", op: ["al cereal castellano y al textil catalán", "a los exportadores de vino", "a los consumidores", "a los comerciantes"], ok: 0, porque: "Fue el pacto proteccionista de industriales y terratenientes." },
        { q: "La peseta se creó en…", op: ["1868", "1855", "1891", "1836"], ok: 0, porque: "Decreto de octubre de 1868, con Figuerola." },
        { q: "¿Quién trajo la AIT a España en 1868?", op: ["Giuseppe Fanelli", "Pablo Iglesias", "Karl Marx", "Pedro Duro"], ok: 0, porque: "Fanelli, discípulo de Bakunin." },
        { q: "El PSOE se fundó en…", op: ["1879", "1868", "1888", "1891"], ok: 0, porque: "El 2 de mayo de 1879, en Madrid." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["La desamortización de Madoz fue de 1836", "La de Mendizábal fue de 1836", "La de Madoz fue de 1855", "Las dos se hicieron para obtener dinero"], ok: 0, porque: "Madoz es de 1855; 1836 es Mendizábal." },
        { q: "¿Cuál es FALSA?", op: ["Las desamortizaciones repartieron la tierra entre los jornaleros", "Reforzaron el latifundio", "Se vendía en subasta pública", "Los compradores eran sobre todo ricos"], ok: 0, porque: "La tierra se vendió al mejor postor, no se repartió." },
        { q: "¿Cuál es FALSA?", op: ["La Ley de Ferrocarriles es de 1855 y estableció el ancho europeo", "La Ley de Ferrocarriles es de 1855", "La red se planeó con forma radial", "El material se importó sin aranceles"], ok: 0, porque: "El ancho de vía español (1,668 m) es distinto del europeo." },
        { q: "¿Cuál es FALSA?", op: ["El arancel Cánovas (1891) fue librecambista", "El arancel Figuerola (1869) fue librecambista", "Cánovas protegió el trigo", "Cánovas protegió el textil catalán"], ok: 0, porque: "El de Cánovas es proteccionista; el de Figuerola, librecambista." },
        { q: "¿Cuál es FALSA?", op: ["En el siglo XIX España era un país industrial", "La industria se concentraba en pocas regiones", "Cataluña tenía textil", "El País Vasco tenía siderurgia"], ok: 0, porque: "España siguió siendo agraria; la industria era un fenómeno regional." },
        { q: "¿Cuál es FALSA?", op: ["La UGT es un sindicato anarquista de 1888", "La UGT se fundó en 1888", "El PSOE se fundó en 1879", "Pablo Iglesias fundó el PSOE"], ok: 0, porque: "La UGT es el sindicato socialista." },
        { q: "¿Cuál es FALSA?", op: ["En España el socialismo fue la corriente obrera mayoritaria en el XIX", "Fanelli difundió el anarquismo", "La FRE se fundó en 1870", "El anarquismo arraigó entre los jornaleros andaluces"], ok: 0, porque: "El anarquismo fue la corriente mayoritaria." },
        { q: "¿Cuál es FALSA?", op: ["La peseta se creó con Madoz en 1855", "La peseta se creó en 1868", "Figuerola creó la peseta", "La peseta sustituyó a reales y escudos"], ok: 0, porque: "La peseta es de 1868, no de 1855." }
      ]
    },
    tarjetas8: {
      titulo: "Tarjetas del tema 8",
      cartas: [
        { a: "Desamortización", b: "Expropiar bienes amortizados y venderlos en subasta" },
        { a: "Mendizábal (1836)", b: "Venta de bienes del clero regular; guerra carlista" },
        { a: "Madoz (1855)", b: "Bienes de ayuntamientos y Estado; financiar obras públicas" },
        { a: "Concordato de 1851", b: "La Iglesia acepta las ventas y el Estado paga culto y clero" },
        { a: "Latifundio", b: "Finca de gran extensión en el sur" },
        { a: "Jornalero", b: "Campesino sin tierra que cobra por días de trabajo" },
        { a: "Bonaplata (1832)", b: "Primera fábrica de vapor de Barcelona" },
        { a: "Ludismo", b: "Destrucción de máquinas (Alcoy 1821, Barcelona 1835)" },
        { a: "Ley de Minas (1868)", b: "Facilita concesiones y atrae capital extranjero" },
        { a: "Rio Tinto Company (1873)", b: "Compañía británica que compra las minas de Riotinto" },
        { a: "Barcelona-Mataró (1848)", b: "Primer ferrocarril de la península (28 km)" },
        { a: "Ley General de Ferrocarriles (1855)", b: "Red radial, concesiones, subvenciones y material importado" },
        { a: "Ancho ibérico", b: "1,668 m, frente a los 1,435 m europeos" },
        { a: "Pereire y Rothschild", b: "Capital francés en el Norte y MZA" },
        { a: "Crisis de 1866", b: "Quiebras ferroviarias y financieras" },
        { a: "Arancel", b: "Impuesto a los productos importados" },
        { a: "Arancel Figuerola (1869)", b: "Librecambista, Sexenio" },
        { a: "Arancel Cánovas (1891)", b: "Proteccionista, Restauración" },
        { a: "Peseta (1868)", b: "Moneda única decimal creada por Figuerola" },
        { a: "Banco de España", b: "Nace en 1856; monopolio de emisión desde 1874" },
        { a: "Sociedad de clases", b: "Se acaban los privilegios; cuenta la riqueza" },
        { a: "Proletariado", b: "Obreros asalariados de fábricas y minas" },
        { a: "AIT (1864)", b: "Primera Internacional obrera; llega a España en 1868" },
        { a: "Fanelli", b: "Bakuninista italiano que funda los primeros grupos de la AIT en España" },
        { a: "PSOE (1879)", b: "Partido socialista; Pablo Iglesias" },
        { a: "UGT (1888)", b: "Sindicato socialista, fundado en Barcelona" }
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
  O("he1", 1, "¿Qué es una desamortización?", ["Sacar a subasta bienes que estaban fuera del mercado", "Repartir la tierra entre los jornaleros", "Subir los impuestos a la Iglesia", "Prohibir la propiedad privada"], 0, ["Se expropian bienes «amortizados» (Iglesia, ayuntamientos) y se venden en subasta."]);
  O("he2", 1, "¿En qué año fue la desamortización de Mendizábal?", ["1836", "1798", "1855", "1868"], 0, ["Decreto del 19 de febrero de 1836. 1798 es la de Godoy; 1855, la de Madoz."]);
  O("he3", 1, "¿En qué año fue la desamortización de Madoz?", ["1855", "1836", "1868", "1891"], 0, ["Ley General del 1 de mayo de 1855, en el Bienio Progresista."]);
  O("he4", 1, "La desamortización de Mendizábal afectó sobre todo a…", ["los bienes del clero regular", "los bienes comunales de los pueblos", "las tierras de la nobleza", "los bienes de los banqueros"], 0, ["Conventos y monasterios suprimidos; los comunales son sobre todo de Madoz."]);
  M("he5", 1, "Empareja cada protagonista con su obra.", [
    C("Mendizábal", ["Desamortización de 1836", "Desamortización de 1855", "La peseta (1868)", "El PSOE (1879)"], 0),
    C("Madoz", ["Desamortización de 1836", "Desamortización de 1855", "La peseta (1868)", "El PSOE (1879)"], 1),
    C("Figuerola", ["Desamortización de 1836", "Desamortización de 1855", "La peseta (1868)", "El PSOE (1879)"], 2),
    C("Pablo Iglesias", ["Desamortización de 1836", "Desamortización de 1855", "La peseta (1868)", "El PSOE (1879)"], 3)],
    ["Mendizábal, 1836; Madoz, 1855; Figuerola, peseta de 1868; Pablo Iglesias, PSOE de 1879."], "Mendizábal–1836; Madoz–1855; Figuerola–peseta; Iglesias–PSOE");
  T("he6", 1, "Completa: la Ley General de Ferrocarriles es del año ______.", "Año =", ["1855"], ["3 de junio de 1855, en el Bienio Progresista."]);
  O("he7", 1, "¿Qué línea fue el primer ferrocarril de la península?", ["Barcelona-Mataró", "Madrid-Aranjuez", "Madrid-Barcelona", "Bilbao-Santander"], 0, ["Barcelona-Mataró, el 28 de octubre de 1848; Madrid-Aranjuez es de 1851."]);
  O("he8", 1, "¿Cuál es el ancho de vía español (ancho ibérico)?", ["1,668 m", "1,435 m", "1,000 m", "1,520 m"], 0, ["Seis pies castellanos; el europeo estándar es 1,435 m."]);
  O("he9", 1, "¿Qué región fue el centro de la industria textil algodonera?", ["Cataluña", "Andalucía", "Galicia", "Extremadura"], 0, ["Barcelona y su entorno."]);
  O("he10", 1, "¿Qué región destacó por la siderurgia y la minería del hierro?", ["El País Vasco", "Castilla-La Mancha", "Murcia", "Aragón"], 0, ["Vizcaya: mineral de hierro exportado a Gran Bretaña y altos hornos."]);
  T("he11", 1, "Completa: la AIT llegó a España en el año ______.", "Año =", ["1868"], ["Con Fanelli, tras la revolución de septiembre de 1868."]);
  O("he12", 1, "Giuseppe Fanelli difundió en España las ideas del…", ["anarquismo", "carlismo", "liberalismo moderado", "republicanismo federal"], 0, ["Era discípulo de Bakunin."]);
  O("he13", 1, "¿Quién fundó el PSOE en 1879?", ["Pablo Iglesias", "Mendizábal", "Fanelli", "Cánovas del Castillo"], 0, ["Pablo Iglesias, tipógrafo, el 2 de mayo de 1879 en Madrid."]);
  O("he14", 1, "¿En qué año se fundó la UGT?", ["1888", "1879", "1868", "1900"], 0, ["12 de agosto de 1888, en Barcelona."]);
  O("he15", 1, "¿En qué año se creó la peseta?", ["1868", "1836", "1855", "1891"], 0, ["Octubre de 1868, con Figuerola."]);

  // ---- nivel 2
  V("he16", 2, "Las desamortizaciones crearon una amplia clase de pequeños propietarios.", false, [
    "Es falso: compraron sobre todo burgueses y terratenientes con capital.",
    "Es verdadero: era su objetivo y lo lograron.",
    "Es verdadero: los jornaleros compraron en las subastas.",
    "Es falso: no se vendió nada."], 0, ["Para pujar en las subastas hacía falta capital: la tierra cambió de dueño, no se repartió."], "Falso");
  V("he17", 2, "El arancel Cánovas de 1891 fue proteccionista.", true, [
    "Es verdadero: protegió al cereal castellano y al textil catalán.",
    "Es falso: eliminó los aranceles.",
    "Es falso: era de 1869.",
    "Es verdadero, pero perjudicó a la industria."], 0, ["Frente a la crisis agraria y la competencia extranjera, subió los aranceles."], "Verdadero");
  V("he18", 2, "La Ley General de Ferrocarriles de 1855 permitió importar material ferroviario sin aranceles.", true, [
    "Es verdadero: facilitó la construcción, pero perjudicó a la siderurgia española.",
    "Es falso: prohibió importar.",
    "Es falso: nacionalizó la fabricación.",
    "Es verdadero, y fortaleció a la industria vasca."], 0, ["Se construyó rápido con material extranjero; el ferrocarril apenas arrastró a la industria nacional."], "Verdadero");
  V("he19", 2, "En el siglo XIX el socialismo fue la corriente mayoritaria del movimiento obrero español.", false, [
    "Es falso: el anarquismo fue la corriente mayoritaria.",
    "Es verdadero: el PSOE era el mayor partido.",
    "Es verdadero: la UGT era la mayor organización desde 1870.",
    "Es falso: no hubo movimiento obrero."], 0, ["La FRE (1870) fue de mayoría anarquista; el PSOE (1879) y la UGT (1888) crecieron más despacio."], "Falso");
  M("he20", 2, "Empareja cada hecho ferroviario con su año.", [
    C("Barcelona-Mataró", ["1848", "1851", "1855", "1866"], 0),
    C("Madrid-Aranjuez", ["1848", "1851", "1855", "1866"], 1),
    C("Ley General de Ferrocarriles", ["1848", "1851", "1855", "1866"], 2),
    C("Crisis financiera y ferroviaria", ["1848", "1851", "1855", "1866"], 3)],
    ["Mataró, 28-oct-1848; Aranjuez, 1851; Ley, 3-jun-1855; crisis, 1866."], "Mataró 1848; Aranjuez 1851; Ley 1855; crisis 1866");
  O("he21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Mendizábal → Fanelli → PSOE → UGT",
    "Fanelli → Mendizábal → UGT → PSOE",
    "PSOE → Mendizábal → Fanelli → UGT",
    "Mendizábal → PSOE → Fanelli → UGT"], 0, ["1836, 1868, 1879, 1888."]);
  O("he22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Ley de Ferrocarriles → peseta → arancel Cánovas",
    "Peseta → Ley de Ferrocarriles → arancel Cánovas",
    "Arancel Cánovas → peseta → Ley de Ferrocarriles",
    "Ley de Ferrocarriles → arancel Cánovas → peseta"], 0, ["1855, 1868, 1891."]);
  O("he23", 2, "¿Para qué se hizo, sobre todo, la desamortización de Madoz?", ["Para reducir el déficit y financiar obras públicas como el ferrocarril", "Para pagar la guerra carlista", "Para reformar la Iglesia", "Para repartir tierras a los jornaleros"], 0, ["La de Mendizábal buscaba pagar la guerra carlista; la de Madoz, financiar infraestructuras."]);
  O("he24", 2, "¿Qué efecto tuvo la Ley de Minas de 1868?", ["Atrajo capital extranjero a la minería", "Nacionalizó las minas", "Prohibió exportar mineral", "Creó la peseta"], 0, ["Dio seguridad a las concesiones y llegaron compañías francesas y británicas."]);
  O("he25", 2, "El arancel Figuerola de 1869 fue…", ["librecambista", "proteccionista", "prohibicionista", "militar"], 0, ["Redujo los aranceles; el de 1891 fue proteccionista."]);
  M("he26", 2, "Empareja cada término con su definición.", [
    C("Jornalero", ["Campesino sin tierra que cobra por días", "Finca de gran extensión", "Impuesto a las importaciones", "Bienes que heredaba el primogénito"], 0),
    C("Latifundio", ["Campesino sin tierra que cobra por días", "Finca de gran extensión", "Impuesto a las importaciones", "Bienes que heredaba el primogénito"], 1),
    C("Arancel", ["Campesino sin tierra que cobra por días", "Finca de gran extensión", "Impuesto a las importaciones", "Bienes que heredaba el primogénito"], 2),
    C("Mayorazgo", ["Campesino sin tierra que cobra por días", "Finca de gran extensión", "Impuesto a las importaciones", "Bienes que heredaba el primogénito"], 3)],
    ["Jornalero, latifundio, arancel y mayorazgo."], "Jornalero–campesino sin tierra; latifundio–gran finca; arancel–impuesto de importación; mayorazgo–bienes vinculados");
  O("he27", 2, "¿Cuál fue una causa del retraso industrial español?", ["Un mercado interior pequeño y pobre", "Una gran abundancia de carbón de calidad", "Un ferrocarril completo desde 1800", "El apoyo total del Estado a las fábricas"], 0, ["Los campesinos pobres compraban pocos productos industriales."]);
  O("he28", 2, "¿Qué ocurrió con la fábrica Bonaplata de Barcelona en 1835?", ["Fue incendiada en una bullanga", "Fue nacionalizada", "Se convirtió en convento", "Fue vendida a ingleses"], 0, ["Fue la primera de vapor (1832); la quemó una multitud que temía a las máquinas."]);
  O("he29", 2, "¿Qué lema tuvo la primera huelga general de Cataluña (1855)?", ["«Asociación o muerte»", "«Pan y trabajo»", "«Tierra y libertad»", "«Proletarios de todos los países, uníos»"], 0, ["Reclamaba el derecho de asociación obrera."]);
  T("he30", 2, "Completa: el sindicato socialista fundado en 1888 es la ______.", "Siglas =", ["UGT"], ["Unión General de Trabajadores."]);
  O("he31", 2, "En 1873 el Estado vendió las minas de Riotinto a…", ["una compañía británica", "una compañía vasca", "la Iglesia", "los mineros"], 0, ["La Rio Tinto Company."]);

  // ---- nivel 3
  NU("he32", 3, "Mendizábal desamortizó en 1836 y Madoz en 1855. ¿Cuántos años pasaron entre ambas?", 19, "años", ["1855 − 1836 = 19."], "19 años");
  NU("he33", 3, "El ancho ibérico mide 1,668 m y el europeo estándar 1,435 m. ¿Cuántos milímetros de diferencia hay?", 233, "mm", ["1.668 mm − 1.435 mm = 233 mm."], "233 mm");
  NU("he34", 3, "Con las cifras aproximadas del texto (5.000 km en 1866 y 13.000 km en 1900), ¿cuántas veces creció la red entre esos años?", 2.6, "veces", ["13.000 : 5.000 = 2,6."], "×2,6");
  NU("he35", 3, "La población pasó de 10,5 millones (1797) a 18,6 millones (1900). ¿Qué porcentaje creció (redondea al entero)?", 77, "%", ["(18,6 − 10,5) : 10,5 = 0,771 → 77 %."], "≈ 77 %", 0.01);
  NU("he36", 3, "El PSOE se fundó en 1879 y la UGT en 1888. ¿Cuántos años separan ambas fundaciones?", 9, "años", ["1888 − 1879 = 9."], "9 años");
  NU("he37", 3, "La red pasó de unos 475 km (1855) a unos 5.000 km (1866). ¿Cuántas veces creció (un decimal)?", 10.5, "veces", ["5.000 : 475 = 10,5."], "×10,5");
  O("he38", 3, "Texto: «Se trata de disminuir la deuda pública y de crear una copiosa familia de propietarios» (fragmento adaptado). ¿De qué es?", [
    "De la exposición de Mendizábal de 1836",
    "De la ley de Madoz de 1855",
    "Del programa del PSOE",
    "De la Ley General de Ferrocarriles"], 0, ["Texto jurídico-político de 1836: vender bienes del clero para reducir la deuda."], "Exposición de Mendizábal (1836)");
  O("he39", 3, "Texto: «la posesión del poder político por la clase trabajadora» (fragmento adaptado). ¿De qué es?", [
    "Del programa del PSOE de 1879",
    "Del manifiesto de la FRE de 1870",
    "Del arancel Cánovas",
    "De la Ley de Minas de 1868"], 0, ["Es un objetivo del socialismo marxista de Pablo Iglesias, no del anarquismo (que rechaza tomar el poder del Estado)."], "Programa del PSOE (1879)");
  O("he40", 3, "Con las cifras de la gráfica del ferrocarril (28 km en 1848; 475 en 1855; 5.000 en 1866; 13.000 en 1900), ¿en qué tramo se añadieron más kilómetros por año?", [
    "1855-1866",
    "1848-1855",
    "1866-1900",
    "Igual en los tres"], 0, ["1848-1855: unos 64 km/año; 1855-1866: unos 411 km/año; 1866-1900: unos 235 km/año."], "1855-1866 (unos 411 km por año)");
  O("he41", 3, "¿Por qué la desamortización de Madoz perjudicó a los campesinos más pobres?", [
    "Porque muchos pueblos perdieron los bienes comunales de los que vivían",
    "Porque bajó el precio del pan",
    "Porque les obligó a pagar el diezmo",
    "Porque suprimió el ferrocarril"], 0, ["Pastos y leña comunes dejaron de estar a su alcance."]);
  V("he42", 3, "La peseta se creó con la desamortización de Madoz en 1855.", false, [
    "Es falso: se creó en 1868, con Figuerola.",
    "Es verdadero: Madoz era ministro de Hacienda.",
    "Es verdadero: la peseta es de 1836.",
    "Es falso: se creó en 1891 con Cánovas."], 0, ["Madoz desamortizó en 1855; la peseta es de octubre de 1868."], "Falso");
  V("he43", 3, "La Ley de Minas de 1868 nacionalizó todas las minas españolas.", false, [
    "Es falso: facilitó las concesiones a particulares, también extranjeros.",
    "Es verdadero: el Estado pasó a explotarlas.",
    "Es verdadero: expulsó a los ingleses.",
    "Es falso: no tuvo ningún efecto."], 0, ["Fue una ley liberal que atrajo capital extranjero; en 1873 se vendió Riotinto."], "Falso");
  O("he44", 3, "¿Qué distingue la política arancelaria de 1869 y 1891?", [
    "1869 es librecambista y 1891 proteccionista",
    "1869 es proteccionista y 1891 librecambista",
    "Las dos son librecambistas",
    "Las dos son proteccionistas"], 0, ["Figuerola abrió el mercado; Cánovas lo cerró tras la crisis agraria."]);
  R("he45", "Explica las desamortizaciones de Mendizábal y Madoz y sus consecuencias. (Pregunta tipo PAU)", 9, [
    { t: "Concepto de desamortización y bienes amortizados", p: 0.3 },
    { t: "Mendizábal (1836): clero regular; guerra carlista y deuda", p: 0.5 },
    { t: "Madoz (1855): bienes de ayuntamientos; déficit y ferrocarril", p: 0.5 },
    { t: "Consecuencias: latifundios, jornaleros, pérdida de comunales, Iglesia (Concordato de 1851)", p: 0.5 },
    { t: "Conclusión: cambió el dueño, no hubo reforma agraria", p: 0.2 }],
    ["Concepto.", "Mendizábal.", "Madoz.", "Consecuencias.", "Conclusión."], "Cambió de manos la tierra sin repartirla");
  R("he46", "Explica por qué la industrialización española del siglo XIX fue tardía y desigual. (Pregunta tipo PAU)", 9, [
    { t: "Rasgos: tardía, lenta y desigual", p: 0.3 },
    { t: "Causas: mercado débil, transporte, carbón, agricultura, inestabilidad, pérdida de América", p: 0.6 },
    { t: "Focos: textil catalán, siderurgia vasca, hulla asturiana", p: 0.5 },
    { t: "Minería y capital extranjero (Ley de Minas de 1868)", p: 0.4 },
    { t: "Conclusión: país agrario con islas industriales", p: 0.2 }],
    ["Rasgos.", "Causas.", "Focos.", "Minería.", "Conclusión."], "Industria regional dentro de un país agrario");
  R("he47", "Explica la importancia del ferrocarril en España en el siglo XIX. (Pregunta tipo PAU)", 9, [
    { t: "Inicios: Barcelona-Mataró (1848), Madrid-Aranjuez (1851)", p: 0.3 },
    { t: "Ley General de Ferrocarriles de 1855: red radial, concesiones, subvenciones, aranceles", p: 0.6 },
    { t: "Capital extranjero (Pereire, Rothschild) y ancho ibérico", p: 0.4 },
    { t: "Consecuencias: mercado nacional, poco arrastre industrial, crisis de 1866", p: 0.5 },
    { t: "Conclusión: moderniza pero con dependencia", p: 0.2 }],
    ["Inicios.", "Ley de 1855.", "Capital y ancho.", "Consecuencias.", "Conclusión."], "Mercado nacional con dependencia exterior");
  R("he48", "Explica el nacimiento del movimiento obrero español hasta 1900. (Pregunta tipo PAU)", 9, [
    { t: "Orígenes: ludismo, sociedades de tejedores (1840), huelga general de 1855", p: 0.4 },
    { t: "AIT y Fanelli (1868); FRE (1870); anarquismo", p: 0.5 },
    { t: "Socialismo: PSOE (1879), Pablo Iglesias y UGT (1888)", p: 0.5 },
    { t: "Diferencias y por qué predominó el anarquismo", p: 0.4 },
    { t: "Primeras leyes sociales y conclusión", p: 0.2 }],
    ["Orígenes.", "AIT.", "Socialismo.", "Diferencias.", "Conclusión."], "Dos corrientes obreras en un país poco industrializado");
  R("he49", "Comenta el texto de Mendizábal (1836): clasifícalo, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: texto jurídico-político, público (exposición de un decreto)", p: 0.4 },
    { t: "Contexto: regencia de María Cristina y primera guerra carlista; deuda", p: 0.4 },
    { t: "Ideas: venta de bienes del clero, reducir la deuda, crear propietarios afines", p: 0.5 },
    { t: "Relación: Madoz, latifundios y resultado distinto del declarado", p: 0.4 },
    { t: "Conclusión: revolución liberal agraria con límites", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Fundó la propiedad liberal pero no repartió la tierra");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Mendizábal y Madoz", ancha: true,
      tabla: { cab: ["", "Mendizábal", "Madoz"], filas: [
        ["Año", "1836", "1855"],
        ["Bienes", "Clero regular", "Ayuntamientos y Estado"],
        ["Fin", "Guerra carlista y deuda", "Déficit y ferrocarril"],
        ["Pago", "Con títulos de deuda", "En dinero, a plazos"]
      ] } },
    { titulo: "Por qué fue tardía la industrialización",
      pasos: ["Mercado interior pobre y pequeño.", "Transporte caro hasta el ferrocarril.", "Carbón escaso y caro.", "Agricultura atrasada, poco capital.", "Inestabilidad política y pérdida de América."],
      nota: "Tres focos: Cataluña (textil), País Vasco (hierro) y Asturias (hulla)." },
    { titulo: "Ferrocarril: fechas y cifras", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["1848", "Barcelona-Mataró"],
        ["1851", "Madrid-Aranjuez"],
        ["1855", "Ley General de Ferrocarriles (≈ 475 km)"],
        ["1866", "Crisis (≈ 5.000 km)"],
        ["1900", "≈ 13.000 km"]
      ] } },
    { titulo: "Aranceles", ancha: true,
      tabla: { cab: ["", "Figuerola", "Cánovas"], filas: [
        ["Año", "1869", "1891"],
        ["Tendencia", "Librecambista", "Proteccionista"],
        ["Época", "Sexenio", "Restauración"]
      ] } },
    { titulo: "Anarquismo y socialismo", ancha: true,
      tabla: { cab: ["", "Anarquismo", "Socialismo"], filas: [
        ["Teórico", "Bakunin", "Marx"],
        ["Estado", "Suprimirlo ya", "Conquistarlo"],
        ["Organizaciones", "FRE 1870, FTRE 1881", "PSOE 1879, UGT 1888"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Madoz desamortizó en 1836", bien: "Madoz en 1855; Mendizábal en 1836", por: "Mendizábal, clero; Madoz, ayuntamientos." },
        { mal: "Las desamortizaciones repartieron la tierra", bien: "La vendieron en subasta", por: "Compraron los ricos; creció el latifundio." },
        { mal: "El arancel Cánovas era librecambista", bien: "Era proteccionista (1891)", por: "El librecambista fue el de Figuerola (1869)." }
      ] }
  ];

  B.registrar("historia_esp", "t8", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: B.parte.hesp8a.nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
