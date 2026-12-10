/* ============================================================
   Historia de España · ampliaciones · Tema 10: La Segunda República y la Guerra Civil (1931-1939)
   (parte A: teoría. Parte B, historia_esp_t10b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Constitución de 1931 (sufragio femenino, laicismo y art. 26, Estado integral) → tabla + comentario de fuente resuelto.
   2. Reformas del bienio reformista (militar, agraria, religiosa, educativa, territorial) y por qué generaron rechazo → tabla reforma/objetivo/oposición.
   3. Bienio radical-cedista: qué se revierte, Asturias 1934, estraperlo → secciones y tabla comparativa de los tres periodos.
   4. Frente Popular y camino al golpe (violencia política, conspiración) → sección con cronología fina.
   5. Fases militares de la guerra (Madrid, Jarama, Guadalajara, norte, Teruel, Ebro, Cataluña) → tabla y línea del tiempo interactiva hesp10_linea.
   6. Dimensión internacional (No Intervención, Brigadas, Alemania, Italia, URSS) → tabla por bando.
   7. Evolución política en cada zona (Largo Caballero y Negrín; Franco y Decreto de Unificación) → dos secciones comparadas.
   8. Consecuencias (víctimas, exilio, represión, economía) → sección con cifras aproximadas y cautelas.
   9. Hechos frente a interpretaciones (causas de la guerra, términos de cada bando) → sección de método.
   10. Comentario de texto: artículos de la Constitución de 1931 → comentario resuelto paso a paso.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t10/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Proclamación y Constitución
  secciones[0] =
    "<h5>Por qué cae la monarquía</h5>" +
    "<p>Viene del tema 9. Primo de Rivera dimitió en enero de 1930 y Alfonso XIII intentó volver a la normalidad con los generales <b>Berenguer</b> (la «dictablanda», 1930-febrero de 1931) y <b>Aznar</b>. Pero el rey había apoyado la Dictadura y eso le hizo cargar con ella: los partidos monárquicos se hundían y la oposición se unía. El <b>17 de agosto de 1930</b> republicanos, catalanistas y socialistas firmaron el <b>Pacto de San Sebastián</b> para traer la República; en diciembre, la sublevación militar de <b>Jaca</b> (capitanes Galán y García Hernández, fusilados) fracasó, pero mostró que el régimen no tenía el ejército asegurado. La crisis económica mundial de 1929 y el paro hacían el ambiente aún más tenso.</p>" +
    "<h5>12-14 de abril de 1931</h5>" +
    "<p>El gobierno de Aznar convocó <b>elecciones municipales el 12 de abril de 1931</b>. Ojo con el matiz, que se pregunta mucho: no eran un plebiscito sobre el rey, y en el total de concejales ganaron las candidaturas monárquicas (sobre todo por el voto rural, muy controlado). Pero en <b>41 de las 50 capitales de provincia</b> y en las grandes ciudades ganó la coalición republicano-socialista. Con las ciudades en la calle, sin apoyo del ejército ni de la Guardia Civil, el rey <b>abandonó España</b> (sin abdicar) y el <b>14 de abril de 1931</b> se proclamó la Segunda República, primero en Eibar y en Barcelona (donde Macià proclamó una «República Catalana» dentro de una federación ibérica, que se resolvió con la promesa de un Estatuto) y por la tarde en Madrid.</p>" +
    "<h5>El Gobierno provisional y las Cortes constituyentes</h5>" +
    "<p>Lo presidió <b>Niceto Alcalá-Zamora</b> (republicano conservador y católico), con Azaña en Guerra, Lerroux en Estado, Prieto en Hacienda, Largo Caballero en Trabajo y Maura en Gobernación. Era un gobierno de coalición de republicanos y socialistas, con un objetivo: llegar a unas Cortes constituyentes. Hubo un primer gran susto: el <b>11-12 de mayo de 1931</b>, en Madrid y varias ciudades, grupos incendiaron iglesias y conventos. El Gobierno reaccionó con lentitud y la derecha lo usó para decir que la República era enemiga de la religión. Las elecciones del <b>28 de junio de 1931</b> dieron mayoría amplia a los republicanos de izquierda y a los socialistas, y el PSOE fue el grupo más numeroso.</p>" +
    "<h5>La Constitución de 1931 (9 de diciembre)</h5>" +
    "<p>Tiene 125 artículos. Se aprobó el <b>9 de diciembre de 1931</b>. Es un texto muy avanzado, de la corriente democrática europea de entreguerras (en particular, la Constitución alemana de Weimar). Estas son sus claves:</p>" +
    tabla(["Tema", "Qué dice", "Por qué importa"], [
      ["Régimen", "«República democrática de trabajadores de toda clase» (art. 1); soberanía popular", "Rompe con la monarquía; el adjetivo «de trabajadores» marca una orientación social"],
      ["Poder legislativo", "Cortes de <b>una sola cámara</b> (sin Senado)", "Más ágil, pero deja sin freno a una mayoría de un momento"],
      ["Presidente de la República", "Elegido por 6 años por las Cortes y compromisarios; puede disolver las Cortes (máx. dos veces)", "Gran poder del presidente en la crisis de 1933-1936"],
      ["Sufragio", "Universal desde los <b>23 años</b>, para ambos sexos (art. 36)", "Primera vez que votan las mujeres (1933); voto femenino aprobado el <b>1 de octubre de 1931</b> por 161 votos a 121"],
      ["Religión", "El Estado «no tiene religión oficial» (art. 3); fin de la financiación del clero; disolución de órdenes con voto especial de obediencia a una autoridad distinta del Estado (art. 26); enseñanza laica (art. 48)", "Laicismo: es el punto más discutido y el que más divide a los católicos y a la República"],
      ["Organización territorial", "<b>Estado integral</b>, compatible con la autonomía de municipios y regiones (art. 1)", "Ni unitario ni federal: permite Estatutos de autonomía (art. 11 y siguientes)"],
      ["Derechos y familia", "Igualdad ante la ley, matrimonio civil y divorcio (art. 43), enseñanza primaria gratuita y obligatoria (art. 48)", "Modernización social profunda"],
      ["Economía", "Propiedad privada, pero con posible expropiación forzosa y socialización «por causa de utilidad social» (art. 44)", "Base legal para la reforma agraria"]
    ]) +
    "<p>La Constitución no fue una obra de consenso: tras aprobarse el artículo 26, los diputados agrarios y vasco-navarros abandonaron las Cortes. Ese <b>artículo 26</b> provocó la primera gran crisis: <b>Alcalá-Zamora</b> y el ministro Miguel Maura dimitieron porque lo consideraban persecutorio contra la Iglesia. Alcalá-Zamora fue elegido <b>presidente de la República</b> el <b>10 de diciembre de 1931</b>, y <b>Manuel Azaña</b> pasó a presidir el Gobierno (octubre de 1931). Azaña, líder de Izquierda Republicana, dominará los dos años siguientes.</p>" +
    ojo("«Laico» no es lo mismo que «ateo» ni que «anticatólico»: laico significa que el Estado no tiene religión oficial. La discusión histórica es si algunos artículos (el 26 y el 48) fueron <b>demasiado restrictivos</b> para una sociedad mayoritariamente católica, algo que defendieron en su día republicanos como Alcalá-Zamora y que otros rechazaban por ser medidas contra el poder social de la Iglesia." ) +
    "<h5>Las fuerzas políticas</h5>" +
    "<ul><li><b>Republicanos de izquierda:</b> Izquierda Republicana (Azaña), Acción Republicana, Esquerra Republicana de Catalunya (Macià, Companys).</li>" +
    "<li><b>Republicanos de centro:</b> Partido Republicano Radical (Lerroux), el más antiguo; con los años gira a la derecha.</li>" +
    "<li><b>Socialistas:</b> PSOE (Largo Caballero, Prieto y Besteiro, con tres sensibilidades) y su sindicato, la UGT.</li>" +
    "<li><b>Anarquistas:</b> CNT y FAI; no aceptan el sistema parlamentario y recurren a insurrecciones.</li>" +
    "<li><b>Derechas:</b> monárquicos (Renovación Española, con Calvo Sotelo), carlistas (Comunión Tradicionalista), la <b>CEDA</b> (Gil Robles, 1933; católica y «accidentalista»: acepta la forma de gobierno mientras llegue al poder) y, desde 1933, la <b>Falange</b> de José Antonio Primo de Rivera.</li></ul>";

  // ---------------------------------------------------------------- 2. Bienio reformista
  secciones[1] =
    "<h5>Azaña y la coalición</h5>" +
    "<p>De octubre de 1931 a septiembre de 1933, Azaña gobernó con republicanos de izquierda y socialistas. Su idea: <b>modernizar España desde el Estado</b> y quitar poder a los tres grupos que consideraba un lastre, a saber, la Iglesia, el ejército y los grandes propietarios. Para el programa, hay que pensar en <b>cinco frentes</b>.</p>" +
    tabla(["Reforma", "Qué hizo", "Quién se oponía y por qué"], [
      ["Militar", "Retiro voluntario de oficiales con sueldo íntegro (1931) para reducir un cuerpo de oficiales desproporcionado respecto a la tropa; cierre de la Academia de Zaragoza; fin de la Ley de Jurisdicciones", "Parte de los militares africanistas, que sintieron humillado al ejército; algunos lo ven como el origen de su conspiración"],
      ["Agraria", "<b>Ley de Bases de la Reforma Agraria (9 de septiembre de 1932)</b>: expropiación de latifundios (con indemnización, y sin ella las tierras de los implicados en la sublevación de 1932); el IRA (Instituto de Reforma Agraria) asentaría familias campesinas", "Terratenientes; pero también los jornaleros se impacientaron por su lentitud (poco dinero, mucha burocracia, pocas familias asentadas)"],
      ["Laboral", "Decretos de Largo Caballero (ministro de Trabajo): jornada de 8 horas en el campo, jurados mixtos, términos municipales", "Patronos y propietarios; la CNT, por rechazar el arbitraje del Estado"],
      ["Religiosa", "Disolución de la Compañía de Jesús (enero de 1932), divorcio (marzo de 1932), cementerios civiles, <b>Ley de Confesiones y Congregaciones</b> (junio de 1933) que prohibía a las órdenes enseñar", "Iglesia y católicos; de ahí nace la derecha católica de masas (CEDA)"],
      ["Educativa y cultural", "Gran plan de construcción de escuelas y aumento de maestros; <b>Misiones Pedagógicas</b> (1931), teatro «La Barraca» de Lorca; enseñanza laica", "Sectores católicos; falta de dinero para llegar a todas partes"],
      ["Territorial", "<b>Estatuto de Autonomía de Cataluña</b> (Cortes, 9 de septiembre de 1932): Generalitat con Parlamento propio y Macià como presidente", "Parte del ejército y de la derecha, que veía en ello un riesgo para la unidad de España"]
    ]) +
    "<p>Estas reformas se pensaron para resolver problemas viejos de España (analfabetismo, latifundios, poder militar, poder eclesiástico), pero se hicieron <b>muy deprisa</b>, en plena crisis económica y con medios limitados. Ahí está el debate histórico: ¿eran necesarias y se hicieron mal de forma o de ritmo, o iban demasiado lejos para un país tan dividido? Lo seguro es que provocaron <b>una oposición enérgica por la derecha</b> y <b>desencanto por la izquierda</b>, que las veía insuficientes.</p>" +
    "<h5>Tres desafíos al Gobierno</h5>" +
    "<ul><li><b>La Sanjurjada (10 de agosto de 1932).</b> El general <b>Sanjurjo</b>, con apoyo de monárquicos, intentó un golpe en Sevilla. Fracasó en un día y el Gobierno lo usó para endurecer la reforma agraria. Es el primer pronunciamiento contra la República.</li>" +
    "<li><b>La insurrección anarquista.</b> La CNT-FAI consideró insuficiente la República y organizó levantamientos (Alto Llobregat, enero de 1932; enero de 1933). Con ello, muchos obreros ya veían a la República como un enemigo.</li>" +
    "<li><b>Casas Viejas (enero de 1933).</b> En este pueblo de Cádiz, jornaleros anarquistas proclamaron el «comunismo libertario». La Guardia de Asalto reprimió con dureza y murieron una veintena de personas, en parte tras ser detenidas. El caso desgastó mucho a Azaña ante la opinión pública, que lo acusó de la violencia.</li></ul>" +
    "<h5>El final del bienio</h5>" +
    "<p>En 1933 la coalición se rompió: el PSOE, desencantado, empezaba a pensar en salir; los radicales de Lerroux se aliaban con la derecha; la derecha católica se organizó en la CEDA (marzo de 1933). Además, las elecciones municipales parciales de abril de 1933 fueron un mal presagio para el Gobierno. Tras la derrota en las elecciones al Tribunal de Garantías, Alcalá-Zamora le retiró su confianza y Azaña dimitió el <b>8 de septiembre de 1933</b>; tras un gobierno de Lerroux y otro de Martínez Barrio, se convocaron elecciones generales para el <b>19 de noviembre de 1933</b>.</p>" +
    ojo("La reforma agraria <b>no se «hizo»</b> en su mayor parte: asentó a pocas familias en comparación con las que la necesitaban. Y la Ley de Bases es de <b>1932</b>, no de 1931.") +
    "<h5>Practica: ¿qué reforma es?</h5>" + w("clasificar", "reformas");

  // ---------------------------------------------------------------- 3. Bienio radical-cedista
  secciones[2] =
    "<h5>Las elecciones de noviembre de 1933</h5>" +
    "<p>Fueron las primeras en que votaron las mujeres. Ganó la derecha: la <b>CEDA</b> fue el partido con más diputados y el <b>Partido Radical</b> de Lerroux el segundo. Hubo tres razones que se combinaron: (1) la <b>división de la izquierda</b>: los socialistas fueron solos mientras la derecha formó coaliciones, y la ley electoral (mayoritaria) premiaba a las listas unidas; (2) el <b>desencanto</b> con el Gobierno y la crisis económica; (3) la <b>abstención</b> de muchos anarquistas, que recomendaron no votar. El presidente Alcalá-Zamora no encargó el Gobierno a Gil Robles (CEDA), por dudar de su lealtad al régimen, sino a <b>Lerroux</b>, que gobernó con el apoyo parlamentario de la CEDA.</p>" +
    "<h5>Una política de rectificación</h5>" +
    "<p>Los nombres: la izquierda lo llamó «<b>bienio negro</b>»; la derecha, «<b>bienio rectificador</b>». Conviene usar el término neutro: «bienio radical-cedista». Qué hicieron los gobiernos (Lerroux, Samper, de nuevo Lerroux, Chapaprieta, Portela):</p>" +
    "<ul><li><b>Reforma agraria:</b> se paralizó en la práctica; se aprobó una ley (1935) que redujo expropiaciones y devolvió fincas a sus dueños; subieron los desahucios y bajaron los salarios agrícolas.</li>" +
    "<li><b>Religión y educación:</b> se frenó la aplicación de la ley de congregaciones y se reanudaron los pagos al clero.</li>" +
    "<li><b>Cataluña:</b> conflicto con la Generalitat por la Ley de Contratos de Cultivo (1934), anulada por el Tribunal de Garantías.</li>" +
    "<li><b>Ejército:</b> Gil Robles fue ministro de la Guerra (mayo de 1935), nombró a Franco jefe del Estado Mayor Central y puso a los mandos más conservadores en los puestos clave.</li>" +
    "<li><b>Amnistía</b> para los implicados en la Sanjurjada.</li></ul>" +
    "<h5>Octubre de 1934: Asturias y Cataluña</h5>" +
    "<p>El <b>4 de octubre de 1934</b> entraron en el Gobierno tres ministros de la CEDA. Para la izquierda (y parte de los republicanos) era la señal de que la democracia entraba en manos de un partido que no era claramente republicano; para los socialistas (con sectores como el de Largo Caballero) fue el motivo de la <b>huelga general revolucionaria</b> del 5 de octubre. Tuvo tres escenarios:</p>" +
    "<ol><li><b>Asturias.</b> Los mineros (UGT, CNT y comunistas, bajo el lema «Uníos, Hermanos Proletarios») tomaron la cuenca minera y Oviedo durante unos días y fundaron una organización revolucionaria. El Gobierno envió a la Legión y a los Regulares desde Marruecos, bajo la coordinación del general <b>Franco</b>, con el general López Ochoa sobre el terreno. La insurrección se rindió hacia el 18-19 de octubre. Hubo más de mil muertos (insurrectos, civiles y fuerzas del orden; las cifras se discuten) y miles de detenidos, con denuncias de <b>torturas y ejecuciones</b>; los insurrectos, por su parte, mataron a religiosos y propietarios.</li>" +
    "<li><b>Cataluña.</b> El <b>6 de octubre</b>, <b>Companys</b> proclamó el «Estado Catalán dentro de la República Federal Española». Fue sofocado en una noche, se suspendió el Estatuto y se encarceló al Gobierno de la Generalitat.</li>" +
    "<li><b>Resto de España.</b> La huelga fracasó casi en todas partes por falta de coordinación.</li></ol>" +
    "<p>Octubre de 1934 es un hecho que cada bando interpreta a su modo: la derecha lo llama un intento de revolución para instaurar un régimen comunista; la izquierda, una defensa de la República frente a la entrada de la CEDA. Los historiadores coinciden en que <b>rompió la confianza mutua</b> y que <b>fue un precedente</b> de la guerra: unos aprendieron que hacía falta contener a la izquierda con el ejército; otros, que la derecha no respetaría los avances si volvía al poder.</p>" +
    "<h5>La crisis del centro: estraperlo y disolución</h5>" +
    "<p>En el otoño de 1935 estalló el escándalo del <b>estraperlo</b> (por «Strauss» y «Perlowitz», autores de una ruleta trucada que sobornaron a políticos radicales) y después el «<b>caso Nombela</b>». Hundió al Partido Radical y a Lerroux, el pilar del centro republicano. Alcalá-Zamora se negó otra vez a entregar el Gobierno a Gil Robles y nombró a Portela Valladares, que disolvió las Cortes. Se convocaron elecciones para el 16 de febrero de 1936.</p>" +
    "<h5>Los tres periodos, comparados</h5>" +
    tabla(["", "Bienio reformista", "Bienio radical-cedista", "Frente Popular"], [
      ["Fechas", "Oct. 1931 – sept. 1933", "Dic. 1933 – dic. 1935", "Feb. – jul. 1936"],
      ["Gobierno", "Azaña: izquierda republicana y PSOE", "Lerroux, con apoyo de la CEDA", "Azaña y Casares Quiroga: republicanos de izquierda, con apoyo de PSOE y PCE"],
      ["Orientación", "Reformas de fondo", "Paralización y rectificación", "Reanudar lo del primer bienio y amnistía"],
      ["Principal conflicto", "Sanjurjada, Casas Viejas", "Octubre de 1934", "Violencia política y conspiración militar"]
    ]);

  // ---------------------------------------------------------------- 4. Frente Popular
  secciones[3] =
    "<h5>El pacto del 15 de enero de 1936</h5>" +
    "<p>Después de Asturias, los republicanos de izquierda y los socialistas entendieron que la división les había hecho perder en 1933. En enero de 1936 firmaron el <b>programa del Frente Popular</b> (Izquierda Republicana, Unión Republicana, PSOE, UGT, PCE y otros, como el POUM). Pedía <b>amnistía</b> para los presos de 1934, readmitir a los despedidos y retomar las reformas, sin el programa revolucionario que querían los más a la izquierda. Los anarquistas de la CNT no hicieron campaña por la abstención como en 1933, y muchos votaron.</p>" +
    "<h5>Las elecciones del 16 de febrero de 1936</h5>" +
    "<p>Participó más del 70 % del censo. El resultado en votos fue <b>muy ajustado</b>: el Frente Popular rondó el 48 % y las derechas el 46 % (las cifras varían según cómo se asignen los votos), con un pequeño centro. Pero la ley electoral, que prima a la mayoría, hizo que en <b>escaños</b> el Frente Popular tuviera una ventaja clara (más de 260 de 473 diputados). Los hechos están claros: ganó con legitimidad democrática. La discusión histórica es cuánto de ese resultado fue «real» y cuánto «amplificado» por el sistema y por algunas irregularidades que se denunciaron en provincias.</p>" +
    "<p>Azaña formó un Gobierno solo de republicanos de izquierda (el PSOE, dividido, no entró). La primera medida fue la <b>amnistía</b> y la restitución de la Generalitat; se desplazó de sus destinos a varios generales: <b>Franco</b> a Canarias, <b>Mola</b> a Pamplona y Goded a Baleares. En abril las Cortes destituyeron a <b>Alcalá-Zamora</b> y en mayo <b>Azaña fue elegido presidente de la República</b>; <b>Casares Quiroga</b> pasó a presidir el Gobierno.</p>" +
    "<h5>Primavera de 1936: la violencia y la conspiración</h5>" +
    "<ul><li><b>Campo.</b> Jornaleros ocuparon fincas en Extremadura (marzo): el Gobierno legalizó muchas de esas ocupaciones y aceleró los asentamientos.</li>" +
    "<li><b>Calles.</b> Hubo huelgas, quemas de iglesias y enfrentamientos entre falangistas y militantes de izquierda. Las cifras son discutidas, pero casi todos los estudios hablan de <b>decenas de muertos al mes</b> por violencia política.</li>" +
    "<li><b>Derecha.</b> La CEDA perdió terreno a favor de quienes pedían una salida militar: <b>Calvo Sotelo</b> (monárquico) y la Falange, que había sido declarada ilegal en marzo.</li>" +
    "<li><b>Conspiración militar.</b> Desde la primavera, el general <b>Mola</b> («el Director») coordinó una trama con otros generales (Sanjurjo, Franco, Queipo de Llano, Goded, Cabanellas), con apoyo de monárquicos, carlistas (requetés navarros) y Falange. El plan original era un golpe para imponer un directorio militar.</li></ul>" +
    "<p>El detonante: el <b>12 de julio de 1936</b> falangistas asesinaron al teniente de Asalto José Castillo; en represalia, guardias de asalto y compañeros de Castillo secuestraron y mataron el <b>13 de julio</b> a <b>José Calvo Sotelo</b>, jefe de la oposición monárquica. Fue el asesinato de un diputado por fuerzas del orden, y dio a los conspiradores el pretexto que buscaban; los más indecisos (entre ellos Franco) decidieron sumarse.</p>" +
    ojo("La conspiración militar <b>ya estaba en marcha</b> antes del asesinato de Calvo Sotelo; no fue «una respuesta» a él. Y a la vez, la violencia de la primavera de 1936 es un hecho: ambos datos hay que ponerlos juntos, sin que uno borre al otro.");

  // ---------------------------------------------------------------- 5. Golpe y guerra
  secciones[4] =
    "<h5>El golpe (17-20 de julio de 1936)</h5>" +
    "<p>El <b>17 de julio</b> se sublevó la guarnición de Melilla; el <b>18</b>, Franco en Canarias lanzó un manifiesto y pasó a África (en Tetuán el 19). El 18-19 se alzó la Península: triunfó el golpe en Galicia, Castilla la Vieja, Navarra, Álava, Aragón (parte), Baleares (salvo Menorca), Canarias, Sevilla y Cádiz (con <b>Queipo de Llano</b>); fracasó en <b>Madrid, Barcelona, Valencia, Bilbao, la Cornisa Cantábrica en su mayor parte y Andalucía oriental</b>, donde se mantuvieron fieles unidades del ejército, la Guardia de Asalto y buena parte de la Guardia Civil, junto a las organizaciones obreras que se armaron. El general Sanjurjo, líder simbólico, murió en accidente de avión el 20 de julio.</p>" +
    "<p>El golpe no triunfó del todo, pero tampoco fue derrotado: el resultado fue un país <b>partido en dos zonas</b> y una guerra larga. El Gobierno de la República (Casares Quiroga dimitió y el 19 formó Gobierno <b>Giral</b>) <b>armó a los sindicatos</b> y las milicias, y con ello se debilitó el control del Estado en la zona republicana. En el bando sublevado se creó la <b>Junta de Defensa Nacional</b> (Burgos, 24 de julio de 1936) bajo la presidencia nominal del general <b>Cabanellas</b>.</p>" +
    "<h5>Cómo se llaman los dos bandos</h5>" +
    tabla(["Bando", "Cómo se autodenominaba", "Cómo lo llaman otros", "Cómo hablar en un examen"], [
      ["Los que se sublevaron", "«Nacionales», «Cruzada», «Movimiento»", "«Rebeldes», «facciosos», «fascistas»", "<b>Sublevados</b> o franquistas; «bando nacional» solo entre comillas"],
      ["Los que defendieron al Gobierno", "«Leales», «el Pueblo en armas»", "«Rojos», «gubernamentales»", "<b>Republicanos</b> (o bando republicano)"]
    ]) +
    "<p>Ninguno de los dos bandos era un bloque: en el republicano había socialistas, comunistas, anarquistas, republicanos, nacionalistas vascos y catalanes; en el sublevado, militares, falangistas, carlistas, monárquicos y católicos. Y las dos zonas pronto se estructuraron de modos muy distintos (secciones 8 y 9).</p>";

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Las fases militares de la guerra (1936-1939)", html:
    "<p>No se trata de memorizar batallas, sino de ver una <b>lógica</b>: los sublevados fueron avanzando casi siempre; la República intentó romper el cerco con grandes ofensivas que se quedaron a medias; y el equilibrio de fuerzas se inclinó por el apoyo exterior y el desgaste. Así se divide:</p>" +
    tabla(["Fase", "Fechas", "Qué ocurre"], [
      ["1. Del golpe al asalto de Madrid", "Jul. – nov. 1936", "<b>Columnas de África</b> (Yagüe) cruzan el Estrecho con un puente aéreo (aviones alemanes e italianos) y avanzan por Extremadura: toman <b>Badajoz</b> (14 de agosto) y unen las dos zonas sublevadas; el <b>27 de septiembre</b> toman Toledo y liberan el Alcázar; en octubre se nombra a Franco jefe del Estado y Generalísimo (ver sección 9). En noviembre atacan Madrid: el Gobierno se traslada a Valencia (6 de noviembre) y la <b>Junta de Defensa de Madrid</b> (Miaja, Rojo) resiste con milicianos y llegan las primeras Brigadas Internacionales y el apoyo soviético."],
      ["2. Cercar Madrid", "Feb. – mar. 1937", "Los sublevados intentan rodear Madrid. <b>Jarama</b> (febrero): batalla muy dura, sin ganador claro, pero la carretera de Valencia sigue abierta. <b>Guadalajara</b> (marzo): derrota del cuerpo expedicionario italiano ante el Ejército republicano, una victoria moral para la República. Antes, Málaga cae ante los italianos (febrero)."],
      ["3. La guerra en el norte", "Mar. – oct. 1937", "Franco decide conquistar la franja norte, rica en industria y minas. Bombardeos de <b>Durango</b> y de <b>Guernica</b> (26 de abril) por la Legión Cóndor. Cae <b>Bilbao</b> (19 de junio), <b>Santander</b> (26 de agosto) y <b>Gijón</b> (21 de octubre). La República responde con ofensivas de diversión, como <b>Brunete</b> (julio) y <b>Belchite</b> (agosto-septiembre)."],
      ["4. Teruel y la ruptura en dos", "Dic. 1937 – abr. 1938", "Los republicanos toman Teruel (8 de enero de 1938), pero Franco la recupera el <b>22 de febrero</b>. La <b>ofensiva de Aragón</b> (marzo) abre paso hasta el Mediterráneo en Vinaroz (15 de abril): la zona republicana queda <b>partida en dos</b>, Cataluña por un lado y el centro-sur por otro."],
      ["5. La batalla del Ebro", "25 jul. – 16 nov. 1938", "La República cruza el río para unir las dos zonas y esperar un cambio en la política internacional. Es la <b>batalla más larga y dura</b> (114 días entre el 25 de julio y el 16 de noviembre). Tras el esfuerzo inicial, la superioridad aérea y de artillería sublevada acaba desgastando a las fuerzas republicanas, que se repliegan."],
      ["6. Caída de Cataluña y final", "Dic. 1938 – 1 abr. 1939", "Ofensiva sobre Cataluña desde el <b>23 de diciembre</b>. Cae <b>Barcelona</b> (26 de enero de 1939). Unas 450.000 personas huyen hacia Francia. Francia y Reino Unido reconocen a Franco (27 de febrero). En Madrid, el coronel Casado da un golpe contra Negrín (5 de marzo) para negociar la paz, pero Franco exige rendición incondicional. Los sublevados entran en Madrid el <b>28 de marzo</b>; el <b>1 de abril de 1939</b> Franco firma el último parte de guerra."]
    ]) +
    "<p>Resumen de la lógica: la <b>superioridad en armas y aviación</b> (por el apoyo de Italia y Alemania), la <b>unidad de mando</b> en torno a Franco y el <b>aislamiento internacional</b> de la República explican que la guerra se decantara hacia el bando sublevado. Pero hay otro factor que los historiadores señalan: la República tuvo más población y las ciudades industriales, pero tuvo que organizar un Ejército desde cero en plena crisis revolucionaria, cosa que no consiguió hasta 1937.</p>" +
    "<h5>La guerra total</h5>" +
    "<p>La guerra afectó a toda la población. Hubo <b>bombardeos de ciudades</b> (Madrid, Barcelona en marzo de 1938, Guernica) que sirvieron de ensayo a lo que pasaría en la II Guerra Mundial; hambre en las ciudades republicanas por el bloqueo; y movimientos de refugiados. <b>Guernica</b> es el ejemplo más famoso: su destrucción por aviones alemanes e italianos inspiró el cuadro de Picasso para el Pabellón de la República en la Exposición de París de 1937.</p>" +
    w("hesp10_linea") });

  nuevas.push({ h: "7. La dimensión internacional", html:
    "<p>La Guerra Civil española fue desde el principio un asunto <b>internacional</b>: se leyó como un ensayo del enfrentamiento entre democracias, fascismos y comunismo que llegaría en 1939. Por eso la ayuda exterior fue decisiva.</p>" +
    "<h5>La No Intervención</h5>" +
    "<p>En agosto de 1936, por iniciativa de <b>Francia</b> (con el gobierno del Frente Popular de Léon Blum) y del <b>Reino Unido</b>, se aprobó un acuerdo de <b>No Intervención</b>: los países firmantes (27 países, incluidos Alemania, Italia y la URSS) se comprometían a no enviar armas a ninguno de los bandos. Se creó el Comité de Londres para vigilarlo (septiembre de 1936). Las razones: el miedo a que el conflicto se extendiera por Europa, la desconfianza de los conservadores británicos hacia un Gobierno con comunistas y anarquistas, y el miedo francés a una guerra civil en casa. El resultado fue <b>desigual</b>: Alemania, Italia y Portugal ayudaron a los sublevados sin disimulo, la URSS ayudó a la República, y Francia y Reino Unido cumplieron de verdad, lo que perjudicó sobre todo a la República, que era el Gobierno legítimo y no podía comprar armas con libertad. La única ayuda oficial importante a la República fue la de <b>México</b> (Cárdenas).</p>" +
    tabla(["", "Bando sublevado", "Bando republicano"], [
      ["Apoyo militar", "<b>Italia</b> (Corpo Truppe Volontarie, decenas de miles de soldados, aviación) y <b>Alemania</b> (Legión Cóndor: aviación y asesores)", "<b>URSS</b> (aviones, tanques, asesores), desde octubre de 1936, a cambio de las reservas de oro del Banco de España; compras en el mercado negro"],
      ["Voluntarios", "Portugal (los «Viriatos»), irlandeses, rumanos", "<b>Brigadas Internacionales</b>: unos 35.000 voluntarios de decenas de países, organizados por la Internacional Comunista desde octubre de 1936, con base en Albacete"],
      ["Apoyo financiero y diplomático", "Alemania e Italia reconocieron al Gobierno de Franco en noviembre de 1936; ayuda en créditos", "México; sin créditos exteriores abundantes; ayuda humanitaria de organizaciones obreras de todo el mundo"],
      ["Democracias", "Reconocen a Franco en febrero de 1939", "Mantienen la No Intervención y no la ayudan"]
    ]) +
    "<p>Los motivos de cada potencia: <b>Mussolini</b> buscaba prestigio y bases en el Mediterráneo; <b>Hitler</b> quería probar su ejército y su aviación y asegurarse materias primas (hierro, piritas); <b>Stalin</b> quiso apoyar a la República sin enemistarse del todo con Francia y Reino Unido (necesarios frente a Alemania). Cuando el <b>Pacto de Múnich</b> (septiembre de 1938) mostró que las democracias cedían ante Hitler, la República perdió su última esperanza de que el conflicto español se convirtiera en una guerra europea. En <b>noviembre de 1938</b> las Brigadas Internacionales fueron retiradas (despedida de Barcelona el 28 de octubre).</p>" +
    ojo("No digas «Alemania e Italia contra la URSS» como si fuera un duelo igual: la ayuda alemana e italiana fue más constante y llegó sin interrupciones, mientras la soviética tenía que cruzar mares vigilados y llegó con menos regularidad. Además, las Brigadas eran voluntarios, no soldados enviados por sus Gobiernos.") });

  nuevas.push({ h: "8. La zona republicana: del Estado débil a la revolución y la resistencia", html:
    "<p>El golpe dejó al Gobierno sin el ejército y la policía en buena parte del territorio. Tres consecuencias:</p>" +
    "<ul><li><b>Poder en la calle.</b> Sindicatos y partidos obreros (UGT, CNT, comités de milicias) tomaron el control en muchas ciudades y pueblos; surgieron milicias populares y comités locales.</li>" +
    "<li><b>Revolución social.</b> En Cataluña y Aragón (y en partes de Levante y Andalucía) se <b>colectivizaron</b> fábricas y tierras; en Barcelona, la CNT controló buena parte de la industria. Esto fue bandera para unos (la revolución) y fuente de enfrentamiento para otros.</li>" +
    "<li><b>Violencia en la retaguardia.</b> En los meses de verano y otoño de 1936, en la zona republicana hubo miles de asesinatos de sacerdotes, religiosos y personas consideradas «de derechas» por grupos incontrolados y por tribunales populares. El Gobierno intentó contenerla y la fue reduciendo desde finales de 1936. Entre las víctimas hay unos <b>6.800 eclesiásticos</b> (cifra de los estudios más conocidos), 13 de ellos obispos, y muchos laicos.</li></ul>" +
    "<h5>Los gobiernos</h5>" +
    tabla(["Gobierno", "Fechas", "Rasgos"], [
      ["Giral", "Jul. – sept. 1936", "Republicanos de izquierda; armó a los sindicatos; gobierno de emergencia"],
      ["<b>Largo Caballero</b>", "Sept. 1936 – mayo 1937", "Presidente desde el 4 de septiembre de 1936. Socialistas, republicanos y comunistas (después también la CNT, en noviembre); traslado a Valencia (6 de noviembre de 1936); prioridad: ganar la guerra y recuperar el control"],
      ["<b>Negrín</b>", "Mayo 1937 – mar. 1939", "Presidente desde el 17 de mayo de 1937. Socialista moderado; gobierno de unidad con comunistas; Ejército Popular reforzado; Gobierno a Barcelona (octubre de 1937); «<b>resistir es vencer</b>», esperando una guerra europea; Trece Puntos (1938)"]
    ]) +
    "<p>El punto de inflexión interno fueron los <b>Hechos de Mayo de 1937</b> en Barcelona (3-8 de mayo): combates entre la CNT y el POUM (partidarios de continuar la revolución) y el Gobierno junto con el PCE y el PSUC (que decían que había que ganar la guerra antes que hacer la revolución). Terminaron con unos pocos cientos de muertos, cayó Largo Caballero y comenzó el Gobierno de <b>Negrín</b>, con el POUM perseguido (su líder Andreu Nin fue asesinado en junio). Desde entonces, se reconstruyó un Estado y un <b>Ejército Popular</b> con mando unificado.</p>" +
    "<p><b>Autonomías:</b> el Estatuto de Cataluña volvió a regir y el Estatuto del País Vasco se aprobó el 1 de octubre de 1936, con <b>José Antonio Aguirre</b> como primer lehendakari, que gobernó hasta la caída de Bilbao (1937). El Gobierno vasco fue católico y conservador, fiel a la República, lo que demuestra que ni todos los católicos ni todos los conservadores estuvieron en el bando sublevado.</p>" });

  nuevas.push({ h: "9. La zona sublevada: del golpe al Estado de Franco", html:
    "<p>En el bando sublevado el poder se concentró rápido en un solo mando. Los pasos:</p>" +
    "<ol><li><b>Junta de Defensa Nacional</b> (Burgos, 24 de julio de 1936), presidida por el general Cabanellas. Declaró el estado de guerra y suspendió la Constitución, los partidos y los sindicatos.</li>" +
    "<li><b>1 de octubre de 1936</b>: Franco, que ya mandaba el ejército de África y tenía los apoyos de Italia y Alemania, fue nombrado <b>Generalísimo y jefe del Gobierno del Estado</b>, con poderes ilimitados «mientras dure la guerra». Se imponía por la desaparición de otros líderes: Sanjurjo murió en julio de 1936, <b>José Antonio Primo de Rivera</b> fue fusilado en Alicante por los republicanos (20 de noviembre de 1936) y <b>Mola</b> murió en accidente (junio de 1937).</li>" +
    "<li><b>Decreto de Unificación (19 de abril de 1937)</b>: Franco fundió a Falange y a los carlistas en un único partido, <b>FET y de las JONS</b>, bajo su mando personal. Falangistas y carlistas se vieron obligados a aceptarlo; los que se negaron fueron encarcelados. Es el germen del partido único del franquismo.</li>" +
    "<li><b>Primer Gobierno regular</b> (30 de enero de 1938), con Ramón Serrano Suñer (cuñado de Franco) como figura clave. Leyes y símbolos nuevos: <b>Fuero del Trabajo</b> (9 de marzo de 1938), derogación de la legislación republicana (divorcio, matrimonio civil, reforma agraria, Estatutos), la <b>Ley de Responsabilidades Políticas</b> (9 de febrero de 1939).</li></ol>" +
    "<p><b>La Iglesia</b> apoyó al bando sublevado: la carta colectiva de los obispos (julio de 1937) justificaba el alzamiento, y la propaganda habló de «<b>Cruzada</b>». La Iglesia vio la persecución sufrida y el laicismo republicano; los sublevados le devolvieron su papel educativo y su financiación. <b>Terror y represión:</b> desde el principio hubo ejecuciones sin garantías de maestros, alcaldes, sindicalistas y militantes de izquierda (por ejemplo, en Badajoz en agosto de 1936 y el asesinato de Lorca), con una violencia organizada desde las autoridades militares.</p>" +
    tabla(["", "Zona republicana", "Zona sublevada"], [
      ["Mando", "Varios gobiernos (Giral, Largo Caballero, Negrín); poder disperso al principio", "Mando único en Franco desde octubre de 1936"],
      ["Partidos", "Pluralismo (con tensiones entre ellos)", "Partido único FET y de las JONS (abril de 1937)"],
      ["Economía", "Colectivizaciones y control obrero; luego dirigismo estatal", "Economía de guerra bajo mando militar; devolución de propiedades; organización sindical única"],
      ["Iglesia", "Persecución religiosa por grupos y milicias; el Gobierno intentó frenarla", "Apoyo mutuo; «Cruzada»"],
      ["Violencia en la retaguardia", "Al principio, incontrolada; luego, de los tribunales", "Organizada desde el mando militar; continuó tras la guerra"]
    ]) });

  nuevas.push({ h: "10. Consecuencias: víctimas, exilio y represión", html:
    "<p>Las cifras de este tema son <b>estimaciones</b>; los historiadores discrepan y se van revisando. Lo importante es dar el orden de magnitud y reconocer la incertidumbre.</p>" +
    "<ul><li><b>Víctimas.</b> Se calcula que murieron entre <b>300.000 y 600.000</b> personas, contando combates, bombardeos, hambre y violencia en la retaguardia. Los estudios sitúan la <b>violencia en la retaguardia</b> en torno a unas <b>50.000 víctimas en la zona republicana</b> (la mayoría en 1936) y en <b>más de 100.000 en la zona sublevada</b> (contando la posguerra). Estas cifras se discuten y no son exactas.</li>" +
    "<li><b>Exilio.</b> Unas <b>450.000 personas</b> cruzaron los Pirineos entre enero y febrero de 1939 (la «Retirada»). En Francia, muchos fueron internados en campos de refugiados (Argelès-sur-Mer, Saint-Cyprien). Otros salieron desde Alicante y por mar hacia América: <b>México</b> acogió a unas veinte mil personas o más, en parte gracias al presidente Cárdenas; Neruda organizó el barco <i>Winnipeg</i> hacia Chile. Entre ellos hubo científicos, escritores y artistas: la cultura de la Edad de Plata quedó descabezada (Antonio Machado murió en Collioure en 1939; García Lorca había sido asesinado en 1936).</li>" +
    "<li><b>Represión de posguerra.</b> Consejos de guerra sumarísimos, miles de fusilamientos, cárceles y campos de trabajo, depuración de funcionarios y maestros, y la <b>Ley de Responsabilidades Políticas</b> (9 de febrero de 1939), que castigaba retroactivamente a quien se hubiera opuesto al «Movimiento». Muchos huidos vivieron escondidos años (los «topos»).</li>" +
    "<li><b>Economía y sociedad.</b> Destrucción de ciudades, puentes, ferrocarriles y fábricas; pérdida de población activa y de cualificados por la muerte y el exilio; hambre y racionamiento en los años 40 (la «<b>autarquía</b>», tema 11); descenso del nivel de vida de la mayoría. La renta por habitante no recuperó el nivel de 1935 hasta los años 50.</li>" +
    "<li><b>Política.</b> Fin de la democracia y de la autonomía de Cataluña y País Vasco; comienzo de la dictadura de Franco (tema 11), que durará hasta 1975.</li></ul>" +
    "<p>Una cuestión de memoria: durante décadas el franquismo celebró solo a sus víctimas y silenció a las otras; la recuperación de la memoria de ambas, y el recuerdo del exilio y de las fosas comunes, es parte del debate público desde la democracia (por ejemplo, la <i>Ley de Memoria Histórica</i> de 2007).</p>" });

  nuevas.push({ h: "11. Hechos e interpretaciones: cómo hablar de la Guerra Civil", html:
    "<p>En la PAU te piden rigor, no que tomes partido. La clave es separar <b>hechos</b> (fechas, leyes, resultados, que se comprueban) de <b>interpretaciones</b> (explicaciones que se discuten).</p>" +
    tabla(["Hechos (no se discuten)", "Interpretaciones (se discuten)"], [
      ["Elecciones del 16 de febrero de 1936 las gana el Frente Popular", "Cuánto contribuyeron la ley electoral y las irregularidades al resultado en escaños"],
      ["El 17-18 de julio un sector del ejército se sublevó contra el Gobierno de la República", "Si el golpe fue una reacción a la violencia y al riesgo de revolución, o una conspiración planeada desde antes (y ambas cosas pueden ser parcialmente ciertas)"],
      ["Alemania e Italia ayudaron a Franco; la URSS a la República; Francia y Reino Unido no intervinieron", "Cuánto pesó la ayuda extranjera en el resultado, frente a factores internos"],
      ["En ambas zonas hubo violencia en la retaguardia", "Cuántas víctimas hubo en cada una, y hasta qué punto la violencia fue organizada o espontánea"]
    ]) +
    "<h5>Tres grandes interpretaciones sobre las causas</h5>" +
    "<ul><li><b>Fracaso de la democracia por polarización:</b> los extremos de ambos lados (revolucionarios y golpistas) y la falta de una cultura de compromiso erosionaron la República. Se estudia mucho la <b>violencia política</b> y el fracaso del centro.</li>" +
    "<li><b>Golpe contra una República reformadora:</b> subrayan que fueron los militares y las élites tradicionales (latifundistas, Iglesia, ejército) quienes rompieron la legalidad para frenar reformas sociales.</li>" +
    "<li><b>Conflicto de larga duración:</b> la guerra tiene raíces profundas (desigualdad agraria, el problema religioso, el poder militar, los nacionalismos periféricos) y se acelera por la crisis de los años 30 y el clima europeo.</li></ul>" +
    "<p>Son lecturas que se combinan. Un buen examen reconoce que <b>hubo un golpe de Estado contra un Gobierno legítimo</b> (hecho) y que <b>esa decisión tuvo causas</b> que se explican (interpretación), sin usar palabras de un bando. Además, evita decir «guerra entre hermanos», «cruzada» o «alzamiento glorioso»: son valoraciones, no descripciones.</p>" });

  nuevas.push({ h: "12. Comentario de fuente resuelto: la Constitución de 1931", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Constitución de la República Española, 9 de diciembre de 1931; <b>fragmento adaptado</b> de los artículos 1, 3, 26 y 36, resumido con […]):<br><em>«España es una República democrática de trabajadores de toda clase, que se organiza en régimen de Libertad y Justicia. […] La República constituye un Estado integral, compatible con la autonomía de los Municipios y las Regiones. […] El Estado español no tiene religión oficial. […] Todas las confesiones religiosas serán consideradas como Asociaciones sometidas a una ley especial. El Estado, las regiones, las provincias y los Municipios no mantendrán, favorecerán, ni auxiliarán económicamente a las Iglesias, Asociaciones e Instituciones religiosas. […] Los ciudadanos de uno y otro sexo, mayores de veintitrés años, tendrán los mismos derechos electorales conforme determinen las leyes.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico-político</b> (una constitución), de carácter público y normativo. Autor: las <b>Cortes constituyentes</b> elegidas en junio de 1931. Destinatarios: los ciudadanos y los poderes públicos. Finalidad: definir el régimen, los derechos y la organización del Estado.</li>" +
    "<li><b>2. Contexto.</b> Primer año de la Segunda República, proclamada el 14 de abril de 1931 tras la caída de la monarquía de Alfonso XIII y la Dictadura de Primo de Rivera. Coalición de republicanos de izquierda y socialistas, crisis económica mundial y una Iglesia con enorme peso en la educación y la vida social.</li>" +
    "<li><b>3. Ideas.</b> (a) <b>Régimen republicano y democrático</b>, con soberanía popular. (b) <b>Estado integral</b>, ni unitario ni federal: permite autonomías regionales mediante Estatutos. (c) <b>Laicismo</b>: sin religión oficial, sin financiación pública a la Iglesia y con una ley especial para las confesiones (en el artículo 26 se añade la disolución de las órdenes con voto especial de obediencia a una autoridad distinta del Estado, que se aplicó a los jesuitas). (d) <b>Sufragio universal</b> sin distinción de sexo desde los 23 años (se votó el 1 de octubre de 1931 por 161 votos a 121; debatieron Clara Campoamor, a favor, y Victoria Kent, que pedía esperar por temor a que las mujeres votaran a la derecha).</li>" +
    "<li><b>4. Relación con el tema.</b> Es la base del <b>bienio reformista</b> (1931-1933): de ella salen la reforma religiosa (divorcio, Ley de Congregaciones), educativa, el Estatuto de Cataluña (1932) y, con el voto femenino, las elecciones de 1933. El artículo 26 provocó la dimisión de Alcalá-Zamora y alejó a muchos católicos de la República; en 1934-1935 el centro-derecha frenó parte de lo legislado, y el Frente Popular lo retomó en 1936.</li>" +
    "<li><b>5. Conclusión.</b> Una constitución democrática y avanzada, comparable a las europeas de su tiempo, que reconoció derechos nuevos (voto de las mujeres, divorcio, laicismo y autonomías). Pero no fue una constitución de consenso: sus artículos religiosos y la ley electoral dividieron al país, y la República no consiguió que la derecha católica la sintiera propia.</li></ol>" +
    ojo("Errores típicos: (1) decir que el voto femenino se estrenó en 1931 (se votó la ley en 1931, pero las mujeres votaron por primera vez en <b>noviembre de 1933</b>); (2) llamar a la Constitución «federal»; (3) olvidar el contexto de 1931 y llevarlo a la guerra de 1936; (4) opinar sobre si el laicismo era «bueno» o «malo» en vez de explicar su contenido y sus efectos.") +
    "<p><b>Y si el documento es otro.</b> Con el <b>Pacto del Frente Popular</b> (enero de 1936; <b>fragmento adaptado</b>: amnistía para los presos políticos y restablecimiento de la legislación del primer bienio): texto político de una coalición electoral, contexto posterior a Asturias y a la caída del centro, idea de volver a las reformas sin revolución. Con una <b>fotografía o cartel</b> (por ejemplo, el cartel «No pasarán»): describe lo que se ve, di quién lo hizo y para quién, y relaciónalo con el sitio de Madrid (noviembre de 1936). Con el <b>Guernica</b> de Picasso (1937): explica su origen (el bombardeo de abril de 1937 y el Pabellón de la República en París) y su sentido universal contra la guerra. Con un <b>mapa</b> de la guerra: indica cuál es la situación (por ejemplo, mapa de julio de 1936, finales de 1937 o de 1938) y qué regiones controla cada bando.</p>" });

  nuevas.push({ h: "13. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Estructura: <b>introducción → desarrollo → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. La Constitución de 1931 y el bienio reformista", "Respuesta modelo:", [
      "<b>Contexto.</b> Proclamación de la República (14 de abril de 1931), Gobierno provisional y Cortes constituyentes (28 de junio de 1931).",
      "<b>Constitución (9 de diciembre de 1931).</b> República democrática, Estado integral, laicismo (arts. 3 y 26), sufragio universal desde los 23 años, una sola cámara.",
      "<b>Reformas de Azaña.</b> Militar, agraria (1932), religiosa, educativa y Estatuto de Cataluña (1932).",
      "<b>Oposición.</b> Sanjurjada (1932), Casas Viejas (1933), rechazo de la Iglesia, de los terratenientes y de parte del ejército; críticas de la izquierda por la lentitud.",
      "<b>Conclusión.</b> Intento de modernizar España desde el Estado que polarizó al país."
    ]) +
    ejemplo("Pregunta 2. El bienio radical-cedista y la Revolución de Octubre de 1934", "Respuesta modelo:", [
      "<b>Elecciones de 1933.</b> Gana la derecha por la división de la izquierda y el desencanto.",
      "<b>Política.</b> Paralización de reformas (agraria y religiosa); Lerroux y Gil Robles.",
      "<b>Octubre de 1934.</b> Entrada de la CEDA, huelga general; Asturias (reprimida con el ejército) y Companys en Cataluña.",
      "<b>Final.</b> Estraperlo y disolución de las Cortes; elecciones de febrero de 1936.",
      "<b>Conclusión.</b> Octubre de 1934 rompió la confianza entre derecha e izquierda."
    ]) +
    ejemplo("Pregunta 3. El golpe de julio de 1936 y la dimensión internacional", "Respuesta modelo:", [
      "<b>Causas.</b> Polarización, violencia política, conspiración militar desde primavera (Mola), asesinato de Calvo Sotelo como detonante.",
      "<b>Golpe.</b> 17-18 de julio; triunfa en unas zonas y fracasa en otras: país dividido en dos.",
      "<b>Internacionalización.</b> No Intervención (Francia y Reino Unido); ayuda alemana e italiana a los sublevados; URSS y Brigadas a la República.",
      "<b>Conclusión.</b> El apoyo exterior fue decisivo para que el golpe se convirtiera en una guerra larga."
    ]) +
    ejemplo("Pregunta 4. Desarrollo de la guerra y consecuencias", "Respuesta modelo:", [
      "<b>Fases.</b> Madrid (1936), Jarama y Guadalajara (1937), norte (1937), Teruel (1938), Ebro (1938), Cataluña (1939); fin el 1 de abril de 1939.",
      "<b>Dos zonas.</b> República: revolución social, Largo Caballero y Negrín. Sublevados: Franco jefe del Estado (1936) y Decreto de Unificación (1937).",
      "<b>Consecuencias.</b> Cientos de miles de muertos, exilio, represión, destrucción económica y dictadura.",
      "<b>Conclusión.</b> Una guerra que cerró la experiencia democrática y marcó cuatro décadas."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz10") + w("orden", "orden10") + w("quiz", "errores") + w("tarjetas", "tarjetas10") });

  B.parte.hesp10a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
