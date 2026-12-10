/* ============================================================
   Historia de España · ampliaciones · Tema 3: La formación de la Monarquía Hispánica y su proyección mundial (1474-1700)
   (parte A: teoría. Parte B, historia_esp_t03b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Unión dinástica de los Reyes Católicos (no unión territorial) y sus instituciones → tabla «qué se une / qué no» + V/F.
   2. 1492: tres hechos distintos y bien fechados (Granada, judíos, Colón) y Tordesillas 1494 → tabla + ordenar.
   3. Organización de América: Casa de Contratación, Consejo de Indias, virreyes, encomienda, Leyes Nuevas → tabla + emparejar.
   4. Carlos I: herencia de cuatro abuelos, y diferencia entre Comunidades (Castilla) y Germanías (Valencia y Mallorca) → tabla comparativa.
   5. Los frentes de Carlos I (Francia, protestantes, turcos) y por qué abdica → tabla + ejercicios.
   6. Felipe II: sistema polisinodial, Portugal 1580, Flandes, Lepanto y Armada → interactivo hesp_consejos + clasificar.
   7. El siglo XVII: validos, Unión de Armas y crisis de 1640 (Cataluña y Portugal); Westfalia 1648 y Pirineos 1659 → tabla comparativa.
   8. Carlos II y el problema sucesorio (tres candidatos, testamento de 1700) → sección propia.
   9. Hacienda, bancarrotas y «decadencia»: por qué el oro no bastó → sección propia.
   10. Comentario de fuente: el «Gran Memorial» de Olivares (1624) → comentario resuelto paso a paso.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t3/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Reyes Católicos
  secciones[0] =
    "<h5>Los 226 años de este tema, de un vistazo</h5>" +
    "<p>Este tema recorre desde que Isabel llega al trono (1474) hasta que muere Carlos II (1700). Son <b>226 años</b> y seis reinados. Fíjate en la proporción de la barra: los Austrias «menores» reinaron más tiempo (102 años) que los «mayores» (82), aunque se estudien con menos detalle.</p>" +
    w("hesp_reinados") +
    "<h5>Cómo llegan al trono: una guerra civil, no un paseo</h5>" +
    "<p>Isabel se casó con Fernando de Aragón en <b>1469</b> sin permiso de su hermano, el rey Enrique IV de Castilla. Cuando Enrique murió, en <b>1474</b>, Isabel se proclamó reina; pero la nobleza y Portugal apoyaron a Juana, hija (discutida) de Enrique, a la que sus enemigos llamaban «la Beltraneja». La <b>guerra de sucesión castellana</b> (1475-1479) se decidió a favor de Isabel (batalla de Toro, 1476) y terminó con el tratado de <b>Alcáçovas (1479)</b>, que reconoció a Isabel y repartió entre Portugal y Castilla las zonas de expansión atlántica (Castilla se quedó con Canarias). En ese mismo 1479, Fernando heredó la Corona de Aragón.</p>" +
    "<h5>Unión dinástica: qué se unió y qué no</h5>" +
    "<p>La PAU insiste en este matiz. Isabel y Fernando gobernaron <b>juntos</b>, pero cada reino siguió siendo un Estado distinto. Se unían las personas de los reyes, no los territorios:</p>" +
    tabla(["Qué se unió", "Qué NO se unió"], [
      ["Los monarcas: ambos reinan en los dos reinos", "Cada reino conserva sus leyes, Cortes y fueros"],
      ["La política exterior (alianzas, guerras, matrimonios)", "Fronteras interiores, aduanas y sistemas de monedas distintos"],
      ["Una sola institución común: la Inquisición (1478)", "Los Consejos y la administración de cada Corona (Castilla y Aragón)"],
      ["El proyecto religioso: «un rey, una fe»", "Los ejércitos y la Hacienda: Castilla paga la mayor parte"]
    ]) +
    "<p>Tampoco eran iguales los dos socios. <b>Castilla</b> era mucho mayor (aproximadamente tres cuartas partes de la población) y con una monarquía fuerte, mientras que la <b>Corona de Aragón</b> (Aragón, Valencia, Cataluña, Mallorca y los dominios italianos) era un conjunto de reinos con instituciones pactistas, donde el rey debía respetar las leyes y las Cortes (el rey gobierna «pactando»). Por eso, el centro de gravedad de la Monarquía será siempre Castilla.</p>" +
    "<h5>Cómo reforzaron el poder real (la «monarquía autoritaria»)</h5>" +
    "<p>Después de la anarquía nobiliaria del reinado anterior, los Reyes Católicos construyeron un poder real fuerte, usando instrumentos nuevos más que armas:</p>" +
    "<ul><li><b>Una administración de letrados.</b> Reorganizaron el <b>Consejo Real</b> (Cortes de Toledo, 1480) con juristas, no con nobles; y crearon la <b>Santa Hermandad</b> (1476), una policía rural para perseguir el bandidaje.</li>" +
    "<li><b>Justicia y control de las ciudades.</b> Las Chancillerías (Valladolid y, después, Granada) y los <b>corregidores</b> —delegados del rey en los concejos— hicieron llegar la autoridad real a todo el territorio.</li>" +
    "<li><b>Control de la nobleza.</b> No se la eliminó: se le quitó poder político y militar (se derribaron castillos y los reyes se hicieron maestres de las <b>Órdenes Militares</b>), pero se le respetó la riqueza y los títulos.</li>" +
    "<li><b>Hacienda y ejército</b> propios (y, tras Italia, los primeros tercios), así como la <b>Inquisición</b> y el patronato sobre la Iglesia (nombramientos de obispos).</li>" +
    "<li><b>En Aragón</b>, sin cambiar las leyes, se nombraron <b>virreyes</b> para representar al rey ausente, y se creó el Consejo de Aragón. Fernando resolvió además el conflicto de los campesinos catalanes (remensas) con la Sentencia arbitral de Guadalupe (1486).</li></ul>" +
    "<h5>La política religiosa: «un rey, una ley, una fe»</h5>" +
    "<p>La Inquisición se creó en <b>1478</b> (con permiso del papa Sixto IV) y empezó a funcionar en Sevilla en 1480. A diferencia de la medieval, dependía <b>del rey</b>, no del papa. Su objetivo eran los <b>judeoconversos</b> sospechosos de seguir practicando el judaísmo; su primer inquisidor general fue el dominico Tomás de Torquemada (1483). Más tarde persiguió también protestantes, moriscos y otros «desviados». El papa Alejandro VI les concedió en 1496 el título de «<b>Reyes Católicos</b>». Con ellos se reforma además el clero (cardenal Cisneros) y se difunde el humanismo; en 1492 se publicó la primera <i>Gramática castellana</i> de Nebrija.</p>" +
    "<h5>Política exterior: alianzas matrimoniales y Navarra</h5>" +
    "<p>El objetivo era aislar a Francia, el gran rival. Para ello casaron a sus hijos con las casas de Portugal, Inglaterra (Catalina de Aragón, casada primero con Arturo y después con Enrique VIII) y los <b>Habsburgo</b>: <b>Juana</b> se casó en 1496 con Felipe el Hermoso, hijo del emperador Maximiliano. Esta jugada acabaría trayendo a Carlos I. En Italia, el <b>Gran Capitán</b> (Gonzalo Fernández de Córdoba) expulsó a los franceses de Nápoles (1503-1504) y creó un ejército moderno, precedente de los tercios. En el norte de África se ocupó Melilla (1497). Y en <b>1512</b> Fernando conquistó el reino de <b>Navarra</b>, que se incorporó a la Corona de Castilla (1515), aunque conservó sus leyes.</p>" +
    "<h5>La sucesión: de Isabel a Carlos</h5>" +
    "<p>Murieron el príncipe Juan (1497), la princesa Isabel (1498) y el pequeño Miguel (1500), nieto de los reyes. A la muerte de <b>Isabel (1504)</b>, la heredera de Castilla fue <b>Juana</b> (apodada «la Loca»); su marido, Felipe el Hermoso, murió en 1506, y Fernando gobernó como regente. Cuando Fernando murió, en <b>1516</b>, el heredero de ambas coronas fue su nieto <b>Carlos</b>, un joven flamenco que ni hablaba castellano. Por eso empieza una nueva dinastía, los Habsburgo o Austrias.</p>" +
    tabla(["Fecha", "Hecho"], [
      ["1469", "Matrimonio de Isabel y Fernando"],
      ["1474", "Isabel, reina de Castilla"],
      ["1478", "Creación de la Inquisición"],
      ["1479", "Fernando, rey de Aragón; Alcáçovas"],
      ["1492", "Granada, judíos, Colón"],
      ["1504", "Muere Isabel"],
      ["1512", "Conquista de Navarra"],
      ["1516", "Muere Fernando; hereda Carlos"]
    ]) +
    ojo("«Unión dinástica» no es «unión de España». La palabra «España» designaba la Península como territorio; el Estado unificado, con leyes comunes, no llegará hasta los Borbones (tema 4). Evita escribir «los Reyes Católicos unificaron España».");

  // ---------------------------------------------------------------- 2. 1492 y América
  secciones[1] =
    "<h5>Tres hechos que no hay que mezclar</h5>" +
    tabla(["Hecho", "Fecha", "Qué ocurrió", "Por qué importa"], [
      ["Conquista de Granada", "2 de enero de 1492", "Rendición de Boabdil, último rey nazarí, tras una guerra que empezó en 1482", "Fin de la Reconquista y de al-Ándalus (tema 2)"],
      ["Decreto de la Alhambra", "31 de marzo de 1492", "Los judíos deben bautizarse o salir de los reinos en un plazo de cuatro meses", "Búsqueda de la unidad religiosa; pérdida de población"],
      ["Llegada de Colón", "12 de octubre de 1492", "La expedición de Colón toca tierra en una isla de las Bahamas (Guanahaní)", "Comienzo de la colonización y del Imperio americano"]
    ]) +
    "<h5>Granada: la última guerra de la Reconquista</h5>" +
    "<p>La conquista duró diez años (1482-1492) y fue una guerra lenta de asedios: los reyes aprovecharon las divisiones internas de los nazaríes (Boabdil contra su padre y su tío) y la artillería. Las <b>Capitulaciones de Granada</b> respetaron al principio la religión, las leyes y las propiedades de los musulmanes. Pero esa tolerancia duró poco: en 1499-1501 hubo sublevaciones y se impuso la conversión forzosa; en <b>1502</b> se obligó a convertirse a todos los mudéjares de Castilla. Nacen así los <b>moriscos</b> (musulmanes bautizados), que acabarán expulsados en 1609.</p>" +
    "<h5>La expulsión de los judíos</h5>" +
    "<p>El <b>Decreto de la Alhambra</b> (31 de marzo de 1492) obligó a los judíos a elegir entre el bautismo y el destierro. Causas: la idea de que la unidad religiosa era la base del poder real, la desconfianza hacia los conversos y el antijudaísmo popular. Se marcharon decenas de miles de personas (las cifras varían entre 50.000 y 100.000 según los historiadores), sobre todo a Portugal, el norte de África y el Imperio otomano: son los <b>sefardíes</b>, que conservaron durante siglos el castellano. Quienes se quedaron como conversos serían vigilados por la Inquisición, y se extenderá el requisito de la «limpieza de sangre» para acceder a cargos.</p>" +
    "<h5>El «descubrimiento» y el Tratado de Tordesillas</h5>" +
    "<p>Colón, un navegante genovés, propuso llegar a Asia (a las «Indias») navegando hacia el oeste. Tras ser rechazado en Portugal, convenció a Isabel y firmó las <b>Capitulaciones de Santa Fe</b> (17 de abril de 1492): título de almirante, virrey y un porcentaje de las riquezas. Partió de Palos el 3 de agosto y llegó el <b>12 de octubre de 1492</b>. Hizo cuatro viajes (1492, 1493, 1498 y 1502) y murió en 1506 convencido de haber llegado a Asia. Fue Américo Vespucio quien afirmó que era un «nuevo mundo» (de él viene el nombre «América»).</p>" +
    "<p>Para evitar un conflicto con Portugal, que también navegaba hacia el Atlántico, los dos reinos firmaron en <b>1494 el Tratado de Tordesillas</b>, con mediación del papa. Se trazó una línea imaginaria a <b>370 leguas al oeste de las islas de Cabo Verde</b>: lo que quedaba al oeste sería de Castilla y lo del este de Portugal (por eso Brasil, descubierto en 1500, acabó siendo portugués). El tratado sustituyó al de Alcáçovas (1479), que repartía el Atlántico por un paralelo (Canarias para Castilla; el sur, para Portugal).</p>" +
    ojo("El 12 de octubre de 1492 <b>no</b> es el «descubrimiento» de un territorio vacío: era un continente poblado por millones de personas y con civilizaciones complejas (mayas, aztecas e incas). En la PAU usa «llegada de Colón» o «descubrimiento europeo».") +
    "<h5>La conquista: pocos hombres, muchas causas</h5>" +
    "<p>Entre las islas del Caribe (La Española, Cuba) y el continente, la conquista fue obra de pequeñas expediciones privadas de «conquistadores» autorizadas por la Corona (mediante capitulaciones). Lo que explica que fueran tan pocos soldados los que derrotaran a imperios enormes: la <b>superioridad técnica</b> (caballos, armas de fuego, aceros), las <b>alianzas con pueblos indígenas</b> enemigos de aztecas e incas, las <b>divisiones internas</b> de esos imperios y, sobre todo, las <b>epidemias</b> (viruela, sarampión) para las que los indígenas no tenían defensas. Las motivaciones: oro, gloria, tierras y evangelización.</p>" +
    tabla(["Conquistador", "Qué hizo", "Fecha"], [
      ["Vasco Núñez de Balboa", "Cruza el istmo de Panamá y avista el océano Pacífico", "1513"],
      ["Hernán Cortés", "Conquista el imperio azteca; cae Tenochtitlan", "1521"],
      ["Magallanes y Elcano", "Primera vuelta al mundo; la termina Elcano", "1519-1522"],
      ["Francisco Pizarro", "Captura al inca Atahualpa en Cajamarca y conquista el Perú", "1532"],
      ["Pedro de Valdivia", "Inicia la conquista de Chile", "1541"]
    ]) +
    "<h5>Cómo se organizó América</h5>" +
    "<p>Aunque la conquista la hicieron particulares, la Corona controló enseguida el territorio. Las Indias fueron <b>reinos de la Corona de Castilla</b>, no colonias en el sentido moderno, y se gobernaron desde España y con instituciones locales:</p>" +
    tabla(["Institución", "Fecha", "Función"], [
      ["Casa de Contratación (Sevilla)", "1503", "Monopolio del comercio con América: registra mercancías, cobra el «quinto real» y forma pilotos"],
      ["Consejo de Indias", "1524", "Gobierna y legisla para América; propone virreyes y es el tribunal supremo"],
      ["Virreinatos", "Nueva España (1535) y Perú (1542)", "El virrey representa al rey; gobierna un enorme territorio"],
      ["Audiencias", "Desde el siglo XVI", "Tribunales que también gobiernan y vigilan al virrey"],
      ["Cabildos (ayuntamientos)", "Desde la conquista", "Gobierno local, controlado sobre todo por los criollos"],
      ["Flotas de Indias", "Siglo XVI en adelante", "Convoyes armados Sevilla–América para defender la plata de piratas"]
    ]) +
    "<p><b>Economía.</b> El oro y, sobre todo, la <b>plata</b> (Potosí, desde 1545, y Zacatecas) fueron el gran negocio: llegaban a Sevilla y de ahí pasaban al resto de Europa. Para trabajar la tierra y las minas se usó la <b>encomienda</b> (un indígena o una comunidad se «encomienda» a un colono, que debe protegerlos y evangelizarlos, pero que en la práctica los explota con tributo y trabajo) y, en los Andes, la <b>mita</b> (trabajo obligatorio por turnos en las minas). Se importaron esclavos africanos para plantaciones y minas.</p>" +
    "<p><b>Sociedad.</b> Una sociedad jerárquica por orígenes: arriba, los peninsulares; después los <b>criollos</b> (hijos de españoles nacidos en América), los <b>mestizos</b> (mezcla de españoles e indígenas), los indígenas y los esclavos. La Iglesia evangelizó con misioneros (franciscanos, dominicos, jesuitas) y fundó escuelas y universidades.</p>" +
    "<h5>El debate sobre los indios: Las Casas y las Leyes Nuevas</h5>" +
    "<p>La explotación y las enfermedades provocaron un desplome demográfico en las Indias. En 1511, fray Antonio de Montesinos denunció los abusos en un sermón, y en 1512 las <b>Leyes de Burgos</b> regularon el trato (los indígenas son libres y súbditos de la Corona, pero seguían trabajando en encomiendas). El dominico <b>fray Bartolomé de las Casas</b> fue su gran defensor, y consiguió que Carlos I dictara las <b>Leyes Nuevas (1542)</b>: prohibían esclavizar a los indígenas y suprimían las encomiendas a la muerte de su titular. Hubo tal resistencia de los encomenderos (incluso una rebelión en el Perú) que se suavizaron. En 1550-1551, la <b>Junta de Valladolid</b> enfrentó a Las Casas con Ginés de Sepúlveda, que defendía la guerra justa contra los indígenas. Desde la Universidad de Salamanca, <b>Francisco de Vitoria</b> sentó las bases del derecho internacional al defender que los indios eran sujetos de derechos.</p>" +
    ojo("No confundas: <b>Leyes de Burgos</b> (1512) = primera regulación del trato a los indígenas; <b>Leyes Nuevas</b> (1542) = reforma de Carlos I a petición de Las Casas, que quiere acabar con las encomiendas. Tampoco confundas Casa de Contratación (1503, comercio) con Consejo de Indias (1524, gobierno).") +
    "<h5>Consecuencias</h5>" +
    "<ul><li><b>Para América:</b> catástrofe demográfica, mestizaje, imposición del castellano y del catolicismo, y una nueva economía de exportación.</li>" +
    "<li><b>Para España:</b> la plata financió las guerras de los Austrias, pero también provocó <b>inflación</b> (la «revolución de los precios») y no impulsó la industria castellana: se compraba fuera lo que no se fabricaba. Sevilla (con el monopolio) se enriqueció.</li>" +
    "<li><b>Para Europa:</b> el Atlántico sustituye al Mediterráneo como eje comercial; llegan productos nuevos (maíz, patata, tomate, cacao, tabaco).</li></ul>" +
    w("emparejar", "indias");

  // ---------------------------------------------------------------- 3. Carlos I
  secciones[2] =
    "<h5>Una herencia de cuatro abuelos</h5>" +
    "<p>Carlos nació en Gante (1500), se crió en Flandes y heredó territorios de sus cuatro abuelos. Por eso, cuando llegó a España en 1517 con consejeros flamencos, fue visto como un extranjero.</p>" +
    tabla(["Abuelo", "Herencia"], [
      ["Fernando de Aragón", "Corona de Aragón, Nápoles, Sicilia y Cerdeña"],
      ["Isabel de Castilla", "Corona de Castilla y las Indias (América)"],
      ["María de Borgoña", "Países Bajos y Franco Condado"],
      ["Maximiliano de Austria", "Territorios austríacos y la candidatura al Imperio"]
    ]) +
    "<p>Su madre, Juana, seguía siendo reina titular (encerrada en Tordesillas), pero Carlos gobernó desde <b>1516</b>. En <b>1519</b> murió Maximiliano y Carlos, con enormes préstamos de los banqueros Fugger, compró los votos de los electores y fue elegido <b>emperador del Sacro Imperio Romano Germánico</b> (Carlos V de Alemania). Su canciller Gattinara le propuso una idea: la «<b>monarquía universal</b>», un imperio cristiano unido bajo un emperador para defender la fe. A Castilla le tocaba pagarlo: por eso se convirtió en el motivo de las revueltas.</p>" +
    "<p><b>Ojo con el número.</b> Es Carlos <b>I</b> de España y Carlos <b>V</b> del Imperio: la misma persona.</p>" +
    "<h5>Las revueltas interiores: Comunidades y Germanías</h5>" +
    "<p>En la primavera de 1520, Carlos viajó a Alemania a ser coronado y pidió dinero a las Cortes (reunidas en La Coruña) para ese viaje. Dejó como regente al cardenal Adriano de Utrecht y a Castilla indignada. Estallaron dos revueltas distintas:</p>" +
    tabla(["", "Comunidades (1520-1521)", "Germanías (1519-1523)"], [
      ["Dónde", "Castilla: Toledo, Segovia, Valladolid…", "Valencia y Mallorca (Corona de Aragón)"],
      ["Quiénes", "Ciudades y burguesía, con parte de la nobleza media y baja", "Gremios armados (las «germanías»: hermandades) y artesanos"],
      ["Contra qué", "El gasto del Imperio, los impuestos, los flamencos en los cargos y la ausencia del rey", "La nobleza y los grandes propietarios, además de los mudéjares; la peste y la crisis"],
      ["Jefes", "Juan de Padilla, Juan Bravo y Francisco Maldonado", "Joan Llorens (Valencia) y otros líderes; Joanot Colom (Mallorca)"],
      ["Fin", "Derrota de Villalar, 23 de abril de 1521: los jefes son ejecutados", "Derrotadas hacia 1522-1523 por la nobleza y el rey"],
      ["Consecuencia", "La nobleza apoya al rey; se refuerza la monarquía y las ciudades pierden peso político", "La nobleza sale reforzada, pero el rey respeta los fueros valencianos"]
    ]) +
    "<p>Las Comunidades empezaron como una protesta de las ciudades contra el gobierno de Carlos (la <b>Junta Santa de Ávila</b> exigió que el rey volviera, que gobernara con castellanos y bajara los impuestos), pero se radicalizaron con reivindicaciones sociales y antiseñoriales. Eso asustó a la nobleza, que se pasó al bando del rey. Carlos aprendió la lección: desde entonces gobernó con más castellanos y se «castellanizó» (aprendió el idioma, casó con Isabel de Portugal y fijó en Castilla su apoyo).</p>" +
    ojo("Villalar (1521) es la derrota de las <b>Comunidades de Castilla</b>; las Germanías son de <b>Valencia y Mallorca</b> y van contra la nobleza. No las confundas ni las trates como una sola revuelta.") +
    "<h5>Los tres frentes de la política exterior</h5>" +
    tabla(["Frente", "Enemigo", "Hechos clave", "Resultado"], [
      ["Europa occidental", "Francia (Francisco I), por Italia y Borgoña", "Pavía (1525), donde se captura a Francisco I; Saco de Roma (1527)", "Carlos domina Italia (incluido Milán); el conflicto sigue hasta 1559"],
      ["Religioso", "Los príncipes protestantes alemanes (Reforma de Lutero)", "Dieta de Worms (1521); Liga de Esmalcalda; victoria de Mühlberg (1547)", "Paz de Augsburgo (1555): cada príncipe elige la religión de su territorio; fracasa la unidad religiosa"],
      ["Mediterráneo", "El Imperio otomano y los piratas berberiscos", "Viena (1529); toma de Túnez (1535); fracaso en Argel (1541)", "Los turcos no avanzan, pero siguen siendo una amenaza"]
    ]) +
    "<p>Estas guerras costaron muchísimo: se pagaban con los impuestos de Castilla, el oro americano y préstamos de banqueros alemanes (Fugger y Welser) y genoveses, de modo que los ingresos nunca bastaron y se endeudó la Hacienda. Los territorios de Carlos eran un mosaico sin unidad: cada uno conservaba sus leyes (un «imperio de reinos»). Y el emperador viajó sin parar por Europa para mantenerlos unidos.</p>" +
    "<h5>La abdicación y el reparto</h5>" +
    "<p>Cansado y enfermo, Carlos abdicó entre 1555 y 1556. El reparto separó dos ramas Habsburgo: su hermano <b>Fernando</b> recibió el Imperio (y los territorios austríacos), y su hijo <b>Felipe</b> las coronas de Castilla y Aragón, los dominios italianos, los Países Bajos y las Indias. El emperador se retiró al monasterio de <b>Yuste</b> (Cáceres) y murió allí en 1558.</p>" +
    "<h5>Balance: ¿éxito o fracaso?</h5>" +
    "<p>Logró la mayor extensión conocida (con la incorporación de América) y la hegemonía en Europa, pero no consiguió su sueño de unidad cristiana ni la derrota de Francia. Dejó además una Hacienda quebrada y a Castilla agotada. Su reinado es el de la <b>proyección universal</b>: España pasa a ser potencia mundial.</p>" +
    w("clasificar", "reinados");

  // ---------------------------------------------------------------- 4. Felipe II
  secciones[3] =
    "<h5>Un rey de despacho para una monarquía mundial</h5>" +
    "<p>Felipe II (nacido en Valladolid en 1527) fue el primer rey criado en Castilla y con el castellano como lengua propia. Gobernó desde un despacho, con papeles y secretarios, en vez de viajar por Europa como su padre. En <b>1561</b> fijó la Corte en <b>Madrid</b> (hasta entonces itinerante) y construyó el monasterio de <b>El Escorial</b> (1563-1584), a la vez palacio, panteón y centro religioso, un símbolo de su poder y de la fe católica.</p>" +
    "<h5>El sistema polisinodial</h5>" +
    "<p>Para gobernar territorios tan distintos, Felipe II consolidó el sistema de <b>Consejos</b> iniciado por los Reyes Católicos y Carlos I. En él, cada Consejo (formado por nobles y letrados) estudiaba los asuntos y proponía al rey una <i>consulta</i>; el rey decidía con ayuda de sus <b>secretarios</b>. Había Consejos <b>territoriales</b> (Castilla, Aragón, Indias, Italia, Portugal, Flandes) y <b>temáticos</b> (Estado, Guerra, Hacienda, Inquisición, Órdenes). Los territorios que no eran Castilla estaban dirigidos por <b>virreyes</b>. Este sistema permitía mantener las leyes propias de cada reino, pero también lo hacía lento y complicado, y el rey leía y anotaba todo (por eso se le llamó «el rey prudente»).</p>" +
    w("hesp_consejos") +
    "<h5>Los problemas religiosos: Trento, Inquisición y moriscos</h5>" +
    "<p>Felipe II se vio como el defensor del catolicismo tras el <b>Concilio de Trento</b> (1545-1563), cuyas decisiones aplicó en sus reinos, y reforzó a la Inquisición contra los núcleos protestantes (Valladolid y Sevilla, hacia 1559) y contra los moriscos. Prohibió además que los estudiantes salieran a estudiar a universidades extranjeras. Los moriscos de Granada, sometidos a presiones para abandonar su lengua, vestimenta y costumbres (pragmática de 1567), se sublevaron en las <b>Alpujarras (1568-1571)</b>. Fue una guerra dura, dirigida por don Juan de Austria, tras la cual los moriscos granadinos fueron dispersados por Castilla.</p>" +
    "<h5>Los frentes exteriores</h5>" +
    tabla(["Frente", "Qué pasó", "Fecha"], [
      ["Francia", "Victoria de San Quintín y Paz de Cateau-Cambrésis, que cierra las guerras de Italia con una España dominante", "1557 y 1559"],
      ["Mediterráneo", "Victoria de la Liga Santa (España, Venecia y el papa) sobre los turcos en Lepanto, bajo el mando de don Juan de Austria", "7 de octubre de 1571"],
      ["Portugal", "Felipe II hereda la Corona portuguesa (era nieto del rey Manuel I) y reúne las dos Coronas ibéricas y sus imperios", "1580-1581"],
      ["Países Bajos", "Rebelión calvinista contra su gobierno: comienza la guerra de los Ochenta Años", "1568-1648"],
      ["Inglaterra", "La Armada «Invencible» fracasa y Felipe II no logra derrocar a Isabel I", "1588"]
    ]) +
    "<h5>La rebelión de los Países Bajos</h5>" +
    "<p>Los Países Bajos eran la región más rica del Imperio. Se sublevaron por <b>tres razones</b> combinadas: <b>religiosa</b> (el calvinismo se extendió y Felipe II quiso imponer el catolicismo), <b>política</b> (nobles como Guillermo de Orange o Egmont rechazaban la centralización y la presencia de tropas y consejeros españoles) y <b>fiscal</b> (los impuestos para sostener la guerra). En 1566, los calvinistas destruyeron imágenes en las iglesias (la «iconoclasia») y Felipe II envió al <b>duque de Alba</b> (1567), que creó el Tribunal de los Tumultos (el «de la Sangre») y ejecutó a Egmont y Horn en 1568. La dureza radicalizó la revuelta. En 1579, las provincias del sur (católicas) se unieron en la <b>Unión de Arrás</b> y las del norte (calvinistas) en la <b>Unión de Utrecht</b>; en <b>1581</b> estas proclamaron su independencia (futuras Provincias Unidas, Holanda). La guerra se alargó hasta la tregua de los Doce Años (1609); España reconoció su independencia definitiva en 1648.</p>" +
    "<h5>Portugal (1580) y el máximo apogeo</h5>" +
    "<p>El rey Sebastián de Portugal murió en 1578 en Alcazarquivir (Marruecos) sin hijos, y le sucedió su tío abuelo, el cardenal Enrique, que murió en 1580 sin heredero. Felipe II hizo valer sus derechos dinásticos (su madre era portuguesa), envió al duque de Alba y fue reconocido rey en las Cortes de Tomar (1581). Respetó las leyes, las instituciones y la lengua portuguesas: era otra unión dinástica. Con Portugal, la Monarquía de Felipe II llegó a su <b>máxima extensión</b>: Península entera, Italia, los Países Bajos, América, las Filipinas (conquistadas desde 1565) y las colonias portuguesas de África y Asia. Es el periodo que se llama la <b>Monarquía Hispánica</b> y que durará hasta la separación portuguesa de 1640.</p>" +
    "<h5>La Armada «Invencible» (1588)</h5>" +
    "<p>Isabel I de Inglaterra ayudaba a los rebeldes holandeses, sus corsarios (Drake) atacaban los barcos españoles, y había ejecutado en 1587 a la católica María Estuardo. Felipe II preparó una gran flota (la «Grande y Felicísima Armada», llamada «Invencible» por los ingleses con ironía) para llevar a los tercios de Flandes a Inglaterra. La Armada, mandada por el duque de Medina Sidonia, fue frenada por los ingleses y dispersada por tormentas en el Canal y regresó rodeando Escocia e Irlanda. Se perdió un buen número de naves, pero <b>no fue el fin del poder naval español</b>: en los años siguientes se reconstruyó la flota. Fue, más bien, un golpe de prestigio.</p>" +
    ojo("No es cierto que la derrota de la Armada acabara con el imperio, ni que Felipe II «perdiera» la guerra contra Inglaterra de forma definitiva. La paz con Inglaterra se firmó en 1604 (Felipe III). Y la expresión «Invencible» no la usaba Felipe II.") +
    "<h5>Aragón y Antonio Pérez (1591)</h5>" +
    "<p>Antonio Pérez, secretario del rey, huyó a Aragón perseguido por el asesinato de un colaborador de don Juan de Austria. Los aragoneses lo defendieron apelando a los <b>fueros</b> (el Justicia de Aragón). Felipe II envió un ejército, restableció el orden y ejecutó al Justicia, Juan de Lanuza (1591), pero <b>no abolió los fueros</b>: solo los modificó (se pudo nombrar virrey no aragonés). Es otra muestra de que la unión era respetuosa con las leyes de cada reino.</p>" +
    "<h5>Hacienda: el límite del imperio</h5>" +
    "<p>Pese a la plata americana, Felipe II declaró <b>bancarrota</b> en 1557, 1575 y 1596 (y también en 1560). Los gastos militares eran mayores que los ingresos: Castilla soportaba impuestos muy altos y los banqueros acababan perdiendo sus préstamos. Esta es la razón principal por la que la hegemonía española no podía durar. Felipe II murió en El Escorial en <b>1598</b>.</p>" +
    w("clasificar", "felipe2");

  // ---------------------------------------------------------------- 5. Austrias menores
  secciones[4] =
    "<h5>Los tres reyes y sus validos</h5>" +
    "<p>Los Austrias menores no eran reyes tontos ni pasivos, pero <b>delegaron el gobierno</b> en un <b>valido</b> (un noble de máxima confianza del rey que dirigía la política en su nombre). Esto tenía un riesgo: los validos formaban redes de clientes, favorecían a su familia y acumulaban enemigos.</p>" +
    tabla(["Rey", "Reinado", "Valido", "Rasgos"], [
      ["Felipe III", "1598-1621", "Duque de Lerma", "Paz con Inglaterra (1604) y tregua de los Doce Años (1609); expulsión de los moriscos (1609-1614); la Corte se traslada a Valladolid (1601-1606)"],
      ["Felipe IV", "1621-1665", "Conde-duque de Olivares (1621-1643)", "Guerra de los Treinta Años; Unión de Armas; crisis de 1640; Paz de Westfalia (1648) y de los Pirineos (1659)"],
      ["Carlos II", "1665-1700", "Varios (Nithard, Don Juan José de Austria, Medinaceli, Oropesa)", "Rey enfermizo; regencia hasta 1675; guerras contra Luis XIV; problema sucesorio"]
    ]) +
    "<h5>Felipe III (1598-1621): paz y expulsión de los moriscos</h5>" +
    "<p>El duque de Lerma cambió la política de su predecesor: se buscó la paz para respirar (con Inglaterra en 1604 y con las Provincias Unidas en 1609, una <b>tregua de doce años</b>), aunque se mantuvo la alianza con los Habsburgo de Viena. La decisión más polémica fue la <b>expulsión de los moriscos</b> (decreto de 1609, aplicada hasta 1614): unas 300.000 personas (más de la mitad en el reino de Valencia y Aragón, donde eran mano de obra campesina). Se justificó por razones religiosas y de seguridad, pero hundió la economía de las zonas valencianas y de Aragón y dañó a la nobleza propietaria. Además, para pagar los gastos se acuñó moneda de <b>vellón</b> (casi sin plata), lo que provocó inflación.</p>" +
    "<h5>Felipe IV y el conde-duque de Olivares (1621-1643)</h5>" +
    "<p>Olivares quería devolver a la Monarquía su reputación y, para ello, <b>reformar</b>: repartir la carga de la guerra entre todos los reinos (hasta entonces la soportaba casi solo Castilla) y acabar con los privilegios. Su programa lo expuso en el <b>Gran Memorial</b> (1624, ver el comentario de texto más abajo) y lo concretó en la <b>Unión de Armas</b> (1626): cada reino aportaría soldados en proporción a su población. Pero eso chocaba con los <b>fueros</b> de los reinos de la Corona de Aragón, que solo pagaban si las Cortes lo aprobaban. Al reanudar la guerra con Holanda (1621) y entrar en la Guerra de los Treinta Años (1618-1648) del lado de los Habsburgo austríacos, la tensión se multiplicó: además Francia, aunque católica, se alió contra los Habsburgo y entró en guerra directa con España en 1635.</p>" +
    "<h5>La crisis de 1640: Cataluña y Portugal</h5>" +
    "<p>En <b>1640</b> estallaron dos grandes revueltas con causas similares: el rechazo a pagar una guerra ajena y la defensa de las leyes propias.</p>" +
    tabla(["", "Cataluña (1640)", "Portugal (1640)"], [
      ["Causas", "Guerra con Francia en el Rosellón, alojamiento de las tropas, Unión de Armas, ataques a las Constituciones catalanas", "Impuestos y reclutas, pérdida de colonias ante los holandeses, descontento de la nobleza, sentimiento de unión sin recompensa"],
      ["Estallido", "<b>Corpus de Sangre</b> (7 de junio de 1640): los segadores matan al virrey en Barcelona", "1 de diciembre de 1640: los nobles aclaman rey a Juan IV, de la casa de Braganza"],
      ["Desarrollo", "Pau Claris proclama la república catalana y se pone bajo la protección de Luis XIII de Francia (1641); victoria en Montjuïc", "Se alía con Francia, Holanda e Inglaterra; Felipe IV, ocupado en otros frentes, no puede reconquistarla"],
      ["Final", "La guerra acaba en 1652 con la rendición de Barcelona; Felipe IV respeta las constituciones; Francia se queda el Rosellón en 1659", "Independencia de hecho; España la reconoce en <b>1668</b> (Tratado de Lisboa)"]
    ]) +
    "<p>Hubo también conspiraciones y revueltas en Andalucía (1641), Nápoles y Sicilia (1647) y Aragón (1648). Olivares cayó en <b>1643</b>. La crisis de 1640 es el momento en que se ve que la Monarquía Hispánica, un conjunto de reinos con leyes propias, no podía ser forzada a la uniformidad.</p>" +
    "<h5>Las paces: Westfalia (1648) y los Pirineos (1659)</h5>" +
    tabla(["", "Paz de Westfalia (1648)", "Paz de los Pirineos (1659)"], [
      ["Qué cierra", "La Guerra de los Treinta Años (en Alemania) y la guerra de Holanda", "La guerra entre España y Francia (desde 1635)"],
      ["Con quién", "España reconoce la independencia de las Provincias Unidas; Francia y Suecia salen reforzadas", "Francia (Luis XIV)"],
      ["Cláusulas", "El Imperio se fragmenta en Alemania; la rama Habsburgo de Viena pierde poder", "España cede el Rosellón, parte de la Cerdaña y el Artois; matrimonio de la infanta María Teresa con Luis XIV"],
      ["Significado", "Fin de la hegemonía de los Habsburgo en Europa", "Francia sustituye a España como potencia dominante"]
    ]) +
    ojo("España <b>no</b> firmó la paz con Francia en 1648: siguió en guerra hasta 1659. En Westfalia, España reconoce solo la independencia de Holanda. Las dos paces se confunden mucho: 1648 = Westfalia (Holanda); 1659 = Pirineos (Francia).") +
    "<h5>Carlos II (1665-1700): el último Austria</h5>" +
    "<p>Carlos II heredó el trono con cuatro años (había nacido en 1661), con una salud muy frágil y sin capacidad de gobernar. Su madre, <b>Mariana de Austria</b>, fue regente hasta 1675, y lo gobernaron validos y facciones enfrentadas; el hijo natural de Felipe IV, <b>don Juan José de Austria</b>, fue primer ministro entre 1677 y 1679. Francia, con Luis XIV, aprovechó la debilidad de España y le fue quitando territorios (Franco Condado en la Paz de Nimega, 1678; después, otros por la «política de reuniones») hasta la Paz de Ryswick (1697). </p>" +
    "<p>Sin embargo, no todo fue ruina: tras la <b>reforma monetaria de 1680</b> (que estabilizó la moneda de vellón), los precios se frenaron y las periferias (Cataluña, Valencia) empezaron a recuperarse demográfica y económicamente. Por eso muchos historiadores hablan de una <b>recuperación</b> en la segunda mitad del siglo, más que de un hundimiento continuo.</p>" +
    "<h5>El problema sucesorio y el testamento de 1700</h5>" +
    "<p>Carlos II no tuvo hijos, y todos sabían que se iba a morir sin sucesor. Había <b>tres candidatos</b>: <b>Felipe de Anjou</b> (nieto de Luis XIV y de la infanta María Teresa, de la casa de Borbón), el <b>archiduque Carlos</b> (de la rama Habsburgo de Viena) y el príncipe José Fernando de Baviera (murió en 1699). Las potencias europeas (Francia, Inglaterra, Holanda) intentaron pactar repartos de la Monarquía sin consultar a España. Finalmente, en su testamento (octubre de 1700), Carlos II nombró heredero universal a <b>Felipe de Anjou</b>, con la condición de que se mantuviera unida la Monarquía; murió el 1 de noviembre de 1700. Su muerte inició la <b>Guerra de Sucesión</b> (1701-1714, tema 4), que acabó con los Austrias y trajo a los Borbones.</p>" +
    "<h5>Conclusión: ¿decadencia?</h5>" +
    "<p>El «declive» del siglo XVII es real en lo político y militar (pierde Portugal, Holanda y territorios ante Francia) y en lo económico en Castilla (despoblación, peste, inflación, impuestos). Pero fue un proceso lento y desigual. Las causas: guerras constantes, Hacienda en quiebra, expulsión de moriscos, epidemias (la peste de 1647-1652) y el peso del privilegio de la nobleza y la Iglesia. Cuando te lo pregunten, evita decir «España se hundió en 1588 o en 1640»: fue un proceso de más de un siglo.</p>" +
    w("orden", "orden3");

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Economía, Hacienda y sociedad: por qué el oro no bastó", html:
    "<p>En la PAU te pueden pedir por qué la Monarquía más poderosa de Europa estaba siempre endeudada. La clave está en cómo se financiaba y en cómo era la sociedad que la sostenía.</p>" +
    "<h5>Economía de Castilla y de la periferia</h5>" +
    "<ul><li><b>Agricultura y ganadería.</b> Castilla vivía de cereal y de la <b>lana</b> de la oveja merina, exportada por Burgos y Bilbao a Flandes. La <b>Mesta</b>, el gremio de grandes ganaderos, tenía privilegios para el paso de rebaños y perjudicaba la agricultura.</li>" +
    "<li><b>Artesanía y comercio.</b> Hubo un crecimiento en el siglo XVI (Medina del Campo, ferias, Sevilla), pero la industria castellana no pudo competir con las mercancías extranjeras y la subida de precios la encareció.</li>" +
    "<li><b>Corona de Aragón.</b> Más débil que Castilla durante el XVI y con recuperación a finales del XVII (Cataluña, Valencia).</li></ul>" +
    "<h5>La Hacienda real</h5>" +
    tabla(["Ingresos", "Cómo funcionaban"], [
      ["Impuestos de Castilla", "Alcabala (impuesto sobre las ventas), servicios votados por las Cortes y, desde 1590, los «millones»; pagaban sobre todo los no privilegiados (los pecheros)"],
      ["Rentas de la Iglesia", "Tercias, cruzada y excusado, concedidos por el papa para financiar la guerra contra los infieles"],
      ["Plata de las Indias", "El «quinto real» (la quinta parte de los metales) y los impuestos sobre el comercio americano"],
      ["Préstamos (asientos)", "Los banqueros (Fugger, Welser y, después, genoveses) adelantaban el dinero a cambio de pagos futuros"]
    ]) +
    "<p>Los gastos (guerras, ejército, Corte, deuda) crecían más que los ingresos. Cuando la Corona no podía devolver los préstamos, declaraba la <b>bancarrota</b>: suspendía pagos y renegociaba la deuda. Hubo bancarrotas en 1557, 1560, 1575 y 1596 (Felipe II), 1607 (Felipe III) y 1627 y 1647 (Felipe IV). La causa estructural: España gastaba su dinero en guerras fuera, y la nobleza y el clero (los que más tenían) no pagaban impuestos directos.</p>" +
    "<h5>La inflación («revolución de los precios»)</h5>" +
    "<p>Entre 1500 y 1600 los precios se multiplicaron en Castilla por tres o cuatro. Las causas: llegada de plata americana, más población y más gasto. Para la industria castellana esto fue fatal: producir en Castilla era más caro que importar. En el siglo XVII, el problema fue el contrario: la Corona acuñó moneda de vellón sin valor, con lo que hubo inflación y luego deflación, hasta la reforma de 1680.</p>" +
    "<h5>Una sociedad estamental</h5>" +
    "<ul><li><b>Nobleza.</b> Grandes de España y títulos (muy ricos, con tierras y señoríos) e <b>hidalgos</b> (nobleza menor, con privilegios pero sin riquezas). No pagaban impuestos directos.</li>" +
    "<li><b>Clero.</b> Muy numeroso y rico, con tribunales propios; la Iglesia tenía enorme influencia social.</li>" +
    "<li><b>Estado llano.</b> Campesinos, artesanos, comerciantes y, abajo, jornaleros, mendigos y esclavos. Eran los que pagaban (<i>pecheros</i>).</li></ul>" +
    "<p>La mentalidad de la época valoraba la <b>honra</b> y la <b>limpieza de sangre</b> (no tener antepasados judíos o musulmanes) más que el trabajo: se desprestigió el trabajo manual y el comercio, y muchos comerciantes ricos compraban tierras y títulos para ser nobles. Los <b>arbitristas</b> (como González de Cellorigo) propusieron remedios a la crisis, aunque casi nunca se aplicaron.</p>" +
    ojo("La «decadencia» no es una caída repentina ni uniforme. Un buen comentario distingue entre <b>Castilla</b> (la más castigada por los impuestos, las pestes y las guerras) y la <b>periferia</b> (Cataluña, Valencia), que se recuperó hacia 1680.") });

  nuevas.push({ h: "7. El Siglo de Oro: cultura y arte", html:
    "<p>El Siglo de Oro (de hacia 1492 a 1681, con la muerte de Calderón) es el periodo de mayor creatividad cultural de España, aunque la política y la economía empeoraran. La relación con el tema es esta: la riqueza de la Corte, los nobles y la Iglesia pagó el arte, y la época de crisis del XVII inspiró obras que reflexionan sobre el desengaño.</p>" +
    "<h5>Siglo XVI: Renacimiento</h5>" +
    "<ul><li><b>Humanismo.</b> Antonio de Nebrija (<i>Gramática castellana</i>, 1492), Luis Vives, Erasmo (admirado en la Corte de Carlos I). Con Felipe II y la Contrarreforma, el erasmismo fue perseguido.</li>" +
    "<li><b>Poesía.</b> Garcilaso de la Vega (renovó la poesía con el endecasílabo italiano), fray Luis de León y los místicos <b>santa Teresa</b> y <b>san Juan de la Cruz</b>.</li>" +
    "<li><b>Narrativa.</b> <i>El Lazarillo de Tormes</i> (1554, anónimo), primera novela picaresca.</li>" +
    "<li><b>Pensamiento.</b> La <b>Escuela de Salamanca</b> (Francisco de Vitoria y otros): derecho internacional y reflexión sobre los derechos de los indios.</li>" +
    "<li><b>Arte.</b> Estilo plateresco (fachada de la Universidad de Salamanca) y, con Felipe II, el estilo herreriano de El Escorial (Juan de Herrera: sobrio, geométrico). El Greco (<i>El entierro del conde de Orgaz</i>, 1586-1588) pinta con luz mística.</li></ul>" +
    "<h5>Siglo XVII: Barroco</h5>" +
    tabla(["Autor", "Obra o rasgo", "Fecha"], [
      ["Cervantes", "<i>Don Quijote de la Mancha</i>, primera novela moderna", "1605 y 1615"],
      ["Lope de Vega", "Creador de la «comedia nueva» (<i>Arte nuevo de hacer comedias</i>)", "1609"],
      ["Calderón de la Barca", "<i>La vida es sueño</i>: drama filosófico", "h. 1635"],
      ["Góngora y Quevedo", "Culteranismo (Góngora) y conceptismo (Quevedo)", "Siglo XVII"],
      ["Velázquez", "<i>La rendición de Breda</i> («Las lanzas») y <i>Las Meninas</i>", "1635 y 1656"],
      ["Murillo, Zurbarán y Ribera", "Pintura religiosa y realista", "Siglo XVII"]
    ]) +
    "<p>El arte barroco, más teatral y emocional, expresa también la sociedad de la Contrarreforma: la Iglesia utilizaba las imágenes para conmover y convencer. El tema del <b>desengaño</b> (la vida es ilusión, el poder es efímero) aparece en Quevedo y Calderón y refleja el ambiente de crisis.</p>" +
    ojo("No confundas siglos: el Renacimiento (XVI) es Garcilaso, Lazarillo, El Escorial; el Barroco (XVII) es Cervantes, Lope, Calderón, Velázquez. Cervantes publicó el <i>Quijote</i> bajo Felipe III, no bajo Felipe II.") });

  nuevas.push({ h: "8. Comentario de fuente resuelto: el «Gran Memorial» de Olivares (1624)", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>. Aquí tienes un texto muy típico de este tema.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (conde-duque de Olivares, «Gran Memorial» dirigido a Felipe IV, 25 de diciembre de 1624; <b>fragmento adaptado</b> a ortografía actual):<br><em>«Tenga Vuestra Majestad por el negocio más importante de su Monarquía el hacerse rey de España; quiero decir, Señor, que no se contente Vuestra Majestad con ser rey de Portugal, de Aragón, de Valencia, conde de Barcelona, sino que trabaje y piense, con consejo mudado y secreto, por reducir estos reinos de que se compone España al estilo y leyes de Castilla, sin ninguna diferencia; que si Vuestra Majestad lo alcanza, será el príncipe más poderoso del mundo.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>histórico-político</b>, de carácter <b>privado</b> (un memorial secreto) y de naturaleza <b>programática</b>: un consejo de gobierno. Autor: Gaspar de Guzmán, conde-duque de Olivares, valido de Felipe IV desde 1621. Destinatario: el rey. Finalidad: convencerle de unificar los reinos de la Monarquía bajo el modelo de Castilla.</li>" +
    "<li><b>2. Contexto.</b> Hacia 1624 la Monarquía está en plena Guerra de los Treinta Años (1618-1648) y ha reanudado la guerra con Holanda (1621). Castilla, agotada por los impuestos y las epidemias, soporta casi sola los gastos, mientras que los reinos de la Corona de Aragón y Portugal aportan poco gracias a sus fueros. Olivares quiere repartir la carga y reforzar la autoridad del rey.</li>" +
    "<li><b>3. Ideas.</b> (a) El objetivo más importante del rey es <b>convertirse en rey de España</b>, no de reinos separados. (b) Para ello hay que <b>reducir</b> los reinos «al estilo y leyes de Castilla»: uniformar leyes e instituciones. (c) Hay que hacerlo con <b>secreto y cautela</b> («consejo mudado y secreto»), porque los reinos no lo aceptarían. (d) El premio es el poder: «el príncipe más poderoso del mundo».</li>" +
    "<li><b>4. Relación con el tema.</b> El texto resume el proyecto de la <b>Unión de Armas</b> (1626): que todos los reinos paguen y envíen soldados según su población. Es el contrapunto del modelo de los Austrias, que respetaban las leyes de cada reino. Chocaba con los fueros de la Corona de Aragón y provocó las revueltas de <b>Cataluña y Portugal en 1640</b>, que muestran el fracaso del intento.</li>" +
    "<li><b>5. Conclusión.</b> Es una fuente clave para entender que la crisis de 1640 no fue un capricho, sino el choque entre el <b>centralismo</b> del valido y la tradición de reinos con leyes propias. Anticipa lo que harán los Borbones tras 1714 con los Decretos de Nueva Planta (tema 4), que sí lograron uniformar las leyes.</li></ol>" +
    ojo("Errores típicos: (1) <b>copiar</b> el texto sin comentarlo; (2) olvidar que Olivares es un <b>valido</b>, no un rey; (3) no relacionar el texto con 1640; (4) llamar «España» a un Estado ya unificado: lo que Olivares propone es precisamente crearlo.") +
    "<p><b>Y si el documento es otro.</b> Con el <b>Decreto de la Alhambra (1492)</b>: texto jurídico de los Reyes Católicos; contexto de unidad religiosa tras la conquista de Granada; ideas: los judíos deben bautizarse o salir; consecuencias: pérdida de población y refuerzo de la Inquisición. Con el <b>Tratado de Tordesillas (1494)</b>: acuerdo entre Castilla y Portugal; contexto de rivalidad atlántica; idea: línea a 370 leguas de Cabo Verde; consecuencias: Brasil para Portugal y el resto de América para Castilla. Con un <b>mapa</b> de los dominios de Carlos I o Felipe II: di qué representa, localiza los territorios (Península, Italia, Países Bajos, América, Portugal desde 1580) y explica su dispersión y el coste de defenderlos.</p>" });

  nuevas.push({ h: "9. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Recuerda la estructura: <b>introducción (qué y cuándo) → desarrollo (apartados) → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. Los Reyes Católicos: unión dinástica e instituciones", "Respuesta modelo:", [
      "<b>Introducción.</b> Matrimonio de 1469; reinan Isabel (Castilla, 1474) y Fernando (Aragón, 1479).",
      "<b>Unión dinástica.</b> Solo se unen los reyes: cada reino conserva sus leyes, Cortes y fueros; la Inquisición (1478) es la única institución común.",
      "<b>Autoridad real.</b> Consejo Real de letrados, Santa Hermandad, corregidores, control de las Órdenes Militares.",
      "<b>Hechos de 1492.</b> Granada, expulsión de los judíos, Colón; Tordesillas (1494); Navarra (1512).",
      "<b>Conclusión.</b> Construyen una monarquía autoritaria, base de la expansión posterior."
    ]) +
    ejemplo("Pregunta 2. La organización de América", "Respuesta modelo:", [
      "<b>Gobierno.</b> Consejo de Indias (1524), virreinatos de Nueva España (1535) y Perú (1542), audiencias y cabildos.",
      "<b>Comercio.</b> Monopolio de la Casa de Contratación (Sevilla, 1503) y flotas de Indias.",
      "<b>Economía y trabajo.</b> Minería de plata, encomienda y mita; esclavos africanos.",
      "<b>Debate.</b> Las Casas, Leyes de Burgos (1512), Leyes Nuevas (1542).",
      "<b>Consecuencias.</b> Mestizaje y descenso de la población indígena; inflación y financiación de las guerras en España."
    ]) +
    ejemplo("Pregunta 3. Compara los reinados de Carlos I y Felipe II", "Respuesta modelo:", [
      "<b>Carlos I.</b> Itinerante; herencia de cuatro abuelos; imperio universal; frentes en Francia, los protestantes y los turcos; Comunidades y Germanías.",
      "<b>Felipe II.</b> Sedentario (Madrid, 1561); sistema de Consejos; defensa del catolicismo; Lepanto, Portugal (1580), Flandes y la Armada (1588).",
      "<b>Común.</b> Hegemonía, guerras constantes y bancarrotas.",
      "<b>Diferencia.</b> Carlos persigue la unidad de la cristiandad; Felipe defiende el catolicismo y la Monarquía Hispánica."
    ]) +
    ejemplo("Pregunta 4. La crisis de 1640 y el reinado de Carlos II", "Respuesta modelo:", [
      "<b>Causas.</b> Guerra de los Treinta Años, Unión de Armas de Olivares, defensa de los fueros.",
      "<b>Hechos.</b> Corpus de Sangre (Cataluña) y Juan IV de Braganza (Portugal), en 1640.",
      "<b>Consecuencias.</b> Cae Olivares (1643); Portugal independiente de hecho (reconocida en 1668); Westfalia (1648) y Pirineos (1659).",
      "<b>Carlos II.</b> Regencia, validos, reforma monetaria de 1680, testamento a favor de Felipe de Anjou (1700)."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz3") + w("orden", "orden3b") + w("quiz", "errores") + w("tarjetas", "tarjetas3") });

  B.parte.hesp3a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
