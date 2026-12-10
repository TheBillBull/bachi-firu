/* ============================================================
   Historia de España · ampliaciones · Tema 5: La crisis del Antiguo Régimen (1788-1833)
   (parte A: teoría. Parte B, historia_esp_t05b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Antes de 1808: Carlos IV, Godoy, la Revolución francesa y la dependencia de Napoleón (Trafalgar, Fontainebleau) → tabla de fechas + interactivo hesp_etapas.
   2. Orden de los hechos de 1807-1808 (Fontainebleau, Aranjuez, Dos de Mayo, Bayona, Bailén) → «ordenar» y tabla.
   3. La Guerra de la Independencia como tres cosas a la vez (guerra nacional, revolución y guerra civil): guerrilla, afrancesados, Estatuto de Bayona → tabla comparativa.
   4. Juntas, Cortes de Cádiz y decretos: qué se cambió y qué NO (confesionalidad, sufragio indirecto) → tabla Antiguo Régimen / Cádiz.
   5. La Constitución de 1812: soberanía nacional, división de poderes, sufragio, rey → comentario resuelto de artículos.
   6. Las tres etapas de Fernando VII: quién manda y cómo se pasa de una a otra (1814, 1820, 1823) → tabla + «clasificar».
   7. Pronunciamiento, Cien Mil Hijos de San Luis y Santa Alianza: cómo cae el Trienio → sección propia.
   8. Cuestión sucesoria: Ley Sálica, Pragmática Sanción (1830) y origen del carlismo → sección propia.
   9. La emancipación de América: causas, fases, protagonistas y Ayacucho (1824) → interactivo hesp_america.
   10. Economía y sociedad: por qué el Antiguo Régimen ya no se sostiene → sección propia.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t5/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. La crisis de 1808
  secciones[0] =
    "<h5>Los 45 años de este tema, de un vistazo</h5>" +
    "<p>Este tema va de 1788, cuando Carlos IV sube al trono, a 1833, cuando muere Fernando VII. Son <b>45 años</b> en los que cae el Antiguo Régimen: el rey absoluto, los privilegios de la nobleza y del clero, la sociedad estamental. Mueve el control: verás que la Guerra de la Independencia dura solo seis años, pero cambia más cosas que los treinta restantes.</p>" +
    w("hesp_etapas") +
    "<h5>Antes de 1808: un rey débil, un valido y una Revolución al otro lado de los Pirineos</h5>" +
    "<p><b>Carlos IV</b> (1788-1808) heredó de su padre, Carlos III, un país reformado por la Ilustración, pero él no era un rey de estudios: prefería la caza y la música, y dejó el gobierno en manos de su esposa, María Luisa de Parma, y del favorito de ambos, <b>Manuel Godoy</b>, un guardia de corps que llegó a primer ministro en <b>1792</b>. Un <b>valido</b> o «favorito» es la persona de confianza del rey que gobierna en su nombre, sin haber sido elegida por nadie (ya viste otros en el tema 3).</p>" +
    "<p>Pocos meses después de empezar su reinado estalló la <b>Revolución francesa (1789)</b>: la monarquía absoluta caía en el país vecino. Los gobiernos españoles reaccionaron con <b>miedo</b>. Floridablanca puso un «cordón sanitario» para que no entraran ni personas ni periódicos ni ideas; luego, Aranda y Godoy cambiaron varias veces de política. Cuando los franceses ejecutaron a Luis XVI (enero de 1793), España le declaró la guerra a la República (<b>Guerra de la Convención, 1793-1795</b>). Salió mal: los franceses invadieron Cataluña y el País Vasco, y la <b>Paz de Basilea (1795)</b> puso fin al conflicto. Godoy recibió el título de «Príncipe de la Paz», y España dio un giro: con el <b>Tratado de San Ildefonso (1796)</b> pasó a ser <b>aliada de Francia</b> contra Gran Bretaña, una alianza que ya no abandonaría hasta 1808.</p>" +
    "<h5>El precio de la alianza francesa: Trafalgar y la bancarrota</h5>" +
    "<p>Aliarse con Francia significó enfrentarse a la Marina británica, la mejor del mundo. El 21 de octubre de <b>1805</b>, frente al cabo de <b>Trafalgar</b> (Cádiz), la flota franco-española (Villeneuve, Gravina, Churruca) fue destruida por la de Nelson, que murió en la batalla. España perdió buena parte de su Armada y, con ella, la capacidad de defender sus rutas con América. Al mismo tiempo la guerra arruinó la Hacienda: el comercio con las colonias se cortaba, el Estado se endeudaba emitiendo <b>vales reales</b> (papel que perdía valor) y Godoy recurrió en <b>1798</b> a una desamortización de bienes de obras pías y hospitales, el primer intento serio de vender propiedades de la Iglesia (la gran desamortización, la de Mendizábal, llegará en el tema 6). Añade malas cosechas y hambrunas (1803-1804): el descontento popular crecía.</p>" +
    "<h5>De Fontainebleau al Motín de Aranjuez: cómo se pierde un país en cinco meses</h5>" +
    "<p>Napoleón, que dominaba Europa, quería cerrar los puertos a los británicos (el <b>Bloqueo Continental</b>) y Portugal seguía comerciando con ellos. Por el <b>Tratado de Fontainebleau</b> (27 de octubre de <b>1807</b>) Godoy aceptó que un ejército francés cruzase España para invadir Portugal, que se repartirían entre ambos países; Godoy esperaba quedarse con un principado en el sur. Pero los franceses no se fueron: ocuparon las principales plazas del norte (Pamplona, Barcelona, San Sebastián) a base de engaños, con decenas de miles de soldados. España era ya un país ocupado y casi nadie lo sabía.</p>" +
    "<p>Había además una guerra dentro de la familia real. El príncipe de Asturias, <b>Fernando</b>, odiaba a Godoy y conspiraba contra él con su círculo (el «partido fernandino»): en el otoño de 1807 se descubrió el complot (<b>proceso de El Escorial</b>) y Fernando acabó pidiendo perdón a su padre. Los tres bandos (Godoy, Fernando, Napoleón) esperaban su oportunidad.</p>" +
    "<p>La oportunidad llegó en marzo de <b>1808</b>. La Corte, en Aranjuez, se preparaba para huir hacia Andalucía (¡como la familia real portuguesa había huido a Brasil!). El pueblo y los partidarios de Fernando pensaron que Godoy quería llevarse al rey a América. Entre el <b>17 y el 19 de marzo de 1808</b> estalló el <b>Motín de Aranjuez</b>: una multitud asaltó el palacio de Godoy, que fue detenido, y Carlos IV, asustado, <b>abdicó el 19 de marzo en su hijo Fernando VII</b>. Fue una mezcla de motín popular y golpe de la nobleza fernandina, y es el primer acto de la crisis.</p>" +
    ojo("Confusión típica: el Motín de Aranjuez es de <b>marzo de 1808</b> y el Dos de Mayo es de <b>mayo de 1808</b>. No fue un motín contra los franceses, sino contra Godoy; y quien abdicó fue Carlos IV, no Fernando VII.") +
    "<h5>Las abdicaciones de Bayona (mayo de 1808)</h5>" +
    "<p>Napoleón vio que tenía a la familia real dividida y se ofreció como árbitro: convocó a Carlos IV, a María Luisa, a Godoy y a Fernando VII a <b>Bayona</b> (Francia). Fernando VII, que acababa de entrar en Madrid (24 de marzo), se dejó engañar y salió hacia Francia. Allí, el <b>5 de mayo de 1808</b> Carlos IV cedió sus derechos a Napoleón y el <b>6 de mayo</b> Fernando VII <b>renunció a la corona</b> en favor de su padre, que ya no la tenía. Así, Napoleón dispuso de la corona de España y se la entregó a su hermano <b>José Bonaparte</b>, que reinó como <b>José I</b>. Es lo que llamamos las <b>abdicaciones de Bayona</b>: un rey que abdica en su padre, un padre que abdica en un extranjero. Los españoles consideraron nulos esos actos porque se hicieron bajo coacción y sin el consentimiento de la nación.</p>" +
    tabla(["Fecha", "Hecho"], [
      ["1788", "Sube al trono Carlos IV"],
      ["1789", "Revolución francesa"],
      ["1792", "Godoy, primer ministro"],
      ["1793-1795", "Guerra de la Convención; termina con la Paz de Basilea (1795)"],
      ["1796", "Tratado de San Ildefonso: alianza con Francia"],
      ["21 de octubre de 1805", "Trafalgar: derrota naval franco-española"],
      ["27 de octubre de 1807", "Tratado de Fontainebleau: paso de tropas francesas hacia Portugal"],
      ["17-19 de marzo de 1808", "Motín de Aranjuez: cae Godoy y abdica Carlos IV"],
      ["5-6 de mayo de 1808", "Abdicaciones de Bayona: la corona pasa a José I"]
    ]);

  // ---------------------------------------------------------------- 2. La Guerra de la Independencia
  secciones[1] =
    "<h5>Cómo empieza: el Dos de Mayo</h5>" +
    "<p>El 2 de mayo de <b>1808</b> los madrileños se enteraron de que los últimos miembros de la familia real (los infantes) iban a ser llevados a Francia. Una multitud se concentró ante el Palacio Real y se lanzó contra los soldados franceses de Murat, entre ellos los temibles mamelucos. La revuelta fue aplastada en unas horas, y al día siguiente hubo fusilamientos (Goya los pintó en <i>El 2 de mayo de 1808 en Madrid</i> y <i>Los fusilamientos del 3 de mayo</i>, de 1814). Los oficiales <b>Daoíz y Velarde</b> resistieron en el Parque de Artillería de Monteleón; otro símbolo fue <b>Manuela Malasaña</b>. Los alcaldes de Móstoles, Andrés Torrejón y Simón Hernández, lanzaron un bando que llamaba a todos los españoles a levantarse contra los franceses: «La patria está en peligro».</p>" +
    "<p>Lo importante es que <b>no empezó el Estado, empezó el pueblo</b>: la monarquía, el gobierno y gran parte de la nobleza estaban en manos de Napoleón o dispuestos a obedecerle. El levantamiento se propagó por toda España a lo largo de mayo y junio, sin un mando común.</p>" +
    "<h5>Las Juntas: el pueblo se organiza solo</h5>" +
    "<p>Sin rey y sin gobierno, cada ciudad y cada provincia formó una <b>Junta</b> (de defensa, de armamento) que asumió el poder en nombre de Fernando VII: reclutaba soldados, cobraba impuestos y dirigía la guerra. Fue un fenómeno nuevo, de soberanía <b>desde abajo</b>. En septiembre de <b>1808</b> las juntas provinciales enviaron representantes a una <b>Junta Suprema Central</b> (Aranjuez, 25 de septiembre), presidida por el anciano Floridablanca, que dirigió la guerra y convocó las Cortes.</p>" +
    "<h5>Las fases de la guerra</h5>" +
    tabla(["Fase", "Qué ocurre"], [
      ["Verano de 1808: la sorpresa", "Los franceses fracasan en Zaragoza y Gerona (primeros sitios) y son derrotados en <b>Bailén</b> (19 de julio de 1808: capitula el general Dupont, con cerca de 18.000 soldados); José I huye de Madrid"],
      ["Fin de 1808 y 1809: Napoleón en persona", "Napoleón entra en España con su gran ejército (noviembre de 1808), toma Madrid (4 de diciembre) y repone a su hermano; los ejércitos españoles son derrotados una y otra vez"],
      ["1810-1811: el dominio francés", "Los franceses ocupan casi toda España, menos Cádiz (sitiada desde 1810); la resistencia pasa a la <b>guerrilla</b>"],
      ["1812-1813: la reconquista", "Napoleón se debilita en Rusia; el inglés Wellington gana en <b>Arapiles</b> (22 de julio de 1812) y en <b>Vitoria</b> (21 de junio de 1813); José I huye definitivamente a Francia"],
      ["Diciembre de 1813-1814: el final", "Por el Tratado de <b>Valençay</b> (11 de diciembre de 1813) Napoleón reconoce a Fernando VII como rey de España; este regresa en marzo de 1814 y la guerra termina ese año"]
    ]) +
    ojo("La fecha de Valençay confunde. El tratado se firma en <b>diciembre de 1813</b>; el rey vuelve a España en <b>marzo de 1814</b> y se da la guerra por terminada en <b>1814</b>. Por eso se dice «Guerra de la Independencia (1808-1814)»: son seis años, aunque el tratado sea de 1813.") +
    "<h5>La guerrilla y la guerra de sitios</h5>" +
    "<p>Los franceses tenían el mejor ejército de Europa, y los españoles solo podían ganarles en terreno propio. De ahí salió la <b>guerrilla</b> (en español, «guerra pequeña»; la palabra se extendió luego a todo el mundo): partidas de civiles, campesinos, curas y antiguos soldados que atacaban convoyes, cortaban caminos y desaparecían. Fueron famosos <b>Juan Martín «el Empecinado»</b>, <b>Espoz y Mina</b> y el cura <b>Merino</b>. Mantuvieron a decenas de miles de soldados franceses ocupados en vigilar las rutas, y obligaron a Napoleón a dispersar sus fuerzas. Además hubo <b>resistencias heroicas en ciudades</b>: los dos sitios de <b>Zaragoza</b> (con Palafox y Agustina de Aragón) y el de <b>Gerona</b> (1809).</p>" +
    "<h5>Tres guerras en una</h5>" +
    "<p>Para la PAU conviene explicar que fue más que una guerra «contra el invasor»:</p>" +
    "<ul><li><b>Una guerra de independencia nacional</b> contra un ejército extranjero.</li>" +
    "<li><b>Una guerra civil</b>, porque los españoles se dividieron: los «patriotas» frente a los <b>afrancesados</b>, partidarios de José I.</li>" +
    "<li><b>Una revolución política</b>: la ausencia del rey dejó la soberanía en manos de las Cortes y creó el primer régimen liberal.</li></ul>" +
    tabla(["Los patriotas", "Los afrancesados"], [
      ["Defienden a Fernando VII y rechazan al rey impuesto", "Aceptan a José I (1808-1813) como rey legítimo"],
      ["Mezcla de absolutistas (querían el regreso del Antiguo Régimen) y de liberales (querían una Constitución)", "Ilustrados, funcionarios y algunos nobles; querían reformas «desde arriba», sin revolución"],
      ["Se organizan en Juntas y luego en las Cortes de Cádiz", "Gobiernan con el Estatuto de Bayona, que Napoleón impone en 1808"],
      ["Ganan la guerra", "Al terminar, unos 10.000 se exilian a Francia: Moratín, Meléndez Valdés, Llorente"]
    ]) +
    "<h5>José I y el Estatuto de Bayona</h5>" +
    "<p>José I, a quien los españoles llamaban «Pepe Botella» sin que bebiera, no era un mal gobernante y quiso reformar: abolió la Inquisición, suprimió los señoríos y los conventos con poca gente, y modernizó la administración. Pero no tenía legitimidad: había llegado en las bayonetas francesas y sus tropas saqueaban y robaban obras de arte. El <b>Estatuto de Bayona</b> (6 de julio de <b>1808</b>) era una <b>carta otorgada</b> (una constitución que concede el rey, no la nación) con un rey que concentraba el poder, un Senado, unas Cortes de estamentos y declaraba la religión católica la única; reconocía algunos derechos individuales, pero era autoritario. Ninguna parte de España lo aplicó por completo; fue más un papel que una realidad.</p>" +
    "<h5>Consecuencias de la guerra</h5>" +
    "<ul><li><b>Demográficas</b>: cientos de miles de muertos (guerra, hambre y epidemias; el «año del hambre» en Madrid fue 1812), y miles de exiliados.</li>" +
    "<li><b>Económicas</b>: campos arrasados, ciudades destruidas, comercio hundido y Hacienda en quiebra; ya no había plata de América para sostenerla.</li>" +
    "<li><b>Políticas</b>: se rompió la comunicación con América, nacieron las Cortes y se aprobó la primera Constitución.</li>" +
    "<li><b>Culturales</b>: de aquí salen las imágenes más impresionantes de la guerra: <i>Los desastres de la guerra</i> de Goya.</li>" +
    "<li><b>Sociales</b>: la guerrilla y el ejército popular dieron un nuevo poder a los militares, que intervendrán en política durante todo el siglo con los <b>pronunciamientos</b>.</li></ul>";

  // ---------------------------------------------------------------- 3. Cádiz
  secciones[2] =
    "<h5>De las Juntas a las Cortes: cómo llega la soberanía a Cádiz</h5>" +
    "<p>La Junta Central, agobiada por la derrota militar, se disolvió a principios de <b>1810</b> y dejó el poder a un <b>Consejo de Regencia</b>, que convocó Cortes. Las eligieron de manera especial: como una parte del país estaba ocupada, se eligieron diputados suplentes entre los gaditanos refugiados. El <b>24 de septiembre de 1810</b> se reunieron en la Isla de León (San Fernando) y poco después en <b>Cádiz</b>, una ciudad protegida por la flota británica y llena de comerciantes y burgueses, lo que ayudaba al liberalismo. Había unos 300 diputados a lo largo de las sesiones, entre ellos americanos, abogados, clérigos y escritores; y muy pocos nobles.</p>" +
    "<p>Había tres grupos:</p>" +
    "<ul><li>Los <b>liberales</b> (Muñoz Torrero, Argüelles, Toreno, Mejía Lequerica): querían una Constitución y que la soberanía fuese de la nación. Eran minoría, pero estaban bien organizados.</li>" +
    "<li>Los <b>absolutistas</b>, llamados «serviles» por los liberales (Inguanzo, Borrull): querían volver al rey absoluto y a los privilegios.</li>" +
    "<li>Los <b>americanos</b>: reclamaban igualdad de representación para las colonias (que se les negó), y suelen votar con los liberales.</li></ul>" +
    "<h5>Las primeras decisiones: el decreto de soberanía (24 de septiembre de 1810)</h5>" +
    "<p>La primera sesión proclamó que los diputados representaban a la nación y que la <b>soberanía nacional</b> residía en ellas: la autoridad ya no vendría del rey sino del pueblo. Era una revolución silenciosa. Siguieron decretos que desmontaban el Antiguo Régimen:</p>" +
    tabla(["Decreto", "Fecha", "Qué cambia"], [
      ["Libertad de imprenta", "10 de noviembre de 1810", "Se puede publicar sobre política sin censura previa (no sobre religión)"],
      ["Abolición de los señoríos jurisdiccionales", "6 de agosto de 1811", "Los nobles dejan de impartir justicia en sus tierras; pero conservan la propiedad de las tierras"],
      ["Abolición de la Inquisición", "22 de febrero de 1813", "Desaparece el tribunal de la fe"],
      ["Supresión de gremios y libertad de industria", "1813", "Cualquiera puede ejercer un oficio; fin de los privilegios de los gremios"],
      ["Abolición de la tortura", "1811", "Se humaniza la justicia"]
    ]) +
    "<h5>La Constitución de 1812: «la Pepa»</h5>" +
    "<p>Se promulgó el <b>19 de marzo de 1812</b>, día de San José (por eso «la Pepa»). Tiene <b>384 artículos</b>, es la Constitución más larga del siglo XIX y la primera de España. Sus principios, que se piden en la PAU:</p>" +
    "<ul><li><b>Soberanía nacional</b> (art. 3): la soberanía reside en la nación, no en el rey.</li>" +
    "<li><b>División de poderes</b> (arts. 15-17): legislativo (Cortes con el rey), ejecutivo (el rey) y judicial (los tribunales).</li>" +
    "<li><b>Cortes unicamerales</b> (una sola cámara), con diputados elegidos por <b>sufragio universal masculino indirecto</b> (en tres grados: parroquia, partido y provincia): voto a los varones mayores de 25 años, pero no a las mujeres, ni a los sirvientes ni a los descendientes de africanos.</li>" +
    "<li><b>Monarquía moderada</b>: el rey conserva el poder ejecutivo y un <b>veto suspensivo</b> (puede retrasar una ley, pero no impedirla para siempre).</li>" +
    "<li><b>Derechos</b>: igualdad ante la ley en lo civil, libertad de imprenta, propiedad, inviolabilidad del domicilio; se crea una <b>Milicia Nacional</b> y se establecen ayuntamientos y diputaciones electivos.</li>" +
    "<li><b>Confesionalidad católica</b> (art. 12): la religión católica es la única permitida. Era un liberalismo moderado en lo religioso.</li></ul>" +
    tabla(["", "Antiguo Régimen", "Constitución de 1812"], [
      ["Soberanía", "En el rey (absoluta)", "En la nación"],
      ["Poderes", "Concentrados en el rey", "Separados: Cortes, rey y tribunales"],
      ["Cortes", "Por estamentos, convocadas por el rey", "Una cámara, elegida por los ciudadanos, que se reúne cada año"],
      ["Sociedad", "Privilegios por nacimiento", "Igualdad ante la ley; fin de señoríos y gremios"],
      ["Religión", "Católica, con Inquisición", "Católica y única, sin Inquisición (1813)"]
    ]) +
    ojo("La Constitución de 1812 no fue un texto tan radical como parece: mantenía la confesionalidad, dejaba el voto indirecto y dejaba al rey un papel importante. Pero para su tiempo era revolucionaria, y por eso Fernando VII la derogó. No confundas el <b>sufragio universal masculino</b> (todos los hombres, aunque en la práctica indirecto) con el <b>sufragio censitario</b> (solo los que pagaban determinada renta), que será el de las constituciones de 1834 y 1845.") +
    "<h5>Vigencia, influencia y derogación</h5>" +
    "<p>Estuvo vigente muy poco: de 1812 a 1814, después en el Trienio (1820-1823) y brevemente en 1836-1837. Pero su influencia fue inmensa: fue modelo de los liberales de Portugal, Nápoles, el Piamonte y América Latina, y fue el símbolo del liberalismo español durante todo el siglo. En México se hizo famosa y se incorporó a las constituciones americanas.</p>";

  // ---------------------------------------------------------------- 4. Fernando VII
  secciones[3] =
    "<h5>Las tres etapas, un ciclo que se repite</h5>" +
    "<p>Fernando VII es el rey que más dividió a los españoles. Lo llamaron «el Deseado» cuando volvió de Francia (porque había sido el símbolo de la lucha contra Napoleón), y al morir lo llamaron «el Rey Felón» (por traicionar a quienes habían luchado por él). Su reinado se divide en tres etapas, y lo que ocurre es siempre lo mismo: <b>el rey no acepta cambios y los liberales se rebelan con un pronunciamiento</b>.</p>" +
    tabla(["Etapa", "Fechas", "Quién manda", "Cómo empieza", "Cómo acaba"], [
      ["Sexenio Absolutista", "1814-1820", "Rey absoluto", "Decreto de Valencia (4 de mayo de 1814)", "Pronunciamiento de Riego (1820)"],
      ["Trienio Liberal", "1820-1823", "Rey constitucional, Cortes", "El rey jura la Constitución de 1812 (9 de marzo de 1820)", "Cien Mil Hijos de San Luis (1823)"],
      ["Década Ominosa", "1823-1833", "Rey absoluto", "El rey es liberado (1 de octubre de 1823)", "Muerte del rey (29 de septiembre de 1833)"]
    ]) +
    "<h5>Sexenio Absolutista (1814-1820)</h5>" +
    "<p>Al volver, Fernando VII recibió el <b>Manifiesto de los Persas</b> (12 de abril de 1814), un escrito firmado por 69 diputados absolutistas que le pedían que anulase la Constitución y restableciese el absolutismo (se llama «de los Persas» porque empieza con una referencia a la antigua costumbre persa de pasar cinco días de anarquía a la muerte de un rey). Con el apoyo del ejército, el rey publicó en Valencia el <b>decreto del 4 de mayo de 1814</b>: la Constitución y todos los actos de las Cortes quedaban <b>nulos y sin ningún valor</b>, como si nunca hubieran existido. Restauró la Inquisición, los señoríos, los gremios y los privilegios; encarceló o exilió a los diputados liberales (Argüelles, Muñoz Torrero) y a los afrancesados.</p>" +
    "<p>Sin dinero, con la Hacienda hundida y con la guerra de América en marcha, el régimen era frágil. Los liberales se organizaron en sociedades secretas, sobre todo la masonería, y probaron varios <b>pronunciamientos</b> (Espoz y Mina en 1814, Porlier en 1815, Lacy en 1817, Vidal en 1819): todos fracasaron. Un <b>pronunciamiento</b> es una sublevación militar contra el gobierno, con un manifiesto político, pero sin intención de que los militares gobiernen ellos: se «pronuncian» para que gobiernen otros.</p>" +
    "<h5>El pronunciamiento de Riego y el Trienio Liberal (1820-1823)</h5>" +
    "<p>El 1 de enero de <b>1820</b>, en Cabezas de San Juan (Sevilla), el comandante <b>Rafael del Riego</b> proclamó la Constitución de 1812 al frente de un ejército destinado a reprimir la independencia de América. Esta vez triunfó: otras guarniciones se sumaron y el 9 de marzo el rey, acorralado, <b>juró la Constitución</b>. Comenzó el <b>Trienio Liberal</b>. Las Cortes recuperaron la obra de Cádiz: suprimieron de nuevo señoríos y mayorazgos, abolieron la Inquisición, aprobaron un nuevo <b>Código Penal (1822)</b>, una primera división provincial (1822) y la <b>Milicia Nacional</b>.</p>" +
    "<p>El Trienio no funcionó, por tres razones: (1) el rey <b>sabotaba</b> a los gobiernos con su veto y conspiraba con las potencias absolutistas; (2) los liberales se dividieron entre los <b>moderados</b> o «doceañistas» (los de Cádiz, como Martínez de la Rosa y Argüelles) y los <b>exaltados</b> (Riego, sociedades patrióticas, más radicales y populares); (3) <b>los absolutistas</b> (nobles, clero y campesinos descontentos) se alzaron en partidas realistas y formaron una Regencia en la Seo de Urgel (1822).</p>" +
    "<h5>Los Cien Mil Hijos de San Luis (1823)</h5>" +
    "<p>Las potencias europeas de la <b>Santa Alianza</b> (Rusia, Austria, Prusia y Francia), que luchaban contra las revoluciones desde el Congreso de Viena (1815), no podían tolerar un régimen liberal en España. En el <b>Congreso de Verona</b> (1822) acordaron que Francia interviniera. En abril de <b>1823</b> entró un ejército francés de unos 100.000 hombres al mando del <b>duque de Angulema</b>: los «<b>Cien Mil Hijos de San Luis</b>» (nombre que les dio la monarquía francesa por San Luis, rey de Francia). Casi nadie les opuso resistencia: el campesinado estaba cansado de la revolución. El gobierno huyó a Sevilla y luego a Cádiz con el rey; los franceses tomaron el fuerte del <b>Trocadero</b> (31 de agosto de 1823) y Fernando VII fue «liberado» el <b>1 de octubre de 1823</b>. Declaró nulo todo lo hecho en el Trienio. Riego fue ahorcado el 7 de noviembre.</p>" +
    "<h5>La Década Ominosa (1823-1833)</h5>" +
    "<p>«Ominosa» significa «mala, odiosa» (así la bautizaron los liberales). Hubo una <b>represión</b> durísima: depuraciones de funcionarios y militares, fusilamientos (Mariana Pineda en 1831 y Torrijos en 1831), exilio liberal (Londres y París, donde vivió Espronceda) y policía política. La <b>Inquisición</b> no se restableció oficialmente, pero se crearon unas Juntas de Fe y los <b>Voluntarios Realistas</b> hicieron de milicia absolutista.</p>" +
    "<p>Pero el rey comprendió que sin reformas administrativas el Estado quebraba, y su ministro de Hacienda, <b>López Ballesteros</b>, hizo un presupuesto anual, creó el Banco de San Fernando (1829) y promulgó el <b>Código de Comercio</b> (1829) y la Bolsa de Madrid. No eran reformas liberales: el rey no cedió ni un milímetro de poder político. Además surgió una oposición por la derecha, los <b>ultras</b>, que consideraban que el rey no era lo bastante absolutista: la revuelta de los <b>Agraviados</b> (Cataluña, 1827) fue su primera manifestación, y de ahí saldrá el carlismo.</p>" +
    "<h5>La cuestión sucesoria: de la Ley Sálica a la Pragmática Sanción de 1830</h5>" +
    "<p>Felipe V había traído de Francia en <b>1713</b> la <b>Ley Sálica</b>, que excluía a las mujeres del trono si había varones en la familia. Por eso, cuando Fernando VII se casó con María Cristina de Borbón-Dos Sicilias (su cuarta esposa) sin hijos varones, el heredero parecía su hermano <b>Carlos María Isidro</b>, absolutista convencido. Pero el rey, para que reinase su hija, publicó el <b>29 de marzo de 1830</b> la <b>Pragmática Sanción</b>, un decreto aprobado en realidad por las Cortes de <b>1789</b> con Carlos IV, que derogaba la Ley Sálica y permitía reinar a las mujeres. El <b>10 de octubre de 1830</b> nació <b>Isabel</b>, la futura Isabel II.</p>" +
    "<p>En septiembre de 1832, el rey enfermó gravemente y los partidarios de Carlos (en los llamados hechos de La Granja) lo convencieron de derogar la Pragmática; al recuperarse la restableció. El 29 de septiembre de <b>1833</b> murió Fernando VII; su hija, de tres años, fue proclamada reina bajo la regencia de su madre. Don Carlos se negó a reconocerla y comenzó la <b>Primera Guerra Carlista</b> (tema 6). Con la sucesión, además, se produjo un cambio político: María Cristina, para defender los derechos de su hija, tuvo que apoyarse en los liberales, y por eso la crisis dinástica abrió la puerta al liberalismo.</p>" +
    ojo("La Pragmática Sanción no es de 1830 sin más: la aprobaron las Cortes en <b>1789</b> y no se publicó; Fernando VII la <b>publicó en 1830</b>. Y el origen del carlismo no es solo dinástico: Carlos defendía el <b>absolutismo</b> y la Iglesia frente al liberalismo.");

  // ---------------------------------------------------------------- 5. América
  secciones[4] =
    "<h5>Causas: por qué una crisis europea acabó con un imperio</h5>" +
    "<p>La independencia de la América española no estaba escrita, pero ya había causas profundas antes de 1808:</p>" +
    "<ul><li><b>Causas políticas y económicas</b>: los <b>criollos</b> (blancos nacidos en América, ricos y cultos) estaban excluidos de los altos cargos, que se reservaban a los peninsulares, y chocaban con el monopolio comercial de España (que, tras la liberalización de 1778, seguía limitando su comercio libre).</li>" +
    "<li><b>Ideas</b>: la Ilustración, la independencia de los Estados Unidos (1776) y la Revolución francesa (1789) mostraron que se podía romper con una metrópoli y construir una república.</li>" +
    "<li><b>Contexto internacional</b>: Gran Bretaña quería abrir los mercados americanos y apoyó a los insurgentes; Estados Unidos reconoció las nuevas repúblicas (1822) y, con la Doctrina Monroe (1823), avisó a Europa de que no volviera a intervenir.</li>" +
    "<li><b>El detonante, 1808</b>: con el rey prisionero de Napoleón, ¿a quién obedecer? Los criollos hicieron lo mismo que los peninsulares: crearon <b>juntas</b> en nombre de Fernando VII, pero ellos mismos se quedaron con el poder.</li></ul>" +
    "<h5>Fases del proceso</h5>" +
    tabla(["Fase", "Fechas", "Qué ocurre"], [
      ["Juntas y primeras declaraciones", "1808-1815", "Juntas en Caracas (1810) y Buenos Aires (1810); el <b>Grito de Dolores</b> del cura Hidalgo (México, 1810); Venezuela declara su independencia en 1811. España envía a Morillo y recupera casi todo en 1815"],
      ["Campañas libertadoras", "1816-1824", "San Martín cruza los Andes y libera Argentina (Tucumán, 1816) y Chile (Chacabuco, 1817 y Maipú, 1818), y llega a Perú; Bolívar libera Colombia (<b>Boyacá, 1819</b>) y Venezuela (<b>Carabobo, 1821</b>); Sucre gana en Pichincha (1822)"],
      ["La batalla final", "1824", "Sucre derrota al virrey La Serna en <b>Ayacucho</b> (9 de diciembre de 1824), que pone fin al dominio español en el continente"]
    ]) +
    "<p>Dos líderes con dos proyectos: <b>Bolívar</b>, «el Libertador», soñaba con una gran unión de repúblicas (la Gran Colombia); <b>San Martín</b>, más moderado, prefería monarquías constitucionales; ambos se reunieron en Guayaquil en 1822 y San Martín se retiró. En México, el proceso fue distinto: el militar realista <b>Iturbide</b> pactó con los insurgentes el <b>Plan de Iguala</b> (1821) y México fue independiente ese año, primero como imperio.</p>" +
    w("hesp_america") +
    "<h5>El papel de la política española</h5>" +
    "<p>Las <b>Cortes de Cádiz</b> declararon que los americanos eran ciudadanos iguales, pero les dieron menos diputados de los que les correspondían; Fernando VII en 1814 volvió al absolutismo y trató de reconquistar las colonias por la fuerza, sin negociar. Y fue el pronunciamiento de Riego, un ejército que debía embarcarse hacia América, el que mostró que España ya no podía sostener la guerra. El Trienio quiso negociar, pero era tarde.</p>" +
    "<h5>Consecuencias</h5>" +
    "<ul><li><b>Para España</b>: pierde sus colonias (conserva Cuba, Puerto Rico y Filipinas) y con ellas la plata y el mercado; la Hacienda queda arruinada; y se hunde su peso internacional. No reconocerá la independencia de México hasta 1836.</li>" +
    "<li><b>Para América</b>: nacen países independientes, a menudo en guerras civiles; la economía queda ligada a Gran Bretaña y, luego, a Estados Unidos; se mantienen las desigualdades de la época colonial (los criollos heredan el poder).</li></ul>";

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Economía y sociedad: por qué el Antiguo Régimen no se sostenía", html:
    "<p>Antes de los hechos políticos, conviene entender el suelo en que se apoyan. En 1788 España seguía siendo una <b>sociedad estamental</b> (nobleza, clero y estado llano), con una economía casi enteramente agraria. Tres problemas hacían que el sistema ya estuviese muy tocado antes de 1808:</p>" +
    "<ul><li><b>La Hacienda</b>: el Estado gastaba más de lo que ingresaba. Los nobles y el clero no pagaban casi impuestos, y la guerra de 1793 y la alianza con Francia aumentaron el gasto. El resultado fueron los vales reales, la inflación y la desamortización de Godoy (1798).</li>" +
    "<li><b>La tierra</b>: gran parte estaba «amortizada» (en manos de la Iglesia y de la nobleza, que no podían vender, y de los municipios), y los campesinos pagaban rentas y diezmos. Los liberales querían <b>propiedad libre</b>: tierra que se pudiese comprar y vender.</li>" +
    "<li><b>Las ideas</b>: la burguesía, los abogados y los militares ilustrados admiraban un modelo de Estado nuevo, con leyes iguales para todos.</li></ul>" +
    tabla(["Grupo", "Qué quería", "Dónde está en el tema"], [
      ["Absolutistas", "Rey sin límites, Iglesia fuerte, privilegios", "Persas (1814), Década Ominosa, Carlos María Isidro"],
      ["Liberales moderados (doceañistas)", "Constitución con rey fuerte, orden", "Cádiz, Trienio (Martínez de la Rosa)"],
      ["Liberales exaltados", "Más soberanía popular, Milicia, libertad de reunión", "Trienio (Riego, sociedades patrióticas)"],
      ["Afrancesados", "Reformas ilustradas sin revolución", "Estatuto de Bayona, José I"]
    ]) +
    "<p>El problema de fondo del liberalismo español es que <b>era minoritario</b>: lo defendían las clases medias de las ciudades (Cádiz, Madrid, Barcelona), pero la mayoría del país era campesina, analfabeta y católica, y vio en él una amenaza para la religión. Por eso el liberalismo necesitó al <b>ejército</b>, y por eso triunfó mediante pronunciamientos, no por elecciones.</p>" });

  nuevas.push({ h: "7. Comentario de fuente resuelto: la Constitución de 1812", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>. En Madrid cae con frecuencia un texto de la Constitución de 1812; aquí tienes uno típico.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Constitución política de la Monarquía española, Cádiz, 19 de marzo de 1812; <b>fragmento con ortografía actualizada</b>):<br><em>«Art. 1. La Nación española es la reunión de todos los españoles de ambos hemisferios. […] Art. 3. La soberanía reside esencialmente en la Nación, y por lo mismo pertenece a esta exclusivamente el derecho de establecer sus leyes fundamentales. […] Art. 12. La religión de la Nación española es y será perpetuamente la católica, apostólica, romana, única verdadera. La Nación la protege por leyes sabias y justas, y prohíbe el ejercicio de cualquiera otra. […] Art. 15. La potestad de hacer las leyes reside en las Cortes con el Rey. Art. 16. La potestad de hacer ejecutar las leyes reside en el Rey. Art. 17. La potestad de aplicar las leyes en las causas civiles y criminales reside en los tribunales establecidos por la ley.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico-político</b>, de carácter <b>público</b> y <b>normativo</b>: artículos de una constitución. Autor colectivo: las Cortes Generales y Extraordinarias reunidas en Cádiz (1810-1813). Destinatario: los españoles «de ambos hemisferios» (incluidos los de América). Finalidad: fundar un nuevo orden político basado en la nación.</li>" +
    "<li><b>2. Contexto.</b> España está invadida por Napoleón (Guerra de la Independencia, 1808-1814), el rey Fernando VII está retenido en Francia tras las abdicaciones de Bayona, y gran parte del país está ocupado. En Cádiz, protegida por la flota británica, los diputados liberales aprovechan el vacío de poder para hacer una revolución legal. Es la respuesta liberal al Estatuto de Bayona.</li>" +
    "<li><b>3. Ideas.</b> (a) La nación incluye a <b>todos los españoles de ambos hemisferios</b> (se reconoce a los americanos como parte de la nación). (b) La <b>soberanía nacional</b>: el poder reside en la nación y solo ella puede hacer sus leyes fundamentales; el rey deja de ser dueño del Estado. (c) La <b>confesionalidad</b>: la religión católica es la única permitida, lo que limita la libertad religiosa. (d) La <b>división de poderes</b>: legislativo (Cortes con el rey), ejecutivo (rey) y judicial (tribunales).</li>" +
    "<li><b>4. Relación con el tema.</b> El texto resume los principios del liberalismo de Cádiz y es el contrapunto del absolutismo de Fernando VII. Sus principios se concretaron en los decretos de las Cortes (libertad de imprenta, abolición de señoríos, abolición de la Inquisición). Fernando VII lo derogó en 1814 (Sexenio), Riego lo restauró en 1820 (Trienio) y los Cien Mil Hijos de San Luis lo hicieron caer en 1823.</li>" +
    "<li><b>5. Conclusión.</b> La Constitución de 1812 es el punto de partida del <b>constitucionalismo español</b>: la primera vez que se afirma que el poder viene de la nación. Aunque estuvo vigente muy poco, inspiró a los liberales españoles, portugueses e hispanoamericanos durante todo el siglo XIX. Su límite es la confesionalidad y el sufragio indirecto: era un liberalismo moderado.</li></ol>" +
    ojo("Errores típicos: (1) decir que la Constitución de 1812 estableció la <b>república</b> o el sufragio femenino: era una monarquía y votaban solo los hombres; (2) olvidar que el art. 12 prohíbe otras religiones; (3) copiar los artículos sin explicar qué significan; (4) confundirla con el Estatuto de Bayona (una carta otorgada por Napoleón).") +
    "<p><b>Y si el documento es otro.</b> Con el <b>Manifiesto de los Persas (1814)</b>: texto político de 69 diputados absolutistas; contexto del regreso del rey; idea: la Constitución es una usurpación de los derechos del rey; consecuencia: el decreto del 4 de mayo de 1814 y el Sexenio. Con el <b>bando de Móstles</b> o <i>Los fusilamientos del 3 de mayo</i> de Goya: la reacción popular contra la invasión. Con un <b>mapa</b> de la independencia: sitúa los países y las campañas de San Martín y Bolívar, y la batalla de Ayacucho (1824).</p>" });

  nuevas.push({ h: "8. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Recuerda la estructura: <b>introducción (qué y cuándo) → desarrollo (apartados) → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. La crisis de 1808 y la Guerra de la Independencia", "Respuesta modelo:", [
      "<b>Antecedentes.</b> Carlos IV y Godoy; alianza con Francia (San Ildefonso, 1796); Trafalgar (1805); Fontainebleau (1807).",
      "<b>Crisis.</b> Motín de Aranjuez (marzo de 1808), abdicación de Carlos IV y abdicaciones de Bayona (mayo de 1808); José I.",
      "<b>Guerra.</b> Dos de Mayo, Juntas, Bailén (1808), guerrilla y sitios; Arapiles y Vitoria; Valençay y regreso del rey (1814).",
      "<b>Consecuencias.</b> Destrucción, exilio de afrancesados, Cortes de Cádiz, pérdida de América.",
      "<b>Conclusión.</b> Una guerra nacional, civil y revolucionaria a la vez."
    ]) +
    ejemplo("Pregunta 2. Las Cortes de Cádiz y la Constitución de 1812", "Respuesta modelo:", [
      "<b>Contexto.</b> Juntas, Junta Central, Regencia; reunión de las Cortes en la Isla de León y Cádiz (1810).",
      "<b>Decretos.</b> Soberanía nacional, libertad de imprenta (1810), abolición de señoríos (1811), de la Inquisición (1813).",
      "<b>Constitución.</b> 19 de marzo de 1812: soberanía nacional, división de poderes, Cortes de una cámara, sufragio masculino indirecto, monarquía moderada, confesionalidad católica.",
      "<b>Destino.</b> Derogada en 1814, restaurada en 1820-1823; modelo del liberalismo.",
      "<b>Conclusión.</b> Primera constitución española; punto de partida de la revolución liberal."
    ]) +
    ejemplo("Pregunta 3. El reinado de Fernando VII", "Respuesta modelo:", [
      "<b>Sexenio absolutista (1814-1820).</b> Persas, decreto de Valencia (4 de mayo de 1814), represión y pronunciamientos fallidos.",
      "<b>Trienio liberal (1820-1823).</b> Riego (1 de enero de 1820), juramento (9 de marzo), reformas, división liberal y presión absolutista.",
      "<b>Década ominosa (1823-1833).</b> Cien Mil Hijos de San Luis, represión, reformas de López Ballesteros, ultras.",
      "<b>Sucesión.</b> Pragmática Sanción (1830), nacimiento de Isabel, carlismo.",
      "<b>Conclusión.</b> Un reinado que no logra restaurar el Antiguo Régimen y deja una guerra civil."
    ]) +
    ejemplo("Pregunta 4. La independencia de la América española", "Respuesta modelo:", [
      "<b>Causas.</b> Criollos excluidos, monopolio comercial, ideas ilustradas, independencia de Estados Unidos, vacío de poder de 1808.",
      "<b>Fases.</b> Juntas y Grito de Dolores (1810); reconquista de Morillo (1815); campañas de San Martín y Bolívar (1816-1824).",
      "<b>Final.</b> Ayacucho (9 de diciembre de 1824).",
      "<b>Consecuencias.</b> España solo conserva Cuba, Puerto Rico y Filipinas; Hacienda arruinada; nacen nuevos Estados."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz5") + w("orden", "orden5b") + w("quiz", "errores") + w("tarjetas", "tarjetas5") });

  B.parte.hesp5a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
