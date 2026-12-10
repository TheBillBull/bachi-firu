/* ============================================================
   Historia de España · ampliaciones · Tema 13: La Transición a la democracia y la Constitución de 1978
   (parte A: teoría. Parte B, historia_esp_t13b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Reforma frente a ruptura: qué significa «de la ley a la ley» y por qué la oposición aceptó → secciones 2 y 11 (tabla de tres vías).
   2. El papel del rey, de Arias Navarro y de Suárez (y de Fernández-Miranda) → sección 1 ampliada.
   3. Orden exacto de los pasos de 1976-1977 (Reforma Política, Atocha, PCE, elecciones, Amnistía, Moncloa) → sección 6 (cronología) + «ordenar».
   4. Las elecciones de 1977: partidos, resultados y efecto del sistema electoral → sección 3 + interactivo votos/escaños.
   5. Pactos de la Moncloa: económicos y políticos, quién los firmó y para qué → sección 4 ampliada.
   6. Ley de Amnistía y política del consenso: lo que se ganó y lo que se discute → sección 7.
   7. Cómo se hizo la Constitución (ponentes, consenso, referéndum) y sus principios y estructura → secciones 4 y 8.
   8. Estado de las autonomías: preautonomías, Tarradellas, art. 2, vías del 143 y del 151, primeros Estatutos → sección 9.
   9. Terrorismo (ETA, GRAPO, extrema derecha) y golpismo (Galaxia, 23-F) → secciones 5 y 10.
   10. Comentario de los artículos 1, 2 y 3 de la Constitución (texto oficial) paso a paso → sección 12.
   Las cifras de votos y escaños están redondeadas (Ministerio del Interior y Congreso de los Diputados); las de víctimas son aproximadas.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t13/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Inicios
  secciones[0] =
    "<h5>El punto de partida: un rey sin democracia todavía</h5>" +
    "<p>Franco murió el <b>20 de noviembre de 1975</b> (tema 11). Dos días después, el <b>22 de noviembre</b>, <b>Juan Carlos de Borbón</b> fue proclamado rey ante las Cortes franquistas y juró lealtad a los Principios del Movimiento Nacional, tal como exigía la <b>Ley de Sucesión de 1969</b>, que lo había designado sucesor. Es decir: llegó al trono por la <b>legalidad del régimen</b>, no por una elección, y con todos los poderes de Franco. Por eso empezó siendo un rey «heredado»; su legitimidad democrática la ganó después, al impulsar el cambio y al defender la Constitución en 1981.</p>" +
    "<p>Heredó una situación difícil: una <b>sociedad moderna</b> (tema 12) con un sistema político cerrado; una <b>crisis económica</b> (petróleo de 1973, inflación y paro); una <b>oposición</b> organizada y activa (PCE, PSOE, CCOO, UGT, nacionalistas); un <b>ejército</b> en buena parte leal a Franco; y un <b>terrorismo</b> (ETA y, desde 1975, los GRAPO) que ya había asesinado a Carrero Blanco (20 de diciembre de 1973).</p>" +
    "<h5>Tres actores, tres ideas de lo que debía pasar</h5>" +
    tabla(["Actor", "Qué quería", "Cómo actuó"], [
      ["Inmovilistas («el búnker»)", "Que nada cambiara; fidelidad a Franco", "Presionaron desde las Cortes, el Consejo Nacional del Movimiento y parte del ejército; la extrema derecha practicó la violencia"],
      ["Reformistas del propio régimen", "Una democracia controlada, nacida de la ley franquista", "Fraga, Areilza, Fernández-Miranda y, desde julio de 1976, Suárez"],
      ["Oposición democrática", "Ruptura con el franquismo: Gobierno provisional, amnistía y elecciones constituyentes", "Junta Democrática (PCE, 1974) y Plataforma de Convergencia (PSOE, 1975), unidas en <b>Coordinación Democrática</b> (26 de marzo de 1976), y movilizaciones obreras y estudiantiles"]
    ]) +
    "<h5>El Gobierno de Arias Navarro (diciembre de 1975 – julio de 1976)</h5>" +
    "<p>Carlos Arias Navarro, presidente del Gobierno desde 1974, fue confirmado por el rey, que no tenía aún margen para cambiarlo: según las leyes del régimen, el presidente salía de una terna que proponía el Consejo del Reino, y lo presidía desde diciembre de 1975 <b>Torcuato Fernández-Miranda</b>, un jurista de confianza del rey. Arias formó un Gobierno con reformistas (<b>Manuel Fraga</b> en Gobernación, <b>José María de Areilza</b> en Exteriores) y con ministros continuistas. Anunció una «reforma» limitada: una ley de reunión y manifestación y otra de asociación política (1976), pero sin legalizar al PCE ni cambiar las instituciones. Sus <b>límites</b> se vieron enseguida:</p>" +
    "<ul><li><b>Conflictividad laboral muy alta</b> (huelgas de principios de 1976) y una respuesta represiva: el <b>3 de marzo de 1976</b>, en Vitoria, la policía disparó contra una asamblea de trabajadores y murieron cinco personas.</li>" +
    "<li><b>Violencia política</b> de ETA y de los GRAPO, y de grupos de extrema derecha (incidentes en Montejurra, mayo de 1976).</li>" +
    "<li><b>Falta de proyecto y de confianza</b>: la oposición no creía en una reforma controlada por Arias, y el búnker la rechazaba. Arias no lograba el apoyo de ninguno de los dos lados, ni del rey, que le pidió la dimisión.</li></ul>" +
    "<p>Arias dimitió el <b>1 de julio de 1976</b>. El rey y Fernández-Miranda maniobraron para que el Consejo del Reino incluyera en la terna a <b>Adolfo Suárez</b>, y el <b>3 de julio</b> el rey lo nombró presidente. Muchos pensaron que sería un franquista más: había sido director de TVE y ministro-secretario general del Movimiento. Pero era joven, hábil negociando, tenía la confianza del rey y conocía por dentro la maquinaria que había que desmontar.</p>" +
    "<p>Suárez nombró un Gobierno de jóvenes reformistas y dio un paso silencioso pero decisivo: el ejército quedó bajo el mando del teniente general <b>Manuel Gutiérrez Mellado</b>, vicepresidente para asuntos de la Defensa (septiembre de 1976), partidario de la reforma. Su estrategia: aprobar leyes dentro de la legalidad franquista que llevaran a elecciones libres, <b>negociando a la vez con la oposición</b>.</p>";

  // ---------------------------------------------------------------- 2. Ley para la Reforma Política
  secciones[1] =
    "<h5>Cómo se diseñó la ley</h5>" +
    "<p>El texto lo preparó Fernández-Miranda, junto con Suárez, y él lo resumió en una fórmula: ir <b>«de la ley a la ley a través de la ley»</b>. El problema era jurídico y político: el régimen tenía sus «Leyes Fundamentales», y para cambiarlas hacía falta el voto de las Cortes franquistas. Había que convencer a los procuradores (diputados corporativos, muchos designados) de que votaran a favor de un sistema que acabaría con su propia cámara, usando el patriotismo, el prestigio del rey y garantías de que no habría una «ruptura».</p>" +
    "<p>Lo que establecía la ley (fragmento de su artículo 1 adaptado: «la democracia […] se basa en la supremacía de la Ley, expresión de la voluntad soberana del pueblo»):</p>" +
    "<ul><li>Las <b>Cortes</b> pasan a tener dos cámaras, el <b>Congreso</b> y el <b>Senado</b>, elegidas por <b>sufragio universal, directo y secreto</b> (el Congreso con 350 diputados en la ley electoral posterior).</li>" +
    "<li>Los <b>derechos fundamentales</b> de la persona son inviolables y obligan a todos los órganos del Estado.</li>" +
    "<li>El rey podía convocar <b>referéndum</b> sobre proyectos de ley, y el Gobierno regularía las primeras elecciones; las Cortes elegidas decidirían después la nueva Constitución.</li></ul>" +
    "<h5>Votación y referéndum</h5>" +
    "<p>El <b>18 de noviembre de 1976</b> las Cortes franquistas aprobaron la ley por <b>425 votos a favor, 59 en contra y 13 abstenciones</b> (sobre 497 votos emitidos: el 85,5 %). Fue un gran triunfo de Suárez: las Cortes se votaron su propio final. Después se sometió a <b>referéndum</b> el <b>15 de diciembre de 1976</b>: participó ≈ 78 % del censo y votó «sí» ≈ 94 % (buena parte de la oposición había pedido la abstención, porque quería una ruptura y no una reforma). Se promulgó el 4 de enero de 1977.</p>" +
    "<h5>Reforma, ruptura y «ruptura pactada»</h5>" +
    "<p>La oposición quería ruptura: un Gobierno provisional, la disolución del aparato franquista y unas Cortes constituyentes. Suárez ofrecía una reforma desde la legalidad. Entre 1976 y 1977 hubo una <b>negociación</b> (la «Comisión de los Nueve», de la oposición, se reunió con Suárez) que dio una vía intermedia, a veces llamada <b>«ruptura pactada»</b> o «reforma pactada»: el régimen no se rompe de golpe, pero se aceptan las exigencias fundamentales de la oposición (<b>legalizar todos los partidos, amnistía, elecciones libres y Cortes que puedan hacer una Constitución</b>). La sección 11 compara las tres vías.</p>" +
    ojo("Confusión típica: la Ley para la Reforma Política <b>no es la Constitución</b>. Es de 1976 y fue aprobada por las Cortes franquistas; la Constitución es de 1978 y la redactaron las Cortes elegidas en 1977. La ley es el «puente» legal entre las dos.");

  // ---------------------------------------------------------------- 3. Legalización y elecciones
  secciones[2] =
    "<h5>Los pasos de 1977, en orden</h5>" +
    tabla(["Fecha", "Hecho", "Por qué importa"], [
      ["24 ene 1977", "Matanza de Atocha: un grupo de extrema derecha asesina a cinco personas (en su mayoría abogados laboralistas) en un despacho de Madrid", "Quería provocar una reacción violenta y frenar la reforma; la respuesta fue una gran manifestación silenciosa y ordenada en el entierro"],
      ["Febrero 1977", "Legalización del PSOE y de otros partidos; ley sobre asociación política", "Empieza a haber partidos reconocidos"],
      ["18 mar 1977", "Ley electoral (decreto-ley)", "Sistema proporcional con la regla D'Hondt, circunscripción provincial y mínimo de dos diputados por provincia"],
      ["1 abr 1977", "Se disuelve el Movimiento Nacional (partido único) y se reconoce la libertad sindical", "Fin de las estructuras políticas del franquismo"],
      ["9 abr 1977", "Legalización del PCE (Sábado Santo)", "Paso más arriesgado: provocó la dimisión del ministro de Marina y las protestas de militares"],
      ["15 jun 1977", "Primeras elecciones libres desde febrero de 1936", "Dan legitimidad democrática a unas Cortes que serán constituyentes"]
    ]) +
    "<p>La legalización del PCE merece una explicación: era el partido más activo de la oposición, y sin él las elecciones no habrían sido reconocidas por la izquierda ni en el extranjero. Suárez la hizo sin avisar a los altos mandos, aprovechando la Semana Santa. El PCE, por su parte, hizo concesiones: su líder <b>Santiago Carrillo</b> aceptó la <b>monarquía</b> y la <b>bandera</b> bicolor, y renunció a la ruptura. Fue un gesto de <b>consenso</b> que facilitó todo lo siguiente.</p>" +
    "<h5>Los partidos de 1977</h5>" +
    tabla(["Partido", "Líder", "Posición"], [
      ["UCD (Unión de Centro Democrático)", "Adolfo Suárez", "Centro; coalición de reformistas del franquismo, democristianos, liberales y socialdemócratas"],
      ["PSOE", "Felipe González", "Izquierda socialdemócrata; creció desde su congreso de Suresnes (1974)"],
      ["PCE (y PSUC en Cataluña)", "Santiago Carrillo", "Izquierda comunista (eurocomunismo); el partido que más había luchado contra Franco"],
      ["AP (Alianza Popular)", "Manuel Fraga", "Derecha; heredera del reformismo franquista"],
      ["Nacionalistas", "PNV (Euskadi), Pacte Democràtic per Catalunya (Pujol)", "Reivindicaban autonomía y reconocimiento nacional"]
    ]) +
    "<h5>El resultado del 15 de junio de 1977</h5>" +
    "<p>Votó ≈ 79 % del censo. La <b>UCD</b> ganó (≈ 34 % de los votos, 165 de los 350 escaños), seguida del <b>PSOE</b> (≈ 29 %, 118 escaños), el <b>PCE</b> (≈ 9 %, unos 20) y <b>AP</b> (≈ 8 %, 16). Hay tres lecturas importantes: (1) la <b>mayoría absoluta</b> exigía 176 diputados, por lo que la UCD gobernó <b>en minoría</b> y necesitó acuerdos; (2) el <b>sistema electoral</b> premió a los partidos grandes y al voto rural (la UCD obtuvo ≈ 47 % de los escaños con ≈ 34 % de los votos) y perjudicó al PCE y a AP; (3) los extremos obtuvieron muy poco: la sociedad votó <b>moderación y cambio</b> a la vez. Las Cortes elegidas se convirtieron en <b>Cortes constituyentes</b>. (Los 41 senadores «de designación real» se añadieron al Senado electo.)</p>" +
    w("hesp13_urnas");

  // ---------------------------------------------------------------- 4. Moncloa y Constitución
  secciones[3] =
    "<h5>Los Pactos de la Moncloa (octubre de 1977)</h5>" +
    "<p>Tras las elecciones, la inflación superaba el <b>25 %</b> anual y crecía el paro. El vicepresidente económico, <b>Enrique Fuentes Quintana</b>, propuso un plan, y el <b>25 de octubre de 1977</b> se firmó en el palacio de la Moncloa un doble acuerdo, económico y político, entre el Gobierno y los partidos con representación en las Cortes (UCD, PSOE, PCE, AP y otros), con el respaldo de los grandes sindicatos.</p>" +
    tabla(["Acuerdo", "Contenido principal", "A cambio de…"], [
      ["Económico", "Contener la inflación (límite a los aumentos salariales), política monetaria restrictiva, reforma fiscal (más impuestos directos) y ampliación del gasto social", "Los sindicatos y la izquierda aceptaban la moderación salarial; la patronal y la derecha, una reforma fiscal y más gasto social"],
      ["Político", "Reformas de libertades: derecho de reunión y asociación, libertad de expresión, fin de los delitos de adulterio y de la censura, reforma del Código Penal y de las fuerzas de orden público", "Garantías de que el cambio político iría acompañado de justicia social"]
    ]) +
    "<p>Conviene recordar dos ideas: fueron un <b>pacto de consenso</b> entre izquierda y derecha (algo que nunca había pasado en la historia de España contemporánea), y <b>bajaron la inflación</b> y facilitaron la confianza, aunque el paro siguió subiendo por la crisis internacional. Hubo críticas desde ambos lados: sectores sindicales los consideraron un sacrificio para los trabajadores, y sectores empresariales, un coste para las empresas.</p>" +
    "<h5>Cómo se elaboró la Constitución</h5>" +
    "<p>El Congreso encargó en agosto de 1977 un anteproyecto a una <b>ponencia de siete diputados</b>, los llamados «padres de la Constitución»: <b>Gabriel Cisneros, José Pedro Pérez-Llorca y Miguel Herrero de Miñón</b> (UCD), <b>Gregorio Peces-Barba</b> (PSOE), <b>Manuel Fraga</b> (AP), <b>Miquel Roca</b> (minoría catalana) y <b>Jordi Solé Tura</b> (PCE-PSUC). Trabajaron en buena parte en reuniones privadas, buscando acuerdos, y publicaron el borrador el 5 de enero de 1978. Luego pasó por la Comisión Constitucional, el pleno del Congreso, el Senado y una comisión mixta. El 31 de octubre de 1978, el texto se aprobó en las dos cámaras (en el Congreso: <b>325 votos a favor, 6 en contra y 14 abstenciones</b>), y el <b>6 de diciembre de 1978</b> se sometió a <b>referéndum</b>: participación ≈ 67 %, «sí» ≈ 88 %. El rey la sancionó el 27 de diciembre y se publicó en el BOE el <b>29 de diciembre de 1978</b>.</p>" +
    "<p>El ejemplo del <b>consenso</b> está en las cesiones: la izquierda aceptó la <b>monarquía</b> y la economía de mercado; la derecha aceptó un Estado <b>aconfesional</b>, el divorcio (que se legalizó en 1981) y un modelo de <b>autonomías</b>; los nacionalistas aceptaron la <b>unidad de España</b>. En el País Vasco, el PNV pidió la abstención y la participación fue más baja; en el resto, el apoyo fue mayoritario.</p>" +
    "<h5>Los principios, de un vistazo</h5>" +
    "<ul><li><b>Estado social y democrático de Derecho</b> (art. 1.1): valores superiores de libertad, justicia, igualdad y pluralismo político.</li>" +
    "<li><b>Soberanía nacional</b>: reside en el pueblo español (art. 1.2).</li>" +
    "<li><b>Monarquía parlamentaria</b>: el rey reina pero no gobierna (art. 1.3).</li>" +
    "<li><b>Unidad de la Nación y derecho a la autonomía</b> de nacionalidades y regiones (art. 2).</li>" +
    "<li><b>Derechos y libertades</b> (título I) y <b>división de poderes</b>. El resto se explica en la sección 8.</li></ul>";

  // ---------------------------------------------------------------- 5. Golpismo y consolidación
  secciones[4] =
    "<h5>Por qué hubo un golpe y por qué falló</h5>" +
    "<p>Entre 1978 y 1981 se juntaron cinco causas del malestar: el <b>terrorismo</b> (ETA mató a más de 200 personas en tres años, con 1980 como el año más mortífero, unas 90 víctimas), la <b>crisis económica</b>, el <b>desgaste de Suárez</b> (que dimitió el 29 de enero de 1981 por la falta de apoyo de su propio partido y de las críticas), la <b>incomodidad militar</b> con las autonomías y la legalización del PCE, y el recuerdo del franquismo en parte de la cúpula. Ya en noviembre de 1978 se había descubierto la <b>Operación Galaxia</b> (un plan con Tejero como protagonista; se castigó con penas muy leves).</p>" +
    "<ol><li><b>18:23 del 23 de febrero de 1981.</b> Durante la votación de investidura de Leopoldo Calvo-Sotelo, el teniente coronel <b>Antonio Tejero</b> irrumpió con unos 200 guardias civiles en el Congreso y retuvo a los diputados.</li>" +
    "<li><b>Valencia</b>: el capitán general Jaime Milans del Bosch sacó los tanques y declaró el estado de excepción. El general <b>Alfonso Armada</b> quería formar un «Gobierno de salvación» (la idea de un golpe «blando»).</li>" +
    "<li><b>La madrugada del 24 de febrero</b>: el rey, tras negarse a apoyar el golpe y hablar con los capitanes generales, apareció en televisión con uniforme de capitán general y ordenó mantener el orden constitucional.</li>" +
    "<li>Tejero se rindió a la mañana siguiente. Los principales golpistas fueron juzgados y condenados.</li></ol>" +
    "<p>Efecto: grandes <b>manifestaciones a favor de la Constitución</b> (la de Madrid, el 27 de febrero), mayor apoyo al rey y a la democracia, y el fin del golpismo como amenaza real. La etapa siguiente (UCD, Calvo-Sotelo, victoria del PSOE en octubre de 1982) se estudia en el tema 14.</p>";

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Cronología de la Transición, de un vistazo", html:
    "<p>Para la PAU conviene saber el <b>orden</b>. Estas son las fechas que más caen (los hechos de 1975 a 1982):</p>" +
    tabla(["Fecha", "Hecho", "Quién / qué"], [
      ["20 nov 1975", "Muere Franco", "Fin de la dictadura personal"],
      ["22 nov 1975", "Juan Carlos I es proclamado rey", "Ley de Sucesión de 1969"],
      ["3 mar 1976", "Sucesos de Vitoria (cinco muertos)", "Gobierno de Arias Navarro"],
      ["1 jul 1976", "Dimite Arias Navarro", "Falta de apoyos"],
      ["3 jul 1976", "Adolfo Suárez, presidente del Gobierno", "Propuesto por el rey"],
      ["18 nov 1976", "Las Cortes aprueban la Ley para la Reforma Política", "425 votos a favor"],
      ["15 dic 1976", "Referéndum de la Ley para la Reforma Política", "≈ 94 % de «sí»"],
      ["24 ene 1977", "Matanza de Atocha", "Extrema derecha"],
      ["9 abr 1977", "Legalización del PCE", "Santiago Carrillo"],
      ["15 jun 1977", "Elecciones generales", "Gana la UCD"],
      ["15 oct 1977", "Ley de Amnistía", "Cortes constituyentes"],
      ["23 oct 1977", "Regreso de Tarradellas a Cataluña", "Generalitat restablecida (29 sep)"],
      ["25 oct 1977", "Pactos de la Moncloa", "Consenso económico y político"],
      ["31 oct 1978", "Las Cortes aprueban la Constitución", "325 votos a favor en el Congreso"],
      ["6 dic 1978", "Referéndum constitucional", "≈ 88 % de «sí»"],
      ["29 dic 1978", "Entra en vigor la Constitución", "Publicación en el BOE"],
      ["1 mar 1979", "Elecciones generales", "Vuelve a ganar la UCD"],
      ["18 dic 1979", "Estatutos del País Vasco y de Cataluña", "Primeras autonomías"],
      ["23 feb 1981", "Intento de golpe de Estado", "Tejero y Milans del Bosch"],
      ["28 oct 1982", "Victoria del PSOE", "Primera alternancia"]
    ]) +
    "<p>Fíjate en el <b>ritmo</b>: el cambio político esencial se hizo en <b>dos años</b> (julio de 1976 a diciembre de 1978). Según el historiador, la Transición termina en 1978 (Constitución), 1979 (elecciones y Estatutos), 1981 (fracaso del golpe) o 1982 (alternancia con el PSOE). En un examen elige una y justifícala.</p>" +
    w("orden", "orden13") });

  nuevas.push({ h: "7. La Ley de Amnistía y la política del consenso", html:
    "<p>La <b>Ley de Amnistía (15 de octubre de 1977)</b> fue una de las primeras decisiones de las Cortes elegidas. Dejaba en libertad y borraba las condenas de los presos por <b>delitos de intencionalidad política</b> anteriores a la ley (y los presos de ETA); era una vieja reivindicación de la oposición («libertad, amnistía y Estatuto de autonomía»). Pero la ley también amparó a funcionarios y autoridades del franquismo por delitos cometidos <b>antes de la ley</b>. Eso hizo que la amnistía se viera como una forma de <b>reconciliación</b> (olvidar para construir la democracia) y, más tarde, como un obstáculo para investigar los crímenes del franquismo.</p>" +
    "<p>Un balance equilibrado distingue:</p>" +
    "<ul><li><b>Lo que se consiguió.</b> La democracia llegó sin guerra civil, sin ruptura violenta y con apoyo de casi todos los sectores; se evitó que la violencia política del pasado dominara el presente; la izquierda se integró en el sistema y la derecha aceptó la competencia democrática.</li>" +
    "<li><b>Lo que se critica.</b> Las víctimas de la Guerra Civil y del franquismo no tuvieron reconocimiento ni reparación durante décadas; los franquistas conservaron cargos y patrimonio; y se habló de un «pacto de silencio» (un acuerdo no escrito de no usar el pasado como arma política). Por eso, desde 2000, hay un debate público sobre la <b>memoria histórica</b> (Ley de Memoria Histórica de 2007; Ley de Memoria Democrática de 2022).</li>" +
    "<li><b>La postura de los historiadores.</b> Muchos subrayan que el consenso fue una <b>necesidad</b> en un país con el recuerdo de 1936 y con un ejército vigilante, y que la presión de la calle y del miedo al golpe empujó a la moderación; otros señalan que la sociedad pagó un precio por no depurar el aparato del régimen. Ambas lecturas se apoyan en hechos; tú elige y justifica.</li></ul>" +
    "<p>La <b>política del consenso</b> fue una idea aprendida de los errores de la II República, cuando cada bando quiso imponer su proyecto. En 1977-1978 los partidos prefirieron <b>ceder</b>: la izquierda en república y economía; la derecha en laicidad y autonomía; los nacionalistas en soberanía. Se aplicó a los Pactos de la Moncloa y, sobre todo, a la Constitución.</p>" });

  nuevas.push({ h: "8. La Constitución de 1978: principios, derechos y estructura", html:
    "<p>La Constitución es la <b>norma suprema</b>. Tiene un <b>Preámbulo</b>, un <b>Título Preliminar</b> (arts. 1-9) y <b>diez títulos</b> más, con <b>169 artículos</b> (más disposiciones adicionales, transitorias, derogatoria y final).</p>" +
    tabla(["Título", "Artículos", "Contenido"], [
      ["Preliminar", "1-9", "Principios: Estado de Derecho, soberanía, monarquía parlamentaria, unidad y autonomía, lenguas, bandera, partidos, Fuerzas Armadas"],
      ["I", "10-55", "Derechos y deberes fundamentales (igualdad, vida, libertades, sufragio, educación…) y garantías"],
      ["II", "56-65", "La Corona: el rey es jefe del Estado y simboliza su unidad; funciones simbólicas y arbitraje"],
      ["III", "66-96", "Las Cortes Generales (Congreso y Senado)"],
      ["IV y V", "97-116", "Gobierno y Administración; relaciones Gobierno–Cortes (investidura, moción de censura)"],
      ["VI", "117-127", "Poder Judicial: independencia de jueces y CGPJ"],
      ["VII", "128-136", "Economía y Hacienda: la riqueza al servicio del interés general; economía de mercado"],
      ["VIII", "137-158", "Organización territorial: municipios, provincias y Comunidades Autónomas"],
      ["IX", "159-165", "Tribunal Constitucional"],
      ["X", "166-169", "Reforma constitucional"]
    ]) +
    "<h5>Lo que más se pregunta</h5>" +
    "<ul><li><b>Monarquía parlamentaria</b>: el rey sanciona las leyes y propone candidato a presidente, pero sus actos los refrenda el Gobierno o el Congreso (art. 64): es un jefe del Estado <b>sin poder político propio</b>.</li>" +
    "<li><b>División de poderes</b>: legislativo (Cortes), ejecutivo (Gobierno, con un presidente investido por el Congreso) y judicial (jueces independientes).</li>" +
    "<li><b>Derechos</b>: igualdad ante la ley sin discriminación (art. 14), derecho a la vida y abolición de la pena de muerte, salvo la que puedan establecer las leyes penales militares en tiempo de guerra (art. 15), libertad ideológica y religiosa y <b>aconfesionalidad</b> («ninguna confesión tendrá carácter estatal», art. 16), libertad de expresión, reunión, asociación, sufragio, huelga, educación, y principios sociales como el derecho al trabajo y a la vivienda (de «principios rectores», con menos garantías).</li>" +
    "<li><b>Fuerzas Armadas</b> (art. 8): garantizan la soberanía y la integridad de España, y la defensa del ordenamiento constitucional (una de las ideas más discutidas en 1978).</li>" +
    "<li><b>Reforma</b>: art. 167 (mayoría de tres quintos de cada cámara, con referéndum si lo pide una décima parte de los parlamentarios) y art. 168 (procedimiento <b>agravado</b>, por ejemplo para el Título Preliminar: dos tercios, disolución de las Cortes, nuevas dos terceras partes y referéndum). La rigidez impide cambios a la ligera.</li></ul>" +
    "<p>Una <b>consecuencia importante</b>: por primera vez en la historia constitucional española, una Constitución <b>no fue impuesta por un bando</b>, y por eso ha durado más que ninguna otra (más de 45 años). Las constituciones de 1812, 1837, 1845, 1869, 1876 y 1931 habían sido de un partido o de una tendencia; la de 1978 buscó una «Constitución de todos».</p>" });

  nuevas.push({ h: "9. El Estado de las autonomías y las primeras autonomías", html:
    "<p>La cuestión territorial era uno de los problemas más graves: la dictadura había prohibido las lenguas y las instituciones propias, y Cataluña y el País Vasco (donde ETA tenía un apoyo social minoritario, pero el nacionalismo era fuerte) exigían un Estatuto de autonomía. La Constitución buscó una fórmula intermedia entre un Estado centralista y uno federal, el <b>Estado de las autonomías</b>.</p>" +
    "<ul><li><b>Preautonomías (1977-1978).</b> Antes de la Constitución el Gobierno de Suárez negoció con los líderes locales. El <b>29 de septiembre de 1977</b> se restableció la <b>Generalitat de Cataluña</b>, y el 23 de octubre regresó del exilio su presidente, <b>Josep Tarradellas</b>, con la frase «Ciutadans de Catalunya, ja sóc aquí». Siguió el <b>Consejo General Vasco</b> (diciembre de 1977-enero de 1978) y otros entes preautonómicos (Galicia, Valencia, Aragón, Canarias, Andalucía…).</li>" +
    "<li><b>La Constitución (título VIII).</b> El art. 2 afirma a la vez la <b>indisoluble unidad de la Nación española</b> y el derecho a la autonomía de las <b>nacionalidades y regiones</b>. Dos vías: la lenta (art. 143, para la mayoría) y la rápida (art. 151, para las comunidades con plebiscito favorable durante la República: Cataluña, País Vasco y Galicia; y Andalucía tras un referéndum). El art. 155 permite al Gobierno obligar a una comunidad a cumplir la ley, con aprobación del Senado.</li>" +
    "<li><b>Primeros Estatutos (1979).</b> Los Estatutos de <b>Guernica</b> (País Vasco) y de <b>Sau</b> (Cataluña) se votaron en referéndum el 25 de octubre de 1979 y se promulgaron el <b>18 de diciembre de 1979</b>.</li>" +
    "<li><b>Las lenguas</b>: el castellano es oficial en toda España, y las demás lenguas son oficiales en sus comunidades (art. 3).</li></ul>" +
    "<p>El proceso se extendió a las diecisiete comunidades en la década de 1980 y ocupa el tema 14. De momento, quédate con esto: la Constitución <b>no cerró</b> el modelo (no lista las comunidades), lo dejó abierto a que cada territorio lo iniciara, y por eso es un asunto debatido hasta hoy.</p>" });

  nuevas.push({ h: "10. Terrorismo y amenaza golpista", html:
    "<p>La democracia nació con violencia. Hay que distinguir <b>tres tipos</b>:</p>" +
    tabla(["Violencia", "Quién", "Objetivo", "Ejemplos"], [
      ["Terrorismo nacionalista", "ETA (fundada en 1959; asesinó a Carrero Blanco en 1973)", "La independencia del País Vasco; rechazo de la reforma", "1978-1980: los años más mortíferos (cerca de 90 muertos en 1980)"],
      ["Terrorismo de extrema izquierda", "GRAPO (desde 1975)", "Una revolución comunista; desestabilizar", "Secuestros de 1976 y 1977 (Oriol y Villaescusa)"],
      ["Violencia de extrema derecha", "Grupos ultras y bandas parapoliciales", "Provocar al ejército y frenar el cambio", "Atocha (1977), Montejurra (1976)"]
    ]) +
    "<p>El terrorismo tuvo <b>dos efectos opuestos</b>: por un lado, alimentó la amenaza golpista (algunos mandos querían «mano dura»); por otro, la reacción de la sociedad (manifestaciones multitudinarias contra los atentados) reforzó el consenso democrático. La amnistía excarceló a los presos de ETA, pero los atentados siguieron; sectores de ETA (ETA político-militar) dejaron las armas después, y ETA militar continuó hasta 2011.</p>" +
    "<p><b>Amenaza golpista.</b> Hubo un intento fallido de golpe en 1978 (Operación Galaxia) y el golpe real del 23-F de 1981 (sección 5). Dentro del ejército, muchos mandos aceptaron la democracia por <b>disciplina</b> y por lealtad al rey, aunque no por convicción. La clave fue que ninguna autoridad importante apoyó a los golpistas y que el rey, como jefe supremo de las Fuerzas Armadas, se puso del lado de la Constitución.</p>" });

  nuevas.push({ h: "11. Hechos e interpretaciones: ¿reforma, ruptura o ruptura pactada?", html:
    "<p>La PAU suele pedir <b>hechos</b>; pero si tienes que opinar, razona con datos. Comparamos las tres vías:</p>" +
    tabla(["", "Reforma (Suárez, Fernández-Miranda)", "Ruptura (oposición en 1975-76)", "Ruptura pactada (lo que sucedió)"], [
      ["Cómo se cambia", "Desde la legalidad franquista, con sus instituciones", "Gobierno provisional que derriba el régimen", "Negociando la reforma con la oposición"],
      ["Instrumento", "Ley para la Reforma Política", "Cortes constituyentes provisionales", "Ley de Reforma + legalización del PCE + elecciones + amnistía"],
      ["Riesgo", "Que el cambio fuera limitado y controlado", "Violencia y reacción del ejército", "Cesiones simbólicas (monarquía, amnistía)"],
      ["Resultado", "Aceptado por las Cortes franquistas", "No se pudo imponer (la oposición no tenía fuerza para ello)", "Constitución de 1978"]
    ]) +
    "<p><b>Valoraciones.</b> Hay dos grandes interpretaciones, y ambas tienen argumentos:</p>" +
    "<ul><li><b>Modelo de transición pacífica y pactada.</b> Se pasó de la dictadura a la democracia sin guerra y con instituciones sólidas; se citó incluso como ejemplo para otros países. El peso de 1936 llevó a los políticos a ceder.</li>" +
    "<li><b>Transición con limitaciones.</b> Se hizo bajo la amenaza del ejército y de la violencia, con pocas reparaciones a las víctimas del franquismo; y algunos creen que se consolidó una élite política que no cuestionó el pasado. Desde la historiografía actual se subraya también el <b>papel de la sociedad</b> (huelgas, movimientos vecinales, manifestaciones) como motor del cambio, y no solo el de los líderes.</li></ul>" +
    ojo("Cuidado con las frases «hechas». La Transición no fue «un regalo del rey» ni «cosa solo de la oposición»: la hicieron juntos reformistas del régimen, oposición y presión social. Y tampoco fue «inevitable»: pudo haber fracasado (Atocha, 23-F).") });

  nuevas.push({ h: "12. Comentario resuelto: los artículos 1, 2 y 3 de la Constitución", html:
    "<p>Pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>. Texto oficial (Constitución española, 27 de diciembre de 1978, Título Preliminar):</p>" +
    "<blockquote class='cita-fil'><em>«<b>Artículo 1.</b> 1. España se constituye en un Estado social y democrático de Derecho, que propugna como valores superiores de su ordenamiento jurídico la libertad, la justicia, la igualdad y el pluralismo político. 2. La soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado. 3. La forma política del Estado español es la Monarquía parlamentaria.</em><br>" +
    "<em><b>Artículo 2.</b> La Constitución se fundamenta en la indisoluble unidad de la Nación española, patria común e indivisible de todos los españoles, y reconoce y garantiza el derecho a la autonomía de las nacionalidades y regiones que la integran y la solidaridad entre todas ellas.</em><br>" +
    "<em><b>Artículo 3.</b> 1. El castellano es la lengua española oficial del Estado. Todos los españoles tienen el deber de conocerla y el derecho a usarla. 2. Las demás lenguas españolas serán también oficiales en las respectivas Comunidades Autónomas de acuerdo con sus Estatutos. 3. La riqueza de las distintas modalidades lingüísticas de España es un patrimonio cultural que será objeto de especial respeto y protección.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico-político</b>, público y normativo: los tres primeros artículos de la Constitución de 1978, aprobada por las Cortes (31 de octubre) y por el pueblo en referéndum (6 de diciembre) y publicada el 29 de diciembre de 1978. Autor colectivo: las Cortes constituyentes y los ciudadanos. Destinatarios: todos los españoles y los poderes públicos. Finalidad: fijar los principios básicos del nuevo Estado.</li>" +
    "<li><b>2. Contexto.</b> Final de la Transición: tras la muerte de Franco (1975), la Ley para la Reforma Política (1976), las elecciones de 1977 y los Pactos de la Moncloa, los partidos redactaron una Constitución por <b>consenso</b>, con la monarquía como forma de Estado, en plena crisis económica y con terrorismo.</li>" +
    "<li><b>3. Ideas.</b> (a) <b>Art. 1</b>: Estado <b>social y democrático de Derecho</b> con cuatro valores superiores (libertad, justicia, igualdad, pluralismo político); la <b>soberanía nacional reside en el pueblo</b>, frente a la soberanía del jefe del Estado del franquismo; la forma política es la <b>monarquía parlamentaria</b>. (b) <b>Art. 2</b>: <b>unidad de la Nación</b> y, a la vez, <b>derecho a la autonomía</b> de «nacionalidades y regiones», con solidaridad entre ellas. (c) <b>Art. 3</b>: el castellano es oficial en todo el Estado y las demás lenguas lo son en sus comunidades; las lenguas son un patrimonio cultural.</li>" +
    "<li><b>4. Relación con el tema.</b> Resume el pacto de 1978: la <b>democracia</b> sustituye a la dictadura (art. 1); el <b>Estado de las autonomías</b> responde a la cuestión territorial y a las reivindicaciones de Cataluña y el País Vasco (art. 2); y se reconoce la <b>pluralidad lingüística</b> prohibida en el franquismo (art. 3). La monarquía fue aceptada por la izquierda como parte del consenso.</li>" +
    "<li><b>5. Conclusión.</b> Los tres artículos condensan los principios del régimen democrático: soberanía popular, monarquía parlamentaria y autonomía dentro de la unidad. Su equilibrio entre unidad y autonomía sigue siendo uno de los grandes debates políticos.</li></ol>" +
    ojo("Errores típicos: (1) decir que la soberanía reside en el rey (reside en el pueblo); (2) confundir «Estado social y democrático de Derecho» con «Estado federal» (la Constitución no usa esa palabra); (3) decir que el castellano es la única lengua oficial; (4) fechar la Constitución en 1977.") });

  nuevas.push({ h: "13. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en esquema. Estructura: <b>introducción → desarrollo → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. El camino a la democracia (1975-1977)", "Respuesta modelo:", [
      "<b>Punto de partida.</b> Muerte de Franco (20-11-1975), Juan Carlos I rey (22-11-1975), Gobierno inmovilista de Arias Navarro.",
      "<b>Cambio.</b> Suárez (3-7-1976); Ley para la Reforma Política (18-11-1976) y referéndum (15-12-1976).",
      "<b>Legalizaciones y elecciones.</b> PCE (9-4-1977); elecciones del 15-6-1977 (UCD, PSOE).",
      "<b>Conclusión.</b> «De la ley a la ley»: reforma pactada con la oposición."
    ]) +
    ejemplo("Pregunta 2. Los Pactos de la Moncloa y el consenso", "Respuesta modelo:", [
      "<b>Contexto.</b> Inflación superior al 25 % y paro.",
      "<b>Contenido.</b> Acuerdo económico (moderación salarial, política monetaria restrictiva, reforma fiscal) y político (libertades).",
      "<b>Firmantes.</b> Gobierno de la UCD, PSOE, PCE, AP, nacionalistas, con el apoyo de los sindicatos.",
      "<b>Conclusión.</b> Primer gran pacto de la democracia; modelo de consenso."
    ]) +
    ejemplo("Pregunta 3. La Constitución de 1978", "Respuesta modelo:", [
      "<b>Elaboración.</b> Ponencia de siete «padres»; consenso; Cortes (31-10-1978) y referéndum (6-12-1978).",
      "<b>Principios.</b> Estado social y democrático de Derecho, soberanía nacional, monarquía parlamentaria, derechos, división de poderes y Estado de las autonomías.",
      "<b>Estructura.</b> Preámbulo, Título Preliminar y diez títulos; 169 artículos.",
      "<b>Conclusión.</b> La primera Constitución de consenso, la más duradera."
    ]) +
    ejemplo("Pregunta 4. Amenazas a la democracia: terrorismo y golpismo", "Respuesta modelo:", [
      "<b>Terrorismo.</b> ETA, GRAPO y extrema derecha.",
      "<b>Golpismo.</b> Operación Galaxia (1978); 23-F (1981): Tejero, Milans del Bosch.",
      "<b>Fracaso.</b> Mensaje del rey; apoyo de la sociedad y de los partidos.",
      "<b>Conclusión.</b> Consolidación de la democracia."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz13") + w("quiz", "errores") + w("tarjetas", "tarjetas13") });

  B.parte.hesp13a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
