/* ============================================================
   Física II · ampliaciones · Tema 12: Historia del universo
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t12b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t12.js: f2_hubble, f2_cronologia, f2_estrellas, f2_agujero.
   Constantes que se declaran en el tema: c = 3·10⁸ m/s; G = 6,67·10⁻¹¹ N·m²/kg²; h = 6,63·10⁻³⁴ J·s; e = 1,6·10⁻¹⁹ C;
   k_B = 1,38·10⁻²³ J/K; b (Wien) = 2,898·10⁻³ m·K; 1 Mpc = 3,09·10²² m; 1 año = 3,15·10⁷ s; H₀ = 70 km/s/Mpc;
   M☉ = 1,99·10³⁰ kg; M⊕ = 5,97·10²⁴ kg; L☉ = 3,8·10²⁶ W; 1 u = 931,5 MeV/c².

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Ley de Hubble-Lemaître v = H₀·d: unidades (km/s/Mpc) y por qué no hay «centro» → sección 1 + f2_hubble + problema 1.
   2. Edad del universo ≈ 1/H₀ y cambio de unidades (Mpc→m, s→años); tensión de Hubble → sección 1 + problema 1.
   3. Corrimiento al rojo z = (λ_obs − λ_emi)/λ_emi, Doppler y expansión del espacio (enlaza con temas 5 y 6) → sección 2.
   4. Fondo cósmico de microondas: T ≈ 2,7 K, λ_máx por Wien (tema 9), por qué es de microondas → sección 2 + problema 2.
   5. Evidencias del Big Bang (expansión, CMB, H y He) y qué NO explican → sección 2.
   6. Cronología: qué ocurre cuándo (Planck, inflación, quarks→hadrones, nucleosíntesis, recombinación) → sección 4 + f2_cronologia.
   7. Interacciones que se separan al enfriarse (T ↔ E = k_B·T; enlaza con el tema 11) → sección 5.
   8. Nucleosíntesis primordial (75 % H, 25 % He) y recombinación a 3000 K, no a 13,6 eV → sección 6.
   9. Materia y energía oscuras (5, 27, 68 %): qué pruebas hay y por qué «oscura» → sección 3.
   10. Vida de las estrellas, fusión hasta el hierro y curva B/A (enlaza con el tema 10) → sección 7 + f2_estrellas.
   11. Agujeros negros (R_s = 2GM/c²) y ondas gravitacionales (LIGO 2015) → sección 8 + f2_agujero + problema 3.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t12/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Big Bang y expansión
  secciones[0] = env(
    "<h5>Las constantes de este tema</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Velocidad de la luz, <i>c</i>", "3·10<sup>8</sup> m/s"],
      ["Constante de gravitación, <i>G</i>", "6,67·10<sup>−11</sup> N·m²/kg²"],
      ["Constante de Planck, <i>h</i> · carga elemental, <i>e</i>", "6,63·10<sup>−34</sup> J·s · 1,6·10<sup>−19</sup> C"],
      ["Constante de Boltzmann, <i>k</i><sub>B</sub>", "1,38·10<sup>−23</sup> J/K (así, 1 eV ↔ 11 600 K)"],
      ["Constante de Wien, <i>b</i>", "2,898·10<sup>−3</sup> m·K"],
      ["Constante de Hubble que usaremos, <i>H</i><sub>0</sub>", "70 km/s/Mpc (los libros dan entre 67 y 73)"],
      ["1 megapársec (Mpc) · 1 año", "3,09·10<sup>22</sup> m (≈ 3,26 millones de años luz) · 3,15·10<sup>7</sup> s"],
      ["Masa del Sol · de la Tierra · luminosidad del Sol", "1,99·10<sup>30</sup> kg · 5,97·10<sup>24</sup> kg · 3,8·10<sup>26</sup> W"]
    ], "q3t") +
    "<p>Este tema es el más <b>descriptivo</b> de Física: casi todo se pregunta con «razone» o «explique». Los cálculos que caen son pocos y sencillos (Hubble, Wien, Schwarzschild, <i>E</i> = <i>mc</i>²), pero hay que dominar bien los <b>órdenes de magnitud</b> y las <b>unidades</b>.</p>" +
    "<h5>El universo se expande: la ley de Hubble-Lemaître</h5>" +
    "<p>En 1929 Edwin Hubble (con datos anteriores de Georges Lemaître, que ya lo había deducido en 1927 desde la relatividad general) midió la distancia y la velocidad de muchas galaxias y encontró algo asombroso: <b>casi todas se alejan de nosotros, y cuanto más lejos están, más deprisa se alejan</b>. La relación es lineal:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>v</i> = <i>H</i><sub>0</sub> · <i>d</i></div></div>" +
    "<p>donde <i>v</i> es la velocidad de recesión, <i>d</i> la distancia y <i>H</i><sub>0</sub> la <b>constante de Hubble-Lemaître</b>. Su unidad habitual es <b>km/s por megapársec</b>: con <i>H</i><sub>0</sub> = 70 km/s/Mpc, una galaxia a 1 Mpc se aleja a 70 km/s, una a 100 Mpc a 7000 km/s y una a 1000 Mpc a 70 000 km/s. En unidades del SI, <i>H</i><sub>0</sub> = 7·10⁴ m/s / 3,09·10²² m = 2,27·10⁻¹⁸ s⁻¹: <b>una frecuencia muy pequeña</b>, es decir, el inverso de un tiempo enorme.</p>" +
    "<h5>¿Alrededor de quién se expande? De nadie</h5>" +
    "<p>Que todas las galaxias se alejen <b>de nosotros</b> no nos coloca en el centro. Imagina un bizcocho con pasas que crece en el horno: desde <i>cualquier</i> pasa, todas las demás se alejan, y las más lejanas lo hacen más deprisa (hay más masa de bizcocho estirándose entre medias). Lo que crece es <b>el espacio entre las galaxias</b>, no las galaxias (que las mantiene unidas la gravedad). El Big Bang <b>no fue una explosión en un punto de un espacio vacío</b>: fue el comienzo de la expansión del propio espacio, en todos sus puntos a la vez.</p>" +
    "<h5>La edad del universo: 1/<i>H</i><sub>0</sub></h5>" +
    "<p>Si las galaxias se alejaran a velocidad constante, la que hoy está a <i>d</i> con velocidad <i>v</i> = <i>H</i><sub>0</sub><i>d</i> habría partido de nuestro lado hace un tiempo <i>t</i> = <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>, <b>igual para todas</b>. Es una estimación de la edad: 1/<i>H</i><sub>0</sub> = 3,09·10²² m / 7·10⁴ m/s = 4,41·10¹⁷ s = <b>1,40·10¹⁰ años</b> (14 000 millones de años), muy cerca de los 13 800 millones de años de los modelos precisos. Esa coincidencia es una buena señal; que no sea exacta se debe a que la expansión no ha sido a velocidad constante (frenó por la gravedad y ahora se acelera).</p>" +
    ojo("<b>Unidades: el error clásico.</b> Para calcular 1/<i>H</i><sub>0</sub> hay que poner los megapársecs en kilómetros (o los km en Mpc) para que se «simplifiquen»: 1 Mpc = 3,09·10¹⁹ km. Si dejas km/s/Mpc y haces 1/70 obtienes «0,0143 Mpc·s/km», que no es un tiempo.") +
    "<h5>La «tensión de Hubble»</h5>" +
    "<p>El valor de <i>H</i><sub>0</sub> <b>no está cerrado</b>: midiendo la radiación de fondo con el satélite Planck y suponiendo el modelo estándar sale <b>≈ 67 km/s/Mpc</b>; midiendo distancias a galaxias cercanas con cefeidas y supernovas sale <b>≈ 73 km/s/Mpc</b>. Cada método dice tener errores pequeños y no coinciden: es la <b>tensión de Hubble</b>, y es uno de los problemas abiertos de la cosmología (¿errores en las medidas o física nueva?). Con 67 la edad 1/<i>H</i><sub>0</sub> sale de 14 600 millones de años y con 73 de 13 400. Por eso en la PAU te darán <i>H</i><sub>0</sub> en el enunciado: <b>usa el que te den</b>.</p>" +
    "<p>Calcula con la calculadora: cambia la distancia y la <i>H</i><sub>0</sub> y mira cómo cambian <i>v</i>, el corrimiento al rojo <i>z</i> (de la sección siguiente) y la edad 1/<i>H</i><sub>0</sub>.</p>" +
    w("f2_hubble")
  );

  // ---------------------------------------------------------------- 2. Evidencias
  secciones[1] = env(
    "<h5>Corrimiento al rojo: Doppler y expansión del espacio</h5>" +
    "<p>En el tema 5 viste el efecto Doppler: si la fuente se aleja, la onda llega con mayor longitud de onda. Con la luz pasa lo mismo: la luz de una galaxia que se aleja llega <b>desplazada hacia el rojo</b>. Se mide con el <b>corrimiento al rojo</b> <i>z</i>:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>z</i> = (λ<sub>obs</sub> − λ<sub>emi</sub>) / λ<sub>emi</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; λ<sub>obs</sub> = λ<sub>emi</sub>·(1 + <i>z</i>)</div></div>" +
    "<p>Se sabe cuál es λ<sub>emi</sub> porque cada elemento tiene sus <b>líneas espectrales</b> (tema 9): por ejemplo, la línea Hα del hidrógeno está en el laboratorio en 656 nm. Si en una galaxia aparece en 689 nm, <i>z</i> = 33/656 = 0,050. Para velocidades pequeñas frente a <i>c</i>, <b><i>z</i> ≈ <i>v</i>/<i>c</i></b>; si <i>v</i> se acerca a <i>c</i> hay que usar el Doppler relativista, <i>z</i> = √[(1 + β)/(1 − β)] − 1 con β = <i>v</i>/<i>c</i> (tema 8). Combinando las dos ideas: <b><i>v</i> ≈ <i>c</i>·<i>z</i> = <i>H</i><sub>0</sub>·<i>d</i></b>, de donde <i>d</i> = <i>cz</i>/<i>H</i><sub>0</sub>. Así se mide la distancia de las galaxias lejanas: ¡con un espectro!</p>" +
    ojo("<b>Matiz importante (nivel alto).</b> En rigor, el corrimiento al rojo cosmológico <b>no es un Doppler</b> clásico: la galaxia casi no se mueve por el espacio, sino que <b>el espacio se estira mientras la luz viaja</b> y estira con él la longitud de onda: 1 + <i>z</i> = (tamaño del universo hoy)/(tamaño cuando se emitió). Para <i>z</i> pequeños el resultado coincide con el Doppler; para <i>z</i> grandes no. Si un enunciado te dice «aplica el efecto Doppler», hazlo; si te pregunta qué causa el corrimiento, di que es la expansión del espacio.") +
    "<p>Compara con lo que ya sabes de tema 6: el corrimiento al rojo es un fenómeno ondulatorio general (cambia λ y la frecuencia <i>f</i> = <i>c</i>/λ), no una absorción de colores. Y no hay rojo «de verdad»: una galaxia con <i>z</i> = 2 emite luz azul-ultravioleta que llegará como infrarrojo.</p>" +
    "<h5>Las tres evidencias del Big Bang</h5>" +
    tabla(["Evidencia", "Qué se observa", "Qué dice del pasado"], [
      ["<b>1. La expansión</b>", "Todas las galaxias lejanas se alejan, con <i>v</i> = <i>H</i><sub>0</sub><i>d</i> (corrimiento al rojo)", "Si hoy se alejan, ayer estaban más juntas: hubo un origen caliente y denso hace ≈ 13 800 millones de años"],
      ["<b>2. El fondo cósmico de microondas</b>", "Radiación que llega de todas las direcciones con espectro de cuerpo negro a <b>2,725 K</b>, igual en todos los sitios salvo diferencias de una parte entre 10⁵", "Es la luz liberada en la recombinación (380 000 años), enfriada por la expansión"],
      ["<b>3. Abundancia de elementos ligeros</b>", "≈ 75 % de H y ≈ 25 % de He en masa, con trazas de D y Li, en las nubes de gas más antiguas", "Coincide con lo que predice la nucleosíntesis primordial de los primeros minutos"]
    ], "q3t") +
    "<h5>El fondo cósmico de microondas</h5>" +
    "<p>Durante los primeros 380 000 años el universo fue un plasma opaco: los fotones chocaban sin parar con los electrones libres. Al enfriarse hasta ≈ 3000 K se formaron átomos neutros y <b>los fotones quedaron libres</b>: fue el «primer destello» del universo. Desde entonces esa luz viaja y la expansión ha estirado su longitud de onda en un factor ≈ 1100 (por eso <i>z</i> ≈ 1100): hoy llega como <b>radiación de cuerpo negro de 2,725 K</b>. Fue predicha en 1948 (Gamow, Alpher y Herman) y descubierta por casualidad en 1964–65 por Penzias y Wilson, que buscaban la causa de un «ruido» molesto en una antena y recibieron el Nobel en 1978.</p>" +
    "<p><b>¿Por qué microondas?</b> Con la <b>ley de Wien</b> (tema 9), λ<sub>máx</sub> · <i>T</i> = <i>b</i>: λ<sub>máx</sub> = 2,898·10⁻³ / 2,725 = <b>1,06·10⁻³ m ≈ 1 mm</b>, justo en la banda de las microondas. A 3000 K, en la recombinación, λ<sub>máx</sub> = 966 nm (infrarrojo cercano), 1100 veces menos: el factor de estiramiento. La energía de un fotón típico del fondo es <i>hc</i>/λ ≈ 1,9·10⁻²² J ≈ 1,2 meV, millones de veces menor que la de un fotón visible. Cada centímetro cúbico del espacio contiene ≈ 400 de estos fotones.</p>" +
    ojo("<b>La temperatura del fondo sube al mirar atrás.</b> Si el universo era 1 + <i>z</i> veces más pequeño, la radiación estaba 1 + <i>z</i> veces más caliente: <i>T</i> = 2,725·(1 + <i>z</i>) K. Para <i>z</i> = 1100: 2,725·1101 ≈ 3000 K, justo la temperatura de la recombinación. No es casualidad: es la misma historia.") +
    "<h5>Qué <i>no</i> explican (y las críticas típicas)</h5>" +
    "<ul><li><b>«El Big Bang fue una explosión»</b>: no; fue una expansión del espacio, en todas partes a la vez, desde un estado muy denso y caliente. No hay «centro» ni «fuera».</li>" +
    "<li><b>«El modelo dice cómo empezó todo»</b>: no. Describe bien la evolución <i>desde</i> una fracción de segundo; el instante «cero» (singularidad) está fuera del alcance de la física actual.</li>" +
    "<li><b>«Las galaxias van más rápido que la luz»</b>: las muy lejanas tienen velocidad de recesión superior a <i>c</i>, pero no se mueven por el espacio: el espacio entre ellas se estira. La relatividad especial limita el movimiento <i>a través</i> del espacio.</li></ul>"
  );

  // ---------------------------------------------------------------- 3. Evolución y futuro
  secciones[2] = env(
    "<h5>De qué está hecho el universo: materia oscura y energía oscura</h5>" +
    "<p>Hoy sabemos que la materia «normal» (la que forma las estrellas, el gas, tú y yo, descrita por el modelo estándar del tema 11) es solo un <b>≈ 5 %</b> del contenido del universo. El resto es de naturaleza desconocida:</p>" +
    tabla(["Componente", "Porcentaje", "Qué se sabe", "Pruebas"], [
      ["Materia ordinaria (bariónica)", "≈ 5 %", "Átomos: casi todo H y He; las estrellas son solo un 0,5 %", "Se ve y se mide"],
      ["<b>Materia oscura</b>", "≈ 27 %", "Atrae por gravedad, pero no emite ni absorbe luz", "Curvas de rotación de galaxias, lentes gravitacionales, cúmulos, fondo de microondas"],
      ["<b>Energía oscura</b>", "≈ 68 %", "Hace que la expansión se <b>acelere</b>; su densidad se mantiene casi constante al expandirse", "Supernovas lejanas (1998; Nobel 2011) y fondo de microondas"]
    ], "q3t") +
    "<p><b>La prueba de la materia oscura que más cae</b> (enlaza con los temas 1 y 2): en una galaxia, las estrellas del borde giran con velocidad orbital <i>v</i> = √(<i>GM</i>/<i>r</i>) (tema 2), así que si casi toda la masa estuviera en el centro luminoso, <i>v</i> debería <b>disminuir</b> al alejarse. Se observa que <b>se mantiene casi constante</b>: hay mucha más masa de la que se ve, repartida en un halo que no emite luz. Otra prueba: la luz de galaxias lejanas se curva más de lo que corresponde a la masa visible de los cúmulos que atraviesa.</p>" +
    ojo("<b>«Oscura» no es «negra».</b> La materia oscura no es gas frío ni agujeros negros normales: es algo que <b>no interacciona con la luz</b> (ni electromagnéticamente) y solo se nota por su gravedad. Y la energía oscura no es materia oscura: una <b>atrae</b> (frena la expansión) y la otra <b>repele</b> (la acelera).") +
    "<h5>El futuro</h5>" +
    "<p>Con la energía oscura dominando, el escenario más probable es una <b>expansión acelerada para siempre</b>: las galaxias lejanas se alejarán tanto que dejarán de ser visibles; las estrellas se irán apagando (dentro de ≈ 10¹⁴ años) y el universo se hará frío, oscuro y vacío. Alternativas teóricas, hoy poco probables según los datos: un «Big Crunch» (si la gravedad acabara frenando y revirtiendo la expansión) o un «Big Rip» (si la energía oscura creciera). Lo que es seguro es que depende de la <b>naturaleza de la energía oscura</b>, que se sigue investigando.</p>"
  );

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "4. Cronología del universo", html: env(
    "<p>Para ordenar la historia del universo conviene usar una escala <b>logarítmica</b>: pasan 10⁻⁴³ s del primer instante al último segundo antes de la nucleosíntesis, pero 4·10¹⁷ s hasta hoy. En cada etapa mandan procesos distintos y a un <b>enfriamiento</b> casi continuo: al expandirse, la temperatura baja (≈ ∝ 1/√<i>t</i> mientras domina la radiación) y la energía típica de las partículas, <i>k</i><sub>B</sub><i>T</i>, deja de ser suficiente para ciertos procesos.</p>" +
    tabla(["Cuándo", "Temperatura", "Qué pasa"], [
      ["&lt; 10⁻⁴³ s (era de Planck)", "&gt; 10³² K", "Límite de la física actual: no hay teoría cuántica de la gravedad."],
      ["10⁻³⁶ – 10⁻³² s", "≈ 10²⁸ K", "<b>Inflación</b>: expansión brutal (≥ 10²⁶ veces)."],
      ["10⁻¹² s", "≈ 10¹⁵ K", "Se separan la electromagnética y la débil (Higgs). Cuatro interacciones."],
      ["10⁻⁵ s", "≈ 10¹² K", "<b>Quarks → hadrones</b>: se forman protones y neutrones."],
      ["1 s – 3 min", "10¹⁰ – 10⁹ K", "<b>Nucleosíntesis primordial</b>: núcleos de H, D, He y Li."],
      ["380 000 años (1,2·10¹³ s)", "≈ 3000 K", "<b>Recombinación</b>: átomos neutros; la luz se libera (fondo de microondas)."],
      ["≈ 100–200 millones de años", "≈ 50 K", "Edades oscuras terminan: <b>primeras estrellas</b> y galaxias."],
      ["≈ 9000 millones de años", "≈ 4 K", "Nacen el Sol y el sistema solar (hace 4600 millones de años)."],
      ["13 800 millones de años (4,35·10¹⁷ s)", "2,725 K", "Hoy: galaxias, vida y expansión acelerada por la energía oscura."]
    ], "q3t") +
    "<p>Recorre la línea del tiempo con el deslizador: te dice en qué era estás, la temperatura aproximada, la energía típica de las partículas y cuántas de las cuatro interacciones ya están separadas.</p>" +
    w("f2_cronologia") +
    ojo("<b>Tres precauciones.</b> (1) Las cifras de las primeras fracciones de segundo son <b>hipótesis</b> (inflación, gran unificación): no se han podido comprobar en el laboratorio. (2) Hay desfases entre libros (10⁻³⁶ o 10⁻³⁵ s…): importa el orden y la idea, no la cifra exacta; en la PAU puntúa el <b>orden correcto</b> de los hitos. (3) «Hace 13 800 millones de años» es la <b>edad del universo</b>, no el tamaño ni la distancia a nada: el universo observable mide ≈ 46 000 millones de años luz de radio, mayor que 13 800, precisamente porque el espacio se ha estirado mientras la luz viajaba.")
  ) });

  nuevas.push({ h: "5. Las interacciones se van separando", html: env(
    "<p>En el tema 11 viste que hay cuatro interacciones con intensidades muy distintas. En el universo primitivo, con energías enormes, <b>no eran distintas</b>: eran aspectos de una sola fuerza. Al enfriarse el universo cada una se fue «congelando» y separando de las demás, igual que el agua líquida homogénea forma, al enfriarse, hielo con estructura propia (una <b>transición de fase</b>).</p>" +
    "<p>La temperatura y la energía se relacionan con la constante de Boltzmann: <b><i>E</i> ≈ <i>k</i><sub>B</sub><i>T</i></b>. Para pasar de kelvin a eV: <i>T</i> = 10¹⁰ K ⇒ <i>E</i> = 1,38·10⁻²³·10¹⁰ = 1,38·10⁻¹³ J = 0,86 MeV. A la inversa, 100 GeV = 1,6·10⁻⁸ J ⇒ <i>T</i> = <i>E</i>/<i>k</i><sub>B</sub> = 1,2·10¹⁵ K. Un acelerador como el LHC (tema 11) logra choques equivalentes a las energías de hace 10⁻¹² s: por eso se llama «máquina del tiempo» a un acelerador.</p>" +
    tabla(["Cuándo (t)", "Energía", "Qué se separa", "Quedan unidas"], [
      ["&lt; 10⁻⁴³ s", "&gt; 10¹⁹ GeV", "—", "Las cuatro (hipótesis)"],
      ["≈ 10⁻⁴³ s", "≈ 10¹⁹ GeV", "<b>Gravedad</b>", "Fuerte + débil + electromagnética (gran unificación)"],
      ["≈ 10⁻³⁶ s", "≈ 10¹⁶ GeV", "<b>Fuerte</b>", "Débil + electromagnética = electrodébil"],
      ["≈ 10⁻¹² s", "≈ 100 GeV", "<b>Débil</b> y <b>electromagnética</b> (mecanismo de Higgs)", "—"],
      ["≈ 10⁻⁵ s", "≈ 150 MeV", "No es una interacción nueva: los quarks quedan <b>confinados</b> en hadrones por la fuerte", "—"]
    ], "q3t") +
    "<p>La separación electrodébil es la única confirmada en el laboratorio: en 1983 el CERN descubrió los bosones W y Z (≈ 80 y 91 GeV/<i>c</i>²) y el Higgs (2012) completa la historia. La <b>gran unificación</b> y la unificación con la gravedad siguen siendo hipótesis. El orden de separación a recordar para la PAU es: <b>gravedad → fuerte → (débil y electromagnética)</b>.</p>" +
    ojo("<b>Ojo con la confusión de siempre:</b> «las cuatro fuerzas estaban unificadas» no significa que fueran iguales ahora; significa que a esas energías no se distinguen. Hoy son tan distintas (la gravitatoria es 10³⁶ veces más débil que la eléctrica entre dos protones, tema 11) porque los mediadores W y Z tienen masa y la fuerte se confina.")
  ) });

  nuevas.push({ h: "6. Nucleosíntesis primordial y recombinación", html: env(
    "<h5>Los primeros núcleos (1 s – 3 min)</h5>" +
    "<p>Cuando el universo tenía menos de 1 s había protones y neutrones en equilibrio. Como el neutrón es un poco más pesado que el protón (tema 11), al enfriarse había <b>más protones que neutrones</b>: cuando comenzó la formación de núcleos, la proporción era ≈ <b>1 neutrón por cada 7 protones</b> (los neutrones libres también se desintegran, n → p + e⁻ + ν̄ₑ, con vida media de ≈ 15 min, tema 10). Al bajar a ≈ 10⁹ K, los neutrones se unen a protones y forman deuterio y, finalmente, helio-4; casi todos los neutrones acaban dentro de núcleos de helio.</p>" +
    "<p><b>Cuenta clave:</b> con 2 neutrones por cada 14 protones, los 2 neutrones se unen con 2 protones y forman 1 núcleo de He-4 (4 nucleones). Quedan 12 protones libres, es decir, núcleos de H. Masa total ∝ 16 nucleones, de los cuales 4 están en helio: fracción de masa de helio = 4/16 = <b>25 %</b>, y el 75 % restante es hidrógeno. ¡Y es lo que se observa!, con trazas de deuterio y litio. No hay elementos más pesados porque no existen núcleos estables de masa 5 ni 8, que bloquean el camino, y cuando se podría seguir ya hace demasiado frío y el universo se ha expandido demasiado (la densidad es baja).</p>" +
    "<p>Todo lo que hay en la Tierra de carbono, oxígeno, hierro… <b>no</b> viene del Big Bang: lo fabricaron las estrellas (sección 7).</p>" +
    "<h5>La recombinación (380 000 años)</h5>" +
    "<p>Tras la nucleosíntesis el universo es un plasma de núcleos (p y He), electrones y fotones. Mientras haya electrones libres, los fotones chocan con ellos y no pueden viajar lejos: <b>opaco</b>. Cuando la temperatura baja a ≈ 3000 K, los electrones se unen a los núcleos formando <b>átomos neutros</b> (se llama «recombinación», aunque es la primera vez que se combinan) y la luz, sin nada con qué chocar, queda libre: el universo se vuelve <b>transparente</b>. Esa luz es la que llega hoy como fondo de microondas (<i>z</i> ≈ 1100).</p>" +
    ojo("<b>¿Por qué a 3000 K y no a 13,6 eV?</b> La energía de ionización del hidrógeno es 13,6 eV, que equivale a <i>T</i> ≈ 1,6·10⁵ K. Pero hay <b>mil millones de fotones por cada átomo</b>, y basta con que una pequeña fracción de la cola de alta energía de los fotones pueda ionizar para impedir los átomos; por eso hay que enfriar hasta ≈ 3000 K. En la PAU basta con saber que ocurre a ≈ 3000 K, 380 000 años.")
  ) });

  nuevas.push({ h: "7. Las estrellas: nacimiento, vida y nucleosíntesis estelar", html: env(
    "<p>Las nubes de gas (casi todo H y He) se contraen por gravedad (tema 2); al contraerse se calientan. Cuando el núcleo alcanza ≈ 10⁷ K, los protones vencen la repulsión eléctrica (tema 3) y empieza la <b>fusión nuclear</b> (tema 10): nace una estrella. Mientras dure el combustible, la <b>presión</b> de la fusión equilibra la gravedad y la estrella es estable: es la <b>secuencia principal</b>, donde pasa el 90 % de su vida.</p>" +
    "<h5>La fusión del hidrógeno</h5>" +
    "<p>En el Sol se fusionan 4 protones en un núcleo de helio (cadena protón-protón): 4 ¹H → ⁴He + 2 e⁺ + 2 νₑ + energía. Con masas atómicas: 4·1,0073 u − 4,0015 u = 0,0277 u, y 0,0277 u · 931,5 MeV/u = <b>25,8 MeV</b> por reacción (≈ 0,7 % de la masa se convierte en energía). El Sol tiene una luminosidad de 3,8·10²⁶ W, así que cada segundo convierte en energía <i>m</i> = <i>L</i>/<i>c</i>² = 3,8·10²⁶/9·10¹⁶ = <b>4,2·10⁹ kg</b> (¡4 millones de toneladas por segundo!) y fusiona ≈ 9·10³⁷ núcleos de helio. Aun así, el Sol dura ≈ 10 000 millones de años porque su masa es enorme (2·10³⁰ kg).</p>" +
    "<h5>Cuanto más masiva, menos vive</h5>" +
    "<p>Una estrella más masiva tiene más combustible, pero lo gasta mucho más deprisa: su luminosidad crece como <i>L</i> ∝ <i>M</i>³ʼ⁵ y su vida como <i>t</i> ≈ <i>M</i>/<i>L</i>, es decir, <b><i>t</i> ≈ 10¹⁰ años · (<i>M</i>/<i>M</i><sub>☉</sub>)<sup>−2,5</sup></b> (modelo sencillo, válido como orden de magnitud). Una estrella 10 veces más masiva que el Sol vive ≈ 30 millones de años; una de 0,2 <i>M</i><sub>☉</sub> (enana roja), billones de años.</p>" +
    "<h5>Cómo termina</h5>" +
    tabla(["Masa inicial", "Fusión", "Final"], [
      ["&lt; 0,08 <i>M</i><sub>☉</sub>", "No llega a fusionar H", "Enana marrón"],
      ["0,08 – 8 <i>M</i><sub>☉</sub> (el Sol)", "H → He y, al final, He → C y O", "Gigante roja → nebulosa planetaria + <b>enana blanca</b>"],
      ["8 – 25 <i>M</i><sub>☉</sub>", "Sigue: C, Ne, O, Si… hasta el <b>hierro</b>", "<b>Supernova</b> + <b>estrella de neutrones</b>"],
      ["&gt; 25 <i>M</i><sub>☉</sub> (aprox.)", "Igual, muy deprisa", "Supernova + <b>agujero negro</b>"]
    ], "q3t") +
    "<h5>¿Por qué se detiene en el hierro?</h5>" +
    "<p>Recuerda la <b>curva de energía de enlace por nucleón</b> del tema 10: sube desde el hidrógeno hasta un máximo en el <b>hierro-56 (≈ 8,8 MeV por nucleón)</b> y baja lentamente después. Fusionar núcleos más ligeros que el hierro <b>libera</b> energía (la masa del producto es menor, tema 8); fusionar hierro <b>consume</b> energía. Cuando el núcleo de una estrella masiva se llena de hierro ya no puede producir energía que sostenga la presión, y se hunde en menos de un segundo: el rebote es la <b>supernova</b>. En ella y en la <b>fusión de estrellas de neutrones</b> se fabrican, con muchos neutrones, los elementos más pesados que el hierro (oro, plata, uranio).</p>" +
    ojo("<b>Somos polvo de estrellas.</b> El hidrógeno de tu cuerpo viene del Big Bang; el carbono, el oxígeno, el calcio y el hierro, de estrellas que vivieron y murieron antes del Sol y esparcieron esos elementos al explotar. Es el sentido físico de la frase de Carl Sagan: «somos material estelar».") +
    "<p>Mueve la masa y mira la vida, la luminosidad y el final de la estrella:</p>" +
    w("f2_estrellas")
  ) });

  nuevas.push({ h: "8. Agujeros negros y ondas gravitacionales", html: env(
    "<h5>Agujeros negros</h5>" +
    "<p>Un <b>agujero negro</b> es una región del espacio donde la gravedad es tan intensa que <b>ni la luz puede escapar</b>. Se forma cuando una masa <i>M</i> se comprime dentro de su <b>radio de Schwarzschild</b>:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>R</i><sub>s</sub> = 2<i>GM</i> / <i>c</i>²</div></div>" +
    "<p>Se deduce igualando la velocidad de escape del tema 2, <i>v</i><sub>esc</sub> = √(2<i>GM</i>/<i>R</i>), con <i>c</i> (el cálculo exacto lo da la relatividad general, pero el resultado coincide). Para el Sol, <i>R</i><sub>s</sub> = 2·6,67·10⁻¹¹·1,99·10³⁰/(9·10¹⁶) ≈ <b>2,95 km</b>; para la Tierra, <b>8,8 mm</b> (¡una canica!). La superficie esférica de radio <i>R</i><sub>s</sub> se llama <b>horizonte de sucesos</b>: lo que lo cruza no vuelve. En el centro, la relatividad general predice una <b>singularidad</b> (densidad enorme) que no sabemos describir.</p>" +
    "<p><b>Tipos:</b> de <b>masa estelar</b> (5–100 <i>M</i><sub>☉</sub>), restos de estrellas muy masivas; <b>supermasivos</b> (10⁶–10¹⁰ <i>M</i><sub>☉</sub>) en el centro de casi todas las galaxias: el de la Vía Láctea (Sgr A*) tiene 4·10⁶ <i>M</i><sub>☉</sub> y <i>R</i><sub>s</sub> ≈ 1,2·10¹⁰ m. En 2019 se obtuvo la primera «imagen» de la sombra de uno (M87*, de 6,5·10⁹ <i>M</i><sub>☉</sub>) y en 2022 la de Sgr A*. Los agujeros negros no se ven, pero se detectan por su efecto: las órbitas de las estrellas cercanas y el gas que cae a ellos, que se calienta y emite rayos X.</p>" +
    ojo("<b>Un agujero negro no es una aspiradora cósmica.</b> A distancia grande, su campo gravitatorio es el de cualquier otra masa igual (tema 1): si el Sol se sustituyera por un agujero negro de 1 <i>M</i><sub>☉</sub>, la Tierra seguiría en su órbita (sin luz ni calor, eso sí). Solo cerca del horizonte la gravedad se vuelve extrema. Y el Sol <b>nunca</b> será un agujero negro: no tiene masa suficiente, acabará como enana blanca.") +
    "<p>Prueba con objetos conocidos para sentir el orden de magnitud: desde la Tierra hasta M87*:</p>" +
    w("f2_agujero") +
    "<h5>Ondas gravitacionales</h5>" +
    "<p>Einstein predijo en 1916 que cuando una masa se acelera (como cuando dos agujeros negros se orbitan y se fusionan) se emiten <b>ondas gravitacionales</b>: pequeñísimas <b>deformaciones del propio espacio-tiempo</b> que viajan a la velocidad de la luz (enlaza con las ondas del tema 5). El 14 de septiembre de 2015 el detector <b>LIGO</b> (EE. UU.) registró la primera, <b>GW150914</b>, producida hace 1300 millones de años por la fusión de dos agujeros negros de ≈ 36 y 29 <i>M</i><sub>☉</sub>. El resultado fue uno de ≈ 62 <i>M</i><sub>☉</sub>: faltaban ≈ 3 <i>M</i><sub>☉</sub> que se emitieron como ondas, con <i>E</i> = <i>mc</i>² = 3·1,99·10³⁰·9·10¹⁶ ≈ <b>5,4·10⁴⁷ J</b> en una fracción de segundo (más potencia que toda la luz de las estrellas del universo visible juntas).</p>" +
    "<p>La deformación que produce la onda al llegar a la Tierra es ridícula: Δ<i>L</i>/<i>L</i> ≈ 10⁻²¹ (como cambiar la distancia a la estrella más cercana, a 4 años luz, en el grosor de un cabello; en los 4 km de un brazo de LIGO son 4·10⁻¹⁸ m). Se mide con un <b>interferómetro de Michelson</b> de brazos de 4 km (tema 7): la onda alarga un brazo y acorta el otro, y cambia la figura de interferencia. Weiss, Thorne y Barish recibieron el Nobel en 2017. Las ondas gravitacionales abren una <b>nueva ventana</b> a un universo que no emite luz (agujeros negros y estrellas de neutrones que se fusionan), con el mismo papel que tuvo el telescopio.</p>"
  ) });

  nuevas.push({ h: "9. Problema PAU 1: la ley de Hubble y la edad del universo", html: env(
    ejemplo("Problema 1 · una galaxia lejana", "En el espectro de una galaxia, la línea Hα del hidrógeno, que en el laboratorio tiene λ = 656 nm, se observa en 689 nm. Datos: <i>c</i> = 3·10⁸ m/s; <i>H</i><sub>0</sub> = 70 km/s/Mpc; 1 Mpc = 3,09·10²² m; 1 año = 3,15·10⁷ s. a) Calcula el corrimiento al rojo <i>z</i> y la velocidad de recesión. b) ¿A qué distancia está? c) Estima la edad del universo con 1/<i>H</i><sub>0</sub>. d) Explica qué ocurriría si <i>H</i><sub>0</sub> fuese 73 km/s/Mpc.", [
      "<b>a) Corrimiento al rojo.</b> <i>z</i> = (λ<sub>obs</sub> − λ<sub>emi</sub>)/λ<sub>emi</sub> = (689 − 656)/656 = <b>0,0503</b>. Como <i>z</i> ≪ 1: <i>v</i> ≈ <i>cz</i> = 3·10⁸·0,0503 = 1,51·10⁷ m/s = <b>15 100 km/s</b> (≈ 5 % de <i>c</i>).",
      "<b>b) Distancia.</b> Ley de Hubble: <i>d</i> = <i>v</i>/<i>H</i><sub>0</sub> = 15 100 km/s / 70 km/s/Mpc = <b>216 Mpc</b>. En metros: 216·3,09·10²² = 6,7·10²⁴ m, unos 700 millones de años luz (216 · 3,26).",
      "<b>c) Edad.</b> 1/<i>H</i><sub>0</sub> = 3,09·10²² m / (7·10⁴ m/s) = 4,41·10¹⁷ s; dividido entre 3,15·10⁷ s/año: <b>1,40·10¹⁰ años</b> (14 000 millones de años).",
      "<b>d) Con 73.</b> Más expansión por unidad de distancia, menos tiempo de viaje: 1/73 → 1,34·10¹⁰ años, y la misma galaxia tendría <i>d</i> = 15 100/73 = 207 Mpc. Cuanto mayor sea <i>H</i><sub>0</sub>, más joven y más compacto sale el universo.",
      "<b>Interpretación:</b> la luz de esa galaxia salió hace ≈ 700 millones de años (cuando en la Tierra aparecían los primeros animales pluricelulares) y llega desplazada solo 33 nm hacia el rojo: <i>z</i> pequeño, fórmulas sencillas válidas."
    ]) +
    "<p><b>Truco para la PAU:</b> escribe siempre <i>H</i><sub>0</sub> en km/s/Mpc cuando te piden distancias y en s⁻¹ (pasando Mpc a m) cuando te piden la edad.</p>"
  ) });

  nuevas.push({ h: "10. Problema PAU 2: el fondo cósmico de microondas", html: env(
    ejemplo("Problema 2 · luz fósil", "El fondo cósmico de microondas se comporta como un cuerpo negro de 2,725 K. Datos: <i>b</i> = 2,898·10⁻³ m·K; <i>h</i> = 6,63·10⁻³⁴ J·s; <i>c</i> = 3·10⁸ m/s. a) Calcula la longitud de onda del máximo de emisión y su frecuencia. b) Calcula la energía de un fotón de esa longitud de onda. c) En la recombinación la temperatura era de 3000 K: ¿cuál era λ<sub>máx</sub> y cuánto se ha estirado el universo desde entonces?", [
      "<b>a) Ley de Wien:</b> λ<sub>máx</sub> = <i>b</i>/<i>T</i> = 2,898·10⁻³ / 2,725 = <b>1,06·10⁻³ m</b> (1,06 mm: microondas). Frecuencia: <i>f</i> = <i>c</i>/λ = 3·10⁸ / 1,063·10⁻³ = <b>2,82·10¹¹ Hz</b> (282 GHz).",
      "<b>b) Energía:</b> <i>E</i> = <i>hf</i> = 6,63·10⁻³⁴·2,82·10¹¹ = <b>1,87·10⁻²² J</b>, es decir, 1,87·10⁻²²/1,6·10⁻¹⁹ = 1,17·10⁻³ eV ≈ 1,2 meV.",
      "<b>c) En la recombinación:</b> λ<sub>máx</sub> = 2,898·10⁻³/3000 = <b>9,66·10⁻⁷ m</b> (966 nm, infrarrojo cercano). El factor de estiramiento es 1 + <i>z</i> = λ<sub>hoy</sub>/λ<sub>entonces</sub> = 1,063·10⁻³ / 9,66·10⁻⁷ = <b>1100</b> (el mismo que <i>T</i><sub>entonces</sub>/<i>T</i><sub>hoy</sub> = 3000/2,725 = 1101): el universo es hoy ≈ 1100 veces más grande.",
      "<b>Interpretación:</b> la luz que salió en el infrarrojo cercano llega hoy como microondas porque la expansión ha estirado su longitud de onda 1100 veces. Es la imagen del universo a los 380 000 años."
    ])
  ) });

  nuevas.push({ h: "11. Problema PAU 3: un agujero negro y una onda gravitacional", html: env(
    ejemplo("Problema 3 · de una estrella a un agujero negro", "Una estrella de 30 <i>M</i><sub>☉</sub> colapsa y forma un agujero negro. Datos: <i>M</i><sub>☉</sub> = 1,99·10³⁰ kg; <i>G</i> = 6,67·10⁻¹¹ N·m²/kg²; <i>c</i> = 3·10⁸ m/s. a) Calcula su radio de Schwarzschild. b) Calcula la densidad media dentro del horizonte y compárala con la del agua (10³ kg/m³). c) Dos agujeros negros se fusionan y convierten 3 <i>M</i><sub>☉</sub> en ondas gravitacionales: ¿qué energía se radia?", [
      "<b>a)</b> <i>M</i> = 30·1,99·10³⁰ = 5,97·10³¹ kg. <i>R</i><sub>s</sub> = 2<i>GM</i>/<i>c</i>² = 2·6,67·10⁻¹¹·5,97·10³¹ / (9·10¹⁶) = <b>8,85·10⁴ m ≈ 88,5 km</b>.",
      "<b>b)</b> Volumen: (4/3)π<i>R</i><sub>s</sub>³ = 4,19·(8,85·10⁴)³ = 2,90·10¹⁵ m³. Densidad: 5,97·10³¹ / 2,90·10¹⁵ = <b>2,06·10¹⁶ kg/m³</b>, unos 2·10¹³ veces la del agua (una cucharadita de café pesaría ≈ 10¹¹ kg).",
      "<b>c)</b> <i>E</i> = <i>mc</i>² = 3·1,99·10³⁰·(3·10⁸)² = <b>5,37·10⁴⁷ J</b>.",
      "<b>Interpretación:</b> una estrella de 30 veces la masa del Sol cabría en una ciudad grande si fuera un agujero negro. Y en la fusión una parte pequeña (≈ 5 %) de la masa de los dos agujeros se irradia en forma de ondas gravitacionales: <i>E</i> = <i>mc</i>² a escala astronómica."
    ]) +
    "<p><b>Truco para la PAU:</b> memoriza <b><i>R</i><sub>s</sub> ≈ 3 km por cada masa solar</b>. Con eso, 30 <i>M</i><sub>☉</sub> → 90 km, y comprobarás que el resultado tiene el orden de magnitud correcto.</p>"
  ) });

  nuevas.push({ h: "12. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid este tema aparece como <b>cuestión teórica corta</b> («razone», «explique», «cite»), a veces con un cálculo sencillo:</p>" +
    "<ul><li><b>Evidencias del Big Bang</b>: «cite y explique dos evidencias experimentales de la expansión del universo».</li>" +
    "<li><b>Hubble</b>: calcular velocidad o distancia con <i>v</i> = <i>H</i><sub>0</sub><i>d</i>, o la edad ≈ 1/<i>H</i><sub>0</sub>; explicar el corrimiento al rojo.</li>" +
    "<li><b>Fondo de microondas</b>: temperatura, origen (380 000 años) y por qué está en microondas (Wien).</li>" +
    "<li><b>Cronología</b>: ordenar hitos y decir cuándo se separan las interacciones.</li>" +
    "<li><b>Materia y energía oscuras</b>: qué son y qué pruebas hay.</li>" +
    "<li><b>Estrellas y agujeros negros</b>: nucleosíntesis hasta el hierro, <i>R</i><sub>s</sub> = 2<i>GM</i>/<i>c</i>² y ondas gravitacionales.</li></ul>" +
    ojo("<b>Plantilla para «razone»:</b> 1) enuncia la ley o la observación (v = H₀d, z, Wien…); 2) dilo con tus palabras y la causa física (el espacio se estira, la luz se enfría…); 3) da una cifra con unidades (13 800 millones de años, 2,7 K, 380 000 años, 75 %/25 %); 4) conecta con otro tema (Doppler del tema 5, Wien del tema 9, fusión del tema 10, interacciones del tema 11).") +
    "<p>Practica con un test de diez preguntas, otro de «¿qué falla aquí?» con errores de examen y tarjetas con lo esencial.</p>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")
  ) });

  B.parte.fis12a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
