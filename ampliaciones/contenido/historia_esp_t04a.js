/* ============================================================
   Historia de España · ampliaciones · Tema 4: España en la órbita francesa: el reformismo de los primeros Borbones (1700-1788)
   (parte A: teoría. Parte B, historia_esp_t04b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. La Guerra de Sucesión es a la vez internacional y civil; bandos y causas → tabla de bandos + cronología.
   2. Utrecht (1713): qué se pierde, quién se lo queda y qué se conserva → tabla de cesiones + emparejar.
   3. Los Decretos de Nueva Planta: una fecha distinta por territorio, y las excepciones (Navarra, País Vasco) → interactivo hesp_nplanta.
   4. Instituciones borbónicas: secretarías de despacho, intendentes, capitanes generales, Audiencias → tabla «antes / después».
   5. Reyes y política exterior: Pactos de Familia (1733, 1743, 1761) y su balance → tabla + ordenar.
   6. Fernando VI: neutralidad, Ensenada, catastro y por qué no se aplicó la «única contribución».
   7. Carlos III y sus ministros: quién hizo qué (Esquilache, Aranda, Campomanes, Floridablanca, Olavide) → emparejar.
   8. Motín de Esquilache (1766) y expulsión de los jesuitas (1767): causas, desarrollo, consecuencias → esquema + V/F.
   9. Ilustración y despotismo ilustrado: qué propone y sus límites (estamentos, Inquisición, tierra amortizada).
   10. Comentario de fuente: el Decreto de Nueva Planta de Valencia y Aragón (1707) → comentario resuelto paso a paso.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t4/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Guerra de Sucesión
  secciones[0] =
    "<h5>Los 88 años de este tema, de un vistazo</h5>" +
    "<p>Este tema va de la muerte de Carlos II (1700) a la de Carlos III (1788): <b>88 años</b> y tres reyes, con un reinado larguísimo (Felipe V) y dos más cortos. Mueve el control y fíjate en quién reina y qué hitos han pasado cada año.</p>" +
    w("hesp_borbones") +
    "<h5>Por qué una herencia acaba en guerra europea</h5>" +
    "<p>Carlos II murió el <b>1 de noviembre de 1700</b> sin hijos. En su testamento (<b>2 de octubre de 1700</b>) nombró heredero a <b>Felipe de Anjou</b>, de 16 años, nieto del rey francés Luis XIV (la Casa de Borbón), con la condición de que mantuviera unida la Monarquía. Había otro candidato serio: el <b>archiduque Carlos de Austria</b>, hijo del emperador Leopoldo I, de la rama austriaca de los Habsburgo. El problema no era solo quién se sentaba en Madrid, sino lo que significaba para Europa: si Francia y España acababan en la misma familia, el equilibrio de poder se rompía. Por eso <b>Inglaterra y Holanda</b> temían un bloque borbónico en el Atlántico y el Mediterráneo, mientras el <b>Imperio</b> quería conservar la herencia para los Habsburgo. En 1701 se formó la <b>Gran Alianza de La Haya</b> (Inglaterra, Holanda e Imperio) contra Francia y Felipe V; en 1703, el archiduque se proclamó rey de España como «Carlos III».</p>" +
    "<h5>Una guerra con dos caras</h5>" +
    "<p>La PAU espera que expliques las dos dimensiones del conflicto: una <b>guerra internacional</b> por el equilibrio europeo y una <b>guerra civil</b> entre españoles. No fue «Castilla contra Cataluña» a secas: hubo austracistas en Castilla y felipistas en Aragón, pero el reparto general fue éste:</p>" +
    tabla(["", "Bando borbónico (Felipe V)", "Bando austracista (archiduque Carlos)"], [
      ["Candidato", "Felipe de Anjou, nieto de Luis XIV", "Archiduque Carlos de Austria, hijo del emperador"],
      ["Apoyos exteriores", "Francia", "Inglaterra, Holanda, Imperio (y, más tarde, Portugal y Saboya)"],
      ["Apoyos en España", "Castilla (nobleza y ciudades), Navarra y País Vasco", "Corona de Aragón: Aragón, Valencia, Cataluña y Mallorca"],
      ["Por qué", "Orden dinástico del testamento; modelo francés fuerte", "Miedo a que un Borbón centralista suprimiera fueros e instituciones propias"]
    ]) +
    "<h5>Cronología fina de la guerra</h5>" +
    tabla(["Fecha", "Hecho"], [
      ["1700", "Testamento de Carlos II (2 de octubre) y muerte del rey (1 de noviembre)"],
      ["1701", "Gran Alianza de La Haya: empieza la guerra"],
      ["1704", "Una flota anglo-holandesa toma Gibraltar (4 de agosto)"],
      ["1705", "Pacto de Génova: Cataluña se alía con Inglaterra y reconoce al archiduque"],
      ["1707", "Victoria borbónica en Almansa (25 de abril); primeros Decretos de Nueva Planta"],
      ["1711", "Muere el emperador José I: el archiduque Carlos hereda el Imperio"],
      ["1713", "Paz de Utrecht (11 de abril)"],
      ["1714", "Paz de Rastatt (Francia e Imperio); cae Barcelona el 11 de septiembre"],
      ["1715", "Se rinde Mallorca, último foco austracista"]
    ]) +
    "<p>El giro está en <b>1711</b>: cuando el archiduque se convirtió en emperador (Carlos VI), a Inglaterra le dejó de interesar que reuniera Imperio y Monarquía Hispánica, un nuevo gigante habsburgués. Prefirió negociar la paz y reconocer a un Borbón, con garantías de que nunca reinaría en París y Madrid a la vez. Los catalanes quedaron solos y resistieron el asedio de Barcelona hasta el <b>11 de septiembre de 1714</b>.</p>" +
    "<h5>La Paz de Utrecht (1713): qué se pierde y qué se gana</h5>" +
    "<p>La paz son varios tratados: Utrecht (1713) con Gran Bretaña y otros, y Rastatt (1714) entre Francia y el Imperio. Para España fijó:</p>" +
    tabla(["Qué", "Quién se lo queda", "Observación"], [
      ["Felipe V, rey de España y de las Indias", "Reconocido por todos", "Renuncia a sus derechos al trono francés (para impedir la unión de las dos coronas)"],
      ["Gibraltar y Menorca", "Gran Bretaña", "Dos bases navales británicas en el Mediterráneo occidental"],
      ["Asiento de negros y «navío de permiso»", "Gran Bretaña", "Treinta años de monopolio de venta de esclavos a América y un barco anual de comercio permitido"],
      ["Países Bajos españoles, Milán, Nápoles y Cerdeña", "Austria (Carlos VI)", "Fin de la presencia española en Flandes y gran parte de Italia"],
      ["Sicilia", "Saboya", "Más tarde la cambiará por Cerdeña"]
    ]) +
    w("clasificar", "utrecht") +
    ojo("No confundas: en Utrecht España pierde sus dominios europeos <b>no peninsulares</b> (Italia y Flandes), no territorio peninsular salvo Gibraltar y la isla de Menorca. El Rosellón se había perdido ya en 1659 (tema 3). Y recuerda que Gibraltar fue conquistado en 1704, antes de la paz, que solo lo reconoció.") +
    "<p><b>Consecuencias.</b> España deja de ser una «monarquía universal» con dominios en Europa y se convierte en una potencia de segundo orden cuyo centro de gravedad es <b>América</b>; Gran Bretaña emerge como gran potencia marítima; y para los territorios de la Corona de Aragón, la derrota marca el principio del fin de sus instituciones propias (sección siguiente).</p>";

  // ---------------------------------------------------------------- 2. Nueva Planta
  secciones[1] =
    "<h5>Qué eran los Decretos de Nueva Planta y por qué no son uno solo</h5>" +
    "<p>Los «Decretos de Nueva Planta» no son una ley única, sino una <b>serie de decretos</b>, uno por territorio, dados según iba ganando Felipe V. Su fundamento, que verás en el comentario resuelto, era el <b>derecho de conquista</b>: los reinos que se habían rebelado habían perdido sus privilegios. Por eso la fecha cambia en cada caso, y la PAU suele preguntarla:</p>" +
    w("hesp_nplanta") +
    "<h5>Qué cambió con la Nueva Planta</h5>" +
    "<ul><li><b>Se suprimieron las instituciones propias:</b> Cortes, fueros, Diputaciones y Generalitats. En 1707 se suprimió también el Consejo de Aragón en Madrid. A partir de entonces los territorios se rigen por las <b>leyes de Castilla</b> (el derecho público; buena parte del derecho civil de Cataluña, Aragón y Mallorca se mantuvo).</li>" +
    "<li><b>Gobierno territorial nuevo:</b> un <b>capitán general</b> (jefe militar y político, que preside la Audiencia), una <b>Real Audiencia</b> como tribunal supremo, y <b>corregidores</b> en las ciudades en lugar de los antiguos magistrados municipales. En Cataluña, la Audiencia usaba el castellano.</li>" +
    "<li><b>Impuestos más parejos:</b> la Corona de Aragón empezó a pagar contribuciones directas (en Cataluña, el <b>catastro</b>), de forma que ya no solo contribuía Castilla.</li>" +
    "<li><b>Universidades:</b> en Cataluña se cerraron las universidades locales y se creó una sola, la de <b>Cervera</b> (1717), vigilada por el rey.</li></ul>" +
    "<p>Las <b>Cortes</b> pasaron a ser, en la práctica, las de Castilla, con representantes de Aragón y Valencia a partir de 1709: de ahí que se diga que las Cortes de Castilla se convierten en las «Cortes de España». Y en la práctica el rey convocó muy pocas: la monarquía borbónica es <b>absoluta</b>.</p>" +
    "<h5>Las excepciones: Navarra y el País Vasco</h5>" +
    "<p>Navarra y las tres provincias vascas (Álava, Vizcaya y Guipúzcoa) habían apoyado a Felipe V, y éste les <b>respetó sus fueros</b>: Navarra mantuvo sus Cortes, su virrey y su sistema fiscal propio, y las provincias vascas, sus Juntas, sus exenciones fiscales y sus propias aduanas, que las separaban del resto de Castilla. El resultado fue una España <b>más uniforme, pero no del todo</b>: un detalle que explica los debates forales del siglo XIX (tema 6).</p>" +
    ojo("Error típico: «Los Decretos de Nueva Planta (1707-1716) abolieron los fueros de toda España.» Falso: solo los de los reinos de la Corona de Aragón, y no todos en la misma fecha. Navarra y el País Vasco conservaron los suyos precisamente por haber sido leales.") +
    "<h5>Nuevas instituciones de gobierno: del Consejo al ministro</h5>" +
    "<p>Felipe V importó de Francia la idea de que el rey debe gobernar con <b>funcionarios que dependen directamente de él</b>, no con grandes Consejos de nobles. El cambio, resumido:</p>" +
    tabla(["Con los Austrias", "Con los Borbones"], [
      ["Sistema polisinodial: Consejos territoriales y temáticos (Castilla, Aragón, Indias, Estado…)", "Los Consejos pierden poder (el de Castilla sigue como tribunal supremo) y mandan las <b>Secretarías de Estado y del Despacho</b> (1714), antecedente de los ministerios"],
      ["Validos (noble de confianza que gobierna en nombre del rey)", "Secretarios de Despacho: ministros que dependen del rey y rinden cuentas ante él"],
      ["Corregidores y virreyes, cada reino con su administración", "<b>Intendentes</b> (1718; definitivos desde 1749): agentes del rey que recaudan impuestos y fomentan la economía; <b>capitanes generales</b> y Audiencias en cada territorio"],
      ["Cada reino, sus leyes y Cortes", "Una monarquía absoluta y uniforme, con las leyes de Castilla como modelo"]
    ]) +
    "<p>Los <b>intendentes</b> (ordenanza de 1718, suprimidos en 1721 y restablecidos por Fernando VI en 1749) son una de las piezas clave: cada provincia tendrá un delegado directo del rey que se ocupa de la Hacienda, el ejército y el fomento. Con las <b>secretarías</b> nace la idea de un <b>gobierno por materias</b> (Estado, Guerra, Marina e Indias, Justicia y Hacienda); en 1787 Floridablanca reunirá a los secretarios en una <b>Junta Suprema de Estado</b>, antecedente del Consejo de Ministros.</p>" +
    "<h5>Centralismo borbónico frente a centralismo de Olivares</h5>" +
    "<p>Es la gran idea de relación entre temas. Olivares (1624) quiso «reducir estos reinos al estilo y leyes de Castilla» y provocó 1640; los Borbones lo consiguieron por la fuerza tras ganar una guerra. La diferencia es de <b>método y de circunstancias</b>: los Austrias se encontraron resistencia sin haber vencido; Felipe V pudo aplicar la «conquista».</p>";

  // ---------------------------------------------------------------- 3. Reformismo primeros Borbones
  secciones[2] =
    "<h5>Felipe V (1700-1746): reformas con ministros franceses e italianos</h5>" +
    "<p>Felipe V reinó casi medio siglo, con una interrupción: en <b>enero de 1724</b> abdicó en su hijo <b>Luis I</b>, que murió en agosto del mismo año, y Felipe volvió al trono. Su reinado tiene dos influencias: la <b>francesa</b> (Orry, la princesa de los Ursinos) en los primeros años y la <b>italiana</b> de su segunda esposa, <b>Isabel de Farnesio</b>, con ministros como <b>Alberoni</b> y <b>Patiño</b>, empeñada en recuperar posiciones en Italia para sus hijos. Su balance interior es la <b>centralización</b> (sección 2), un ejército y una armada más profesionales, y el fomento de las manufacturas reales (tapices, cristal, paños).</p>" +
    "<h5>La política exterior: los Pactos de Familia</h5>" +
    "<p>Con la derrota de Utrecht, España buscó una <b>alianza con Francia</b>, la otra rama de los Borbones, frente a Gran Bretaña y Austria. Se llaman «Pactos de Familia» porque unen a las dos ramas borbónicas:</p>" +
    tabla(["Pacto", "Rey español", "Qué se logró"], [
      ["Primero, El Escorial (1733)", "Felipe V", "Alianza con Francia; el infante Carlos conquista Nápoles y Sicilia (1734)"],
      ["Segundo, Fontainebleau (1743)", "Felipe V", "Contra Austria y Gran Bretaña; un hijo de Felipe V, Felipe, obtiene Parma (Aquisgrán, 1748)"],
      ["Tercero, París (1761)", "Carlos III", "Entrada en la Guerra de los Siete Años: España pierde Florida (1763) y recibe Luisiana de Francia"]
    ]) +
    "<p>Fíjate en que el balance es <b>desigual</b>: los dos primeros dieron tronos en Italia a infantes españoles; el tercero fue un mal negocio. Con la independencia de Estados Unidos (1783), en cambio, España recuperó Menorca y Florida (sección 5).</p>" +
    "<h5>Fernando VI (1746-1759): el reinado de la paz</h5>" +
    "<p>Hijo de Felipe V, <b>Fernando VI</b> y su esposa Bárbara de Braganza gobernaron con una política de <b>neutralidad</b>: ni guerra con Gran Bretaña ni con Francia. Esa paz permitió reformar. El ministro clave fue el <b>marqués de la Ensenada</b> (secretario de Hacienda, Guerra, Marina e Indias desde 1743; cae en 1754), cuyas medidas son frecuentes en la PAU:</p>" +
    "<ul><li><b>Catastro de Ensenada (1749):</b> una enorme encuesta (con un interrogatorio de cuarenta preguntas) sobre propiedades y rentas de los pueblos de Castilla, para sustituir los múltiples impuestos por una <b>única contribución</b> proporcional a la riqueza. Los privilegiados (nobleza y clero) se resistieron y la reforma <b>no se aplicó</b>, aunque dejó la mayor fuente histórica del siglo.</li>" +
    "<li><b>Marina:</b> grandes astilleros y arsenales (Ferrol, Cádiz, Cartagena) para recuperar una flota potente.</li>" +
    "<li><b>Intendencias restablecidas (1749)</b> y obras públicas (caminos, canales).</li>" +
    "<li><b>Concordato de 1753</b> con el papa, que reconoció al rey el patronato regio, es decir, el derecho de presentar a casi todos los obispos de España: un triunfo del <b>regalismo</b> (la defensa del poder del rey frente al del papa).</li>" +
    "<li><b>Tratado de Madrid (1750)</b> con Portugal: se intercambiaba la colonia de Sacramento por los territorios de las misiones jesuitas del Paraguay; fue tan impopular que se anuló en el Tratado del Pardo (1761).</li></ul>" +
    ojo("No es lo mismo el Catastro de Ensenada (1749, un censo de riqueza para una «única contribución» que no llegó a implantarse) que el Censo de Floridablanca (1787, un censo de población, el más completo del siglo). Ensenada y Floridablanca son de reinados distintos.") +
    "<h5>La Hacienda y la economía: reformas, pero con techo</h5>" +
    "<p>Entre 1700 y 1788 la población pasó de entre <b>7 y 8 millones</b> a cerca de <b>10,4 millones</b> (censo de Floridablanca, 1787) y la economía repuntó, sobre todo en la periferia: <b>Cataluña</b> (indianas y manufacturas) y la cornisa cantábrica. Pero los privilegios fiscales de la nobleza y del clero, las tierras amortizadas (inalienables en manos de la Iglesia y de los mayorazgos) y los gremios limitaban lo que un rey podía hacer. Esto enlaza con la sección 4.</p>" +
    "<h5>Cronología del reformismo borbónico</h5>" +
    tabla(["Fecha", "Hecho"], [
      ["1707-1716", "Decretos de Nueva Planta"],
      ["1714", "Secretarías de Estado y del Despacho"],
      ["1718", "Ordenanza de intendentes"],
      ["1724", "Abdicación de Felipe V en Luis I (vuelve a reinar ese año)"],
      ["1733", "Primer Pacto de Familia"],
      ["1746", "Fernando VI, rey"],
      ["1749", "Catastro de Ensenada; intendentes restablecidos"],
      ["1753", "Concordato con la Santa Sede"],
      ["1759", "Carlos III, rey"]
    ]) +
    "<p>Pon a prueba si sabes asignar cada hecho a su reinado:</p>" + w("clasificar", "reinados4");

  // ---------------------------------------------------------------- 4. Ilustración
  secciones[3] =
    "<h5>Qué es la Ilustración (y por qué es «ilustración»)</h5>" +
    "<p>La Ilustración es un movimiento intelectual del siglo XVIII que confía en la <b>razón</b>, la ciencia y la educación como camino hacia el <b>progreso</b> y la felicidad pública. En España no tuvo la fuerza crítica de Francia: fue una ilustración <b>práctica y moderada</b>, preocupada por la agricultura, la industria y la educación, y casi siempre <b>católica y monárquica</b>. Los ilustrados españoles no querían derribar el Antiguo Régimen, sino mejorarlo desde dentro.</p>" +
    "<h5>Cómo se difunde</h5>" +
    "<ul><li><b>Academias:</b> Real Academia Española (1713, el «diccionario de autoridades»), Real Academia de la Historia (1738), Real Academia de Bellas Artes de San Fernando (1752).</li>" +
    "<li><b>Sociedades Económicas de Amigos del País:</b> grupos de nobles, clérigos y burgueses que estudian y difunden mejoras técnicas y agrarias; la primera fue la Bascongada, y en Madrid hubo otra (1775).</li>" +
    "<li><b>Prensa, tertulias y viajes de científicos</b>, y el impulso de la Corona: Gabinete de Historia Natural y Jardín Botánico.</li>" +
    "<li><b>Autores:</b> el benedictino <b>Feijoo</b> (<i>Teatro crítico universal</i>, desde 1726) combatió supersticiones; <b>Campomanes</b>, jurista y fiscal del Consejo de Castilla; y <b>Jovellanos</b>, el más completo de los ilustrados, que redactó el <i>Informe sobre la Ley Agraria</i> (1795, ya con Carlos IV), un análisis de por qué la agricultura no despegaba.</li></ul>" +
    "<h5>Despotismo ilustrado: la fórmula política</h5>" +
    "<p>Es el modo ilustrado de gobernar: el rey <b>sigue siendo absoluto</b> (no comparte el poder con Cortes ni con el pueblo) pero lo usa para impulsar reformas racionales que mejoren el bienestar de los súbditos. De ahí el lema «<b>todo para el pueblo, pero sin el pueblo</b>». Las reformas llegan <b>de arriba abajo</b>, y por eso dependen de que haya un rey y unos ministros dispuestos a hacerlas, y se paran cuando el rey o el ministro caen.</p>" +
    "<h5>Los límites de la Ilustración española</h5>" +
    "<ul><li><b>Una sociedad estamental</b>: nobleza y clero poseían gran parte de la tierra y estaban exentos de impuestos. Tocar sus privilegios provocaba resistencias (así fracasó la «única contribución»).</li>" +
    "<li><b>Tierra «amortizada»</b>: mayorazgos y bienes de la Iglesia no se podían vender ni dividir, y los campesinos tenían poco acceso a la propiedad. Campomanes y Jovellanos lo denunciaron; apenas se hizo nada.</li>" +
    "<li><b>La Inquisición y la censura</b> frenaron a quien iba demasiado lejos. El caso más famoso: <b>Pablo de Olavide</b>, organizador de las colonias de Sierra Morena, fue procesado por la Inquisición en 1778.</li>" +
    "<li><b>Una burguesía débil</b> y un pueblo en su mayoría analfabeto: las ideas ilustradas llegaban a una minoría.</li>" +
    "<li><b>Los propios reyes</b> no querían perder el control: el absolutismo era su límite.</li></ul>" +
    "<p>Con todo, la Ilustración dejó <b>obras públicas, academias, colonias agrarias, educación técnica</b> y una manera de pensar el progreso que heredará el liberalismo del siglo XIX (tema 5).</p>";

  // ---------------------------------------------------------------- 5. Carlos III
  secciones[4] =
    "<h5>Carlos III (1759-1788): el rey y sus ministros</h5>" +
    "<p>Carlos III, hijo de Felipe V e Isabel de Farnesio, ya había sido rey de <b>Nápoles y Sicilia</b> (desde 1734). Al morir su hermanastro Fernando VI sin hijos, en 1759, heredó la Corona de España. Venía con experiencia reformista y trajo a algunos ministros italianos, como <b>Esquilache</b>. Reinó 29 años y es el modelo del despotismo ilustrado español. Quién hizo qué:</p>" +
    tabla(["Ministro", "Cargo", "Se le asocia con"], [
      ["Marqués de Esquilache (italiano)", "Hacienda y Guerra", "Alumbrado y limpieza de Madrid, bando sobre capas y sombreros; cae por el motín de 1766"],
      ["Conde de Aranda (aragonés)", "Presidente del Consejo de Castilla desde 1766", "Orden público tras el motín; expulsión de los jesuitas; jefe del «partido aragonés»"],
      ["Pedro Rodríguez de Campomanes", "Fiscal del Consejo de Castilla", "Regalismo; fomento de la industria popular; investigación contra los jesuitas; honra de los oficios manuales"],
      ["Conde de Floridablanca", "Secretario de Estado (1777-1792)", "Política exterior y la Junta Suprema de Estado (1787); Censo de 1787; obras públicas"],
      ["Pablo de Olavide", "Superintendente de las colonias", "Nuevas Poblaciones de Sierra Morena; procesado por la Inquisición (1778)"],
      ["Francisco Cabarrús", "Financiero", "Banco de San Carlos (1782) y vales reales"]
    ]) +
    w("emparejar", "ministros") +
    "<h5>Las reformas económicas</h5>" +
    "<ul><li><b>Libertad de comercio de granos (1765):</b> se suprimió la tasa del precio del pan. Combinada con malas cosechas, subió el precio: fue una de las causas del motín de 1766.</li>" +
    "<li><b>Libre comercio con América (1778):</b> el «Reglamento de libre comercio» acabó con el monopolio de Cádiz y permitió comerciar con América a muchos puertos de la Península (incluidos Barcelona, Málaga, Santander o La Coruña), con aranceles más bajos. Aumentó mucho el tráfico y benefició sobre todo a la periferia, en especial a Cataluña. Siguió el monopolio de España sobre sus colonias: no era libertad con otras naciones.</li>" +
    "<li><b>Banco de San Carlos (1782)</b>, primer banco nacional, para financiar la deuda del Estado.</li>" +
    "<li><b>Obras públicas:</b> carreteras radiales desde Madrid (desde 1761), canales (Imperial de Aragón, de Castilla) y una Madrid renovada con la Puerta de Alcalá (1778), el Paseo del Prado y el futuro Museo del Prado.</li>" +
    "<li><b>Gremios y oficios:</b> se declararon «honestos» los oficios manuales (1783) y se fue abriendo el trabajo a quien no pertenecía a un gremio.</li></ul>" +
    "<h5>Sierra Morena: las Nuevas Poblaciones (1767)</h5>" +
    "<p>Sierra Morena era un tramo despoblado y peligroso del camino Madrid-Andalucía, lleno de bandoleros. Con el <b>Fuero de las Nuevas Poblaciones</b> (1767) se llevaron colonos católicos de Alemania y Flandes y se les entregó tierra en lotes pequeños e iguales, con exenciones de impuestos. Nacieron <b>La Carolina</b>, La Carlota y otros pueblos. Es el ejemplo de una reforma agraria planificada desde arriba, que buscaba poblar, cultivar y asegurar el camino, sin tocar los grandes latifundios. Aunque muchos colonos se marcharon por las difíciles condiciones, las poblaciones perduraron.</p>" +
    "<h5>El Motín de Esquilache (1766)</h5>" +
    "<p>La PAU suele pedir causas y consecuencias. Las <b>causas</b> eran de fondo (la carestía del pan tras la liberalización del grano y las malas cosechas; el malestar contra los ministros extranjeros, y el rechazo a las medidas de higiene y orden en Madrid) y la <b>chispa</b>, un bando que prohibía la <b>capa larga y el sombrero de ala ancha</b>, por motivos de seguridad: así se ocultaban las armas y la identidad. El <b>23 de marzo de 1766</b> la multitud asaltó la casa de Esquilache y pidió su destitución y la bajada de los precios. El rey huyó a Aranjuez y tuvo que ceder: <b>cayó Esquilache</b>, se bajó el pan y se retiró el bando.</p>" +
    "<p>Hubo motines parecidos en otras ciudades. Las <b>consecuencias</b>: la Corte vio un complot y señaló a los <b>jesuitas</b> como instigadores; Aranda pasó a presidir el Consejo de Castilla, y las reformas se hicieron con más prudencia. No fue una revolución, sino un motín de subsistencias con trasfondo político: el pueblo reclamaba, no cambiar el sistema, sino que el rey cumpliera su papel protector.</p>" +
    "<h5>La expulsión de los jesuitas (1767)</h5>" +
    "<p>Por una <b>Pragmática Sanción del 2 de abril de 1767</b>, Carlos III ordenó expulsar a la Compañía de Jesús de todos sus dominios: unos <b>5.000 jesuitas</b>, entre España y las colonias, fueron detenidos y enviados a los Estados Pontificios. El pretexto fue su supuesta participación en el motín (la «pesquisa secreta» de Campomanes), pero las causas profundas eran otras: el <b>regalismo</b> (los jesuitas, con un cuarto voto de obediencia al papa, eran vistos como un poder rival del rey), su influencia en la educación y en la Corte, y su poder económico. Otros países (Portugal en 1759, Francia en 1764) habían hecho lo mismo. En 1773 el papa suprimió la Compañía. Las <b>consecuencias</b>: se refuerza el poder del rey sobre la Iglesia, se pierde un sistema educativo (colegios y universidades pasaron a la Corona) y se reformaron los planes de estudio.</p>" +
    "<h5>Política exterior de Carlos III</h5>" +
    "<p>Fue una política de Pacto de Familia con Francia y de enfrentamiento con Gran Bretaña. En la <b>Guerra de los Siete Años</b>, España intervino tarde (1762) y perdió La Habana y Manila (devueltas) y, en el Tratado de París (1763), cedió Florida a Gran Bretaña, compensada por Francia con Luisiana. En la guerra de Independencia de Estados Unidos, España se alió con Francia contra Gran Bretaña (1779): recuperó <b>Menorca</b> y <b>Florida</b> (Tratado de Versalles, 1783), pero fracasó en Gibraltar, que resistió el asedio.</p>" +
    "<h5>América: reformas borbónicas</h5>" +
    "<p>También se reorganizó América para aumentar la recaudación y el control: nuevo <b>Virreinato del Río de la Plata</b> (1776), intendencias, y el libre comercio de 1778. Estas reformas, que quitaban poder a los criollos, causaron tensiones (levantamientos como el de Túpac Amaru, 1780-1781) que prepararán la independencia (tema 5).</p>" +
    "<h5>Balance del reinado</h5>" +
    "<p>Carlos III murió el <b>14 de diciembre de 1788</b>, unos meses antes de la Revolución francesa, que acabará con la confianza de la Corona en el reformismo. Su reinado se recuerda por un notable impulso a la economía, las obras públicas y la cultura, y por el fortalecimiento del poder real sobre la nobleza y la Iglesia, pero también por unas reformas incompletas: no cambiaron la estructura estamental ni la propiedad de la tierra, y el pueblo siguió siendo espectador. Le sucede <b>Carlos IV</b> (tema 5).</p>";

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Economía y sociedad en el siglo XVIII", html:
    "<p>Para comentar un texto de la época o una gráfica de población necesitas saber cómo era el país que gobernaban los Borbones.</p>" +
    "<h5>Demografía: el país vuelve a crecer</h5>" +
    "<p>Tras el estancamiento del siglo XVII, la población crece a lo largo de todo el siglo XVIII: de <b>7-8 millones</b> hacia 1700 a <b>10,4 millones</b> en el censo de Floridablanca (1787). El aumento fue mayor en la <b>periferia</b> (Cataluña, Valencia, Cantabria y Galicia) que en el interior castellano. La mortalidad seguía siendo muy alta (hambrunas y epidemias), y el crecimiento se debe al fin de las grandes crisis del XVII y a la extensión de cultivos como el maíz y la patata.</p>" +
    "<h5>Agricultura: el gran bloqueo</h5>" +
    "<p>La mayor parte de la población era campesina, y el problema era <b>quién tenía la tierra</b>. La nobleza (mayorazgos) y la Iglesia (bienes de manos muertas) poseían gran parte de ella y no podían venderla; los campesinos eran arrendatarios o jornaleros. La <b>Mesta</b> mantenía privilegios ganaderos en detrimento de los cultivos. Se roturaron nuevas tierras, pero la productividad apenas mejoró. Campomanes y Jovellanos propusieron una reforma agraria (limitar mayorazgos y amortización, repartir tierras) que no se llevó a cabo.</p>" +
    "<h5>Industria y comercio</h5>" +
    "<p>La Corona fundó <b>Reales Fábricas</b> (tapices, cristales de La Granja, porcelana del Buen Retiro, paños de Guadalajara) para sustituir importaciones. Eran caras y dependían del rey: los grandes negocios privados estaban en la periferia, sobre todo en <b>Cataluña</b>, que desarrolló una industria algodonera de «indianas» y exportó a América gracias al libre comercio (1778). La gran diferencia con Inglaterra: allí la burguesía impulsaba el cambio; aquí lo hacía el Estado.</p>" +
    "<h5>Sociedad estamental</h5>" +
    "<p>Seguía siendo una sociedad de privilegiados y no privilegiados: la <b>nobleza</b> y el <b>clero</b> (pocas personas, mucha riqueza y exenciones fiscales) y el <b>tercer estado</b> (la mayoría, que pagaba los impuestos). Los ilustrados quisieron revalorizar el trabajo (honrar los oficios manuales, 1783), pero la mentalidad cambió despacio.</p>" +
    tabla(["Sector", "Qué mejora", "Qué lo frena"], [
      ["Población", "Crece de 7-8 a 10,4 millones", "Hambrunas y epidemias; mortalidad alta"],
      ["Agricultura", "Nuevas tierras y cultivos", "Mayorazgos, manos muertas, Mesta"],
      ["Industria", "Reales Fábricas; industria textil catalana", "Gremios, altos costes y poco mercado interior"],
      ["Comercio", "Libre comercio (1778), caminos y canales", "Mercado interior mal comunicado; monopolio colonial"]
    ]) }
  );

  nuevas.push({ h: "7. Cultura y arte en el siglo XVIII", html:
    "<p>El siglo XVIII pasa del <b>barroco tardío</b> (fachadas muy decoradas, como la de Pedro de Ribera en Madrid) al <b>neoclasicismo</b>, de líneas sobrias, como el que se ve en las obras de Carlos III. Una guía rápida:</p>" +
    tabla(["Ámbito", "Ejemplos"], [
      ["Instituciones culturales", "Biblioteca Real (1712), Real Academia Española (1713), Real Academia de la Historia (1738), Academia de San Fernando (1752)"],
      ["Pensamiento", "Feijoo, Campomanes, Jovellanos"],
      ["Arquitectura barroca y de corte", "La Granja de San Ildefonso (Felipe V); Palacio Real de Madrid, empezado tras el incendio del Alcázar (1734)"],
      ["Arquitectura neoclásica", "Puerta de Alcalá (Sabatini, 1778); Juan de Villanueva (Museo del Prado)"],
      ["Pintura", "Goya empieza a pintar cartones para tapices en esta época; su gran obra es ya del reinado de Carlos IV"]
    ]) +
    "<p>La Corona usó el arte como propaganda: grandes palacios y obras públicas (el «Madrid de Carlos III») mostraban al rey como un monarca útil y moderno.</p>" });

  nuevas.push({ h: "8. Comentario de fuente resuelto: el Decreto de Nueva Planta de Valencia y Aragón (1707)", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>. Es un texto típico de la PAU.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Decreto de Felipe V de 29 de junio de 1707 que abolía los fueros de Aragón y Valencia; <b>fragmento adaptado</b> a ortografía actual):<br><em>«Considerando haber perdido los reinos de Aragón y de Valencia, y todos sus habitantes, por la rebelión que cometieron, el derecho de la conquista, […] y [por] mi deseo de reducir todos mis reinos de España a la uniformidad de unas mismas leyes, usos, costumbres y tribunales, gobernándose igualmente todos por las leyes de Castilla, […] he juzgado por conveniente abolir y derogar enteramente todos los fueros, privilegios, práctica y costumbre hasta aquí observados en los referidos reinos.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico-político</b>, de carácter <b>público</b> (un decreto real), de fuente primaria. Autor: el rey Felipe V (el texto lo preparan sus ministros). Destinatarios: los súbditos de Aragón y Valencia. Finalidad: abolir sus leyes propias y someterlos a las de Castilla.</li>" +
    "<li><b>2. Contexto.</b> Estamos en plena Guerra de Sucesión (1701-1713). Aragón y Valencia han apoyado al archiduque Carlos y el ejército borbónico acaba de vencer en <b>Almansa</b> (25 de abril de 1707); Felipe V puede imponer su voluntad. Es un texto de 1707, mucho antes del fin de la guerra, de modo que hay un ánimo de castigo.</li>" +
    "<li><b>3. Ideas.</b> (a) El <b>derecho de conquista</b>: los reinos perdieron sus derechos por rebelarse. (b) El objetivo es la <b>uniformidad</b> de leyes, costumbres y tribunales. (c) El modelo son las <b>leyes de Castilla</b>. (d) Se abolen «enteramente» los fueros y privilegios.</li>" +
    "<li><b>4. Relación con el tema.</b> Es el primero de los <b>Decretos de Nueva Planta</b> (1707-1716), que siguen con Mallorca (1715) y Cataluña (1716). Aplican a España el absolutismo y centralismo del modelo francés. Y retoman, ya con éxito, la idea de Olivares (1624) de «reducir estos reinos al estilo y leyes de Castilla» (tema 3).</li>" +
    "<li><b>5. Conclusión.</b> Es una fuente clave para entender la <b>monarquía absoluta y centralista</b> de los Borbones: la unidad legal de España se hace <b>por la fuerza de las armas</b> y por voluntad del rey, y no por un pacto. La Corona de Aragón pierde sus instituciones propias, una herida que reaparecerá en los debates sobre fueros y nacionalismos de los siglos XIX y XX.</li></ol>" +
    ojo("Errores típicos: (1) decir que el decreto afecta a «toda España» o a Navarra y País Vasco; (2) llamar «Cortes de Aragón» a las Cortes que pervivieron; (3) no citar el derecho de conquista; (4) fechar la Nueva Planta en 1714 en vez de 1707-1716.") +
    "<p><b>Y si el documento es otro.</b> Con la <b>Paz de Utrecht (1713)</b>: tratado internacional; contexto de la guerra de sucesión; ideas: reconocimiento de Felipe V, renuncia a la corona francesa, cesión de Gibraltar y Menorca; consecuencias: fin del imperio europeo y equilibrio europeo. Con una <b>fuente sobre el motín de Esquilache</b> (1766) o sobre la <b>expulsión de los jesuitas</b> (1767): contexto de carestía y regalismo, y consecuencias en el poder del rey. Con el <b>Reglamento de libre comercio (1778)</b>: fin del monopolio de Cádiz y auge de la periferia. Con un texto de <b>Jovellanos o Campomanes</b>: ilustración que critica la amortización y los privilegios, pero sin cuestionar al rey.</p>" });

  nuevas.push({ h: "9. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Estructura: <b>introducción (qué y cuándo) → desarrollo (apartados) → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. La Guerra de Sucesión y la Paz de Utrecht", "Respuesta modelo:", [
      "<b>Causas.</b> Muerte sin hijos de Carlos II (1700) y testamento a favor de Felipe de Anjou; temor europeo a una unión borbónica.",
      "<b>Bandos.</b> Felipe V (Francia, Castilla) frente al archiduque Carlos (Inglaterra, Holanda, Imperio, Corona de Aragón): guerra internacional y civil.",
      "<b>Desarrollo.</b> Gran Alianza de La Haya (1701), Gibraltar (1704), Almansa (1707); en 1711 el archiduque hereda el Imperio; cae Barcelona (1714).",
      "<b>Utrecht (1713).</b> Felipe V reconocido y renuncia a Francia; Gibraltar y Menorca para Gran Bretaña; Italia y Flandes para Austria.",
      "<b>Conclusión.</b> Fin del imperio europeo; España centrada en América; y centralización interna."
    ]) +
    ejemplo("Pregunta 2. Los Decretos de Nueva Planta y la centralización", "Respuesta modelo:", [
      "<b>Qué son.</b> Decretos de Felipe V (1707 Aragón y Valencia, 1715 Mallorca, 1716 Cataluña) que suprimen las instituciones propias de la Corona de Aragón.",
      "<b>Por qué.</b> Castigo por apoyar al archiduque (derecho de conquista) y modelo absolutista francés.",
      "<b>Cambios.</b> Leyes de Castilla, capitán general, Audiencia, corregidores; Cortes únicas; fin de las Generalitats.",
      "<b>Excepciones.</b> Navarra y País Vasco conservan fueros por su lealtad.",
      "<b>Nuevas instituciones.</b> Secretarías de Despacho (1714), intendentes (1718).",
      "<b>Conclusión.</b> Monarquía absoluta y más uniforme; la herida foral perdura."
    ]) +
    ejemplo("Pregunta 3. El reformismo de Carlos III", "Respuesta modelo:", [
      "<b>Marco.</b> Despotismo ilustrado: «todo para el pueblo, pero sin el pueblo»; ministros Floridablanca, Campomanes, Aranda.",
      "<b>Economía.</b> Libre comercio de granos (1765) y con América (1778), Sierra Morena, Banco de San Carlos, obras públicas.",
      "<b>Iglesia.</b> Regalismo y expulsión de los jesuitas (1767).",
      "<b>Resistencias.</b> Motín de Esquilache (1766); límites estamentales e Inquisición.",
      "<b>Conclusión.</b> Reformas notables pero incompletas: la estructura estamental no cambió."
    ]) +
    ejemplo("Pregunta 4. Política exterior de los Borbones: Pactos de Familia", "Respuesta modelo:", [
      "<b>Idea.</b> Alianza con la Francia borbónica frente a Gran Bretaña y Austria.",
      "<b>Pactos.</b> 1733 (Nápoles y Sicilia para Carlos), 1743 (Parma, 1748) y 1761 (Siete Años).",
      "<b>Resultados.</b> Tronos en Italia para los hijos de Felipe V; pérdida de Florida (1763) y ganancias posteriores en 1783 (Menorca y Florida).",
      "<b>Conclusión.</b> Balance desigual; España sigue ligada a Francia hasta la Revolución."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz4") + w("orden", "orden4") + w("orden", "orden4b") + w("quiz", "errores") + w("tarjetas", "tarjetas4") });

  B.parte.hesp4a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
