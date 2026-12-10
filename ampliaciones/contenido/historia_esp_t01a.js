/* ============================================================
   Historia de España · ampliaciones · Tema 1: La Península Ibérica hasta el fin del reino visigodo (hasta 711)
   (parte A: teoría. Parte B, historia_esp_t01b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Qué distingue Paleolítico y Neolítico (y por qué el Neolítico es una «revolución») + Atapuerca y Altamira → tabla comparativa + ejercicios.
   2. Íberos, celtas y celtíberos: dónde vivía cada pueblo y cómo era (mapa mental en palabras) → tabla + clasificar.
   3. Los tres colonizadores (fenicios, griegos, cartagineses): quién, dónde, cuándo y qué aportó → tabla + emparejar.
   4. La conquista romana por fases (218 → 19 a. C.), con sus resistencias (Viriato, Numancia, Cántabras) → interactivo hesp_conquista.
   5. Romanización: qué es y cómo se produjo (latín, derecho, urbanismo, religión, economía) → sección propia + clasificar.
   6. Crisis del siglo III e invasiones del 409: la transición de Roma a los reinos germánicos → sección propia.
   7. El reino visigodo: monarquía electiva, Concilios de Toledo, Liber Iudiciorum, de Leovigildo a Recaredo → tabla de reyes y orden cronológico.
   8. Causas de la caída en 711: internas y externas; no fue «solo» una invasión → esquema causas-consecuencias + pregunta abierta.
   9. Fechas y reinados que se confunden (587/589, 654, 711, 218/19 a. C.) → «encuentra el error» + cronología.
   10. Comentario de fuente: Isidoro de Sevilla, «Alabanza de España» → comentario resuelto paso a paso.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t1/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Prehistoria
  secciones[0] =
    "<h5>Cómo se mide la Prehistoria</h5>" +
    "<p>La Prehistoria es el periodo anterior a la escritura: no hay textos, así que se reconstruye con restos (huesos, herramientas, pinturas). Se ordena por <b>la técnica y el modo de vida</b>, no por fechas fijas, y las fechas cambian de una zona a otra. Lo que tienes que dominar es la <b>comparación</b> entre las dos grandes etapas y el salto de las <b>metalurgias</b>:</p>" +
    tabla(["", "Paleolítico", "Neolítico"], [
      ["Herramientas", "Piedra tallada", "Piedra pulida y cerámica"],
      ["Economía", "Caza, pesca y recolección (se consume lo que se encuentra)", "Agricultura y ganadería (se produce)"],
      ["Vivienda y movilidad", "Nómadas: cuevas y campamentos", "Sedentarios: poblados de cabañas"],
      ["Sociedad", "Bandas pequeñas e igualitarias", "Aldeas, propiedad, excedentes y primeras desigualdades"],
      ["Arte", "Cantábrico: animales realistas en cuevas (Altamira)", "Levantino: escenas pequeñas de caza y danza en abrigos al aire libre"],
      ["Creencias", "Magia de la caza (hipótesis)", "Culto a los muertos: megalitos (dólmenes) y a la fertilidad"]
    ]) +
    "<p>Por eso al Neolítico se le llama «<b>revolución neolítica</b>» (hacia el 6000 a. C. en la Península): por primera vez los humanos producen su comida en lugar de buscarla. Eso permite almacenar excedentes, crecer en población y fijarse en un sitio, y de ahí salen la propiedad, las diferencias sociales y, mucho más tarde, las ciudades.</p>" +
    "<h5>Dos yacimientos que debes saber situar</h5>" +
    "<ul><li><b>Atapuerca (Burgos).</b> Es uno de los yacimientos más importantes del mundo para la evolución humana (Patrimonio Mundial desde 2000). En la <b>Gran Dolina</b> (unos 850.000 años) apareció el <i>Homo antecessor</i>, de los primeros europeos conocidos; en la <b>Sima de los Huesos</b> (unos 430.000 años) se hallaron cientos de restos de preneandertales. Demuestran que la Península estaba habitada desde hace cientos de miles de años.</li>" +
    "<li><b>Altamira (Cantabria).</b> Cueva con bosques de bisontes policromados del Paleolítico superior (hace entre unos 36.000 y 13.000 años). Descubierta por Marcelino Sanz de Sautuola en 1879 y mal creída durante años: no se aceptó su antigüedad hasta principios del siglo XX. Es la gran referencia del arte cantábrico.</li></ul>" +
    ojo("Confusión típica: el arte <b>cantábrico</b> es del Paleolítico, está en cuevas y representa sobre todo animales; el <b>levantino</b> es posterior (Mesolítico/Neolítico), está en abrigos al aire libre del este peninsular y representa a personas en acción (caza, recolección de miel, danzas). Y la fecha del levantino se discute entre los especialistas.") +
    "<h5>La Edad de los Metales: una sociedad que se jerarquiza</h5>" +
    "<p>El orden es <b>cobre → bronce → hierro</b>. Trabajar el metal exige especialistas, minas y comercio, y las armas y joyas de metal marcan quién manda. En la Península destacan <b>Los Millares</b> (Almería, cobre: un poblado fortificado de hacia el 3000 a. C.), <b>El Argar</b> (sureste, bronce: ricos enterrados con ajuar y pobres con casi nada, señal de desigualdad) y los dólmenes de <b>Antequera</b> (megalitismo). Con la llegada del hierro, hacia el siglo VIII a. C., se abre el mundo de los pueblos que vas a ver ahora.</p>" +
    "<p><b>Idea para la PAU:</b> si te piden «explica el paso del Paleolítico al Neolítico», estructura así: cambio económico (producir alimentos) → cambio de vida (sedentarismo) → cambio social (excedentes y desigualdad) → cambio cultural (arte y creencias).</p>";

  // ---------------------------------------------------------------- 2. Pueblos prerromanos
  secciones[1] =
    "<h5>Un mapa de pueblos, no un solo pueblo</h5>" +
    "<p>Antes de Roma no existía «una España»: había decenas de pueblos con lenguas, costumbres y niveles de desarrollo distintos. La clave para ordenarlos es la geografía: <b>el sur y el este (mediterráneos), más urbanos y en contacto con los colonizadores; el norte y el interior, más ganaderos, guerreros y aislados.</b></p>" +
    tabla(["Pueblo", "Dónde", "Cómo vivían", "Rasgos que se preguntan"], [
      ["Tartessos", "Valle del Guadalquivir (suroeste), s. VIII–VI a. C.", "Minería (plata, cobre) y comercio con fenicios", "Rey Argantonio (según Heródoto); tesoro del Carambolo; desaparece hacia el 500 a. C."],
      ["Íberos", "Levante, sur y valle del Ebro", "Ciudades amuralladas, agricultura, comercio, aristocracia guerrera", "Escritura propia (semisilábica, aún no entendida del todo); escultura: Dama de Elche y Dama de Baza"],
      ["Celtas", "Norte y oeste (Galicia, Asturias, Meseta occidental)", "Ganadería, poblados en altura (castros), clanes", "Hierro; verracos (Toros de Guisando); sociedad guerrera"],
      ["Celtíberos", "Meseta oriental e interior", "Mezcla de celtas e íberos: agricultura y ganadería", "Numancia (arévacos): resistió a Roma hasta 133 a. C."]
    ]) +
    "<p>Hubo otros pueblos que no encajan en este esquema, como los vascones (con una lengua no indoeuropea, el antecedente del euskera) o los pueblos de las islas (la cultura talayótica de Baleares). Para el examen basta con el eje <b>íberos–celtas–celtíberos</b> y Tartessos.</p>" +
    w("clasificar", "pueblos") +
    "<h5>Los tres colonizadores</h5>" +
    "<p>Los pueblos del Mediterráneo oriental y central llegaron por <b>comercio y metales</b>: la Península era rica en plata, cobre y estaño. No conquistaron el interior; fundaron <b>factorías y colonias en la costa</b>.</p>" +
    tabla(["Colonizador", "Cuándo", "Dónde", "Qué aportó"], [
      ["Fenicios (Tiro y Sidón)", "Desde h. 1100 a. C. (fecha tradicional de Gadir)", "Gadir (Cádiz), Malaka, Sexi y Abdera", "Alfabeto, torno de alfarero, hierro, salazones, comercio de metales"],
      ["Griegos (foceos)", "Desde h. 575 a. C. (Emporion)", "Emporion (Ampurias), Rhode (Rosas)", "Moneda, vid y olivo, escultura y cerámica, alfabeto griego"],
      ["Cartagineses", "Desde el s. VII a. C.; fuertes tras 237 a. C.", "Ebusus (Ibiza), sureste: Qart Hadasht (Cartagena, 227 a. C.)", "Base militar y minera para enfrentarse a Roma; soldados íberos"]
    ]) +
    "<p>Los cartagineses (descendientes de los fenicios) son distintos: no vienen solo a comerciar, sino a <b>crear un imperio</b>. Tras perder Sicilia ante Roma en 241 a. C. (Primera Guerra Púnica), <b>Amílcar Barca</b> desembarca en 237 a. C. para compensar la pérdida con las minas de plata peninsulares; su yerno Asdrúbal funda <b>Qart Hadasht</b> (Cartagena, 227 a. C.) y el <b>Tratado del Ebro</b> (226 a. C.) marca el límite con Roma. Cuando Aníbal toma <b>Sagunto</b> (219 a. C.), una ciudad aliada de Roma, estalla la Segunda Guerra Púnica: así entra Roma en la Península.</p>" +
    w("emparejar", "colonizadores");

  // ---------------------------------------------------------------- 3. Conquista y romanización
  secciones[2] =
    "<h5>Por qué Roma vino a Hispania</h5>" +
    "<p>Roma no vino por curiosidad. En el 218 a. C., durante la Segunda Guerra Púnica, <b>Cneo Cornelio Escipión desembarcó en Emporion</b> para cortar los recursos de Aníbal (plata, soldados, trigo). Ganó la guerra, pero se quedó: la Península era rica en <b>metales, tierras y esclavos</b>, y abandonarla habría devuelto la zona a Cartago o a los pueblos locales.</p>" +
    "<h5>La conquista en cuatro fases</h5>" +
    "<ol class='lam-pasos'><li><b>218–197 a. C.: expulsión de Cartago y primera organización.</b> Batalla de <b>Ilipa</b> (206 a. C.) y fundación de <b>Itálica</b>, la primera ciudad romana de la Península. En el 197 a. C. se crean dos provincias: <b>Hispania Citerior</b> (la más cercana a Roma, valle del Ebro y levante) y <b>Ulterior</b> (valle del Guadalquivir).</li>" +
    "<li><b>Siglo II a. C.: guerras contra celtíberos y lusitanos.</b> Roma se enfrentó a pueblos que no querían pagar impuestos ni reclutar soldados. <b>Viriato</b>, pastor lusitano, hizo una guerra de guerrillas hasta que unos compañeros lo asesinaron, sobornados por Roma, en el 139 a. C. Después <b>Numancia</b>, la ciudad celtíbera, resistió largo tiempo y cayó en el <b>133 a. C.</b> ante Escipión Emiliano tras un duro asedio; su resistencia se convirtió en símbolo.</li>" +
    "<li><b>Siglo I a. C.: Hispania en las guerras civiles romanas.</b> Sertorio (80–72 a. C.) se rebeló contra Roma desde Hispania; y César venció a los pompeyanos en Ilerda y en Munda (45 a. C.). La Península era ya tan importante que las luchas por el poder de Roma se decidían aquí.</li>" +
    "<li><b>29–19 a. C.: las Guerras Cántabras.</b> Augusto en persona y su general Agripa sometieron a cántabros y astures, los últimos pueblos libres del norte. Con la victoria del <b>19 a. C.</b> toda la Península queda bajo dominio romano.</li></ol>" +
    w("hesp_conquista") +
    ojo("Una confusión muy frecuente: la conquista no duró «dos años» ni «un siglo»: del 218 al 19 a. C. son <b>199 años</b>. Fue lenta porque no había un Estado enemigo que rendir: Roma tuvo que ir sometiendo pueblo por pueblo.") +
    "<h5>La Hispania imperial: cómo se organizó</h5>" +
    "<p>Augusto reorganizó el territorio hacia el 27 a. C. en tres provincias: <b>Tarraconense</b> (la más grande, capital Tarraco), <b>Bética</b> (Guadalquivir, la más rica y romanizada, capital Córdoba) y <b>Lusitania</b> (capital <b>Emerita Augusta</b>, Mérida, fundada el 25 a. C.). Más tarde, con las reformas de Diocleciano (hacia 293), se dividió en más provincias (Gallaecia, Cartaginense, Baleárica…). Cada provincia la gobernaba un magistrado romano y se dividía en <b>conventos jurídicos</b> (distritos judiciales).</p>" +
    "<h5>La romanización: qué es y cómo se produjo</h5>" +
    "<p><b>Romanizar</b> es adoptar la forma de vida de Roma: lengua, leyes, ciudades, religión, costumbres. No fue una orden, sino un proceso con herramientas muy concretas:</p>" +
    "<ul><li><b>El ejército.</b> Los soldados licenciados se asentaban y casaban con locales (colonias como Mérida, Itálica o Zaragoza).</li>" +
    "<li><b>Las ciudades.</b> Eran el motor: con foro, templos, termas, teatros y anfiteatros, y una vida pública a la romana.</li>" +
    "<li><b>Las calzadas.</b> Unieron las ciudades: la <b>Vía Augusta</b> (por la costa mediterránea, de Cádiz a los Pirineos) y la <b>Vía de la Plata</b> (de Mérida a Astorga).</li>" +
    "<li><b>La ciudadanía.</b> Quien era ciudadano tenía derechos. En el 74 d. C. Vespasiano dio el <b>derecho latino</b> a las ciudades hispanas y en el 212 d. C. Caracalla concedió la ciudadanía romana a todos los hombres libres del Imperio.</li></ul>" +
    "<p>Fue un proceso <b>desigual</b>: muy intenso en la Bética y el levante (más urbanos, con más contacto con los colonizadores) y débil en el norte y la Meseta, donde sobrevivió más tiempo la cultura indígena.</p>";

  // ---------------------------------------------------------------- 4. Legado romano
  secciones[3] =
    "<h5>Un legado que se organiza en cinco bloques</h5>" +
    "<p>Para no olvidar nada en el examen, ordena el legado de Roma así:</p>" +
    tabla(["Ámbito", "Qué dejó", "Ejemplos que puedes citar"], [
      ["Lengua", "El latín, origen del castellano, catalán, gallego y portugués", "La gran mayoría del vocabulario castellano"],
      ["Derecho", "Concepto de ley escrita, propiedad, contratos, familia", "Base del derecho civil posterior; recogido más tarde en el Liber Iudiciorum"],
      ["Urbanismo e ingeniería", "Ciudades con plano en cuadrícula (cardo y decumano), foro, acueductos, puentes, calzadas", "Acueducto de Segovia, puente de Alcántara, teatro de Mérida, Tarraco, Itálica"],
      ["Economía", "Agricultura (trigo, vid y olivo), minería (oro de Las Médulas), exportaciones (aceite y garum)", "Aceite de la Bética: ánforas por todo el Imperio; garum de Gades y Malaka"],
      ["Religión y cultura", "El cristianismo; teatro, literatura y filosofía latinos", "Séneca, Quintiliano y Marcial; los emperadores Trajano y Adriano, nacidos en Hispania"]
    ]) +
    "<h5>El cristianismo: de perseguido a religión oficial</h5>" +
    "<p>Llegó a Hispania en los siglos I–II d. C. a través de las rutas comerciales y se extendió primero por las ciudades. Fue perseguido (Decio, Diocleciano) y más tarde <b>tolerado</b> por el <b>Edicto de Milán (313)</b>; con el emperador hispano <b>Teodosio</b> se convirtió en <b>religión oficial (380)</b>. Hispania contó con una Iglesia muy organizada y con obispos como <b>Osio de Córdoba</b>, que influyó en el emperador Constantino. Esa Iglesia será una pieza clave en el reino visigodo, que veremos en la sección siguiente.</p>" +
    "<p><b>Ojo con las fechas:</b> si ves «Edicto de Milán» piensa en <b>tolerancia (313)</b>; si ves «Edicto de Tesalónica» piensa en <b>religión oficial (380)</b>.</p>" +
    "<h5>Cuando Roma se tambalea: la crisis del siglo III</h5>" +
    "<p>Entre el 235 y el 284 el Imperio sufrió una larga crisis: emperadores que se mataban entre sí, <b>inflación</b> (el dinero valía cada vez menos), ataques en las fronteras, epidemias y menos comercio. En Hispania, hacia el 260, <b>francos y alamanes</b> cruzaron los Pirineos y saquearon ciudades como Tarraco. Las ciudades perdieron población y se amurallaron; los ricos se refugiaron en sus <b>villas</b> del campo, que se hicieron casi autosuficientes. Así empezó la <b>ruralización</b> que luego caracterizará a los visigodos. Diocleciano (284) estabilizó el Imperio, pero a costa de más impuestos y más burocracia.</p>" +
    w("hesp_eras");

  // ---------------------------------------------------------------- 5. Monarquía visigoda
  secciones[4] =
    "<h5>De los germanos a un reino en Hispania</h5>" +
    "<p>En el <b>409</b> suevos, vándalos y alanos cruzaron los Pirineos y se repartieron la Península (los suevos se quedaron en Gallaecia). Roma, sin fuerza propia, contrató como aliados (<i>foederati</i>) a los <b>visigodos</b>: con el <b>foedus</b> (pacto) de <b>418</b> se asentaron en el sur de la Galia, en el reino de Tolosa, y desde allí limpiaron Hispania de silingos y alanos en nombre del Emperador. En el <b>476</b> cayó el Imperio romano de Occidente y los visigodos quedaron libres. En el <b>507</b> los francos los vencieron en <b>Vouillé</b> y los visigodos perdieron casi toda la Galia: desde entonces su reino es sobre todo peninsular. <b>Toledo</b> se consolidó como capital, sobre todo con Leovigildo.</p>" +
    "<h5>Los reyes que debes conocer</h5>" +
    tabla(["Rey", "Años", "Qué hizo"], [
      ["Leovigildo", "568–586", "Unifica el territorio: vence a los suevos (585) y frena a los bizantinos; hace de Toledo la capital; funda Recópolis; acuña moneda propia; derrota la rebelión de su hijo Hermenegildo (católico)"],
      ["Recaredo", "586–601", "Se convierte al catolicismo (587) y reúne el III Concilio de Toledo (589): el reino se hace católico"],
      ["Sisebuto, Suintila", "612–621, 621–631", "Suintila expulsa a los bizantinos del sureste (h. 625); Sisebuto persigue a los judíos"],
      ["Chindasvinto y Recesvinto", "642–653, 653–672", "Refuerzan el poder del rey frente a la nobleza; Recesvinto promulga el Liber Iudiciorum (654)"],
      ["Wamba", "672–680", "Es el primer rey ungido; sofoca la rebelión del duque Paulo"],
      ["Witiza y Rodrigo", "702–710, 710–711", "Disputa sucesoria; Rodrigo es derrotado en Guadalete (711)"]
    ]) +
    "<h5>Cómo se gobernaba: monarquía electiva y concilios</h5>" +
    "<p>El rey era <b>elegido por los nobles</b> (y desde el IV Concilio de Toledo, 633, también con el peso de los obispos). Eso evitaba reyes débiles, pero provocaba <b>golpes de Estado y guerras civiles</b> cada vez que moría un rey. Alrededor del rey estaban el <b>Aula Regia</b> (consejo de nobles y altos cargos) y los <b>Concilios de Toledo</b>: reuniones de obispos (y a veces de nobles) que, además de asuntos religiosos, aprobaban leyes y confirmaban a los reyes. Esa unión de Iglesia y Estado es la gran característica política del reino.</p>" +
    "<h5>Recaredo y la unidad religiosa</h5>" +
    "<p>Los visigodos eran <b>arrianos</b> (para el arrianismo Cristo no es igual a Dios Padre), mientras que los hispanorromanos eran <b>católicos</b>. Esa diferencia religiosa separaba a conquistadores y conquistados. Recaredo la eliminó: se convirtió al catolicismo en el <b>587</b> y el <b>III Concilio de Toledo (589)</b> proclamó oficialmente la conversión del reino. A cambio, los obispos apoyaron al rey y se hicieron enormemente poderosos. Es el paso decisivo hacia la <b>unidad</b>: una sola fe, una sola Iglesia.</p>" +
    ojo("No mezcles: <b>587</b> = conversión personal de Recaredo (la que dice el texto original); <b>589</b> = III Concilio de Toledo, que la hace oficial para el reino. Y recuerda que <b>Hermenegildo</b> (hijo de Leovigildo) fue el rey católico rebelde que murió en 585, antes de Recaredo.") +
    "<h5>Unidad jurídica y cultural: el Liber Iudiciorum</h5>" +
    "<p>Al principio godos e hispanorromanos tenían <b>leyes distintas</b> (Código de Eurico para los godos; el Breviario de Alarico, de 506, para los romanos) y estaba prohibido que se casaran entre ellos. Con Leovigildo se permitió el matrimonio mixto, y en el <b>654 Recesvinto</b> promulgó el <b>Liber Iudiciorum</b> (o <i>Lex Visigothorum</i>): un único código para todos los habitantes del reino. Fue una de las obras jurídicas más importantes de la Alta Edad Media; en el siglo XIII se tradujo al castellano como <b>Fuero Juzgo</b>. Los grandes nombres de la cultura son <b>Isidoro de Sevilla</b> (obispo, autor de las <i>Etimologías</i>) y el arte visigodo (iglesias con arco de herradura como San Juan de Baños, 661).</p>" +
    "<h5>Economía y sociedad</h5>" +
    "<p>La economía fue <b>rural y agraria</b>: grandes propiedades de nobles y de la Iglesia, trabajadas por <b>siervos y esclavos</b>; poco comercio y ciudades pequeñas, aunque con un obispo cada una. La sociedad se dividía en <b>nobleza</b> y alto clero (los privilegiados), hispanorromanos libres y <b>campesinos dependientes</b>; los judíos sufrieron persecuciones periódicas. Se estima que los godos eran una minoría (unos 200.000 frente a varios millones de hispanorromanos), de ahí que acabaran adoptando la lengua latina y la fe católica de la mayoría.</p>";

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Por qué cae el reino visigodo: causas y consecuencias (711)", html:
    "<p>En la PAU no basta con decir «los musulmanes invadieron». La pregunta es siempre <b>por qué un reino de más de 200 años se derrumbó en una sola batalla</b>. Distingue causas internas, causas externas y el desencadenante:</p>" +
    tabla(["Tipo", "Causa", "Cómo contribuyó"], [
      ["Interna", "Monarquía electiva", "Cada sucesión era una crisis; los clanes nobles se disputaban el trono"],
      ["Interna", "Poder de la nobleza y la Iglesia", "El rey no controlaba a los grandes propietarios; el Estado era débil"],
      ["Interna", "Sociedad dividida", "Esclavos, siervos y judíos perseguidos tenían pocas razones para defender el régimen"],
      ["Interna", "Debilidad económica y demográfica", "Ruralización, crisis agrarias y epidemias (hipótesis de los historiadores)"],
      ["Externa", "Expansión árabe-islámica", "Hacia el 698 los árabes conquistan Cartago; en 711 cruzan el Estrecho con Tariq"],
      ["Desencadenante", "Muerte de Witiza (710)", "Rodrigo es elegido, pero los partidarios de los hijos de Witiza no lo aceptan"]
    ]) +
    "<p><b>Secuencia de 711.</b> En abril de 711 <b>Tariq ibn Ziyad</b>, lugarteniente de Muza (gobernador del norte de África), desembarca en Gibraltar (Yabal Tariq, «monte de Tariq»). Rodrigo, que estaba en el norte combatiendo a los vascones, baja a su encuentro y es derrotado en la batalla de <b>Guadalete</b> (julio de 711). Muza llegó en 712 y en pocos años casi toda la Península quedó bajo dominio musulmán, con pactos locales de rendición (como el del noble Teodomiro, en Murcia).</p>" +
    ojo("La leyenda del conde don Julián y de la Cava (Florinda) es una <b>leyenda tardía</b>, no un hecho documentado: no la uses como causa histórica de la caída.") +
    "<h5>Consecuencias</h5>" +
    "<ul><li><b>Fin del reino visigodo</b> y comienzo de <b>al-Ándalus</b> (tema 2).</li>" +
    "<li>Los nobles que huyeron al norte (Asturias, 718 o 722 según la tradición, con <b>Pelayo</b> y la batalla de Covadonga) dan origen a los primeros núcleos de resistencia cristiana y a la ideología de la «pérdida de España» y la <b>Reconquista</b>.</li>" +
    "<li>El legado visigodo (la unidad religiosa, el derecho, la idea de reino) será invocado después por los reinos cristianos del norte.</li></ul>" +
    "<h5>Conexiones con otros temas</h5>" +
    tabla(["Idea de este tema", "Reaparece en…"], [
      ["Romanización y unidad cultural", "Tema 2 (al-Ándalus): una Hispania cristiana y latina frente a un territorio islámico"],
      ["Unión de Iglesia y Estado (Concilios de Toledo)", "Tema 3 y siguientes: la Iglesia como poder político medieval"],
      ["Monarquía electiva y crisis sucesorias", "Temas modernos: Guerra de Sucesión (1701–1714)"],
      ["Visigodos como «antecedente de España»", "Mito de la «pérdida de España» en la historiografía medieval y nacionalista"]
    ]) });

  nuevas.push({ h: "7. Comentario de fuente resuelto: Isidoro de Sevilla, «Alabanza de España»", html:
    "<p>En la PAU, el comentario de un texto histórico se estructura en cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>. Aquí tienes uno resuelto.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Isidoro de Sevilla, <em>Historia de los godos</em> [<em>Historia Gothorum</em>], prólogo conocido como «Alabanza de España», h. 624; <b>fragmento adaptado</b> de una traducción habitual):<br><em>«De todas las tierras que se extienden desde el Occidente hasta la India, tú eres la más hermosa, oh sagrada España, madre siempre feliz de príncipes y de pueblos. [...] Con razón te quiso ya antes la dorada nación de los godos [...] y, tras haberte deseado largo tiempo, te ha tomado y te goza segura, entre tantos pueblos, con el amor del imperio.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>literario-historiográfico</b> y de naturaleza <b>política e ideológica</b> (un elogio). Autor: Isidoro, obispo de Sevilla (h. 560–636), el intelectual más importante del reino visigodo. Destinatario: los lectores cultos de la corte y la Iglesia. Finalidad: exaltar a España y justificar el dominio godo.</li>" +
    "<li><b>2. Contexto.</b> Reinado de Suintila (621–631): los visigodos acaban de expulsar a los bizantinos del sureste (h. 625), por lo que por primera vez controlan toda la Península. Hay unidad religiosa desde Recaredo (589) y se está formando una identidad común (godos e hispanorromanos). Isidoro es obispo y aconseja a los reyes.</li>" +
    "<li><b>3. Ideas.</b> (a) <b>Hispania es excepcional</b>: la más hermosa de todas las tierras, «madre de príncipes y pueblos». (b) <b>Los godos la merecen</b>: su dominio se presenta como amor y no como conquista. (c) <b>Unidad política</b>: «segura», con «el amor del imperio»: un solo reino.</li>" +
    "<li><b>4. Relación con el tema.</b> El texto refleja el proceso de <b>unificación</b> del reino: territorial (Leovigildo y Suintila), religiosa (Recaredo, III Concilio de Toledo) y jurídica (el Liber Iudiciorum vendrá después, en 654). Presenta la monarquía visigoda como heredera de Roma («el imperio») y como un reino católico unido a la Iglesia: de ahí la colaboración entre obispos y reyes en los Concilios de Toledo.</li>" +
    "<li><b>5. Conclusión.</b> Es una fuente clave porque muestra cómo la élite del reino quería verse a sí misma. Pero es <b>propaganda</b>: oculta los conflictos reales (golpes nobiliarios, persecución de judíos, desigualdad), que debilitaron el reino hasta 711. Más tarde se usaría como argumento de la «pérdida de España».</li></ol>" +
    ojo("Errores típicos al comentar: (1) <b>resumir</b> el texto sin explicar qué dice sobre el reino; (2) no decir <b>quién lo escribe y para qué</b>; (3) tomar como hechos lo que son elogios; (4) olvidar el contexto (Suintila, Recaredo, Concilios).") +
    "<p><b>Y si el texto es un mapa o una gráfica:</b> primero di qué representa y qué periodo cubre; después describe lo que ves (por ejemplo, el reino visigodo con capital en Toledo, las posesiones bizantinas del sureste o la frontera con los suevos y vascones); explica las causas de esa situación y concluye con una valoración. Con una imagen (un tesoro de Guarrazar, una iglesia con arco de herradura), identifica la obra, el estilo y su significado político o religioso (por ejemplo, las coronas votivas ofrecidas por los reyes a la Iglesia).</p>" });

  nuevas.push({ h: "8. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Preguntas típicas de este tema y una respuesta modelo en forma de esquema. El orden de una respuesta de desarrollo es siempre <b>introducción (qué y cuándo) → desarrollo (apartados) → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. Define «romanización» y explica sus factores", "Respuesta modelo:", [
      "<b>Definición.</b> Proceso por el que los pueblos peninsulares adoptan la lengua, el derecho, las ciudades y las costumbres de Roma.",
      "<b>Factores.</b> Ejército y colonias, ciudades y calzadas, ciudadanía (74 y 212 d. C.), comercio y religión.",
      "<b>Matiz.</b> Fue desigual: más intensa en la Bética y el levante, menos en el norte.",
      "<b>Legado.</b> Latín (lenguas romances), derecho, urbanismo, cristianismo."
    ]) +
    ejemplo("Pregunta 2. Explica las causas y consecuencias del fin del reino visigodo", "Respuesta modelo:", [
      "<b>Causas internas.</b> Monarquía electiva y crisis sucesoria (Witiza–Rodrigo), poder de la nobleza, sociedad dividida.",
      "<b>Causa externa.</b> Expansión islámica: Tariq cruza el Estrecho en 711.",
      "<b>Hecho.</b> Batalla de Guadalete (711): muere o desaparece Rodrigo.",
      "<b>Consecuencias.</b> Fin del reino, nacimiento de al-Ándalus y resistencia cristiana en el norte."
    ]) +
    ejemplo("Pregunta 3. Los Concilios de Toledo: qué fueron y por qué importan", "Respuesta modelo:", [
      "<b>Qué fueron.</b> Asambleas de obispos y nobles convocadas por el rey.",
      "<b>Importancia.</b> Unieron Iglesia y monarquía: el III (589) selló la conversión de Recaredo; el IV (633) fijó cómo se elegía al rey.",
      "<b>Matiz.</b> Dieron poder político a la Iglesia."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que ver la nota que te pondrías.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("orden", "orden1") + w("quiz", "errores") + w("tarjetas", "tarjetas1") });

  B.parte.hesp1a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
