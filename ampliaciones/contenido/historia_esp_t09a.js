/* ============================================================
   Historia de España · ampliaciones · Tema 9: La crisis del sistema de la Restauración y la caída de la monarquía (1902-1931)
   (parte A: teoría. Parte B, historia_esp_t09b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Por qué el turnismo se agota (partidos fragmentados, caciquismo, fuerzas fuera del sistema) → sección 1 ampliada + tabla.
   2. Semana Trágica: causas (Marruecos, reclutamiento desigual), hechos y consecuencias → sección 2 ampliada.
   3. La crisis de 1917: tres crisis distintas con tres protagonistas → interactivo hesp9_crisis17 + tabla.
   4. Marruecos: Protectorado, Barranco del Lobo, Annual y expediente Picasso → sección 3 ampliada + «comentario de mapa» en palabras.
   5. Conflictividad social: CNT, La Canadiense, pistolerismo, trienio bolchevique → sección 2 de crisis y tabla.
   6. Nacionalismos: Lliga, Solidaridad Catalana, Mancomunidad, PNV → sección propia.
   7. La Dictadura: Directorio militar frente a civil, UP, economía, oposición → sección 4 ampliada + tabla comparativa.
   8. Cómo cae la monarquía: dictablanda, San Sebastián, Jaca, municipales y 14 de abril → sección propia semana a semana.
   9. Periodizar: las cuatro etapas del tema y a cuál pertenece cada hecho → interactivo hesp9_etapas.
   10. Comentario de fuente (manifiestos de 1923 y 1931) y cómo se responde en la PAU → secciones finales.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t9/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Alfonso XIII y el desgaste del turnismo
  secciones[0] =
    "<h5>Alfonso XIII: un rey que quiso gobernar</h5>" +
    "<p>Alfonso XIII era rey desde su nacimiento (1886), pero reinó de verdad al cumplir los 16 años: juró la Constitución el <b>17 de mayo de 1902</b>. La Constitución de 1876 le daba mucho margen: nombraba y cesaba al presidente del Gobierno y podía disolver las Cortes. Con el turno de partidos funcionando, ese poder era una formalidad (el rey «arbitraba» el cambio de gobierno). Pero cuando los partidos se rompieron, el rey se convirtió en un <b>actor político</b>: elegía entre facciones, vetaba a unos presidentes y se implicaba en el Ejército. Ese protagonismo explica por qué, al final, la crisis del sistema se convirtió en la crisis de la <b>monarquía</b>.</p>" +
    "<h5>Por qué se desgasta el turnismo (cuatro causas)</h5>" +
    "<ol><li><b>Los partidos se parten.</b> Con la muerte de Cánovas (1897) y de Sagasta (<b>1903</b>) desaparecen los dos «jefes» que imponían disciplina. El Partido Conservador se divide entre <b>Maura</b> y <b>Dato</b>; el Liberal, entre <b>Moret</b>, <b>Canalejas</b>, <b>Romanones</b> y <b>García Prieto</b>. Entre 1902 y 1923 pasan por el poder decenas de gobiernos, cada vez más débiles.</li>" +
    "<li><b>El caciquismo ya no basta.</b> El «encasillado» (el Gobierno pactaba de antemano los diputados) y el pucherazo funcionaban en el campo, pero en las grandes ciudades empezaron a ganar republicanos, nacionalistas y socialistas. El sistema tenía cada vez más «voces fuera».</li>" +
    "<li><b>Nuevos actores.</b> Republicanos (Lerroux y el Partido Radical; el reformismo de Melquíades Álvarez), nacionalistas (Lliga Regionalista, PNV) y un movimiento obrero con dos sindicatos (UGT y, desde 1910, CNT).</li>" +
    "<li><b>El Ejército y Marruecos.</b> Tras 1898 el Ejército se sintió humillado y culpó a los políticos; con la guerra de Marruecos pasó a intervenir en política. La <b>Ley de Jurisdicciones (1906)</b>, que dio a los tribunales militares los delitos contra el Ejército y la patria, nació de un asalto de oficiales a la revista catalanista <i>¡Cu-Cut!</i> (1905): el Gobierno cedió ante los militares.</li></ol>" +
    "<h5>Regeneracionismo: arreglar el sistema «desde arriba»</h5>" +
    "<p>Tras el Desastre de 1898 (tema 7) creció una corriente crítica, el <b>regeneracionismo</b>, que quería «regenerar» España: acabar con el caciquismo, alfabetizar, modernizar el campo. Su figura clave fue <b>Joaquín Costa</b>, autor de <i>Oligarquía y caciquismo como la actual forma de gobierno en España</i> (<b>1901</b>) y del lema «escuela y despensa». Sus ideas inspiraron a los políticos del turno, que propusieron reformas <b>desde el propio sistema</b>:</p>" +
    "<ul><li><b>Antonio Maura</b> (conservador; gobiernos de 1903-1904 y el «Gobierno Largo» de 1907-1909) defendió la «<b>revolución desde arriba</b>»: hacerla el Estado antes de que la hiciera la calle. Aprobó la <b>Ley electoral de 1907</b> (con el famoso artículo 29: si en un distrito solo había un candidato, quedaba proclamado sin votación; en teoría para evitar la compra de votos, en la práctica favoreció el caciquismo), creó el <b>Instituto Nacional de Previsión</b> (1908, embrión de la Seguridad Social) y legalizó la huelga pacífica (1909). Su <b>Proyecto de Administración Local</b> fracasó. Cayó por la Semana Trágica.</li>" +
    "<li><b>José Canalejas</b> (liberal, presidente desde <b>1910</b>) quiso reformar con más sensibilidad social: el <b>servicio militar obligatorio</b> para todos (1912, acabando con la redención en metálico), la supresión del impuesto de consumos y la <b>Ley del Candado (1910)</b> para frenar la expansión de órdenes religiosas. Fue asesinado por un anarquista el <b>12 de noviembre de 1912</b> en la Puerta del Sol de Madrid. Su muerte dejó al liberalismo sin su último líder reformista.</li></ul>" +
    ojo("«Revolución desde arriba» (Maura) y «regeneracionismo» (Costa) no son lo mismo: Costa criticaba el sistema desde fuera; Maura intentó repararlo desde dentro y fracasó. Ambos aparecen mucho como concepto en la PAU.") +
    "<h5>Los de fuera del turno: un mapa rápido</h5>" +
    tabla(["Fuerza", "Qué quería", "Fecha y dato clave"], [
      ["Republicanos", "Acabar con la monarquía y el caciquismo", "Lerroux (Partido Radical, Barcelona); Melquíades Álvarez (reformista, 1912)"],
      ["Socialistas (PSOE y UGT)", "Reformas sociales y, a largo plazo, el socialismo", "Primer diputado socialista, Pablo Iglesias, en 1910"],
      ["Anarcosindicalistas (CNT)", "Acción directa y huelga general revolucionaria", "CNT fundada en Barcelona en 1910"],
      ["Nacionalistas catalanes", "Autonomía y reforma del Estado", "Lliga Regionalista (1901); Mancomunidad (1914)"],
      ["Nacionalistas vascos (PNV)", "Defensa de la identidad vasca; al principio, independencia", "Sabino Arana, 1895; se hace partido de masas en los años veinte"]
    ]) +
    "<p>El turnismo no cayó de golpe: se fue vaciando. Las <b>elecciones</b> siguieron amañadas, pero cada vez costaba más fabricar mayorías y los gobiernos duraban meses.</p>" +
    "<h5>Mira cómo encaja todo (periodización)</h5>" +
    "<p>Para ordenar el tema usa cuatro etapas: <b>(A)</b> 1902-1917, el turnismo en crisis; <b>(B)</b> 1917-1923, descomposición del sistema; <b>(C)</b> 1923-1930, la Dictadura; <b>(D)</b> 1930-1931, la caída de la monarquía. Pruébalo con el interactivo:</p>" +
    w("hesp9_etapas");

  // ---------------------------------------------------------------- 2. Semana Trágica
  secciones[1] =
    "<h5>El detonante: reservistas a Marruecos</h5>" +
    "<p>Desde el Tratado de Algeciras (<b>1906</b>), España tenía zona de influencia en el norte de Marruecos y empresas mineras interesadas en el Rif (hierro y plomo). En julio de 1909 los rifeños atacaron a obreros españoles que construían el ferrocarril minero cerca de Melilla. El Gobierno de Maura respondió llamando a <b>reservistas</b>, muchos casados y con hijos. A esto se sumaba una injusticia clara: con el sistema de <b>«redención en metálico»</b> los hijos de familias con dinero pagaban para librarse de la mili; iban solo los pobres. El 27 de julio de 1909, en el <b>Barranco del Lobo</b>, una columna española cayó en una emboscada y sufrió muchas bajas, lo que aumentó la rabia.</p>" +
    "<h5>Los hechos</h5>" +
    tabla(["Fecha", "Hecho"], [
      ["9 de julio de 1909", "Los rifeños atacan a obreros españoles cerca de Melilla"],
      ["26 de julio de 1909", "Huelga general en Barcelona contra el embarque de reservistas"],
      ["27 de julio de 1909", "Barranco del Lobo: derrota española en el Rif"],
      ["27-31 de julio", "Barricadas, ataques a iglesias y conventos; el Gobierno declara el estado de guerra"],
      ["Hasta el 2 de agosto", "El Ejército sofoca la revuelta; muertos y miles de detenidos"],
      ["13 de octubre de 1909", "Fusilamiento de Francisco Ferrer Guardia"]
    ]) +
    "<p>La huelga la convocó <b>Solidaridad Obrera</b> (futura base de la CNT) con apoyo de socialistas y republicanos, pero no tenía un plan: la revuelta fue <b>espontánea y desorganizada</b>, con un fuerte tono <b>antimilitarista</b> y <b>anticlerical</b>: se quemaron unos ochenta edificios religiosos. Para mucha gente obrera la Iglesia era símbolo del poder y de la riqueza.</p>" +
    "<h5>Consecuencias</h5>" +
    "<ul><li><b>Represión:</b> miles de detenidos y varias condenas a muerte; cinco fusilados, entre ellos <b>Ferrer Guardia</b>, fundador de la <b>Escuela Moderna</b> (pedagogía laica). Su juicio fue sumarísimo y sin pruebas sólidas de que hubiera dirigido nada.</li>" +
    "<li><b>Escándalo internacional:</b> manifestaciones en Europa contra Maura («¡Maura, no!»). El rey le retiró la confianza: Maura dimitió en octubre y los liberales de Moret tomaron el poder.</li>" +
    "<li><b>Ruptura de la «alternancia»:</b> los conservadores acusaron a los liberales de traicionar el turno, y el sistema dejó de funcionar como un reloj.</li>" +
    "<li><b>Más conciencia obrera:</b> los sindicatos, en especial la CNT (1910), ganaron fuerza.</li></ul>" +
    ojo("Confusión típica: la Semana Trágica fue en <b>1909</b> y su detonante fue el envío de reservistas a Marruecos, no una huelga por salarios. Y Ferrer fue ejecutado el 13 de octubre, no durante la semana de revuelta.");

  // ---------------------------------------------------------------- 3. Crisis de 1917 y conflictividad
  secciones[2] =
    "<h5>Antes de 1917: la neutralidad y sus efectos</h5>" +
    "<p>Cuando estalló la <b>Primera Guerra Mundial</b> (1914), el Gobierno de Dato declaró la <b>neutralidad</b> de España (había poca capacidad militar para otra cosa). Esa neutralidad tuvo dos caras:</p>" +
    tabla(["Efectos positivos", "Efectos negativos"], [
      ["Los países en guerra compran productos españoles: textil, conservas, hierro y carbón", "Los precios suben más que los salarios (inflación): los obreros pierden poder adquisitivo"],
      ["Grandes beneficios para empresarios; se saldan deudas y entran divisas", "Escasez de alimentos básicos, porque se exportaba y se encarecía lo de dentro"],
      ["Crecen la industria y la banca; mucha población emigra del campo a las ciudades", "Reparto desigual: unos «nuevos ricos» y una masa obrera más pobre"]
    ]) +
    "<p>Fue una <b>coyuntura de bonanza para unos pocos</b> y de carestía para casi todos, y eso encendió la protesta social. La opinión pública se dividió en <b>aliadófilos</b> (liberales, republicanos y socialistas, que querían ponerse del lado de Francia y Gran Bretaña) y <b>germanófilos</b> (muchos conservadores, militares e Iglesia).</p>" +
    "<h5>El verano de 1917, tres crisis, tres cronologías</h5>" +
    w("hesp9_crisis17") +
    "<p>Resumen de las fechas clave, que suelen preguntarse:</p>" +
    tabla(["Fecha", "Hecho"], [
      ["Junio de 1917", "Las Juntas de Defensa desafían al Gobierno; Dato las reconoce"],
      ["19 de julio de 1917", "Asamblea de Parlamentarios en Barcelona; la disuelve la fuerza pública"],
      ["13-18 de agosto de 1917", "Huelga general revolucionaria; el Ejército la reprime"],
      ["Marzo de 1918", "«Gobierno Nacional» de Maura, con liberales y con Cambó"]
    ]) +
    "<p>El Gobierno salvó el momento <b>usando al Ejército contra el movimiento obrero</b>: eso dejó claro que el Ejército era la verdadera garantía del sistema. A cambio, el Gobierno aceptó las Juntas. El Comité de huelga (<b>Largo Caballero, Besteiro, Saborit y Anguiano</b>) fue condenado a cadena perpetua, aunque en 1918 fueron elegidos diputados y amnistiados. La Asamblea de Parlamentarios no logró nada inmediato, pero mostró que hasta una parte de las élites (la burguesía catalana de la Lliga, con <b>Cambó</b>) pedía un cambio de régimen político.</p>" +
    "<h5>Después de 1917: pistolerismo, trienio y La Canadiense</h5>" +
    "<p>Tras la guerra la economía se hundió (se cerraron los mercados europeos) y la conflictividad se disparó. Tres escenarios:</p>" +
    "<ul><li><b>Barcelona.</b> En 1919 estalló la huelga de <b>La Canadiense</b> (compañía eléctrica): paralizó la ciudad durante semanas y terminó con el decreto de la <b>jornada de 8 horas</b> (3 de abril de 1919, gobierno de Romanones), una de las grandes conquistas obreras. Los empresarios respondieron con <i>lock-out</i> (cierre de fábricas) y con pistoleros del <b>Sindicato Libre</b> (patronal y carlista), mientras sectores de la CNT recurrían a la acción directa. Empezó el <b>pistolerismo</b>: asesinatos de patronos, sindicalistas y políticos. Con el gobernador civil <b>Martínez Anido</b> se aplicó la «<b>ley de fugas</b>» (matar a detenidos «que intentaban escapar»). Entre las víctimas: el presidente del Gobierno <b>Eduardo Dato</b>, asesinado por anarquistas el <b>8 de marzo de 1921</b>, y el líder cenetista Salvador Seguí (1923).</li>" +
    "<li><b>Andalucía.</b> En el <b>Trienio bolchevique</b> (1918-1920) los jornaleros del sur, animados por la revolución rusa de 1917, ocuparon tierras y organizaron huelgas agrarias; la represión fue dura.</li>" +
    "<li><b>La izquierda se parte.</b> La revolución rusa dividió al PSOE: en 1921 nació el <b>Partido Comunista de España</b>.</li></ul>" +
    "<p>El resultado político fue una <b>sucesión de gobiernos</b> (once entre 1917 y 1923, según el recuento habitual) sin mayorías: ningún partido lograba gobernar con estabilidad ni resolver Marruecos.</p>";

  // ---------------------------------------------------------------- 4. Annual
  secciones[3] =
    "<h5>El Protectorado: cómo se llegó a Annual</h5>" +
    "<p>Resumen de cómo se construyó el control español sobre el norte de Marruecos:</p>" +
    tabla(["Año", "Hecho"], [
      ["1906", "Conferencia de Algeciras: potencias europeas reconocen la influencia francesa y española en Marruecos"],
      ["1909", "Ataques al ferrocarril minero y Barranco del Lobo (27 de julio): se desata la Semana Trágica"],
      ["1912", "Tratado de Fez: se establece el Protectorado; España recibe el norte (Rif y Yebala), con Tetuán como capital; Francia, el resto"],
      ["1921", "Desastre de Annual (22 de julio de 1921): derrota española"],
      ["1925", "Desembarco de Alhucemas (8 de septiembre): victoria con ayuda de Francia"]
    ]) +
    "<p>La zona española era <b>montañosa, pobre y muy difícil</b>. Los rifeños, organizados tribalmente, resistieron con guerrilla. Al ser un Protectorado, el sultán conservaba la soberanía formal; en la práctica mandaba el Alto Comisario español.</p>" +
    "<h5>Annual, paso a paso</h5>" +
    "<ol><li><b>La presión.</b> El general <b>Manuel Fernández Silvestre</b>, comandante general de Melilla, avanzó hacia el oeste sin fuerzas ni logística suficientes: posiciones pequeñas, mal abastecidas y separadas entre sí. Contaba con el apoyo del rey, que lo animaba a avanzar.</li>" +
    "<li><b>El ataque.</b> En julio de 1921 las kabilas rifeñas, dirigidas por <b>Abd el-Krim</b>, atacaron las posiciones. El <b>22 de julio</b> Silvestre ordenó retirarse de <b>Annual</b>: la retirada se convirtió en una desbandada; Silvestre murió; en agosto cayó <b>Monte Arruit</b> (las tropas rendidas fueron masacradas).</li>" +
    "<li><b>El balance.</b> Miles de soldados muertos (unos 10.000, cifra aproximada habitual), la pérdida de casi todo lo ganado desde 1909 y mucho material militar en manos del enemigo. Abd el-Krim proclamó la <b>República del Rif</b>.</li></ol>" +
    "<h5>El expediente Picasso y sus consecuencias políticas</h5>" +
    "<p>El Gobierno encargó al general <b>Juan Picasso</b> un informe sobre las responsabilidades: el <b>expediente Picasso</b> (1922). Descubrió incompetencia, corrupción y mala organización, y salpicaba a altos mandos y, políticamente, al propio rey por su presión sobre Silvestre (hay un telegrama atribuido al rey que lo animaba a avanzar). En 1923 una comisión parlamentaria debía discutir el informe en las Cortes. Ese debate era una amenaza directa para la <b>monarquía</b> y el Ejército: fue la ocasión inmediata del golpe de Estado de septiembre de 1923.</p>" +
    ojo("No confundas: Barranco del Lobo (1909) es el detonante de la Semana Trágica; Annual (1921) es el gran desastre; Alhucemas (1925) es el éxito militar con la Dictadura.");

  // ---------------------------------------------------------------- 5. La Dictadura y la caída de la monarquía
  secciones[4] =
    "<h5>El golpe de Estado, paso a paso</h5>" +
    "<p>El <b>13 de septiembre de 1923</b> el capitán general de Cataluña, <b>Miguel Primo de Rivera</b> (marqués de Estella), se pronunció en Barcelona con el apoyo de la Lliga (miedo al desorden social), de la patronal y de parte del Ejército. Publicó un manifiesto «Al País y al Ejército» donde prometía acabar con el desorden, el separatismo y la «política de los partidos». El presidente del Gobierno, <b>García Prieto</b>, pidió al rey que lo destituyera; Alfonso XIII <b>tardó un día y lo nombró jefe del Gobierno</b>. La Constitución de 1876 fue suspendida de hecho: el rey, que debía defenderla, la <b>traicionó</b>. Eso es lo que marcará su final.</p>" +
    "<p><b>Por qué casi nadie se opuso:</b> el desprestigio de los partidos, el miedo a la revolución social, las responsabilidades de Annual, el cansancio con Marruecos y la pasividad de la opinión pública. Primo de Rivera se presentó como un «cirujano de hierro» (expresión de Costa) que arreglaría el país en unos meses; se quedó seis años.</p>" +
    "<h5>Dos etapas: Directorio Militar y Directorio Civil</h5>" +
    tabla(["", "Directorio Militar (1923-1925)", "Directorio Civil (1925-1930)"], [
      ["Fechas", "13 sept. 1923 – dic. 1925", "dic. 1925 – 28 enero 1930"],
      ["Gobierno", "Ocho generales y un almirante (se suspende la Constitución, se prohíben partidos y se disuelven las Cortes)", "Se incorporan civiles: Calvo Sotelo (Hacienda), Aunós (Trabajo)"],
      ["Política", "Orden público, censura, Somatén, Estatuto Municipal (1924), restricciones al catalán y a su bandera, Mancomunidad suprimida (1925)", "Partido único (Unión Patriótica), Asamblea Nacional Consultiva (1927), intento de «régimen constituyente»"],
      ["Marruecos", "Se abandonan las posiciones del interior; desembarco de Alhucemas (8 sept. 1925)", "Fin de la guerra (1927)"],
      ["Economía", "Intervencionismo, proteccionismo", "Obras públicas, monopolios y «Estado empresario»"]
    ]) +
    "<h5>Cómo gobernó</h5>" +
    "<ul><li><b>Orden público y autoritarismo.</b> Estado de guerra, censura de prensa, suspensión de la Constitución, disolución de las Cortes y prohibición de partidos. Se creó el <b>Somatén</b> (milicia civil de voluntarios, de origen catalán) en toda España. El pistolerismo desapareció y la CNT quedó prohibida.</li>" +
    "<li><b>Marruecos.</b> Primo había sido partidario de abandonar el Protectorado, pero acabó haciendo lo contrario: en septiembre de 1925, con ayuda de Francia, el <b>desembarco de Alhucemas</b> (dirigido por Sanjurjo) rompió la resistencia de Abd el-Krim, que se rindió en 1926. El Rif quedó pacificado en 1927. Fue el mayor éxito de la dictadura y su mayor fuente de popularidad.</li>" +
    "<li><b>Partido único: la Unión Patriótica (1924).</b> Un partido oficialista creado desde el poder, sin ideología clara («Patria, Religión, Monarquía»), formado por antiguos caciques, funcionarios y católicos. No era un partido fascista como el italiano, y nunca movilizó a masas.</li>" +
    "<li><b>Política autonómica.</b> Primo había prometido a la burguesía catalana respetar sus aspiraciones, pero hizo lo contrario: prohibió el catalán en actos oficiales, la bandera catalana y, en <b>1925</b>, disolvió la <b>Mancomunidad</b>. La Lliga rompió con él.</li>" +
    "<li><b>Corporativismo y política social.</b> La <b>Organización Corporativa Nacional</b> (1926, ministro Aunós) creó comités paritarios (patronos y obreros) para arbitrar los conflictos. La UGT colaboró (Largo Caballero fue consejero de Estado); el PSOE, no. Para la CNT, ilegal, fue la clandestinidad (en 1927 nació la <b>FAI</b>).</li>" +
    "<li><b>Economía: obras públicas e intervencionismo.</b> En los «felices años veinte» hubo crecimiento. El Estado financió carreteras (<b>Circuito Nacional de Firmes Especiales</b>), ferrocarriles, regadíos y las <b>Confederaciones Hidrográficas</b> (la del Ebro, 1926), creó monopolios como <b>CAMPSA</b> (1927, petróleo) y la <b>Telefónica</b> (1924), y organizó las exposiciones de Sevilla y de Barcelona (1929). Todo ello se pagó con <b>deuda</b> y un presupuesto extraordinario; el déficit creció.</li></ul>" +
    "<h5>La caída de Primo de Rivera</h5>" +
    "<p>Con los años se acumularon enemigos: <b>intelectuales</b> (Unamuno, desterrado a Fuerteventura en 1924, y Ortega), <b>estudiantes</b> (la FUE, 1927), <b>nacionalistas</b>, políticos de los viejos partidos, un <b>Ejército</b> dividido (el conflicto del Cuerpo de Artillería por los ascensos, 1926-1929, y conspiraciones como la Sanjuanada de 1926) y los sectores obreros. En 1927 Primo creó una <b>Asamblea Nacional Consultiva</b> para elaborar un proyecto constitucional; el borrador de 1929, que daba mucho poder a la Corona y al Ejército, fracasó. Además llegó la crisis económica mundial (1929): la peseta cayó. Sin apoyos, y tras consultar sin éxito a los capitanes generales, Primo <b>dimitió el 28 de enero de 1930</b> y murió en París poco después.</p>" +
    "<h5>La dictablanda de Berenguer</h5>" +
    "<p>El rey nombró al general <b>Dámaso Berenguer</b>, que intentó volver a la Constitución de 1876 «poco a poco» (la prensa lo llamó <b>«dictablanda»</b>, por oposición a «dictadura»). Pero el problema ya no tenía vuelta atrás: los viejos políticos del turno estaban desprestigiados y buena parte de la opinión miraba hacia la República, porque <b>el rey había apoyado la Dictadura</b> y quedaba comprometido con ella. Berenguer dimitió en febrero de 1931 y fue sustituido por el almirante <b>Aznar</b>, quien convocó primero elecciones municipales para el 12 de abril de 1931.</p>" +
    "<p>La caída de la monarquía, fecha a fecha, se explica más abajo, en el apartado «De la dictablanda al 14 de abril».</p>";

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Economía y sociedad de 1902 a 1931", html:
    "<p>La política se pudre, pero la sociedad cambia deprisa. Fíjate en lo que <b>sí</b> cambió, porque explica por qué el sistema de 1876 se quedó pequeño:</p>" +
    "<ul><li><b>Población.</b> De unos 18,6 millones (1900) a unos 23,5 millones (1930). Bajó la mortalidad (mejor sanidad), siguió alta la natalidad y mucha gente emigró a América hasta la Primera Guerra Mundial.</li>" +
    "<li><b>Éxodo rural y ciudades.</b> Madrid y Barcelona crecen mucho; los barrios obreros y las chabolas aparecen. Las clases medias urbanas (funcionarios, profesionales, empleados) se amplían y quieren participar en política.</li>" +
    "<li><b>Economía.</b> Crecimiento industrial (siderurgia vasca, electricidad con grandes saltos hidroeléctricos, banca) con <b>proteccionismo</b> (arancel de 1906 y arancel Cambó de 1922). La neutralidad (1914-1918) da una gran bonanza a algunos empresarios.</li>" +
    "<li><b>Campo.</b> Sigue el latifundismo del sur y el minifundio del norte; la conflictividad agraria andaluza (Trienio bolchevique) es un problema sin resolver.</li>" +
    "<li><b>Mujeres.</b> Poco a poco entran en la educación y el trabajo; con la Dictadura (1924) podían votar en las elecciones municipales solo mujeres cabeza de familia, pero esas elecciones nunca se celebraron. El sufragio femenino llegará con la República.</li>" +
    "<li><b>Cultura: la Edad de Plata.</b> Generación del 98 y del 27, Ortega y Gasset, la Residencia de Estudiantes, la Junta para Ampliación de Estudios. Una élite cultural que, en los años treinta, apoyará la República.</li></ul>" +
    tabla(["Año", "Habitantes (aprox.)"], [["1900", "18,6 millones"], ["1910", "20,0 millones"], ["1920", "21,4 millones"], ["1930", "23,5 millones"]]) +
    "<p>Ideas para razonar: crece una <b>sociedad moderna</b> (urbana, alfabetizada, con sindicatos y opinión pública) dentro de un <b>sistema político oligárquico</b>. Cuando los dos van a velocidades distintas, el sistema revienta.</p>" });

  nuevas.push({ h: "7. Los nacionalismos: Lliga, Mancomunidad y PNV", html:
    "<p>Los nacionalismos periféricos (de los que ya viste los orígenes en el tema 7) se convierten en partidos fuertes entre 1900 y 1931. Pregunta frecuente: ¿cómo se relacionan con el Estado?</p>" +
    "<h5>Cataluña</h5>" +
    "<ul><li><b>Lliga Regionalista (1901).</b> Partido conservador y burgués, con <b>Enric Prat de la Riba</b> y <b>Francesc Cambó</b>. Quería autonomía y un Estado moderno. En las elecciones de 1901 derrotó a los partidos del turno en Barcelona.</li>" +
    "<li><b>Solidaridad Catalana (1906).</b> Frente amplio (de carlistas a republicanos) contra la Ley de Jurisdicciones; ganó casi todos los escaños de Cataluña en 1907. Se desintegró por sus contradicciones.</li>" +
    "<li><b>Mancomunidad de Cataluña (1914).</b> Unión de las cuatro diputaciones catalanas, constituida el 6 de abril de 1914 y presidida por Prat de la Riba. Con competencias administrativas (carreteras, teléfonos, escuelas, Biblioteca de Catalunya) y no políticas. Fue la primera institución autonómica moderna. La disolvió Primo de Rivera en <b>1925</b>.</li>" +
    "<li><b>Después de 1917.</b> Cambó ayuda a un Gobierno nacional y pide un «Estatuto de autonomía» que las Cortes no aprueban (1919), lo que radicaliza a los catalanistas: surge <b>Estat Català</b> (Macià, 1922), independentista, y <b>Esquerra Republicana</b> (1931).</li></ul>" +
    "<h5>País Vasco y Galicia</h5>" +
    "<ul><li><b>PNV.</b> Fundado por <b>Sabino Arana</b> en <b>1895</b>; nace del rechazo a la industrialización y la inmigración (el lema «Jaungoikoa eta Lagi-zarra»: «Dios y ley antigua»). En los años diez evoluciona hacia posiciones autonomistas y se hace católico y de masas. Con la Dictadura se divide entre la rama independentista y la autonomista.</li>" +
    "<li><b>Galicia.</b> Las <b>Irmandades da Fala</b> (1916) impulsan el galleguismo cultural; el Partido Galeguista nacerá en 1931.</li></ul>" +
    tabla(["", "Lliga Regionalista", "PNV"], [
      ["Origen", "1901; burguesía industrial", "1895; pequeña burguesía y mundo rural"],
      ["Base social", "Burguesía catalana, conservadora", "Católicos vascos, clases medias"],
      ["Objetivo", "Autonomía y modernizar España", "Identidad vasca; autonomía (y al inicio, independencia)"],
      ["Logro", "Mancomunidad (1914)", "Se consolida con la República"]
    ]) });

  nuevas.push({ h: "8. Comentario de mapa resuelto: el Protectorado español en Marruecos", html:
    "<p>No hay mapa en la página, pero este modelo sirve cuando el examen ofrezca uno. Un mapa del Protectorado muestra la franja del <b>norte de Marruecos</b>: costa mediterránea desde Ceuta hasta Melilla, el macizo del Rif, la zona de Yebala y la capital, Tetuán. Pasos de comentario:</p>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Identificar.</b> Mapa político-histórico del Protectorado español de Marruecos (1912), con la zona francesa al sur y la ciudad internacional de Tánger.</li>" +
    "<li><b>2. Localizar.</b> Ceuta y Melilla (plazas españolas desde antes), Tetuán (capital del Protectorado), Annual (zona del Rif oriental, entre Melilla y Alhucemas), Alhucemas y el Barranco del Lobo (cerca de Melilla).</li>" +
    "<li><b>3. Explicar.</b> Tratado de Fez (1912) tras Algeciras (1906); resistencia rifeña; Barranco del Lobo (1909), Annual (1921) y Alhucemas (1925).</li>" +
    "<li><b>4. Valorar.</b> Fue una guerra impopular, muy costosa en vidas y dinero, con efectos en la política interior: Semana Trágica, Juntas de Defensa, expediente Picasso y golpe de Estado.</li></ol>" +
    ojo("En un mapa de Marruecos no confundas Annual con Alhucemas: Annual (1921) está en el interior rifeño y fue el desastre; el desembarco de Alhucemas (1925) es por la costa y fue la victoria.") });

  nuevas.push({ h: "9. De la dictablanda al 14 de abril de 1931", html:
    "<p>Resumen de los últimos catorce meses de la monarquía. Memorizar el orden es la clave:</p>" +
    tabla(["Fecha", "Hecho"], [
      ["28 de enero de 1930", "Dimisión de Primo de Rivera"],
      ["30 de enero de 1930", "Berenguer, jefe del Gobierno: la «dictablanda»"],
      ["17 de agosto de 1930", "Pacto de San Sebastián: los republicanos acuerdan un Comité revolucionario"],
      ["Octubre de 1930", "El PSOE y la UGT se suman al Pacto"],
      ["12 de diciembre de 1930", "Sublevación de Jaca (Galán y García Hernández), fracasada: ambos son fusilados"],
      ["Febrero de 1931", "Dimite Berenguer; el almirante Aznar forma Gobierno"],
      ["12 de abril de 1931", "Elecciones municipales"],
      ["14 de abril de 1931", "Proclamación de la Segunda República; Alfonso XIII abandona España"]
    ]) +
    "<h5>Pacto de San Sebastián (agosto de 1930)</h5>" +
    "<p>Reunidos en San Sebastián, los republicanos (Alcalá-Zamora, Lerroux, Azaña, Marcelino Domingo, Casares Quiroga, nacionalistas catalanes y gallegos) acordaron derribar la monarquía, formar un <b>Comité revolucionario</b> (futuro Gobierno provisional) y pactar con los catalanes la autonomía. Los socialistas se sumaron en octubre. En noviembre, Ortega y Gasset publicó «El error Berenguer» y dijo que la monarquía había dejado de ser útil.</p>" +
    "<h5>Jaca (diciembre de 1930)</h5>" +
    "<p>El capitán <b>Fermín Galán</b> se sublevó en Jaca (Huesca) el <b>12 de diciembre de 1930</b>, tres días antes de lo previsto, sin coordinación con el resto del Comité. El golpe fracasó y fueron fusilados Galán y García Hernández. Se convirtieron en «mártires de la República» y el prestigio de la monarquía bajó más.</p>" +
    "<h5>Las elecciones municipales del 12 de abril de 1931</h5>" +
    "<p>Aznar convocó <b>elecciones municipales</b> (no generales) para tantear el ambiente. No eran un plebiscito oficial, pero se vivieron como tal. En el conjunto de España ganaron los concejales monárquicos (por el voto rural, controlado por los caciques), pero en las <b>grandes ciudades y capitales de provincia</b> (41 de 50) ganaron las candidaturas republicano-socialistas. Era una derrota <b>moral</b>: el voto libre urbano había hablado.</p>" +
    "<h5>El 14 de abril</h5>" +
    "<p>Tras el 12 de abril los ayuntamientos empezaron a proclamar la República (el primero, Eibar). El Gobierno ya no tenía el respaldo del Ejército (Sanjurjo, jefe de la Guardia Civil, no defendió al rey). El Comité revolucionario, presidido por <b>Niceto Alcalá-Zamora</b>, exigió la salida del rey. El 14 de abril, el rey partió hacia el exilio (Cartagena y luego París) sin renunciar formalmente al trono. Se proclamó la <b>Segunda República</b> (tema 10) en medio de grandes manifestaciones; en Barcelona, Macià proclamó la «República Catalana».</p>" +
    ojo("La República no se proclamó porque los republicanos ganaran las elecciones en toda España, sino porque ganaron en las ciudades y perdió la confianza el Ejército. Es un fallo de apoyos, más que de votos.") });

  nuevas.push({ h: "10. Comentario de fuente resuelto: el manifiesto de Primo de Rivera (1923)", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Manifiesto «Al País y al Ejército españoles», Barcelona, 13 de septiembre de 1923; <b>fragmento adaptado</b>, no literal):<br><em>«Españoles: ha llegado para nosotros el momento más temido que esperado […]. Ahí tenéis la tragedia del terrorismo, los atentados, la propaganda separatista, la indisciplina social y la impunidad de los responsables del desastre de Marruecos […]. Este movimiento es de hombres: el que no sienta la masculinidad completamente caracterizada, que espere en un rincón, sin perturbar los días buenos que para la Patria preparamos.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>político</b> (manifiesto), <b>público</b> y de naturaleza <b>propagandística</b>. Autor: el general Miguel Primo de Rivera, capitán general de Cataluña, que acaba de dar un golpe de Estado. Destinatarios: la opinión pública y el Ejército. Finalidad: justificar la sublevación.</li>" +
    "<li><b>2. Contexto.</b> Septiembre de 1923, final del régimen de la Restauración: gobiernos débiles, pistolerismo en Barcelona, conflictividad social, nacionalismos, guerra de Marruecos y el expediente Picasso a punto de llegar a las Cortes. El rey, Alfonso XIII, apoyó el golpe.</li>" +
    "<li><b>3. Ideas.</b> (a) Se denuncia una «tragedia» nacional: terrorismo, separatismo, desorden. (b) Se acusa a los políticos de Marruecos (las responsabilidades de Annual). (c) Se justifica la acción armada por patriotismo y se apela a una masculinidad militar (tono autoritario).</li>" +
    "<li><b>4. Relación con el tema.</b> Es el inicio de la <b>Dictadura de Primo de Rivera (1923-1930)</b>: suspensión de la Constitución, fin del turnismo y Directorio Militar. Prometía una dictadura breve («regeneración»), pero duró seis años y medio.</li>" +
    "<li><b>5. Conclusión.</b> El golpe es la consecuencia de la crisis de la Restauración y de la implicación del rey. Su apoyo, al suspender la Constitución, hizo a Alfonso XIII corresponsable de la Dictadura, y por eso la caída de Primo arrastró a la monarquía en 1931.</li></ol>" +
    ojo("Errores típicos: (1) llamar «Directorio Civil» al gobierno de 1923; (2) decir que el golpe fue en Madrid; (3) no mencionar el expediente Picasso ni al rey; (4) olvidar que fue un golpe «con permiso» del monarca.") +
    "<p><b>Y si el documento es otro.</b> Con el <b>manifiesto del rey del 14 de abril de 1931</b> (<b>fragmento adaptado</b>: «Las elecciones celebradas el domingo me revelan claramente que no tengo el amor de mi pueblo […]. Suspendo deliberadamente el ejercicio del Poder Real y me aparto de España»): texto político, escrito por Alfonso XIII al exiliarse; contexto: elecciones municipales del 12 de abril; ideas: reconoce que ha perdido la confianza y se marcha sin abdicar; relación: fin de la monarquía de la Restauración y paso a la Segunda República (tema 10).</p>" +
    "<p>Fíjate en que en ambos manifiestos <b>se habla en nombre de España</b> («Patria», «mi pueblo»): son documentos que justifican el poder. Siempre distingue lo que dicen de lo que fue.</p>" +
    w("quiz", "fuente9") });

  nuevas.push({ h: "11. Comparar etapas: de la Restauración a la República", html:
    "<p>La PAU suele pedir comparar o ver continuidades. Esta tabla te sirve de brújula:</p>" +
    tabla(["", "Restauración clásica (1874-1902)", "Crisis (1902-1923)", "Dictadura (1923-1930)"], [
      ["Régimen", "Monarquía constitucional con turnismo", "Turnismo roto; gobiernos débiles", "Dictadura militar y luego civil"],
      ["Partidos", "Conservador y Liberal", "Fragmentados, con nuevas fuerzas", "Prohibidos; solo Unión Patriótica"],
      ["Constitución", "Constitución de 1876", "En vigor, pero vacía de sentido", "Suspendida"],
      ["Marruecos", "Colonia pequeña (Melilla, Ceuta)", "Protectorado (1912) y Annual (1921)", "Alhucemas (1925)"],
      ["Conflicto social", "Anarquismo y primeras leyes", "Semana Trágica, 1917, pistolerismo", "Prohibición de la CNT; diálogo con la UGT"],
      ["Papel del rey", "Árbitro", "Protagonista político", "Cómplice de la dictadura"]
    ]) +
    "<p>Idea final: <b>la monarquía cae no por la crisis en sí, sino porque su rey se identificó con una dictadura</b>. Mira cómo se resume en la PAU:</p>" +
    w("orden", "orden9") });

  nuevas.push({ h: "12. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Estas son cuatro preguntas típicas, con un guion de respuesta. La respuesta tiene <b>introducción, 3-4 ideas con fecha y conclusión</b>.</p>" +
    ejemplo("Pregunta 1. La crisis de 1917", "Respuesta modelo:", [
      "<b>Introducción.</b> En el verano de 1917 el sistema de la Restauración sufrió tres desafíos simultáneos; fue la crisis más grave antes de la Dictadura.",
      "<b>Militar.</b> Juntas de Defensa (junio): oficiales peninsulares que pedían ascensos por antigüedad.",
      "<b>Política.</b> Asamblea de Parlamentarios (19 de julio, Barcelona): pedía Cortes constituyentes; la disolvió el Gobierno.",
      "<b>Social.</b> Huelga general revolucionaria (13-18 de agosto): convocada por UGT y PSOE; la reprimió el Ejército.",
      "<b>Conclusión.</b> Se salvó el sistema, pero con el Ejército como árbitro; entre 1917 y 1923 gobernaron once gobiernos."
    ]) +
    ejemplo("Pregunta 2. La Dictadura de Primo de Rivera (1923-1930)", "Respuesta modelo:", [
      "<b>Causas.</b> Crisis del sistema, pistolerismo, Marruecos (Annual y expediente Picasso) y apoyo del rey.",
      "<b>Desarrollo.</b> Directorio Militar (1923-1925; Alhucemas) y Directorio Civil (1925-1930; Unión Patriótica, obras públicas).",
      "<b>Oposición.</b> Intelectuales, estudiantes, catalanistas, parte del Ejército y la crisis de 1929.",
      "<b>Final.</b> Dimisión el 28 de enero de 1930 y dictablanda de Berenguer.",
      "<b>Conclusión.</b> Hizo desaparecer el turnismo sin resolver el problema político y arrastró al rey."
    ]) +
    ejemplo("Pregunta 3. Marruecos y la política española", "Respuesta modelo:", [
      "<b>Protectorado.</b> Algeciras (1906) y Fez (1912).",
      "<b>Consecuencias políticas.</b> Semana Trágica (1909), Juntas de Defensa (1917), Annual (1921) y golpe de 1923.",
      "<b>Final.</b> Alhucemas (1925).",
      "<b>Conclusión.</b> Una guerra impopular cuyos efectos desestabilizaron el régimen."
    ]) +
    ejemplo("Pregunta 4. La caída de la monarquía de Alfonso XIII", "Respuesta modelo:", [
      "<b>Causas profundas.</b> Desgaste del turnismo y apoyo del rey a la Dictadura.",
      "<b>Hechos.</b> Dimisión de Primo (28-1-1930), Pacto de San Sebastián (17-8-1930), Jaca (12-12-1930).",
      "<b>Desenlace.</b> Elecciones municipales del 12 de abril de 1931 y proclamación de la República el 14.",
      "<b>Conclusión.</b> La monarquía perdió el apoyo de las ciudades y del Ejército."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz9") + w("quiz", "errores9") + w("tarjetas", "tarjetas9") });

  B.parte.hesp9a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
