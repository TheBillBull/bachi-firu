/* ============================================================
   Historia de España · ampliaciones · Tema 15: España en Europa y en el mundo actual
   (parte A: teoría. Parte B, historia_esp_t15b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)
   La política interior (gobiernos, crisis, territorio, ETA) es del tema 14: aquí solo la dimensión exterior y europea.
   El relato se cierra en noviembre de 2023 (lo posterior carece de perspectiva).

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. OTAN: ingreso (1982, UCD) frente a referéndum (1986, PSOE) y estructura militar (1999) → secciones 1 y 2, comentario de fuente (13).
   2. Camino a la CEE: 1962 (asociación), 1970 (Acuerdo Preferencial), 1977 (solicitud), 1985 (firma), 1986 (ingreso) → sección 3.
   3. Del euro: 1999 (cuenta) frente a 2002 (monedas y billetes), criterios de convergencia → sección 4 y línea hesp15_linea.
   4. Maastricht, ciudadanía europea, Schengen, Acta Única: qué es cada cosa y cuándo → sección 4 y tabla.
   5. Efectos de la integración: fondos, PAC, infraestructuras, convergencia, costes → sección 6.
   6. Presidencias españolas e instituciones de la UE → sección 7.
   7. Los ejes de la política exterior: Europa, Atlántico, Iberoamérica, Mediterráneo → secciones 8 y 9.
   8. EE. UU., ONU y misiones de paz → sección 10.
   9. Gibraltar y Sáhara Occidental: hechos y posturas → sección 11.
   10. Inmigración y retos globales, con prudencia ante lo reciente → sección 12.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t15/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. OTAN
  secciones[0] =
    "<h5>Por qué la OTAN no admitió a España hasta 1982</h5>" +
    "<p>La <b>OTAN</b> (Organización del Tratado del Atlántico Norte) nació en 1949 como alianza defensiva de las democracias occidentales frente al bloque soviético. La dictadura de Franco quedó fuera: lo que sí logró fue una alianza bilateral con Estados Unidos, los <b>Pactos de Madrid del 26 de septiembre de 1953</b> (bases norteamericanas a cambio de ayuda económica y militar; tema 11), y el ingreso en la <b>ONU</b> el <b>14 de diciembre de 1955</b>. España estaba así en el campo occidental, pero sin pertenecer a sus organizaciones políticas y militares.</p>" +
    "<h5>La decisión de 1981-1982</h5>" +
    "<p>El presidente <b>Calvo-Sotelo</b> (UCD; tema 14) anunció en su discurso de investidura de febrero de 1981 la intención de ingresar. El <b>Congreso aprobó la adhesión el 29 de octubre de 1981</b>, con el voto en contra de PSOE y PCE, y España se convirtió en el <b>miembro número 16 de la OTAN</b> el <b>30 de mayo de 1982</b>, sin referéndum previo.</p>" +
    tabla(["Argumentos a favor (UCD, AP)", "Argumentos en contra (PSOE entonces, PCE)"], [
      ["Reforzar la seguridad y anclar a España en Occidente tras el 23-F", "La guerra fría era un enfrentamiento de bloques en el que España no debía implicarse"],
      ["Normalizar la posición internacional y acercarse a Europa", "Una decisión así debía someterse a referéndum"],
      ["Modernizar y profesionalizar las Fuerzas Armadas", "Riesgo de convertir el territorio en objetivo militar"]
    ]) +
    "<p>El <b>PSOE</b>, entonces en la oposición, respondió con el lema <b>«OTAN, de entrada no»</b> y prometió consultar a los españoles. Ese compromiso explica lo que pasó en 1986 (sección siguiente).</p>" +
    ojo("No mezcles <b>ingreso</b> y <b>permanencia</b>: el ingreso en la OTAN es de <b>1982</b> (gobierno de la UCD, sin consulta); en <b>1986</b> se votó solo si <b>continuar</b>. Son cuatro años y dos gobiernos distintos.");

  // ---------------------------------------------------------------- 2. Referéndum 1986
  secciones[1] =
    "<h5>De «de entrada no» a «sí, con condiciones»</h5>" +
    "<p>Una vez en el Gobierno (diciembre de 1982), <b>Felipe González</b> congeló la integración en la estructura militar y, el <b>23 de octubre de 1984</b>, presentó en el Congreso el <b>«Decálogo de paz y seguridad»</b>: permanencia en la Alianza, pero con tres condiciones que se convirtieron en la pregunta del referéndum. Su argumento era que, con España ya dentro y a punto de entrar en la CEE (tema siguiente), salir sería aislarla.</p>" +
    tabla(["Las tres condiciones del referéndum del 12 de marzo de 1986", "Qué significaban"], [
      ["1. No incorporación a la <b>estructura militar integrada</b>", "España no pondría sus fuerzas bajo el mando unificado de la OTAN"],
      ["2. Prohibición de instalar, almacenar o introducir <b>armas nucleares</b>", "El territorio seguiría libre de armamento nuclear"],
      ["3. <b>Reducción progresiva</b> de la presencia militar de EE. UU.", "Se negociaría un nuevo convenio sobre las bases"]
    ]) +
    "<p>El <b>12 de marzo de 1986</b> ganó el «sí» con el <b>52,54 %</b> de los votos y alrededor del 40 % de «noes»; participó cerca del 60 % del censo. Pidieron el «no» el PCE y el movimiento pacifista, y Alianza Popular pidió la abstención. Fue una de las decisiones de política exterior más debatidas de la democracia y un ejemplo de <b>cambio de postura de un partido</b> al llegar al Gobierno.</p>" +
    "<h5>Lo que ocurrió después</h5>" +
    "<ul><li><b>Convenio con Estados Unidos (1 de diciembre de 1988)</b>: sustituyó a los pactos de 1953, redujo la presencia norteamericana y supuso la salida del 401.º Ala de Torrejón (1992). Rota y Morón siguieron como bases de uso conjunto.</li>" +
    "<li><b>Cumbre de Madrid de la OTAN (8 de julio de 1997)</b>: invitó a Polonia, Hungría y la República Checa y aprobó una nueva estructura de mandos.</li>" +
    "<li><b>Estructura militar (1999)</b>: España pasó a formar parte de la nueva estructura de mandos de la Alianza. La <b>peculiaridad</b> de 1986 dejó de existir trece años después del referéndum.</li>" +
    "<li><b>Javier Solana</b>, ministro de Exteriores de González, fue <b>secretario general de la OTAN</b> de 1995 a 1999 y después Alto Representante de la UE para la política exterior (1999-2009).</li></ul>" +
    "<p>Esa continuidad entre gobiernos del PSOE y del PP (Aznar, 1996-2004) es una idea útil: la política exterior de España desde 1986 tuvo más <b>consenso</b> que la interior, con excepciones notables como la guerra de Irak (2003; tema 14).</p>";

  // ---------------------------------------------------------------- 3. CEE
  secciones[2] =
    "<h5>El largo camino hacia la CEE</h5>" +
    "<p>La <b>Comunidad Económica Europea</b> (CEE) se fundó en 1957 (Tratado de Roma). El régimen de Franco pidió entrar demasiado pronto y demasiado tarde a la vez: la economía española se había abierto con el Plan de Estabilización (1959; tema 11), pero la dictadura no encajaba con una comunidad de democracias.</p>" +
    tabla(["Fecha", "Hecho"], [
      ["<b>9 de febrero de 1962</b>", "El ministro Castiella solicita la <b>asociación</b> a la CEE"],
      ["Junio de 1962", "Reunión de Múnich de opositores del interior y del exilio; el Parlamento Europeo ya exigía democracia para entrar. La puerta quedó cerrada"],
      ["<b>29 de junio de 1970</b>", "<b>Acuerdo Preferencial</b> (Luxemburgo): rebaja de aranceles, pero sin adhesión"],
      ["<b>28 de julio de 1977</b>", "Con Suárez, <b>solicitud formal de adhesión</b>, presentada por el ministro de Exteriores <b>Marcelino Oreja</b> (primeras elecciones democráticas ya celebradas)"],
      ["<b>24 de noviembre de 1977</b>", "Ingreso en el <b>Consejo de Europa</b>, organización de derechos humanos"],
      ["<b>5 de febrero de 1979</b>", "Se abren oficialmente las <b>negociaciones</b> en Bruselas"],
      ["<b>12 de junio de 1985</b>", "Firma del <b>Tratado de Adhesión</b>, en Madrid y Lisboa a la vez"],
      ["<b>1 de enero de 1986</b>", "Entrada en vigor: España y Portugal, miembros 11.º y 12.º"]
    ]) +
    "<p>Las negociaciones fueron lentas porque Francia, y en parte Italia, temían la competencia de la agricultura y la pesca españolas (frutas, hortalizas, vino, flota). Se desbloquearon en 1984 (Consejo Europeo de Fontainebleau, que resolvió el contencioso presupuestario británico) y las llevaron los ministros <b>Fernando Morán</b> y <b>Manuel Marín</b> (secretario de Estado para las Comunidades Europeas), con el PSOE de Felipe González en el Gobierno.</p>" +
    "<h5>Qué suponía entrar</h5>" +
    "<ul><li>Aceptar todo el derecho comunitario acumulado (el «acervo»): libre circulación de mercancías, personas, servicios y capitales.</li>" +
    "<li><b>Periodos transitorios</b> de unos siete años para los aranceles industriales y hasta diez en productos sensibles (hortofrutícolas y pesca), para no dar un salto brusco.</li>" +
    "<li>Introducción del <b>IVA</b> (1 de enero de 1986) y adaptación a la Política Agrícola Común (<b>PAC</b>).</li>" +
    "<li>Representación propia: 60 eurodiputados y 2 comisarios; las primeras elecciones europeas en España fueron el <b>10 de junio de 1987</b>.</li></ul>" +
    "<p>Se considera un hito decisivo, más allá de lo económico, porque certificó la <b>normalización democrática</b> y puso fin al aislamiento. Se resumió en una frase atribuida a Ortega y Gasset: «España es el problema y Europa la solución». Fue un objetivo compartido por casi todos los partidos, algo infrecuente en la historia de España.</p>" +
    ojo("La <b>firma</b> (12-6-1985) y el <b>ingreso efectivo</b> (1-1-1986) son dos fechas distintas. Y la <b>solicitud de 1962</b> era de <i>asociación</i>, no de adhesión.");

  // ---------------------------------------------------------------- 4. UE y euro
  secciones[3] =
    "<h5>De la CEE a la Unión Europea</h5>" +
    "<p>Dos tratados cambiaron el rumbo pocos años después del ingreso:</p>" +
    "<ul><li><b>Acta Única Europea</b> (firmada el <b>17 de febrero de 1986</b>, en vigor el 1 de julio de 1987): fijó el objetivo del <b>mercado único</b> para el 31 de diciembre de 1992.</li>" +
    "<li><b>Tratado de Maastricht</b> (firmado el <b>7 de febrero de 1992</b>, en vigor el <b>1 de noviembre de 1993</b>): creó la <b>Unión Europea</b>, la <b>ciudadanía europea</b> (derecho a residir, a votar y presentarse en elecciones municipales y europeas del país de residencia) y el calendario de la <b>unión económica y monetaria</b>. España obtuvo en su negociación el <b>Fondo de Cohesión</b> para los países menos prósperos.</li></ul>" +
    "<p>Para aplicar Maastricht España reformó la Constitución en 1992 (art. 13.2; tema 14), la primera de sus dos reformas.</p>" +
    "<h5>El camino hacia el euro</h5>" +
    "<p>La <b>peseta</b> entró en el Sistema Monetario Europeo el <b>19 de junio de 1989</b> y sufrió tres devaluaciones en 1992-1993. Para entrar en el euro había que cumplir los <b>criterios de convergencia</b> de Maastricht: inflación y tipos de interés bajos, <b>déficit público inferior al 3 %</b> del PIB, <b>deuda inferior al 60 %</b> y estabilidad del tipo de cambio. El Gobierno de Aznar (tema 14) apostó por cumplirlos y el <b>2 de mayo de 1998</b> España quedó entre los <b>once países fundadores</b>.</p>" +
    tabla(["Fecha", "Euro: qué ocurrió", "Error típico"], [
      ["<b>1 de enero de 1999</b>", "El euro nace como moneda de cuenta y se fija su cambio: <b>166,386 pesetas</b> por euro", "Creer que ya había monedas y billetes"],
      ["<b>1 de enero de 2002</b>", "Entran en circulación monedas y billetes", "Decir que fue en 1999"],
      ["<b>28 de febrero de 2002</b>", "La peseta deja de tener curso legal", "Creer que desapareció el 1 de enero"]
    ]) +
    "<p>El nombre «euro» se decidió en el Consejo Europeo de Madrid, que se reunió desde el <b>15 de diciembre de 1995</b>, bajo presidencia española. Con la moneda única, España perdió la política monetaria propia (la devaluación) y ganó estabilidad de precios y tipos de interés bajos, algo que algunos autores relacionan con la burbuja inmobiliaria posterior (valoración, no hecho).</p>" +
    "<h5>Schengen y la Unión ampliada</h5>" +
    "<ul><li><b>Schengen</b>: el acuerdo de 14 de junio de 1985 suprimía los controles en fronteras interiores; España se adhirió el <b>25 de junio de 1991</b> y los controles desaparecieron el <b>26 de marzo de 1995</b>.</li>" +
    "<li><b>Ampliación del 1 de mayo de 2004</b>: diez países, casi todos del este de Europa. Bajó la renta media comunitaria y España empezó a recibir menos fondos.</li>" +
    "<li><b>Tratado Constitucional</b>: España fue el primer país en consultar a su ciudadanía, el <b>20 de febrero de 2005</b>: ganó el «sí» (76,7 %) con participación baja (42 %). Francia y Países Bajos lo rechazaron después, y se sustituyó por el <b>Tratado de Lisboa</b> (firmado el <b>13 de diciembre de 2007</b>, en vigor el 1 de diciembre de 2009), que creó la presidencia estable del Consejo Europeo y el Alto Representante.</li>" +
    "<li><b>Brexit</b>: el Reino Unido salió de la UE el <b>31 de enero de 2020</b>; tuvo efectos sobre Gibraltar (sección 11).</li></ul>" +
    "<p>Los fondos y sus efectos se analizan en la sección 6.</p>";

  // ---------------------------------------------------------------- 5. España en el mundo
  secciones[4] =
    "<h5>Un país integrado, con cuatro ejes exteriores</h5>" +
    "<p>Desde 1986 España es una democracia plenamente integrada en las organizaciones occidentales: ONU (1955), OTAN (1982), CEE/UE (1986) y euro (2002). Su política exterior se ordena en cuatro ejes que se estudian en las secciones 8 a 11: <b>Europa</b> (prioridad), el <b>Atlántico</b> (OTAN y EE. UU.), <b>Iberoamérica</b> y el <b>Mediterráneo</b> con el Magreb.</p>" +
    "<p>Participa en <b>misiones internacionales de paz</b>, mantiene fuertes vínculos históricos, culturales y económicos con Iberoamérica y se sitúa entre las principales economías de la Unión Europea. Hay además asuntos pendientes (Gibraltar, Sáhara Occidental) y retos compartidos (inmigración, clima, pandemias).</p>" +
    "<p>El recorrido desde el aislamiento del primer franquismo (tema 11) hasta la integración actual resume la trayectoria contemporánea: de la crisis y el aislamiento a una democracia plenamente integrada en su entorno. En la PAU conviene concluir con esa idea y mostrar que sabes <b>fechar</b> cada paso.</p>" +
    "<h5>Practica: protagonistas del tema</h5>" + w("emparejar", "personajes");

  var nuevas = [];

  // ---------------------------------------------------------------- nuevas
  nuevas.push({ h: "6. Efectos de la integración en Europa: balance", html:
    "<p>Es una pregunta típica: «¿qué supuso para España el ingreso en la CEE/UE?». Conviene separar <b>beneficios</b>, <b>costes</b> y <b>valoraciones</b>.</p>" +
    tabla(["Ámbito", "Qué trajo", "Costes o límites"], [
      ["<b>Fondos</b>", "<b>Fondos estructurales</b> (FEDER, FSE) para regiones menos desarrolladas y, desde 1993, el <b>Fondo de Cohesión</b>: España fue durante décadas uno de los principales receptores", "Los fondos bajaron tras la ampliación de 2004 y dependen de la renta relativa"],
      ["<b>Infraestructuras</b>", "Autovías, ferrocarril (AVE Madrid-Sevilla, 1992), puertos, agua y medio ambiente", "Algunas obras infrautilizadas; debate sobre prioridades"],
      ["<b>Agricultura y pesca</b>", "PAC: precios y ayudas a los agricultores; mercado de exportación para fruta y hortalizas", "Cuotas (leche), reducción de la flota pesquera, fin de ciertos cultivos"],
      ["<b>Industria y economía</b>", "Inversión extranjera, apertura, crecimiento alto en 1986-1990, mercado único de más de 300 millones de personas", "Reconversión industrial y paro; competencia exterior"],
      ["<b>Moneda</b>", "Euro: precios estables, tipos bajos, menos riesgo de cambio", "Sin devaluación como válvula de escape; crisis de deuda desde 2010"],
      ["<b>Sociedad</b>", "Programa <b>Erasmus</b> (desde 1987), libre circulación y ciudadanía europea, normas de calidad", "Distancia entre las instituciones y la ciudadanía"]
    ]) +
    "<p><b>Convergencia.</b> La renta por habitante se acercó a la media comunitaria entre 1986 y 2007 (la crisis de 2008 frenó e incluso invirtió parte del avance; tema 14). Es un buen ejemplo de que la integración ayuda, pero no sustituye a las decisiones internas.</p>" +
    ejemplo("Conclusión para el examen", "Una frase que sirve:", [
      "La integración europea <b>modernizó</b> la economía y las infraestructuras y <b>consolidó</b> la democracia; a cambio, España cedió soberanía en moneda y comercio (art. 93 de la Constitución lo permite) y quedó expuesta a las crisis comunes."
    ]) +
    w("clasificar", "efectos") });

  nuevas.push({ h: "7. Las instituciones de la UE y las presidencias españolas", html:
    "<p>No hace falta saberse todo el organigrama, pero sí qué hace cada pieza para situar a España.</p>" +
    tabla(["Institución", "Función", "Papel de España"], [
      ["<b>Consejo Europeo</b>", "Reúne a jefes de Estado y de Gobierno y marca la orientación política", "El presidente del Gobierno participa; Madrid 1995 y Sevilla 2002"],
      ["<b>Consejo de la UE</b>", "Los ministros de cada país legislan junto al Parlamento; la presidencia rota cada seis meses", "Cinco presidencias (tabla siguiente)"],
      ["<b>Comisión Europea</b>", "Propone leyes y vigila los tratados", "Comisarios españoles: Marín, Matutes, Almunia, Solbes, Borrell (como Alto Representante)"],
      ["<b>Parlamento Europeo</b>", "Elegido por sufragio universal cada cinco años", "Elecciones desde 1987; Borrell lo presidió (2004-2007)"],
      ["<b>BCE</b> y Tribunal de Justicia", "Política monetaria del euro; garantiza que se cumple el derecho de la Unión", "El Banco de España integra el Eurosistema"]
    ]) +
    "<h5>Las cinco presidencias españolas del Consejo</h5>" +
    tabla(["Periodo", "Presidente del Gobierno", "Qué destacó"], [
      ["<b>Enero-junio de 1989</b>", "Felipe González", "El Consejo Europeo de Madrid respaldó el informe Delors sobre la unión económica y monetaria; la peseta entró en el SME"],
      ["<b>Julio-diciembre de 1995</b>", "Felipe González", "Consejo Europeo de Madrid: nombre «euro» y calendario de la moneda única; arranque del Proceso de Barcelona"],
      ["<b>Enero-junio de 2002</b>", "José María Aznar", "Llegada de las monedas y billetes en euros; Consejo de Sevilla sobre inmigración"],
      ["<b>Enero-junio de 2010</b>", "Zapatero", "Primera con el Tratado de Lisboa en vigor; crisis de la deuda griega"],
      ["<b>Julio-diciembre de 2023</b>", "Pedro Sánchez", "Quinta presidencia, en curso al cerrar este relato (noviembre de 2023); sus resultados finales quedan fuera"]
    ]) +
    ojo("«Presidencia del Consejo» no es lo mismo que «presidente de la Comisión» ni que «presidente del Consejo Europeo». La española es una presidencia <b>rotatoria</b> y semestral: no manda sobre la UE, coordina y propone la agenda.") });

  nuevas.push({ h: "8. Los ejes de la política exterior, comparados", html:
    "<p>La política exterior de la democracia se apoya en cuatro ejes que no se excluyen. Es una tabla para memorizar.</p>" +
    tabla(["Eje", "Instrumentos principales", "Hitos que debes fechar"], [
      ["<b>Europa</b>", "CEE/UE, euro, Schengen; la prioridad de todos los gobiernos", "1985 (firma), 1986 (ingreso), 1992 (Maastricht), 1999 y 2002 (euro)"],
      ["<b>Atlántico</b>", "OTAN y relación bilateral con EE. UU. (bases de Rota y Morón)", "1982 (ingreso), 1986 (referéndum), 1988 (convenio), 1999 (estructura militar)"],
      ["<b>Iberoamérica</b>", "Cumbres Iberoamericanas, cooperación al desarrollo, inversiones, lengua y cultura", "1991 (Guadalajara), 1992 (Quinto Centenario), 2005 (SEGIB)"],
      ["<b>Mediterráneo y Magreb</b>", "Proceso de Barcelona, Unión por el Mediterráneo, relación con Marruecos y Argelia, inmigración", "1991 (Conferencia de Madrid y Tratado con Marruecos), 1995 (Barcelona), 2008 (UpM)"]
    ]) +
    "<p>La clave de esta política es el <b>consenso</b> entre PSOE y PP en lo esencial (Europa, OTAN), más alguna discrepancia en intensidad: la relación con EE. UU. (Irak, 2003), con Iberoamérica o con Marruecos.</p>" +
    "<h5>Cómo se relaciona con el tema 11</h5>" +
    "<p>Con Franco, la política exterior era defensiva: aislamiento (1946-1950), apertura por la Guerra Fría y el acuerdo con EE. UU. (1953) y petición fracasada a la CEE. La democracia invirtió esa lógica: España <b>busca</b> la integración y desempeña un papel de «puente» con Iberoamérica y el Mediterráneo.</p>" +
    w("clasificar", "etapas") });

  nuevas.push({ h: "9. Iberoamérica y el Mediterráneo", html:
    "<h5>Iberoamérica</h5>" +
    "<ul><li>La <b>primera Cumbre Iberoamericana</b> se celebró en Guadalajara (México) el <b>18 de julio de 1991</b> (la cumbre duró dos días): reúne a jefes de Estado y de Gobierno de España, Portugal y los países de América Latina. En 2005 se creó la <b>Secretaría General Iberoamericana (SEGIB)</b>, con sede en Madrid.</li>" +
    "<li>El <b>Quinto Centenario</b> de 1492 (celebrado en 1992) sirvió para estrechar vínculos, aunque también generó debates sobre el significado de la conquista.</li>" +
    "<li><b>Economía</b>: desde los años 90 empresas españolas (bancos, telecomunicaciones, energía) invirtieron en América Latina. Un episodio de tensión fue la expropiación a Repsol del 51 % de YPF por Argentina, el <b>16 de abril de 2012</b>.</li>" +
    "<li><b>Cooperación</b>: ayuda al desarrollo y becas; relación diversa con cada país (Cuba, Venezuela, México…).</li></ul>" +
    "<h5>Mediterráneo y Magreb</h5>" +
    "<ul><li><b>Conferencia de Paz de Madrid</b> sobre Oriente Próximo, abierta el <b>30 de octubre de 1991</b>: reunió en una misma mesa a Israel y a delegaciones árabes y palestinas, con EE. UU. y la URSS como copatrocinadores.</li>" +
    "<li><b>Proceso de Barcelona</b>: la Conferencia Euromediterránea, reunida desde el <b>27 de noviembre de 1995</b> (declaración el 28), creó una asociación de la UE con los países de la ribera sur en tres capítulos: política y seguridad, economía (zona de libre comercio) y cultura y sociedad. Se relanzó como <b>Unión por el Mediterráneo</b> (París, <b>13 de julio de 2008</b>, con secretariado en Barcelona).</li>" +
    "<li><b>Marruecos</b>: <b>Tratado de Amistad, Buena Vecindad y Cooperación (4 de julio de 1991)</b>. Es un socio económico y de control de la inmigración, con asuntos sensibles: Ceuta y Melilla, el Sáhara y la crisis de Perejil (sección 11).</li></ul>" +
    ojo("No todo lo que es «Mediterráneo» es el «Proceso de Barcelona»: éste es de <b>1995</b>, con la UE; la Unión por el Mediterráneo es de <b>2008</b> y la Conferencia de Madrid es de <b>1991</b> y trataba de Oriente Próximo.") });

  nuevas.push({ h: "10. EE. UU., ONU y misiones de paz", html:
    "<h5>La relación con Estados Unidos</h5>" +
    "<p>De los Pactos de Madrid (1953) al Convenio de 1988: de la dependencia de la dictadura a un tratado entre iguales con la democracia. Las bases de <b>Rota</b> (marina) y <b>Morón</b> (aire) siguen en uso conjunto. La relación tuvo su momento más tenso con el apoyo a la guerra de Irak (foto de las Azores, 16 de marzo de 2003) y la retirada de tropas en 2004 (tema 14), y desde entonces se normalizó dentro de la OTAN.</p>" +
    "<h5>ONU y misiones internacionales</h5>" +
    "<ul><li>España ingresó en la ONU en 1955 y ha sido miembro no permanente del <b>Consejo de Seguridad</b> en cinco ocasiones (1969-1970, 1981-1982, 1993-1994, 2003-2004 y 2015-2016).</li>" +
    "<li>Sus Fuerzas Armadas participan en misiones de paz desde <b>1989</b> (Angola y Namibia); después, Bosnia y Croacia (1992), Kosovo (1999), <b>Afganistán</b> (2002 a 2021), <b>Líbano</b> (UNIFIL, desde 2006) y la operación antipiratería de la UE <b>Atalanta</b> (desde 2008).</li>" +
    "<li><b>Qué defender en una respuesta</b>: son misiones de la ONU, la OTAN o la UE, con mandato internacional, a diferencia de la intervención en Irak (2003), que no tuvo respaldo del Consejo de Seguridad.</li></ul>" +
    "<p>Estas misiones tuvieron un coste humano para los militares y para las familias; el relato histórico lo recoge con respeto, como ejemplo del compromiso de España con la seguridad colectiva.</p>" +
    w("orden", "orden15") });

  nuevas.push({ h: "11. Asuntos pendientes: Gibraltar y Sáhara Occidental", html:
    "<p>Dos asuntos de los que más se pregunta. Cada uno tiene <b>hechos</b> (fechas) y <b>posturas</b> (que se exponen sin tomar partido).</p>" +
    "<h5>Gibraltar</h5>" +
    tabla(["Fecha", "Hecho"], [
      ["<b>13 de julio de 1713</b>", "<b>Tratado de Utrecht</b>: España cede la ciudad, castillo y puerto a Gran Bretaña"],
      ["<b>10 de septiembre de 1967</b>", "Referéndum en Gibraltar: casi todos votan seguir con el Reino Unido"],
      ["1969", "España cierra la <b>verja</b> (frontera terrestre)"],
      ["<b>5 de febrero de 1985</b>", "Reapertura plena de la verja, tras la Declaración de Bruselas de 1984"],
      ["<b>7 de noviembre de 2002</b>", "Consulta en Gibraltar: rechazo masivo a una soberanía compartida"],
      ["<b>31 de diciembre de 2020</b>", "Acuerdo de principio entre España y Reino Unido, tras el Brexit, para evitar una frontera «dura»"]
    ]) +
    "<p><b>Posturas.</b> España reclama la soberanía sobre el Peñón y propone negociar con Reino Unido; Naciones Unidas lo considera un territorio por descolonizar y pide negociación. Los gibraltareños defienden su derecho a decidir y su vínculo con el Reino Unido, y Londres no acepta cambios sin su consentimiento. En noviembre de 2023 el estatuto definitivo tras el Brexit seguía en negociación.</p>" +
    "<h5>Sáhara Occidental</h5>" +
    tabla(["Fecha", "Hecho"], [
      ["16 de octubre de 1975", "Dictamen del Tribunal Internacional de Justicia: no hay vínculos de soberanía con Marruecos ni con Mauritania que impidan la libre determinación"],
      ["<b>6 de noviembre de 1975</b>", "<b>Marcha Verde</b> marroquí, con Franco agonizante"],
      ["<b>14 de noviembre de 1975</b>", "<b>Acuerdos de Madrid</b> (España, Marruecos y Mauritania): España abandona la administración del territorio, que se completa en febrero de 1976"],
      ["<b>29 de abril de 1991</b>", "El Consejo de Seguridad crea la misión <b>MINURSO</b>, para un referéndum que no se ha celebrado"],
      ["<b>18 de marzo de 2022</b>", "Se hace público que el Gobierno español considera el plan marroquí de autonomía la base «más seria, realista y creíble»"]
    ]) +
    "<p><b>Posturas.</b> Marruecos defiende su soberanía y ofrece autonomía; el Frente Polisario, con respaldo argelino, exige un referéndum de autodeterminación; la ONU mantiene el territorio en su lista de los pendientes de descolonización. En España el asunto genera debate político y social por los lazos históricos.</p>" +
    "<h5>Otros focos con Marruecos</h5>" +
    "<p>La <b>crisis de Perejil</b> (islote ocupado por Marruecos el <b>11 de julio de 2002</b> y desalojado por España días después) y la entrada masiva en Ceuta de mayo de 2021 muestran que la relación bilateral alterna cooperación y tensiones.</p>" +
    ojo("«Sáhara Occidental» no se vendió ni se cedió a Marruecos: en <b>1975</b> España transfirió <b>la administración</b> (no la soberanía) en los Acuerdos de Madrid. El matiz es muy preguntado.") });

  nuevas.push({ h: "12. Inmigración y retos globales", html:
    "<h5>De país de emigrantes a país de inmigración</h5>" +
    "<p>Hasta los años setenta España era un país de <b>emigración</b> (a Europa y América). Desde mediados de los 90 se convirtió en país de <b>inmigración</b>, atraída por la construcción, los servicios y los cuidados. La población extranjera pasó de alrededor del 2 % en el año 2000 a más del 12 % en 2010.</p>" +
    tabla(["Fecha", "Medida o hecho"], [
      ["1 de julio de 1985", "Primera ley de extranjería (LO 7/1985), a las puertas de la CEE"],
      ["<b>11 de enero de 2000</b>", "<b>Ley Orgánica 4/2000</b> de derechos y libertades de los extranjeros"],
      ["2005", "Proceso de regularización extraordinaria: más de medio millón de solicitudes"],
      ["2006", "Crisis de los cayucos: más de 30.000 llegadas a Canarias; refuerzo de la cooperación con África y del control europeo"]
    ]) +
    "<p>El Consejo Europeo de <b>Sevilla</b> (<b>21 de junio de 2002</b>) puso la inmigración en el centro de la agenda de la UE. La política española combina vías legales, control de fronteras con cooperación de los países de origen y acogida.</p>" +
    "<h5>Retos globales de la última década</h5>" +
    "<ul><li><b>Clima</b>: Madrid acogió la cumbre del clima COP25, que se abrió el <b>2 de diciembre de 2019</b>.</li>" +
    "<li><b>Pandemia de COVID-19</b> (desde marzo de 2020; tema 14): la UE respondió con <b>Next Generation EU</b>, acordado el <b>21 de julio de 2020</b>, con 750.000 millones de euros para toda la Unión; España canalizó una parte importante (unos 70.000 millones en transferencias) mediante su Plan de Recuperación.</li>" +
    "<li><b>Guerra de Ucrania</b>: desde la invasión rusa a gran escala del 24 de febrero de 2022, España participó en las sanciones y la ayuda de la UE y acogió a refugiados.</li></ul>" +
    "<h5>Hechos e interpretaciones: cómo hablar de lo reciente</h5>" +
    tabla(["Hechos (no se discuten)", "Interpretaciones o valoraciones (se discuten)"], [
      ["España ingresó en la CEE el 1 de enero de 1986", "Si se negoció bien o si el coste para algunos sectores fue excesivo"],
      ["La peseta dejó de ser moneda legal el 28 de febrero de 2002", "Si el euro favoreció más que perjudicó a España"],
      ["En 2005 hubo una regularización extraordinaria", "Si fue un acierto o un efecto llamada"],
      ["En marzo de 2022 se hizo pública una carta sobre el Sáhara", "Si el cambio fue oportuno"]
    ]) +
    "<p>Regla: usa <b>fechas, cargos y cifras</b> comprobables, presenta las posturas («según el Gobierno…», «para la oposición…») y di hasta cuándo llega tu información. Este tema se cierra en <b>noviembre de 2023</b>.</p>" });

  nuevas.push({ h: "13. Comentario de fuente resuelto: la pregunta del referéndum de la OTAN (1986)", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (pregunta del referéndum del 12 de marzo de 1986 y condiciones del Gobierno; <b>fragmento adaptado</b>, no literal):<br><em>«¿Considera conveniente para España permanecer en la Alianza Atlántica, de acuerdo con los términos propuestos por el Gobierno de la Nación? […] La participación de España en la Alianza Atlántica no incluirá su incorporación a la estructura militar integrada. Se mantendrá la prohibición de instalar, almacenar o introducir armas nucleares en territorio español. Se procederá a la reducción progresiva de la presencia militar de los Estados Unidos en España.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>político-jurídico</b> y de naturaleza pública: la pregunta oficial de una consulta popular, con las condiciones fijadas por el Gobierno. Autor: el Gobierno de Felipe González (PSOE). Fecha: 12 de marzo de 1986. Destinatario: el electorado español.</li>" +
    "<li><b>2. Contexto.</b> España había entrado en la OTAN en 1982 con la UCD, sin referéndum. El PSOE, que lo criticó («OTAN, de entrada no»), prometió una consulta, pero en el Gobierno defendió la permanencia (Decálogo de octubre de 1984). El 1 de enero de 1986 España había ingresado en la CEE: salir de la OTAN, argumentaba el Gobierno, podía debilitar esa integración.</li>" +
    "<li><b>3. Ideas.</b> (a) Se pregunta por <b>permanecer</b>, no por ingresar. (b) Tres condiciones: no integrarse en la <b>estructura militar</b>, mantener España <b>sin armas nucleares</b> y <b>reducir</b> la presencia de EE. UU. (c) Las condiciones intentan responder a quienes temían una implicación militar excesiva.</li>" +
    "<li><b>4. Relación con el tema.</b> Ilustra el cambio de postura del PSOE, el valor de la consulta popular en política exterior y el equilibrio entre Europa y Atlántico. Ganó el «sí» con el 52,54 % y la estructura militar se negoció más tarde (1999).</li>" +
    "<li><b>5. Conclusión.</b> El documento muestra cómo la democracia resolvió con un voto un debate de seguridad que la dictadura nunca había planteado. Sus consecuencias (Convenio de 1988, integración de 1999) sirvieron para consolidar la posición de España en Occidente.</li></ol>" +
    ojo("Errores típicos: (1) fechar el referéndum en 1982 o confundirlo con el ingreso; (2) decir que «ganó el no»; (3) olvidar que el Gobierno era del PSOE; (4) afirmar que España salió de la OTAN: <b>se quedó</b>.") +
    "<p><b>Y si el documento es otro.</b> Con la <b>Declaración de Barcelona</b> (1995; fragmento adaptado: «establecer un espacio común de paz y estabilidad, crear una zona de prosperidad compartida y favorecer la comprensión entre las culturas»), la clave es: texto diplomático multilateral, tres capítulos (política y seguridad, economía, cultura), fecha de 1995, presidencia española, y su relanzamiento en 2008. Con un <b>gráfico</b> del PIB o de fondos europeos: identifica años, tendencia (ascenso 1986-2007, caída 2008-2013) y explica con CEE, euro y crisis.</p>" });

  nuevas.push({ h: "14. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Estructura: <b>introducción → desarrollo → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. El ingreso de España en la CEE", "Respuesta modelo:", [
      "<b>Antecedentes.</b> Solicitud de asociación (1962), Acuerdo Preferencial (1970), solicitud de adhesión (1977) y negociaciones desde 1979.",
      "<b>Hechos.</b> Tratado firmado el 12 de junio de 1985 y en vigor el 1 de enero de 1986, junto con Portugal; periodos transitorios.",
      "<b>Efectos.</b> Fondos estructurales y de cohesión, PAC, infraestructuras, convergencia y apertura económica; costes en industria y pesca.",
      "<b>Conclusión.</b> Culminó la normalización democrática y puso fin al aislamiento."
    ]) +
    ejemplo("Pregunta 2. OTAN: ingreso y referéndum", "Respuesta modelo:", [
      "<b>Ingreso.</b> 30 de mayo de 1982, con Calvo-Sotelo (UCD), sin consulta; el PSOE se opuso.",
      "<b>Referéndum.</b> 12 de marzo de 1986, con Felipe González: «sí» con el 52,54 % y tres condiciones.",
      "<b>Después.</b> Convenio con EE. UU. (1988) e integración en la estructura militar (1999).",
      "<b>Conclusión.</b> Cambio de postura del PSOE y consenso posterior en la política atlántica."
    ]) +
    ejemplo("Pregunta 3. De la CEE a la Unión Europea y el euro", "Respuesta modelo:", [
      "<b>Hitos.</b> Acta Única (1986), Maastricht (1992; ciudadanía europea y Fondo de Cohesión), Schengen (1995).",
      "<b>Euro.</b> Criterios de convergencia, cuenta en 1999, monedas y billetes en 2002.",
      "<b>Conclusión.</b> Más integración, más estabilidad y menos soberanía monetaria."
    ]) +
    ejemplo("Pregunta 4. España en el mundo actual", "Respuesta modelo:", [
      "<b>Ejes.</b> Europa, Atlántico, Iberoamérica (Cumbres desde 1991) y Mediterráneo (Proceso de Barcelona, 1995).",
      "<b>Participación.</b> ONU y misiones de paz; presidencias del Consejo de la UE.",
      "<b>Asuntos abiertos.</b> Gibraltar, Sáhara Occidental, inmigración y retos globales.",
      "<b>Conclusión.</b> De aislado a actor integrado, con prudencia sobre lo reciente."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz15") + w("hesp15_linea") + w("quiz", "errores") + w("tarjetas", "tarjetas15") });

  B.parte.hesp15a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
