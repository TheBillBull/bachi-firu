/* ============================================================
   Física II · ampliaciones · Tema 11: Física de partículas
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t11b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t11.js: f2_hadrones, f2_reacciones, f2_interacciones, f2_beta, f2_aceleradores.
   Constantes (las de los exámenes de Madrid): c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C; h = 6,63·10⁻³⁴ J·s; mₑ = 9,1·10⁻³¹ kg;
   m_p = 1,67·10⁻²⁷ kg; G = 6,67·10⁻¹¹ N·m²/kg²; k = 9·10⁹ N·m²/C²; 1 eV = 1,6·10⁻¹⁹ J.

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Quarks y leptones: tres generaciones y cargas (±1/3, ±2/3, −1, 0) → sección 1 + tabla.
   2. Comprobar la carga de p (uud) y n (udd), y de mesones (π⁺ = ud̄) → sección 1 + f2_hadrones + problema 1.
   3. Bariones (qqq) y mesones (qq̄): qué son los hadrones y por qué los quarks no se ven sueltos → sección 1.
   4. Antipartículas: qué cambia (carga, B, L) y qué no (masa); aniquilación y creación de pares → sección 4.
   5. Las cuatro interacciones: mediador, alcance e intensidad relativa; quién siente cuál → sección 2 + f2_interacciones.
   6. Decidir si una reacción es posible (Q, B, L) y hallar la partícula que falta → sección 5 + f2_reacciones + problema 2.
   7. Desintegración β con quarks: d → u + W⁻, W⁻ → e⁻ + ν̄ₑ; por qué aparece el antineutrino → sección 6 + f2_beta.
   8. Bosón de Higgs (qué da y qué no da) y modelo estándar con sus límites → sección 3.
   9. Aceleradores y E = mc²: energía del haz, γ, masa que se puede crear; radio y campo B → sección 7 + f2_aceleradores + problema 3.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t11/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Quarks y leptones
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Velocidad de la luz, <i>c</i>", "3·10<sup>8</sup> m/s"],
      ["Carga elemental, <i>e</i>", "1,6·10<sup>−19</sup> C"],
      ["Constante de Planck, <i>h</i>", "6,63·10<sup>−34</sup> J·s"],
      ["Masa del electrón, <i>m</i><sub>e</sub> · del protón, <i>m</i><sub>p</sub>", "9,1·10<sup>−31</sup> kg · 1,67·10<sup>−27</sup> kg"],
      ["Constante de gravitación, <i>G</i> · de Coulomb, <i>k</i>", "6,67·10<sup>−11</sup> N·m²/kg² · 9·10<sup>9</sup> N·m²/C²"],
      ["Electronvoltio y sus múltiplos", "1 eV = 1,6·10<sup>−19</sup> J; 1 MeV = 1,6·10<sup>−13</sup> J; 1 GeV = 1,6·10<sup>−10</sup> J; 1 TeV = 1,6·10<sup>−7</sup> J"]
    ], "q3t") +
    "<p>La masa en reposo de una partícula se da casi siempre en <b>MeV/<i>c</i>²</b> o <b>GeV/<i>c</i>²</b> (es la energía <i>mc</i>² dividida entre <i>c</i>², tema 8). Con estas constantes, <i>m</i><sub>e</sub><i>c</i>² = 0,512 MeV y <i>m</i><sub>p</sub><i>c</i>² = 939 MeV (los libros dan 0,511 y 938,3 por usar constantes con más cifras).</p>" +
    "<h5>Qué es «elemental»</h5>" +
    "<p>Una partícula es <b>elemental</b> si, hasta donde sabemos, no está hecha de otras más pequeñas. Del átomo se pasó al núcleo, del núcleo a protones y neutrones, y de estos a los <b>quarks</b>. El modelo estándar dice que la materia ordinaria se construye con solo dos familias de partículas elementales con espín ½ (los <b>fermiones</b>): los <b>quarks</b>, que sienten la interacción fuerte, y los <b>leptones</b>, que no. Hay seis de cada tipo, ordenados en <b>tres generaciones</b>: cada una repite la anterior, pero con partículas más pesadas.</p>" +
    tabla(["", "1.ª generación", "2.ª generación", "3.ª generación", "Carga (en <i>e</i>)"], [
      ["<b>Quarks</b>", "up (u)", "charm (c)", "top (t)", "+2/3"],
      ["", "down (d)", "strange (s)", "bottom (b)", "−1/3"],
      ["<b>Leptones</b>", "electrón (e⁻)", "muón (μ⁻)", "tau (τ⁻)", "−1"],
      ["", "neutrino electrónico (ν<sub>e</sub>)", "neutrino muónico (ν<sub>μ</sub>)", "neutrino tauónico (ν<sub>τ</sub>)", "0"]
    ], "q3t") +
    "<p>Trucos para no perderse: <b>en cada generación hay un quark de carga +2/3 y otro de −1/3</b>; en cada generación hay un leptón con carga −1 y su neutrino sin carga. Por eso la carga de los quarks sale en <b>tercios</b> y la de los leptones en enteros. Las masas crecen de generación en generación (u ≈ 2 MeV/<i>c</i>², d ≈ 5; c ≈ 1,3 GeV/<i>c</i>², s ≈ 0,1; t ≈ 173 GeV/<i>c</i>², b ≈ 4,2; e = 0,511 MeV/<i>c</i>², μ = 105,7 MeV/<i>c</i>², τ = 1777 MeV/<i>c</i>²).</p>" +
    "<p><b>¿Por qué solo vemos la primera generación?</b> Porque las partículas de la 2.ª y 3.ª son pesadas e <b>inestables</b>: se desintegran en una fracción de segundo hasta acabar en las más ligeras. El muón, por ejemplo, vive 2,2 µs y se convierte en electrón y dos neutrinos. Toda la materia estable que nos rodea —tú, el aire, las estrellas— está hecha de quarks <b>u</b> y <b>d</b> y de electrones (más neutrinos, que apenas interaccionan).</p>" +
    "<h5>Hadrones: bariones y mesones</h5>" +
    "<p>Los quarks no existen sueltos: se agrupan en partículas compuestas llamadas <b>hadrones</b>, que son las que sienten la interacción fuerte. Hay dos familias:</p>" +
    tabla(["", "Bariones", "Mesones"], [
      ["Composición", "tres quarks (qqq)", "un quark y un antiquark (q q̄)"],
      ["Número bariónico <i>B</i>", "+1 (tres quarks de 1/3 cada uno)", "0 (1/3 − 1/3)"],
      ["Ejemplos", "protón (uud), neutrón (udd), Λ (uds), Σ⁺ (uus)", "pión π⁺ (u d̄), pión π⁻ (d ū), kaón K⁺ (u s̄)"]
    ], "q3t") +
    "<p><b>Cómo se comprueba la carga</b> (lo que más se pregunta): se suman las cargas de los quarks, y la de un antiquark es la contraria.</p>" +
    "<div class='formula-wrap'><div class='formula'>protón (uud): &nbsp; +<sup>2</sup>⁄<sub>3</sub> + <sup>2</sup>⁄<sub>3</sub> − <sup>1</sup>⁄<sub>3</sub> = +1 &nbsp;&nbsp;|&nbsp;&nbsp; neutrón (udd): &nbsp; +<sup>2</sup>⁄<sub>3</sub> − <sup>1</sup>⁄<sub>3</sub> − <sup>1</sup>⁄<sub>3</sub> = 0 &nbsp;&nbsp;|&nbsp;&nbsp; π⁺ (u d̄): &nbsp; +<sup>2</sup>⁄<sub>3</sub> + <sup>1</sup>⁄<sub>3</sub> = +1</div></div>" +
    "<p>Fíjate: <b>los quarks tienen carga fraccionaria, pero todo hadrón tiene carga entera</b>. Es un buen filtro: una combinación como u u d̄ daría 2/3 + 2/3 + 1/3 = 5/3, que no corresponde a ninguna partícula observada.</p>" +
    "<p>Para jugar con esto, usa el constructor: elige quarks o antiquarks y comprueba carga, número bariónico y el nombre de la partícula.</p>" +
    w("f2_hadrones") +
    "<h5>¿Por qué no se ve un quark suelto? Confinamiento y color</h5>" +
    "<p>Cada quark lleva una «carga» de la interacción fuerte llamada <b>color</b> (rojo, verde o azul; nada que ver con los colores de la luz). Los hadrones son siempre <b>«blancos»</b>: tres colores distintos (barión) o un color y su anticolor (mesón). La interacción fuerte crece con la distancia, como una goma elástica: si intentas separar dos quarks, la energía almacenada aumenta hasta que <b>sale más barata la creación de un par quark-antiquark</b> que seguir estirando. El resultado no es un quark libre, sino <b>dos hadrones</b>. Es el <b>confinamiento</b>, y en el LHC se ve como chorros («jets») de hadrones.</p>" +
    ojo("<b>Dato que sorprende:</b> los tres quarks de un protón suman unos 9 MeV/<i>c</i>², pero el protón pesa 938 MeV/<i>c</i>². <b>Casi toda la masa del protón es la energía de los gluones y del movimiento de los quarks</b> (<i>E</i> = <i>mc</i>²). Tu masa viene sobre todo de la interacción fuerte, no del bosón de Higgs.")
  );

  // ---------------------------------------------------------------- 2. Las cuatro interacciones
  secciones[1] = env(
    "<h5>Cómo «transmite» una partícula una fuerza</h5>" +
    "<p>En el modelo estándar, dos partículas interaccionan <b>intercambiando una tercera</b>: el <b>bosón mediador</b> (partícula de espín entero). Imagina dos patinadores sobre hielo que se lanzan una pelota: cada lanzamiento los empuja. Cuanto más <b>masivo</b> es el mediador, menos lejos puede viajar (necesita «pedir prestada» más energía y la devuelve enseguida), así que <b>la fuerza tiene menos alcance</b>. Por eso, con mediadores sin masa (fotón, gluón) esperaríamos alcance infinito; la fuerte se «corta» a 10⁻¹⁵ m por el confinamiento, no por la masa del gluón.</p>" +
    tabla(["Interacción", "Mediador", "Alcance", "Intensidad relativa*", "Actúa sobre", "Ejemplo"], [
      ["<b>Fuerte</b>", "gluón (8 tipos, masa 0)", "≈ 10⁻¹⁵ m", "1", "quarks (carga de color)", "une los quarks en el protón; el residuo une los nucleones en el núcleo"],
      ["<b>Electromagnética</b>", "fotón (masa 0)", "infinito", "≈ 10⁻²", "partículas con carga eléctrica", "átomos, moléculas, luz, electricidad"],
      ["<b>Débil</b>", "W⁺, W⁻ (80,4 GeV/<i>c</i>²) y Z⁰ (91,2 GeV/<i>c</i>²)", "≈ 10⁻¹⁸ m", "≈ 10⁻⁶", "todos los quarks y leptones, incluidos los neutrinos", "desintegración β, fusión en el Sol"],
      ["<b>Gravitatoria</b>", "gravitón (hipotético, no detectado)", "infinito", "≈ 10⁻³⁸", "todo lo que tiene masa o energía", "órbitas, mareas, galaxias"]
    ], "q3t") +
    "<p>*Entre dos protones muy próximos, tomando la fuerte como 1. Son <b>órdenes de magnitud</b>: según el libro verás 10⁻³⁶, 10⁻³⁸ o 10⁻³⁹ para la gravedad; lo que se pide es la jerarquía <b>fuerte &gt; electromagnética &gt; débil &gt; gravitatoria</b>.</p>" +
    "<p>Explora la tabla: elige una interacción y una partícula y comprueba si esa partícula la siente (y por qué).</p>" +
    w("f2_interacciones") +
    "<h5>Cosas que conviene tener claras</h5>" +
    "<ul><li><b>La gravedad parece la más importante</b> porque a gran escala la carga eléctrica se compensa (los cuerpos son neutros) y la masa siempre suma. Entre dos protones, en cambio, la repulsión eléctrica es <i>k</i>e²/(<i>G</i>m<sub>p</sub>²) = <b>1,2·10³⁶</b> veces mayor que la atracción gravitatoria: <b>en física de partículas la gravedad se ignora</b>. Se calcula en el problema 3 del final.</li>" +
    "<li><b>Los neutrinos solo sienten la interacción débil</b> (y la gravedad): no tienen carga eléctrica ni color. Por eso son tan escurridizos: cada segundo, unos 6·10¹⁰ neutrinos del Sol atraviesan cada centímetro cuadrado de tu piel y casi ninguno interacciona.</li>" +
    "<li><b>El fotón no tiene carga eléctrica</b>: es mediador, pero él mismo no siente la fuerza electromagnética (dos rayos de luz se cruzan sin desviarse). El gluón sí lleva color, y por eso los gluones interaccionan entre sí.</li>" +
    "<li><b>La interacción débil es la única que cambia el «sabor»</b> de un quark (u ⇄ d, c ⇄ s…). Los bosones W± tienen carga eléctrica; el Z⁰ no. Es la responsable de la desintegración β (sección 6) y de que el Sol brille.</li>" +
    "<li><b>Unificación:</b> a energías altísimas, la electromagnética y la débil son la misma interacción <b>electrodébil</b> (Glashow, Salam y Weinberg, Nobel 1979). Unificar también la fuerte y la gravedad es un problema abierto.</li></ul>" +
    ojo("<b>Error típico:</b> «la fuerza nuclear fuerte actúa sobre los electrones». No: los leptones <b>no tienen color</b> y no la sienten. Y cuidado con el matiz de la teoría original: los <b>gluones</b> actúan entre los <i>quarks</i>; entre un protón y un neutrón del núcleo actúa un <i>residuo</i> de esa fuerza (por eso la fuerza nuclear de los núcleos, tema 10, tiene un alcance tan corto).")
  );

  // ---------------------------------------------------------------- 3. Modelo estándar y Higgs
  secciones[2] = env(
    "<h5>El «inventario» del modelo estándar</h5>" +
    tabla(["Tipo", "Partículas", "Espín"], [
      ["Materia (fermiones)", "6 quarks + 6 leptones (y sus antipartículas)", "½"],
      ["Mediadores (bosones de gauge)", "fotón, 8 gluones, W⁺, W⁻, Z⁰", "1"],
      ["Bosón de Higgs", "H⁰ (m ≈ 125 GeV/<i>c</i>²)", "0"]
    ], "q3t") +
    "<p>Con esas 17 «piezas» distintas (sin contar antipartículas ni los tres colores) el modelo explica prácticamente todo lo que se ha medido en laboratorios y aceleradores, con una precisión de muchas cifras decimales.</p>" +
    "<h5>El bosón de Higgs: de dónde viene la masa de las partículas elementales</h5>" +
    "<p>Si las teorías de las interacciones débil y electromagnética se escriben con partículas sin masa, todo cuadra… pero los W y Z <b>sí tienen masa</b>, y mucha (casi 100 veces la del protón). En 1964 Peter Higgs, François Englert, Robert Brout y otros propusieron que todo el espacio está lleno de un <b>campo de Higgs</b>: las partículas que «sienten» ese campo ganan masa, como si se movieran en una especie de melaza; <b>cuanto más intensa es la interacción con el campo, más masa</b>. El fotón y el gluón no lo sienten y no tienen masa. Si el campo existe, tiene que tener su propia partícula, el <b>bosón de Higgs</b>: una vibración del campo, como el fotón es una vibración del campo electromagnético.</p>" +
    "<p>Se buscó durante casi 50 años. El <b>4 de julio de 2012</b>, los experimentos <b>ATLAS</b> y <b>CMS</b> del LHC anunciaron una partícula nueva de unos <b>125 GeV/<i>c</i>²</b> (unas 133 veces la masa del protón) con las propiedades esperadas. Englert y Higgs recibieron el Nobel en 2013.</p>" +
    ojo("<b>Qué hace y qué no hace el Higgs:</b> da masa a las partículas <b>elementales</b> (W, Z, quarks, electrón…). <b>No</b> explica la mayor parte de la masa de la materia ordinaria, que viene de la energía de la interacción fuerte dentro de protones y neutrones. Y no es «la partícula de Dios»: es un nombre periodístico.") +
    "<h5>Lo que el modelo estándar no explica</h5>" +
    "<ul><li><b>La gravedad</b> no está incluida (no hay una teoría cuántica de la gravedad confirmada).</li>" +
    "<li><b>La materia oscura y la energía oscura</b>: la materia que describe el modelo estándar es solo un ≈ 5 % del contenido del universo (≈ 27 % materia oscura y ≈ 68 % energía oscura).</li>" +
    "<li><b>Las masas de los neutrinos</b>: son minúsculas (menos de 1 eV/<i>c</i>²) pero no nulas, y los neutrinos «oscilan» de un tipo a otro, lo que el modelo original no preveía.</li>" +
    "<li><b>Materia y antimateria</b>: se crearon en cantidades iguales y hoy casi todo es materia. ¿Qué rompió la simetría?</li></ul>"
  );

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "4. Antipartículas y antimateria", html: env(
    "<p>En 1928, Paul Dirac unió la mecánica cuántica con la relatividad y su ecuación daba <b>una solución de más</b>: para cada partícula tenía que existir otra con <b>la misma masa pero la carga contraria</b>. En 1932, Carl Anderson fotografió en la radiación cósmica el <b>positrón</b> (e⁺), la antipartícula del electrón. Después llegaron el antiprotón (1955) y el antineutrón (1956); en 1995 el CERN fabricó los primeros átomos de antihidrógeno.</p>" +
    tabla(["Partícula", "Antipartícula", "Qué cambia", "Qué no cambia"], [
      ["electrón e⁻", "positrón e⁺", "carga (−1 → +1) y número leptónico (+1 → −1)", "masa 0,511 MeV/<i>c</i>², espín, vida media"],
      ["protón p (uud)", "antiprotón p̄ (ū ū d̄)", "carga (+1 → −1) y número bariónico (+1 → −1)", "masa, espín"],
      ["neutrón n (udd)", "antineutrón n̄ (ū d̄ d̄)", "número bariónico (+1 → −1) y los quarks por sus antiquarks (¡aunque sea neutro, no es el mismo!)", "masa, carga 0"],
      ["neutrino ν<sub>e</sub>", "antineutrino ν̄<sub>e</sub>", "número leptónico (+1 → −1)", "carga 0, masa casi nula"],
      ["fotón γ", "el propio fotón", "—", "no tiene carga ni números cuánticos que cambiar"]
    ], "q3t") +
    "<p><b>Aniquilación.</b> Cuando una partícula se encuentra con su antipartícula, <b>desaparecen y toda su masa se transforma en energía</b>: e⁻ + e⁺ → γ + γ. Si parten casi en reposo, la energía total es 2<i>m</i><sub>e</sub><i>c</i>² = 1,64·10⁻¹³ J = 1,02 MeV, y se reparte en <b>dos fotones de 0,511 MeV que salen en sentidos opuestos</b> (si salieran en un solo sentido no se conservaría el momento lineal; y uno solo no puede llevarse el momento cero). Es la base de la <b>tomografía PET</b>: se inyecta un trazador que emite positrones, cada uno se aniquila con un electrón del cuerpo y los dos fotones opuestos de 0,511 MeV delatan el punto exacto donde ocurrió.</p>" +
    "<p><b>Creación de pares.</b> El proceso inverso también ocurre: un fotón con energía de al menos 2<i>m</i><sub>e</sub><i>c</i>² = 1,02 MeV, al pasar cerca de un núcleo (que absorbe parte del momento), puede convertirse en un par e⁻ + e⁺. En los aceleradores, la energía cinética de dos protones que chocan se convierte, también por <i>E</i> = <i>mc</i>², en partículas nuevas.</p>" +
    ojo("<b>Antimateria no es «materia con energía negativa» ni una fuente de energía:</b> es materia ordinaria con signos opuestos en sus números cuánticos. Costó muchísima energía fabricarla, y la que se recupera al aniquilarla es, como mucho, la misma. No se usa como combustible; sí en medicina (PET).")
  ) });

  nuevas.push({ h: "5. Leyes de conservación: ¿es posible esta reacción?", html: env(
    "<p>En una reacción o desintegración entre partículas hay cantidades que <b>valen lo mismo antes que después</b>. Con las del temario de bachillerato se decide si una reacción puede ocurrir:</p>" +
    "<ul><li><b>Carga eléctrica Q</b> (en unidades de <i>e</i>). Siempre se conserva.</li>" +
    "<li><b>Número bariónico B</b>: +1 para bariones (protón, neutrón…), −1 para antibariones, 0 para mesones, leptones y fotones. Equivale a contar los quarks con 1/3 y los antiquarks con −1/3.</li>" +
    "<li><b>Número leptónico L</b>: +1 para el electrón, el muón y sus neutrinos; −1 para sus antipartículas; 0 para el resto. En el modelo estándar se conserva <b>por familias</b>: <i>L</i><sub>e</sub> (electrón y su neutrino) y <i>L</i><sub>μ</sub> (muón y su neutrino) por separado.</li>" +
    "<li>Además, claro, la <b>energía</b> total y el <b>momento lineal</b>: la masa en reposo de lo que se crea no puede ser mayor que la energía de que se dispone (<i>E</i> = <i>mc</i>²).</li></ul>" +
    tabla(["Partícula", "Q", "B", "<i>L</i><sub>e</sub>", "<i>L</i><sub>μ</sub>"], [
      ["e⁻ · e⁺", "−1 · +1", "0", "+1 · −1", "0"],
      ["ν<sub>e</sub> · ν̄<sub>e</sub>", "0", "0", "+1 · −1", "0"],
      ["μ⁻ · μ⁺", "−1 · +1", "0", "0", "+1 · −1"],
      ["ν<sub>μ</sub> · ν̄<sub>μ</sub>", "0", "0", "0", "+1 · −1"],
      ["p · p̄", "+1 · −1", "+1 · −1", "0", "0"],
      ["n · n̄", "0", "+1 · −1", "0", "0"],
      ["γ · π⁰", "0", "0", "0", "0"],
      ["π⁺ · π⁻", "+1 · −1", "0", "0", "0"]
    ], "q3t") +
    "<p><b>Método (cuatro pasos).</b> 1) Escribe la tabla de Q, B y L de cada partícula. 2) Suma cada magnitud en el miembro de la izquierda. 3) Suma cada magnitud en el miembro de la derecha. 4) Si las cuatro coinciden, <b>permitida</b>; si una falla, <b>prohibida</b>, y di cuál. Para hallar una partícula que falta, <b>resta</b>: lo que falta a la derecha es lo que el primer miembro tiene de más.</p>" +
    "<p>Prueba con las reacciones de ejemplo y con las tuyas propias.</p>" +
    w("f2_reacciones") +
    ojo("<b>Tres fallos típicos.</b> 1) Olvidar el signo del antineutrino (L = −1): n → p + e⁻ + ν̄ₑ cuadra porque 0 = 0 + 1 − 1. 2) Decir que «se conserva B» solo porque hay el mismo <i>número de partículas</i>: B depende de qué partículas son, y un antiprotón cuenta −1. 3) Creer que cumplir Q, B y L garantiza que ocurra: p → n + e⁺ + ν<sub>e</sub> cuadra en las tres, pero un protón libre no puede desintegrarse porque el neutrón pesa <b>más</b> que él (no hay energía).") +
    "<p><i>Nota sobre L.</i> Algunos libros usan un solo número leptónico total. Los ejercicios de este tema están escogidos para que ambas convenciones den la misma respuesta; la reacción μ⁻ → e⁻ + γ es la excepción que se discute en el simulador (cumple <i>L</i> total pero rompe cada familia, y nunca se ha observado). En 1998 se descubrió que los neutrinos oscilan entre familias, así que las <i>L</i> por familias no son exactas, pero el total sí parece conservarse.</p>"
  ) });

  nuevas.push({ h: "6. La desintegración β explicada con quarks", html: env(
    "<p>En el tema 10 viste que, en la <b>desintegración β⁻</b>, un neutrón del núcleo se convierte en un protón y emite un electrón y un antineutrino: n → p + e⁻ + ν̄<sub>e</sub>. Con quarks, la explicación es una sola frase: <b>un quark d del neutrón se transforma en un quark u</b>, y el neutrón (udd) pasa a protón (uud). El «motor» es la interacción débil, y el mediador es el bosón W:</p>" +
    "<div class='formula-wrap'><div class='formula'>d (−<sup>1</sup>⁄<sub>3</sub>) &nbsp;⟶&nbsp; u (+<sup>2</sup>⁄<sub>3</sub>) + W⁻ (−1) &nbsp;&nbsp;y luego&nbsp;&nbsp; W⁻ ⟶ e⁻ + ν̄<sub>e</sub></div></div>" +
    "<ul><li><b>Carga:</b> −1/3 = +2/3 + (−1). El W⁻ «se lleva» la carga que sobra. Después se desintegra en e⁻ (−1) y ν̄ₑ (0).</li>" +
    "<li><b>Número bariónico:</b> los otros dos quarks no se tocan; B = 1 antes y después.</li>" +
    "<li><b>Número leptónico:</b> antes no hay leptones (L = 0); después, e⁻ (+1) y ν̄ₑ (−1): total 0. <b>El antineutrino «paga» el electrón</b>: por eso tiene que aparecer.</li></ul>" +
    "<p>La <b>β⁺</b> es la inversa: u → d + W⁺, con W⁺ → e⁺ + ν<sub>e</sub>. Un protón (uud) se convierte en neutrón (udd). Esto <b>solo ocurre dentro de núcleos</b>, que aportan la energía que falta: un protón libre pesa menos que un neutrón y no puede desintegrarse.</p>" +
    "<p>Recorre el esquema paso a paso en el simulador y mira cómo cuadran carga, B y L en cada etapa.</p>" +
    w("f2_beta") +
    ojo("<b>Por qué se postuló el neutrino:</b> en 1930 Pauli vio que, si en la β solo salía un electrón, la energía y el momento no cuadraban (el electrón salía con energías distintas cada vez). Propuso una partícula neutra y casi indetectable que se lleva lo que falta. Se detectó en 1956. Es un buen ejemplo de cómo una ley de conservación <b>predice</b> una partícula.")
  ) });

  nuevas.push({ h: "7. Aceleradores de partículas y E = mc²", html: env(
    "<p>Para estudiar lo muy pequeño hace falta mucha energía, por dos razones: <b>(1)</b> para «ver» distancias diminutas se necesitan partículas de longitud de onda corta (λ = <i>h</i>/<i>p</i>, tema 9: cuanto más momento, menor λ); <b>(2)</b> para <b>crear</b> partículas pesadas hay que aportar al menos su energía en reposo, <i>E</i> = <i>mc</i>². El <b>LHC</b> (Gran Colisionador de Hadrones, CERN, cerca de Ginebra) es el mayor acelerador del mundo.</p>" +
    "<ul><li><b>Es un anillo de 27 km</b> a unos 100 m bajo tierra, con dos tubos por los que circulan <b>paquetes de protones en sentidos opuestos</b>.</li>" +
    "<li><b>Campos eléctricos aceleran, campos magnéticos curvan.</b> En cada vuelta, cavidades de radiofrecuencia dan energía a los protones (fuerza <i>qE</i>); electroimanes <b>superconductores</b> (a 1,9 K, unos −271 °C, con campos de más de 8 T) los obligan a seguir el anillo (fuerza <i>qvB</i>, tema 5).</li>" +
    "<li><b>Cada haz</b> llegó a 6,5 TeV en 2015–2018; al chocar frontalmente, la energía de colisión es de 13 TeV (13·10¹² eV = 2,1·10⁻⁶ J). Cada protón tiene γ ≈ 6900 y va a 0,99999999 <i>c</i>: <b>solo 3 m/s por debajo de la luz</b>.</li>" +
    "<li><b>Detectores</b> (ATLAS, CMS, ALICE, LHCb) rodean los puntos de choque y registran las trazas de lo que sale: la curvatura de cada traza en un campo magnético da el momento y el signo de la carga (<i>p</i> = <i>qBr</i>).</li></ul>" +
    "<p><b>El radio y el campo.</b> Un protón de carga <i>e</i> y momento <i>p</i> en un campo <i>B</i> perpendicular describe una circunferencia de radio <i>r</i> = <i>p</i>/(<i>eB</i>). Si <i>E</i> ≫ <i>mc</i>², entonces <i>p</i> ≈ <i>E</i>/<i>c</i>, y queda <i>r</i> ≈ <i>E</i>/(<i>ecB</i>). Con <i>E</i> = 6,5 TeV y <i>r</i> = 2804 m (radio de curvatura de los imanes) sale <i>B</i> ≈ 7,7 T: por eso hacen falta imanes tan potentes.</p>" +
    "<p><b>Qué se puede crear.</b> Si dos haces de energía <i>E</i> chocan de frente, la energía disponible es √<i>s</i> = 2<i>E</i> y la masa máxima que cabe es √<i>s</i>/<i>c</i>². Para el Higgs (125 GeV/<i>c</i>² = 2,2·10⁻²⁵ kg) sobra: con 13 TeV caben unas 100 masas de Higgs. Pero la mayor parte se pierde porque un protón es un puñado de quarks y gluones que se reparten la energía: hacen falta <b>miles de millones de choques</b> para ver unos pocos Higgs.</p>" +
    w("f2_aceleradores") +
    "<p>Otros aceleradores: el <b>ciclotrón</b> (hospitales, para fabricar isótopos para PET), los <b>sincrotrones</b> de electrones para producir luz de rayos X, y el <b>acelerador lineal</b> para radioterapia. Todos usan el mismo principio: campo eléctrico que acelera + campo magnético que curva o enfoca.</p>"
  ) });

  nuevas.push({ h: "8. Problema PAU 1: hadrones y carga", html: env(
    ejemplo("Problema 1 · el pión π⁺", "El pión positivo (π⁺) es un mesón formado por un quark up y un antiquark down (u d̄). Datos: carga del quark u = +2/3 <i>e</i>; carga del quark d = −1/3 <i>e</i>. a) Calcula la carga del π⁺ y su número bariónico. b) ¿Qué composición tiene su antipartícula, el π⁻? c) Un compañero propone un «barión» uud̄: ¿puede existir?", [
      "<b>a) Carga.</b> El antiquark tiene la carga contraria al quark: d̄ → +1/3. Q(π⁺) = +2/3 + 1/3 = <b>+1 <i>e</i></b> = +1,6·10⁻¹⁹ C.",
      "<b>Número bariónico.</b> Cada quark vale +1/3 y cada antiquark −1/3: B = 1/3 − 1/3 = <b>0</b> (como todo mesón).",
      "<b>b) Antipartícula.</b> Se sustituye cada quark por su antiquark: π⁻ = ū d (antiquark up + quark down). Q = −2/3 − 1/3 = −1 <i>e</i>, B = 0. Misma masa que el π⁺, carga contraria.",
      "<b>c) uud̄.</b> Tres constituyentes no forman un barión (un barión necesita tres <i>quarks</i>, qqq) ni un mesón (q q̄). Además, Q = 2/3 + 2/3 + 1/3 = 5/3 <i>e</i>, no entero: <b>ninguna partícula observada</b> tiene esa carga. No puede existir como hadrón.",
      "<b>Interpretación:</b> con quarks de carga fraccionaria, solo las combinaciones qqq, q̄q̄q̄ y q q̄ dan carga entera."
    ]) +
    "<p><b>Truco para la PAU:</b> escribe las cargas en <b>tercios</b> (u = +2, d = −1) y suma enteros; al final divides entre 3. Se evitan los errores con fracciones.</p>"
  ) });

  nuevas.push({ h: "9. Problema PAU 2: ¿posible o prohibida? La partícula que falta", html: env(
    ejemplo("Problema 2 · conservación en reacciones", "Considera las reacciones: (A) p + p̄ → γ + γ; (B) n → p + e⁻; (C) p + e⁻ → n + X. a) Razona si (A) y (B) son posibles. b) En (C), identifica X. Datos: Q, B y L de cada partícula de la tabla de la sección 5.", [
      "<b>(A)</b> p + p̄ → γ + γ. Izquierda: Q = +1 − 1 = 0; B = +1 − 1 = 0; L = 0. Derecha: Q = 0; B = 0; L = 0. <b>Se conserva todo: posible</b> (aniquilación).",
      "<b>(B)</b> n → p + e⁻. Izquierda: Q = 0; B = 1; <i>L</i><sub>e</sub> = 0. Derecha: Q = +1 − 1 = 0 ✔; B = 1 ✔; <i>L</i><sub>e</sub> = 0 + 1 = +1 ✘. <b>Prohibida</b>: no se conserva el número leptónico. Falta una partícula con <i>L</i><sub>e</sub> = −1, sin carga y sin B: el <b>antineutrino electrónico</b> ν̄<sub>e</sub> (la reacción buena es n → p + e⁻ + ν̄<sub>e</sub>).",
      "<b>(C)</b> p + e⁻ → n + X. Izquierda: Q = +1 − 1 = 0; B = 1; <i>L</i><sub>e</sub> = 0 + 1 = 1. Derecha: n tiene Q = 0, B = 1, <i>L</i><sub>e</sub> = 0. Por tanto X debe tener Q = 0 − 0 = 0, B = 1 − 1 = 0 y <i>L</i><sub>e</sub> = 1 − 0 = +1.",
      "Neutra, sin número bariónico y con <i>L</i><sub>e</sub> = +1: <b>X = neutrino electrónico ν<sub>e</sub></b>. Es la captura electrónica.",
      "<b>Interpretación:</b> las leyes de conservación no solo prohíben; también <b>predicen</b> la partícula que falta."
    ])
  ) });

  nuevas.push({ h: "10. Problema PAU 3: energía en reposo, aniquilación y radio del LHC", html: env(
    ejemplo("Problema 3 · e⁻ + e⁺ y el LHC", "a) Un electrón y un positrón, prácticamente en reposo, se aniquilan en dos fotones. Calcula la energía de cada fotón en MeV y su longitud de onda. b) Un protón del LHC tiene una energía de 6,5 TeV. Calcula su factor γ y el campo magnético necesario para que describa una circunferencia de radio 2804 m. c) Compara la fuerza eléctrica y la gravitatoria entre dos protones. Datos: <i>m</i><sub>e</sub> = 9,1·10⁻³¹ kg; <i>m</i><sub>p</sub> = 1,67·10⁻²⁷ kg; <i>c</i> = 3·10⁸ m/s; <i>e</i> = 1,6·10⁻¹⁹ C; <i>h</i> = 6,63·10⁻³⁴ J·s; <i>k</i> = 9·10⁹ N·m²/C²; <i>G</i> = 6,67·10⁻¹¹ N·m²/kg².", [
      "<b>a)</b> Energía total antes: 2<i>m</i><sub>e</sub><i>c</i>² = 2·9,1·10⁻³¹·(3·10⁸)² = 1,638·10⁻¹³ J. Con dos fotones iguales (momento total cero): <i>E</i><sub>γ</sub> = 8,19·10⁻¹⁴ J = 8,19·10⁻¹⁴ / 1,6·10⁻¹³ = <b>0,512 MeV</b>.",
      "Longitud de onda: λ = <i>hc</i>/<i>E</i> = 6,63·10⁻³⁴·3·10⁸ / 8,19·10⁻¹⁴ = <b>2,43·10⁻¹² m</b> (rayos γ).",
      "<b>b)</b> <i>m</i><sub>p</sub><i>c</i>² = 1,67·10⁻²⁷·9·10¹⁶ = 1,503·10⁻¹⁰ J. <i>E</i> = 6,5·10¹²·1,6·10⁻¹⁹ = 1,04·10⁻⁶ J. γ = <i>E</i>/(<i>m</i>p<i>c</i>²) = 1,04·10⁻⁶ / 1,503·10⁻¹⁰ = <b>6,9·10³</b>.",
      "Como γ ≫ 1, <i>p</i> ≈ <i>E</i>/<i>c</i> = 1,04·10⁻⁶ / 3·10⁸ = 3,47·10⁻¹⁵ kg·m/s. Fuerza magnética = fuerza centrípeta: <i>evB</i> = <i>pv</i>/<i>r</i> ⇒ <i>B</i> = <i>p</i>/(<i>er</i>) = 3,47·10⁻¹⁵ / (1,6·10⁻¹⁹·2804) = <b>7,7 T</b>.",
      "<b>c)</b> <i>F</i><sub>e</sub>/<i>F</i><sub>g</sub> = <i>ke</i>² / (<i>G</i><i>m</i><sub>p</sub>²) = 9·10⁹·(1,6·10⁻¹⁹)² / (6,67·10⁻¹¹·(1,67·10⁻²⁷)²) = 2,304·10⁻²⁸ / 1,860·10⁻⁶⁴ = <b>1,24·10³⁶</b> (la distancia se cancela).",
      "<b>Interpretación:</b> la masa del electrón se convierte en dos fotones de rayos γ; los protones del LHC van tan cerca de <i>c</i> que su γ es enorme; y entre partículas la gravedad es despreciable frente a la eléctrica."
    ])
  ) });

  nuevas.push({ h: "11. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid el tema suele aparecer como <b>cuestión teórica corta</b> (de 1 a 1,5 puntos) y, a veces, con un cálculo sencillo de energía <i>E</i> = <i>mc</i>² o de carga:</p>" +
    "<ul><li><b>Composición de partículas</b>: «el protón está formado por quarks uud; calcula su carga» o «¿qué quarks forman el π⁻?».</li>" +
    "<li><b>Interacciones</b>: «cita las cuatro interacciones, sus mediadores y ordénalas por intensidad»; «¿cuál actúa sobre los neutrinos?»; «¿por qué la gravedad no se tiene en cuenta en física de partículas?».</li>" +
    "<li><b>Reacciones</b>: «razona si es posible la reacción… ¿qué magnitud no se conserva?» o «identifica la partícula X».</li>" +
    "<li><b>Desintegración β</b> con quarks y el papel del antineutrino.</li>" +
    "<li><b>Higgs y LHC</b>: «¿qué papel tiene el bosón de Higgs?», «¿para qué se aceleran las partículas hasta tan alta energía?».</li></ul>" +
    ojo("<b>Plantilla para «razone»:</b> 1) enuncia la ley o la fórmula (carga = suma de las cargas de los quarks; conservación de Q, B, L; <i>E</i> = <i>mc</i>²); 2) aplícala con los números (la tabla de balance si es una reacción); 3) concluye con una frase y, si procede, con las unidades. Tres líneas bien dichas valen más que una página.") +
    "<p>Practica con las siguientes actividades: un test de diez preguntas, otro de «¿qué falla aquí?» con errores de examen y tarjetas con lo esencial.</p>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")
  ) });

  B.parte.fis11a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
