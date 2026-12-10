/* ============================================================
   Historia de España · ampliaciones · Tema 8: Transformaciones económicas y sociales del siglo XIX
   (parte A: teoría. Parte B, historia_esp_t08b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Mendizábal frente a Madoz: qué tierras, quién compra, para qué → tabla comparativa + «clasificar».
   2. Efectos reales de la desamortización (no hubo reforma agraria; latifundismo; pérdida de comunales) → lista causa/efecto.
   3. Por qué la industrialización fue tardía y desigual (causas y regiones) → tabla de regiones.
   4. Minería, capital extranjero y Ley de Minas de 1868 → sección propia y ejercicios.
   5. Ferrocarril: Barcelona-Mataró, Ley de 1855, ancho ibérico, red radial → interactivo de cifras + tabla.
   6. Proteccionismo frente a librecambio: arancel Figuerola (1869) y arancel Cánovas (1891) → tabla y esquema.
   7. Banca y peseta (1868) → sección propia.
   8. Sociedad de clases: burguesía, clases medias, proletariado y campesinado → tabla Antiguo Régimen / clases.
   9. Movimiento obrero: ludismo, AIT y Fanelli (1868), anarquismo, PSOE (1879), UGT (1888) → interactivo hesp8_obrero + tabla.
   10. Demografía: régimen antiguo, crecimiento lento y éxodo rural, con cifras → interactivo hesp8_cifras.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t8/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Desamortizaciones
  secciones[0] =
    "<h5>Por qué había tierra «muerta»</h5>" +
    "<p>En el Antiguo Régimen una parte enorme de la tierra no se podía comprar ni vender. Eran bienes <b>amortizados</b> o de «manos muertas»: pertenecían a instituciones que no se morían nunca y que no los vendían: la <b>Iglesia</b> (conventos, monasterios, cabildos), las <b>órdenes militares</b>, los <b>ayuntamientos</b> (los «propios», que se arrendaban, y los «comunes», que usaba todo el pueblo para pastos y leña) y la <b>nobleza</b>, cuyos <b>mayorazgos</b> pasaban íntegros al primogénito. Resultado: poca inversión, poco mercado de tierras y una agricultura estancada.</p>" +
    "<p>Los liberales querían lo contrario: <b>propiedad libre</b>, que se compra y se vende (ya lo viste en Cádiz, tema 5), y además dinero para un Estado arruinado. Godoy ya había hecho una primera desamortización en <b>1798</b>; las dos grandes llegaron con la revolución liberal.</p>" +
    "<h5>Las dos grandes desamortizaciones, lado a lado</h5>" +
    tabla(["", "Mendizábal", "Madoz"], [
      ["Fecha", "Decreto del 19 de febrero de 1836 (y ley de 1837)", "Ley General del 1 de mayo de 1855"],
      ["Gobierno", "Regencia de María Cristina; Mendizábal, presidente y ministro de Hacienda", "Bienio Progresista (Espartero y O'Donnell); Madoz, ministro de Hacienda"],
      ["Qué se vende", "Bienes del clero, sobre todo del clero regular (conventos y monasterios suprimidos)", "Casi todo lo que quedaba: bienes del Estado, del clero, de las órdenes militares y, sobre todo, de los ayuntamientos (propios y comunes)"],
      ["Para qué", "Pagar la guerra carlista, reducir la deuda y crear apoyos al régimen liberal", "Reducir el déficit y financiar obras públicas, sobre todo el ferrocarril"],
      ["Cómo se pagaba", "En parte con títulos de deuda pública", "En dinero y a plazos"],
      ["Quién perdió más", "La Iglesia (clero regular)", "Los pueblos (bienes comunales) y, en menor medida, la Iglesia"]
    ]) +
    "<p>Hubo pasos intermedios: en <b>1841</b> Espartero extendió la venta al clero secular, y el <b>Concordato de 1851</b> reconcilió a la Iglesia con el Estado: este reconocía las ventas ya hechas y se comprometía a pagar el culto y el clero (por eso la Iglesia se quedó con un patrimonio mucho menor, pero con sueldos del Estado).</p>" +
    "<h5>Cómo funcionaba una venta</h5>" +
    "<p>El Estado se quedaba con los bienes («nacionalizaba») y los sacaba a <b>subasta pública</b>, dividida en lotes. Quien ofrecía más se los llevaba. Ahí está el problema: para pujar hacía falta <b>capital</b>, o al menos crédito y buenos contactos. Los campesinos pobres, que eran la mayoría, no podían competir.</p>" +
    "<h5>Consecuencias: el objetivo declarado y el resultado real</h5>" +
    "<p>Mendizábal hablaba de crear «una copiosa familia de propietarios» (lo verás en el comentario de fuente). No ocurrió. Mira cada efecto:</p>" +
    "<ul><li><b>Hacienda.</b> Entró dinero y se amortizó parte de la deuda, pero menos de lo esperado y sin arreglar el déficit de fondo (ya que las tierras se vendían con descuentos y pagos en deuda).</li>" +
    "<li><b>Estructura de la propiedad.</b> Compraron la burguesía, los nobles que ya tenían capital y los terratenientes. La tierra cambió de dueño, pero <b>no se repartió</b>: en el sur (Andalucía, Extremadura, La Mancha) los <b>latifundios</b> se reforzaron y creció el número de <b>jornaleros</b> sin tierra. No hubo una reforma agraria.</li>" +
    "<li><b>Campesinos y pueblos.</b> Con Madoz muchos ayuntamientos perdieron sus bienes comunales, que ayudaban a los vecinos más pobres a sobrevivir (pastos, leña). Más pobreza, más conflictos y más emigración.</li>" +
    "<li><b>Agricultura.</b> Se roturaron más tierras y aumentó la superficie cultivada, pero con poca inversión y casi sin maquinaria: más cantidad de lo mismo, no una agricultura moderna.</li>" +
    "<li><b>Iglesia y política.</b> La Iglesia perdió patrimonio y reforzó su rechazo al liberalismo (hacia el carlismo); los compradores, en cambio, quedaron <b>ligados al régimen liberal</b>: tenían interés en que no volviera el absolutismo.</li>" +
    "<li><b>Patrimonio.</b> Se derribaron o dejaron arruinarse muchos conventos y se dispersaron bibliotecas y obras de arte, aunque también nacieron museos con lo recogido.</li></ul>" +
    ojo("No digas «Madoz es de la Iglesia y Mendizábal de los pueblos». Es casi al revés: Mendizábal fue sobre todo eclesiástica (1836) y Madoz sobre todo civil (1855, ayuntamientos).") +
    "<h5>Practica: ¿Mendizábal o Madoz?</h5>" + w("clasificar", "desam");

  // ---------------------------------------------------------------- 2. Industrialización
  secciones[1] =
    "<h5>Tarde, despacio y desigual: tres adjetivos que hay que explicar</h5>" +
    "<p>La Revolución Industrial empezó en Gran Bretaña hacia 1760. En España las primeras fábricas modernas aparecen <b>hacia 1830</b>, y aun así solo en unos pocos rincones. Por eso se habla de industrialización <b>tardía</b> (empezó con décadas de retraso), <b>lenta</b> (crecía, pero poco) y <b>desigual</b> (concentrada en pocas regiones). Los historiadores discuten si fue un «fracaso» (la tesis clásica de Jordi Nadal) o un crecimiento lento pero real; la PAU pide las causas del retraso.</p>" +
    "<h5>Causas del retraso</h5>" +
    "<ol><li><b>Mercado interior débil.</b> La mayoría de los españoles eran campesinos pobres con poco dinero para comprar productos industriales.</li>" +
    "<li><b>Transporte caro.</b> Un país muy montañoso, con malas carreteras y sin ferrocarril hasta 1848, encarecía llevar mercancías.</li>" +
    "<li><b>Falta de buen carbón.</b> La hulla asturiana era escasa, de peor calidad y difícil de transportar; salía más barato importar carbón británico.</li>" +
    "<li><b>Agricultura atrasada.</b> No producía excedentes para alimentar ciudades, ni capital para invertir (las desamortizaciones no lo arreglaron).</li>" +
    "<li><b>Inestabilidad política y falta de capital.</b> Guerra de la Independencia, guerras carlistas y pronunciamientos desanimaban a invertir, y mucho dinero se iba a comprar tierras o deuda pública.</li>" +
    "<li><b>Pérdida de las colonias.</b> Tras Ayacucho (1824), se perdió un mercado donde se vendía el textil catalán.</li></ol>" +
    "<h5>Las regiones industriales</h5>" +
    tabla(["Región", "Sector", "Claves"], [
      ["Cataluña", "Textil algodonero (y lana en Sabadell y Terrassa)", "Primera fábrica de vapor: Bonaplata, Barcelona, 1832; capital comercial; mercado protegido"],
      ["País Vasco", "Siderurgia y minería del hierro", "Mineral de Vizcaya exportado a Gran Bretaña; el dinero se invierte en altos hornos y en bancos (Banco de Bilbao, 1857)"],
      ["Asturias", "Hulla y siderurgia", "Cuenca minera de Mieres y Langreo; Duro y Compañía, años 1850"],
      ["Andalucía", "Minería y siderurgia pionera de Málaga", "Pionera hacia 1830, pero sin carbón se hundió; plomo de Linares, cobre de Huelva"],
      ["Resto", "Predominio agrario", "Harineras de Castilla y poco más"]
    ]) +
    "<p>El <b>ludismo</b> también existió: los obreros temían perder el empleo por las máquinas. En <b>Alcoy (1821)</b> destruyeron máquinas, y en <b>Barcelona</b> la fábrica Bonaplata, la primera de vapor de España (1832), fue incendiada en la bullanga de <b>1835</b>.</p>" +
    "<h5>Minería y capital extranjero</h5>" +
    "<p>España tenía mucho subsuelo: plomo, cobre, mercurio (Almadén), hierro. Pero faltaba capital y tecnología para explotarlo. La <b>Ley de Minas de 1868</b>, de un gobierno liberal del Sexenio, facilitó las <b>concesiones</b> a particulares, también extranjeros, con seguridad jurídica. Llegaron compañías francesas y, sobre todo, británicas: en <b>1873</b> el Estado vendió las minas de Riotinto (Huelva) a un grupo británico, la <b>Rio Tinto Company</b>.</p>" +
    "<p>Fue un negocio para el extranjero: el mineral se exportaba <b>sin transformar</b>, y los beneficios salían del país. Algunos historiadores lo llaman «economía de enclave». El conflicto social fue fuerte: en Riotinto, en febrero de <b>1888</b>, el ejército disparó contra los mineros que protestaban por los humos de las «teleras» (calcinación del mineral al aire libre). Se recuerda como «el año de los tiros».</p>" +
    ojo("Que fuera «tardía» no significa que no existiera. Cataluña, Vizcaya y Asturias tienen industria moderna en el siglo XIX; lo que falta es una industrialización <b>general</b> del país. Y no confundas siderurgia vasca (hierro y acero) con la minería de Huelva (cobre) o la asturiana (carbón).") +
    "<p>Más adelante, en <b>1902</b>, la fusión de varias empresas vizcaínas dio lugar a <b>Altos Hornos de Vizcaya</b>, ya en el siglo XX: es la culminación del proceso que aquí empieza.</p>";

  // ---------------------------------------------------------------- 3. Ferrocarril
  secciones[2] =
    "<h5>Los primeros trenes</h5>" +
    "<p>El primer ferrocarril en territorio español fue la línea <b>La Habana–Güines (1837)</b>, en Cuba, entonces española, para transportar azúcar. En la península, el primero fue <b>Barcelona–Mataró</b>, inaugurado el <b>28 de octubre de 1848</b> (28 km), seguido de <b>Madrid–Aranjuez</b> en <b>1851</b> (49 km). Eran líneas aisladas. Hacía falta una ley que ordenara el negocio.</p>" +
    "<h5>La Ley General de Ferrocarriles (3 de junio de 1855)</h5>" +
    "<p>La aprobó el Bienio Progresista, el mismo gobierno que la desamortización de Madoz. Sus ideas clave:</p>" +
    "<ul><li><b>Plan radial</b>: una red con centro en Madrid y rayos hacia la periferia (Francia, Portugal, puertos).</li>" +
    "<li><b>Concesiones</b> a compañías privadas (hasta 99 años) y <b>subvenciones públicas</b> a la construcción.</li>" +
    "<li><b>Libre importación de material</b> (rieles, locomotoras, vagones) sin pagar aranceles. Es lo más discutido: facilitó construir rápido, pero la <b>industria siderúrgica española</b> no vendió casi nada, porque todo se compró fuera.</li>" +
    "<li>Una segunda ley, la de <b>Bancos de emisión y Sociedades de crédito de 1856</b>, atrajo capital para financiarlo (sección 7).</li></ul>" +
    "<p>Dominaron dos grandes compañías con mucho <b>capital francés</b>: la del <b>Norte</b> y <b>MZA</b> (Madrid–Zaragoza–Alicante). Los franceses (los hermanos Pereire, los Rothschild) vieron aquí una oportunidad de negocio y a la vez una salida para su capital.</p>" +
    "<h5>El ancho ibérico</h5>" +
    "<p>Una comisión de ingenieros fijó en <b>1844</b> un ancho de vía de seis pies castellanos, <b>1,668 m</b>, frente a los <b>1,435 m</b> del ancho «estándar» europeo: 233 mm más. El argumento popular es militar (que Francia no pudiera invadir en tren), pero los historiadores dan más peso a una razón técnica: con locomotoras más potentes se podían subir las fuertes pendientes españolas. Su efecto fue un <b>aislamiento</b>: los trenes no pasaban la frontera sin cambiar de ejes ni de vagón.</p>" +
    "<h5>Cuánto creció la red y qué pasó después</h5>" +
    "<p>Había unos <b>475 km</b> en 1855; hacia <b>1866</b>, unos <b>5.000</b>; en <b>1900</b>, unos <b>13.000</b> (cifras redondeadas; mira el gráfico). La «fiebre ferroviaria» acabó mal: las compañías se endeudaron, los ingresos fueron menores de lo previsto y la <b>crisis de 1866</b> arruinó a bancos y empresas (y contribuyó a la caída de Isabel II en 1868, tema 9).</p>" +
    "<h5>Consecuencias</h5>" +
    "<ul><li><b>Mercado nacional</b>: bajó el coste del transporte, circularon cereales, mineral y personas.</li>" +
    "<li><b>Efecto limitado sobre la industria</b>: sin fábricas españolas que suministraran material, el «efecto arrastre» (que el ferrocarril impulse otras industrias) fue débil.</li>" +
    "<li><b>Red radial</b>: unía cada región con Madrid, pero no a las regiones entre sí.</li>" +
    "<li><b>Cambio de paisaje y de vida</b>: estaciones, nuevos barrios, telégrafo y la llegada de productos a todo el país. Con el Canal de Isabel II (1858) y los ensanches de las ciudades, es parte de la modernización.</li></ul>" +
    w("hesp8_cifras");

  // ---------------------------------------------------------------- 4. Sociedad
  secciones[3] =
    "<h5>De estamentos a clases</h5>" +
    "<p>La revolución liberal acabó legalmente con los privilegios: se suprimieron los <b>señoríos jurisdiccionales</b> y el <b>diezmo</b> (1837), los <b>mayorazgos</b> (hasta 1841) y los gremios. La ley dejó de distinguir por nacimiento: en teoría todos eran iguales ante la ley. La diferencia pasó a ser la <b>riqueza</b>.</p>" +
    tabla(["Sociedad estamental (Antiguo Régimen)", "Sociedad de clases (siglo XIX)"], [
      ["Se nace en un estamento (nobleza, clero, estado llano)", "Se pertenece a una clase según el dinero y el trabajo"],
      ["Privilegios legales y fiscales", "Igualdad ante la ley (pero el voto era censitario)"],
      ["Poca movilidad social", "Movilidad posible, aunque difícil para los pobres"],
      ["Riqueza basada en la tierra vinculada", "Riqueza basada en propiedad libre, negocios y salarios"]
    ]) +
    "<h5>Los grupos sociales</h5>" +
    "<ul><li><b>La élite (oligarquía).</b> Nobleza terrateniente y alta burguesía (banqueros, grandes comerciantes, propietarios, industriales) se mezclaron: los nobles compraron tierras desamortizadas y negocios; los burgueses, títulos nobiliarios. Controlaron la política en el reinado de Isabel II y en la Restauración (turnismo, tema 9).</li>" +
    "<li><b>Las clases medias.</b> Pequeña burguesía: comerciantes, profesionales, funcionarios, empleados, maestros. Eran pocas y vivían sobre todo en las ciudades. Apoyaban el liberalismo y buscaban estabilidad.</li>" +
    "<li><b>El proletariado industrial y urbano.</b> Obreros de las fábricas textiles catalanas, de los altos hornos vascos, de las minas asturianas. Trabajaban de 12 a 14 horas, con sueldos bajos, sin protección frente a accidentes ni paro, también mujeres y niños. Vivían hacinados en barrios insalubres.</li>" +
    "<li><b>El campesinado.</b> Era el grupo más numeroso. En el norte y Castilla abundaban los <b>pequeños propietarios</b> y arrendatarios (con tierras pequeñas, minifundio en Galicia); en el sur, los <b>jornaleros</b> sin tierra trabajaban por jornales en los latifundios, con paro estacional y hambre.</li></ul>" +
    "<p>Hay también otras diferencias: la <b>Iglesia</b> y el <b>ejército</b> pesaban mucho (los generales gobernaron buena parte del siglo, tema 6), y la mayoría de la población era <b>analfabeta</b>, sobre todo las mujeres, a quienes la ley y la costumbre dejaban fuera de la política y de muchos trabajos.</p>" +
    ojo("No digas que «la sociedad de clases acabó con las desigualdades»: acabó con los privilegios legales, pero la desigualdad económica creció. La burguesía fue la gran beneficiada de la desamortización y de los negocios del ferrocarril.");

  // ---------------------------------------------------------------- 5. Movimiento obrero
  secciones[4] =
    "<h5>Primeras reacciones: del ludismo a las sociedades obreras</h5>" +
    "<p>Los primeros obreros reaccionaron destruyendo máquinas (<b>ludismo</b>: Alcoy 1821, Barcelona 1835). Pronto entendieron que el problema no era la máquina, sino las condiciones de trabajo, y probaron con la organización. En <b>1840</b> se fundó en Barcelona la sociedad de tejedores, primera asociación obrera estable de España. En <b>julio de 1855</b> hubo en Cataluña la primera huelga general, con el lema «<b>Asociación o muerte</b>».</p>" +
    "<h5>La AIT y Fanelli (1868)</h5>" +
    "<p>La <b>Asociación Internacional de Trabajadores (AIT)</b>, la «Primera Internacional», se fundó en Londres en <b>1864</b>. Tras la revolución de septiembre de 1868 (la «Gloriosa», tema 9), se aprobó la libertad de asociación y de reunión, y a finales de ese año llegó a España <b>Giuseppe Fanelli</b>, un italiano seguidor de Bakunin, que dio charlas en Madrid y Barcelona. No hablaba español; aun así, convenció a grupos de obreros e intelectuales. En <b>1870</b> se fundó la <b>Federación Regional Española</b> de la AIT, de mayoría <b>anarquista</b>.</p>" +
    "<h5>Anarquismo frente a socialismo</h5>" +
    tabla(["", "Anarquismo", "Socialismo"], [
      ["Teórico", "Bakunin", "Marx"],
      ["Estado", "Suprimirlo ya", "Conquistarlo"],
      ["Organización", "Federal, sin jefes", "Partido y sindicato"],
      ["Método", "Huelga general, acción directa", "Lucha política y sindical"],
      ["Base social", "Jornaleros andaluces y obreros catalanes", "Obreros de Madrid, Vizcaya y Asturias"],
      ["Entidades", "FRE 1870, FTRE 1881, luego CNT", "PSOE 1879, UGT 1888"]
    ]) +
    "<h5>Por qué ganó el anarquismo (y por qué se discute)</h5>" +
    "<p>En casi toda Europa se impuso el socialismo marxista. En España, en cambio, el <b>anarquismo</b> fue durante décadas la corriente mayoritaria. Explicaciones habituales: llegó primero, con Fanelli; encajaba con el <b>campesinado jornalero del sur</b>, sin tierra y con tradición de rebeldía, y con un obrero catalán de talleres pequeños; y desconfiaba de un Estado que reprimía. El socialismo se desarrolló más despacio, en torno a Madrid y las cuencas mineras. Son hipótesis, no verdades absolutas.</p>" +
    "<h5>Las organizaciones y las primeras leyes</h5>" +
    "<ul><li><b>1873-1874.</b> En la Primera República (tema 9) la AIT crece, pero con la Restauración (1874) se persigue y se ilegaliza.</li>" +
    "<li><b>2 de mayo de 1879.</b> En Madrid, <b>Pablo Iglesias</b> (tipógrafo) funda el <b>PSOE</b> (Partido Socialista Obrero Español), que quiere conquistar el poder político para la clase trabajadora.</li>" +
    "<li><b>1881.</b> Con el gobierno liberal de Sagasta se legaliza la asociación y nace en Barcelona la <b>FTRE</b> (anarquista). Tras la crisis agraria de los 80 hay conflictos en Andalucía (la «Mano Negra», 1883, de existencia muy discutida).</li>" +
    "<li><b>1887.</b> La <b>Ley de Asociaciones</b> de Sagasta da cauce legal a sindicatos y partidos.</li>" +
    "<li><b>12 de agosto de 1888.</b> En Barcelona se funda la <b>UGT</b> (Unión General de Trabajadores), el sindicato socialista, que crecerá en Madrid, Vizcaya y Asturias.</li>" +
    "<li><b>1890.</b> Se celebra por primera vez el 1 de mayo como fiesta de los trabajadores; ese mismo año se aprueba el sufragio universal masculino.</li>" +
    "<li><b>Primeras leyes sociales.</b> Ley Benot (1873) sobre trabajo de niños, Comisión de Reformas Sociales (1883) y Ley de accidentes de trabajo (1900).</li></ul>" +
    w("hesp8_obrero") +
    "<h5>Practica: ¿anarquismo o socialismo?</h5>" + w("clasificar", "obrero");

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Demografía: de un régimen antiguo a un crecimiento lento", html:
    "<p>Para entender la economía hay que saber cuánta gente había, cómo vivía y a dónde se movía. Aquí tienes cifras <b>aproximadas</b>, redondeadas a partir de los censos oficiales (Instituto Nacional de Estadística) y de la bibliografía.</p>" +
    tabla(["Año", "Población de España", "Cómo se mide"], [
      ["1797", "≈ 10,5 millones", "Censo de Godoy (el primero de un tipo moderno, con limitaciones)"],
      ["1857", "≈ 15,5 millones", "Primer censo moderno"],
      ["1900", "≈ 18,6 millones", "Censo de 1900"]
    ]) +
    "<p>Entre 1797 y 1900 la población creció un <b>77 %</b> (de 10,5 a 18,6 millones), a un ritmo de poco más de un <b>0,5 % anual</b>. Parece mucho, pero fue un crecimiento <b>lento</b> si se compara con otros países europeos que crecían más rápido.</p>" +
    "<h5>El régimen demográfico antiguo</h5>" +
    "<p>Hasta bien entrado el siglo XIX España tenía un régimen demográfico <b>antiguo</b>: natalidad y mortalidad muy altas, que casi se compensaban. Nacían muchos niños, pero morían muchos (mortalidad infantil muy alta) y la esperanza de vida era corta, en torno a 30-35 años. Además, la mortalidad «catastrófica»: <b>hambrunas</b> cuando fallaba la cosecha (el «año del hambre» de 1812 en Madrid) y <b>epidemias</b>: fiebre amarilla (Cádiz y Barcelona), cólera (1833-1834, 1855, 1865, 1885), tifus. Las guerras también mataban, directa e indirectamente.</p>" +
    "<p>La mortalidad empezó a bajar solo a finales de siglo, con mejor alimentación, vacunas y higiene (agua corriente, alcantarillado), y de forma lenta. La <b>transición demográfica</b> española es más tardía que la de Francia o Gran Bretaña: se acelera ya en el siglo XX.</p>" +
    "<h5>Movimientos de población</h5>" +
    "<ul><li><b>Éxodo rural.</b> Se fueron del campo a las ciudades y a las zonas industriales o mineras. Madrid pasó de unos 280.000 habitantes (1857) a unos 540.000 (1900). Las ciudades se ensancharon (planes de Cerdà en Barcelona, 1860, y de Castro en Madrid, 1860), pero con barrios obreros hacinados.</li>" +
    "<li><b>Emigración a América.</b> Miles de gallegos, asturianos, canarios y catalanes se fueron a Cuba, Argentina y Brasil, sobre todo desde los años 1880 (los datos exactos son inciertos).</li>" +
    "<li><b>Desequilibrio regional.</b> La población se concentró en la periferia (Cataluña, País Vasco, Valencia, Madrid) y se vació el interior.</li></ul>" +
    "<p>La conexión con los demás temas es directa: poca gente que consume → mercado débil → industria lenta (sección 2); desamortización sin reforma agraria → campesinos pobres que emigran (sección 1); ferrocarril y minas → ciudades que crecen (sección 3). Usa el interactivo de la sección 3 para ver estas cifras en barras.</p>" });

  nuevas.push({ h: "7. Proteccionismo frente a librecambio, banca y peseta", html:
    "<p>Un <b>arancel</b> es un impuesto que se paga al importar un producto extranjero. Con aranceles altos, el producto de fuera sale caro y el nacional se protege: eso es el <b>proteccionismo</b>. Con aranceles bajos o sin ellos, se compite libremente: el <b>librecambio</b>. Todo el siglo XIX es una pelea entre ambas ideas, porque cada grupo defendía su interés:</p>" +
    "<ul><li><b>Proteccionistas:</b> la industria textil catalana, la siderurgia vasca, la hulla asturiana y los terratenientes cerealistas castellanos y andaluces. Querían vender sin competencia extranjera.</li>" +
    "<li><b>Librecambistas:</b> comerciantes, exportadores (de vino, de mineral) y consumidores. Querían bienes baratos y mercados abiertos.</li></ul>" +
    tabla(["", "Arancel Figuerola (1869)", "Arancel Cánovas (1891)"], [
      ["Época", "Sexenio Democrático", "Restauración; Cánovas del Castillo presidente"],
      ["Tendencia", "Librecambista: baja los aranceles y los elimina poco a poco", "Proteccionista: sube los aranceles"],
      ["Quién gana", "Exportadores, comerciantes, consumidores", "Industria catalana, siderurgia, cereal castellano"],
      ["Quién pierde", "Industria textil y cereal", "Consumidores y exportadores; los precios suben"]
    ]) +
    "<h5>Cómo llegamos a 1891</h5>" +
    "<p>En los años 1870-1880, los <b>barcos de vapor</b> traían a Europa trigo barato de Estados Unidos y Rusia, y el trigo castellano no podía competir: la <b>crisis agraria finisecular</b>. Además, la <b>filoxera</b> (una plaga de la vid, llegada a España en 1878) arruinó viñedos. Industriales y terratenientes se aliaron para pedir protección, y el resultado fue el <b>arancel Cánovas</b>. Aseguró un mercado cautivo a cereales y textil, pero con precios altos y poca presión para modernizarse. Fue un «pacto» entre burguesía catalana y terratenientes, y marca la economía española hasta bien entrado el siglo XX.</p>" +
    "<h5>Banca y peseta</h5>" +
    "<ul><li><b>Banco de España.</b> El Banco de San Fernando (1829, tema 5) pasó a llamarse Banco de España en <b>1856</b>, y desde <b>1874</b> tuvo el monopolio de emisión de billetes.</li>" +
    "<li><b>Ley de 1856.</b> La ley de Bancos de emisión y Sociedades de crédito fomentó bancos privados (el Banco de Barcelona se había fundado en 1844; el de Bilbao en 1857) y sociedades de crédito con capital francés, que financiaron ferrocarriles.</li>" +
    "<li><b>La peseta (1868).</b> El Gobierno provisional de la Gloriosa, con el ministro de Hacienda <b>Laureano Figuerola</b>, creó en <b>octubre de 1868</b> la peseta como moneda única, con sistema decimal, en lugar de reales y escudos. Fue un paso hacia un mercado unificado, y duró hasta el euro (2002).</li></ul>" +
    ojo("No confundas los dos aranceles: el de <b>Figuerola (1869)</b> es librecambista; el de <b>Cánovas (1891)</b> es proteccionista. Truco: Figuerola abre (Sexenio, revolución), Cánovas cierra (Restauración, orden).") });

  nuevas.push({ h: "8. Comentario de fuente resuelto: Mendizábal y los «propietarios»", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Exposición de Mendizábal a la Regente y decreto de 19 de febrero de 1836; <b>fragmento adaptado</b>, no literal):<br><em>«Quedan declarados en venta todos los bienes raíces que hubiesen pertenecido a las comunidades religiosas extinguidas […]. Se trata de disminuir la deuda pública y de crear una copiosa familia de propietarios, cuyos goces y cuya existencia se apoyen en el triunfo de nuestras instituciones.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico-político</b> (decreto con exposición de motivos), de carácter <b>público</b>. Autor: Juan Álvarez Mendizábal, presidente del Consejo y ministro de Hacienda. Destinataria: la reina regente María Cristina, y a través de ella, el país. Finalidad: justificar y ordenar la venta de bienes del clero.</li>" +
    "<li><b>2. Contexto.</b> 1836, regencia de María Cristina, primera guerra carlista (1833-1840): el Estado tenía una deuda enorme y necesitaba dinero para el ejército liberal. Los conventos y órdenes religiosas apoyaban en buena parte al carlismo.</li>" +
    "<li><b>3. Ideas.</b> (a) Se <b>venden</b> los bienes del clero regular. (b) Un fin <b>económico</b>: reducir la deuda. (c) Un fin <b>político y social</b>: crear una nueva clase de propietarios vinculados al régimen liberal.</li>" +
    "<li><b>4. Relación con el tema.</b> Es la primera gran desamortización; la completó Madoz (1855). El resultado real fue distinto del declarado: compraron los más ricos, se reforzaron los latifundios y quedó la masa de jornaleros sin tierra.</li>" +
    "<li><b>5. Conclusión.</b> Un paso clave de la revolución liberal: acabó con la propiedad amortizada y consolidó una oligarquía terrateniente. Pero fracasó el objetivo social, la «copiosa familia de propietarios».</li></ol>" +
    ojo("Errores típicos: (1) decir que el texto es de Madoz o de 1855; (2) olvidar el contexto de la guerra carlista; (3) no distinguir el objetivo declarado del resultado real; (4) confundir desamortizar con «quitar tierra a los ricos para repartirla».") +
    "<p><b>Y si el documento es otro.</b> Con el <b>programa del PSOE de 1879</b> (<b>fragmento adaptado</b>: «la posesión del poder político por la clase trabajadora […] la transformación de la propiedad individual de los instrumentos de trabajo en propiedad común»): texto político de un partido obrero marxista, fundado por Pablo Iglesias; contexto de la Restauración; idea: conquistar el poder político y socializar los medios de producción; relación: contrasta con el anarquismo. Con una <b>gráfica de kilómetros de ferrocarril</b>: describe el crecimiento (de unos 475 km en 1855 a unos 5.000 en 1866), explica la Ley de 1855 y menciona la crisis de 1866. Con un <b>mapa</b> de la red radial: describe que todas las líneas parten de Madrid y menciona el ancho ibérico.</p>" });

  nuevas.push({ h: "9. Comentario de gráfica resuelto: los kilómetros de ferrocarril", html:
    "<p>En la PAU también cae a veces una <b>gráfica</b> o una tabla de datos. Se comenta con otros pasos: <b>clasificación → análisis de los datos → contexto → conclusión</b>. Aquí tienes los datos (aproximados, redondeados a partir de la bibliografía) que verás en el interactivo de la sección 3:</p>" +
    tabla(["Año", "Km de línea", "Km añadidos por año desde el dato anterior"], [
      ["1848", "28", "—"],
      ["1855", "475", "≈ 64"],
      ["1866", "5.000", "≈ 411"],
      ["1900", "13.000", "≈ 235"]
    ]) +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Fuente <b>secundaria</b> (la han elaborado historiadores a partir de estadísticas), de carácter <b>económico</b>: una serie de kilómetros de ferrocarril en servicio entre 1848 y 1900.</li>" +
    "<li><b>2. Análisis de los datos.</b> La red crece <b>siempre</b>, pero a ritmos distintos. Entre 1848 y 1855 se pasa de 28 a unos 475 km: es un porcentaje enorme, pero parte de casi cero. Entre 1855 y 1866 se añaden unos 411 km al año: es el <b>mayor ritmo en kilómetros</b>, y en solo 11 años la red se multiplica por 10,5. Entre 1866 y 1900 el ritmo baja a unos 235 km por año y la red se multiplica solo por 2,6.</li>" +
    "<li><b>3. Contexto.</b> El salto de 1855-1866 se explica por la <b>Ley General de Ferrocarriles de 1855</b>: concesiones, subvenciones, material importado sin aranceles y mucho capital francés. El freno después de 1866 se explica por la <b>crisis financiera y ferroviaria de 1866</b>, que arruinó a empresas y bancos, y por la inestabilidad del Sexenio.</li>" +
    "<li><b>4. Conclusión.</b> La gráfica refleja una modernización rápida pero dependiente del capital extranjero y de las leyes del Bienio Progresista. En 1900 España tenía una red extensa, pero radial y con ancho propio.</li></ol>" +
    ojo("Cuidado al comentar gráficas: (1) distingue crecimiento <b>absoluto</b> (km añadidos) de <b>relativo</b> (porcentaje); (2) no inventes datos que no estén en la gráfica; (3) los datos de este tema son aproximados y conviene decir «unos» o «≈».") +
    "<h5>Causas y consecuencias del tema, de un vistazo</h5>" +
    tabla(["Causa", "Consecuencia"], [
      ["Deuda y guerra carlista (1833-1840)", "Desamortización de Mendizábal (1836)"],
      ["Déficit y necesidad de infraestructuras", "Desamortización de Madoz y Ley de Ferrocarriles (1855)"],
      ["Falta de capital y de tecnología propios", "Ley de Minas (1868) y entrada de capital extranjero"],
      ["Crisis agraria y competencia exterior", "Arancel Cánovas (1891)"],
      ["Latifundios, jornaleros y pobreza rural", "Éxodo rural y fuerza del anarquismo en el sur"],
      ["Industria concentrada en pocas ciudades", "Proletariado urbano y primeras organizaciones obreras"]
    ]) +
    "<p>Una regla que sirve para cualquier pregunta de este tema: casi todo lo que ocurre en la economía tiene un <b>motivo político</b> (pagar una guerra, cubrir un déficit, atraer inversión) y casi todo lo que ocurre en la sociedad es una <b>consecuencia económica</b> (quién compró tierra, quién trabajaba en una fábrica). Si puedes unir los dos, tu respuesta de la PAU gana en profundidad.</p>" });

  nuevas.push({ h: "10. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Estructura: <b>introducción → desarrollo → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. Las desamortizaciones", "Respuesta modelo:", [
      "<b>Concepto.</b> Expropiar bienes amortizados (Iglesia, ayuntamientos, órdenes militares) y venderlos en subasta.",
      "<b>Mendizábal (1836).</b> Bienes del clero regular; objetivos: pagar la guerra carlista, reducir deuda y crear propietarios afines.",
      "<b>Madoz (1855).</b> Bienes de los ayuntamientos y del Estado; objetivos: déficit y ferrocarril.",
      "<b>Consecuencias.</b> Ingresos para el Estado, latifundios y jornaleros, pérdida de comunales, Iglesia más pobre y reconciliada (Concordato de 1851).",
      "<b>Conclusión.</b> Cambió quién era el dueño, no cómo se repartía: no hubo reforma agraria."
    ]) +
    ejemplo("Pregunta 2. La industrialización española del siglo XIX", "Respuesta modelo:", [
      "<b>Caracteres.</b> Tardía, lenta y desigual.",
      "<b>Causas del retraso.</b> Mercado débil, transporte caro, falta de carbón, agricultura atrasada, inestabilidad, pérdida de América.",
      "<b>Focos.</b> Textil catalán, siderurgia vasca, hulla asturiana, minería (con capital extranjero tras la Ley de Minas de 1868).",
      "<b>Conclusión.</b> Un país todavía agrario en 1900, con dos o tres islas industriales."
    ]) +
    ejemplo("Pregunta 3. El ferrocarril", "Respuesta modelo:", [
      "<b>Inicios.</b> Barcelona–Mataró (1848), Madrid–Aranjuez (1851).",
      "<b>Ley de 1855.</b> Red radial, concesiones y subvenciones, material importado sin aranceles, capital francés.",
      "<b>Ancho ibérico.</b> 1,668 m frente a 1,435: aislamiento.",
      "<b>Balance.</b> Mercado nacional, pero poco arrastre industrial y crisis de 1866."
    ]) +
    ejemplo("Pregunta 4. El movimiento obrero", "Respuesta modelo:", [
      "<b>Orígenes.</b> Ludismo, sociedades de tejedores (1840), huelga general de 1855.",
      "<b>AIT y Fanelli (1868).</b> Federación Regional Española (1870), mayoría anarquista.",
      "<b>Socialismo.</b> PSOE (1879, Pablo Iglesias) y UGT (1888).",
      "<b>Conclusión.</b> Anarquismo mayoritario (jornaleros, Cataluña) frente al socialismo (Madrid, Vizcaya, Asturias)."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz8") + w("orden", "orden8") + w("quiz", "errores") + w("tarjetas", "tarjetas8") });

  B.parte.hesp8a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
