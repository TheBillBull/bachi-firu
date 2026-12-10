/* ============================================================
   Historia de España · ampliaciones · Tema 6 (parte C)
   Ficha de un vistazo, resumen y datos de actividades (test, tarjetas, «encuentra el error», ordenar, clasificar, emparejar).
   Todas las fechas se contrastan con la tabla HECHOS de herramientas/verificar_historia_esp_t6.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t6/" + ref); }
  var A = B.parte.hesp6a, S = A.secciones;
  S[1] += "<h5>Practica: personajes del tema</h5>" + w("emparejar", "personajes");

  A.resumen = [
    "Entre 1833 y 1874 España intenta construir un <b>Estado liberal</b> entre guerras y pronunciamientos: la regencia de <b>María Cristina</b> y la <b>Primera Guerra Carlista</b> (1833-1840, Convenio de Vergara en 1839), la regencia de <b>Espartero</b> (1841-1843) y el reinado de <b>Isabel II</b>.",
    "<b>Moderados</b> (soberanía compartida, sufragio restringido, orden, Iglesia) frente a <b>progresistas</b> (soberanía nacional, libertades, Milicia): Estatuto Real (1834), Constituciones de <b>1837</b> y <b>1845</b>, y alternancia por pronunciamiento.",
    "La <b>desamortización</b> de <b>Mendizábal</b> (1836, bienes del clero regular) y de <b>Madoz</b> (1855, bienes de municipios, Estado e Iglesia) llena la Hacienda, pero concentra la tierra en pocas manos.",
    "<b>Década Moderada</b> (1844-1854: Guardia Civil, Concordato de 1851), <b>Bienio Progresista</b> (1854-1856), <b>Unión Liberal</b> (1856-1863) y crisis final del reinado (1863-1868).",
    "<b>Sexenio Democrático</b>: Revolución Gloriosa (1868), Constitución de <b>1869</b> (soberanía nacional, sufragio universal masculino, libertad de cultos), Amadeo I (1871-1873) y Primera República (1873-1874, cuatro presidentes, cantonalismo) hasta el golpe de <b>Pavía</b> (1874) y el pronunciamiento de <b>Martínez Campos</b> (diciembre de 1874)."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  A.vistazo = {
    titulo: "1833-1874 · de la muerte de Fernando VII a la Restauración",
    autores: [
      { n: "Isabel II", f: "Reina 1833-1868", l: "Regencias: María Cristina y Espartero hasta 1843" },
      { n: "Amadeo I", f: "1871-1873", l: "Rey de la dinastía de Saboya" },
      { n: "Primera República", f: "1873-1874", l: "Figueras, Pi y Margall, Salmerón, Castelar" }
    ],
    obras: ["Estatuto Real (1834)", "Constitución de 1837", "Constitución de 1845", "Constitución de 1869"],
    bloques: [
      { t: "Regencia y carlismo (1833-1840)", frases: ["Carlos María Isidro rechaza a Isabel II.", "Carlistas: campo del norte, fueros, absolutismo.", "Convenio de Vergara (1839) pone fin a la guerra en el norte."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1833", "Muere Fernando VII; empieza la guerra"], ["1834", "Estatuto Real"], ["1839", "Convenio de Vergara"]] } },
      { t: "Dos liberalismos", frases: ["Moderados: orden, rey fuerte, sufragio muy restringido.", "Progresistas: soberanía nacional y más libertades.", "Se alternan por pronunciamiento, no por elecciones."],
        tabla: { cab: ["Moderados", "Progresistas"], filas: [["Constitución de 1845", "Constitución de 1837"], ["Guardia Civil", "Milicia Nacional"], ["Alcaldes nombrados", "Alcaldes elegidos"]] } },
      { t: "Desamortización y economía", frases: ["Mendizábal (1836): bienes del clero regular.", "Madoz (1855): bienes de municipios y Estado.", "Ferrocarril desde 1848; ley de 1855."],
        tabla: { cab: ["Mendizábal", "Madoz"], filas: [["1836", "1855"], ["Guerra y deuda", "Ferrocarril y deuda"], ["Clero regular", "Municipios, Estado, Iglesia"]] } },
      { t: "Isabel II (1843-1868)", frases: ["Década Moderada (1844-1854): Guardia Civil y Concordato de 1851.", "Bienio Progresista (1854-1856): Vicalvarada y Ley Madoz.", "Unión Liberal (1856-1863) y crisis (1863-1868)."],
        tabla: { cab: ["Etapa", "Fechas"], filas: [["Década Moderada", "1844-1854"], ["Bienio Progresista", "1854-1856"], ["Unión Liberal", "1856-1863"]] } },
      { t: "Sexenio Democrático (1868-1874)", frases: ["Gloriosa: Cádiz y Alcolea (1868).", "Constitución de 1869: sufragio universal masculino.", "Amadeo I abdica y llega la República."],
        tabla: { cab: ["Presidente", "1873"], filas: [["Figueras", "febrero"], ["Pi y Margall", "junio"], ["Salmerón", "julio"], ["Castelar", "septiembre"]] } },
      { t: "Final y herencia", frases: ["Cantonalismo y tres guerras a la vez.", "Pavía (3 de enero de 1874) disuelve las Cortes.", "Martínez Campos (29 de diciembre de 1874) proclama a Alfonso XII."],
        tabla: { cab: ["Golpe", "Fecha"], filas: [["Pavía", "enero de 1874"], ["Martínez Campos", "diciembre de 1874"]] } }
    ],
    resumen: [
      "España <b>levanta un Estado liberal</b> (administración, Hacienda, propiedad libre) pero no logra un régimen político <b>estable</b>: la política se decide con pronunciamientos.",
      "El sistema isabelino <b>excluía</b> a demócratas y republicanos y cae en 1868; el Sexenio prueba la <b>democracia</b> y fracasa por falta de apoyos y por tres guerras.",
      "En 1874 el Ejército restaura la monarquía con <b>Alfonso XII</b>: empieza la Restauración."
    ],
    conecta: [
      { con: "Tema 5 (crisis del Antiguo Régimen):", rel: "Cádiz, Fernando VII y la Pragmática Sanción explican el carlismo." },
      { con: "Tema 7 (Restauración):", rel: "Cánovas ordena el sistema que sigue a Sagunto." }
    ],
    claves: [
      ["Carlismo", "Movimiento absolutista y foral que defiende a Carlos María Isidro"],
      ["Estatuto Real", "Carta otorgada de 1834: Cortes de dos estamentos"],
      ["Desamortización", "Venta en subasta de bienes de «manos muertas»"],
      ["Pronunciamiento", "Sublevación militar con apoyo civil para cambiar el gobierno"],
      ["Sufragio censitario", "Solo vota quien paga cierto nivel de impuestos"],
      ["Guardia Civil", "Cuerpo militar de orden público creado en 1844"],
      ["Concordato de 1851", "Acuerdo con la Iglesia: culto sostenido por el Estado"],
      ["Unión Liberal", "Partido de centro de O'Donnell (1856-1863)"],
      ["Gloriosa", "Revolución de septiembre de 1868 que derriba a Isabel II"],
      ["Cantonalismo", "Rebelión de ciudades que se declaran cantones en 1873"]
    ],
    cita: { txt: "La soberanía reside esencialmente en la Nación, de la cual emanan todos los poderes.", autor: "Constitución de 1869", obra: "art. 32 (ortografía actualizada)" }
  };

  // ---------------------------------------------------------------- datos de actividades
  A.datos = {
    personajes: {
      titulo: "Personajes del tema",
      consigna: "Une cada personaje con su papel.",
      pares: [
        ["Zumalacárregui", "General carlista que organiza la guerrilla en el norte"],
        ["Maroto", "General carlista que firma el Convenio de Vergara"],
        ["Espartero", "General vencedor del carlismo y regente de 1841 a 1843"],
        ["Mendizábal", "Político progresista de la desamortización de 1836"],
        ["Narváez", "General moderado, figura de la Década Moderada"],
        ["O'Donnell", "General de la Vicalvarada y de la Unión Liberal"],
        ["Prim", "General progresista de la Gloriosa; asesinado en 1870"],
        ["Pavía", "Capitán general que disuelve las Cortes el 3 de enero de 1874"]
      ]
    },
    presidentes: {
      titulo: "Presidentes de la Primera República",
      consigna: "Une cada presidente con lo que ocurrió con él.",
      pares: [
        ["Figueras", "Abre la República en febrero de 1873 y dimite en junio"],
        ["Pi y Margall", "Federal: proyecto de constitución y estallido del cantonalismo"],
        ["Salmerón", "Usa el Ejército contra los cantones y dimite por las penas de muerte"],
        ["Castelar", "Gobierna hasta el golpe de Pavía de enero de 1874"]
      ]
    },
    desam: {
      titulo: "Dos desamortizaciones",
      consigna: "Clasifica cada rasgo según la desamortización a la que pertenece.",
      categorias: ["Mendizábal (1836)", "Madoz (1855)"],
      items: [
        { t: "Decreto de 19 de febrero de 1836", c: 0 },
        { t: "Ley de 1 de mayo de 1855", c: 1 },
        { t: "Afecta sobre todo al clero regular", c: 0 },
        { t: "Vende los bienes de los ayuntamientos", c: 1 },
        { t: "Busca dinero para la guerra carlista", c: 0 },
        { t: "Busca dinero para el ferrocarril", c: 1 },
        { t: "Se aplica durante la regencia de María Cristina", c: 0 },
        { t: "Se aplica durante el Bienio Progresista", c: 1 }
      ]
    },
    modprog: {
      titulo: "Moderados o progresistas",
      consigna: "Toca un rasgo y después el partido al que corresponde.",
      categorias: ["Moderados", "Progresistas"],
      items: [
        { t: "Soberanía compartida entre el rey y las Cortes", c: 0 },
        { t: "Soberanía nacional", c: 1 },
        { t: "Milicia Nacional", c: 1 },
        { t: "Guardia Civil", c: 0 },
        { t: "Alcaldes nombrados por el gobierno", c: 0 },
        { t: "Ayuntamientos elegidos", c: 1 },
        { t: "Senado vitalicio y de nombramiento real", c: 0 },
        { t: "Constitución de 1837", c: 1 }
      ]
    },
    etapas6: {
      titulo: "Las etapas del tema",
      consigna: "Toca un hecho y después la etapa a la que corresponde.",
      categorias: ["Regencias (1833-1843)", "Década Moderada y Bienio (1844-1856)", "Unión Liberal y crisis (1856-1868)", "Sexenio (1868-1874)"],
      items: [
        { t: "Estatuto Real (1834)", c: 0 },
        { t: "Constitución de 1837", c: 0 },
        { t: "Guardia Civil (1844)", c: 1 },
        { t: "Concordato (1851)", c: 1 },
        { t: "Ley Madoz (1855)", c: 1 },
        { t: "Guerra de África (1859)", c: 2 },
        { t: "Pacto de Ostende (1866)", c: 2 },
        { t: "Constitución de 1869", c: 3 },
        { t: "Cantonalismo (1873)", c: 3 },
        { t: "Golpe de Pavía (1874)", c: 3 }
      ]
    },
    orden6a: {
      titulo: "De Abrantes a Espartero",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Manifiesto de Abrantes (1833)" },
        { t: "Estatuto Real (1834)" },
        { t: "Decreto de desamortización de Mendizábal (1836)" },
        { t: "Constitución de 1837" },
        { t: "Convenio de Vergara (1839)" },
        { t: "Regencia de Espartero (1841)" }
      ]
    },
    orden6b: {
      titulo: "El Sexenio Democrático",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Revolución Gloriosa (1868)" },
        { t: "Constitución de 1869" },
        { t: "Las Cortes eligen a Amadeo de Saboya (1870)" },
        { t: "Amadeo I, proclamado rey (1871)" },
        { t: "Proclamación de la Primera República (1873)" },
        { t: "Golpe de Pavía (1874)" }
      ]
    },
    orden6c: {
      titulo: "Seis fechas clave de 1839 a 1874",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Convenio de Vergara (1839)" },
        { t: "Creación de la Guardia Civil (1844)" },
        { t: "Ley Madoz (1855)" },
        { t: "Pacto de Ostende (1866)" },
        { t: "Primera República (1873)" },
        { t: "Pronunciamiento de Martínez Campos en Sagunto (1874)" }
      ]
    },
    poder: {
      titulo: "Cómo se gobernaba",
      preguntas: [
        { q: "En el reinado de Isabel II, ¿quién elegía normalmente al jefe del gobierno?", op: ["La reina", "El Congreso por mayoría", "El Senado", "Los electores en las urnas"], ok: 0, porque: "La reina elegía al gobierno y este convocaba elecciones que ganaba con fraude." },
        { q: "¿Qué hacía un partido excluido que quería llegar al poder?", op: ["Se pronunciaba con apoyo militar", "Ganaba las elecciones", "Esperaba al sufragio universal", "Pedía un referéndum"], ok: 0, porque: "El pronunciamiento fue el método habitual (1840, 1843, 1854, 1868)." },
        { q: "El sistema electoral censitario significaba que…", op: ["solo votaban los que superaban un nivel de renta o impuestos", "votaban solo los militares", "votaban solo los mayores de 25 años", "votaban todos los varones"], ok: 0, porque: "Censitario viene de censo: votaba una minoría rica." },
        { q: "¿Qué grupos quedaban fuera del sistema isabelino?", op: ["Demócratas, republicanos y carlistas", "Moderados y unionistas", "Los generales", "Los terratenientes"], ok: 0, porque: "No gobernaron hasta el Sexenio (y los carlistas, nunca en este periodo)." }
      ]
    },
    const6: {
      titulo: "Comparar constituciones",
      preguntas: [
        { q: "¿Cuál de estas constituciones establece el sufragio universal masculino?", op: ["La de 1869", "La de 1837", "La de 1845", "El Estatuto Real"], ok: 0, porque: "Solo la de 1869 (varones mayores de 25 años)." },
        { q: "¿Qué constitución hace compartida la soberanía entre el rey y las Cortes?", op: ["La de 1845", "La de 1869", "La de 1837", "La de 1812"], ok: 0, porque: "Es el principio doctrinario de los moderados." },
        { q: "El Senado de nombramiento real y vitalicio es propio de…", op: ["La Constitución de 1845", "La de 1869", "La de 1837", "El proyecto federal de 1873"], ok: 0, porque: "Los moderados controlaban así la cámara alta." },
        { q: "¿Qué texto es una carta otorgada, no una constitución?", op: ["El Estatuto Real de 1834", "La Constitución de 1837", "La Constitución de 1869", "La Constitución de 1845"], ok: 0, porque: "María Cristina lo concede desde arriba, sin soberanía nacional." },
        { q: "¿Qué constitución reconoce la libertad de cultos?", op: ["La de 1869", "La de 1845", "La de 1837", "El Estatuto Real"], ok: 0, porque: "El art. 21 de 1869 garantiza el culto de otras religiones." }
      ]
    },
    quiz6: {
      titulo: "Test del tema 6",
      preguntas: [
        { q: "¿Quién fue el pretendiente carlista en 1833?", op: ["Carlos María Isidro", "Francisco de Asís", "Amadeo de Saboya", "Alfonso, hijo de Isabel II"], ok: 0, porque: "Hermano de Fernando VII; su manifiesto de Abrantes es del 1 de octubre de 1833." },
        { q: "¿Qué puso fin a la Primera Guerra Carlista en el norte?", op: ["El Convenio de Vergara (1839)", "La batalla de Alcolea (1868)", "El Concordato de 1851", "El Estatuto Real (1834)"], ok: 0, porque: "Lo firmaron Maroto y Espartero el 31 de agosto de 1839." },
        { q: "El Estatuto Real de 1834 fue…", op: ["una carta otorgada con Cortes de dos estamentos", "una constitución democrática", "una constitución federal", "un decreto de desamortización"], ok: 0, porque: "Lo concede María Cristina; sin soberanía nacional ni derechos." },
        { q: "¿Qué desamortización vendió bienes del clero regular en 1836?", op: ["La de Mendizábal", "La de Madoz", "La de Godoy", "La de Bravo Murillo"], ok: 0, porque: "El decreto de Mendizábal es del 19 de febrero de 1836." },
        { q: "¿Quién fue regente de España entre 1841 y 1843?", op: ["Espartero", "María Cristina", "Narváez", "Prim"], ok: 0, porque: "Las Cortes eligieron a Espartero; cayó en 1843." },
        { q: "¿Qué cuerpo se creó en 1844 para mantener el orden en el campo?", op: ["La Guardia Civil", "La Milicia Nacional", "Los Mossos", "Los Cien Mil Hijos de San Luis"], ok: 0, porque: "Fundada por el duque de Ahumada." },
        { q: "El Concordato de 1851 fue un acuerdo entre…", op: ["el Estado español y la Santa Sede", "Narváez y Espartero", "los carlistas y los isabelinos", "España y Francia"], ok: 0, porque: "La Iglesia aceptaba la desamortización y el Estado sostenía el culto." },
        { q: "¿Qué manifiesto prometió cambios al comienzo del Bienio Progresista?", op: ["El Manifiesto de Manzanares (1854)", "El Manifiesto de Abrantes", "El Manifiesto de los Persas", "El Manifiesto de Sandhurst"], ok: 0, porque: "Lo redactó Cánovas; el pronunciamiento fue la Vicalvarada." },
        { q: "¿Qué ley de 1855 inició la desamortización general?", op: ["La Ley Madoz", "La Ley Moyano", "La Ley Sálica", "El Concordato"], ok: 0, porque: "Fue del 1 de mayo de 1855." },
        { q: "¿Qué partido de O'Donnell gobernó entre 1858 y 1863?", op: ["La Unión Liberal", "El Partido Demócrata", "El Partido Moderado", "El Partido Republicano"], ok: 0, porque: "Era un partido de centro, que quería superar el enfrentamiento entre moderados y progresistas." },
        { q: "¿Qué pacto de 1866 unió a progresistas y demócratas contra Isabel II?", op: ["El Pacto de Ostende", "El Convenio de Vergara", "El Pacto del Pardo", "El Tratado de Zanjón"], ok: 0, porque: "Prim y los demócratas acordaron destronar a la reina y convocar Cortes por sufragio universal." },
        { q: "¿Dónde derrotó Serrano al ejército de Isabel II en 1868?", op: ["En Alcolea", "En Bailén", "En Vergara", "En Cartagena"], ok: 0, porque: "Alcolea, el 28 de septiembre de 1868." },
        { q: "¿Qué novedad principal tuvo la Constitución de 1869?", op: ["Sufragio universal masculino y libertad de cultos", "Sufragio femenino", "República federal", "Senado vitalicio"], ok: 0, porque: "Era una monarquía democrática con soberanía nacional." },
        { q: "¿Cuántos presidentes tuvo la Primera República?", op: ["Cuatro", "Dos", "Tres", "Seis"], ok: 0, porque: "Figueras, Pi y Margall, Salmerón y Castelar." },
        { q: "¿Qué ciudad resistió más tiempo en el cantonalismo?", op: ["Cartagena", "Alcoy", "Sevilla", "Bilbao"], ok: 0, porque: "Cartagena resistió hasta enero de 1874." },
        { q: "¿Quién proclamó rey a Alfonso XII en Sagunto?", op: ["Martínez Campos", "Pavía", "Serrano", "Prim"], ok: 0, porque: "El 29 de diciembre de 1874; Pavía había disuelto las Cortes en enero." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["La Primera Guerra Carlista terminó con la victoria militar de los carlistas", "Empezó en 1833", "El Convenio de Vergara es de 1839", "Los carlistas defendían los fueros"], ok: 0, porque: "Ganaron los isabelinos; el Convenio de Vergara reconoció a Isabel II." },
        { q: "¿Cuál es FALSA?", op: ["El Estatuto Real de 1834 proclamó la soberanía nacional", "Era una carta otorgada", "Tenía Cortes de dos estamentos", "Lo promovió Martínez de la Rosa"], ok: 0, porque: "No habla de soberanía nacional: la regente concede el texto." },
        { q: "¿Cuál es FALSA?", op: ["Mendizábal desamortizó los bienes de los ayuntamientos", "Mendizábal desamortizó bienes del clero regular", "Su decreto es de 1836", "Buscaba financiar la guerra carlista"], ok: 0, porque: "Los bienes municipales los vendió la Ley Madoz (1855)." },
        { q: "¿Cuál es FALSA?", op: ["La Constitución de 1845 era más progresista que la de 1837", "La de 1845 hizo compartida la soberanía", "La de 1845 tenía Senado vitalicio", "La de 1845 era moderada"], ok: 0, porque: "La de 1845 es moderada; la progresista es la de 1837." },
        { q: "¿Cuál es FALSA?", op: ["La Guardia Civil se creó durante el Bienio Progresista", "Se creó en 1844", "La fundó el duque de Ahumada", "Es un cuerpo militar de orden público"], ok: 0, porque: "Es de la Década Moderada (1844), no del Bienio." },
        { q: "¿Cuál es FALSA?", op: ["La Vicalvarada fue un pronunciamiento de 1854", "O'Donnell la protagonizó", "El Manifiesto de Manzanares es de 1854", "Fue un golpe de los moderados de Narváez"], ok: 0, porque: "Fue un pronunciamiento contra el gobierno moderado, con apoyo progresista." },
        { q: "¿Cuál es FALSA?", op: ["La Constitución de 1869 estableció la república", "Reconoció el sufragio universal masculino", "Proclamó la soberanía nacional", "Garantizó la libertad de cultos"], ok: 0, porque: "Era monárquica; la república llegó en 1873." },
        { q: "¿Cuál es FALSA?", op: ["El golpe de Pavía restauró la monarquía borbónica", "Pavía disolvió las Cortes el 3 de enero de 1874", "Martínez Campos proclamó a Alfonso XII", "La Restauración empezó a finales de 1874"], ok: 0, porque: "Pavía mantuvo la república; la monarquía la restauró Martínez Campos en Sagunto." }
      ]
    },
    tarjetas6: {
      titulo: "Tarjetas del tema 6",
      cartas: [
        { a: "Carlismo", b: "Movimiento absolutista y foral de los partidarios de Carlos María Isidro" },
        { a: "Manifiesto de Abrantes", b: "1 de octubre de 1833: Carlos se proclama rey" },
        { a: "Convenio de Vergara", b: "31 de agosto de 1839: Maroto y Espartero; fin de la guerra en el norte" },
        { a: "Estatuto Real", b: "10 de abril de 1834: carta otorgada, Cortes de dos estamentos" },
        { a: "Constitución de 1837", b: "De consenso, progresista: soberanía nacional, Milicia y dos cámaras" },
        { a: "Constitución de 1845", b: "Moderada: soberanía compartida y Senado vitalicio" },
        { a: "Desamortización", b: "Venta en subasta de bienes de «manos muertas»" },
        { a: "Mendizábal (1836)", b: "Vende bienes del clero regular para ganar la guerra y reducir la deuda" },
        { a: "Madoz (1855)", b: "Desamortización general: municipios, Estado e Iglesia" },
        { a: "Regencia de Espartero", b: "1841-1843; cae tras el bombardeo de Barcelona y el pronunciamiento de 1843" },
        { a: "Narváez", b: "General moderado, el «espadón de Loja»" },
        { a: "Guardia Civil", b: "Cuerpo militar de orden público creado en 1844" },
        { a: "Concordato de 1851", b: "Acuerdo con la Santa Sede: la Iglesia acepta la desamortización" },
        { a: "Vicalvarada", b: "Pronunciamiento de O'Donnell de junio de 1854" },
        { a: "Manifiesto de Manzanares", b: "Programa del pronunciamiento de 1854, redactado por Cánovas" },
        { a: "Bienio Progresista", b: "1854-1856: Espartero y O'Donnell; Ley Madoz y ferrocarriles" },
        { a: "Unión Liberal", b: "Partido de centro de O'Donnell (1856-1863)" },
        { a: "Ley Moyano", b: "1857: organiza la enseñanza con primaria obligatoria de 6 a 9 años" },
        { a: "Pacto de Ostende", b: "1866: progresistas y demócratas contra Isabel II" },
        { a: "Gloriosa", b: "Septiembre de 1868: Cádiz, Alcolea y exilio de Isabel II" },
        { a: "Constitución de 1869", b: "Soberanía nacional, sufragio universal masculino y libertad de cultos" },
        { a: "Amadeo I", b: "Rey de 1871 a 1873: sin apoyos, abdica" },
        { a: "Proyecto federal de 1873", b: "República federal con diecisiete estados; no se aprobó" },
        { a: "Cantonalismo", b: "Julio de 1873: ciudades que se declaran cantones; resiste Cartagena" },
        { a: "Golpe de Pavía", b: "3 de enero de 1874: disuelve las Cortes republicanas" },
        { a: "Sagunto", b: "29 de diciembre de 1874: Martínez Campos proclama a Alfonso XII" }
      ]
    }
  };
})(typeof window !== "undefined" ? window : this);
