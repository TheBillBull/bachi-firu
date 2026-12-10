/* ============================================================
   Historia de España · ampliaciones · Tema 7: La Restauración borbónica (1874-1902)
   Refuerzo (parte B: teoría ampliada). La parte C (historia_esp_t07c.js) trae la ficha de un vistazo, el resumen,
   las actividades, los ejercicios, la lámina y la fusión con el registro de historia_esp_t07.js.

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Constitución de 1876 y soberanía compartida (frente a 1845 y 1869) → ya estaba; se añade la comparación de etapas (sección 13).
   2. Turnismo y caciquismo: qué decía la ley y qué pasaba → ya estaba; se añade la tabla conservadores/liberales y las reformas del Parlamento largo.
   3. El sufragio universal masculino de 1890 no democratizó nada → sección 7.
   4. Oposición al sistema (republicanos, carlistas, obreros, nacionalismos) → sección 9 con tabla de siete fuerzas.
   5. Bases de Manresa, PNV y regionalismo gallego, bien distinguidos → sección 9.
   6. De Zanjón al Grito de Baire y la guerra de 1895-1898 paso a paso (Weyler, autonomía, Maine, Cavite, Santiago) → sección 10.
   7. Tratado de París y sus consecuencias → sección 10 y tabla de lámina.
   8. Regeneracionismo frente a Generación del 98 → sección 11.
   9. Comentario de fuente resuelto (Manifiesto de Sandhurst) → sección 12.
   10. Cómo se pregunta en la PAU y cómo se responde → sección 14.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t7/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- ampliaciones al final de las secciones originales
  secciones[0] =
    "<h5>Las piezas del sistema de Cánovas</h5>" +
    "<p>Cánovas no quería «inventar» una Constitución nueva, sino reconocer lo que él llamaba la <b>constitución interna</b> de España: el <b>Rey</b> y las <b>Cortes</b> juntos, como poder soberano, por encima de los partidos. Con esa idea el sistema se apoyó en cuatro piezas:</p>" +
    tabla(["Pieza", "Qué hacía", "Fecha o dato"], [
      ["La Corona", "Árbitro entre los partidos: nombra y cesa gobiernos", "Alfonso XII (1875-1885)"],
      ["La Constitución", "Marco flexible, aceptable para conservadores y liberales", "30 de junio de 1876"],
      ["Dos partidos dinásticos", "Se turnan en el poder sin atacar al régimen", "Conservador (Cánovas) y Liberal (Sagasta)"],
      ["El Ejército, fuera de la política", "Los militares obedecen al poder civil; se acaban los pronunciamientos", "El de Sagunto (1874) es el último pronunciamiento triunfante del siglo XIX"]
    ]) +
    "<p>Esta última pieza es muy importante: desde 1814 los generales habían hecho y deshecho gobiernos. Cánovas <b>retiró al Ejército de la política</b> a cambio de respeto y de presupuesto, y el sistema funcionó mientras los militares aceptaron ese papel. La clave para el tema 9 es que, cuando el Ejército deje de aceptarlo (Juntas de Defensa, 1917; golpe de 1923), el sistema se acaba.</p>" +
    "<h5>Los primeros años: pacificar el país</h5>" +
    "<p>Alfonso XII llegó a España en enero de 1875 y se presentó como <b>«el rey pacificador»</b>. Tenía dos guerras abiertas: la <b>tercera guerra carlista</b>, que terminó en febrero de 1876 con la derrota de Carlos VII, y la <b>guerra de los Diez Años</b> en Cuba, cerrada con la <b>Paz de Zanjón</b> (1878) por el general Martínez Campos. Tras la guerra carlista, una ley de <b>21 de julio de 1876</b> abolió los fueros vascos y navarros (el servicio militar y los impuestos pasaron a ser como en el resto de España), aunque en 1878 se creó el <b>concierto económico</b>, que permitió a las diputaciones vascas recaudar los impuestos. Con el país en paz, Cánovas pudo gobernar sin generales en la calle.</p>";

  secciones[2] =
    "<h5>Conservadores y liberales: ¿en qué se diferenciaban?</h5>" +
    "<p>Los dos partidos eran de notables, no de militantes de masas, y sus diferencias eran de <b>matiz</b>. Aun así, es útil saber qué defendía cada uno cuando pregunten por ellos:</p>" +
    tabla(["", "Partido Conservador (Cánovas)", "Partido Liberal (Sagasta)"], [
      ["Líder", "Antonio Cánovas del Castillo", "Práxedes Mateo Sagasta"],
      ["Base social", "Grandes propietarios, Iglesia, alta burguesía", "Burguesía, profesiones liberales, clases medias urbanas"],
      ["Ideas", "Orden, propiedad y monarquía fuerte; proteccionismo", "Ampliar libertades y reformar «desde arriba»"],
      ["Obras destacadas", "Constitución de 1876; arancel proteccionista de 1891", "Ley de Asociaciones (1887), Jurado (1888), Código Civil (1889), sufragio universal masculino (1890)"],
      ["Sobre la Iglesia", "Defensa de la confesionalidad", "Más tolerante, sin romper con ella"]
    ]) +
    "<p>Fíjate en que los liberales no destruyeron nada de lo anterior: ampliaron derechos sin tocar el reparto del poder. En cada cambio de partido gobernaba el que no había hecho las elecciones, y por eso se llama <b>turno pacífico</b>.</p>" +
    "<h5>El Parlamento largo (1885-1890): la «hora liberal»</h5>" +
    "<p>Tras el Pacto del Pardo, Sagasta gobernó casi cinco años seguidos, un <b>«gobierno largo»</b> que aprovechó para aprobar las reformas que los liberales llevaban años pidiendo. Recuérdalas con un criterio: libertades (Asociaciones 1887, Jurado 1888), derecho (Código Civil 1889) y política (sufragio universal masculino 1890). La <b>ley de 26 de junio de 1890</b> reconoció el voto a los varones mayores de 25 años: se pasó de un sufragio muy restringido (censitario desde la ley electoral de 1878) a uno universal, pero solo masculino. Las mujeres no votarían hasta 1933.</p>";

  secciones[3] =
    "<h5>Dónde funcionaba el caciquismo y dónde no</h5>" +
    "<p>El caciquismo era más fuerte en el <b>campo</b>, donde el elector dependía del propietario, del usurero o del alcalde: Castilla, Andalucía, Galicia, Levante rural. En las <b>grandes ciudades</b> (Madrid, Barcelona, Valencia, Bilbao) era más difícil controlar el voto de una población más numerosa, alfabetizada y organizada: allí los republicanos, y más tarde los socialistas y los nacionalistas, consiguieron algunos escaños. Por eso el sistema parecía estable mirando el mapa rural y frágil mirando el urbano; y por eso la crisis del tema 9 empieza en las ciudades.</p>" +
    "<p>En el campo, además, el fraude no hacía falta siempre: la <b>apatía</b> (muchos ni votaban) permitía tener escaños sin gastar un solo voto: bastaba con que los electores incómodos no se molestaran en acudir.</p>";

  // ---------------------------------------------------------------- secciones nuevas
  var nuevas = [];

  nuevas.push({ h: "7. La Corona, el Ejército y la regencia: tres etapas dentro de la Restauración", html:
    "<p>Entre 1874 y 1902 conviene distinguir <b>tres etapas</b>, porque la PAU a veces pide «una etapa» y no todo el periodo:</p>" +
    tabla(["Etapa", "Fechas", "Qué la define"], [
      ["1. Construcción del sistema", "1874-1885", "Reinado de Alfonso XII: Sagunto, Constitución de 1876, fin de las guerras carlista y de Cuba (Zanjón), primer turno (1881)"],
      ["2. Regencia y consolidación", "1885-1898", "María Cristina de Habsburgo-Lorena, regente; Pacto del Pardo; Parlamento largo; sufragio universal masculino (1890); movimiento obrero y nacionalismos"],
      ["3. Crisis y desastre", "1895-1902", "Guerra de Cuba, Tratado de París (1898), regeneracionismo; Costa (1901); Alfonso XIII jura la Constitución (1902)"]
    ]) +
    "<p>Las etapas se solapan unos años (1895-1898) porque la guerra de Cuba sucede durante la regencia. Lo que debes recordar es el esquema: <b>se construye</b> bajo Alfonso XII, <b>se mantiene</b> bajo la regencia y <b>se resquebraja</b> con el 98.</p>" +
    "<h5>La regencia de María Cristina (1885-1902)</h5>" +
    "<p>Alfonso XII murió el <b>25 de noviembre de 1885</b>, con 27 años, de tuberculosis. Estaba embarazada su segunda esposa, <b>María Cristina de Habsburgo-Lorena</b>, y el hijo póstumo, <b>Alfonso XIII</b>, nació el 17 de mayo de 1886: fue rey desde su nacimiento. Su madre ejerció la <b>regencia</b> hasta el 17 de mayo de 1902, cuando el joven rey cumplió 16 años y juró la Constitución.</p>" +
    "<p>La regente fue discreta y prudente: respetó el turno, no tocó el sistema y sostuvo al Ejército. Pero su reinado puso a prueba al sistema en tres momentos: <b>1885</b> (el Pacto del Pardo, que evitó una crisis dinástica), <b>1897</b> (el asesinato de Cánovas) y <b>1898</b> (el Desastre). Los tres los sobrevivió el sistema, aunque cada vez con menos prestigio.</p>" });

  nuevas.push({ h: "8. Economía y sociedad en la Restauración", html:
    "<p>El sistema político duró porque se apoyaba en una sociedad y una economía todavía muy <b>agrarias</b>. La población rondaba los 18,6 millones en 1900 y la mayor parte vivía del campo. Piensa en cuatro rasgos:</p>" +
    "<ol><li><b>Agricultura.</b> Dominaba el trigo castellano, protegido con aranceles. En la década de 1880 llegó a Europa cereal barato de Estados Unidos y Rusia: la <b>crisis agraria finisecular</b> hundió los precios, y la <b>filoxera</b>, plaga de la vid detectada en España en 1878, arruinó los viñedos de Málaga y otras zonas. Una parte del campesinado emigró a América y a las ciudades.</li>" +
    "<li><b>Industria.</b> Se concentró en dos focos: la <b>industria textil catalana</b> y la <b>siderurgia vasca</b>, apoyada en la exportación de hierro de las minas de Vizcaya (sobre todo a Gran Bretaña). Las dos exigían protección frente a la competencia extranjera.</li>" +
    "<li><b>Proteccionismo.</b> El <b>arancel de 1891</b>, del Gobierno de Cánovas, defendió al mismo tiempo el trigo castellano, el textil catalán y el hierro vasco. Frenó la competencia, pero encareció los productos y retrasó la modernización. Es la base económica del bipartidismo: ambas élites querían lo mismo.</li>" +
    "<li><b>Sociedad.</b> Una oligarquía de grandes propietarios, burguesía e Iglesia en la cima; clases medias aún pequeñas; y una gran masa de jornaleros, campesinos y obreros, con altas tasas de analfabetismo y condiciones de vida duras. De esa masa saldrán el movimiento obrero y buena parte de la oposición.</li></ol>" +
    ojo("el «desastre» del 98 <b>no</b> arruinó la economía: tras la pérdida de las colonias volvieron capitales de Cuba y Filipinas, que se invirtieron en bancos e industria (Banco de Bilbao, eléctricas, minería). Por eso se dice que el 98 fue más una crisis moral y política que económica.") });

  nuevas.push({ h: "9. La oposición al sistema, fuerza por fuerza", html:
    "<p>El turnismo dejó fuera a quienes no eran notables. Lo que debes saber de cada fuerza, con una fecha para fijarlo:</p>" +
    tabla(["Fuerza", "Quién y cuándo", "Qué pedía o qué hizo"], [
      ["Republicanos", "Castelar (posibilista), Ruiz Zorrilla (progresista), Pi y Margall (federal), Salmerón", "Una República; divididos, apenas tuvieron escaños por el fraude"],
      ["Carlistas", "Carlos VII, derrotado en 1876", "Monarquía tradicional y católica; fuertes en Navarra y el País Vasco, aceptan el sistema con el tiempo"],
      ["Socialistas", "PSOE (1879, Pablo Iglesias); UGT (1888)", "Mejoras obreras por la vía política y sindical; primer 1 de Mayo en 1890"],
      ["Anarquistas", "Federación de Trabajadores de la Región Española (1881)", "Revolución social sin Estado; sindicalismo y también atentados (Liceo 1893, Cánovas 1897)"],
      ["Catalanismo", "Valentí Almirall, Centre Català (1882); Bases de Manresa (1892)", "Autonomía política y oficialidad del catalán"],
      ["Nacionalismo vasco", "Sabino Arana; PNV (1895)", "Defensa de la identidad vasca, católica y tradicional, con un discurso excluyente"],
      ["Regionalismo gallego", "Rosalía de Castro, <em>Cantares gallegos</em> (1863); Alfredo Brañas, <em>El regionalismo</em> (1889)", "Defensa de la lengua y la cultura; apenas movimiento político de masas"]
    ]) +
    "<h5>Tres confusiones que se pagan caro</h5>" +
    "<ul><li><b>Bases de Manresa (1892)</b> = programa político de <b>Cataluña</b> (de la Unió Catalanista); <b>PNV (1895)</b> = País Vasco. No las cruces.</li>" +
    "<li><b>PSOE (1879)</b> es el partido; <b>UGT (1888)</b> es el sindicato. Los dos nacen con Pablo Iglesias y son de inspiración marxista; el anarquismo es otra corriente, enfrentada a ellos.</li>" +
    "<li>Las <b>Bases de Manresa</b> reclamaban una amplia autonomía, que incluía <b>cortes catalanas</b>, el catalán como lengua oficial y los cargos públicos solo para catalanes; no pedían la independencia.</li></ul>" +
    "<h5>El anarquismo y la «propaganda por el hecho»</h5>" +
    "<p>Una parte del anarquismo europeo defendió la «propaganda por el hecho»: atentados individuales contra autoridades y burgueses. En España hubo la bomba en el <b>Liceo de Barcelona (1893)</b>, la del <b>Corpus (1896)</b>, a la que el Gobierno respondió con los <b>procesos de Montjuïc</b> (detenciones masivas y torturas), y el asesinato de Cánovas (1897) por Angiolillo, que decía vengar a los condenados de Montjuïc. La represión no acabó con el anarquismo: lo extendió y lo radicalizó. Lo que sigue en el tema 9 (CNT, pistolerismo) viene de aquí.</p>" });

  nuevas.push({ h: "10. La guerra de Cuba y el desastre, paso a paso", html:
    "<p>En la sección 5 está el relato general. Aquí va el detalle que suele pedirse, ordenado:</p>" +
    tabla(["Fecha", "Hecho"], [
      ["1878", "Paz de Zanjón: fin de la guerra de los Diez Años (1868-1878), con promesas de reformas que no se cumplen"],
      ["1886", "Abolición definitiva de la esclavitud en Cuba"],
      ["1892", "José Martí crea el Partido Revolucionario Cubano"],
      ["24 de febrero de 1895", "Grito de Baire: comienza la insurrección"],
      ["19 de mayo de 1895", "Muere Martí en Dos Ríos"],
      ["1896", "Weyler, capitán general, aplica la «reconcentración» de campesinos; en Filipinas, ejecución de José Rizal (30 de diciembre)"],
      ["8 de agosto de 1897", "Asesinato de Cánovas"],
      ["Noviembre de 1897", "Sagasta concede la autonomía a Cuba y Puerto Rico, demasiado tarde"],
      ["15 de febrero de 1898", "Explosión del <em>Maine</em> en La Habana"],
      ["Abril de 1898", "Estados Unidos declara la guerra a España"],
      ["1 de mayo de 1898", "Derrota de Montojo en Cavite (Filipinas)"],
      ["3 de julio de 1898", "Derrota de Cervera en Santiago de Cuba"],
      ["10 de diciembre de 1898", "Tratado de París"]
    ]) +
    "<h5>Por qué se perdió la guerra</h5>" +
    "<ul><li><b>Guerra en dos frentes</b> (Cuba y Filipinas), a miles de kilómetros de la Península.</li>" +
    "<li><b>Desgaste previo</b>: unos 200.000 soldados enviados a Cuba, muchos reclutas pobres (los ricos podían pagar la «redención» para no ir), y muchas bajas por enfermedades tropicales.</li>" +
    "<li><b>Superioridad naval</b> de Estados Unidos: la flota española era anticuada y mal abastecida.</li>" +
    "<li><b>Falta de reformas a tiempo</b>: la autonomía de 1897 llegó cuando los insurrectos ya pedían la independencia.</li></ul>" +
    "<p>Por el Tratado de París, además de renunciar a Cuba y ceder Puerto Rico, Guam y Filipinas (por esta, EE. UU. pagó 20 millones de dólares), España quedaba sin imperio colonial. El hecho político es que <b>ningún partido dejó el sistema</b>: se hizo cargo del desastre el mismo bipartidismo que lo había provocado, y los militares culparon a los políticos. Esa herida (un Ejército resentido con el poder civil) es una causa lejana del golpe de 1923.</p>" });

  nuevas.push({ h: "11. Regeneracionismo y Generación del 98: no son lo mismo", html:
    "<p>Tras 1898 hubo una oleada de crítica a la España oficial. Dos corrientes con objetivos distintos:</p>" +
    tabla(["", "Regeneracionismo", "Generación del 98"], [
      ["Quiénes", "Joaquín Costa, Lucas Mallada, Macías Picavea, Silvela", "Unamuno, Azorín, Baroja, Antonio Machado, Valle-Inclán, Maeztu; precedente: Ganivet"],
      ["Campo", "Político y social: reformas concretas", "Literario y de pensamiento: el «problema de España»"],
      ["Idea clave", "Europeizar España y acabar con la oligarquía y el caciquismo", "España como paisaje y como alma; la decadencia"],
      ["Obras y frases", "<em>Los males de la patria</em> (Mallada, 1890); <em>Oligarquía y caciquismo</em> (Costa, 1901); «escuela y despensa»; «doble llave al sepulcro del Cid»", "<em>En torno al casticismo</em> (Unamuno); <em>Campos de Castilla</em> (Machado); la mirada a Castilla"]
    ]) +
    "<p><b>Costa</b> fundó la <b>Liga Nacional de Productores (1900)</b> y propuso modernizar España desde la escuela (acabar con el analfabetismo), la economía (obras hidráulicas, política agraria: «despensa») y la política (acabar con el caciquismo). En <em>Oligarquía y caciquismo</em> (1901) sostuvo que el sistema formal de partidos escondía en realidad el dominio de una oligarquía de Madrid sostenida por una red de caciques locales. Pidió un «cirujano de hierro» que cortara el mal: una idea ambigua que algunos leerán después como excusa para la dictadura. <b>Silvela</b> (político conservador) resumió el ánimo del momento en agosto de 1898 con la frase «España sin pulso».</p>" +
    ojo("el regeneracionismo no derribó el sistema: lo criticó y obligó a los partidos a prometer reformas (Maura, tema 9). Su idea de «regeneración desde arriba» pasa al siglo XX.") });

  nuevas.push({ h: "12. Comentario de fuente resuelto: el Manifiesto de Sandhurst (1874)", html:
    "<p><b>Texto</b> (fragmento adaptado, del manifiesto que Alfonso de Borbón firmó en la academia militar de Sandhurst, Reino Unido, el 1 de diciembre de 1874 y redactó Cánovas):</p>" +
    "<div class='cita'><p>«[…] Sea cual fuere mi suerte, no dejaré de ser buen español, ni, como todos mis antepasados, buen católico, ni, como hombre del siglo, verdaderamente liberal.»</p></div>" +
    "<p>Resuélvelo siguiendo los cuatro pasos de la guía:</p>" +
    ejemplo("1. Clasificación", "¿Qué texto es?", [
      "<b>Tipo</b>: texto político, un <b>manifiesto</b> público, y fuente primaria.",
      "<b>Autor</b>: Alfonso de Borbón, de 17 años, hijo de Isabel II, aunque lo escribe Cánovas del Castillo.",
      "<b>Fecha y lugar</b>: 1 de diciembre de 1874, desde Sandhurst.",
      "<b>Destinatario</b>: los españoles, sobre todo las élites y el Ejército; <b>intención</b>: presentar a Alfonso como un rey aceptable para todos."
    ]) +
    ejemplo("2. Idea principal y análisis", "¿Qué dice el fragmento?", [
      "<b>Idea principal</b>: Alfonso se presenta como un rey <b>católico, español y liberal</b> a la vez.",
      "<b>Análisis</b>: «católico» tranquiliza a la Iglesia y a los carlistas; «liberal» a los moderados y progresistas; «buen español» pone la patria por encima de los partidos.",
      "Hay una intención de <b>conciliación</b>: ser el rey de <em>todos</em>, no de una sola facción."
    ]) +
    ejemplo("3. Contexto", "¿Qué lo explica?", [
      "Sexenio Democrático (1868-1874) y fracaso de la Primera República; guerra carlista y guerra de Cuba abiertas.",
      "Las élites querían <b>orden y estabilidad</b>; Cánovas preparó la vuelta de los Borbones por la vía «legal» del manifiesto antes del pronunciamiento de Sagunto (29 de diciembre de 1874)."
    ]) +
    ejemplo("4. Conclusión", "¿Qué importancia tuvo?", [
      "Fue el <b>programa político de la Restauración</b>: monarquía constitucional, catolicismo y liberalismo moderado.",
      "Con la Constitución de 1876 y el turno de partidos, el sistema funcionó casi medio siglo, aunque con fraude electoral y sin democracia real."
    ]) +
    ojo("en un comentario no copies el texto: parafrasea, cita lo justo y relaciona siempre con el contexto. Si dudas de la literalidad de una cita, dilo («fragmento adaptado»)."), });

  nuevas.push({ h: "13. Comparar etapas: Sexenio Democrático frente a Restauración", html:
    "<p>La PAU puede pedir «compara» o contextualizar. Esta tabla sirve para casi cualquier pregunta que mezcle los temas 6 y 7:</p>" +
    tabla(["", "Sexenio Democrático (1868-1874)", "Restauración (1874-1902)"], [
      ["Forma de Estado", "Monarquía de Amadeo (1871-1873) y Primera República (1873-1874)", "Monarquía de Alfonso XII y de la regencia de María Cristina"],
      ["Constitución", "1869, democrática, con soberanía nacional", "1876, flexible, con soberanía compartida (Rey y Cortes)"],
      ["Estabilidad", "Gobiernos de vida corta y conflictos constantes", "Estabilidad política durante décadas"],
      ["Papel del Ejército", "Protagonista (golpes y guerras)", "Fuera de la política, subordinado al poder civil"],
      ["Elecciones", "Más abiertas, con libertad de asociación", "Controladas por el turno y el caciquismo"],
      ["Guerras", "Carlista y de Cuba abiertas; cantonalismo", "Se cierran la carlista (1876) y la cubana (1878); nueva guerra en 1895"]
    ]) });

  nuevas.push({ h: "14. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>En la PAU de Madrid este tema aparece como <b>tema de desarrollo</b>, como <b>definiciones</b> (turnismo, caciquismo, pucherazo, regeneracionismo) y como <b>comentario de fuente</b> (texto de la Constitución, de Costa, un cartel o una caricatura del 98). Cuatro modelos de respuesta, que puedes imitar y comparar con las rúbricas de los ejercicios:</p>" +
    ejemplo("Pregunta 1. Define «caciquismo» (3-4 líneas)", "Respuesta modelo:", [
      "<b>Definición.</b> Red de notables locales que controlaba el voto de su zona.",
      "<b>Cómo.</b> Con favores, presión y fraude (pucherazo, encasillado), a cambio de cargos y ventajas.",
      "<b>Función.</b> Garantizar que el partido que llegaba al poder tuviera mayoría.",
      "<b>Crítica.</b> Joaquín Costa lo describió en <em>Oligarquía y caciquismo</em> (1901)."
    ]) +
    ejemplo("Pregunta 2. El sistema canovista", "Respuesta modelo:", [
      "<b>Contexto.</b> Tras el Sexenio y Sagunto (1874), Cánovas busca estabilidad.",
      "<b>Constitución de 1876.</b> Soberanía compartida, Estado católico, flexible; vigente hasta 1923.",
      "<b>Turnismo.</b> Conservadores (Cánovas) y liberales (Sagasta) se turnan; Pacto del Pardo (1885).",
      "<b>Caciquismo.</b> Elecciones controladas. En 1890, sufragio universal masculino sin cambio real.",
      "<b>Conclusión.</b> Estabilidad sin democracia; excluye a republicanos, obreros y nacionalistas."
    ]) +
    ejemplo("Pregunta 3. El desastre del 98", "Respuesta modelo:", [
      "<b>Causas.</b> Insurrección cubana de 1895, intereses de EE. UU., hundimiento del <em>Maine</em> (15 de febrero de 1898).",
      "<b>Desarrollo.</b> Cavite (1 de mayo) y Santiago (3 de julio) destruyen las escuadras españolas.",
      "<b>Tratado de París (10 de diciembre de 1898).</b> Pérdida de Cuba, Puerto Rico, Guam y Filipinas.",
      "<b>Consecuencias.</b> Regeneracionismo, Generación del 98, desprestigio del Ejército y de los políticos, refuerzo de nacionalismos."
    ]) +
    ejemplo("Pregunta 4. La oposición al sistema", "Respuesta modelo:", [
      "<b>Republicanos y carlistas.</b> Fuera del sistema, sin fuerza electoral real.",
      "<b>Movimiento obrero.</b> PSOE (1879), UGT (1888) y anarquismo (atentados y represión).",
      "<b>Nacionalismos.</b> Bases de Manresa (1892) y PNV (1895); regionalismo gallego.",
      "<b>Conclusión.</b> El sistema marginó a las fuerzas que acabarán desbordándolo en el siglo XX."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" });

  B.parte.hesp7b = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
