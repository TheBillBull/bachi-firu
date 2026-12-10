/* ============================================================
   Historia de España · ampliaciones · Tema 2: La Edad Media: Al-Ándalus y los reinos cristianos (711-1474)
   (parte A: teoría. Parte B, historia_esp_t02b.js: ficha de un vistazo, actividades, ejercicios, lámina y registro.)

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Las etapas de Al-Ándalus en orden y con fechas (emirato, califato 929, taifas, almorávides, almohades, nazarí) → tabla + interactivo hesp_reconquista + ordenar.
   2. Economía, sociedad y cultura andalusí (regadío, muladíes/mozárabes/judíos, Córdoba) → sección propia + clasificar.
   3. Origen de los núcleos cristianos (Asturias-León, Navarra, Castilla, Aragón, condados catalanes) → tabla + clasificar.
   4. Reconquista y repoblación (presura, concejos, órdenes militares, repartimientos) → interactivo hesp_repoblacion + emparejar.
   5. Las Navas de Tolosa (1212): coalición, batalla y consecuencias → sección propia + ejercicios.
   6. Régimen señorial y sociedad estamental (señorío territorial y jurisdiccional, privilegiados y no privilegiados) → sección + clasificar.
   7. Cortes y modelos políticos: Castilla frente a la Corona de Aragón (pactismo) → tabla comparativa + pregunta abierta.
   8. Crisis del siglo XIV (peste de 1348, guerra civil castellana, Trastámara) → causas y consecuencias.
   9. Expansión mediterránea de la Corona de Aragón y Compromiso de Caspe (1412) → sección + ordenar.
   10. Comentario de fuente: Cortes de León de 1188 (fragmento adaptado) → comentario resuelto paso a paso.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t2/" + ref); }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Al-Ándalus: etapas
  secciones[0] =
    "<h5>Cómo se organiza la historia de Al-Ándalus</h5>" +
    "<p>Al-Ándalus es el nombre que los musulmanes dieron a los territorios de la Península bajo su dominio. No es «un país» con una sola historia: cambia de forma de gobierno cinco o seis veces y su tamaño se encoge de sur a norte. Para la PAU lo más útil es aprender <b>la secuencia</b> como un esquema: <b>unidad → fragmentación → reunificación → fragmentación</b>, repetido dos veces, hasta que solo queda Granada.</p>" +
    tabla(["Etapa", "Fechas", "Quién manda y rasgo clave"], [
      ["Emirato dependiente", "711–756", "Gobernadores (valíes) que dependen del califato omeya de Damasco. Capital en Córdoba. Peleas entre árabes y bereberes."],
      ["Emirato independiente", "756–929", "Abderramán I, un omeya que se salva de la matanza de su familia, se proclama emir en Córdoba y no obedece al califa de Bagdad."],
      ["Califato de Córdoba", "929–1031", "Abderramán III toma el título de califa. Máximo esplendor político, económico y cultural. Con Almanzor (m. 1002) el ejército llega a Santiago (997)."],
      ["Primeros reinos de taifas", "desde 1031", "El califato se hunde en una guerra civil y se parte en pequeños reinos (Sevilla, Badajoz, Toledo, Zaragoza…). Débiles militares, brillantes en cultura. Pagan parias a los cristianos."],
      ["Almorávides", "desde 1086", "Bereberes del Sáhara, llamados por las taifas tras la caída de Toledo. Imponen un islam riguroso; vencen en Sagrajas (1086)."],
      ["Almohades", "desde 1172", "Otros bereberes, del Atlas. Reunifican Al-Ándalus con capital en Sevilla (la Giralda es obra suya). Derrota decisiva en Las Navas de Tolosa (1212)."],
      ["Reino nazarí de Granada", "1238–1492", "Muhammad I funda un reino pequeño, rico y vasallo de Castilla (pagaba parias). Cae en 1492 con los Reyes Católicos."]
    ]) +
    "<h5>Las etapas, una a una</h5>" +
    "<p><b>Emirato dependiente (711–756).</b> Tras Guadalete (711) los árabes y bereberes de Tariq y Muza ocupan casi toda la Península en pocos años: los nobles visigodos pactan para conservar sus tierras y la población, harta de la crisis, no resiste. Hacia el 716 la capital pasa de Sevilla a <b>Córdoba</b>. Es una etapa inestable: los bereberes, que son la mayoría de los soldados, se sienten tratados peor que los árabes, y hay revueltas. La derrota de un ataque musulmán ante los francos en Poitiers (732) frena la expansión más allá de los Pirineos.</p>" +
    "<p><b>Emirato independiente (756–929).</b> En 750 los abasíes derriban a los omeyas de Damasco y matan a casi toda la familia. <b>Abderramán I</b> escapa, llega a la Península y en 756 es proclamado emir en Córdoba: es independiente de Bagdad en lo político, aunque reconoce al califa como autoridad religiosa. Empieza la <b>Mezquita de Córdoba</b> (785). Es un siglo largo de revueltas (muladíes, mozárabes, nobles árabes) y de debilidad: con Abderramán III se endereza.</p>" +
    "<p><b>Califato (929–1031).</b> Abderramán III (emir desde 912) pacifica el sur, frena a los cristianos del norte y, en 929, se proclama <b>califa</b>: no solo gobierna, sino que se declara líder religioso, igual que el califa de Bagdad y que los fatimíes de Egipto. Construye Medina Azahara (936), su ciudad-palacio. Con Al-Hakam II la cultura llega a su cumbre. Después, el visir <b>Almanzor</b> gobierna de hecho con el califa Hisham II como figurante: gana decenas de campañas contra los cristianos y muere en 1002. Pocos años después empieza una guerra civil (la <i>fitna</i>) y, en <b>1031</b>, el califato se abole.</p>" +
    "<p><b>Taifas y norteafricanos (1031–1238).</b> «Taifa» significa «facción»: son unos treinta reinos pequeños que, al ser débiles, pagan <b>parias</b> (tributos) a los reyes cristianos a cambio de protección. Cuando Alfonso VI toma Toledo (1085), las taifas piden ayuda a los <b>almorávides</b>, que derrotan a los cristianos en Sagrajas (1086), pero acaban gobernando ellos. Su caída da lugar a unas segundas taifas y a la llegada de los <b>almohades</b>, que controlan Al-Ándalus desde 1172. Tras Las Navas (1212) el poder almohade se hunde y aparecen unas terceras taifas que Castilla y Aragón conquistan una a una.</p>" +
    "<p><b>Reino nazarí (1238–1492).</b> Cuando Fernando III se acerca a Sevilla, el único reino que sobrevive es el que funda Muhammad I (de la familia Nazarí) en Granada. Se mantiene casi tres siglos y medio con una política de equilibrio: paga parias a Castilla y negocia con los reinos del norte de África. Construye la <b>Alhambra</b>. Cae en 1492 (Tema 3).</p>" +
    ojo("El temario sitúa a los almohades «desde 1172» porque es cuando controlan Al-Ándalus. Desembarcaron antes (hacia 1146–1147), pero no los confundas con los almorávides: <b>almorávides = 1086</b>, <b>almohades = 1172</b>. Ambos son bereberes del norte de África y los dos frenan a los cristianos durante un tiempo.") +
    w("hesp_reconquista");

  // ---------------------------------------------------------------- 2. Economía, sociedad y cultura de Al-Ándalus
  secciones[1] =
    "<h5>Una economía urbana y de regadío</h5>" +
    "<p>Mientras la Europa cristiana era sobre todo rural, Al-Ándalus tenía <b>grandes ciudades</b> (Córdoba, Sevilla, Granada, Toledo, Zaragoza) con zocos, artesanos y comerciantes. Su riqueza se apoyaba en tres cosas:</p>" +
    "<ul><li><b>Agricultura de regadío.</b> Se extienden y perfeccionan las acequias, las norias y los azudes, y se crean huertas alrededor de las ciudades (Valencia, Murcia, la vega de Granada). Se difunden cultivos traídos de Oriente: arroz, naranjo, caña de azúcar, algodón, berenjena, azafrán. Además se aprovechan el olivo y la vid, y la seda es un producto de lujo en Granada.</li>" +
    "<li><b>Artesanía.</b> Cuero (el cordobán), cerámica, tejidos, orfebrería, papel, armas (Toledo). Los talleres se agrupaban por calles y gremios en la medina.</li>" +
    "<li><b>Comercio y moneda.</b> Rutas hacia el norte de África, el Mediterráneo y, más lejos, el Sáhara (oro y esclavos). Los califas acuñaron moneda de oro (dinar) y de plata (dírham) de gran prestigio, algo que en la Europa cristiana de la época casi no existía.</li></ul>" +
    "<h5>Una sociedad plural y jerarquizada</h5>" +
    tabla(["Grupo", "Quiénes son", "Situación"], [
      ["Árabes", "Minoría de origen oriental", "Aristocracia: cargos, tierras y mejores ciudades"],
      ["Bereberes", "Venidos del norte de África (mayoría de los soldados)", "Se sienten discriminados; zonas más duras (montaña, frontera). Rebeliones"],
      ["Muladíes", "Hispanovisigodos convertidos al islam", "Con el tiempo, la mayoría de la población; igualdad legal, pero a veces con desconfianza de la aristocracia árabe"],
      ["Mozárabes", "Cristianos que conservan su religión", "Pagan un impuesto personal; tienen sus obispos y su rito (rito mozárabe); muchos emigran al norte"],
      ["Judíos", "Comunidades urbanas (Córdoba, Lucena, Granada)", "Protegidos, con tributos propios; destacan en medicina, comercio y traducción"],
      ["Esclavos", "Cautivos de guerra, saqaliba (eslavos), africanos", "Sirven en el ejército, el palacio y el campo"]
    ]) +
    "<p>Cristianos y judíos eran «gentes del Libro»: podían vivir y rezar según sus creencias a cambio de un impuesto especial, pero no tenían los mismos derechos que los musulmanes. Es una <b>tolerancia con límites</b>: hubo convivencia, pero también presiones, conversiones y épocas de rigor (como con los almorávides y almohades, que forzaron conversiones o expulsiones de cristianos y judíos). Por eso el matiz importa: ni «paraíso de las tres culturas» ni oscuridad.</p>" +
    "<h5>Cultura y ciencia</h5>" +
    "<p>Los andalusíes recogieron la herencia griega, persa e india y la desarrollaron. Córdoba tenía bibliotecas, escuelas y talleres de copistas que producían miles de libros, cuando en los reinos cristianos los libros eran un lujo de los monasterios. Nombres para recordar:</p>" +
    "<ul><li><b>Averroes</b> (Córdoba, 1126–1198): médico y filósofo; sus comentarios a Aristóteles influyeron en toda Europa (conecta con la Historia de la Filosofía).</li>" +
    "<li><b>Maimónides</b> (Córdoba, 1138–1204): filósofo judío y médico; <i>Guía de perplejos</i>.</li>" +
    "<li><b>Al-Zahrawi</b> (Abulcasis, h. 936–1013): cirugía, con instrumental descrito en una enciclopedia médica.</li>" +
    "<li><b>Astronomía y matemáticas</b>: tablas astronómicas (las «Tablas toledanas» son del siglo XI) y transmisión del sistema de numeración y del álgebra.</li></ul>" +
    "<p>La <b>arquitectura</b> es la huella más visible: <b>Mezquita de Córdoba</b> (empezada en 785, con arcos de herradura de dos pisos y ampliaciones sucesivas), <b>Medina Azahara</b> (califal), la <b>Aljafería</b> de Zaragoza (taifa), la <b>Giralda</b> (almohade) y la <b>Alhambra</b> de Granada (nazarí). Pregunta típica de imagen: reconoce el estilo por el arco de herradura (califal), la decoración de ataurique y los azulejos y el agua (nazarí).</p>" +
    "<p>Un legado que se ve cada día: palabras (aceite, azúcar, alcalde, acequia, ojalá), el regadío y la toponimia (Guadalquivir, Almería, Alcalá).</p>" +
    w("clasificar", "etapas_and");

  // ---------------------------------------------------------------- 3. Primeros núcleos cristianos
  secciones[2] =
    "<h5>Ni todos a la vez ni todos iguales</h5>" +
    "<p>En el norte se forman, con orígenes diferentes, <b>cinco núcleos</b> que más tarde se convertirán en los reinos medievales. Lo importante para el examen es saber de dónde sale cada uno y quién lo une o lo separa de quién:</p>" +
    tabla(["Núcleo", "Origen", "Fechas clave y personajes"], [
      ["Asturias → León", "Resistencia de los nobles y de los refugiados godos en la cordillera Cantábrica. Se consideran herederos del reino visigodo", "Pelayo y Covadonga (722); Alfonso II instala la corte en Oviedo (reinado 791–842); en 910 la capital pasa a León"],
      ["Navarra (Pamplona)", "Vascones que resisten a godos, francos y musulmanes", "Iñigo Arista, primer rey de Pamplona (824); Sancho III el Mayor (1004–1035), su máximo esplendor"],
      ["Castilla", "Zona de castillos en la frontera oriental de León; condado dependiente", "Fernán González la hace de hecho independiente (siglo X); reino en 1035, con Fernando I"],
      ["Aragón", "Condado pirenaico bajo influencia franca y navarra", "Reino en 1035, con Ramiro I (hijo de Sancho III); Alfonso I el Batallador toma Zaragoza (1118)"],
      ["Condados catalanes", "<b>Marca Hispánica</b>: franja que Carlomagno funda como defensa frente al islam (Barcelona se toma en 801)", "Wifredo el Velloso reúne condados y los hace hereditarios (878); Borrell II (988) rompe en la práctica con los reyes francos"]
    ]) +
    "<p>Fíjate en un detalle que cae mucho: en <b>1035</b> muere Sancho III el Mayor y reparte sus dominios entre sus hijos: Castilla pasa a Fernando I, Aragón a Ramiro I y Navarra a García. Por eso ese año aparece en muchos esquemas como el momento en que <b>Castilla y Aragón nacen como reinos</b>. Pocos años después Fernando I, ya rey de Castilla, toma también el reino de León (1037), y Castilla y León quedan unidos varias veces antes de la unión definitiva de 1230.</p>" +
    "<p><b>¿Qué querían estos reinos?</b> Los de la zona occidental (Asturias-León y Castilla) se veían como herederos de los godos y buscaban «restaurar» su reino. Los del este (Navarra, Aragón y los condados catalanes) estaban más abiertos al mundo franco y mediterráneo. Por eso la Corona de Castilla se organizó de otra manera que la de Aragón (apartado 5).</p>" +
    "<p><b>Covadonga, con cuidado.</b> La victoria de Pelayo (722, fecha tradicional) fue una escaramuza menor y la historia la hizo famosa después: sirvió de acto fundacional a una monarquía que quería justificar su derecho a reconquistar lo perdido. Es lo que se llama el <i>mito fundacional</i>. Para la PAU basta con: «inicio simbólico de la resistencia y del reino de Asturias».</p>" +
    w("clasificar", "nucleos");

  // ---------------------------------------------------------------- 4. Reconquista y Navas de Tolosa
  secciones[3] =
    "<h5>Cuatro fases, no una guerra continua</h5>" +
    "<p>La Reconquista (de 711 a 1492 son <b>781 años</b>, casi ocho siglos) no fue una guerra constante: alternaron guerras, pactos, comercio y hasta alianzas entre cristianos y musulmanes contra otros cristianos o musulmanes. Se suele explicar en cuatro fases:</p>" +
    tabla(["Fase", "Qué ocurre", "Hitos"], [
      ["Siglos VIII–X: del Cantábrico al Duero", "Los reyes asturleoneses avanzan hasta el valle del Duero, una tierra casi vacía que se repuebla. El califato frena a los cristianos y Almanzor llega a Santiago (997)", "Covadonga (722); León capital (910); Simancas (939) con Ramiro II"],
      ["Siglo XI: del Duero al Tajo", "Las taifas, débiles, pagan parias; los cristianos se aprovechan de la fragmentación", "Toledo (1085, Alfonso VI)"],
      ["Siglos XII–XIII: el gran salto al sur", "Almorávides y almohades frenan a los cristianos hasta que la victoria de Las Navas abre el sur", "Zaragoza (1118); Las Navas de Tolosa (1212); Córdoba (1236); Valencia (1238); Sevilla (1248)"],
      ["Siglos XIII–XV: la frontera con Granada", "El avance se detiene: Granada paga parias y la corona de Castilla se ocupa de crisis internas", "Reino nazarí (1238) hasta 1492"]
    ]) +
    "<h5>La batalla de Las Navas de Tolosa (16 de julio de 1212)</h5>" +
    "<p><b>Antecedentes.</b> En 1195 el rey Alfonso VIII de Castilla fue derrotado por los almohades en Alarcos; ellos recuperaron territorio hasta el Tajo. Alfonso VIII preparó la venganza con una alianza y con el apoyo del papa Inocencio III, que concedió a la campaña el rango de <b>cruzada</b>.</p>" +
    "<p><b>La batalla.</b> Se enfrentaron los ejércitos de Alfonso VIII (Castilla), Sancho VII (Navarra) y Pedro II (Aragón), reforzados con caballeros de las órdenes militares y de otros reinos europeos, contra el califa almohade Muhammad al-Nasir. Ocurrió en el paso de la Sierra Morena (actual Jaén). Los cristianos ganaron con claridad.</p>" +
    "<p><b>Consecuencias.</b> (1) El imperio almohade se descompone: aparecen las terceras taifas. (2) El camino de Andalucía queda abierto: Fernando III conquista Córdoba (1236), Jaén (1246) y Sevilla (1248). (3) La Corona de Aragón se vuelca hacia el Mediterráneo, con Jaime I (Mallorca en 1229, Valencia en 1238). (4) Se refuerza la idea de una monarquía cristiana que lidera la Reconquista. Para la PAU: <b>nombre de los reyes + vencedores + consecuencias</b> y la fecha.</p>" +
    ojo("Tres errores comunes: (1) decir que Las Navas «acabó» la Reconquista (quedaba Granada, hasta 1492); (2) olvidar que participaron <b>tres reinos</b> (Castilla, Aragón y Navarra), no solo Castilla; (3) mezclarla con Alarcos (1195), que fue una derrota cristiana.") +
    "<h5>Los grandes avances, por reinos</h5>" +
    "<ul><li><b>Castilla y León.</b> Alfonso VI toma Toledo (1085). Fernando III logra la unión definitiva de Castilla y León (1230) y conquista Córdoba (1236) y Sevilla (1248). Alfonso X («el Sabio», 1252–1284) consolida la frontera y deja una gran obra cultural (<i>Escuela de Traductores de Toledo</i>, <i>Cantigas</i>, <i>Siete Partidas</i>).</li>" +
    "<li><b>Corona de Aragón.</b> En 1137 se unen Aragón y Cataluña (compromiso de la hija del rey de Aragón con el conde de Barcelona; la boda se celebraría en 1150). Jaime I («el Conquistador», 1213–1276) toma Mallorca (1229) y Valencia (1238).</li>" +
    "<li><b>Portugal</b> nace como reino independiente en el siglo XII y avanza por el oeste, por su cuenta.</li></ul>" +
    w("orden", "orden2");

  // ---------------------------------------------------------------- 5. Organización política y repoblación
  secciones[4] =
    "<h5>Cómo se repoblaba lo que se conquistaba</h5>" +
    "<p>Cada vez que un reino avanzaba, el territorio ganado estaba casi vacío o con población musulmana a la que había que controlar. Si no se repoblaba, la frontera no se podía defender. Había que <b>atraer gente</b> con tierras y ventajas. Según la época, la región y el tipo de frontera, la repoblación fue distinta:</p>" +
    tabla(["Modelo", "Cuándo y dónde", "Quién y cómo", "Resultado"], [
      ["Presura (aprisio en Cataluña)", "Siglos VIII–X; valle del Duero y Cantábrico", "Campesinos libres, monasterios y nobles ocupan tierra vacía y la cultivan", "Pequeña y mediana propiedad; muchos campesinos libres"],
      ["Concejos y fueros", "Siglos XI–XII; entre el Duero y el Tajo", "El rey funda villas y les da un <b>fuero</b> con privilegios (justicia propia, tierras, exenciones) a cambio de defender la frontera", "Concejos fuertes con milicias; «caballeros villanos»"],
      ["Órdenes militares", "Siglos XII–XIII; La Mancha, Extremadura, Valle del Guadiana", "Se ceden grandes zonas a órdenes religioso-militares (Calatrava 1158, Santiago 1170, Alcántara 1176) para que las defiendan y pueblen", "Grandes dominios ganaderos, poder político de los maestres"],
      ["Repartimientos", "Siglo XIII; Valle del Guadalquivir, Valencia, Mallorca, Murcia", "Tras la conquista se reparte la tierra entre nobles, Iglesia, órdenes, el rey y los colonos, según su aportación y rango", "Latifundios en Andalucía (concentrada en pocas manos); minifundios y mudéjares en Valencia"]
    ]) +
    "<p>La clave de la PAU: la <b>presura</b> creó propietarios libres y los <b>repartimientos</b> posteriores creó latifundios nobiliarios, una diferencia que explica por qué el sur de España tiene una estructura de la propiedad muy distinta de la del norte (esto se verá otra vez en el siglo XIX, con la desamortización).</p>" +
    w("hesp_repoblacion") +
    "<h5>Dos modelos políticos: Castilla y Aragón</h5>" +
    "<p>La <b>Corona de Castilla</b> (Castilla, León, Galicia, Asturias, Extremadura, y desde el siglo XIII Andalucía) tendió hacia una monarquía fuerte, en la que el rey dicta leyes y la nobleza y las ciudades participan sobre todo cuando el rey lo necesita (para aprobar impuestos). La <b>Corona de Aragón</b> (Aragón, Cataluña, Valencia, Mallorca y, luego, Sicilia, Cerdeña y Nápoles) era una <b>confederación</b> de territorios, cada uno con sus leyes, sus Cortes y sus instituciones: el rey tenía que pactar con cada uno. A ese sistema se le llama <b>pactismo</b>. Se desarrolla en el apartado 7.</p>" +
    w("emparejar", "repoblacion_pares");


  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Sociedad estamental y régimen señorial", html:
    "<p>Entre los siglos XI y XV, los reinos cristianos funcionan con un sistema que se llama <b>feudal</b> o, en la Península, <b>señorial</b>. Se apoya en dos ideas: una sociedad dividida por nacimiento en grupos con derechos distintos y una economía basada en la tierra.</p>" +
    "<h5>Sociedad estamental</h5>" +
    "<p>Se nace en un <b>estamento</b> (grupo cerrado y con derechos distintos) y es muy difícil cambiar. Hay dos grupos privilegiados y uno que no lo es:</p>" +
    tabla(["Estamento", "Quiénes", "Función y privilegios"], [
      ["Nobleza", "Grandes señores (ricoshombres, grandes nobles) y pequeña nobleza (infanzones, hidalgos y caballeros)", "«Los que combaten»: guerra y consejo del rey. Poseen tierras, no pagan impuestos directos y tienen justicia propia"],
      ["Clero", "Alto clero (obispos y abades, a menudo de familias nobles) y bajo clero", "«Los que rezan»: religión, cultura y enseñanza. Exentos de impuestos, cobran el diezmo y tienen sus tribunales"],
      ["Estado llano (tercer estado)", "Campesinos libres y dependientes, artesanos, comerciantes (burgueses), mudéjares y judíos", "«Los que trabajan»: pagan los impuestos y mantienen a los otros dos. Sin privilegios (salvo los que logran los concejos)"]
    ]) +
    "<p>Las minorías religiosas tenían un estatus especial. Los <b>mudéjares</b> (musulmanes que vivían bajo dominio cristiano) conservaban su religión, sus leyes y sus mezquitas a cambio de pagar impuestos; abundaban en Valencia, Aragón y Andalucía. Los <b>judíos</b> vivían en barrios propios (<i>juderías</i>) y en comunidades con cierta autonomía (<i>aljamas</i>); eran del rey (pagaban impuestos directamente a él) y practicaban oficios como el comercio, la medicina o la recaudación. Su situación empeora mucho desde el siglo XIV (pogromos de 1391).</p>" +
    "<h5>Régimen señorial: la tierra y el poder</h5>" +
    "<p>El rey, para recompensar y atraer a nobles, obispos y órdenes militares, les cede tierras y poderes. Se distingue entre:</p>" +
    "<ul><li><b>Señorío territorial</b>: el señor es propietario de la tierra y cobra rentas a los campesinos que la trabajan.</li>" +
    "<li><b>Señorío jurisdiccional</b>: el señor, además, ejerce justicia, cobra impuestos y nombra cargos en un territorio, en nombre del rey.</li>" +
    "<li><b>Señorío eclesiástico</b> (de la Iglesia) y de órdenes militares: igual, pero en manos de monasterios, obispos y órdenes.</li></ul>" +
    "<p>Los lazos entre nobles se basaban en el <b>vasallaje</b>: el vasallo jura fidelidad y ayuda militar al señor, y este le da protección y un <b>feudo</b> (tierra u otro beneficio). En Castilla, el vasallaje fue menos rígido que en Francia y muchos campesinos eran libres. En Cataluña, en cambio, los <b>campesinos de remensa</b> estaban atados a la tierra y tenían que pagar para poder irse y sufrían «malos usos» (abusos del señor), lo que explica las revueltas del siglo XV.</p>" +
    "<h5>Economía de los reinos cristianos</h5>" +
    "<ul><li><b>Agricultura</b> de secano (cereal, vid, olivo), con rendimientos bajos; <b>ganadería</b> lanar y trashumante. En 1273 Alfonso X crea el <b>Honrado Concejo de la Mesta</b>, la asociación de ganaderos con privilegios para mover sus rebaños por las cañadas. La lana merina se exportaba a Flandes.</li>" +
    "<li><b>Ciudades y comercio.</b> Aumenta la población urbana en los siglos XII–XIII: surgen burgueses y gremios. En Castilla destacan las ferias (Medina del Campo) y los puertos del Cantábrico (Burgos–Bilbao). En la Corona de Aragón, Barcelona y Valencia comercian con todo el Mediterráneo y crean el Consulado del Mar para resolver pleitos marítimos.</li>" +
    "<li><b>Cultura.</b> Universidades (Palencia, hacia 1212; Salamanca, 1218), románico y gótico, el Camino de Santiago, y la <b>Escuela de Traductores de Toledo</b>, donde trabajaron juntos cristianos, judíos y musulmanes y se tradujeron del árabe al latín y al castellano obras de ciencia y filosofía.</li></ul>" +
    ojo("«Estamento» no es lo mismo que «clase». La clase social depende de la riqueza y se puede cambiar; el estamento depende del nacimiento y de la ley. Un noble arruinado seguía siendo noble, y un burgués rico seguía siendo del estado llano.") +
    w("clasificar", "estamentos") });

  nuevas.push({ h: "7. Las Cortes y los modelos políticos: Castilla frente a Aragón", html:
    "<p>El poder de los reyes medievales no era absoluto: tenían que contar con nobles, clero y ciudades. La institución en la que se manifiesta esta colaboración son las <b>Cortes</b>: asambleas de representantes de los estamentos que el rey convoca para pedir dinero, escuchar quejas (<i>peticiones</i>) y, a veces, aprobar leyes. Las Cortes de León de 1188 (Alfonso IX) son las primeras de Europa en las que participan <b>representantes de las ciudades</b>: por eso las comentaremos como fuente (apartado 10).</p>" +
    tabla(["", "Corona de Castilla", "Corona de Aragón"], [
      ["Tipo de monarquía", "Más autoritaria: el rey tiene la última palabra", "<b>Pactista</b>: el rey pacta con cada reino y respeta sus fueros"],
      ["Territorios", "Un solo reino con un derecho cada vez más común (Partidas de Alfonso X, Ordenamiento de Alcalá de 1348)", "Confederación: Aragón, Cataluña, Valencia (y Mallorca, Sicilia, Cerdeña…), cada uno con sus Cortes y sus leyes"],
      ["Cortes", "Una por reino de la Corona; asisten los tres estamentos, pero se convoca sobre todo para votar impuestos; el rey tiene mucho margen", "Cortes separadas en Aragón (cuatro brazos), Cataluña y Valencia (tres); aprueban leyes con el rey y controlan los impuestos"],
      ["Control del rey", "Escaso: el rey nombra a sus oficiales, los corregidores (siglo XIV en adelante) controlan los concejos", "Justicia Mayor de Aragón, Diputación del General (la Generalitat, en Cataluña, desde 1359) y «privilegios»"],
      ["Privilegios clave", "Fueros locales de los concejos", "Privilegio General (1283) y Privilegios de la Unión (1287)"]
    ]) +
    "<p>En Aragón, el <b>Privilegio General</b> (1283), que Pedro III tuvo que conceder a nobles y ciudades para obtener su ayuda, aseguraba que el rey no podía juzgar ni encarcelar sin proceso y que debía convocar Cortes cada año. Los <b>Privilegios de la Unión</b> (1287), a Alfonso III, permitían a la nobleza unida levantarse en armas si el rey los incumplía. Pedro IV los abolió tras derrotar a los unionistas (Épila, 1348), pero mantuvo la mayor parte del pactismo. El <b>Justicia Mayor</b> era un juez que garantizaba que las leyes y los fueros se cumplían, incluso contra el rey.</p>" +
    "<p>En Castilla, la monarquía creció en poder. Alfonso X trató de unificar el derecho con el <i>Fuero Real</i> y las <i>Siete Partidas</i> (derecho romano); Alfonso XI promulgó el <b>Ordenamiento de Alcalá</b> (1348), que fija el orden de prelación de las leyes (leyes del rey primero, luego fueros, luego las Partidas). Los reyes se apoyaron en las ciudades contra la nobleza turbulenta, pero cuando las ciudades se resistían, el rey acabó dominando.</p>" +
    ojo("Pactismo no significa que Aragón fuera «más democrático»: las Cortes representaban solo a los privilegiados y a las élites urbanas. Significa que el rey estaba limitado por <b>pactos</b> con los estamentos. Castilla no carecía de Cortes: simplemente, el rey tenía más poder para evitar los pactos.") });

  nuevas.push({ h: "8. La crisis de los siglos XIV y XV", html:
    "<p>Tras los siglos de crecimiento (XI–XIII), Europa entra en el siglo XIV en una <b>crisis general</b> que en la Península se ve en tres dimensiones: demográfica, política y social.</p>" +
    "<h5>Causas y desarrollo</h5>" +
    "<ul><li><b>Crisis de subsistencia.</b> Malas cosechas y hambrunas debilitan a la población a comienzos del siglo XIV (cultivos agotados, clima más frío, límites de la agricultura medieval).</li>" +
    "<li><b>La peste negra (1348).</b> Llega por los puertos mediterráneos y causa una gran mortandad: murió una parte muy grande de la población (según las zonas, entre un cuarto y un tercio o más; las cifras son estimaciones). Faltan brazos, los salarios suben, los señores intentan que los campesinos no se marchen y suben las exigencias.</li>" +
    "<li><b>Tensiones sociales.</b> Revueltas campesinas (los remensas catalanes, los irmandiños gallegos en 1467–1469) y <b>pogromos contra los judíos</b> (1391, que empiezan en Sevilla y se extienden). Muchos judíos se convierten por la fuerza (conversos) y esto generará más desconfianza y, luego, la Inquisición.</li></ul>" +
    "<h5>La crisis política en Castilla</h5>" +
    "<p>Alfonso XI muere en 1350 de peste. Su hijo <b>Pedro I</b> (1350–1369) se enfrenta a los nobles y a su hermanastro <b>Enrique de Trastámara</b>, que lidera la revuelta. Es una <b>guerra civil</b> (1366–1369) con ingredientes internacionales: Francia apoya a Enrique y los ingleses a Pedro (la Guerra de los Cien Años). En 1369 Pedro I muere a manos de su hermano en <b>Montiel</b> y empieza la dinastía <b>Trastámara</b> con Enrique II. Para ganarse el apoyo de la nobleza, los Trastámara reparten mercedes y tierras: nace la «nobleza nueva» y se refuerza el poder señorial.</p>" +
    "<p>En el siglo XV la nobleza dominó a reyes débiles como Juan II (con el valido Álvaro de Luna) y Enrique IV (1454–1474). En 1465, en la «Farsa de Ávila», los nobles destituyeron simbólicamente a Enrique IV. Al morir este en <b>1474</b>, la sucesión enfrentó a su hija Juana y a su hermana <b>Isabel</b>, que fue proclamada reina en Segovia: el comienzo del tema siguiente (Reyes Católicos).</p>" +
    "<h5>La crisis en la Corona de Aragón</h5>" +
    "<p>Aquí, la crisis demográfica y comercial golpeó a Cataluña (la peste, la competencia de Génova y la caída de la banca). A comienzos del siglo XV, el rey Martín I «el Humano» muere en 1410 sin hijos y la Corona se queda sin heredero (apartado 9). Luego, la <b>guerra civil catalana</b> (1462–1472) enfrentó al rey Juan II con las instituciones catalanas. De esa guerra salió debilitada Cataluña y fortalecido el futuro Fernando el Católico.</p>" +
    ojo("Pedro I y Enrique II no son el mismo bando: Pedro I (llamado «el Cruel» por sus enemigos y «el Justiciero» por sus partidarios) es el rey legítimo; Enrique de Trastámara es el aspirante que gana en <b>Montiel (1369)</b> y funda una dinastía nueva.") +
    w("orden", "orden_crisis") });

  nuevas.push({ h: "9. La Corona de Aragón en el Mediterráneo y el Compromiso de Caspe (1412)", html:
    "<p>Al quedar cerrado el camino hacia el sur por Castilla (Tratado de Almizra, 1244), la Corona de Aragón se orientó hacia el <b>Mediterráneo</b>, con una combinación de intereses comerciales, dinásticos y militares:</p>" +
    tabla(["Fecha", "Rey", "Conquista o hecho"], [
      ["1229", "Jaime I", "Conquista de Mallorca"],
      ["1238", "Jaime I", "Conquista de Valencia"],
      ["1258", "Jaime I", "Tratado de Corbeil: renuncia a sus derechos en el sur de Francia (Occitania)"],
      ["1282", "Pedro III", "Sicilia (tras las Vísperas sicilianas, con la ayuda de los almogávares)"],
      ["1323", "Jaime II", "Conquista de Cerdeña (con el Papa como árbitro y la lucha con Pisa y Génova)"],
      ["1442", "Alfonso V", "Conquista de Nápoles; el rey vive allí y gobierna desde Italia"]
    ]) +
    "<p>Los <b>almogávares</b> eran guerreros de a pie, curtidos en la frontera, que fueron mercenarios. Con Roger de Flor se enrolaron al servicio de los bizantinos, y la «Compañía Catalana» fundó el ducado de Atenas (1311), al que después se sumó el de Neopatria. La expansión se explica por el <b>comercio</b>: Barcelona y Valencia necesitaban puertos y rutas (trigo de Sicilia, esclavos, especias) para competir con Génova y Venecia, y por los intereses dinásticos (matrimonios y herencias). Fue una expansión poco colonizadora: se pactaba con las élites locales y se respetaban sus instituciones, en coherencia con el pactismo.</p>" +
    "<h5>El Compromiso de Caspe (1412)</h5>" +
    "<p><b>Antecedentes.</b> Martín I «el Humano» muere en 1410 sin descendencia legítima superviviente y se abre un <b>interregno</b> de dos años con varios candidatos. Los principales: Jaime de Urgel (apoyado por el Principado de Cataluña y gran parte de la nobleza aragonesa) y el infante castellano Fernando de Antequera, nieto de Pedro IV de Aragón por vía materna.</p>" +
    "<p><b>La solución.</b> En 1412, nueve compromisarios (tres de Aragón, tres de Cataluña, tres de Valencia, entre los que destacó el predicador <b>San Vicente Ferrer</b>) se reunieron en Caspe y eligieron a <b>Fernando de Antequera</b>, de la dinastía Trastámara (Fernando I de Aragón, 1412–1416). Es un ejemplo de pactismo: el rey no se impuso por la fuerza, sino que fue elegido por representantes de sus reinos.</p>" +
    "<p><b>Consecuencias.</b> La dinastía Trastámara pasa a reinar también en Aragón. Su hijo <b>Alfonso V el Magnánimo</b> (1416–1458) conquistó Nápoles (1442) y puso el centro de gravedad de la Corona en Italia. Tras él, <b>Juan II</b> (su hermano) acabó heredando la corona y su hijo <b>Fernando</b> se casó en 1469 con Isabel de Castilla: dos ramas Trastámara se reunirán (Tema 3).</p>" +
    w("quiz", "quiz_aragon") });

  nuevas.push({ h: "10. Comentario de fuente resuelto: las Cortes de León de 1188", html:
    "<p>Los comentarios de texto de la PAU se corrigen con cinco pasos. Aquí tienes uno completo con un documento real de la época, <b>adaptado</b> (la lengua original es latín y la traducción varía: lo que importa es el contenido):</p>" +
    "<blockquote class='cita'>«Juro que no haré guerra ni paz ni tratado sin el consejo de los obispos, nobles y hombres buenos por cuyo consejo debo guiarme.» <br><small>Fragmento adaptado del juramento de Alfonso IX en las Cortes de León, 1188.</small></blockquote>" +
    "<ol><li><b>1. Clasificación.</b> Es una <b>fuente primaria, jurídico-política y pública</b>: un juramento del rey recogido en las actas de las Cortes. Autor: Alfonso IX, rey de León (1188–1230). Destinatarios: los nobles, el clero y los representantes de las ciudades reunidos en la curia plena. Finalidad: <b>limitar su poder y dar legitimidad a sus decisiones</b>.</li>" +
    "<li><b>2. Contexto.</b> León, 1188: un rey joven (Alfonso IX acababa de subir al trono, en el mismo año) que necesita el apoyo de la nobleza, el clero y las ciudades frente a su vecino Castilla. Es una época de crecimiento de las ciudades y de los concejos, y de reconquista hacia el Tajo. Las Cortes reúnen por primera vez en Europa a representantes de las ciudades junto a nobles y clero.</li>" +
    "<li><b>3. Ideas principales.</b> (a) El rey promete no tomar decisiones sobre la guerra y la paz sin consulta. (b) Los consejeros son los obispos, los nobles y los «hombres buenos» (los representantes de las ciudades). (c) El rey se somete a una consulta y, de alguna manera, a una regla que no es solo su voluntad.</li>" +
    "<li><b>4. Relación con el tema.</b> Es un ejemplo de los orígenes de las <b>Cortes</b>: el rey necesita a los estamentos para gobernar, aprobar impuestos y reclutar tropas para la Reconquista. Se relaciona con el pactismo aragonés (Privilegio General, 1283) y con la sociedad estamental: aparecen los tres estamentos. Pero no hay una ley que obligue al rey: es un compromiso político.</li>" +
    "<li><b>5. Conclusión.</b> Un documento clave porque muestra el nacimiento del parlamentarismo medieval en la Península, antes que en otras partes de Europa. Pero no hay que exagerarlo: no es una «democracia», solo se representa a los privilegiados y a las élites urbanas, y el rey sigue siendo la autoridad máxima.</li></ol>" +
    ojo("Errores típicos al comentar: (1) <b>parafrasear</b> el texto sin explicarlo; (2) no decir quién lo escribe y para qué; (3) llamar «democrático» a un documento que solo implica a los privilegiados; (4) confundir las Cortes de León (1188) con las castellanas o las aragonesas.") +
    "<p><b>Y si el texto es un mapa, una gráfica o una imagen:</b> di qué representa y de qué época es. En un mapa de la Reconquista, mira las fronteras y la fecha de la leyenda (Duero hacia 950, Tajo hacia 1085, Guadalquivir hacia 1250, solo Granada después). En una imagen de la Mezquita o de la Alhambra, nombra el estilo (arco de herradura, mocárabes) y relaciónalo con la etapa de Al-Ándalus.</p>" });

  nuevas.push({ h: "11. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>Preguntas típicas de este tema, con una respuesta modelo en forma de esquema. Orden de una respuesta de desarrollo: <b>introducción (qué y cuándo) → desarrollo por apartados → conclusión</b>.</p>" +
    ejemplo("Pregunta 1. Explica las etapas de Al-Ándalus", "Respuesta modelo:", [
      "<b>Introducción.</b> Al-Ándalus es el territorio peninsular bajo dominio musulmán entre 711 y 1492.",
      "<b>Desarrollo.</b> Emirato dependiente (711–756) → emirato independiente (756, Abderramán I) → califato de Córdoba (929, Abderramán III) → primeras taifas (1031) → almorávides (1086) → almohades (1172) → terceras taifas tras Las Navas (1212) → reino nazarí de Granada (1238–1492).",
      "<b>Conclusión.</b> Alternancia de unidad y fragmentación; el esplendor fue en el califato, y la fragmentación facilitó el avance cristiano."
    ]) +
    ejemplo("Pregunta 2. Modelos de repoblación en la Reconquista", "Respuesta modelo:", [
      "<b>Por qué.</b> Cada avance hacia el sur dejaba tierras que había que poblar y defender.",
      "<b>Modelos.</b> Presura (Duero, campesinos libres) → concejos y fueros (entre el Duero y el Tajo) → órdenes militares (La Mancha y Extremadura; Calatrava, Santiago, Alcántara) → repartimientos (Guadalquivir, Valencia; el siglo XIII).",
      "<b>Consecuencias.</b> Pequeña propiedad en el norte; latifundios en el sur y señoríos."
    ]) +
    ejemplo("Pregunta 3. Compara la Corona de Castilla y la Corona de Aragón", "Respuesta modelo:", [
      "<b>Castilla.</b> Monarquía más autoritaria; Cortes que sobre todo votan impuestos; Ordenamiento de Alcalá (1348).",
      "<b>Aragón.</b> Confederación pactista: cada reino con sus Cortes y sus leyes; Justicia Mayor; Privilegio General (1283).",
      "<b>Matiz y conclusión.</b> Dos formas de organizar el poder: la que acabó dominando fue la castellana, pero el pactismo dejó huella en las instituciones."
    ]) +
    ejemplo("Pregunta 4. La crisis del siglo XIV", "Respuesta modelo:", [
      "<b>Causas.</b> Hambrunas, peste negra (1348), tensiones sociales y rivalidad nobiliaria.",
      "<b>Hechos.</b> Pogromos de 1391, guerra civil castellana (Pedro I contra Enrique de Trastámara; Montiel, 1369) y crisis sucesoria en Aragón (Caspe, 1412).",
      "<b>Consecuencias.</b> Despoblación, revueltas, dinastía Trastámara en Castilla (1369) y Aragón (1412)."
    ]) +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que ver la nota que te pondrías.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz2") + w("orden", "orden_caspe") + w("quiz", "errores") + w("tarjetas", "tarjetas2") });

  B.parte.hesp2a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
