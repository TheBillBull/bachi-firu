/* ============================================================
   Historia de España · ampliaciones · Tema 14: Los gobiernos constitucionales (1979-actualidad)
   (parte A: teoría. Parte B, historia_esp_t14b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)
   La Transición y la Constitución son del tema 13; la política exterior y la integración europea, del tema 15:
   aquí solo aparecen como hitos de gobierno. El relato se cierra en noviembre de 2023 (lo posterior carece de perspectiva).

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Gobiernos de UCD, dimisión de Suárez y 23-F → sección 1 ampliada, cronología del golpe y comentario del mensaje del Rey.
   2. Por qué 1982 consolida la democracia (alternancia y mayoría absoluta) → sección 2 y tabla de elecciones.
   3. Gobiernos de Felipe González: modernización, reconversión, OTAN, CEE, huelga de 1988, Expo/JJ. OO., GAL y corrupción → sección 3.
   4. Aznar: euro, fin de la mili, Irak, 11-M; Zapatero: leyes sociales y crisis; Rajoy y Sánchez → sección 4 y tabla comparada (sección 9).
   5. Estado de las Autonomías: pactos de 1981, LOAPA, Estatut, crisis catalana de 2017 y artículo 155 → sección 7.
   6. ETA: de la dictadura al cese (2011) y la disolución (2018); otros terrorismos (11-M) → sección 8.
   7. Crisis de 2008: causas, recortes, rescate bancario, paro, 15-M y fin del bipartidismo → sección 5 y 10.
   8. Mecanismos constitucionales (investidura, moción de censura constructiva, art. 155, estados de alarma) → sección 6.
   9. Cronología y orden de las legislaturas → línea del tiempo interactiva hesp14_linea y ejercicios de ordenar.
   10. Hechos frente a interpretaciones y prudencia con lo reciente → sección 11.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t14/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. UCD y 23-F
  secciones[0] =
    "<h5>Del consenso al desgaste</h5>" +
    "<p>Aprobada la Constitución (tema 13), Suárez disolvió las Cortes y convocó <b>elecciones generales el 1 de marzo de 1979</b>: la UCD ganó con 168 escaños de 350, sin llegar a la mayoría absoluta (176), y Suárez formó Gobierno con apoyos puntuales. Un mes después, el <b>3 de abril de 1979</b>, se celebraron las primeras <b>elecciones municipales</b> de la democracia, con un resultado que dio muchas alcaldías a PSOE y PCE.</p>" +
    "<p>La UCD era una coalición de grupos (democristianos, liberales, socialdemócratas, ex-franquistas reformistas) unida por Suárez y por la tarea de la Transición. Una vez hecha la Constitución, cada «familia» tiraba para un lado: divorcio, política autonómica, relación con la Iglesia, política económica. A ello se sumaban la <b>crisis económica</b> (paro creciente tras la crisis del petróleo), el <b>terrorismo</b> (los años 1978-1980 fueron los más sangrientos de ETA) y el malestar en una parte del Ejército.</p>" +
    "<h5>La construcción de las autonomías, primeros pasos</h5>" +
    "<p>Los Estatutos de Cataluña (Sau) y del País Vasco (Guernica) se aprobaron el <b>18 de diciembre de 1979</b>. Andalucía quiso seguir la vía rápida del artículo 151 y lo consiguió en el referéndum del <b>28 de febrero de 1980</b>. Galicia tuvo su Estatuto en 1981. El proceso se detalla en la sección 7.</p>" +
    "<h5>La dimisión de Suárez y el 23-F</h5>" +
    "<p>Suárez, sin apoyo en su partido ni en los demás, <b>dimitió el 29 de enero de 1981</b> (dijo que lo hacía para que la democracia no fuera «un paréntesis» en la historia de España). La UCD propuso a <b>Leopoldo Calvo-Sotelo</b> y la sesión de investidura se convocó en el Congreso para el 23 de febrero.</p>" +
    tabla(["Hora / fecha", "Qué ocurrió el 23-F"], [
      ["Tarde del <b>23 de febrero de 1981</b>", "Durante la votación de investidura, el teniente coronel de la Guardia Civil <b>Antonio Tejero</b> entra en el Congreso con guardias civiles armados y retiene a diputados y Gobierno"],
      ["Esa tarde", "En Valencia, el capitán general <b>Jaime Milans del Bosch</b> declara el estado de excepción y saca los tanques a la calle. El general <b>Alfonso Armada</b>, antiguo secretario del Rey, intenta presentarse como «solución»"],
      ["Madrugada del 24", "El Rey Juan Carlos, como jefe supremo de las Fuerzas Armadas, ordena por teléfono a los capitanes generales que no apoyen el golpe y, hacia la una de la madrugada, aparece en televisión para declarar que la Corona no tolerará acciones contra el orden constitucional (comentario en la sección 12)"],
      ["Mediodía del 24", "Tejero se rinde y los diputados quedan libres; el golpe fracasa"]
    ]) +
    "<p>El golpe fracasó porque la <b>mayoría del Ejército obedeció al Rey</b>, no había un apoyo social, y los partidos y la prensa se mantuvieron fieles a la Constitución. Los principales jefes fueron juzgados y condenados por la jurisdicción militar. Pocos días después, el <b>25 de febrero de 1981</b>, Calvo-Sotelo fue investido presidente.</p>" +
    "<h5>El Gobierno de Calvo-Sotelo (1981-1982)</h5>" +
    "<p>Fue un Gobierno de transición y de debilidad: la UCD se descomponía (Suárez fundaría otro partido, el CDS). Aun así tomó decisiones de calado: la <b>Ley del Divorcio</b> (<b>7 de julio de 1981</b>), los <b>pactos autonómicos</b> con el PSOE (<b>31 de julio de 1981</b>) y el <b>ingreso en la OTAN el 30 de mayo de 1982</b>, sin consulta popular, lo que el PSOE criticó y prometió luego someter a referéndum. Calvo-Sotelo convocó elecciones anticipadas para octubre de 1982.</p>" +
    ojo("La dimisión de Suárez (29 de enero de 1981) es <b>anterior</b> al golpe (23 de febrero): el golpe ocurre durante la investidura de su sucesor. Y no confundas al Rey con los golpistas: el 23-F se estudia como un golpe fracasado <b>contra</b> la democracia, que la Corona ayudó a frenar.") +
    "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");

  // ---------------------------------------------------------------- 2. 1982
  secciones[1] =
    "<h5>El hundimiento de la UCD y el cambio de 1982</h5>" +
    "<p>En las elecciones del <b>28 de octubre de 1982</b> el PSOE de <b>Felipe González</b> obtuvo <b>202 escaños de 350</b>, la mayor mayoría absoluta hasta entonces, con una participación muy alta (cerca del 80 %). Alianza Popular, de Manuel Fraga, pasó a ser la segunda fuerza y la UCD se hundió hasta casi desaparecer (se disolvió en 1983). También bajó el PCE. Se hablaba del «cambio»: fue el primer Gobierno de izquierda desde la Segunda República y Felipe González fue investido el <b>2 de diciembre de 1982</b>.</p>" +
    "<h5>Por qué 1982 se considera la consolidación</h5>" +
    "<ul><li><b>Alternancia pacífica:</b> el poder pasó de un partido de centro-derecha, heredero de la reforma desde dentro, a un partido de izquierda, sin traumas.</li>" +
    "<li><b>Aceptación por el Ejército y por todos los partidos:</b> año y medio después del 23-F, el nuevo Gobierno gobernó sin amenaza militar.</li>" +
    "<li><b>Reorganización del sistema de partidos:</b> aparece un partido predominante (PSOE) y una oposición de centro-derecha en reconstrucción (AP, luego PP).</li>" +
    "<li><b>Participación:</b> las elecciones movilizaron a la mayor parte del electorado.</li></ul>" +
    "<p>Una definición útil para el examen: una democracia está <b>consolidada</b> cuando los actores políticos aceptan que el poder cambia solo por las urnas. Eso es lo que se vio en 1982.</p>" +
    tabla(["Elecciones", "Ganó", "Escaños (de 350)", "Resultado"], [
      ["1 de marzo de 1979", "UCD (Suárez)", "168", "Mayoría relativa; segunda: PSOE"],
      ["28 de octubre de 1982", "PSOE (González)", "202", "Mayoría absoluta; hundimiento de la UCD"],
      ["6 de junio de 1993", "PSOE (González)", "159", "Sin mayoría absoluta; pacto con CiU"],
      ["3 de marzo de 1996", "PP (Aznar)", "156", "Mayoría relativa; pacto con CiU, PNV y CC"],
      ["12 de marzo de 2000", "PP (Aznar)", "183", "Mayoría absoluta"],
      ["14 de marzo de 2004", "PSOE (Zapatero)", "164", "Mayoría relativa, tras el 11-M"],
      ["20 de noviembre de 2011", "PP (Rajoy)", "186", "Mayoría absoluta, en plena crisis"],
      ["23 de julio de 2023", "PP (137), PSOE (121)", "137 / 121", "Ninguno alcanza los 176; investidura el 16 de noviembre"]
    ]) +
    ojo("Mayoría absoluta = <b>176 diputados</b> (la mitad más uno de 350). «Ganar las elecciones» no significa tenerla: en 1979, 1993, 1996, 2004 y 2023, quien ganó necesitó pactos o apoyos para gobernar.");

  // ---------------------------------------------------------------- 3. PSOE 1982-1996
  secciones[2] =
    "<h5>Cuatro legislaturas del PSOE</h5>" +
    "<p>Felipe González gobernó <b>14 años (1982-1996)</b> con mayoría absoluta en 1982 y 1986 (en 1989 se quedó a un escaño de ella) y, tras las elecciones del <b>6 de junio de 1993</b>, en minoría con el apoyo de CiU y PNV. Su programa fue de <b>modernización</b> económica, social y administrativa, con un mensaje de pragmatismo.</p>" +
    "<h5>Política económica: ajuste y reconversión</h5>" +
    "<p>Para modernizar la economía y prepararse para Europa, el Gobierno inició la <b>reconversión industrial</b> (Ley de Reconversión y Reindustrialización de 1984): cierre o recorte de sectores en crisis (siderurgia, astilleros, minería) con un coste social alto de despidos y prejubilaciones. En la reconversión, el paro llegó a rondar el 20 % a mediados de los 80. Después vino un fuerte crecimiento (1986-1991) con la entrada en la CEE y la llegada de capital extranjero, y la peseta ingresó en el Sistema Monetario Europeo en 1989. La recesión de 1992-1993 (con devaluaciones de la peseta) llevó el paro a cerca del 24 % en 1994.</p>" +
    "<h5>Reformas sociales y del Estado</h5>" +
    tabla(["Reforma", "Fecha", "Qué hizo"], [
      ["Ley Orgánica del Derecho a la Educación (LODE)", "3 de julio de 1985", "Reguló los conciertos educativos y la participación en los centros"],
      ["Despenalización parcial del aborto", "5 de julio de 1985", "Tres supuestos: violación, riesgo para la salud de la madre y malformaciones del feto"],
      ["Ley General de Sanidad", "25 de abril de 1986", "Creó el Sistema Nacional de Salud, de acceso universal y financiado con impuestos"],
      ["LOGSE", "3 de octubre de 1990", "Alargó la educación obligatoria hasta los 16 años (ESO)"],
      ["Pensiones no contributivas y Ley de Reforma Universitaria", "1983-1990", "Ampliaron el Estado del bienestar y el acceso a la universidad"]
    ]) +
    "<p>También se reformaron las Fuerzas Armadas (control civil, reducción de plantillas y modernización) y la Administración, y se consolidó el Estado de las Autonomías.</p>" +
    "<h5>Hitos de la política internacional (se estudian a fondo en el tema 15)</h5>" +
    "<ul><li><b>OTAN:</b> el PSOE había criticado el ingreso de 1982 y prometió un referéndum. El <b>12 de marzo de 1986</b> se preguntó por la permanencia con tres condiciones (no entrar en la estructura militar integrada, prohibir armas nucleares en España y reducir la presencia militar de EE. UU.): ganó el «sí» con algo más del 52 %, con un 40 % en contra y una participación cercana al 60 %. (España entraría en la estructura militar integrada en 1999, con Aznar.)</li>" +
    "<li><b>CEE:</b> el Tratado de Adhesión se firmó el <b>12 de junio de 1985</b> y España ingresó el <b>1 de enero de 1986</b>, junto con Portugal.</li></ul>" +
    "<h5>El año 1992 y la imagen de España</h5>" +
    "<p>En 1992 coincidieron la <b>Exposición Universal de Sevilla</b> (inaugurada el <b>20 de abril de 1992</b>), los <b>Juegos Olímpicos de Barcelona</b> (inaugurados el <b>25 de julio de 1992</b>), la capitalidad cultural europea de Madrid y el AVE Madrid-Sevilla. Fue la imagen de un país modernizado, aunque ese mismo año la economía se enfriaba. Además, el <b>7 de febrero de 1992</b> se firmó el Tratado de Maastricht, que prepara la moneda única (y obligó a una reforma de la Constitución en el art. 13.2, sobre el voto de ciudadanos europeos en elecciones municipales).</p>" +
    "<h5>Conflicto social y desgaste</h5>" +
    "<ul><li><b>Huelga general del 14 de diciembre de 1988:</b> convocada por CC. OO. y UGT (esta, histórica aliada del PSOE) contra el plan de empleo juvenil y por la mejora de las pensiones y los salarios públicos; paralizó el país y obligó al Gobierno a negociar.</li>" +
    "<li><b>GAL:</b> los Grupos Antiterroristas de Liberación (1983-1987) fueron una organización ilegal que cometió secuestros y asesinatos contra miembros de ETA o supuestos miembros, sobre todo en el sur de Francia. Años después se probó la implicación de cargos del Ministerio del Interior; el 29 de julio de 1998 el Tribunal Supremo condenó, entre otros, a un exministro y a un exsecretario de Estado por el secuestro de Segundo Marey.</li>" +
    "<li><b>Corrupción:</b> casos como Filesa (financiación del partido), Roldán (director de la Guardia Civil) y otros erosionaron la imagen del Gobierno entre 1993 y 1996.</li></ul>" +
    "<p>En las elecciones del <b>3 de marzo de 1996</b> ganó el PP por una diferencia pequeña (156 escaños frente a 141), y se acabó la etapa socialista.</p>" +
    ojo("Cuidado con tres mezclas: (1) <b>ingreso en la OTAN</b> (30 de mayo de 1982, con la UCD) ≠ <b>referéndum de permanencia</b> (12 de marzo de 1986, con el PSOE); (2) CEE (1986) ≠ Maastricht (1992) ≠ euro (1999); (3) el GAL es de <b>1983-1987</b>, no de la dictadura.");

  // ---------------------------------------------------------------- 4. PP, PSOE y ETA
  secciones[3] =
    "<h5>José María Aznar (1996-2004)</h5>" +
    "<p>Aznar fue investido el <b>4 de mayo de 1996</b> con el apoyo de CiU, PNV y CC. Gobernó con una política de <b>equilibrio presupuestario</b> para cumplir los <b>criterios de convergencia</b> del euro (déficit público inferior al 3 % del PIB, inflación y deuda controladas), privatizaciones de empresas públicas (Telefónica, Repsol, Endesa…) y la liberalización de sectores. En las elecciones del <b>12 de marzo de 2000</b> consiguió la mayoría absoluta (183 escaños).</p>" +
    tabla(["Tema", "Qué ocurrió con Aznar"], [
      ["Euro", "España cumplió los criterios y entró en el euro: tipos de cambio fijados el <b>1 de enero de 1999</b> (166,386 pesetas = 1 euro) y monedas y billetes en circulación desde el <b>1 de enero de 2002</b>"],
      ["Servicio militar", "El Gobierno anunció la profesionalización del Ejército y la mili obligatoria quedó suspendida el <b>31 de diciembre de 2001</b>"],
      ["Economía", "Crecimiento largo, bajada del paro y fuerte construcción (burbuja inmobiliaria, que se vería en 2008); llegada masiva de inmigrantes (de en torno al 2 % de la población hacia 2000 a más del 10 % hacia 2010)"],
      ["Terrorismo", "Asesinato de Miguel Ángel Blanco (julio de 1997), con grandes manifestaciones («espíritu de Ermua»); tregua de ETA en 1998-1999; <b>Ley de Partidos</b> (2002) e ilegalización de Batasuna (2003)"],
      ["Política exterior", "Entrada en la estructura militar integrada de la OTAN (1999); apoyo a la guerra de Irak (foto de las Azores, <b>16 de marzo de 2003</b>), con una gran oposición social («No a la guerra»)"],
      ["Otras crisis", "Naufragio del <i>Prestige</i> (noviembre de 2002) y gestión polémica de la información sobre su vertido"]
    ]) +
    "<h5>11-M y las elecciones de 2004</h5>" +
    "<p>El <b>11 de marzo de 2004</b>, tres días antes de las elecciones, una célula yihadista colocó bombas en cuatro trenes de cercanías de Madrid (Atocha, El Pozo, Santa Eugenia y Téllez): murieron 192 personas y hubo más de 1.800 heridos. Fue el mayor atentado terrorista de la historia de España. Los días siguientes hubo mucha tensión sobre la autoría (si ETA o el yihadismo) y la información dada. El <b>14 de marzo de 2004</b>, con una participación muy alta, ganó el PSOE (164 escaños) y <b>Rodríguez Zapatero</b> fue investido el <b>16 de abril de 2004</b>. Los historiadores discrepan sobre cuánto influyó el atentado en el resultado: es un hecho comprobado que la participación subió y que el PSOE ganó; atribuir el cambio a una sola causa es una interpretación.</p>" +
    "<h5>José Luis Rodríguez Zapatero (2004-2011)</h5>" +
    "<p>Retiró las tropas de Irak (2004) y llevó a cabo una agenda de <b>ampliación de derechos</b>:</p>" +
    tabla(["Ley", "Fecha", "Contenido"], [
      ["Violencia de Género", "28 de diciembre de 2004", "Medidas de protección integral y juzgados específicos"],
      ["Matrimonio entre personas del mismo sexo", "1 de julio de 2005", "Ley 13/2005; España fue uno de los primeros países del mundo en aprobarla"],
      ["Nuevo Estatut de Cataluña", "Referéndum del 18 de junio de 2006", "Reforma estatutaria; recurrido y recortado por el Tribunal Constitucional en 2010"],
      ["Ley de Dependencia", "14 de diciembre de 2006", "Derecho a atención para personas dependientes (el «cuarto pilar» del bienestar)"],
      ["Ley de Igualdad", "22 de marzo de 2007", "Igualdad efectiva de mujeres y hombres; paridad en listas"],
      ["Ley de Memoria Histórica", "26 de diciembre de 2007", "Reconocimiento de las víctimas de la Guerra Civil y el franquismo; retirada de símbolos"],
      ["Ley del aborto", "3 de marzo de 2010", "Sistema de plazos (hasta las 14 semanas)"]
    ]) +
    "<p>En el terreno del terrorismo, ETA declaró una tregua en marzo de 2006 y el Gobierno abrió conversaciones; el atentado del aeropuerto de Madrid-Barajas (30 de diciembre de 2006) las rompió. A partir de 2008 los efectos de la crisis económica marcan el final de la etapa (sección 5).</p>" +
    "<h5>Alternancia y ETA</h5>" +
    "<p>La alternancia PSOE-PP (1982, 1996, 2004, 2011, 2018) es en sí misma una prueba de solidez democrática. El terrorismo de <b>ETA</b> duró desde 1968: causó más de 800 muertos y condicionó la política vasca y española; se detalla en la sección 8.</p>" +
    ojo("El euro tiene tres fechas: <b>1998</b> (decisión de los países que entran), <b>1999</b> (tipos de cambio fijos y euro como moneda de cuenta) y <b>2002</b> (monedas y billetes). Y el 11-M es de 2004, no de 2003; el atentado en Barajas, de diciembre de 2006.");

  // ---------------------------------------------------------------- 5. Crisis y recientes
  secciones[4] =
    "<h5>La crisis de 2008: causas</h5>" +
    "<p>Hubo causas <b>internacionales</b> (la quiebra de Lehman Brothers, el <b>15 de septiembre de 2008</b>, desató la crisis financiera global) y causas <b>internas</b>: una burbuja inmobiliaria con precios y créditos muy altos, mucho endeudamiento de familias y empresas, el peso de la construcción en el empleo y el riesgo de varias <b>cajas de ahorros</b>. Cuando la burbuja estalló, se destruyeron millones de empleos y la banca quedó con activos de valor dudoso.</p>" +
    "<h5>Zapatero ante la crisis (2008-2011)</h5>" +
    "<p>Zapatero ganó las elecciones del <b>9 de marzo de 2008</b> (169 escaños), pero en 2008-2009 aplicó estímulos públicos (Plan E) que aumentaron el déficit. El <b>12 de mayo de 2010</b>, ante la presión de los mercados y de la UE (crisis del euro en Grecia), anunció un ajuste: recorte del sueldo de los funcionarios y congelación de pensiones. El <b>27 de septiembre de 2011</b> se reformó el <b>artículo 135</b> de la Constitución (estabilidad presupuestaria), con el apoyo de PSOE y PP: es la segunda reforma constitucional de la democracia, tras la de 1992. El PSOE perdió apoyo; Zapatero no se presentó a la reelección.</p>" +
    "<h5>El 15-M y el cambio del sistema de partidos</h5>" +
    "<p>El <b>15 de mayo de 2011</b> comenzó el movimiento del 15-M («indignados»), con manifestaciones y acampadas (Puerta del Sol) que pedían «democracia real» y criticaban la corrupción y los recortes. De él y de otros factores salieron nuevas formaciones: <b>Podemos</b> (2014) y <b>Ciudadanos</b> (implantación nacional hacia 2015), y más tarde <b>Vox</b> (con presencia en el Parlamento de Andalucía en diciembre de 2018). El <b>bipartidismo</b> clásico PP-PSOE dio paso a un sistema de cuatro o cinco partidos.</p>" +
    "<h5>Mariano Rajoy (2011-2018)</h5>" +
    "<p>El PP de Rajoy ganó las elecciones del <b>20 de noviembre de 2011</b> con 186 escaños. Su Gobierno aplicó una política de consolidación fiscal:</p>" +
    "<ul><li><b>Reforma laboral</b> (<b>10 de febrero de 2012</b>): abarató y flexibilizó el despido y dio prioridad a los convenios de empresa. Para unos, facilitó la recuperación del empleo; para otros, precarizó el trabajo.</li>" +
    "<li><b>Rescate bancario:</b> el <b>9 de junio de 2012</b> el Eurogrupo ofreció hasta 100.000 millones de euros para el sector financiero (no fue un rescate de todo el país); se usó menos de la mitad, para sanear y reestructurar las cajas. En 2012 la prima de riesgo superó los 600 puntos básicos.</li>" +
    "<li><b>Paro:</b> superó los 5 millones en 2012 y alcanzó su máximo en 2013 (más del 26 %). La economía volvió a crecer desde 2014.</li>" +
    "<li><b>Corrupción:</b> casos como Gürtel o Bárcenas afectaron al PP; también hubo casos en otros partidos.</li></ul>" +
    "<p>En 2014, con la imagen de la Corona deteriorada por varios episodios, <b>Juan Carlos I</b> anunció su abdicación el <b>2 de junio de 2014</b>; las Cortes aprobaron una ley orgánica y su hijo fue proclamado rey como <b>Felipe VI</b> el <b>19 de junio de 2014</b>. En esa etapa se desarrolló el desafío catalán (sección 7) y terminó ETA (sección 8).</p>" +
    "<h5>Cuatro años de inestabilidad (2015-2019)</h5>" +
    "<p>Las elecciones del <b>20 de diciembre de 2015</b> dieron el primer Parlamento sin mayorías claras: PP 123, PSOE 90, Podemos y sus confluencias 69, Ciudadanos 40. Nadie logró la investidura y se repitieron las elecciones el <b>26 de junio de 2016</b> (PP 137). Rajoy fue investido el <b>29 de octubre de 2016</b> gracias a la abstención del PSOE. Tras la sentencia del caso Gürtel (<b>24 de mayo de 2018</b>), el PSOE presentó una <b>moción de censura</b> que se votó el <b>1 de junio de 2018</b>: 180 votos a favor, 169 en contra y 1 abstención. <b>Pedro Sánchez</b> fue presidente y Rajoy el primero que perdió el cargo por esta vía en la democracia. Sánchez convocó elecciones el <b>28 de abril de 2019</b> (PSOE 123) y, sin investidura, se repitieron el <b>10 de noviembre de 2019</b> (PSOE 120, PP 89, Vox 52).</p>" +
    "<h5>Pedro Sánchez: coalición, pandemia y después (hechos verificables)</h5>" +
    tabla(["Fecha", "Hecho"], [
      ["<b>7 de enero de 2020</b>", "Investidura de Sánchez al frente del primer Gobierno de <b>coalición</b> (PSOE y Unidas Podemos) desde la Segunda República"],
      ["<b>14 de marzo de 2020</b>", "Estado de alarma por la <b>pandemia de COVID-19</b>, con confinamiento domiciliario; se prolongó hasta el <b>21 de junio de 2020</b>"],
      ["<b>21 de julio de 2020</b>", "Acuerdo del Consejo Europeo sobre los fondos europeos de recuperación (<i>Next Generation EU</i>), de los que España es gran receptora"],
      ["<b>27 de diciembre de 2020</b>", "Comienza la vacunación en España"],
      ["<b>22 de junio de 2021</b>", "El Gobierno concede indultos a los dirigentes independentistas condenados por el «procés»"],
      ["<b>23 de julio de 2023</b>", "Elecciones generales: PP 137 y PSOE 121 diputados; ningún bloque alcanza la mayoría absoluta"],
      ["<b>16 de noviembre de 2023</b>", "Sánchez es investido de nuevo, con 179 votos"]
    ]) +
    "<p><b>Hasta dónde llega este relato:</b> se cierra en noviembre de 2023. Lo posterior es demasiado reciente para tener fuentes cerradas y consenso entre historiadores; para la PAU, atente a lo que marque tu manual y a los hechos de arriba.</p>" +
    ojo("Las dos elecciones con fecha casi igual: <b>2015</b> (sin investidura) y <b>2016</b> (repetición); y <b>abril/noviembre de 2019</b>. Y la moción de censura de 2018 es la primera que prospera: antes hubo tres fallidas (1980, 1987 y 2017).");

  var nuevas = [];

  // ---------------------------------------------------------------- nuevas
  nuevas.push({ h: "6. Las reglas del juego: cómo se forma y cómo cae un Gobierno", html:
    "<p>Para comentar cualquier momento de este tema hay que conocer los mecanismos que dibuja la Constitución de 1978. España es una <b>monarquía parlamentaria</b>: el Rey es Jefe del Estado y el poder real lo tiene el Gobierno, que depende de la confianza del Congreso.</p>" +
    tabla(["Mecanismo", "Artículo", "En qué consiste", "Ejemplo del tema"], [
      ["<b>Investidura</b>", "Art. 99", "El Rey propone un candidato y el Congreso lo vota: mayoría absoluta en la primera votación y simple en la segunda (48 horas después). Si nadie lo logra en dos meses, se disuelven las Cortes", "Calvo-Sotelo, el 25 de febrero de 1981; fallidas de 2016"],
      ["<b>Cuestión de confianza</b>", "Art. 112", "El presidente la plantea al Congreso sobre su programa", "Suárez, en septiembre de 1980"],
      ["<b>Moción de censura constructiva</b>", "Art. 113", "Se vota con mayoría absoluta y debe proponer un candidato alternativo: se cambia de Gobierno sin vacío de poder", "La de 2018 es la primera que sale adelante"],
      ["<b>Disolución anticipada</b>", "Art. 115", "El presidente puede convocar elecciones antes del fin de la legislatura de cuatro años", "Elecciones de 1982, 1996 o 2023"],
      ["<b>Estados de alarma, excepción y sitio</b>", "Art. 116", "Situaciones de emergencia con restricciones graduadas de derechos; la alarma la declara el Gobierno y la excepción y el sitio requieren al Congreso", "Alarma de 2020 (pandemia)"],
      ["<b>Coerción estatal</b>", "Art. 155", "Si una comunidad no cumple sus obligaciones constitucionales o atenta contra el interés general, el Gobierno, con aprobación del Senado, puede adoptar medidas para obligarla", "Cataluña, 27 de octubre de 2017"],
      ["<b>Reforma constitucional</b>", "Título X", "Procedimiento agravado para reformar el texto", "Art. 13.2 (1992) y art. 135 (2011)"]
    ]) +
    "<p>El Congreso se elige por un sistema <b>proporcional corregido</b> (circunscripciones provinciales con mínimo de dos diputados y la regla d'Hondt), que favorece a los partidos grandes y a los nacionalistas con voto concentrado. Por eso en los años con Gobierno en minoría los <b>partidos nacionalistas</b> (CiU, PNV, ERC, Junts…) han sido pieza clave.</p>" +
    "<p><b>Idea para la conclusión:</b> el diseño constitucional pretende dar <b>estabilidad</b> (el presidente es difícil de derribar) y <b>flexibilidad</b> (se puede cambiar de Gobierno sin crisis). Los años 2015-2019 pusieron a prueba ese equilibrio.</p>" +
    w("orden", "orden14") });

  nuevas.push({ h: "7. El Estado de las Autonomías: construcción y tensiones", html:
    "<p>La Constitución no fijó un mapa: permitió que las regiones accedieran a la autonomía con ritmos distintos. El resultado es el <b>Estado de las Autonomías</b>: 17 comunidades y 2 ciudades autónomas (Ceuta y Melilla, con estatutos de 1995). Resumen por fases:</p>" +
    tabla(["Etapa", "Qué ocurre"], [
      ["<b>1979-1981</b> (vía rápida)", "Estatutos de Cataluña y País Vasco (18 de diciembre de 1979), Galicia (1981) y Andalucía (referéndum del 28 de febrero de 1980; estatuto en 1981)"],
      ["<b>1981</b>: pactos autonómicos", "Tras el 23-F, UCD y PSOE pactan el 31 de julio de 1981 generalizar las autonomías por la vía lenta (art. 143): para evitar nuevos riesgos y para ordenar el mapa"],
      ["<b>1981-1983</b>", "El resto de comunidades aprueba su estatuto (hacia 1983, todas); el Tribunal Constitucional empieza a perfilar las competencias"],
      ["<b>LOAPA</b>", "La Ley Orgánica de Armonización del Proceso Autonómico (proyecto de 1981-1982) quería uniformizar el proceso. El Tribunal Constitucional declaró inconstitucionales varios de sus artículos el 5 de agosto de 1983 (los nacionalistas y otras fuerzas la criticaron como un freno a la autonomía)"],
      ["<b>1983-2000</b>", "Traspaso de competencias (sanidad, educación…), financiación autonómica; los nacionalistas catalanes y vascos son clave en las mayorías (pactos con CiU y PNV)"],
      ["<b>2006-2010</b>", "Nuevos estatutos (Cataluña, Andalucía, Baleares, Comunidad Valenciana…). El de Cataluña se aprobó en referéndum el 18 de junio de 2006; fue recurrido y la sentencia del Tribunal Constitucional del 28 de junio de 2010 anuló o reinterpretó varios artículos"],
      ["<b>2012-2019</b>", "La demanda de «derecho a decidir» y la independencia en Cataluña (véase abajo)"]
    ]) +
    "<h5>La crisis catalana de 2017</h5>" +
    "<p>Tras la sentencia de 2010 y las manifestaciones posteriores, el movimiento independentista creció. En 2014 se celebró una consulta no vinculante (9 de noviembre) y en 2015 los partidos independentistas ganaron las elecciones autonómicas en escaños, aunque no en votos. El Parlament aprobó en septiembre de 2017 una ley de referéndum que el Tribunal Constitucional suspendió. El <b>1 de octubre de 2017</b> se celebró un referéndum sin garantías legales y con intervenciones policiales que produjeron imágenes de gran repercusión. El <b>27 de octubre de 2017</b> el Parlament votó una declaración de independencia y ese mismo día el Senado aprobó la aplicación del <b>artículo 155</b>: cesó al Gobierno catalán, asumió sus funciones y convocó elecciones para el <b>21 de diciembre de 2017</b>. Varios dirigentes se marcharon al extranjero; los juzgados en España fueron condenados por el Tribunal Supremo el <b>14 de octubre de 2019</b> a penas de 9 a 13 años (por sedición y otros delitos), y el Gobierno concedió indultos el <b>22 de junio de 2021</b>.</p>" +
    "<p><b>Cómo explicarlo con neutralidad:</b> para unos fue una vulneración de la Constitución, que el Estado de derecho debía frenar; para otros, la expresión de un conflicto político que requería diálogo. Un buen examen expone los hechos (fechas, órganos, decisiones) y las dos lecturas sin tomar partido.</p>" +
    ojo("El art. 155 se aplicó <b>una sola vez</b> hasta hoy (2017). No confundas <b>declaración de independencia</b> (27 de octubre, Parlament) con <b>referéndum</b> (1 de octubre), ni el <b>Estatut de 2006</b> con la <b>sentencia de 2010</b>.") +
    w("clasificar", "territorio") });

  nuevas.push({ h: "8. ETA y el terrorismo: de la violencia al final de ETA", html:
    "<p>ETA nació en 1959 (tema 11) y mató por primera vez en 1968; durante la democracia siguió y su periodo más mortífero fue 1978-1980. En total causó <b>más de 800 muertos</b>, miles de heridos y casos de secuestro y extorsión. Hubo una respuesta policial y judicial, una respuesta política y una respuesta social.</p>" +
    tabla(["Fase", "Qué ocurrió"], [
      ["1979-1980", "Gran número de asesinatos; ETA militar rechaza la Constitución y el Estatuto de Guernica"],
      ["1983-1987", "El GAL: terrorismo de origen estatal, ilegal, que se condenó judicialmente (1998)"],
      ["1987", "Atentado de Hipercor (Barcelona), con 21 muertos; en 1988, el Pacto de Ajuria Enea une a los partidos vascos democráticos contra la violencia"],
      ["1997", "Secuestro y asesinato de Miguel Ángel Blanco, concejal del PP: masivas manifestaciones («espíritu de Ermua»)"],
      ["1998-1999", "Pacto de Estella y tregua; se rompe en diciembre de 1999"],
      ["2002-2003", "Ley de Partidos Políticos y la ilegalización de Batasuna, brazo político de ETA"],
      ["2006-2007", "Nueva tregua (marzo de 2006) y conversaciones; ruptura tras el atentado de la T4 de Barajas (30 de diciembre de 2006)"],
      ["<b>20 de octubre de 2011</b>", "ETA anuncia el <b>cese definitivo de su actividad armada</b>, tras la Conferencia de Paz de San Sebastián (días antes)"],
      ["2017", "Entrega de armas y desarme"],
      ["<b>2 de mayo de 2018</b>", "ETA comunica su <b>disolución</b> y el fin de sus estructuras"]
    ]) +
    "<h5>Por qué terminó</h5>" +
    "<ul><li><b>Presión policial y judicial</b> (cooperación con Francia, detenciones).</li>" +
    "<li><b>Ilegalización</b> de su entorno político y pérdida de apoyo social.</li>" +
    "<li><b>Rechazo social</b> (movimientos pacifistas, manifestaciones tras Ermua).</li>" +
    "<li>Cambio en el contexto internacional tras los atentados yihadistas.</li></ul>" +
    "<h5>Otro terrorismo: el yihadista</h5>" +
    "<p>El 11-M (2004, sección 4) y los atentados de Barcelona y Cambrils (<b>17 de agosto de 2017</b>) mostraron que España también sufre el terrorismo yihadista, con respuesta de cooperación internacional.</p>" +
    "<p><b>Hechos y debates:</b> el final de ETA es un hecho; se discuten cuestiones como el relato del pasado, la reinserción de presos o el reconocimiento de las víctimas, que deben tratarse con respeto a las víctimas y sin simplificaciones.</p>" +
    ojo("ETA: <b>cese</b> definitivo de la actividad armada = 2011; <b>disolución</b> = 2018. Dos fechas distintas, y una pregunta típica pide ambas.") });

  nuevas.push({ h: "9. Los gobiernos de la democracia, comparados", html:
    "<p>Para cualquier pregunta de «evolución de la democracia» sirve esta tabla. Verifica que ordenas bien presidentes, partidos y años.</p>" +
    tabla(["Presidente", "Años", "Partido", "Rasgos y hechos que se preguntan"], [
      ["<b>Adolfo Suárez</b>", "1976-1981", "UCD", "Transición, Constitución, elecciones de 1979, dimisión (29 de enero de 1981)"],
      ["<b>Leopoldo Calvo-Sotelo</b>", "1981-1982", "UCD", "Tras el 23-F; divorcio, pactos autonómicos, ingreso en la OTAN"],
      ["<b>Felipe González</b>", "1982-1996", "PSOE", "Modernización, reconversión, CEE y OTAN, Expo y JJ. OO. de 1992, huelga de 1988, GAL, corrupción"],
      ["<b>José María Aznar</b>", "1996-2004", "PP", "Convergencia y euro, fin de la mili, Irak, 11-M"],
      ["<b>José Luis Rodríguez Zapatero</b>", "2004-2011", "PSOE", "Leyes de derechos, Estatut, crisis de 2008 y ajuste de 2010"],
      ["<b>Mariano Rajoy</b>", "2011-2018", "PP", "Reforma laboral, rescate bancario, fin de ETA, abdicación de 2014, crisis catalana, moción de censura"],
      ["<b>Pedro Sánchez</b>", "2018- (hasta aquí el relato)", "PSOE", "Moción de censura, coalición (2020), pandemia, fondos europeos, investidura de 2023"]
    ]) +
    "<p>Tres ideas para concluir: (1) <b>alternancia</b> normalizada entre dos grandes partidos hasta 2015; (2) <b>modernización y Europa</b> como proyecto común desde 1986; (3) <b>nuevos retos</b>: crisis económicas, territorio, terrorismo y fragmentación del sistema de partidos.</p>" +
    "<h5>Los reyes de esta etapa</h5>" +
    "<p><b>Juan Carlos I</b> (1975-2014) y <b>Felipe VI</b> (desde el 19 de junio de 2014). Su papel, regulado por la Constitución, es <b>simbólico y arbitral</b>: no gobierna, pero sanciona las leyes, propone al candidato a la investidura y es jefe supremo de las Fuerzas Armadas (clave en el 23-F).</p>" +
    w("clasificar", "gobiernos") });

  nuevas.push({ h: "10. Economía y sociedad: tres crisis y un país que cambia", html:
    "<p>Para explicar los gobiernos hay que ver el contexto económico, que a menudo decide las elecciones.</p>" +
    tabla(["Crisis", "Causas", "Respuesta del Gobierno", "Consecuencia política"], [
      ["<b>1973-1985</b> (crisis del petróleo y reconversión)", "Subida del petróleo, industria poco competitiva, paro", "Pactos de la Moncloa (1977); reconversión industrial de 1984", "Desgaste de la UCD; mayoría del PSOE en 1982"],
      ["<b>1992-1994</b>", "Burbuja de la Expo y los JJ. OO., tipos de interés altos, tensión en el sistema monetario europeo", "Devaluaciones de la peseta, ajuste para cumplir Maastricht", "Paro cerca del 24 %; pérdida de la mayoría absoluta del PSOE (1993) y relevo en 1996"],
      ["<b>2008-2014</b>", "Burbuja inmobiliaria, deuda privada, crisis financiera global", "Estímulos (2008-2009), ajuste (2010) y reformas (2012): laboral, rescate bancario", "Paro superior al 26 %; 15-M; fin del bipartidismo"]
    ]) +
    "<h5>Cambios sociales</h5>" +
    "<ul><li><b>Estado del bienestar:</b> sanidad y educación universales y gratuitas, pensiones y dependencia.</li>" +
    "<li><b>Mujer:</b> mayor presencia en la universidad y el empleo, leyes de igualdad y contra la violencia de género.</li>" +
    "<li><b>Inmigración:</b> de país emisor de emigrantes a país receptor desde los años 90.</li>" +
    "<li><b>Secularización:</b> menos práctica religiosa y leyes (divorcio, aborto, matrimonio igualitario) que reflejan la pluralidad.</li>" +
    "<li><b>Modernización de infraestructuras:</b> alta velocidad ferroviaria, autovías y aeropuertos; y de la educación y la ciencia.</li></ul>" +
    "<p>Estos cambios explican por qué la sociedad española de 2020 es muy distinta de la de 1975 (tema 12). Aun así, quedan retos: paro juvenil, precariedad, desigualdad territorial y envejecimiento.</p>" });

  nuevas.push({ h: "11. Hechos e interpretaciones: cómo hablar de lo reciente", html:
    "<p>Cuanto más cerca está un hecho, menos perspectiva hay. En la PAU se valora que separes <b>hechos</b> (fechas, votos, leyes) de <b>valoraciones</b>, y que uses un lenguaje neutro.</p>" +
    tabla(["Hechos (no se discuten)", "Interpretaciones o valoraciones (se discuten)"], [
      ["El PSOE ganó con 202 escaños el 28 de octubre de 1982", "Cuánto del éxito se debió al programa y cuánto al hundimiento de la UCD"],
      ["España ingresó en la CEE el 1 de enero de 1986", "Si se negoció bien o si el coste para algunos sectores fue excesivo"],
      ["El 11-M causó 192 muertos y el PSOE ganó el 14-M", "Cuánto influyó el atentado en el voto"],
      ["En 2012 se solicitó ayuda europea para sanear la banca", "Si los recortes fueron la mejor respuesta o la agravaron"],
      ["El 27 de octubre de 2017 se aplicó el art. 155", "Si fue necesario y proporcionado o si era una solución política lo que hacía falta"]
    ]) +
    "<h5>Reglas para escribir sobre lo reciente</h5>" +
    "<ul><li>Atiende a <b>fechas, cargos y votos</b>; evita adjetivos («desastroso», «brillante»).</li>" +
    "<li>Presenta las <b>posturas</b> («según el Gobierno…», «para la oposición…») sin hacerlas tuyas.</li>" +
    "<li>Reconoce los <b>límites</b>: lo que aún no se sabe o no se ha juzgado.</li>" +
    "<li>No pongas más cifras de las que puedas respaldar: mejor «más de 800» que un número exacto dudoso.</li></ul>" });

  nuevas.push({ h: "12. Comentario de fuente resuelto: el mensaje del Rey en el 23-F (1981)", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (mensaje televisado de Juan Carlos I, madrugada del 24 de febrero de 1981; <b>fragmento adaptado</b>, resumido con […]):<br><em>«Al dirigirme a todos los españoles, con brevedad y concisión, en las circunstancias extraordinarias que en estos momentos estamos viviendo, pido a todos la mayor serenidad y confianza […]. Ante la situación creada por los sucesos desarrollados en el Palacio del Congreso, y para evitar cualquier posible confusión, confirmo que he ordenado a las Autoridades Civiles y a la Junta de Jefes de Estado Mayor que tomen las medidas necesarias para mantener el orden constitucional dentro de la legalidad vigente […]. La Corona, símbolo de la permanencia y unidad de la Patria, no puede tolerar en forma alguna acciones o actitudes de personas que pretendan interrumpir por la fuerza el proceso democrático que la Constitución votada por el pueblo español determinó en su día a través de referéndum.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>político</b>, público y de carácter oficial: un mensaje del Jefe del Estado dirigido a todos los españoles por televisión. Autor: Juan Carlos I. Fecha: madrugada del 24 de febrero de 1981. Destinatarios: la ciudadanía, el Ejército y los golpistas.</li>" +
    "<li><b>2. Contexto.</b> Seis años después de la muerte de Franco y dos de la Constitución, la democracia sufría una crisis: dimisión de Suárez (29 de enero de 1981), terrorismo y malestar militar. El 23 de febrero Tejero ocupó el Congreso durante la investidura de Calvo-Sotelo y Milans del Bosch sacó los tanques en Valencia.</li>" +
    "<li><b>3. Ideas.</b> (a) Pide <b>serenidad</b>. (b) Afirma que ha ordenado a las autoridades civiles y militares mantener el <b>orden constitucional</b>. (c) Define la Corona como símbolo de <b>permanencia y unidad</b>. (d) Declara que no tolerará intentos de interrumpir <b>por la fuerza</b> el proceso democrático que el pueblo votó en referéndum.</li>" +
    "<li><b>4. Relación con el tema.</b> Es el momento clave de la consolidación democrática: la Corona, heredera del régimen anterior, se pone del lado de la Constitución y el golpe fracasa. Tras esto, las elecciones de 1982 cierran el ciclo (alternancia) y el Ejército se reforma bajo control civil.</li>" +
    "<li><b>5. Conclusión.</b> El mensaje fue decisivo para frenar el golpe porque ordenó a los mandos militares obedecer la Constitución. Muestra el papel de arbitraje del Rey en una monarquía parlamentaria. Su valor histórico se discute en detalles (qué ocurrió esa noche), pero no el resultado: el golpe fracasó y la democracia se afianzó.</li></ol>" +
    ojo("Errores típicos: (1) decir que el Rey «dio un golpe» o que lo apoyó (los hechos sostienen lo contrario); (2) fechar el golpe en 1980 o 1982; (3) olvidar que el golpe es en la <b>investidura de Calvo-Sotelo</b>; (4) llamarlo «golpe de Tejero» solo: hubo tres focos (Tejero, Milans del Bosch y Armada).") +
    "<p><b>Y si el documento es otro.</b> Con el <b>artículo 155</b> (fragmento adaptado: «Si una Comunidad Autónoma no cumpliere las obligaciones que la Constitución u otras leyes le impongan […], el Gobierno, previo requerimiento al Presidente de la Comunidad Autónoma y, en el caso de no ser atendido, con la aprobación por mayoría absoluta del Senado, podrá adoptar las medidas necesarias para obligar a aquélla al cumplimiento forzoso de dichas obligaciones»), la clave es: texto jurídico de la Constitución (1978), mecanismo excepcional y su aplicación única en 2017. Con una gráfica de paro o de escaños, describe primero los ejes y el periodo, luego los máximos y mínimos y, por último, relaciónalos con el Gobierno de cada momento.</p>" +
    w("clasificar", "leyes14") });

  nuevas.push({ h: "13. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Estructura: <b>introducción → desarrollo → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. El golpe del 23-F y la consolidación de la democracia", "Respuesta modelo:", [
      "<b>Introducción.</b> Tras la dimisión de Suárez (29 de enero de 1981), el 23 de febrero Tejero ocupó el Congreso durante la investidura de Calvo-Sotelo.",
      "<b>Desarrollo.</b> Milans del Bosch y Armada completaron el golpe; el Rey ordenó respetar el orden constitucional; el golpe fracasó el día 24.",
      "<b>Consecuencias.</b> Pactos autonómicos (1981), ingreso en la OTAN (1982) y, sobre todo, la victoria socialista de octubre de 1982.",
      "<b>Conclusión.</b> El 23-F cierra la Transición: la democracia sobrevivió y el Ejército aceptó el control civil."
    ]) +
    ejemplo("Pregunta 2. Los gobiernos de Felipe González", "Respuesta modelo:", [
      "<b>Marco.</b> 1982-1996, mayorías absolutas hasta 1989 y minoría en 1993.",
      "<b>Política.</b> Reconversión industrial, sanidad universal (1986), LOGSE (1990), CEE (1986), referéndum de la OTAN (1986), Expo y JJ. OO. (1992).",
      "<b>Problemas.</b> Huelga general (14 de diciembre de 1988), paro, GAL y corrupción.",
      "<b>Conclusión.</b> Modernizó el país y lo integró en Europa, aunque se desgastó por la corrupción y la crisis de 1992-1993."
    ]) +
    ejemplo("Pregunta 3. De Aznar a Zapatero", "Respuesta modelo:", [
      "<b>Aznar.</b> Convergencia y euro (1999-2002), fin de la mili (2001), Irak (2003), 11-M (2004).",
      "<b>Zapatero.</b> Leyes de derechos (2004-2010), Estatut de 2006, crisis de 2008 y ajuste de 2010.",
      "<b>Conclusión.</b> Alternancia y modelos distintos de política social y exterior, y una economía que depende de la construcción."
    ]) +
    ejemplo("Pregunta 4. La crisis de 2008 y sus consecuencias políticas", "Respuesta modelo:", [
      "<b>Causas.</b> Burbuja inmobiliaria, endeudamiento y crisis financiera mundial (2008).",
      "<b>Respuestas.</b> Estímulos y luego ajuste (2010); reforma del art. 135 (2011); reforma laboral y rescate bancario (2012).",
      "<b>Efectos.</b> Paro superior al 26 %, 15-M, aparición de Podemos y Ciudadanos y fin del bipartidismo.",
      "<b>Conclusión.</b> La crisis económica se convirtió en crisis de representación política."
    ]) +
    ejemplo("Pregunta 5. Terrorismo y territorio", "Respuesta modelo:", [
      "<b>ETA.</b> Más de 800 muertos; respuestas: Ajuria Enea, Ley de Partidos, Ermua; cese (2011) y disolución (2018).",
      "<b>Autonomías.</b> Estatutos de 1979, pactos de 1981, LOAPA, Estatut de 2006, STC de 2010, crisis de 2017 y art. 155.",
      "<b>Conclusión.</b> El Estado de las Autonomías es flexible pero sigue en debate en lo territorial."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz14") + w("hesp14_linea") + w("quiz", "errores") + w("tarjetas", "tarjetas14") });

  B.parte.hesp14a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
