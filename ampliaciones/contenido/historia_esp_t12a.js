/* ============================================================
   Historia de España · ampliaciones · Tema 12: La Dictadura franquista: evolución económica y cambios sociales
   (parte A: teoría. Parte B, historia_esp_t12b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Qué es la autarquía, por qué se aplicó y por qué fracasó (hambre, estraperlo, INI) → sección 1 ampliada + tabla de instrumentos.
   2. Apertura de los años 50 (1953, fin del racionamiento, crisis de 1956-57) → sección 2 ampliada, previa al Plan.
   3. Plan de Estabilización de 1959: medidas, objetivos y efectos (y quiénes eran los tecnócratas) → tabla medida/objetivo/efecto.
   4. Desarrollismo: Planes de Desarrollo, polos, y los tres motores (turismo, emigración, inversión extranjera) → secciones 3 y 4 + interactivo de la población activa.
   5. Desequilibrios del «milagro» (regionales, sectoriales, sociales) y crisis de 1973 → secciones nuevas 7 y 8.
   6. Cambios sociales: éxodo rural, urbanización, clases medias, consumo, educación (LGE 1970) → sección 5 ampliada.
   7. Mujer (Sección Femenina, leyes de 1961 y 1975) y secularización (Concilio Vaticano II) → sección 5 ampliada, con tabla.
   8. Comparar etapas (cuadro de las cinco etapas económicas) → sección nueva 6.
   9. Comentar una gráfica de población activa y un texto legal (Decreto-ley de 1959) → sección nueva 10 resuelta paso a paso.
   10. Hechos frente a interpretaciones («milagro» o desarrollo europeo; coste social) → sección nueva 9.
   Las cifras son aproximadas (redondeadas) y se citan con el tipo de fuente: censos y estadísticas del INE, y estudios de historia económica.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t12/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Autarquía
  secciones[0] =
    "<h5>Por qué se eligió la autarquía</h5>" +
    "<p>Hay tres causas que se suman. (1) <b>La herencia de la guerra</b>: un país destruido (puentes, ferrocarril, fábricas, cabaña ganadera), con las reservas de oro gastadas y la renta por habitante por debajo de la de 1935. (2) <b>La ideología del régimen</b>: Franco y Falange querían una España «autosuficiente», que dependiera lo menos posible del extranjero, con un Estado que dirigiera la economía y con los sindicatos controlados desde arriba. (3) <b>El contexto exterior</b>: la II Guerra Mundial (1939-1945) cortó el comercio, y después las democracias aislaron al régimen: la <b>ONU</b> recomendó retirar a los embajadores de Madrid el <b>12 de diciembre de 1946</b> y España quedó fuera del Plan Marshall. Piensa que la autarquía fue en parte una <b>elección</b> y en parte una <b>necesidad</b>, y que el régimen la presentó como virtud.</p>" +
    "<h5>Cómo funcionaba</h5>" +
    tabla(["Instrumento", "En qué consistía", "Efecto"], [
      ["Intervencionismo", "El Estado fijaba precios, cupos de producción y licencias de importación y de instalación de industrias (1939)", "Frenó la inversión privada y favoreció la corrupción"],
      ["Racionamiento", "Cartilla con raciones de pan, aceite, azúcar, etc. desde 1939; el trigo debía entregarse al Servicio Nacional del Trigo a precio tasado", "Raciones muy bajas; hambre en las ciudades"],
      ["INI (1941)", "<b>Instituto Nacional de Industria</b> (Juan Antonio Suanzes): el Estado crea empresas en sectores que el capital privado no cubría (electricidad, siderurgia, automoción, petróleo)", "Base industrial pública (ENASA-Pegaso, ENDESA, Iberia); poca eficiencia"],
      ["Nacionalización de los ferrocarriles", "Se crea RENFE (24 de enero de 1941)", "El Estado asume una red deteriorada"],
      ["Sindicato vertical", "Fuero del Trabajo (9 de marzo de 1938): obreros y patronos en un mismo sindicato oficial; huelgas prohibidas", "Salarios bajos y sin negociación libre"],
      ["Cambios múltiples", "La peseta tenía varios tipos de cambio según el producto", "Distorsión del comercio exterior"]
    ]) +
    "<h5>Los «años del hambre» y el estraperlo</h5>" +
    "<p>Entre 1939 y comienzos de los años 50 la escasez fue enorme. Con raciones oficiales insuficientes y malas cosechas (la sequía de 1944-1945 fue especialmente dura), la gente compraba lo que faltaba en el <b>mercado negro</b> o <b>estraperlo</b> (la palabra viene de un escándalo de juego de 1935, ver tema 10), a precios mucho mayores. Se enriquecieron intermediarios y funcionarios corruptos; las familias pobres, sobre todo en las ciudades y en el sur, pasaron hambre y enfermedades, y la mortalidad subió. Las cifras de muertes por hambre son discutidas; lo que está claro es que la <b>renta por habitante tardó más de 15 años</b> en recuperar el nivel previo a la guerra (hacia 1952-1954, según los estudios de historia económica). Mientras, países europeos destruidos por la II Guerra Mundial se recuperaron antes gracias al Plan Marshall.</p>" +
    "<h5>Por qué fracasó</h5>" +
    "<p>Porque España no tenía recursos para cerrarse: le faltaban <b>petróleo, maquinaria, abonos y materias primas</b> que solo se podían comprar fuera, y con poco comercio exterior y escasas divisas la industria y el campo producían poco. A eso se añadían los precios controlados (que desincentivaban producir), los salarios muy bajos (que frenaban el consumo) y la ineficacia de un Estado que lo regulaba todo. El resultado fue estancamiento y retraso respecto de Europa occidental.</p>" +
    ojo("«Autarquía» no es «dictadura» ni «aislamiento político»: es un modelo <b>económico</b> de autosuficiencia. Ten claro que no fue idea de los tecnócratas, que la desmontaron, sino del primer franquismo (Falange y los militares).");

  // ---------------------------------------------------------------- 2. Estabilización
  secciones[1] =
    "<h5>La lenta apertura de los años 50</h5>" +
    "<p>La autarquía se fue aflojando por la fuerza de los hechos. En el contexto de la <b>Guerra Fría</b>, EE. UU. valoró a Franco como aliado anticomunista y el aislamiento terminó: en 1950 la ONU permitió el regreso de embajadores; el <b>27 de agosto de 1953</b> se firmó el <b>Concordato</b> con la Santa Sede; el <b>26 de septiembre de 1953</b>, los <b>Pactos de Madrid</b> con EE. UU. (bases militares estadounidenses en suelo español a cambio de ayuda económica y militar), y el <b>14 de diciembre de 1955</b> España ingresó en la <b>ONU</b>. La ayuda estadounidense trajo alimentos, maquinaria y créditos, y en <b>1952</b> se suprimió el racionamiento. Fue un respiro, pero no un cambio de modelo: seguían los controles y el sistema de cambios múltiples.</p>" +
    "<h5>La crisis de 1956-1957</h5>" +
    "<p>A mediados de los 50 la economía se recalentó. Tras las protestas de 1956 (ver tema 11) el Gobierno subió los salarios, y esa subida disparó los precios, las importaciones crecían más que las exportaciones y <b>las reservas de divisas casi se agotaron</b>. En 1957 España estaba al borde de la suspensión de pagos. Franco comprendió que el modelo no daba más de sí y, el <b>25 de febrero de 1957</b>, hizo un cambio de Gobierno con ministros económicos «técnicos»: <b>Alberto Ullastres</b> (Comercio) y <b>Mariano Navarro Rubio</b> (Hacienda), con <b>Laureano López Rodó</b> en la Secretaría de la Presidencia. Se les llamó <b>tecnócratas</b> porque defendían que la economía se debía gestionar con criterios técnicos y no ideológicos; varios eran miembros del <b>Opus Dei</b>, una institución católica, y su ascenso desplazó a los falangistas del control económico.</p>" +
    "<h5>El Plan de Estabilización (21 de julio de 1959)</h5>" +
    "<p>Preparado con el FMI, el Banco Mundial y la OECE (España ingresó en ellos en 1958), se aprobó por el <b>Decreto-ley de Ordenación Económica de 21 de julio de 1959</b>. Tenía dos fases: <b>estabilizar</b> (frenar la inflación y salir de la quiebra) y <b>liberalizar</b> (abrir la economía).</p>" +
    tabla(["Medida", "Objetivo", "Efecto"], [
      ["<b>Devaluación de la peseta</b> (de 42 a 60 por dólar) y tipo de cambio único", "Abaratar las exportaciones y atraer divisas y turistas", "Subieron el turismo y las exportaciones"],
      ["Reducción del gasto público y restricción del crédito; congelación de salarios", "Frenar la inflación y equilibrar las cuentas", "Recesión y paro en 1959-1960, que se compensó con la emigración"],
      ["Liberalización del comercio exterior", "Acabar con cupos y licencias de importación", "Entraron máquinas y tecnología; más competencia"],
      ["Apertura a la inversión extranjera", "Atraer capital y técnicas", "Llegaron empresas multinacionales (automóvil, química)"],
      ["Ayuda y créditos del FMI, el Banco Mundial y la OECE", "Reponer las reservas de divisas", "Las reservas se recuperaron en pocos meses"]
    ]) +
    "<p>El efecto inicial fue duro para los trabajadores (paro, salarios congelados, emigración), pero la economía se estabilizó rápido y <b>en 1961 ya empezaba una fase de fuerte crecimiento</b>. Es el punto de giro de todo el tema: de una economía cerrada y dirigida a una economía abierta, de mercado y dependiente del exterior. Ojo: el cambio fue económico; el régimen político no se liberalizó.</p>";

  // ---------------------------------------------------------------- 3. Desarrollismo
  secciones[2] =
    "<h5>Los Planes de Desarrollo</h5>" +
    "<p>Tras la estabilización, el régimen quiso dirigir el crecimiento a la manera de Francia (planificación «indicativa»). Se creó una <b>Comisaría del Plan de Desarrollo</b> (López Rodó) y se aprobaron tres planes: el <b>I Plan (1964-1967)</b>, el <b>II (1968-1971)</b> y el <b>III (1972-1975)</b>. Eran <b>obligatorios para el sector público</b> pero solo <b>orientativos para el privado</b>: el Estado marcaba objetivos y ofrecía incentivos (créditos, ventajas fiscales, infraestructuras) para empresas que se instalasen donde le interesaba. Esto dio lugar a los <b>polos de desarrollo</b> y de promoción industrial: los primeros fueron <b>Burgos y Huelva (1964)</b>, y siguieron Vigo, Zaragoza, Valladolid, La Coruña, Sevilla y Granada, entre otros. Su resultado fue desigual: crearon industria en esas ciudades, pero sin arrastrar a sus comarcas, y el grueso de la industria siguió concentrado en Madrid, Cataluña y el País Vasco.</p>" +
    "<h5>Cómo fue el crecimiento</h5>" +
    "<p>Entre 1960 y 1973 el <b>PIB creció de media en torno al 7 % anual</b> (cifra aproximada, de la contabilidad nacional recalculada por historiadores económicos), entre los ritmos más altos de Europa. La <b>industria</b> (automóvil, siderurgia, construcción naval, química, electrodomésticos) y la <b>construcción</b> (viviendas y turismo) tiraron de la economía. La fábrica de <b>SEAT</b> (fundada en 1950, con licencia de Fiat) sacó el <b>SEAT 600</b> en 1957, que llegó a vender unas 800.000 unidades y se convirtió en símbolo del cambio. El <b>campo</b> se mecanizó, perdió mano de obra y se hizo más productivo (tractores, abonos, regadíos, concentración parcelaria). Y el Estado empezó a construir un <b>sistema de protección social</b>: la Ley de Seguridad Social (1963, en vigor en 1967).</p>" +
    "<h5>Las relaciones laborales</h5>" +
    "<p>El desarrollismo no cambió el marco laboral de golpe, pero sí lo tensó. La <b>Ley de Convenios Colectivos de 1958</b> permitió negociar condiciones por empresa o sector (con el sindicato vertical vigilando), y los obreros usaron esos espacios para plantear reivindicaciones; surgieron las <b>Comisiones Obreras</b> y las huelgas ilegales se multiplicaron, desde la de los mineros asturianos en 1962. El régimen respondió con represión (Tribunal de Orden Público, 1963; ver tema 11). Fue una fuente de conflicto social constante, junto al crecimiento del bienestar.</p>" +
    ojo("«Desarrollismo» no es lo mismo que «Plan de Estabilización». La <b>estabilización</b> (1959) corrige la crisis; el <b>desarrollismo</b> (1960-1973) es la etapa de crecimiento que le sigue y que se planifica con los Planes de Desarrollo desde 1964.");

  // ---------------------------------------------------------------- 4. Motores
  secciones[3] =
    "<h5>Por qué la economía española creció tan deprisa</h5>" +
    "<p>Además de la apertura de 1959, España aprovechó el <b>boom de la economía europea occidental</b> de los años 60 (la mejor racha del siglo XX), que demandaba mano de obra y turistas. Los tres motores citados por los manuales fueron:</p>" +
    tabla(["Motor", "Qué ocurrió", "Cifra aproximada"], [
      ["<b>Turismo</b>", "Europa occidental aumentó sus vacaciones pagadas y sus coches; España ofrecía sol, playa y precios bajos tras la devaluación; se construyeron hoteles y urbanizaciones en la costa mediterránea y en las islas. Fraga, ministro de Información y Turismo, impulsó la promoción («Spain is different»)", "De unos 4 millones de visitantes en 1959 a unos 34 millones en 1973 (estadísticas oficiales de entradas de visitantes)"],
      ["<b>Emigración y remesas</b>", "Muchos españoles, sobre todo de Andalucía, Galicia y Extremadura, fueron a trabajar a Alemania, Francia y Suiza (y parte a América). Enviaban dinero a casa; el paro rural bajó y entraron divisas", "Del orden de un millón de personas se asentaron en Europa entre 1960 y 1973 (estimaciones; hubo muchos más viajes de ida y vuelta)"],
      ["<b>Inversión extranjera</b>", "La legislación de 1959 y la estabilidad social y política (sin huelgas legales, salarios bajos) atrajeron capitales de EE. UU. y Europa", "La inversión extranjera aumentó varias veces entre 1960 y 1973 (cifras oficiales, sin una cifra única aceptada)"]
    ]) +
    "<p>Estos ingresos cubrían el <b>déficit comercial crónico</b> (España importaba mucho más de lo que exportaba), permitiendo comprar la maquinaria y el petróleo que la industria necesitaba. Detrás de los motores hubo además un cuarto factor, menos mencionado: una <b>mano de obra barata</b> y disciplinada, porque el sindicato vertical y la prohibición de huelgas mantenían los salarios por debajo de la productividad, y una <b>población joven</b> numerosa.</p>" +
    "<p>Todo esto implica una dependencia: el crecimiento español dependía de que Europa siguiera creciendo. Cuando Europa entró en crisis en 1973, esa dependencia se pagó (sección 8).</p>";

  // ---------------------------------------------------------------- 5. Cambios sociales
  secciones[4] =
    "<h5>Éxodo rural y urbanización</h5>" +
    "<p>Entre 1960 y 1975 unos <b>4 millones de personas</b> cambiaron de provincia (cifra aproximada de estudios demográficos) y las migraciones fueron del campo a la ciudad y de las regiones agrarias del interior y del sur (Castilla-La Mancha, Extremadura, Andalucía, Galicia) a las industriales (Madrid, Barcelona y su cinturón, País Vasco, y la costa mediterránea). Las ciudades crecieron sin planificación: <b>Madrid pasó de unos 1,6 millones de habitantes en 1950 a unos 3,1 millones en 1970</b> (censos), con barrios de aluvión, chabolismo (Vallecas, Pozo del Tío Raimundo, Somorrostro en Barcelona), bloques de pisos construidos de prisa y especulación del suelo. Al mismo tiempo, miles de pueblos se vaciaron: es la <b>«España vaciada»</b>. España pasó de ser un país de mayoría rural a uno urbano.</p>" +
    "<p>El cambio se ve en la <b>población activa</b>: la agricultura pasó de ocupar a cerca de la mitad de los trabajadores en 1950 a menos de una cuarta parte en 1975, mientras crecían la industria y, sobre todo, los servicios (interactivo de la sección 6 y gráfica de la sección 10).</p>" +
    "<h5>Clases medias y sociedad de consumo</h5>" +
    "<p>Con más empleo, salarios algo más altos y las remesas, creció una <b>clase media urbana</b> (empleados, funcionarios, técnicos, comerciantes) que accedió al consumo: <b>frigoríficos, lavadoras, televisor, coche utilitario (SEAT 600) y vacaciones</b>. La <b>televisión</b> empezó en 1956 (28 de octubre, TVE) y en los años 70 llegaba a casi todos los hogares urbanos: unificó gustos, difundió modelos de vida modernos y fue también un instrumento de propaganda. Cambió el ocio (cine, fútbol, discos, turismo de playa) y los valores: más preocupación por el bienestar y la educación, y menos peso de la vida tradicional del pueblo. Este «consumismo» convivió con importantes bolsas de pobreza y un Estado de bienestar muy corto.</p>" +
    "<h5>Educación</h5>" +
    "<p>El analfabetismo bajó de cerca del 23 % de la población en 1940 a cerca del 9 % en 1970 (censos; cifras redondeadas). La <b>Ley General de Educación (4 de agosto de 1970)</b>, de Villar Palasí, creó la <b>EGB</b> (enseñanza general básica, obligatoria y gratuita de los 6 a los 14 años), el BUP y el COU, y la Formación Profesional. Fue un intento de adaptar el sistema a una economía moderna que necesitaba trabajadores cualificados; faltaron escuelas y profesores para cumplirla bien. La Universidad se masificó y se convirtió en un foco de protesta contra el régimen (tema 11).</p>" +
    "<h5>La mujer</h5>" +
    tabla(["", "Años 40-50", "Años 60-70"], [
      ["Modelo oficial", "<b>Sección Femenina</b> (Pilar Primo de Rivera): la mujer, esposa y madre en el hogar; <b>Servicio Social</b> obligatorio para obtener títulos o empleos públicos; el Fuero del Trabajo de 1938 apartaba a la mujer casada del trabajo", "Continúa el modelo católico tradicional, pero ya no se puede sostener del todo"],
      ["Derecho", "Para trabajar, abrir una cuenta o viajar, la mujer casada necesitaba la <b>licencia marital</b>", "Ley de Derechos Políticos, Profesionales y de Trabajo de la Mujer (22 de julio de 1961); la licencia marital se suprime en 1975 (reforma del Código Civil de 2 de mayo de 1975)"],
      ["Realidad", "Casi todas las casadas fuera del empleo oficial", "Empiezan a incorporarse a servicios y a la universidad; aún trabajan pocas casadas"]
    ]) +
    "<p>La desigualdad legal duró hasta la Constitución de 1978 (tema 13). Distingue entre lo que decían las leyes y lo que pasaba: muchas mujeres trabajaban en el campo, en casa o en la economía sumergida sin figurar en las estadísticas.</p>" +
    "<h5>La Iglesia y la secularización</h5>" +
    "<p>La Iglesia había sido la gran aliada del régimen (nacionalcatolicismo; Concordato de 1953). Pero el <b>Concilio Vaticano II (1962-1965)</b> defendió la libertad religiosa y la separación entre Iglesia y Estado, y parte del clero y de los católicos empezó a distanciarse del franquismo: <b>curas obreros</b> y movimientos como la HOAC y la JOC, y obispos como Tarancón. Desde 1971 (Asamblea Conjunta de Obispos y Sacerdotes) la Jerarquía pidió la reconciliación y se alejó del régimen. Además, el cambio de vida urbano y el turismo debilitaron la práctica religiosa: <b>secularización</b>. En 1967 se aprobó la Ley de Libertad Religiosa, que permitió el culto de otras confesiones.</p>" +
    "<h5>La contradicción de fondo</h5>" +
    "<p>El texto original lo dice bien: España se modernizaba rápido en lo económico y social, y el régimen político seguía casi igual. Los nuevos grupos sociales (clases medias, obreros industriales, universitarios, clero joven) querían <b>libertades y representación</b> que el franquismo no ofrecía. Muchos historiadores consideran que esa distancia entre sociedad y régimen ayuda a explicar por qué, a la muerte de Franco (1975), la transición a la democracia fue posible (tema 13).</p>";

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Cinco etapas económicas, comparadas", html:
    "<p>Para la PAU conviene ver el tema como cinco etapas y saber qué cambia en cada una. Memorízalas con sus fechas.</p>" +
    tabla(["Etapa", "Años", "Política económica", "Resultado"], [
      ["Autarquía", "1939-1951", "Intervencionismo, INI (1941), racionamiento, aislamiento", "Hambre, estraperlo, estancamiento"],
      ["Apertura limitada", "1951-1957", "Ayuda de EE. UU. (1953), fin del racionamiento (1952)", "Alivio y después inflación y crisis de divisas (1956-57)"],
      ["Estabilización", "1957-1959", "Gobierno tecnócrata (feb. 1957); Plan de Estabilización (21 jul. 1959)", "Recesión breve; reservas recuperadas"],
      ["Desarrollismo", "1960-1973", "Planes de Desarrollo (desde 1964), liberalización, turismo, emigración, inversión extranjera", "PIB ≈ 7 % anual; cambio social profundo"],
      ["Crisis", "1973-1975", "Primera crisis del petróleo (oct. 1973); respuesta tardía y mantenimiento de precios", "Inflación, paro, fin del modelo; ver sección 8"]
    ]) +
    "<p>Los cortes entre etapas son orientativos (los manuales los ponen en años ligeramente distintos: 1951, 1953 o 1957 para el fin de la autarquía pura). Lo que no debes confundir es el orden de las causas: <b>la crisis de 1956-57 lleva al Plan de 1959, y el Plan hace posible el desarrollismo</b>.</p>" +
    "<p>Pulsa en la gráfica siguiente para ver cómo cambió el empleo a lo largo de esas etapas (porcentajes aproximados):</p>" +
    w("hesp12_sectores") });

  nuevas.push({ h: "7. Los desequilibrios del «milagro»", html:
    "<p>El crecimiento fue muy rápido, pero no armonioso. Un buen examen enumera <b>cuatro tipos de desequilibrio</b>:</p>" +
    "<ul><li><b>Regionales.</b> Madrid, Cataluña, País Vasco, Valencia y Baleares se enriquecieron; Extremadura, Andalucía interior, Galicia y las dos Castillas perdieron población joven y quedaron atrás. Los polos de desarrollo no corrigieron esa diferencia.</li>" +
    "<li><b>Sectoriales.</b> Un campo con pocas inversiones y una industria dependiente de tecnología e inputs importados. Las ciudades crecieron mucho más que sus infraestructuras (escuelas, hospitales, transporte).</li>" +
    "<li><b>De dependencia exterior.</b> El déficit comercial se cubría con turismo, remesas y créditos: si Europa dejaba de crecer, el modelo se hundía. La energía era importada casi toda (petróleo).</li>" +
    "<li><b>Sociales y políticos.</b> Salarios bajos, un sistema fiscal débil, poco gasto en educación y sanidad, y ausencia de libertades sindicales y políticas. La emigración fue el «precio humano» del modelo: familias separadas, trabajos duros en el extranjero.</li></ul>" +
    "<p>También hubo un coste ambiental y urbanístico: costas urbanizadas sin plan, edificios sin servicios y barrios marginales. Estos problemas formarán parte de la agenda de la Transición.</p>" });

  nuevas.push({ h: "8. La crisis de 1973 y el final del modelo", html:
    "<p>En <b>octubre de 1973</b>, tras la guerra del Yom Kipur, los países árabes de la OPEP subieron el precio del petróleo (en pocos meses, cuatro veces más). Para Europa fue una <b>crisis económica</b> global con inflación y paro, que cortó el ciclo de crecimiento de la posguerra. En España el impacto fue especialmente grave por tres razones: dependía casi totalmente del petróleo importado; el Gobierno <b>retrasó trasladar el aumento a los precios</b> para no provocar conflictos, de modo que la crisis se pospuso y luego se acumuló; y los tres motores se debilitaron a la vez: los emigrantes <b>volvieron</b> o dejaron de salir (Europa cerró sus fronteras al trabajo extranjero), el turismo se estancó y la inversión cayó.</p>" +
    "<p>Resultado: <b>inflación de dos dígitos, empresas en crisis y paro creciente</b>, justo cuando el régimen entraba en crisis política (asesinato de Carrero Blanco en diciembre de 1973, enfermedad y muerte de Franco el 20 de noviembre de 1975; tema 11). La crisis económica no resuelta se sumó a la política y fue uno de los problemas que tuvo que afrontar la democracia (tema 13, Pactos de la Moncloa de 1977). Piensa que el desarrollismo terminó <b>no por el hundimiento del régimen, sino por un factor exterior</b> que mostró los límites del modelo.</p>" });

  nuevas.push({ h: "9. Hechos e interpretaciones: ¿«milagro» o desarrollo tardío?", html:
    "<p>El término <b>«milagro económico»</b> es una valoración, no un hecho. Los hechos son: crecimiento del 7 % anual, cambio de estructura, mejora de renta y consumo. Las interpretaciones difieren:</p>" +
    "<ul><li><b>Visión favorable al régimen</b> (propaganda de los «25 años de paz»): el franquismo ordenó y modernizó el país.</li>" +
    "<li><b>Visión crítica</b>: el crecimiento <b>no fue mérito del régimen</b> sino del contexto europeo y de la apertura que él mismo había frenado durante 20 años; el coste social (emigración, salarios bajos, falta de libertades) fue enorme y se perdió un tiempo valioso.</li>" +
    "<li><b>Visión matizada</b>: el Plan de 1959 fue una rectificación real y acertada, pero la autarquía había retrasado a España; el crecimiento ocurrió <b>dentro de</b> la dictadura, no gracias a ella, y otros países europeos sin dictadura crecieron igual o más rápido.</li></ul>" +
    "<p>Para el examen: describe los datos con precisión y, si se pide valoración, presenta ambas lecturas con argumentos, sin adjetivos propios («milagroso», «desastroso»).</p>" });

  nuevas.push({ h: "10. Comentarios resueltos: un decreto-ley de 1959 y una gráfica", html:
    "<p>Pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>. Primero, un texto legal.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Decreto-ley de Ordenación Económica, 21 de julio de 1959; <b>fragmento adaptado</b>, no literal):<br><em>«La situación de la economía española exige medidas que corrijan los desequilibrios acumulados, frenen la inflación y permitan reponer las reservas de divisas. […] Se suprimen restricciones a las importaciones y se facilita la entrada de capital extranjero. […] Se modifica el tipo de cambio de la peseta, que se fija en 60 pesetas por dólar.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico y económico</b>, público y normativo; el Gobierno lo aprobó por decreto-ley (sin pasar por las Cortes), con la firma de Franco. Dirigido a empresarios, trabajadores y organismos internacionales. Finalidad: corregir la crisis de 1956-57.</li>" +
    "<li><b>2. Contexto.</b> Final de la autarquía y de la etapa de apertura limitada: inflación, déficit exterior y reservas de divisas casi agotadas. Gobierno de febrero de 1957 con ministros tecnócratas; apoyo del FMI, el Banco Mundial y la OECE.</li>" +
    "<li><b>3. Ideas.</b> (a) Diagnóstico: <b>desequilibrios</b> e inflación. (b) <b>Liberalización</b>: importaciones libres y entrada de capital extranjero. (c) <b>Devaluación</b> a 60 pesetas por dólar (desde 42). Hay también, aunque el fragmento no lo cita, medidas de austeridad (gasto público, crédito, salarios).</li>" +
    "<li><b>4. Relación con el tema.</b> Cierra la <b>autarquía</b> (1939-1959) y abre el <b>desarrollismo</b> (1960-1973). Sus efectos: recesión breve, emigración, entrada de turistas y capitales, crecimiento del 7 %, y cambios sociales (éxodo rural, clases medias).</li>" +
    "<li><b>5. Conclusión.</b> Giro de modelo decisivo, hecho por técnicos y no por convicción ideológica; puso las bases del crecimiento, pero sin cambiar el sistema político, lo que explica la distancia creciente entre sociedad y régimen.</li></ol>" +
    ojo("Errores típicos: (1) decir que el Plan fue obra de falangistas (lo hicieron los tecnócratas); (2) confundir el Plan de Estabilización (1959) con los Planes de Desarrollo (desde 1964); (3) decir que cambió el régimen político; (4) fechar la devaluación en 1953.") +
    "<p><b>Y si es una gráfica.</b> Mira la evolución de la <b>población activa por sectores</b> (porcentajes aproximados; fuente: censos y estadísticas del INE, redondeados):</p>" +
    tabla(["Año", "Agricultura", "Industria", "Servicios"], [
      ["1950", "48 %", "26 %", "26 %"], ["1960", "42 %", "32 %", "26 %"], ["1970", "29 %", "37 %", "34 %"], ["1975", "22 %", "37 %", "41 %"]
    ]) +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Fuente estadística secundaria: datos de censos y estadísticas oficiales, elaborados por historiadores. Muestra la distribución del empleo por sectores en cuatro fechas.</li>" +
    "<li><b>2. Contexto.</b> De la autarquía (1950) al final del desarrollismo (1975).</li>" +
    "<li><b>3. Ideas.</b> La agricultura <b>baja</b> de 48 % a 22 % (26 puntos menos); la industria <b>sube</b> de 26 % a 37 %, sobre todo entre 1960 y 1970; los servicios <b>suben</b> de 26 % a 41 % y superan a la agricultura entre 1960 y 1970 (en 1970 ya son más). En 1950 el primer sector ocupaba casi a la mitad; en 1975, el tercero ocupa a más de cuatro de cada diez.</li>" +
    "<li><b>4. Relación.</b> Refleja el éxodo rural, la industrialización del desarrollismo y la terciarización por turismo y consumo; es la base de las clases medias urbanas.</li>" +
    "<li><b>5. Conclusión.</b> En 25 años España pasó de un país agrario a uno industrial y de servicios.</li></ol>" });

  nuevas.push({ h: "11. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Respuestas modelo en forma de esquema. Estructura: <b>introducción → desarrollo → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. La autarquía y su fracaso (1939-1959)", "Respuesta modelo:", [
      "<b>Definición.</b> Modelo de autosuficiencia con intervencionismo estatal, comercio exterior restringido y aislamiento internacional.",
      "<b>Causas.</b> Destrucción de la guerra, ideología falangista y aislamiento tras 1945 (ONU, 1946).",
      "<b>Medidas.</b> Cartillas de racionamiento (hasta 1952), control de precios, INI (1941), RENFE (1941), sindicato vertical.",
      "<b>Consecuencias.</b> Hambre, estraperlo, estancamiento y casi bancarrota en 1957.",
      "<b>Conclusión.</b> El fracaso obligó a rectificar con el Plan de 1959."
    ]) +
    ejemplo("Pregunta 2. El Plan de Estabilización de 1959", "Respuesta modelo:", [
      "<b>Contexto.</b> Crisis de 1956-57, déficit y falta de divisas; Gobierno tecnócrata (Ullastres, Navarro Rubio, López Rodó).",
      "<b>Medidas.</b> Devaluación (42 a 60 pesetas por dólar), restricciones de gasto y crédito, liberalización y apertura a la inversión extranjera; apoyo del FMI, Banco Mundial y OECE.",
      "<b>Efectos.</b> Recesión inicial, emigración, recuperación de reservas y crecimiento posterior.",
      "<b>Conclusión.</b> Fin de la autarquía; no hubo cambio político."
    ]) +
    ejemplo("Pregunta 3. El desarrollismo (1959-1973)", "Respuesta modelo:", [
      "<b>Planes de Desarrollo</b> (1964, 1968, 1972) y polos de desarrollo.",
      "<b>Crecimiento.</b> PIB ≈ 7 % anual; industria, construcción y servicios.",
      "<b>Motores.</b> Turismo, remesas de la emigración e inversión extranjera.",
      "<b>Desequilibrios.</b> Regionales, de dependencia exterior y sociales.",
      "<b>Final.</b> Crisis del petróleo de 1973."
    ]) +
    ejemplo("Pregunta 4. Cambios sociales en los años 60 y 70", "Respuesta modelo:", [
      "<b>Éxodo rural y urbanización</b> (Madrid, Barcelona, Bilbao).",
      "<b>Clases medias y consumo</b> (SEAT 600, televisión).",
      "<b>Educación</b> (Ley General de Educación de 1970) y <b>mujer</b> (Sección Femenina; leyes de 1961 y 1975).",
      "<b>Iglesia</b>: Concilio Vaticano II y secularización.",
      "<b>Conclusión.</b> Sociedad moderna frente a un régimen autoritario."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz12") + w("orden", "orden12") + w("quiz", "errores") + w("tarjetas", "tarjetas12") });

  B.parte.hesp12a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
