/* ============================================================
   Historia de España · ampliaciones · Tema 5 (parte B)
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Cada ejercicio de opción tiene UNA respuesta correcta y todas las fechas se contrastan con la tabla
   HECHOS de herramientas/verificar_historia_esp_t5.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t5/" + ref); }
  var S = B.parte.hesp5a.secciones;
  S[1] += "<h5>Practica: ordena los hechos de 1807 a 1814</h5>" + w("orden", "orden5");
  S[2] += "<h5>Practica: ¿Estatuto de Bayona o Constitución de 1812?</h5>" + w("clasificar", "cadiz");
  S[3] += "<h5>Practica: ¿en qué etapa de Fernando VII ocurrió?</h5>" + w("clasificar", "etapas");
  S[4] += "<h5>Practica: personajes de la independencia</h5>" + w("emparejar", "personajes");

  var resumen = [
    "Entre 1788 y 1833 cae el <b>Antiguo Régimen</b>: <b>Carlos IV</b> y Godoy aliados con Francia (San Ildefonso, 1796), Trafalgar (1805) y Fontainebleau (1807) dejan al país a merced de Napoleón.",
    "El <b>Motín de Aranjuez</b> (marzo de 1808) y las <b>abdicaciones de Bayona</b> (mayo) dan la corona a José I; el <b>Dos de Mayo</b> inicia la <b>Guerra de la Independencia</b> (1808-1814), con Juntas, Bailén, guerrilla y afrancesados.",
    "Las <b>Cortes de Cádiz</b> proclaman la soberanía nacional y aprueban la <b>Constitución de 1812</b> (división de poderes, sufragio masculino indirecto, confesionalidad) y decretos contra los señoríos y la Inquisición.",
    "<b>Fernando VII</b>: Sexenio absolutista (1814-1820), Trienio Liberal tras el pronunciamiento de Riego (1820-1823), Cien Mil Hijos de San Luis y Década Ominosa (1823-1833); la <b>Pragmática Sanción</b> (1830) abre el conflicto carlista.",
    "La crisis de 1808 y la derrota de <b>Ayacucho</b> (1824) hacen perder a España la América continental; solo conserva Cuba, Puerto Rico y Filipinas."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "1788-1833 · de Carlos IV a la muerte de Fernando VII",
    autores: [
      { n: "Carlos IV", f: "1788-1808", l: "Valido: Godoy" },
      { n: "José I Bonaparte", f: "1808-1813", l: "Rey impuesto por Napoleón" },
      { n: "Fernando VII", f: "1808; 1814-1833", l: "Absolutista; Trienio Liberal 1820-1823" }
    ],
    obras: ["Constitución de 1812", "Manifiesto de los Persas (1814)"],
    bloques: [
      { t: "Antes de 1808", frases: ["Godoy gobierna; Revolución francesa en 1789.", "Alianza con Francia: Trafalgar (1805), Fontainebleau (1807).", "Hacienda en quiebra y hambre."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1796", "San Ildefonso: alianza con Francia"], ["1805", "Trafalgar"], ["1807", "Fontainebleau"]] } },
      { t: "La crisis de 1808", frases: ["Aranjuez: cae Godoy y abdica Carlos IV.", "Bayona: la corona pasa a José I.", "Dos de Mayo: el pueblo se levanta."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["Marzo de 1808", "Motín de Aranjuez"], ["5-6 de mayo de 1808", "Abdicaciones de Bayona"], ["2 de mayo de 1808", "Dos de Mayo en Madrid"]] } },
      { t: "Guerra de la Independencia", frases: ["Juntas, guerrilla y sitios de ciudades.", "Bailén (1808), Arapiles (1812), Vitoria (1813).", "Afrancesados frente a patriotas."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["19 de julio de 1808", "Bailén"], ["1813", "Valençay"], ["1814", "Vuelve Fernando VII"]] } },
      { t: "Cortes de Cádiz", frases: ["Soberanía nacional (1810).", "Constitución de 1812: división de poderes, sufragio masculino indirecto.", "Libertad de imprenta, fin de señoríos e Inquisición."],
        tabla: { cab: ["Fecha", "Hecho"], filas: [["1810", "Se reúnen las Cortes"], ["1812", "Constitución"], ["1813", "Se abole la Inquisición"]] } },
      { t: "Fernando VII", frases: ["Sexenio (1814-1820): decreto de Valencia.", "Trienio (1820-1823): Riego y Constitución.", "Década Ominosa (1823-1833): Cien Mil Hijos y Pragmática."],
        tabla: { cab: ["Etapa", "Régimen"], filas: [["1814-1820", "Absolutismo"], ["1820-1823", "Liberalismo"], ["1823-1833", "Absolutismo"]] } },
      { t: "América", frases: ["Criollos, ideas ilustradas y vacío de poder de 1808.", "San Martín, Bolívar y Sucre.", "Ayacucho (1824): fin del dominio continental."] }
    ],
    resumen: [
      "La invasión de Napoleón y la ausencia del rey (1808) <b>hunden el Antiguo Régimen</b>: nace el liberalismo con las Cortes de Cádiz.",
      "Fernando VII intenta <b>volver atrás</b> (1814, 1823), pero tres pronunciamientos y una guerra mundial de ideas lo hacen imposible.",
      "España pierde <b>América</b> (1824) y deja a su muerte (1833) una sucesión discutida y una guerra carlista."
    ],
    conecta: [
      { con: "Tema 4 (siglo XVIII):", rel: "las reformas ilustradas preparan el liberalismo." },
      { con: "Tema 6 (Isabel II):", rel: "la regencia de María Cristina y la Primera Guerra Carlista." }
    ],
    claves: [
      ["Valido", "Persona de confianza del rey que gobierna en su nombre (Godoy)"],
      ["Afrancesados", "Españoles que apoyaron a José I y las reformas ilustradas"],
      ["Guerrilla", "Guerra de partidas de civiles contra el ejército ocupante"],
      ["Soberanía nacional", "El poder pertenece a la nación y no al rey"],
      ["Sufragio indirecto", "Los ciudadanos eligen electores y estos eligen diputados"],
      ["Pronunciamiento", "Sublevación militar para cambiar el gobierno, no para gobernar los militares"],
      ["Sexenio absolutista", "1814-1820: Fernando VII deroga la Constitución"],
      ["Trienio liberal", "1820-1823: vuelve la Constitución de 1812"],
      ["Cien Mil Hijos de San Luis", "Ejército francés que restaura el absolutismo (1823)"],
      ["Pragmática Sanción", "Decreto (publicado en 1830) que permitía reinar a las mujeres"]
    ],
    cita: { txt: "La soberanía reside esencialmente en la Nación, y por lo mismo pertenece a esta exclusivamente el derecho de establecer sus leyes fundamentales.", autor: "Constitución de 1812", obra: "art. 3 (ortografía actualizada)" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    personajes: {
      titulo: "Personajes del tema",
      consigna: "Une cada personaje con su papel.",
      pares: [
        ["Manuel Godoy", "Valido de Carlos IV, «Príncipe de la Paz»"],
        ["Daoíz y Velarde", "Oficiales que defienden el Parque de Monteleón el Dos de Mayo"],
        ["Rafael del Riego", "Se pronuncia en Cabezas de San Juan (1820)"],
        ["Duque de Angulema", "Manda los Cien Mil Hijos de San Luis"],
        ["Carlos María Isidro", "Hermano de Fernando VII y pretendiente carlista"],
        ["Simón Bolívar", "El Libertador: vence en Boyacá y Carabobo"],
        ["José de San Martín", "Libera Argentina y Chile y cruza los Andes"],
        ["Antonio José de Sucre", "Vence en Ayacucho (1824)"]
      ]
    },
    cadiz: {
      titulo: "Dos textos de 1808 y 1812",
      consigna: "Clasifica cada rasgo según el texto al que pertenece.",
      categorias: ["Estatuto de Bayona (1808)", "Constitución de 1812"],
      items: [
        { t: "Carta otorgada por Napoleón", c: 0 },
        { t: "Redactada por las Cortes reunidas en Cádiz", c: 1 },
        { t: "La soberanía reside en la nación", c: 1 },
        { t: "Se concede en nombre del rey José I", c: 0 },
        { t: "Cortes de una sola cámara elegidas por sufragio indirecto", c: 1 },
        { t: "Declara a la religión católica la única", c: 0 },
        { t: "Tiene 384 artículos", c: 1 },
        { t: "Tiene un Senado nombrado por el rey", c: 0 }
      ]
    },
    etapas: {
      titulo: "Las tres etapas de Fernando VII",
      consigna: "Toca un hecho y después la etapa a la que corresponde.",
      categorias: ["Sexenio (1814-1820)", "Trienio (1820-1823)", "Década (1823-1833)"],
      items: [
        { t: "Manifiesto de los Persas (1814)", c: 0 },
        { t: "Decreto de Valencia (4 de mayo de 1814)", c: 0 },
        { t: "Pronunciamiento de Riego (1820)", c: 1 },
        { t: "El rey jura la Constitución (1820)", c: 1 },
        { t: "Regencia de la Seo de Urgel (1822)", c: 1 },
        { t: "Entrada de los Cien Mil Hijos de San Luis (1823)", c: 2 },
        { t: "Fusilamiento de Torrijos (1831)", c: 2 },
        { t: "Pragmática Sanción publicada (1830)", c: 2 }
      ]
    },
    orden5: {
      titulo: "De Fontainebleau al final de la guerra",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Tratado de Fontainebleau (1807)" },
        { t: "Motín de Aranjuez (1808)" },
        { t: "Estatuto de Bayona (1808)" },
        { t: "Constitución de Cádiz (1812)" },
        { t: "Batalla de Vitoria (1813)" },
        { t: "Fernando VII deroga la Constitución (1814)" }
      ]
    },
    orden5b: {
      titulo: "Del reinado de Carlos IV a la muerte de Fernando VII",
      consigna: "Ordena de más antiguo a más reciente.",
      items: [
        { t: "Paz de Basilea (1795)" },
        { t: "Batalla de Trafalgar (1805)" },
        { t: "Pronunciamiento de Riego (1820)" },
        { t: "Cien Mil Hijos de San Luis (1823)" },
        { t: "Pragmática Sanción (1830)" },
        { t: "Muerte de Fernando VII (1833)" }
      ]
    },
    quiz5: {
      titulo: "Test del tema 5",
      preguntas: [
        { q: "¿Quién fue el valido de Carlos IV?", op: ["Manuel Godoy", "Floridablanca", "Jovellanos", "Olivares"], ok: 0, porque: "Godoy fue primer ministro desde 1792; Olivares fue valido de Felipe IV." },
        { q: "El Motín de Aranjuez (1808) provocó…", op: ["la caída de Godoy y la abdicación de Carlos IV", "la entrada de Napoleón en Madrid", "la derogación de la Constitución", "la expulsión de los franceses"], ok: 0, porque: "El 19 de marzo de 1808 Carlos IV abdicó en Fernando VII." },
        { q: "Las abdicaciones de Bayona entregaron la corona a…", op: ["José Bonaparte", "Luis XVIII", "Carlos María Isidro", "Murat"], ok: 0, porque: "Napoleón la cedió a su hermano José, que fue José I." },
        { q: "¿Qué batalla de 1808 supuso la primera gran derrota de un ejército napoleónico en campo abierto?", op: ["Bailén", "Vitoria", "Trafalgar", "Arapiles"], ok: 0, porque: "Bailén, el 19 de julio de 1808: capituló el general Dupont." },
        { q: "La guerrilla consistía en…", op: ["partidas de civiles que hostigaban al ejército francés", "un ejército regular de reclutas", "una flota británica", "la milicia nacional del Trienio"], ok: 0, porque: "Guerrilla = «guerra pequeña»: ataques por sorpresa y huida." },
        { q: "¿Qué eran los afrancesados?", op: ["Españoles que apoyaron a José I", "Soldados franceses", "Liberales de Cádiz", "Guerrilleros"], ok: 0, porque: "Eran sobre todo ilustrados que preferían reformas sin revolución." },
        { q: "¿Qué decretaron las Cortes de Cádiz en 1810?", op: ["Que la soberanía reside en la nación", "El regreso de la Inquisición", "El absolutismo", "La república"], ok: 0, porque: "El 24 de septiembre de 1810 proclamaron la soberanía nacional." },
        { q: "El sufragio de la Constitución de 1812 era…", op: ["masculino e indirecto", "femenino", "censitario y directo", "inexistente"], ok: 0, porque: "Votaban los varones, en tres grados: parroquia, partido y provincia." },
        { q: "¿Qué artículo de la Constitución de 1812 declaraba católica a la Nación?", op: ["El art. 12", "El art. 3", "El art. 15", "El art. 1"], ok: 0, porque: "El art. 12 la declara católica y prohíbe cualquier otra." },
        { q: "El Manifiesto de los Persas se dirigió a…", op: ["Fernando VII, para que anulase la Constitución", "José I", "Carlos IV", "Napoleón"], ok: 0, porque: "Fue firmado por 69 diputados absolutistas en abril de 1814." },
        { q: "¿Qué ejército acabó con el Trienio Liberal?", op: ["Los Cien Mil Hijos de San Luis", "Los comuneros", "Los carlistas", "Los afrancesados"], ok: 0, porque: "Fueron enviados por Francia con el aval de la Santa Alianza." },
        { q: "La Pragmática Sanción de 1830 permitía…", op: ["que reinase una mujer", "que reinase Carlos María Isidro", "volver al régimen de Cádiz", "la independencia de América"], ok: 0, porque: "Derogaba la Ley Sálica de 1713; Isabel nació el 10 de octubre de 1830." },
        { q: "La última gran batalla de la independencia hispanoamericana fue…", op: ["Ayacucho (1824)", "Boyacá (1819)", "Maipú (1818)", "Carabobo (1821)"], ok: 0, porque: "En Ayacucho (9 de diciembre de 1824) Sucre derrotó al virrey La Serna." }
      ]
    },
    errores: {
      titulo: "Encuentra el error",
      intro: "Cada pregunta contiene una afirmación típicamente mal entendida. Elige la que es FALSA.",
      preguntas: [
        { q: "¿Cuál es FALSA?", op: ["El Motín de Aranjuez fue una revuelta contra los franceses", "El Motín de Aranjuez fue en marzo de 1808", "En él cayó Godoy", "Carlos IV abdicó en su hijo"], ok: 0, porque: "El motín fue contra Godoy; el levantamiento contra los franceses es el Dos de Mayo." },
        { q: "¿Cuál es FALSA?", op: ["Fernando VII abdicó en Napoleón en Aranjuez", "Carlos IV cedió sus derechos a Napoleón en Bayona", "Fernando VII renunció en su padre en Bayona", "José Bonaparte fue proclamado rey"], ok: 0, porque: "Las abdicaciones fueron en Bayona (Francia), no en Aranjuez, y Fernando renunció en su padre." },
        { q: "¿Cuál es FALSA?", op: ["La Constitución de 1812 proclamó la república", "Proclamó la soberanía nacional", "Mantuvo la monarquía", "Declaró católica la religión"], ok: 0, porque: "Era una monarquía moderada." },
        { q: "¿Cuál es FALSA?", op: ["Las Cortes de Cádiz votaron por estamentos", "Las Cortes de Cádiz tenían una sola cámara", "Se reunieron en Cádiz desde 1810", "Eran una respuesta a la ausencia del rey"], ok: 0, porque: "Votaron como nación, un diputado un voto, en una sola cámara." },
        { q: "¿Cuál es FALSA?", op: ["El Trienio Liberal duró de 1820 a 1833", "Empezó con el pronunciamiento de Riego", "Terminó con los Cien Mil Hijos de San Luis", "El rey juró la Constitución de 1812"], ok: 0, porque: "El Trienio acabó en 1823; la Década Ominosa va de 1823 a 1833." },
        { q: "¿Cuál es FALSA?", op: ["La Pragmática Sanción fue una invención de 1830 sin antecedentes", "La aprobaron las Cortes de 1789", "Derogaba la Ley Sálica", "Se publicó en 1830"], ok: 0, porque: "Las Cortes la aprobaron en 1789 con Carlos IV; solo se publicó en 1830." },
        { q: "¿Cuál es FALSA?", op: ["Bolívar ganó la batalla de Ayacucho", "Sucre ganó en Ayacucho", "Ayacucho es de 1824", "San Martín liberó Chile"], ok: 0, porque: "Ayacucho la ganó Sucre, lugarteniente de Bolívar." },
        { q: "¿Cuál es FALSA?", op: ["España perdió Cuba y Puerto Rico con Ayacucho", "España mantuvo Cuba y Puerto Rico", "México fue independiente en 1821", "Bolívar defendió la Gran Colombia"], ok: 0, porque: "Cuba, Puerto Rico y Filipinas siguieron siendo españolas hasta 1898." }
      ]
    },
    tarjetas5: {
      titulo: "Tarjetas del tema 5",
      cartas: [
        { a: "Carlos IV", b: "1788-1808: rey débil; gobierna Godoy" },
        { a: "Godoy", b: "Valido de Carlos IV; primer ministro desde 1792" },
        { a: "San Ildefonso (1796)", b: "Alianza de España con Francia contra Gran Bretaña" },
        { a: "Trafalgar (1805)", b: "Derrota naval de la flota franco-española ante Nelson" },
        { a: "Fontainebleau (1807)", b: "Permite el paso de tropas francesas para invadir Portugal" },
        { a: "Motín de Aranjuez", b: "Marzo de 1808: cae Godoy y abdica Carlos IV" },
        { a: "Abdicaciones de Bayona", b: "Mayo de 1808: la corona pasa a José Bonaparte" },
        { a: "Dos de Mayo", b: "1808: levantamiento de Madrid contra los franceses" },
        { a: "Bailén", b: "19 de julio de 1808: capitula el general Dupont" },
        { a: "Guerrilla", b: "Partidas de civiles contra el ejército francés" },
        { a: "Afrancesados", b: "Españoles partidarios de José I" },
        { a: "Estatuto de Bayona", b: "Carta otorgada por Napoleón en 1808" },
        { a: "Junta Suprema Central", b: "Septiembre de 1808: gobierno de las Juntas, en Aranjuez" },
        { a: "Cortes de Cádiz", b: "1810-1813: proclaman la soberanía nacional" },
        { a: "Constitución de 1812", b: "«La Pepa»: 384 artículos, soberanía nacional y división de poderes" },
        { a: "Decretos de Cádiz", b: "Imprenta (1810), señoríos (1811), Inquisición (1813)" },
        { a: "Manifiesto de los Persas", b: "1814: diputados absolutistas piden anular la Constitución" },
        { a: "Decreto de Valencia", b: "4 de mayo de 1814: Fernando VII deroga la Constitución" },
        { a: "Riego", b: "Pronunciamiento de 1820 en Cabezas de San Juan" },
        { a: "Trienio Liberal", b: "1820-1823: vuelve la Constitución de 1812" },
        { a: "Cien Mil Hijos de San Luis", b: "Ejército francés que restaura el absolutismo (1823)" },
        { a: "Década Ominosa", b: "1823-1833: absolutismo y represión" },
        { a: "Pragmática Sanción", b: "Publicada en 1830: permite reinar a las mujeres" },
        { a: "Carlos María Isidro", b: "Hermano del rey y pretendiente carlista" },
        { a: "Ayacucho", b: "9 de diciembre de 1824: Sucre vence y acaba el dominio español en el continente" }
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
  function NU(id, nv, enun, valor, pasos) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "num", etiqueta: "Años", valor: valor, unidad: "años" }, pasos: pasos, resultado: valor + " años" });
  }

  // ---- nivel 1
  O("hf1", 1, "¿Qué rey abdicó en marzo de 1808 tras el Motín de Aranjuez?", ["Carlos IV", "Fernando VII", "José I", "Carlos III"], 0, ["Carlos IV abdicó en su hijo Fernando VII el 19 de marzo de 1808."]);
  O("hf2", 1, "¿De qué rey fue valido Manuel Godoy?", ["Carlos IV", "Felipe IV", "Fernando VII", "Carlos III"], 0, ["Godoy fue primer ministro de Carlos IV desde 1792."]);
  O("hf3", 1, "¿En qué año fue la batalla de Trafalgar?", ["1805", "1808", "1812", "1793"], 0, ["Trafalgar: 21 de octubre de 1805."]);
  O("hf4", 1, "¿Qué tratado de 1807 permitió el paso de tropas francesas para invadir Portugal?", ["Fontainebleau", "Basilea", "Valençay", "San Ildefonso"], 0, ["Fontainebleau (27 de octubre de 1807). Valençay es de 1813."]);
  M("hf5", 1, "Empareja cada personaje con su hazaña.", [
    C("Rafael del Riego", ["Se pronuncia en 1820", "Dirige los Cien Mil Hijos de San Luis", "Vence en Boyacá (1819)", "Vence en Ayacucho (1824)"], 0),
    C("Duque de Angulema", ["Se pronuncia en 1820", "Dirige los Cien Mil Hijos de San Luis", "Vence en Boyacá (1819)", "Vence en Ayacucho (1824)"], 1),
    C("Simón Bolívar", ["Se pronuncia en 1820", "Dirige los Cien Mil Hijos de San Luis", "Vence en Boyacá (1819)", "Vence en Ayacucho (1824)"], 2),
    C("Antonio José de Sucre", ["Se pronuncia en 1820", "Dirige los Cien Mil Hijos de San Luis", "Vence en Boyacá (1819)", "Vence en Ayacucho (1824)"], 3)],
    ["Riego, 1820; Angulema, 1823; Bolívar, Boyacá 1819; Sucre, Ayacucho 1824."], "Riego–1820; Angulema–San Luis; Bolívar–Boyacá; Sucre–Ayacucho");
  O("hf6", 1, "¿En qué ciudad estalló el levantamiento del Dos de Mayo de 1808?", ["Madrid", "Cádiz", "Zaragoza", "Bailén"], 0, ["En Madrid; Zaragoza y Gerona resistieron los sitios después."]);
  O("hf7", 1, "¿Qué apodo recibió la Constitución de 1812?", ["La Pepa", "La Niña", "La Gloriosa", "La Pepona"], 0, ["Se proclamó el día de San José, el 19 de marzo."]);
  T("hf8", 1, "Completa: la Constitución de 1812 se aprobó en la ciudad de ______.", "Ciudad =", ["Cádiz"], ["Cádiz era la única ciudad importante no ocupada por los franceses."]);
  O("hf9", 1, "Según la Constitución de 1812, ¿en quién reside la soberanía?", ["En la Nación", "En el rey", "En la Iglesia", "En las Juntas"], 0, ["Art. 3: la soberanía reside esencialmente en la Nación."]);
  O("hf10", 1, "¿En qué ciudad firmó Fernando VII el decreto del 4 de mayo de 1814 que derogaba la Constitución?", ["Valencia", "Cádiz", "Sevilla", "Bayona"], 0, ["Se publicó en Valencia, con el apoyo del ejército."]);
  T("hf11", 1, "Completa: Riego se pronunció en el año ______.", "Año =", ["1820"], ["1 de enero de 1820, Cabezas de San Juan (Sevilla)."]);
  O("hf12", 1, "¿Quiénes eran los afrancesados?", ["Españoles partidarios de José I", "Guerrilleros", "Liberales de Cádiz", "Soldados de Napoleón"], 0, ["Eran sobre todo ilustrados que preferían reformas sin revolución."]);
  O("hf13", 1, "Los Cien Mil Hijos de San Luis eran un ejército…", ["francés", "británico", "ruso", "español"], 0, ["Mandado por el duque de Angulema con el aval de la Santa Alianza (1823)."]);
  O("hf14", 1, "¿Dónde se libró la batalla que puso fin al dominio español en el continente americano en 1824?", ["Ayacucho", "Bailén", "Carabobo", "Maipú"], 0, ["Ayacucho (Perú), 9 de diciembre de 1824."]);
  O("hf15", 1, "¿Cómo se llamó la hija de Fernando VII que nació en 1830 y reinaría después?", ["Isabel", "María Luisa", "Luisa Fernanda", "Mariana"], 0, ["Isabel nació el 10 de octubre de 1830; Luisa Fernanda es su hermana."]);

  // ---- nivel 2
  V("hf16", 2, "El Motín de Aranjuez fue una sublevación contra los franceses.", false, [
    "Es falso: fue contra Godoy, y acabó con la abdicación de Carlos IV.",
    "Es falso: fue contra José I.",
    "Es verdadero: ocurrió después del Dos de Mayo.",
    "Es verdadero: lo dirigió Murat."], 0, ["El Dos de Mayo es el levantamiento contra los franceses (mayo de 1808); Aranjuez fue en marzo, contra Godoy."], "Falso: Aranjuez es contra Godoy");
  V("hf17", 2, "En Bayona, Fernando VII renunció a la corona en favor de su padre Carlos IV.", true, [
    "Es verdadero: el 6 de mayo de 1808, y Carlos IV ya había cedido sus derechos a Napoleón.",
    "Es falso: renunció directamente en José Bonaparte.",
    "Es falso: no hubo abdicaciones en Bayona.",
    "Es verdadero, pero ocurrió en Aranjuez."], 0, ["Carlos IV cede a Napoleón el 5 de mayo y Fernando renuncia en su padre el 6; Napoleón da la corona a José."], "Verdadero");
  V("hf18", 2, "La Constitución de 1812 concedió el voto a las mujeres.", false, [
    "Es falso: votaban solo los varones, y de forma indirecta.",
    "Es verdadero: era la más avanzada de Europa.",
    "Es verdadero, pero solo a las viudas.",
    "Es falso, porque no había elecciones."], 0, ["Sufragio masculino indirecto: parroquia, partido y provincia."], "Falso");
  V("hf19", 2, "La Constitución de 1812 declaraba la religión católica como la única permitida.", true, [
    "Es verdadero: lo establece el art. 12.",
    "Es falso: proclamaba la libertad de cultos.",
    "Es falso: era laica.",
    "Es verdadero, pero solo para el rey."], 0, ["Art. 12: la religión «es y será perpetuamente la católica» y prohíbe cualquier otra."], "Verdadero");
  M("hf20", 2, "Empareja cada decreto o texto de Cádiz con su año.", [
    C("Libertad de imprenta", ["1810", "1811", "1812", "1813"], 0),
    C("Abolición de los señoríos jurisdiccionales", ["1810", "1811", "1812", "1813"], 1),
    C("Constitución de Cádiz", ["1810", "1811", "1812", "1813"], 2),
    C("Abolición de la Inquisición", ["1810", "1811", "1812", "1813"], 3)],
    ["Imprenta, 10-nov-1810; señoríos, 6-ago-1811; Constitución, 19-mar-1812; Inquisición, 22-feb-1813."], "Imprenta 1810; señoríos 1811; Constitución 1812; Inquisición 1813");
  O("hf21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Fontainebleau → Aranjuez → Bayona → Bailén",
    "Aranjuez → Fontainebleau → Bailén → Bayona",
    "Bayona → Aranjuez → Fontainebleau → Bailén",
    "Fontainebleau → Bayona → Aranjuez → Bailén"], 0, ["1807, marzo de 1808, mayo de 1808, julio de 1808."]);
  O("hf22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Persas → Riego → Cien Mil Hijos de San Luis → Pragmática Sanción",
    "Riego → Persas → Pragmática Sanción → Cien Mil Hijos de San Luis",
    "Persas → Cien Mil Hijos de San Luis → Riego → Pragmática Sanción",
    "Pragmática Sanción → Persas → Riego → Cien Mil Hijos de San Luis"], 0, ["1814, 1820, 1823, 1830."]);
  M("hf23", 2, "Empareja cada etapa de Fernando VII con su rasgo.", [
    C("Sexenio absolutista (1814-1820)", ["Derogación de la Constitución y represión", "Vigencia de la Constitución de 1812", "Cien Mil Hijos de San Luis ya han entrado", "Guerra carlista"], 0),
    C("Trienio liberal (1820-1823)", ["Derogación de la Constitución y represión", "Vigencia de la Constitución de 1812", "Cien Mil Hijos de San Luis ya han entrado", "Guerra carlista"], 1),
    C("Década ominosa (1823-1833)", ["Desamortización de Mendizábal", "Vigencia de la Constitución de 1812", "Restauración absolutista tras 1823", "Guerra carlista"], 2)],
    ["Sexenio: absolutismo; Trienio: Constitución; Década: absolutismo de nuevo."], "Sexenio – derogación; Trienio – Constitución; Década – absolutismo restaurado");
  O("hf24", 2, "La guerrilla consistía en…", ["partidas de civiles que atacaban por sorpresa al ejército francés", "una guerra de trincheras", "ejércitos regulares de la Junta Central", "una flota británica"], 0, ["Es una guerra irregular: ataques rápidos y huida."]);
  O("hf25", 2, "¿Quién fue el pretendiente al trono que se enfrentó a Isabel II?", ["Carlos María Isidro", "Godoy", "Francisco de Paula", "Murat"], 0, ["Hermano de Fernando VII; sus partidarios fueron los carlistas."]);
  T("hf26", 2, "Completa: la ley traída por Felipe V que excluía a las mujeres del trono se llama Ley ______.", "Ley =", ["Sálica", "salica", "Ley Sálica", "ley salica"], ["Es de 1713; la Pragmática Sanción la derogó."]);
  O("hf27", 2, "El Estatuto de Bayona (1808) era…", ["una carta otorgada por Napoleón", "la primera constitución liberal", "un decreto de las Cortes de Cádiz", "un manifiesto absolutista"], 0, ["Una constitución concedida, no votada por la nación."]);
  O("hf28", 2, "¿Qué potencias formaban la Santa Alianza que autorizó la intervención de 1823?", ["Rusia, Austria y Prusia (con Francia)", "Gran Bretaña y Estados Unidos", "España y Portugal", "Italia y Turquía"], 0, ["Era una alianza absolutista contra las revoluciones; Francia ejecutó la intervención."]);
  V("hf29", 2, "Los afrancesados eran, en general, ilustrados partidarios de reformas «desde arriba».", true, [
    "Es verdadero: apoyaron a José I para modernizar sin revolución.",
    "Es falso: eran soldados franceses.",
    "Es falso: eran absolutistas puros.",
    "Es verdadero, pero ganaron la guerra."], 0, ["Al terminar la guerra, unos 10.000 se exiliaron."], "Verdadero");
  M("hf30", 2, "Empareja cada libertador con su territorio.", [
    C("José de San Martín", ["Argentina y Chile", "Venezuela y Colombia", "México", "Perú (Ayacucho)"], 0),
    C("Simón Bolívar", ["Argentina y Chile", "Venezuela y Colombia", "México", "Perú (Ayacucho)"], 1),
    C("Agustín de Iturbide", ["Argentina y Chile", "Venezuela y Colombia", "México", "Perú (Ayacucho)"], 2),
    C("Antonio José de Sucre", ["Argentina y Chile", "Venezuela y Colombia", "México", "Perú (Ayacucho)"], 3)],
    ["San Martín, sur; Bolívar, norte; Iturbide, México; Sucre, Ayacucho."], "San Martín–Argentina y Chile; Bolívar–Venezuela y Colombia; Iturbide–México; Sucre–Perú");
  O("hf31", 2, "¿Qué reconoció Napoleón en el Tratado de Valençay (1813)?", ["A Fernando VII como rey de España", "A José I como rey de España", "La independencia de América", "La Constitución de 1812"], 0, ["Fernando VII volvió en marzo de 1814."]);
  O("hf32", 2, "¿Quién presidió la Junta Suprema Central (1808)?", ["Floridablanca", "Godoy", "Riego", "Argüelles"], 0, ["El anciano conde de Floridablanca; se constituyó en Aranjuez el 25 de septiembre de 1808."]);

  // ---- nivel 3 (cálculo, comentario y razonamiento)
  NU("hf33", 2, "Carlos IV reinó de 1788 a 1808. ¿Cuántos años duró su reinado?", 20, ["1808 − 1788 = 20."]);
  NU("hf34", 2, "La Constitución de 1812 fue derogada en 1814. ¿Cuántos años estuvo vigente (contando años enteros)?", 2, ["1814 − 1812 = 2."]);
  NU("hf35", 3, "La Década Ominosa va de 1823 a 1833. ¿Cuántos años dura?", 10, ["1833 − 1823 = 10."]);
  NU("hf36", 3, "La Pragmática Sanción la aprobaron las Cortes en 1789 y se publicó en 1830. ¿Cuántos años pasaron?", 41, ["1830 − 1789 = 41."]);
  NU("hf37", 3, "Desde el Tratado de Fontainebleau (1807) hasta Ayacucho (1824), ¿cuántos años pasaron?", 17, ["1824 − 1807 = 17."]);
  O("hf38", 3, "Texto: «La soberanía reside esencialmente en la Nación, y por lo mismo pertenece a esta exclusivamente el derecho de establecer sus leyes fundamentales» (ortografía actualizada). ¿Qué es?", [
    "El art. 3 de la Constitución de 1812",
    "El Estatuto de Bayona",
    "El Manifiesto de los Persas",
    "El decreto de Valencia de 1814"], 0, ["Texto jurídico-político de Cádiz (1812): soberanía nacional."], "Art. 3 de la Constitución de 1812");
  O("hf39", 3, "Texto: «Declaro nula y sin ningún valor ni efecto dicha Constitución y los decretos de las Cortes» (fragmento adaptado). ¿Qué es?", [
    "El decreto de Fernando VII del 4 de mayo de 1814",
    "El Estatuto de Bayona",
    "La Pragmática Sanción",
    "El bando de Móstoles"], 0, ["Es el decreto de Valencia, que abre el Sexenio absolutista."], "Decreto de Valencia (1814)");
  O("hf40", 3, "Texto: «La patria está en peligro; Madrid perece víctima de la perfidia francesa. Españoles, acudid a salvarla» (fragmento adaptado). ¿Qué es?", [
    "El bando de los alcaldes de Móstoles (2 de mayo de 1808)",
    "El Manifiesto de los Persas",
    "La Constitución de 1812",
    "El Tratado de Valençay"], 0, ["Llama a la guerra tras el Dos de Mayo."], "Bando de Móstoles");
  O("hf41", 3, "¿Cuál de estas NO fue causa de la independencia de la América española?", [
    "Que las Cortes de Cádiz concedieran una representación igual a América",
    "El monopolio comercial de España",
    "La exclusión de los criollos de los altos cargos",
    "El vacío de poder creado en 1808"], 0, ["Las Cortes rechazaron la igualdad de representación, lo cual alimentó el descontento."]);
  O("hf42", 3, "¿Qué distingue la Constitución de 1812 del Estatuto de Bayona?", [
    "La Constitución afirma la soberanía de la nación; el Estatuto es una carta otorgada por el rey",
    "El Estatuto es más liberal",
    "Ambos establecen el sufragio universal",
    "La Constitución es de 1808"], 0, ["Origen distinto: pueblo en Cortes (Cádiz) frente a Napoleón (Bayona)."]);
  O("hf43", 3, "¿Por qué fracasó el Trienio Liberal?", [
    "El rey conspiraba, los liberales se dividieron y la Santa Alianza envió un ejército",
    "Porque Riego traicionó a los liberales",
    "Porque España perdió América",
    "Porque Carlos María Isidro invadió el país"], 0, ["Hostilidad del rey, división moderados/exaltados e intervención francesa en 1823."]);
  O("hf44", 3, "¿Qué ley de 1713 impedía que reinase Isabel sin la Pragmática Sanción?", ["La Ley Sálica", "La Ley de Cortes", "El decreto de Valencia", "La Constitución de 1812"], 0, ["La Ley Sálica de Felipe V excluía a las mujeres si había varones."]);
  V("hf45", 3, "Las Cortes de Cádiz quitaron a la nobleza la propiedad de todas sus tierras.", false, [
    "Es falso: solo abolieron los señoríos jurisdiccionales (justicia); la propiedad de la tierra se mantuvo.",
    "Es verdadero: el decreto de 1811 expropió a los nobles.",
    "Es verdadero: se repartieron entre los campesinos.",
    "Es falso: no abolieron nada."], 0, ["Decreto de 6 de agosto de 1811: fin de la jurisdicción señorial, no de la propiedad."], "Falso");
  V("hf46", 3, "El pronunciamiento de Riego (1820) triunfó porque otras guarniciones y ciudades se sumaron.", true, [
    "Es verdadero: el rey acabó jurando la Constitución el 9 de marzo.",
    "Es falso: fracasó igual que los anteriores.",
    "Es falso: lo apoyó Francia.",
    "Es verdadero: pero lo restauró el pueblo."], 0, ["A diferencia de los pronunciamientos fallidos de 1814-1819, este triunfó."], "Verdadero");
  R("hf47", "Explica la crisis de 1808 y el desarrollo de la Guerra de la Independencia. (Pregunta tipo PAU)", 9, [
    { t: "Antecedentes: Godoy, alianza con Francia, Trafalgar (1805), Fontainebleau (1807)", p: 0.4 },
    { t: "Crisis de 1808: Aranjuez y abdicaciones de Bayona; José I", p: 0.4 },
    { t: "Desarrollo: Dos de Mayo, Juntas, Bailén, guerrilla, fases hasta 1814", p: 0.5 },
    { t: "Carácter: guerra nacional, civil (afrancesados) y revolución", p: 0.4 },
    { t: "Consecuencias y conclusión", p: 0.3 }],
    ["Antecedentes.", "Crisis.", "Desarrollo.", "Carácter.", "Consecuencias."], "Una crisis de la monarquía que se convierte en guerra y revolución");
  R("hf48", "Explica las Cortes de Cádiz y la Constitución de 1812. (Pregunta tipo PAU)", 9, [
    { t: "Contexto: Juntas, Regencia y Cortes (1810)", p: 0.3 },
    { t: "Grupos: liberales, absolutistas y americanos", p: 0.3 },
    { t: "Decretos: soberanía, imprenta, señoríos, Inquisición", p: 0.5 },
    { t: "Constitución: principios (soberanía, división de poderes, sufragio, confesionalidad)", p: 0.6 },
    { t: "Vigencia, derogación e influencia", p: 0.3 }],
    ["Contexto.", "Grupos.", "Decretos.", "Constitución.", "Vigencia."], "Primera constitución liberal, de breve vigencia pero gran influencia");
  R("hf49", "Explica el reinado de Fernando VII (1814-1833). (Pregunta tipo PAU)", 9, [
    { t: "Sexenio: Persas, decreto de Valencia y represión", p: 0.5 },
    { t: "Trienio: Riego, Constitución, reformas y división liberal", p: 0.5 },
    { t: "Fin del Trienio: Santa Alianza y Cien Mil Hijos de San Luis", p: 0.4 },
    { t: "Década Ominosa: represión y reformas administrativas", p: 0.3 },
    { t: "Sucesión: Pragmática Sanción (1830) y carlismo", p: 0.3 }],
    ["Sexenio.", "Trienio.", "Cien Mil Hijos.", "Década.", "Sucesión."], "Un absolutismo que no puede restaurar el pasado y deja un conflicto dinástico");
  R("hf50", "Explica la emancipación de la América española. (Pregunta tipo PAU)", 9, [
    { t: "Causas: criollos, monopolio, ideas, vacío de 1808", p: 0.5 },
    { t: "Fases: juntas (1810), reconquista (1815), campañas de San Martín y Bolívar", p: 0.5 },
    { t: "Ayacucho (1824) y final", p: 0.3 },
    { t: "Líderes: Bolívar, San Martín, Sucre, Iturbide", p: 0.3 },
    { t: "Consecuencias para España y América", p: 0.4 }],
    ["Causas.", "Fases.", "Ayacucho.", "Líderes.", "Consecuencias."], "Una independencia que pierde el imperio continental español");
  R("hf51", "Comenta los artículos 1, 3, 12 y 15-17 de la Constitución de 1812: clasifica el texto, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: texto jurídico-político, público y normativo (Cortes de Cádiz, 1812)", p: 0.4 },
    { t: "Contexto: guerra contra Napoleón y ausencia del rey", p: 0.4 },
    { t: "Ideas: soberanía nacional, confesionalidad, división de poderes", p: 0.5 },
    { t: "Relación: decretos de Cádiz, derogación de 1814, Trienio", p: 0.4 },
    { t: "Conclusión: inicio del constitucionalismo y límites (católica única)", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Fundación del régimen liberal con límites confesionales");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "De Carlos IV a Bayona", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["1796", "San Ildefonso"],
        ["21 de octubre de 1805", "Trafalgar"],
        ["27 de octubre de 1807", "Fontainebleau"],
        ["17-19 de marzo de 1808", "Aranjuez"],
        ["5-6 de mayo de 1808", "Bayona"]
      ] } },
    { titulo: "Constitución de 1812", ancha: true,
      tabla: { cab: ["Principio", "Qué dice"], filas: [
        ["Soberanía nacional", "Reside en la Nación (art. 3)"],
        ["División de poderes", "Cortes con el rey, rey, tribunales (arts. 15-17)"],
        ["Sufragio", "Masculino e indirecto"],
        ["Religión", "Católica, única (art. 12)"]
      ] } },
    { titulo: "Fernando VII", ancha: true,
      tabla: { cab: ["Etapa", "Fechas", "Fin"], filas: [
        ["Sexenio absolutista", "1814-1820", "Riego"],
        ["Trienio liberal", "1820-1823", "Cien Mil Hijos de San Luis"],
        ["Década Ominosa", "1823-1833", "Muerte del rey"]
      ] } },
    { titulo: "Cómo cae el Trienio",
      pasos: ["Riego se pronuncia (1820) y el rey jura la Constitución.", "Moderados y exaltados se pelean; el rey conspira.", "Congreso de Verona (1822): la Santa Alianza decide intervenir.", "Cien Mil Hijos de San Luis (abril de 1823).", "Fernando VII, absoluto de nuevo (1 de octubre de 1823)."],
      nota: "División interna + presión exterior." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "El Motín de Aranjuez fue contra los franceses", bien: "Fue contra Godoy (marzo de 1808)", por: "El levantamiento contra los franceses es el Dos de Mayo." },
        { mal: "La Constitución de 1812 proclamó la república", bien: "Era una monarquía moderada", por: "Con soberanía nacional y rey con veto suspensivo." },
        { mal: "El Trienio Liberal fue de 1820 a 1833", bien: "De 1820 a 1823", por: "De 1823 a 1833 es la Década Ominosa." }
      ] }
  ];

  B.registrar("historia_esp", "t5", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: S,
    nuevas: B.parte.hesp5a.nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
