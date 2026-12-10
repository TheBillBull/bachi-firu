/* ============================================================
   Historia de España · ampliaciones · Tema 11: La Dictadura franquista: política y represión (1939-1975)
   (parte A: teoría. Parte B, historia_esp_t11b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)
   La economía y la sociedad del franquismo son del tema 12: aquí solo aparecen como contexto breve.

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Naturaleza del régimen y bases de apoyo (familias políticas) → tabla de familias y sección de interpretaciones.
   2. Leyes Fundamentales (qué dice cada una y en qué año) → tabla ordenada, orden cronológico y emparejar.
   3. Etapas del régimen (fascistización, nacionalcatolicismo, tecnócratas, tardofranquismo) → tabla comparativa.
   4. Represión (leyes, cifras con cautela, cárceles, exilio, maquis, TOP) → sección con hechos frente a estimaciones.
   5. Política exterior (II Guerra Mundial, aislamiento, 1953, ONU 1955, descolonización) → secuencia + línea del tiempo interactiva hesp11_linea.
   6. Oposición interior y exterior (monárquicos, PCE, PSOE, CC. OO., universidad, Iglesia, ETA, Múnich 1962) → tabla de la oposición.
   7. Apertura limitada de los 60 (Ley de Prensa, LOE) y por qué no fue democratización → contraste en tabla.
   8. Final del régimen (sucesión, Carrero, Arias Navarro, 1975) → cronología fina y relación con la Transición.
   9. Hechos frente a interpretaciones (¿fascismo?, ¿autoritarismo?, víctimas) → sección de método.
   10. Comentario de texto: Ley de Sucesión (1947) y Fuero de los Españoles → comentario resuelto paso a paso.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t11/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Consolidación, apoyos y Leyes Fundamentales
  secciones[0] =
    "<h5>Un poder personal, sin límites ni plazos</h5>" +
    "<p>Con el último parte de guerra (1 de abril de 1939) empezó oficialmente la dictadura, pero Franco ya era desde octubre de 1936 Generalísimo y Jefe del Estado en la zona sublevada y, desde el 30 de enero de 1938, también Jefe del Gobierno. Las leyes le dieron el título de <b>Caudillo</b> y la facultad de dictar normas sin pasar por ninguna cámara: la ley de 1938 y la de <b>8 de agosto de 1939</b> le reconocían el poder de aprobar leyes y decretos directamente, y, como él mismo repetía, solo <i>respondía ante Dios y ante la Historia</i>. Ahí está la clave: no había separación de poderes, ni elecciones libres, ni partidos, ni libertad de prensa. Franco era a la vez jefe del Estado, del Gobierno, del partido único y de las Fuerzas Armadas.</p>" +
    "<p>Eso no significa que el régimen fuera una pieza sin matices. Franco gobernó como un <b>árbitro</b> entre grupos con intereses distintos: les daba cargos, los enfrentaba y los sustituía cuando convenía, y así evitaba que ninguno se hiciera con todo el poder. Se llama a este grupo de apoyos las <b>«familias» del régimen</b>.</p>" +
    tabla(["Familia", "Qué quería", "Peso en el régimen"], [
      ["<b>Falange</b> (FET y de las JONS, el «Movimiento»)", "Estado fuerte, sindicato único («vertical»), idea de imperio y movilización de la juventud", "Muy fuerte en los primeros años (Serrano Suñer); controla el partido, los sindicatos, la prensa y la Sección Femenina. Pierde peso desde 1945"],
      ["<b>Católicos</b> (Iglesia y Asociación Católica Nacional de Propagandistas)", "Una sociedad cristiana: educación, moral y matrimonio bajo control eclesiástico", "Dominan la política desde 1945 (Martín Artajo, ministro de Asuntos Exteriores) y la educación; el Concordato de 1953 les da un lugar privilegiado"],
      ["<b>Monárquicos</b>", "Restaurar la monarquía; unos con Don Juan (heredero de Alfonso XIII) y otros con Franco", "Franco les promete la monarquía pero sin fecha. La Ley de Sucesión (1947) y la designación de Juan Carlos (1969) resuelven el asunto a su manera"],
      ["<b>Carlistas y tradicionalistas</b>", "Monarquía tradicional y foral, religión y orden", "Aportaron los requetés a la guerra; en 1937 se fusionan con Falange, pero siempre fueron una minoría molesta"],
      ["<b>Ejército</b>", "Orden público, unidad de España y respeto a su papel", "Garante último del régimen: ministros militares, jurisdicción militar y Capitanes Generales con gran poder"],
      ["<b>Tecnócratas</b> (muchos vinculados al Opus Dei)", "Modernizar la economía sin abrir la política", "Entran en 1957 (López Rodó, Navarro Rubio, Ullastres) y dominan los años 60; los apoya Carrero Blanco"]
    ]) +
    "<p>Además de las familias hubo apoyos sociales: propietarios agrarios, buena parte de la burguesía industrial y financiera, muchos pequeños propietarios y gente que, tras la guerra, prefería el orden a la incertidumbre. Y, no hay que olvidarlo, muchos otros aceptaron el régimen por <b>miedo</b> o por necesidad (conservar el trabajo, evitar problemas). En los años 60 aparece también un apoyo por <b>desarrollo</b>: el nivel de vida mejora y se asocia a «la paz».</p>" +
    "<h5>Cuatro etapas</h5>" +
    "<p>Para ordenarte, divide el régimen en cuatro momentos (la tabla completa está en la sección 7): <b>1939-1945</b>, años de fascistización, autarquía y simpatía hacia el Eje; <b>1945-1957</b>, aislamiento, nacionalcatolicismo y salida del aislamiento; <b>1957-1969</b>, los tecnócratas y el desarrollo, con una apertura limitada; y <b>1969-1975</b>, crisis y tardofranquismo.</p>" +
    ojo("«Dictadura» y «régimen» no se explican solo por Franco: se sostiene en <b>apoyos</b> (familias, Ejército, Iglesia) y en <b>represión</b>. Si en el examen solo dices «Franco mandaba», te falta la mitad de la respuesta.") +
    "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");

  // ---------------------------------------------------------------- 2. Política exterior
  secciones[1] =
    "<h5>La II Guerra Mundial: del apoyo al Eje a la neutralidad</h5>" +
    "<p>El franquismo debía mucho a Alemania e Italia, y en 1939 se acercó a ellas: en marzo de 1939 se adhirió al <b>Pacto Antikomintern</b>. Pero España estaba arruinada y no podía entrar en una guerra. Al estallar la contienda, en septiembre de 1939, Franco declaró la <b>neutralidad</b>. Cuando Alemania parecía ganar, el 12 de junio de 1940 la cambió por la <b>no beligerancia</b>: una postura que no era neutral, pues favorecía al Eje, pero sin entrar en combate. España ocupó Tánger (junio de 1940) y facilitó apoyo a submarinos alemanes.</p>" +
    "<p>El momento clave fue la <b>entrevista de Hendaya</b> entre Franco y Hitler (23 de octubre de 1940). Franco pidió a cambio de entrar en la guerra Gibraltar, Orán y territorios en África, además de alimentos y armas; Hitler no quiso ceder y no hubo acuerdo. Es un dato que a veces se usa para decir que Franco «salvó» a España, pero en realidad pesó la debilidad española y la ambición de sus peticiones. En julio de 1941 España envió la <b>División Azul</b> (unos 45.000 voluntarios a lo largo de la guerra, bajo mando alemán) a combatir contra la URSS, un gesto simbólico: el régimen no entraba en la guerra, pero participaba en la cruzada anticomunista. Cuando el Eje empezó a perder, en octubre de 1943 Franco volvió a la <b>neutralidad</b> y retiró la División Azul.</p>" +
    "<h5>1945-1950: el aislamiento</h5>" +
    "<p>Con la victoria aliada (1945) el régimen quedó solo. Los aliados no olvidaban su cercanía al Eje: en la conferencia de Potsdam (verano de 1945) se vetó el ingreso de España en la ONU. Franco reaccionó con una <b>operación de imagen</b>: aprobó el Fuero de los Españoles (julio de 1945), nombró a un católico, Martín Artajo, ministro de Exteriores y habló de «democracia orgánica». La <b>declaración tripartita</b> de Estados Unidos, Reino Unido y Francia (4 de marzo de 1946) condenó el régimen y la Asamblea General de la ONU recomendó el 12 de diciembre de 1946 la retirada de los embajadores. España quedó excluida del <b>Plan Marshall</b> (1947) y de los organismos internacionales. Los años 40 fueron de hambre y racionamiento (mira el tema 12), agravados por ese cerco. El régimen se presentó como víctima de una «conspiración judeomasónica y comunista» e hizo del aislamiento una bandera. Solo la <b>Argentina de Perón</b> (trigo y créditos), algunos países árabes y otros regímenes hispanoamericanos mantuvieron lazos.</p>" +
    "<h5>1950-1955: la salida del aislamiento</h5>" +
    "<p>La <b>Guerra Fría</b> cambió el panorama: tras la guerra de Corea (1950) a Estados Unidos le interesaba tener un aliado anticomunista en el sur de Europa. El 4 de noviembre de 1950 la ONU revocó la condena de 1946 y los embajadores volvieron. La normalización se firmó en 1953:</p>" +
    "<ul><li><b>Concordato con la Santa Sede</b> (27 de agosto de 1953): reconoce a la católica como religión oficial, da privilegios a la Iglesia (enseñanza, exenciones, matrimonio canónico) y concede a Franco el derecho de presentación de obispos.</li>" +
    "<li><b>Pactos de Madrid con Estados Unidos</b> (26 de septiembre de 1953): bases militares norteamericanas en Torrejón, Zaragoza, Morón y Rota, a cambio de ayuda económica y militar. Se renovaron después, en 1963 y 1970.</li>" +
    "<li><b>Ingreso en la ONU</b> (14 de diciembre de 1955), dentro de un paquete de admisiones. Fue una victoria diplomática, aunque el régimen siguió sin entrar en la OTAN ni en la Comunidad Europea.</li></ul>" +
    "<h5>1956-1975: descolonización y Europa</h5>" +
    "<p>El Protectorado de Marruecos terminó en 1956; después, España cedió Ifni (1969), concedió la independencia a <b>Guinea Ecuatorial</b> (1968) y se mantuvo en el Sáhara hasta 1975. En 1962 el Gobierno pidió la asociación a la Comunidad Económica Europea, pero la respuesta fue negativa: sin democracia no había entrada. Solo se logró un <b>Acuerdo Preferencial</b> comercial (1970). En lo que sí hubo sintonía fue en lo económico, con las visitas de turistas y los créditos. La política exterior fue una de las cartas con las que el régimen se mantuvo, y con ella se explica por qué Franco aceptó un «cambio de piel» sin cambiar de naturaleza.</p>" +
    ojo("Cuidado con la secuencia: <b>neutralidad</b> (1939) → <b>no beligerancia</b> (1940) → <b>neutralidad</b> otra vez (1943). Y con las fechas de 1953: el Concordato es de agosto y los Pactos de Madrid de septiembre.");

  // ---------------------------------------------------------------- 3. Represión
  secciones[2] =
    "<h5>Una dictadura que se pensó como «victoria», no como reconciliación</h5>" +
    "<p>Terminada la guerra, el régimen no buscó reconciliar, sino <b>castigar a los vencidos y asegurar el control</b>. Franco repetía que había que «redimir» a los «rojos» por el trabajo o el castigo. La represión fue sistemática, organizada desde el Estado, y se apoyó en una legislación específica:</p>" +
    tabla(["Medida", "Fecha", "Qué hacía"], [
      ["Ley de Responsabilidades Políticas", "9 de febrero de 1939", "Castigaba, con efecto retroactivo desde octubre de 1934, a quienes hubieran apoyado al Frente Popular: multas, pérdida de bienes, inhabilitación"],
      ["Ley de Represión de la Masonería y el Comunismo", "1 de marzo de 1940", "Perseguía la pertenencia a la masonería y al comunismo, con penas de prisión"],
      ["Consejos de guerra sumarísimos", "1939 en adelante", "La justicia militar juzgaba a civiles con pocas garantías: acusaciones de «adhesión a la rebelión» y condenas a muerte"],
      ["Depuración de funcionarios y maestros", "1939 en adelante", "Miles de empleados públicos fueron expulsados o sancionados; en la enseñanza se prohibió lo laico"],
      ["Redención de penas por el trabajo", "1938-1939", "Los presos reducían condena trabajando en obras públicas o en el Valle de los Caídos (inaugurado en 1959)"],
      ["Ley de Seguridad del Estado", "1941", "Ampliaba el castigo de la oposición política"],
      ["Tribunal de Orden Público (TOP)", "2 de diciembre de 1963", "Tribunal civil para delitos políticos, que sustituyó a la jurisdicción militar en muchos casos, pero siguió condenando por actividades sindicales y de oposición"]
    ]) +
    "<p>Los instrumentos fueron: los <b>consejos de guerra</b>, las <b>cárceles y campos de concentración</b> (donde llegó a haber unos 270.000 presos en 1940, según cifras oficiales), los <b>batallones de trabajadores</b>, la depuración y el <b>miedo</b> (denuncias, delaciones, control vecinal). El fusilamiento del presidente de la Generalitat, <b>Lluís Companys</b> (15 de octubre de 1940), entregado por la Gestapo, fue un símbolo de esta política. Se reprimió también la <b>cultura</b>: se prohibieron las lenguas distintas del castellano en el ámbito público (catalán, gallego y euskera), se quemaron libros y se impuso la <b>censura previa</b> (Ley de Prensa de 1938).</p>" +
    "<h5>¿Cuántas víctimas? Lo que se sabe y lo que se discute</h5>" +
    "<p>Es un dato histórico que hubo decenas de miles de ejecuciones tras la guerra. Las <b>cifras exactas</b> se discuten, porque muchos registros desaparecieron o eran incompletos: se suelen manejar estimaciones de en torno a <b>50.000 fusilados</b> por sentencia entre 1939 y los años 40, a lo que se suman muertos en cárceles por hambre y enfermedad. Unos 15.000 republicanos españoles fueron deportados a campos nazis (cerca de 9.000 murieron en Mauthausen y otros). Sobre el total de víctimas de toda la dictadura hay estimaciones muy diversas; por eso conviene escribir «según las estimaciones…», no una cifra cerrada.</p>" +
    "<h5>Exilio y maquis</h5>" +
    "<p>Unas <b>450.000 personas</b> huyeron en 1939 (ver tema 10): intelectuales, políticos, obreros y militares, hacia Francia, México, la URSS, Argentina y otros destinos. El Gobierno republicano continuó en el exilio (México, después París). El <b>maquis</b> fue la resistencia armada en las montañas: guerrilleros, a menudo con apoyo del PCE. Su momento álgido fue la <b>invasión del Valle de Arán</b> (octubre de 1944), que fracasó porque no hubo levantamiento popular. Tras la derrota y el cambio de estrategia del PCE (hacia 1948) quedaron grupos aislados; entre los últimos guerrilleros urbanos estuvo <b>Quico Sabaté</b>, muerto en 1960.</p>" +
    "<h5>Una represión que cambia de forma</h5>" +
    "<p>Con el tiempo el terror de la posguerra dejó paso a una represión más selectiva: control de la prensa, estados de excepción (1956, 1962, 1969), tribunales militares para delitos políticos (como el consejo de guerra que condenó a muerte al dirigente comunista <b>Julián Grimau</b>, fusilado el 20 de abril de 1963) y la actuación de la policía política. En 1970 la Ley de Peligrosidad y Rehabilitación Social sustituyó a la de Vagos y Maleantes y se aplicó también a homosexuales y a otros colectivos. En el tardofranquismo la represión volvió a endurecerse contra ETA, el movimiento obrero y la oposición (apartados 5 y 9).</p>" +
    ojo("Distingue: <b>Responsabilidades Políticas</b> (1939; castiga a quien apoyó a la República) y <b>Represión de la Masonería y el Comunismo</b> (1940; castiga la pertenencia a esas organizaciones). Las dos son de los primeros años y se confunden mucho.");

  // ---------------------------------------------------------------- 4. Apertura limitada de los años 60
  secciones[3] =
    "<h5>El contexto: los tecnócratas y el desarrollo</h5>" +
    "<p>El 25 de febrero de 1957 Franco formó un Gobierno con ministros <b>tecnócratas</b> (muchos del Opus Dei) tras los sucesos universitarios de 1956 y la inflación. Su proyecto era modernizar la economía sin tocar la política. Con el <b>Plan de Estabilización (1959)</b> comenzó el crecimiento (tema 12). Era un modelo sencillo: <i>prosperidad a cambio de obediencia</i>. Se cumplía en parte porque la emigración, el turismo y la industria mejoraban la vida, pero las reformas políticas fueron escasas.</p>" +
    "<h5>Qué cambió y qué no</h5>" +
    tabla(["Medida", "Qué supuso", "Por qué es limitada"], [
      ["Ley de Convenios Colectivos (24 de abril de 1958)", "Permitía negociar salarios entre empresarios y trabajadores en cada empresa", "Dentro del sindicato vertical; sin derecho de huelga ni sindicatos libres"],
      ["Ley de Principios del Movimiento Nacional (17 de mayo de 1958)", "Fijó los principios «permanentes e inalterables» del régimen", "Definía una monarquía «tradicional, católica, social y representativa» sin partidos"],
      ["Ley de Prensa e Imprenta (18 de marzo de 1966)", "Impulsada por Fraga: suprimió la censura previa", "Seguía habiendo secuestro de publicaciones y sanciones; la autocensura persistió"],
      ["Ley de Libertad Religiosa (1967)", "Reconocimiento limitado de otros cultos", "El catolicismo seguía siendo religión oficial"],
      ["Ley Orgánica del Estado (referéndum del 14 de diciembre de 1966; promulgada el 10 de enero de 1967)", "Separó la Jefatura del Estado y la Presidencia del Gobierno y creó un esquema institucional estable", "Franco conservaba todos los poderes; el referéndum se hizo sin libertad de campaña; solo unos procuradores se elegían por «tercio familiar»"]
    ]) +
    "<p>El resultado fue un <b>«aperturismo» de fachada</b>: lo suficiente para dar imagen de normalidad, pero sin libertad de asociación, partidos, elecciones libres ni separación de poderes. Por eso se habla de apertura <b>limitada</b>: el régimen cambió de forma, no de naturaleza. Es una idea muy repetida en la PAU.</p>" +
    "<h5>Cómo aparece la oposición en esta etapa</h5>" +
    "<p>La modernización creó lo que el régimen no quería: una sociedad que pedía más libertad. Aparecieron <b>Comisiones Obreras (CC. OO.)</b>, nacidas hacia 1957-1962 como comisiones de trabajadores elegidas en las empresas y, desde las elecciones sindicales de 1966, usadas para ganar puestos en el sindicato oficial; el <b>movimiento estudiantil</b> (sucesos de 1956, Caputxinada de 1966); los católicos críticos tras el Concilio Vaticano II (1962-1965); los nacionalismos catalán y vasco; y <b>ETA</b>, fundada el 31 de julio de 1959, que primero fue una organización nacionalista y desde 1968 comenzó a cometer atentados. Los detalles y la comparación están en la sección 9.</p>";

  // ---------------------------------------------------------------- 5. El final
  secciones[4] =
    "<h5>1969-1975: un régimen que envejece</h5>" +
    "<p>Todo se mezcló en esos años: Franco envejecía (tenía ya más de 75 años), la sociedad había cambiado y el régimen se dividió en dos grupos: los <b>aperturistas</b> (reformistas, como Fraga) y los <b>inmovilistas</b> o «búnker» (Girón, buena parte del Ejército), que querían mantenerlo todo igual. La crisis económica de 1973 y el cambio de regímenes vecinos (la Revolución de los Claveles en Portugal, abril de 1974) aumentaron las tensiones.</p>" +
    "<h5>Cronología fina</h5>" +
    tabla(["Fecha", "Hecho"], [
      ["24 de enero de 1969", "Estado de excepción tras las protestas estudiantiles y obreras (muerte del estudiante Enrique Ruano)"],
      ["22 de julio de 1969", "Las Cortes aceptan a <b>Juan Carlos de Borbón</b> como sucesor «a título de rey», saltándose a su padre, Don Juan"],
      ["Agosto-octubre de 1969", "Escándalo <b>Matesa</b> y Gobierno «monocolor», con mayoría de tecnócratas del Opus Dei"],
      ["3 de diciembre de 1970", "<b>Proceso de Burgos</b>: consejo de guerra contra miembros de ETA; las penas de muerte se conmutan el 30 de diciembre por la presión internacional"],
      ["8 de junio de 1973", "Carrero Blanco, presidente del Gobierno (por primera vez Franco cede ese cargo)"],
      ["20 de diciembre de 1973", "ETA asesina a <b>Carrero Blanco</b> en Madrid (Operación Ogro)"],
      ["12 de febrero de 1974", "Discurso de <b>Arias Navarro</b>: el llamado «espíritu del 12 de febrero» promete una apertura"],
      ["2 de marzo de 1974", "Ejecución a garrote vil de <b>Salvador Puig Antich</b> (anarquista catalán)"],
      ["Julio de 1974", "Primera enfermedad grave de Franco; Juan Carlos es jefe del Estado interino durante unas semanas. Nace en París la <b>Junta Democrática</b> (30 de julio)"],
      ["Octubre de 1974", "Congreso del PSOE en Suresnes: Felipe González, secretario general"],
      ["Diciembre de 1974", "El Estatuto de Asociaciones Políticas permite agrupaciones dentro del Movimiento, con muy poco alcance"],
      ["27 de septiembre de 1975", "Cinco ejecuciones (tres del FRAP y dos de ETA) pese a las protestas de Europa"],
      ["6 de noviembre de 1975", "<b>Marcha Verde</b> marroquí sobre el Sáhara; el 14 de noviembre, Acuerdos de Madrid"],
      ["20 de noviembre de 1975", "Muere <b>Franco</b>"]
    ]) +
    "<p>El <b>asesinato de Carrero Blanco</b> (20 de diciembre de 1973) fue un golpe duro: era el hombre en quien Franco había confiado para continuar el régimen. El nuevo presidente, <b>Arias Navarro</b>, intentó una apertura con el discurso del 12 de febrero de 1974 pero fue incapaz de cumplirla: el «búnker» lo frenaba y la oposición pedía más. En los últimos meses la represión se endureció (decreto-ley antiterrorista de agosto de 1975, fusilamientos de septiembre), lo que provocó protestas, retirada de embajadores y una imagen exterior pésima.</p>" +
    "<p>En octubre de 1975 Franco cayó gravemente enfermo; Juan Carlos asumió interinamente la Jefatura del Estado (30 de octubre). Entretanto, Marruecos organizó la <b>Marcha Verde</b> y España negoció la salida del Sáhara. Franco murió el <b>20 de noviembre de 1975</b>, más de 36 años después de acabar la guerra, y dos días después las Cortes proclamaron rey a <b>Juan Carlos I</b> (22 de noviembre). La incógnita era si el régimen podría continuar. La respuesta, en el tema 13.</p>" +
    ojo("El orden de 1969 a 1975 cae en los exámenes: Juan Carlos sucesor (1969) → Carrero presidente (1973) → asesinato de Carrero (diciembre de 1973) → Arias Navarro (1974) → Franco muere (1975). Y no confundas: la designación de Juan Carlos no lo convirtió en rey; fue rey solo después de la muerte de Franco.");

  var nuevas = [];

  // ---------------------------------------------------------------- nuevas
  nuevas.push({ h: "6. Las Leyes Fundamentales: una «Constitución» por piezas", html:
    "<p>El franquismo nunca aprobó una constitución. En su lugar fue dictando <b>Leyes Fundamentales</b> (siete al final, entre 1938 y 1967) que ordenaban el poder sin limitarlo. Cada una responde a un momento: las de los años 30-40 miran al fascismo; las de los 40 buscan una imagen católica y monárquica; las de los 50-60 intentan «institucionalizar» el régimen para después de Franco.</p>" +
    tabla(["Ley fundamental", "Fecha", "Qué establece"], [
      ["<b>Fuero del Trabajo</b>", "9 de marzo de 1938", "Inspirado en la Carta del Lavoro italiana: el trabajo es un deber, no reconoce la huelga y define al sindicato único y vertical (empresarios y obreros juntos, bajo control del Estado)"],
      ["<b>Ley Constitutiva de las Cortes</b>", "17 de julio de 1942", "Crea unas Cortes de «procuradores» designados (ministros, Consejo Nacional, representantes de sindicatos y municipios): no son elegidas, solo aconsejan; Franco lo aprueba todo"],
      ["<b>Fuero de los Españoles</b>", "17 de julio de 1945", "Declaración de derechos y deberes, pero sin garantías: la libertad de expresión (art. 12) y los derechos solo existen si no atentan a «los principios fundamentales del Estado» (art. 33)"],
      ["<b>Ley del Referéndum Nacional</b>", "22 de octubre de 1945", "Permite consultar a los españoles sobre leyes importantes; Franco decide cuándo y cómo se hace"],
      ["<b>Ley de Sucesión en la Jefatura del Estado</b>", "26 de julio de 1947 (referéndum del 6 de julio)", "España es un «Estado católico, social y representativo» constituido en Reino, pero Franco es Jefe del Estado vitalicio y elige al sucesor «a título de Rey o de Regente»"],
      ["<b>Principios del Movimiento Nacional</b>", "17 de mayo de 1958", "Resume la doctrina: unidad de España, catolicismo, monarquía tradicional, representación por familia, municipio y sindicato; son «permanentes e inalterables»"],
      ["<b>Ley Orgánica del Estado</b>", "Referéndum del 14 de diciembre de 1966; promulgada el 10 de enero de 1967", "Ordena todas las instituciones: separa Jefe del Estado y Presidente del Gobierno, crea el Consejo del Reino; confirma las Cortes orgánicas"]
    ]) +
    "<p>Aunque en la Ley de Sucesión (1947) aparezca la monarquía, no era una monarquía como la de Alfonso XIII, sino un instrumento de continuidad. Por eso se la llama «monarquía del 18 de julio» o «instaurada, no restaurada»: Franco elegía al rey y éste debía jurar los principios del Movimiento (lo hizo Juan Carlos en 1969). Con Don Juan, el heredero de la línea dinástica, el régimen mantuvo una relación tensa: en 1945 publicó el <b>Manifiesto de Lausana</b> pidiendo a Franco que se retirara y en 1948, en la <b>entrevista del Azor</b>, Franco consiguió que Juan Carlos fuera educado en España.</p>" +
    "<h5>Cómo se organizaba el poder en la práctica</h5>" +
    "<ul><li><b>Jefe del Estado:</b> Franco, con poder legislativo, ejecutivo y de nombramiento de casi todos los cargos.</li>" +
    "<li><b>Gobierno:</b> ministros nombrados y cesados por él. Hasta 1973 el presidente del Gobierno era el propio Franco.</li>" +
    "<li><b>Cortes:</b> sin partidos, con procuradores por designación, por razón del cargo o elegidos por «tercios» (familia, municipio y sindicato). No controlaban al Gobierno.</li>" +
    "<li><b>Consejo Nacional del Movimiento y Consejo del Reino:</b> órganos de consulta; el segundo participaba en la sucesión.</li>" +
    "<li><b>Organización Sindical:</b> el sindicato vertical, obligatorio, que integraba a obreros y patronos.</li></ul>" +
    "<p>La teoría oficial hablaba de <b>«democracia orgánica»</b>: la participación no pasaría por los partidos, sino por la familia, el municipio y el sindicato. En la práctica no había pluralismo ni posibilidad de cambiar al Gobierno por las urnas.</p>" +
    w("orden", "orden11") });

  nuevas.push({ h: "7. Las cuatro etapas del régimen, comparadas", html:
    "<p>Para responder cualquier pregunta de «evolución del franquismo» te sirve esta tabla. Sigue siendo la misma dictadura, pero cambian los grupos que mandan, el modelo económico y la política exterior.</p>" +
    tabla(["", "1939-1945", "1945-1957", "1957-1969", "1969-1975"], [
      ["Nombre habitual", "Fascistización y autarquía", "Nacionalcatolicismo y aislamiento", "Tecnócratas y desarrollo", "Tardofranquismo"],
      ["Quién manda", "Falange y Ejército (Serrano Suñer)", "Católicos (Martín Artajo) y Ejército", "Tecnócratas, Carrero Blanco", "Carrero Blanco, luego Arias Navarro; «búnker»"],
      ["Rasgos políticos", "Partido único, simbología fascista, represión máxima", "Imagen católica; Fuero, Referéndum y Sucesión", "Principios del Movimiento, Ley de Prensa y LOE", "Crisis de sucesión, estados de excepción, endurecimiento"],
      ["Exterior", "Simpatía al Eje; neutralidad y no beligerancia", "Aislamiento; Pactos y ONU en 1950-55", "Turismo, EE. UU., intento de acercarse a Europa", "Descolonización; Marcha Verde"],
      ["Contexto económico (tema 12)", "Autarquía, racionamiento", "Autarquía hasta 1951 y crisis de 1956", "Estabilización (1959) y crecimiento", "Crisis de 1973"],
      ["Oposición", "Maquis y exilio", "Huelgas, monárquicos", "CC. OO., estudiantes, ETA", "Junta Democrática, PSOE, atentados"]
    ]) +
    "<p>Dos ideas para tu conclusión: (1) el régimen <b>se adaptó</b> al contexto internacional (de aliado del Eje a aliado de EE. UU.) sin cambiar su esencia; (2) a medida que la sociedad cambiaba, el régimen se quedó sin capacidad de reformarse a sí mismo, por eso la sucesión se convirtió en el problema central.</p>" +
    "<h5>Cultura y sociedad: el nacionalcatolicismo</h5>" +
    "<p>El régimen quiso moldear también la vida cotidiana. Rasgos del <b>nacionalcatolicismo</b>: la Iglesia controlaba la enseñanza y la moral pública (matrimonio canónico, religión obligatoria en las aulas); la <b>Sección Femenina</b> de Falange educaba a las mujeres en el modelo de madres y esposas, con tutela del marido (fue un retroceso respecto a la Segunda República); la <b>censura</b> filtraba libros, cine y prensa; el cine y el <b>NO-DO</b> (noticiario obligatorio) difundían la imagen oficial; y las lenguas distintas del castellano quedaron relegadas. Los símbolos —el yugo y las flechas, el «Caudillo por la gracia de Dios» en las monedas, el himno, el Valle de los Caídos— mantenían viva la memoria de los vencedores, sin lugar para la de los vencidos.</p>" });

  nuevas.push({ h: "8. Cómo se defendió el régimen: instituciones, policía y miedo", html:
    "<p>Para entender por qué duró tanto, hay que unir tres cosas: <b>apoyos</b> (sección 1), <b>represión</b> (sección 3) y <b>adaptación</b> (sección 7). Resumen para el examen:</p>" +
    "<ul><li><b>Control del orden público:</b> la Guardia Civil, la Policía Armada, la Brigada Político-Social y, hasta 1963, los tribunales militares para delitos políticos.</li>" +
    "<li><b>Control de la información:</b> censura, prensa del Movimiento, un solo sindicato, Radio Nacional y, desde 1956, la televisión pública (TVE).</li>" +
    "<li><b>Legitimación:</b> primero la «Cruzada» y la victoria; después la «paz» y el desarrollo (los «25 años de paz», 1964); y, por último, la monarquía como solución de continuidad.</li></ul>" +
    "<p>Una consecuencia importante: casi no hubo oposición organizada dentro de España hasta los años 50-60, y la que existió estuvo duramente perseguida. Cuando por fin crece, lo hace desde el trabajo (huelgas), la universidad y las parroquias, es decir, desde espacios que el propio desarrollo había creado.</p>" });

  nuevas.push({ h: "9. La oposición al franquismo", html:
    "<p>No hubo una oposición única: fue un conjunto de grupos con objetivos distintos. Ordénala por <b>quién</b> y <b>desde dónde</b>.</p>" +
    tabla(["Oposición", "Quién", "Qué hizo"], [
      ["<b>Exterior (exilio)</b>", "Gobierno republicano en el exilio, PSOE, CNT, PCE", "Esperaron en los años 40 que las democracias derrocaran a Franco; no ocurrió. Lucha desde fuera (propaganda, ayuda a los presos)"],
      ["<b>Guerrilla (maquis)</b>", "Guerrilleros, apoyados por el PCE", "Resistencia armada en montaña entre 1944 y los primeros 50; derrotada por la Guardia Civil y el aislamiento"],
      ["<b>Monárquicos</b>", "Don Juan de Borbón y sus partidarios", "Manifiesto de Lausana (19 de marzo de 1945); entrevista con Franco en el Azor (25 de agosto de 1948). Buscaban una monarquía distinta"],
      ["<b>Movimiento obrero</b>", "CC. OO., UGT, USO, CNT", "Huelgas de 1947 (Vizcaya), 1951 (Barcelona), 1962 (Asturias); a partir de 1958 se negocian convenios y de ahí surgen las <b>Comisiones Obreras</b> (Marcelino Camacho)"],
      ["<b>Universidad</b>", "Estudiantes y profesores", "Sucesos de febrero de 1956 en Madrid; Sindicato Democrático de Estudiantes (1966); estados de excepción de 1969"],
      ["<b>Político de interior</b>", "Democristianos (Ruiz-Giménez, <i>Cuadernos para el Diálogo</i>), socialistas, comunistas", "Reunión de Múnich (5-8 de junio de 1962): opositores de dentro y de fuera piden democracia como condición para entrar en Europa; el régimen la llamó «contubernio» y desterró a varios participantes"],
      ["<b>Iglesia</b>", "Sectores del clero y laicos (HOAC, JOC)", "Tras el Concilio Vaticano II (1962-1965), parte de la Iglesia se distancia del régimen; asamblea de obispos y sacerdotes de 1971"],
      ["<b>Nacionalismos</b>", "Catalanes y vascos; <b>ETA</b>", "Defensa de las lenguas y culturas; ETA, fundada el 31 de julio de 1959, comenzó con atentados en 1968 y se convirtió en el problema principal del tardofranquismo (Proceso de Burgos, 1970; Carrero Blanco, 1973)"]
    ]) +
    "<p>La oposición fue más fuerte en los años 60 y 70, pero tuvo un problema: estaba <b>dividida</b> y sus partidos eran ilegales. Solo al final, en 1974-1975, se unió: la <b>Junta Democrática</b> (julio de 1974, de orientación comunista) y la <b>Plataforma de Convergencia Democrática</b> (junio de 1975, con los socialistas). Ambas se fusionaron más tarde en la Coordinación Democrática (la «Platajunta», 1976), tema 13.</p>" +
    ojo("La reunión de Múnich fue de 1962 y tuvo lugar en <b>Múnich</b> (Alemania) durante el IV Congreso del Movimiento Europeo; no la confundas con el Pacto de Múnich de 1938 (la cesión a Hitler de los Sudetes).") +
    w("clasificar", "oposicion") });

  nuevas.push({ h: "10. Hechos e interpretaciones: cómo hablar del franquismo", html:
    "<p>Un tema de dictadura exige rigor. En la PAU se valora que separes <b>hechos</b> (comprobables) de <b>interpretaciones</b> (debatidas), y que uses vocabulario neutro.</p>" +
    tabla(["Hechos (no se discuten)", "Interpretaciones (se discuten)"], [
      ["Franco concentró todos los poderes entre 1936 y 1975; no hubo partidos ni elecciones libres", "Si el régimen fue <b>fascista</b>, <b>autoritario</b> (con pluralismo limitado) o una <b>dictadura militar personal</b>; y si cambió de naturaleza con el tiempo"],
      ["Tras 1939 hubo decenas de miles de ejecuciones, presos y exiliados", "La cifra exacta, y cuánta responsabilidad directa tuvo Franco"],
      ["El régimen superó el aislamiento por el contexto de la Guerra Fría y los acuerdos de 1953", "Si fue una victoria de Franco o una cesión al interés estadounidense"],
      ["Entre 1957 y 1973 la economía creció mucho (tema 12)", "Si el desarrollo fue obra del régimen o llegó <i>a pesar de</i> él, gracias al contexto europeo"],
      ["Franco designó a Juan Carlos sucesor en 1969", "Si el régimen podía haber continuado «atado y bien atado», o si su caída era inevitable"]
    ]) +
    "<h5>¿Fascismo, autoritarismo, dictadura personal?</h5>" +
    "<ul><li>Los que hablan de <b>fascismo</b> subrayan el partido único, la simbología, la militarización de la sociedad y la influencia de Alemania e Italia en los años 40.</li>" +
    "<li>Los que prefieren <b>régimen autoritario</b> (la tesis clásica de Juan Linz) destacan que no hubo una ideología única ni movilización de masas permanente, y que había un «pluralismo limitado» de familias.</li>" +
    "<li>Otros insisten en que fue sobre todo una <b>dictadura militar y personal</b>, en la que Franco decidía y el Ejército aseguraba el poder.</li></ul>" +
    "<p>Los tres son posibles y no se excluyen del todo. Un buen examen reconoce que el régimen <b>cambió de rostro</b> (más fascista en 1939-45, más católico y tecnocrático después) y que <b>nunca dejó de ser una dictadura</b>. Evita términos valorativos como «cruzada» o «régimen opresor» como si fueran hechos.</p>" });

  nuevas.push({ h: "11. Comentario de fuente resuelto: la Ley de Sucesión (1947)", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Ley de Sucesión en la Jefatura del Estado, 26 de julio de 1947; <b>fragmento adaptado</b> de los artículos 1, 2 y 6, resumido con […]):<br><em>«España, como unidad política, es un Estado católico, social y representativo que, de acuerdo con su tradición, se declara constituido en Reino. […] La Jefatura del Estado corresponde al Caudillo de España y de la Cruzada, Generalísimo de los Ejércitos, don Francisco Franco Bahamonde. […] En cualquier momento podrá el Jefe del Estado proponer a las Cortes la persona que estime deba ser llamada en su día a sucederle, a título de Rey o de Regente.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico-político</b> (una Ley Fundamental), de carácter público y normativo. Autor: el régimen franquista, a través de las Cortes y de Franco; fue aprobada en referéndum el 6 de julio de 1947 y promulgada el 26. Destinatarios: los españoles y las instituciones del Estado. Finalidad: definir la forma del Estado y regular la sucesión.</li>" +
    "<li><b>2. Contexto.</b> Tras la derrota del Eje (1945) y la condena de la ONU (1946), el régimen buscaba una imagen menos fascista y más católica y monárquica. Don Juan de Borbón (Manifiesto de Lausana, 1945) pedía la restauración; Franco responde con una monarquía bajo su control.</li>" +
    "<li><b>3. Ideas.</b> (a) España es un <b>Estado católico, social y representativo</b> constituido en <b>Reino</b>, pero sin rey: se declara reino, no se nombra un monarca. (b) La Jefatura del Estado es <b>vitalicia</b> y corresponde a Franco, el «Caudillo». (c) Franco puede <b>proponer a su sucesor</b> «a título de Rey o de Regente» y las Cortes lo aceptan: la sucesión depende de su voluntad. (d) Se define por tanto un régimen que, sin dejar de ser una dictadura personal, se presenta como monarquía.</li>" +
    "<li><b>4. Relación con el tema.</b> Es una de las Leyes Fundamentales (junto al Fuero de los Españoles, 1945, y el Referéndum, 1945). Prepara el camino de 1969, cuando Franco designa a Juan Carlos, y de la Ley Orgánica del Estado (1966-1967), que completa el esquema institucional. Muestra la estrategia del régimen: cambiar la forma para conservar el fondo.</li>" +
    "<li><b>5. Conclusión.</b> Una ley que quiso dar al régimen una imagen de continuidad y un futuro más allá de Franco, pero que dejaba todo el poder en sus manos. Fue la base jurídica de la sucesión en 1975; su historia posterior, con el rey y la Transición, muestra que lo previsto («atado y bien atado») no era lo que ocurriría.</li></ol>" +
    ojo("Errores típicos: (1) decir que la Ley de Sucesión «restauró la monarquía»: no la restauró, la <b>instauró</b> bajo el mando de Franco, y hasta 1969 no se nombra al sucesor; (2) olvidar el referéndum de 1947; (3) confundirla con la Ley Orgánica del Estado; (4) dar opiniones en vez de explicar el texto.") +
    "<p><b>Y si el documento es otro.</b> Con el <b>Fuero de los Españoles</b> (1945; <b>fragmento adaptado</b>: «Los españoles podrán expresar libremente sus ideas mientras no atenten a los principios fundamentales del Estado»; «El ejercicio de los derechos que se reconocen en este Fuero no podrá atentar a la unidad espiritual, nacional y social de España»): texto jurídico que declara derechos pero los limita por los principios del régimen, en la etapa de la imagen católica de 1945. Con una <b>fotografía o cartel</b> (por ejemplo, la manifestación de la plaza de Oriente del 1 de octubre de 1975): describe lo que se ve, quién lo organiza y con qué fin, y relaciónalo con las ejecuciones de septiembre y la agonía del régimen. Con una <b>gráfica</b> (por ejemplo, el número de presos): lee los ejes, la tendencia y su causa. Con un <b>mapa</b> (el maquis, las bases de EE. UU.): localiza y explica su significado político.</p>" +
    w("clasificar", "leyes") });

  nuevas.push({ h: "12. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Estructura: <b>introducción → desarrollo → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. Naturaleza y apoyos del régimen", "Respuesta modelo:", [
      "<b>Introducción.</b> Franco concentró todos los poderes (Jefe del Estado y del Gobierno, Generalísimo y jefe del partido único) desde 1938-1939, sin separación de poderes.",
      "<b>Apoyos.</b> Ejército, Iglesia (nacionalcatolicismo), Falange (el Movimiento), monárquicos, carlistas y, desde 1957, tecnócratas; más sectores sociales conservadores.",
      "<b>Instrumentos.</b> Leyes Fundamentales (Fuero del Trabajo, Cortes, Fuero de los Españoles, Sucesión, Principios, LOE), censura y represión.",
      "<b>Conclusión.</b> Una dictadura personal que se adaptó a los tiempos sin cambiar su naturaleza."
    ]) +
    ejemplo("Pregunta 2. La represión y la oposición", "Respuesta modelo:", [
      "<b>Represión.</b> Responsabilidades Políticas (1939), Masonería y Comunismo (1940), consejos de guerra, cárceles, depuraciones, exilio; después, TOP (1963) y estados de excepción.",
      "<b>Oposición.</b> Exilio y maquis (años 40); monárquicos; movimiento obrero (CC. OO.), universidad, Iglesia y nacionalismos en los 60; ETA y Junta Democrática en el tardofranquismo.",
      "<b>Conclusión.</b> La oposición creció con la modernización, pero estuvo dividida y perseguida hasta 1975."
    ]) +
    ejemplo("Pregunta 3. Política exterior", "Respuesta modelo:", [
      "<b>II Guerra Mundial.</b> Neutralidad (1939), no beligerancia (1940), Hendaya (octubre de 1940), División Azul (1941) y vuelta a la neutralidad (1943).",
      "<b>Aislamiento.</b> Condena de la ONU (1946) y Plan Marshall vedado; salida por la Guerra Fría.",
      "<b>Normalización.</b> Concordato (1953), Pactos de Madrid (1953) e ingreso en la ONU (1955).",
      "<b>Conclusión.</b> El régimen sobrevivió porque supo ser útil a EE. UU. frente al comunismo."
    ]) +
    ejemplo("Pregunta 4. El final del franquismo", "Respuesta modelo:", [
      "<b>Sucesión.</b> Ley de Sucesión (1947) y designación de Juan Carlos en 1969.",
      "<b>Crisis.</b> Proceso de Burgos (1970), asesinato de Carrero Blanco (1973), «espíritu del 12 de febrero» (1974) y su fracaso, últimas ejecuciones (1975), Marcha Verde.",
      "<b>Final.</b> Muerte de Franco el 20 de noviembre de 1975 y proclamación de Juan Carlos I.",
      "<b>Conclusión.</b> La incógnita de si el régimen continuaría o se abriría a la democracia quedó abierta para el tema 13."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz11") + w("hesp11_linea") + w("quiz", "errores") + w("tarjetas", "tarjetas11") });

  B.parte.hesp11a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
