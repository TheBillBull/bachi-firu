/* ============================================================
   Historia de España · ampliaciones · Tema 15 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta; fechas y cifras se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t15.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  var S = B.parte.hesp15a.secciones, NU_ = B.parte.hesp15a.nuevas;

  var resumen = [
    "España ingresó en la <b>OTAN</b> el 30 de mayo de 1982 (UCD, sin referéndum); el PSOE de <b>Felipe González</b>, que se había opuesto, convocó el 12 de marzo de 1986 un referéndum sobre la permanencia: ganó el «sí» (52,54 %) con tres condiciones. En 1999 España se integró en la estructura militar.",
    "Tras la solicitud de asociación de 1962 y el Acuerdo Preferencial de 1970, la solicitud de adhesión llegó en 1977; el tratado se firmó el 12 de junio de 1985 y el ingreso en la <b>CEE</b> fue el 1 de enero de 1986, junto con Portugal.",
    "La UE se profundizó con el <b>Acta Única</b> (1986), <b>Maastricht</b> (1992; ciudadanía europea y Fondo de Cohesión), <b>Schengen</b> (controles suprimidos en 1995) y el <b>euro</b> (moneda de cuenta en 1999; monedas y billetes en 2002).",
    "Los fondos estructurales y de cohesión, la PAC y la apertura modernizaron la economía y las infraestructuras; los costes se sintieron en industria, pesca y agricultura, y la moneda única limitó la política monetaria propia.",
    "La política exterior se ordena en cuatro ejes: Europa, Atlántico, <b>Iberoamérica</b> (Cumbres desde 1991) y <b>Mediterráneo</b> (Proceso de Barcelona, 1995); a ellos se suman la ONU, las misiones de paz, Gibraltar, el Sáhara Occidental, la inmigración y los retos globales. El relato llega hasta noviembre de 2023."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "España en Europa y en el mundo actual · 1953-2023",
    autores: [
      { n: "Del aislamiento a la integración", f: "1953-1986", l: "Pactos con EE. UU., ONU, OTAN y CEE" },
      { n: "Europa y mundo", f: "1986-2023", l: "UE, euro y política exterior" }
    ],
    obras: ["Gobiernos de Calvo-Sotelo, González, Aznar, Zapatero, Rajoy y Sánchez", "Reyes: Juan Carlos I y Felipe VI"],
    bloques: [
      { t: "La OTAN y la seguridad", frases: ["Ingreso en 1982 con la UCD, sin consulta.", "El PSOE cambia de postura y convoca el referéndum de 1986.", "Estructura militar en 1999."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["26 sep 1953", "Pactos de Madrid con EE. UU."], ["30 may 1982", "Ingreso en la OTAN"], ["12 mar 1986", "Referéndum de la OTAN"], ["1 dic 1988", "Convenio de Defensa con EE. UU."], ["1999", "Integración en la estructura militar"]] } },
      { t: "El camino hacia la CEE", frases: ["Franco la pidió en 1962; sin democracia no había entrada.", "La solicitud de 1977 abrió la vía.", "Negociación de 1979 a 1985."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["9 feb 1962", "Solicitud de asociación"], ["29 jun 1970", "Acuerdo Preferencial"], ["28 jul 1977", "Solicitud de adhesión"], ["12 jun 1985", "Firma del Tratado de Adhesión"], ["1 ene 1986", "Ingreso en la CEE"]] } },
      { t: "De la CEE a la UE y el euro", frases: ["Acta Única: mercado único.", "Maastricht crea la UE y la ciudadanía europea.", "Euro: cuenta en 1999, monedas y billetes en 2002."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["17 feb 1986", "Acta Única Europea"], ["7 feb 1992", "Tratado de Maastricht"], ["26 mar 1995", "Fin de los controles de Schengen"], ["1 ene 1999", "El euro, moneda de cuenta"], ["1 ene 2002", "Monedas y billetes en euros"]] } },
      { t: "Efectos de la integración", frases: ["Fondos estructurales y de cohesión; PAC.", "Autovías, AVE, Erasmus y convergencia.", "Costes en industria y pesca; la moneda única limita la política monetaria."],
        tabla: { cab: ["Beneficio", "Coste o límite"], filas: [["Fondos de cohesión", "Menos fondos tras 2004"], ["Mercado único", "Reconversión y competencia"], ["Euro: estabilidad", "Sin devaluación"]] } },
      { t: "Política exterior", frases: ["Cuatro ejes: Europa, Atlántico, Iberoamérica y Mediterráneo.", "Misiones de paz y presidencias del Consejo de la UE.", "Cinco presidencias: 1989, 1995, 2002, 2010 y 2023."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["18 jul 1991", "I Cumbre Iberoamericana"], ["30 oct 1991", "Conferencia de Paz de Madrid"], ["27 nov 1995", "Proceso de Barcelona"], ["13 jul 2008", "Unión por el Mediterráneo"]] } },
      { t: "Asuntos pendientes y retos", frases: ["Gibraltar y Sáhara Occidental: hechos y posturas.", "Inmigración: de país de emigración a país de acogida.", "Clima, pandemia y fondos europeos. Relato cerrado en noviembre de 2023."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["13 jul 1713", "Tratado de Utrecht"], ["14 nov 1975", "Acuerdos de Madrid sobre el Sáhara"], ["11 ene 2000", "Ley Orgánica 4/2000 de Extranjería"], ["21 jul 2020", "Acuerdo Next Generation EU"]] } }
    ],
    resumen: [
      "España pasó del <b>aislamiento</b> a la <b>integración</b>: ONU (1955), OTAN (1982), CEE (1986) y euro (2002).",
      "El ingreso es de <b>1982</b> y el referéndum de <b>1986</b>; la firma de la CEE es de <b>1985</b> y el ingreso de <b>1986</b>.",
      "La política exterior se apoya en cuatro ejes y, en lo esencial, en el <b>consenso</b> entre PSOE y PP."
    ],
    conecta: [
      { con: "Tema 14 (gobiernos constitucionales):", rel: "la política interior que aquí solo se menciona." },
      { con: "Tema 11 (franquismo):", rel: "el aislamiento y los Pactos de Madrid de 1953, punto de partida." }
    ],
    claves: [
      ["OTAN", "Alianza militar de Occidente (1949); España ingresó en 1982"],
      ["Referéndum de 1986", "Consulta sobre la permanencia en la OTAN: «sí» con tres condiciones"],
      ["CEE", "Comunidad Económica Europea (1957), antecedente de la UE"],
      ["Acervo comunitario", "Conjunto de normas que un país acepta al entrar en la Unión"],
      ["Fondos de cohesión", "Ayudas a países menos prósperos, creadas por Maastricht"],
      ["PAC", "Política Agrícola Común: precios y ayudas a la agricultura"],
      ["Maastricht", "Tratado (1992) que crea la Unión Europea y la ciudadanía europea"],
      ["Schengen", "Espacio sin controles en las fronteras interiores"],
      ["Criterios de convergencia", "Requisitos para entrar en el euro (déficit por debajo del 3 %)"],
      ["Cumbres Iberoamericanas", "Reuniones anuales de jefes de Estado desde 1991"]
    ],
    cita: { txt: "¿Considera conveniente para España permanecer en la Alianza Atlántica, de acuerdo con los términos propuestos por el Gobierno de la Nación?", autor: "Pregunta del referéndum del 12 de marzo de 1986 (fragmento adaptado)" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Protagonistas del tema",
      consigna: "Une cada nombre con su papel.",
      pares: [
        ["Leopoldo Calvo-Sotelo", "Presidente de la UCD; ingreso en la OTAN (1982)"],
        ["Felipe González", "Presidente socialista; referéndum de 1986 e ingreso en la CEE"],
        ["Fernando María Castiella", "Ministro de Franco que pidió la asociación a la CEE en 1962"],
        ["Marcelino Oreja", "Ministro de Exteriores de Suárez; solicitud de adhesión de 1977"],
        ["Fernando Morán", "Ministro de Exteriores del PSOE durante la negociación con la CEE"],
        ["Manuel Marín", "Secretario de Estado para las Comunidades Europeas y luego comisario"],
        ["Javier Solana", "Secretario general de la OTAN (1995-1999)"],
        ["José María Aznar", "Presidente del Gobierno cuando España se unió al euro"]
      ]
    },
    efectos: {
      titulo: "Efectos de la integración",
      consigna: "¿Es un beneficio o un coste/límite de la integración?",
      categorias: ["Beneficio", "Coste o límite"],
      items: [
        { t: "Fondos de cohesión para infraestructuras", c: 0 },
        { t: "Reconversión industrial y competencia exterior", c: 1 },
        { t: "Programa Erasmus", c: 0 },
        { t: "Cuotas lácteas y reducción de la flota pesquera", c: 1 },
        { t: "Mercado único de más de 300 millones de personas", c: 0 },
        { t: "Pérdida de la devaluación como instrumento", c: 1 },
        { t: "Ciudadanía europea y libre circulación", c: 0 },
        { t: "Menos fondos tras la ampliación de 2004", c: 1 }
      ]
    },
    etapas: {
      titulo: "Antes o después del ingreso en la CEE",
      consigna: "¿Es anterior al 1 de enero de 1986 o posterior?",
      categorias: ["Hasta 1985", "Desde 1986"],
      items: [
        { t: "Acuerdo Preferencial con la CEE (1970)", c: 0 },
        { t: "Tratado de Maastricht (1992)", c: 1 },
        { t: "Solicitud de adhesión (1977)", c: 0 },
        { t: "Euro en circulación (2002)", c: 1 },
        { t: "Ingreso en la OTAN (1982)", c: 0 },
        { t: "Referéndum de la OTAN (1986)", c: 1 },
        { t: "Firma del Tratado de Adhesión (1985)", c: 0 },
        { t: "Entrada de España en Schengen (1991)", c: 1 }
      ]
    },
    orden15: {
      titulo: "Seis hitos en orden",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Solicitud de asociación a la CEE (1962)" },
        { t: "Ingreso en la OTAN (1982)" },
        { t: "Ingreso en la CEE (1986)" },
        { t: "Tratado de Maastricht (1992)" },
        { t: "Monedas y billetes en euros (2002)" },
        { t: "Tratado de Lisboa (2007)" }
      ]
    },
    quiz15: {
      titulo: "Test del tema 15",
      preguntas: [
        { q: "¿Cuándo ingresó España en la OTAN?", op: ["El 30 de mayo de 1982", "El 12 de marzo de 1986", "El 1 de enero de 1986", "En 1999"], ok: 0, porque: "Fue con el Gobierno de Calvo-Sotelo (UCD), sin referéndum." },
        { q: "¿Qué se votó el 12 de marzo de 1986?", op: ["La permanencia en la OTAN", "El ingreso en la OTAN", "El ingreso en la CEE", "El Tratado de Maastricht"], ok: 0, porque: "Ganó el «sí» con el 52,54 %, con tres condiciones." },
        { q: "¿Qué partido convocó el referéndum de 1986?", op: ["El PSOE, en el Gobierno", "La UCD", "Alianza Popular", "El PCE"], ok: 0, porque: "Gobernaba Felipe González, que había cambiado la postura inicial del partido." },
        { q: "¿Cuándo se firmó el Tratado de Adhesión de España a la CEE?", op: ["El 12 de junio de 1985", "El 1 de enero de 1986", "El 7 de febrero de 1992", "El 28 de julio de 1977"], ok: 0, porque: "El ingreso efectivo fue el 1 de enero de 1986." },
        { q: "¿Qué país ingresó en la CEE a la vez que España?", op: ["Portugal", "Grecia", "Irlanda", "Austria"], ok: 0, porque: "España y Portugal entraron el 1 de enero de 1986; Grecia lo hizo en 1981." },
        { q: "¿Qué se pidió el 9 de febrero de 1962?", op: ["La asociación a la CEE", "El ingreso en la OTAN", "El ingreso en la ONU", "La adhesión a Schengen"], ok: 0, porque: "La solicitó Castiella; se rechazó por no ser una democracia." },
        { q: "¿Qué creó el Tratado de Maastricht (1992)?", op: ["La Unión Europea y la ciudadanía europea", "La CEE", "El espacio Schengen", "La OTAN"], ok: 0, porque: "En vigor desde el 1 de noviembre de 1993." },
        { q: "¿Qué ocurrió el 1 de enero de 2002?", op: ["Entraron en circulación monedas y billetes en euros", "Nació el euro como moneda de cuenta", "Se firmó el tratado de adhesión", "España entró en Schengen"], ok: 0, porque: "El euro de cuenta es de 1999; la peseta dejó de ser moneda legal el 28 de febrero de 2002." },
        { q: "¿Cuántas pesetas valía un euro al fijarse el cambio?", op: ["166,386", "100", "200", "150,25"], ok: 0, porque: "Es el tipo de conversión fijado para el 1 de enero de 1999." },
        { q: "¿Qué reunión iberoamericana tuvo lugar en Guadalajara en 1991?", op: ["La primera Cumbre Iberoamericana", "La Conferencia de Paz sobre Oriente Próximo", "El Proceso de Barcelona", "La cumbre de la OTAN"], ok: 0, porque: "Se celebró el 18 de julio de 1991 y dura dos jornadas." },
        { q: "¿Qué fue el Proceso de Barcelona de 1995?", op: ["Una asociación de la UE con los países de la ribera sur del Mediterráneo", "Un acuerdo con Iberoamérica", "El tratado del euro", "Un convenio con EE. UU."], ok: 0, porque: "Nació en la Conferencia Euromediterránea de noviembre de 1995." },
        { q: "¿Qué ocurrió el 5 de febrero de 1985?", op: ["Se reabrió la verja de Gibraltar", "Se firmó la adhesión a la CEE", "Se votó la OTAN", "Se creó la MINURSO"], ok: 0, porque: "La verja estaba cerrada desde 1969." },
        { q: "¿Qué ley regula los derechos de los extranjeros desde el 11 de enero de 2000?", op: ["La Ley Orgánica 4/2000", "La Ley de Memoria Histórica", "La Ley de Igualdad", "La Ley de Dependencia"], ok: 0, porque: "Sustituyó al marco de 1985." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["España ingresó en la OTAN en 1986", "España ingresó en la OTAN el 30 de mayo de 1982", "En 1986 hubo un referéndum sobre la permanencia", "El referéndum se celebró con el PSOE en el Gobierno"], ok: 0, porque: "El ingreso fue en 1982; en 1986 se votó la permanencia." },
        { q: "¿Cuál es FALSA?", op: ["El ingreso efectivo en la CEE fue en 1985", "El tratado se firmó el 12 de junio de 1985", "El ingreso fue el 1 de enero de 1986", "Portugal ingresó a la vez"], ok: 0, porque: "En 1985 solo se firmó; el ingreso fue en 1986." },
        { q: "¿Cuál es FALSA?", op: ["El euro entró en circulación en 1999", "El euro fue moneda de cuenta desde 1999", "Monedas y billetes llegaron en 2002", "Antes hubo que cumplir criterios de convergencia"], ok: 0, porque: "En 1999 solo se fijó el cambio; la circulación fue en 2002." },
        { q: "¿Cuál es FALSA?", op: ["La solicitud de 1962 fue de adhesión plena", "Fue presentada por Castiella", "Fue de asociación", "No prosperó porque España no era una democracia"], ok: 0, porque: "En 1962 se pidió asociación; la adhesión se solicitó en 1977." },
        { q: "¿Cuál es FALSA?", op: ["El Proceso de Barcelona es de 2008", "Es de 1995", "Es una asociación de la UE con el Mediterráneo", "La Unión por el Mediterráneo es posterior (2008)"], ok: 0, porque: "El Proceso de Barcelona es de 1995; 2008 es la Unión por el Mediterráneo." },
        { q: "¿Cuál es FALSA?", op: ["En 1975 España cedió la soberanía del Sáhara a Marruecos", "En 1975 se firmaron los Acuerdos de Madrid", "España abandonó la administración del territorio", "La ONU creó la MINURSO en 1991"], ok: 0, porque: "Los Acuerdos de Madrid trataron de la administración; el estatuto sigue pendiente en la ONU." },
        { q: "¿Cuál es FALSA?", op: ["La verja de Gibraltar se reabrió en 1969", "Se cerró en 1969", "Se reabrió plenamente el 5 de febrero de 1985", "Gibraltar fue cedido en el Tratado de Utrecht"], ok: 0, porque: "En 1969 se cerró; la reapertura es de 1985." },
        { q: "¿Cuál es FALSA?", op: ["Ganó el «no» en el referéndum de 1986", "Ganó el «sí» con el 52,54 %", "El Gobierno puso tres condiciones", "España no se integró entonces en la estructura militar"], ok: 0, porque: "Ganó el «sí»: España se quedó en la OTAN." },
        { q: "¿Cuál es FALSA?", op: ["España se integró en la estructura militar de la OTAN en 1986", "La integración fue en 1999", "En 1986 se excluyó la estructura militar", "Javier Solana fue secretario general de la OTAN"], ok: 0, porque: "En 1986 se excluyó; la integración llegó en 1999." }
      ]
    },
    tarjetas15: {
      titulo: "Tarjetas del tema 15",
      cartas: [
        { a: "Pactos de Madrid", b: "26 de septiembre de 1953: bases de EE. UU. a cambio de ayuda" },
        { a: "Ingreso en la ONU", b: "14 de diciembre de 1955" },
        { a: "Solicitud de 1962", b: "9 de febrero de 1962: asociación a la CEE (Castiella); no prosperó" },
        { a: "Acuerdo Preferencial", b: "29 de junio de 1970: rebaja de aranceles con la CEE" },
        { a: "Solicitud de adhesión", b: "28 de julio de 1977, con Suárez" },
        { a: "Consejo de Europa", b: "24 de noviembre de 1977" },
        { a: "Negociaciones con la CEE", b: "Abiertas el 5 de febrero de 1979" },
        { a: "Ingreso en la OTAN", b: "30 de mayo de 1982, con la UCD y sin referéndum" },
        { a: "Decálogo de paz y seguridad", b: "23 de octubre de 1984: condiciones de González" },
        { a: "Tratado de Adhesión a la CEE", b: "Firmado el 12 de junio de 1985" },
        { a: "Ingreso en la CEE", b: "1 de enero de 1986, junto con Portugal" },
        { a: "Referéndum de la OTAN", b: "12 de marzo de 1986: «sí» con el 52,54 % y tres condiciones" },
        { a: "Acta Única Europea", b: "17 de febrero de 1986: objetivo del mercado único" },
        { a: "Convenio con EE. UU.", b: "1 de diciembre de 1988: reduce la presencia norteamericana" },
        { a: "Peseta en el SME", b: "19 de junio de 1989" },
        { a: "Schengen", b: "Adhesión el 25 de junio de 1991; controles suprimidos el 26 de marzo de 1995" },
        { a: "Cumbre Iberoamericana", b: "Primera: 18 de julio de 1991 en Guadalajara" },
        { a: "Maastricht", b: "7 de febrero de 1992: crea la UE y la ciudadanía europea" },
        { a: "Fondo de Cohesión", b: "Creado en Maastricht; ayuda a países menos prósperos" },
        { a: "Proceso de Barcelona", b: "Noviembre de 1995: UE y países del Mediterráneo sur" },
        { a: "Cumbre de la OTAN en Madrid", b: "8 de julio de 1997" },
        { a: "Euro de cuenta", b: "1 de enero de 1999: 166,386 pesetas por euro" },
        { a: "Euro en circulación", b: "1 de enero de 2002; la peseta, hasta el 28 de febrero" },
        { a: "Ampliación de la UE", b: "1 de mayo de 2004: diez nuevos países" },
        { a: "Constitución Europea", b: "20 de febrero de 2005: «sí» del 76,7 % con participación del 42 %" },
        { a: "Tratado de Lisboa", b: "Firmado el 13 de diciembre de 2007; en vigor el 1 de diciembre de 2009" },
        { a: "Unión por el Mediterráneo", b: "13 de julio de 2008" },
        { a: "Presidencias españolas", b: "1989, 1995, 2002, 2010 y 2023" }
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
  O("ge1", 1, "¿En qué año ingresó España en la OTAN?", ["1982", "1986", "1985", "1999"], 0, ["El 30 de mayo de 1982, con el Gobierno de Calvo-Sotelo."]);
  T("ge2", 1, "Completa: el referéndum sobre la permanencia en la OTAN se celebró en el año ______.", "Año =", ["1986"], ["Fue el 12 de marzo de 1986."]);
  O("ge3", 1, "¿Qué gobierno convocó el referéndum de la OTAN?", ["El de Felipe González (PSOE)", "El de Suárez (UCD)", "El de Aznar (PP)", "El de Calvo-Sotelo (UCD)"], 0, ["Gobernaba el PSOE desde diciembre de 1982."]);
  T("ge4", 1, "Completa: España firmó el Tratado de Adhesión a la CEE en el año ______.", "Año =", ["1985"], ["El 12 de junio de 1985."]);
  O("ge5", 1, "¿Cuándo entró en vigor la adhesión de España a la CEE?", ["El 1 de enero de 1986", "El 12 de junio de 1985", "El 12 de marzo de 1986", "El 7 de febrero de 1992"], 0, ["Entró en vigor junto con la de Portugal."]);
  O("ge6", 1, "¿Qué tratado de 1992 creó la Unión Europea?", ["El de Maastricht", "El de Roma", "El de Lisboa", "El Acta Única"], 0, ["Se firmó el 7 de febrero de 1992."]);
  T("ge7", 1, "Completa: las monedas y billetes en euros entraron en circulación en el año ______.", "Año =", ["2002"], ["El 1 de enero de 2002."]);
  O("ge8", 1, "¿Qué moneda sustituyó el euro?", ["La peseta", "El marco", "El escudo", "La libra"], 0, ["La peseta dejó de tener curso legal el 28 de febrero de 2002."]);
  O("ge9", 1, "¿Cuántos países eran miembros de la CEE cuando ingresó España (con Portugal)?", ["12", "10", "15", "25"], 0, ["Eran 10 y con España y Portugal pasaron a 12."]);
  T("ge10", 1, "Completa: la primera Cumbre Iberoamericana fue en el año ______.", "Año =", ["1991"], ["El 18 de julio de 1991, en Guadalajara (México)."]);
  O("ge11", 1, "¿Qué ciudad dio nombre al proceso de 1995 con los países del Mediterráneo?", ["Barcelona", "Madrid", "Sevilla", "Valencia"], 0, ["La Conferencia Euromediterránea se reunió en Barcelona."]);
  O("ge12", 1, "¿Qué ocurrió el 5 de febrero de 1985?", ["La reapertura de la verja de Gibraltar", "El ingreso en la CEE", "El referéndum de la OTAN", "El ingreso en la ONU"], 0, ["Estaba cerrada desde 1969."]);
  O("ge13", 1, "¿En qué año entró España en la ONU?", ["1955", "1945", "1953", "1975"], 0, ["El 14 de diciembre de 1955."]);
  M("ge14", 1, "Empareja cada hecho con su año.", [
    C("Ingreso en la OTAN", ["1982", "1985", "1986", "1992"], 0),
    C("Firma del tratado de la CEE", ["1982", "1985", "1986", "1992"], 1),
    C("Ingreso en la CEE", ["1982", "1985", "1986", "1992"], 2),
    C("Tratado de Maastricht", ["1982", "1985", "1986", "1992"], 3)],
    ["OTAN, 1982; firma, 1985; ingreso, 1986; Maastricht, 1992."], "OTAN 1982; firma 1985; ingreso 1986; Maastricht 1992");
  O("ge15", 1, "¿Quién presidía el Gobierno cuando España ingresó en la CEE?", ["Felipe González", "Adolfo Suárez", "José María Aznar", "Leopoldo Calvo-Sotelo"], 0, ["Gobernó de 1982 a 1996."]);

  // ---- nivel 2
  V("ge16", 2, "España ingresó en la OTAN en 1986.", false, [
    "Es falso: ingresó en 1982; en 1986 se votó la permanencia.",
    "Es verdadero: el ingreso fue el 12 de marzo de 1986.",
    "Es verdadero: ingresó con Felipe González.",
    "Es falso: ingresó en 1999."], 0, ["Son dos fechas y dos gobiernos distintos."], "Falso");
  V("ge17", 2, "La solicitud de 1962 fue de adhesión plena.", false, [
    "Es falso: fue de asociación; la solicitud de adhesión es de 1977.",
    "Es verdadero: fue de adhesión y se aceptó.",
    "Es verdadero: la presentó Suárez.",
    "Es falso: fue de 1970."], 0, ["Castiella pidió la asociación y no prosperó por no ser España una democracia."], "Falso");
  V("ge18", 2, "El PSOE defendió la permanencia en la OTAN en el referéndum de 1986.", true, [
    "Es verdadero: gobernaba y cambió su postura inicial.",
    "Es falso: pidió votar «no».",
    "Es falso: pidió la abstención.",
    "Es verdadero: pero con otro presidente, Suárez."], 0, ["Había hecho campaña con «OTAN, de entrada no» y luego defendió el «sí» con condiciones."], "Verdadero");
  V("ge19", 2, "Con el euro, España conservó la política monetaria propia.", false, [
    "Es falso: la política monetaria pasó al Banco Central Europeo.",
    "Es verdadero: el Banco de España fijaba los tipos.",
    "Es verdadero: el euro es solo una moneda de cuenta.",
    "Es falso: la perdió en 1986."], 0, ["El Banco de España pasó a formar parte del Eurosistema."], "Falso");
  M("ge20", 2, "Empareja cada hecho con su año.", [
    C("Peseta en el SME", ["1989", "1991", "1995", "1999"], 0),
    C("Adhesión a Schengen", ["1989", "1991", "1995", "1999"], 1),
    C("Fin de controles de Schengen", ["1989", "1991", "1995", "1999"], 2),
    C("Euro de cuenta", ["1989", "1991", "1995", "1999"], 3)],
    ["SME 1989; adhesión a Schengen 1991; controles suprimidos 1995; euro de cuenta 1999."], "SME 1989; adhesión Schengen 1991; controles 1995; euro 1999");
  O("ge21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Solicitud de 1962 → solicitud de 1977 → firma de 1985 → ingreso en la CEE",
    "Solicitud de 1977 → solicitud de 1962 → firma de 1985 → ingreso en la CEE",
    "Solicitud de 1962 → firma de 1985 → solicitud de 1977 → ingreso en la CEE",
    "Firma de 1985 → solicitud de 1962 → solicitud de 1977 → ingreso en la CEE"], 0, ["1962, 1977, 1985 y 1986."]);
  O("ge22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Ingreso en la OTAN → referéndum de la OTAN → convenio con EE. UU. → estructura militar",
    "Referéndum de la OTAN → ingreso en la OTAN → convenio con EE. UU. → estructura militar",
    "Ingreso en la OTAN → convenio con EE. UU. → referéndum de la OTAN → estructura militar",
    "Ingreso en la OTAN → referéndum de la OTAN → estructura militar → convenio con EE. UU."], 0, ["1982, 1986, 1988 y 1999."]);
  O("ge23", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Maastricht → Schengen sin controles → euro de cuenta → euro en circulación",
    "Schengen sin controles → Maastricht → euro de cuenta → euro en circulación",
    "Maastricht → euro de cuenta → Schengen sin controles → euro en circulación",
    "Maastricht → Schengen sin controles → euro en circulación → euro de cuenta"], 0, ["1992, 1995, 1999 y 2002."]);
  O("ge24", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Cumbre Iberoamericana → Proceso de Barcelona → ampliación de la UE → Unión por el Mediterráneo",
    "Proceso de Barcelona → Cumbre Iberoamericana → ampliación de la UE → Unión por el Mediterráneo",
    "Cumbre Iberoamericana → ampliación de la UE → Proceso de Barcelona → Unión por el Mediterráneo",
    "Cumbre Iberoamericana → Proceso de Barcelona → Unión por el Mediterráneo → ampliación de la UE"], 0, ["1991, 1995, 2004 y 2008."]);
  O("ge25", 2, "¿Por qué es importante la entrada en la CEE más allá de lo económico?", ["Porque certificó la normalización democrática y puso fin al aislamiento", "Porque se aprobó la Constitución", "Porque desapareció el terrorismo", "Porque España entró en la OTAN"], 0, ["Una comunidad de democracias admitió a España cuando ya lo era."]);
  O("ge26", 2, "¿Qué introdujo el Tratado de Maastricht para los ciudadanos?", ["La ciudadanía europea", "El pasaporte español", "El servicio militar europeo", "El carné de conducir único"], 0, ["Incluye votar y presentarse en elecciones municipales y europeas del país de residencia."]);
  O("ge27", 2, "¿Qué fue el Fondo de Cohesión?", ["Una ayuda europea a países menos prósperos", "Un tratado militar", "Una moneda", "Un acuerdo con Iberoamérica"], 0, ["Se creó por el Tratado de Maastricht; España fue uno de los principales beneficiarios."]);
  O("ge28", 2, "¿Qué mide la deuda del 60 % y el déficit del 3 % del PIB?", ["Los criterios de convergencia para entrar en el euro", "Los costes de la OTAN", "Los fondos de la PAC", "La ayuda al desarrollo"], 0, ["Son criterios de Maastricht."]);
  O("ge29", 2, "¿Qué ocurrió el 2 de mayo de 1998?", ["España quedó entre los once países fundadores del euro", "Se firmó la adhesión a la CEE", "Entraron las monedas de euro", "Se celebró la Cumbre de Madrid de la OTAN"], 0, ["Cumplía los criterios de convergencia."]);
  M("ge30", 2, "Empareja cada término con su definición.", [
    C("Acervo comunitario", ["Normas que acepta un país al entrar en la UE", "Espacio sin controles en fronteras interiores", "Ayudas a la agricultura", "Reuniones anuales iberoamericanas"], 0),
    C("Schengen", ["Normas que acepta un país al entrar en la UE", "Espacio sin controles en fronteras interiores", "Ayudas a la agricultura", "Reuniones anuales iberoamericanas"], 1),
    C("PAC", ["Normas que acepta un país al entrar en la UE", "Espacio sin controles en fronteras interiores", "Ayudas a la agricultura", "Reuniones anuales iberoamericanas"], 2),
    C("Cumbres Iberoamericanas", ["Normas que acepta un país al entrar en la UE", "Espacio sin controles en fronteras interiores", "Ayudas a la agricultura", "Reuniones anuales iberoamericanas"], 3)],
    ["Acervo, Schengen, PAC y Cumbres."], "Acervo–normas; Schengen–sin controles; PAC–agricultura; Cumbres–reuniones iberoamericanas");
  O("ge31", 2, "¿Qué condición NO era una de las tres del referéndum de 1986?", ["Salir de la ONU", "No integrarse en la estructura militar", "Mantener España sin armas nucleares", "Reducir la presencia militar de EE. UU."], 0, ["Las tres condiciones eran las otras tres."]);

  // ---- nivel 3
  NU("ge32", 3, "España ingresó en la OTAN en 1982 y se votó la permanencia en 1986. ¿Cuántos años pasaron?", 4, "años", ["1986 − 1982 = 4."], "4 años");
  NU("ge33", 3, "El tratado de adhesión a la CEE se firmó el 12 de junio de 1985 y entró en vigor el 1 de enero de 1986. ¿Cuántos meses completos pasaron?", 6, "meses", ["Del 12 de junio al 12 de diciembre hay 6 meses; el 1 de enero aún no llega al 12 de enero que completaría el séptimo."], "6 meses");
  NU("ge34", 3, "El euro nació como moneda de cuenta el 1 de enero de 1999 y entró en circulación el 1 de enero de 2002. ¿Cuántos años pasaron?", 3, "años", ["2002 − 1999 = 3."], "3 años");
  NU("ge35", 3, "El euro entró en circulación el 1 de enero de 2002 y la peseta perdió el curso legal el 28 de febrero de 2002. ¿Cuántos días pasaron entre ambas fechas?", 58, "días", ["Enero tiene 31 días; del 1 de enero al 28 de febrero hay 31 + 27 = 58 días."], "58 días");
  NU("ge36", 3, "Si 1 euro equivale a 166,386 pesetas, ¿cuántas pesetas son 10 euros?", 1663.86, "pesetas", ["10 × 166,386 = 1663,86."], "1663,86 pesetas", 0.01);
  NU("ge37", 3, "Si 1 euro equivale a 166,386 pesetas, ¿cuántos euros son 33.277,2 pesetas?", 200, "euros", ["33.277,2 ÷ 166,386 = 200."], "200 euros", 0.01);
  NU("ge38", 3, "En 1962 se pidió la asociación a la CEE y en 1986 se ingresó. ¿Cuántos años pasaron?", 24, "años", ["1986 − 1962 = 24."], "24 años");
  NU("ge39", 3, "En el referéndum de 1986 ganó el «sí» con el 52,54 %. ¿Cuántos puntos porcentuales superó el 50 %?", 2.54, "puntos", ["52,54 − 50 = 2,54."], "2,54 puntos", 0.01);
  NU("ge40", 3, "Se abrieron las negociaciones el 5 de febrero de 1979 y se firmó el tratado el 12 de junio de 1985. ¿Cuántos años completos pasaron?", 6, "años", ["De febrero de 1979 a febrero de 1985 son 6 años; la firma es en junio de 1985, y no llega a los 7."], "6 años");
  O("ge41", 3, "Texto: «La participación de España en la Alianza Atlántica no incluirá su incorporación a la estructura militar integrada» (fragmento adaptado, 1986). ¿Qué muestra?", [
    "Que el Gobierno puso una condición para permanecer en la OTAN",
    "Que España salía de la OTAN",
    "Que España ingresaba por primera vez en la OTAN",
    "Que se disolvía la Alianza"], 0, ["Es una de las tres condiciones del referéndum de 1986."], "Una condición para permanecer");
  O("ge42", 3, "Texto: «establecer un espacio común de paz y estabilidad» (Declaración de Barcelona, fragmento adaptado). ¿A qué proceso pertenece?", [
    "A la asociación euromediterránea de 1995",
    "A las Cumbres Iberoamericanas",
    "A la cumbre de la OTAN de 1997",
    "Al Tratado de Lisboa"], 0, ["Es la Conferencia Euromediterránea de noviembre de 1995."], "Proceso de Barcelona");
  V("ge43", 3, "Tras el referéndum de 1986, España se integró inmediatamente en la estructura militar de la OTAN.", false, [
    "Es falso: se integró en 1999, trece años después.",
    "Es verdadero: se integró en 1986.",
    "Es verdadero: se integró en 1982.",
    "Es falso: no se ha integrado nunca."], 0, ["Una de las tres condiciones era no integrarse en la estructura militar."], "Falso");
  R("ge44", "Explica el ingreso de España en la CEE: antecedentes, negociación y efectos. (Pregunta tipo PAU)", 9, [
    { t: "Antecedentes: solicitud de asociación (1962), Acuerdo Preferencial (1970) y solicitud de adhesión (1977)", p: 0.5 },
    { t: "Negociación: apertura en 1979, retrasos y firma el 12 de junio de 1985", p: 0.4 },
    { t: "Ingreso el 1 de enero de 1986 con Portugal y periodos transitorios", p: 0.4 },
    { t: "Efectos: fondos, PAC, infraestructuras, convergencia y costes", p: 0.4 },
    { t: "Conclusión sobre la normalización democrática", p: 0.3 }],
    ["Antecedentes.", "Negociación.", "Ingreso.", "Efectos.", "Conclusión."], "Una integración que consolidó la democracia y modernizó la economía");
  R("ge45", "Explica la OTAN en la España democrática: ingreso, referéndum y estructura militar. (Pregunta tipo PAU)", 9, [
    { t: "Ingreso: 30 de mayo de 1982, Calvo-Sotelo, sin consulta; oposición del PSOE", p: 0.5 },
    { t: "Cambio del PSOE y Decálogo de 1984", p: 0.4 },
    { t: "Referéndum del 12 de marzo de 1986: sí con el 52,54 % y tres condiciones", p: 0.5 },
    { t: "Después: Convenio de 1988 e integración en 1999", p: 0.3 },
    { t: "Conclusión con vocabulario neutro", p: 0.3 }],
    ["Ingreso.", "Cambio.", "Referéndum.", "Después.", "Conclusión."], "De la oposición a la permanencia, con consenso posterior");
  R("ge46", "Explica el camino de la CEE a la Unión Europea y al euro. (Pregunta tipo PAU)", 9, [
    { t: "Acta Única (1986) y mercado único", p: 0.4 },
    { t: "Maastricht (1992): UE, ciudadanía europea y Fondo de Cohesión", p: 0.5 },
    { t: "Criterios de convergencia y mayo de 1998", p: 0.4 },
    { t: "Euro: 1999 (cuenta) y 2002 (monedas y billetes)", p: 0.5 },
    { t: "Schengen, ampliación de 2004 y Lisboa", p: 0.2 }],
    ["Acta Única.", "Maastricht.", "Convergencia.", "Euro.", "Schengen y ampliación."], "Más integración con menos soberanía monetaria");
  R("ge47", "Explica los ejes de la política exterior española desde 1986. (Pregunta tipo PAU)", 9, [
    { t: "Europa: UE y euro como prioridad", p: 0.4 },
    { t: "Atlántico: OTAN y relación con EE. UU.", p: 0.4 },
    { t: "Iberoamérica: Cumbres desde 1991", p: 0.4 },
    { t: "Mediterráneo: Proceso de Barcelona (1995) y relación con Marruecos", p: 0.4 },
    { t: "ONU, misiones de paz y conclusión neutral", p: 0.4 }],
    ["Europa.", "Atlántico.", "Iberoamérica.", "Mediterráneo.", "ONU y conclusión."], "Una política exterior con cuatro ejes y amplio consenso");
  R("ge48", "Comenta la pregunta del referéndum de la OTAN de 1986: clasifícala, sitúala, expón sus ideas, relaciónala con el tema y concluye.", 11, [
    { t: "Clasifica: texto político-jurídico, pregunta oficial de una consulta", p: 0.4 },
    { t: "Contexto: ingreso de 1982, cambio del PSOE y CEE", p: 0.4 },
    { t: "Ideas: permanencia y tres condiciones", p: 0.5 },
    { t: "Relación: equilibrio entre Europa y Atlántico", p: 0.4 },
    { t: "Conclusión: resultado de 52,54 % y estructura militar en 1999", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Una consulta que fijó el modelo de la presencia de España en la OTAN");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Camino a la CEE", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["9 de febrero de 1962", "Solicitud de asociación"],
        ["29 de junio de 1970", "Acuerdo Preferencial"],
        ["28 de julio de 1977", "Solicitud de adhesión"],
        ["12 de junio de 1985", "Firma del tratado"],
        ["1 de enero de 1986", "Ingreso con Portugal"]
      ] } },
    { titulo: "La OTAN, paso a paso", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["30 de mayo de 1982", "Ingreso (UCD)"],
        ["12 de marzo de 1986", "Referéndum: permanencia (PSOE)"],
        ["1 de diciembre de 1988", "Convenio con EE. UU."],
        ["1999", "Estructura militar"]
      ] } },
    { titulo: "Del euro a Lisboa",
      pasos: ["1986: Acta Única.", "1992: Maastricht.", "1999: euro de cuenta.", "2002: monedas y billetes.", "2007: firma del Tratado de Lisboa."],
      nota: "Cuenta 1999; circulación 2002." },
    { titulo: "Los cuatro ejes de la política exterior", ancha: true,
      tabla: { cab: ["Eje", "Hito"], filas: [
        ["Europa", "CEE (1986) y euro (2002)"],
        ["Atlántico", "OTAN (1982) y bases de EE. UU."],
        ["Iberoamérica", "Cumbre de 1991"],
        ["Mediterráneo", "Proceso de Barcelona (1995)"]
      ] } },
    { titulo: "Presidencias españolas", ancha: true,
      tabla: { cab: ["Año", "Presidente del Gobierno"], filas: [
        ["1989", "Felipe González"],
        ["1995", "Felipe González"],
        ["2002", "José María Aznar"],
        ["2010", "José Luis Rodríguez Zapatero"],
        ["2023", "Pedro Sánchez"]
      ] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Ingreso en la OTAN en 1986", bien: "1982; en 1986 hubo referéndum", por: "El ingreso fue con la UCD." },
        { mal: "Euro en circulación en 1999", bien: "Cuenta en 1999; circulación en 2002", por: "Son dos fechas distintas." },
        { mal: "Ingreso en la CEE en 1985", bien: "Firma en 1985; ingreso en 1986", por: "El 1 de enero de 1986." }
      ] }
  ];

  B.registrar("historia_esp", "t15", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: NU_,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
