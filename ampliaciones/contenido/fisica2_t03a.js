/* ============================================================
   Física II · ampliaciones · Tema 3: Campo magnético
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t03b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t3.js: f2_mano, f2_lorentz, f2_selector, f2_espectro, f2_fuentes, f2_hilos, f2_espira.
   Estilo de Física II (igual que el tema 1): constantes en tabla al principio, signos y criterios en «ojo», problemas PAU
   con datos, esquema, planteamiento, cálculo con unidades, resultado e interpretación, y cierre con «Cómo se pregunta en la PAU».

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Dirección y sentido de F = q·v×B (mano derecha, carga negativa, B entrando/saliendo) → sección 1 + widget f2_mano.
   2. «La fuerza magnética no realiza trabajo»: Ec constante, MCU → sección 1 y 2, rúbrica c1, test.
   3. Radio y periodo de la trayectoria (T no depende de v; hélice si v no es ⊥ B) → sección 2 + f2_lorentz + problema 1.
   4. Selector de velocidades v = E/B y espectrómetro de masas (masa por el radio) → sección 2 + f2_selector, f2_espectro.
   5. Campo de hilo, espira (centro) y solenoide; mano derecha para B → sección 3 + f2_fuentes.
   6. Superposición de campos de dos hilos, punto neutro, suma con signo → sección 3 y 4 + f2_hilos + problema 2.
   7. Fuerza entre conductores paralelos: atracción/repulsión y el amperio → sección 4 + f2_hilos.
   8. Fuerza sobre un conductor y momento sobre una espira: ángulo θ (con la normal o con el plano) → sección 4 + f2_espira.
   9. Diferencias campo magnético/eléctrico: no conservativo, sin monopolos, no actúa sobre cargas en reposo → sección 3, tabla, rúbrica c4.
   10. Ciclotrón: frecuencia fija y energía máxima por el radio → sección 2 + ejercicios.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t3/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Lorentz
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Permeabilidad del vacío, <i>μ</i><sub>0</sub>", "4π·10<sup>−7</sup> T·m/A"],
      ["Carga elemental, <i>e</i>", "1,6·10<sup>−19</sup> C"],
      ["Masa del electrón, <i>m</i><sub>e</sub>", "9,1·10<sup>−31</sup> kg"],
      ["Masa del protón, <i>m</i><sub>p</sub>", "1,67·10<sup>−27</sup> kg"],
      ["Masa de la partícula α (2 p + 2 n)", "6,64·10<sup>−27</sup> kg, carga 2<i>e</i>"],
      ["Unidad de masa atómica, 1 u", "1,66·10<sup>−27</sup> kg"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. La unidad de campo magnético en el SI es el <b>tesla</b> (T): 1 T = 1 N/(A·m) = 1 N·s/(C·m). Es una unidad grande: el campo de la Tierra en la superficie es de unos 5·10<sup>−5</sup> T (50 µT), un imán de nevera da unos 5 mT, un altavoz unos 0,5 T y un equipo de resonancia magnética de hospital entre 1,5 y 3 T. Verás también el <i>gauss</i> (1 G = 10<sup>−4</sup> T), por eso se dice que la Tierra tiene «medio gauss».</p>" +
    "<h5>La fuerza de Lorentz, paso a paso</h5>" +
    "<p>Una carga <i>q</i> que se mueve con velocidad <b>v</b> en un campo magnético <b>B</b> sufre <b>F</b> = <i>q</i>·<b>v</b> × <b>B</b>. Cuatro cosas que conviene tener claras:</p>" +
    "<ol><li><b>Módulo</b>: <i>F</i> = |<i>q</i>|·<i>v</i>·<i>B</i>·sen θ, con θ el ángulo entre <b>v</b> y <b>B</b>.</li>" +
    "<li><b>Dirección</b>: perpendicular a <b>v</b> y a <b>B</b> a la vez (al plano que forman).</li>" +
    "<li><b>Sentido</b>: el del producto vectorial <b>v</b> × <b>B</b> si <i>q</i> &gt; 0, y el <b>opuesto</b> si <i>q</i> &lt; 0.</li>" +
    "<li><b>Una carga en reposo</b> (<i>v</i> = 0) <b>no sufre fuerza magnética</b>, y una que se mueve <b>a lo largo</b> de <b>B</b> (θ = 0° ó 180°) tampoco.</li></ol>" +
    "<p><b>Regla de la mano derecha</b>: coloca los dedos de la mano derecha apuntando como <b>v</b>, gíralos (por el camino corto) hacia <b>B</b>: el pulgar apunta como <b>v</b> × <b>B</b>. Otra versión: índice = <b>v</b>, corazón = <b>B</b>, pulgar = <b>F</b> (para carga positiva). Con carga negativa, la fuerza sale al revés. Entrénalo con el interactivo; es una de las cosas que más puntos pierde la gente por despiste.</p>" +
    w("f2_mano") +
    ojo("Para dibujar vectores perpendiculares al papel se usa <b>⊙</b> (el vector <b>sale</b> hacia ti: la punta de una flecha que viene hacia tu ojo) y <b>⊗</b> (<b>entra</b>: las plumas de la flecha que se aleja). Si <b>B</b> es ⊗ y un protón se mueve hacia la derecha, la fuerza va hacia arriba.") +
    "<h5>La fuerza magnética no hace trabajo</h5>" +
    "<p>Como <b>F</b> ⊥ <b>v</b>, el producto escalar <b>F</b>·<b>v</b> es cero en cada instante: la potencia es nula y <b>la energía cinética no cambia</b>. El campo magnético puede <i>desviar</i> una partícula, nunca <i>acelerarla</i> ni frenarla. Para aumentar la energía de una carga hace falta un campo eléctrico (así funciona un acelerador).</p>" +
    "<h5>Si hay campo eléctrico y magnético a la vez</h5>" +
    "<p>La fuerza total sobre una carga es la suma de las dos: <b>F</b> = <i>q</i>(<b>E</b> + <b>v</b> × <b>B</b>). La parte eléctrica actúa también sobre cargas en reposo y sí hace trabajo; la magnética, no. Esta suma es la que usa el selector de velocidades.</p>" +
    "<h5>De dónde sale la idea (un poco de historia)</h5>" +
    "<p>En 1897 J. J. Thomson midió la relación carga/masa del electrón desviando un haz de rayos catódicos con campos E y B cruzados: ahí empezó la idea de que el átomo tiene partes. Hendrik Lorentz escribió la expresión completa de la fuerza hacia 1895. Y en 1820 Ørsted había visto, por casualidad en una clase, que una corriente desvía la aguja de una brújula: electricidad y magnetismo eran la misma cosa.</p>");

  // ---------------------------------------------------------------- 2. Movimiento circular
  secciones[1] = env(
    "<h5>Trayectoria circular: radio, periodo y frecuencia</h5>" +
    "<p>Si la carga entra perpendicular a un campo uniforme, la fuerza de Lorentz es la fuerza centrípeta: |<i>q</i>|·<i>v</i>·<i>B</i> = <i>m</i>·<i>v</i>²/<i>r</i>. De ahí:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>r</i> = <i>m</i>·<i>v</i>/(|<i>q</i>|·<i>B</i>) &nbsp; · &nbsp; <i>T</i> = 2π<i>m</i>/(|<i>q</i>|·<i>B</i>) &nbsp; · &nbsp; <i>f</i> = |<i>q</i>|·<i>B</i>/(2π<i>m</i>)</div></div>" +
    "<p>Lo que hay que retener: el <b>radio</b> crece con la velocidad y con la masa, y disminuye con la carga y con el campo; el <b>periodo no depende de la velocidad</b> ni del radio. Una partícula rápida da un círculo grande, una lenta uno pequeño, y las dos tardan lo mismo en una vuelta. Un electrón da vueltas más pequeñas y más rápidas que un protón (su masa es 1 836 veces menor). El sentido de giro lo marca la mano derecha: un protón en un campo que <b>entra</b> en el papel gira en sentido <b>antihorario</b>; un electrón, en sentido horario.</p>" +
    w("f2_lorentz") +
    ojo("«<i>r</i> = <i>m·v/(q·B)</i>» sirve sólo si <b>v</b> es perpendicular a <b>B</b>. Si forman un ángulo θ, en esa fórmula va la componente <i>v</i>·sen θ, y además la carga avanza a lo largo de <b>B</b> con <i>v</i>·cos θ: la trayectoria es una <b>hélice</b>. Con θ = 0° la carga sigue recta, sin desviarse.") +
    "<p>Ejemplos de la vida real: las <b>auroras boreales</b> son partículas solares que el campo terrestre obliga a describir hélices alrededor de las líneas de campo hasta los polos, donde chocan con el aire; en una <b>cámara de burbujas</b> la curvatura de cada traza permite saber la carga (hacia dónde se curva) y el momento <i>m·v</i> (radio) de una partícula nueva; el <b>tubo de rayos catódicos</b> de las viejas televisiones desviaba el haz con bobinas.</p>" +
    "<h5>Selector de velocidades</h5>" +
    "<p>Si en una zona hay un campo eléctrico <b>E</b> y uno magnético <b>B</b> <b>perpendiculares entre sí y a la velocidad</b>, las dos fuerzas son opuestas: <i>qE</i> hacia un lado y <i>qvB</i> hacia el otro. Sólo las partículas con <i>qE</i> = <i>qvB</i> siguen recto:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>v</i> = <i>E</i>/<i>B</i></div></div>" +
    "<p>La carga y la masa desaparecen: el selector filtra por <b>velocidad</b>, no por tipo de partícula. Si <i>v</i> &gt; <i>E</i>/<i>B</i> gana la fuerza magnética; si <i>v</i> &lt; <i>E</i>/<i>B</i>, la eléctrica. Pruébalo, incluido el electrón.</p>" +
    w("f2_selector") +
    "<h5>Espectrómetro de masas</h5>" +
    "<p>Tras el selector, los iones, todos con la misma velocidad <i>v</i>, entran en una cámara con otro campo <i>B</i>′ y describen una semicircunferencia de radio <i>r</i> = <i>mv</i>/(<i>qB</i>′). Chocan con una placa a una distancia 2<i>r</i> de la entrada. Como <i>v</i>, <i>q</i> y <i>B</i>′ son iguales, <b>r ∝ m</b>: los isótopos pesados caen más lejos. Midiendo 2<i>r</i> se despeja la masa, <i>m</i> = <i>q·B</i>′·<i>r</i>/<i>v</i>, y se identifican isótopos (¹²C frente a ¹⁴C, que se usa para datar restos orgánicos).</p>" +
    w("f2_espectro") +
    "<h5>Ciclotrón</h5>" +
    "<p>Un ciclotrón son dos cajas en forma de «D» dentro de un campo <b>B</b> uniforme, con un campo eléctrico alterno en el hueco. La partícula describe semicircunferencias y cada vez que cruza el hueco el campo eléctrico la <b>acelera</b>. Como el periodo no depende de la velocidad, el campo eléctrico puede oscilar con <b>frecuencia fija</b> <i>f</i> = <i>qB</i>/2π<i>m</i> y siempre llega a tiempo. A medida que gana energía, el radio crece; al llegar al radio <i>R</i> de las «D» sale con <i>v</i> = <i>qBR</i>/<i>m</i> y energía cinética <i>E</i><sub>c</sub> = <i>q</i>²<i>B</i>²<i>R</i>²/2<i>m</i>. Con <i>B</i> = 1,5 T y <i>R</i> = 0,5 m, un protón sale con unos 27 MeV (ejercicio del tema).</p>" +
    "<p><b>Cuando la velocidad se acerca a c</b> el periodo sí empieza a depender de v (relatividad) y el ciclotrón simple deja de funcionar; por eso en los aceleradores grandes se varía la frecuencia.</p>");

  // ---------------------------------------------------------------- 3. Campo creado por corrientes
  secciones[2] = env(
    "<h5>Las cargas en movimiento crean campo magnético</h5>" +
    "<p>Una corriente crea un campo <b>B</b> a su alrededor. Su sentido sale de la <b>regla de la mano derecha</b> (versión «hilo»): pulgar en el sentido de la <b>corriente</b> (convencional, de + a −), los demás dedos se curvan como las líneas de <b>B</b>. En una espira o un solenoide se usa al revés: los dedos siguen la <b>corriente</b> y el pulgar da el sentido de <b>B</b> dentro.</p>" +
    "<h5>Tres fuentes que hay que saber</h5>" +
    tabla(["Fuente", "Módulo del campo", "Dónde"], [
      ["Hilo recto muy largo", "<i>B</i> = <i>μ</i><sub>0</sub><i>I</i>/(2π<i>r</i>)", "a distancia <i>r</i> del hilo; líneas circulares"],
      ["Espira circular (radio <i>R</i>, <i>N</i> vueltas)", "<i>B</i> = <i>μ</i><sub>0</sub><i>NI</i>/(2<i>R</i>)", "en el <b>centro</b> de la espira"],
      ["Solenoide largo (<i>N</i> espiras, longitud <i>L</i>)", "<i>B</i> = <i>μ</i><sub>0</sub><i>NI</i>/<i>L</i> = <i>μ</i><sub>0</sub><i>n I</i>", "en su <b>interior</b> (uniforme); fuera ≈ 0"]
    ], "q3t") +
    "<p>Compara con lo que ya sabes de los campos central: en el hilo el campo cae como <b>1/<i>r</i></b> (no 1/<i>r</i>²), porque el hilo es infinito y la «fuente» no es un punto. Un solenoide es como un imán de barra: el interior tiene un campo uniforme e intenso, el equivalente magnético de las placas de un condensador. Para la PAU basta con las tres fórmulas; la de la espira fuera de su centro (sobre el eje, <i>B</i> = <i>μ</i><sub>0</sub><i>N I R</i>²/[2(<i>R</i>² + <i>x</i>²)<sup>3/2</sup>]) sirve para entender que el campo decae rápido al alejarse.</p>" +
    w("f2_fuentes") +
    "<p>El hilo, la espira y el solenoide son casos de dos leyes: la de <b>Biot-Savart</b> (cada trozo de corriente aporta un poco de campo) y la <b>de Ampère</b>, que relaciona la circulación de <b>B</b> a lo largo de una curva cerrada con la corriente que la atraviesa. En Bachillerato no se hace el cálculo, pero explican por qué estas fórmulas tienen esa forma.</p>" +
    "<h5>Superposición</h5>" +
    "<p>Si hay varias corrientes, el campo en un punto es la <b>suma vectorial</b> de los campos de cada una. El caso típico: dos hilos paralelos y un punto <i>P</i> del plano que los une. Dibuja el campo de cada hilo en <i>P</i> con la mano derecha (perpendicular a la línea que une <i>P</i> con el hilo), calcula su módulo con <i>μ</i><sub>0</sub><i>I</i>/2π<i>r</i> y <b>suma o resta según los sentidos</b>.</p>" +
    ojo("Los campos de dos hilos con corrientes del <b>mismo</b> sentido se <b>restan entre los hilos</b> (apuntan en sentidos opuestos) y se suman fuera; con corrientes de sentidos <b>contrarios</b> es al revés. Hay un punto neutro (<b>B</b> = 0) <b>entre</b> los hilos si las corrientes tienen el mismo sentido, y <b>fuera</b>, del lado del hilo de menor corriente, si son opuestas.") +
    "<h5>Líneas de campo magnético y diferencias con el eléctrico</h5>" +
    "<p>Las líneas de <b>B</b> son <b>cerradas</b>: no nacen ni mueren en ningún sitio. Un imán partido en dos da dos imanes, cada uno con su norte y su sur: <b>no existen monopolos magnéticos</b> aislados (nunca se han observado). Por eso el flujo de <b>B</b> a través de una superficie cerrada es siempre cero.</p>" +
    tabla(["Campo eléctrico", "Campo magnético"], [
      ["Lo crean cargas (en reposo o no)", "Lo crean cargas <b>en movimiento</b> (corrientes) e imanes"],
      ["Líneas abiertas: salen de + y entran en −", "Líneas <b>cerradas</b>; no hay monopolos"],
      ["Actúa sobre cualquier carga, también en reposo", "Sólo sobre cargas <b>en movimiento</b>"],
      ["Fuerza paralela al campo: <i>q</i>·<b>E</b>", "Fuerza <b>perpendicular</b> a B y a v"],
      ["Conservativo: hay potencial <i>V</i>", "<b>No conservativo</b>: no se define potencial escalar"],
      ["Hace trabajo y acelera la carga", "No hace trabajo; sólo desvía"]
    ], "q3t") +
    "<p>Y una advertencia: en el tema 2 (campo eléctrico) las unidades de <i>k</i> eran 9·10<sup>9</sup> N·m²/C²; aquí aparece <i>μ</i><sub>0</sub>. No son independientes: <i>c</i> = 1/√(<i>ε</i><sub>0</sub><i>μ</i><sub>0</sub>) = 3·10<sup>8</sup> m/s, y eso conecta con las ondas electromagnéticas (tema 6).</p>");

  // ---------------------------------------------------------------- 4. Fuerza sobre conductores y espiras
  secciones[3] = env(
    "<h5>Fuerza sobre un conductor</h5>" +
    "<p>La corriente es un conjunto de cargas en movimiento; la suma de sus fuerzas de Lorentz da, sobre un tramo recto de longitud <i>L</i>, <b>F</b> = <i>I</i>·<b>L</b> × <b>B</b>, con el vector <b>L</b> orientado <b>en el sentido de la corriente</b>. Su módulo es <i>F</i> = <i>B</i>·<i>I</i>·<i>L</i>·sen θ. La dirección y el sentido se obtienen con la misma regla de la mano derecha que para una carga positiva (la corriente convencional ya es la de cargas positivas). Máxima si el cable es perpendicular al campo, nula si es paralelo.</p>" +
    ojo("En la fórmula <i>F</i> = <i>B I L</i> sen θ, θ es el ángulo entre el <b>conductor</b> y <b>B</b>. En la de la espira, τ = <i>N I A B</i> sen θ, θ es el ángulo entre la <b>normal</b> a la espira y <b>B</b>. Si el enunciado da el ángulo con el <i>plano</i> de la espira, hay que pasar al complementario (sen θ se convierte en cos).") +
    "<h5>Fuerza entre dos corrientes paralelas</h5>" +
    "<p>El hilo 1 crea en el hilo 2 un campo <i>B</i><sub>1</sub> = <i>μ</i><sub>0</sub><i>I</i><sub>1</sub>/(2π<i>d</i>) perpendicular al hilo; ese campo ejerce sobre un tramo <i>L</i> del hilo 2 una fuerza <i>B</i><sub>1</sub>·<i>I</i><sub>2</sub>·<i>L</i>. Por unidad de longitud:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>F</i>/<i>L</i> = <i>μ</i><sub>0</sub>·<i>I</i><sub>1</sub>·<i>I</i><sub>2</sub>/(2π·<i>d</i>)</div></div>" +
    "<p>Corrientes en el <b>mismo sentido ⇒ se atraen</b>; en sentidos <b>contrarios ⇒ se repelen</b> (justo al revés que las cargas de igual signo, y un clásico de «razone»). Cada hilo ejerce sobre el otro una fuerza del <b>mismo módulo</b> y sentido contrario (tercera ley de Newton), aunque <i>I</i><sub>1</sub> ≠ <i>I</i><sub>2</sub>. Esta fuerza sirve para <b>definir el amperio</b>: es la intensidad que, circulando por dos hilos paralelos infinitos separados 1 m en el vacío, produce entre ellos una fuerza de 2·10<sup>−7</sup> N por metro (definición histórica; hoy el amperio se define a partir de la carga elemental, y el valor de <i>μ</i><sub>0</sub> es aproximado).</p>" +
    w("f2_hilos") +
    "<h5>Momento sobre una espira: el motor eléctrico</h5>" +
    "<p>En una espira rectangular dentro de un campo uniforme, las fuerzas sobre dos lados opuestos son iguales y contrarias: la fuerza total es cero, pero forman un <b>par</b> que la hace girar. Su momento es <b>τ</b> = <b>m</b> × <b>B</b>, con <b>m</b> = <i>N I A</i>·<b>n</b> el <b>momento magnético</b> (<b>n</b> unitario normal, sentido por la mano derecha), y en módulo <i>τ</i> = <i>N I A B</i> sen θ. Es máximo con el plano de la espira paralelo a <b>B</b> (θ = 90°) y nulo con la espira perpendicular a <b>B</b> (θ = 0° estable, θ = 180° inestable). Un motor de corriente continua invierte <i>I</i> cada media vuelta (conmutador) para que <i>τ</i> no cambie de signo; un galvanómetro es lo mismo con un muelle que frena el giro y así mide <i>I</i>.</p>" +
    w("f2_espira") +
    "<p>Pasar de que el motor gire a que genere electricidad es el tema 4: si en vez de pasar corriente a la espira la <i>giras</i> tú en un campo, aparece una fem inducida.</p>");

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "5. Problema PAU 1: protón acelerado en un campo magnético", html: env(
    ejemplo("Un protón, un campo B y una circunferencia",
      "Un protón, inicialmente en reposo, se acelera con una diferencia de potencial de 2 000 V y entra perpendicularmente en un campo magnético uniforme de 0,2 T. Calcula: a) su velocidad al entrar; b) el radio de la trayectoria y su periodo; c) la fuerza magnética sobre él; d) ¿cambia su energía cinética dentro del campo?",
      ["<b>Datos:</b> <i>q</i> = 1,6·10<sup>−19</sup> C; <i>m</i><sub>p</sub> = 1,67·10<sup>−27</sup> kg; Δ<i>V</i> = 2 000 V; <i>B</i> = 0,2 T; <b>v</b> ⊥ <b>B</b>. <b>Esquema:</b> un círculo de radio <i>r</i>, con <b>B</b> perpendicular al papel, <b>v</b> tangente y <b>F</b> hacia el centro.",
       "<b>a) Energía:</b> el campo eléctrico hace un trabajo <i>q</i>Δ<i>V</i> que pasa a energía cinética: <i>q</i>Δ<i>V</i> = ½<i>mv</i>². <i>v</i> = √(2·1,6·10<sup>−19</sup>·2 000/1,67·10<sup>−27</sup>) = <b>6,19·10<sup>5</sup> m/s</b>.",
       "<b>b) Radio:</b> <i>r</i> = <i>mv</i>/(<i>qB</i>) = 1,67·10<sup>−27</sup>·6,19·10<sup>5</sup>/(1,6·10<sup>−19</sup>·0,2) = <b>3,23·10<sup>−2</sup> m</b> (3,2 cm). <b>Periodo:</b> <i>T</i> = 2π<i>m</i>/(<i>qB</i>) = 2π·1,67·10<sup>−27</sup>/(1,6·10<sup>−19</sup>·0,2) = <b>3,28·10<sup>−7</sup> s</b>.",
       "<b>c) Fuerza:</b> <i>F</i> = <i>qvB</i> = 1,6·10<sup>−19</sup>·6,19·10<sup>5</sup>·0,2 = <b>1,98·10<sup>−14</sup> N</b>, perpendicular a <b>v</b> y a <b>B</b>, dirigida al centro. Comprobación: <i>mv</i>²/<i>r</i> da lo mismo.",
       "<b>d)</b> No: <b>F</b> ⊥ <b>v</b> ⇒ <i>W</i> = 0 ⇒ <i>E</i><sub>c</sub> constante (3,2·10<sup>−16</sup> J = 2 keV). Sólo cambia la dirección de <b>v</b>.",
       "<b>Interpretación:</b> el protón da una circunferencia de 3 cm de radio en unos 0,33 µs; un electrón con la misma energía tendría un radio √1 836 ≈ 43 veces menor (misma energía, masa menor ⇒ <i>mv</i> menor)."])) });

  nuevas.push({ h: "6. Problema PAU 2: dos hilos paralelos", html: env(
    ejemplo("Campo en dos puntos y fuerza entre los hilos",
      "Dos hilos rectilíneos, paralelos e indefinidos, separados 0,20 m, transportan <i>I</i><sub>1</sub> = 6 A e <i>I</i><sub>2</sub> = 9 A en el mismo sentido. Calcula: a) el campo magnético en el punto medio entre los hilos; b) el campo en un punto situado a 0,10 m del hilo 2, fuera de la zona entre hilos (a 0,30 m del hilo 1); c) la fuerza por unidad de longitud entre los hilos y si es atractiva o repulsiva; d) ¿existe algún punto entre los hilos donde <b>B</b> = 0?",
      ["<b>Datos:</b> <i>μ</i><sub>0</sub> = 4π·10<sup>−7</sup> T·m/A; hilos en <i>x</i> = −0,10 m (1) y <i>x</i> = +0,10 m (2); corrientes hacia ti (⊙). <b>Esquema:</b> mano derecha, el campo de cada hilo es antihorario (a la derecha de un hilo apunta hacia arriba; a su izquierda, hacia abajo).",
       "<b>a) Punto medio</b> (a 0,10 m de cada hilo): <i>B</i><sub>1</sub> = 4π·10<sup>−7</sup>·6/(2π·0,10) = 1,2·10<sup>−5</sup> T hacia arriba (está a la derecha del 1); <i>B</i><sub>2</sub> = 4π·10<sup>−7</sup>·9/(2π·0,10) = 1,8·10<sup>−5</sup> T hacia abajo (a la izquierda del 2). Se restan: <b><i>B</i> = 6·10<sup>−6</sup> T hacia abajo</b>.",
       "<b>b) Punto a la derecha del hilo 2</b> (<i>r</i><sub>1</sub> = 0,30 m, <i>r</i><sub>2</sub> = 0,10 m): los dos campos apuntan hacia arriba. <i>B</i><sub>1</sub> = 2·10<sup>−7</sup>·6/0,30 = 4,0·10<sup>−6</sup> T; <i>B</i><sub>2</sub> = 2·10<sup>−7</sup>·9/0,10 = 1,8·10<sup>−5</sup> T. Se suman: <b><i>B</i> = 2,2·10<sup>−5</sup> T hacia arriba</b>.",
       "<b>c) Fuerza por metro:</b> <i>F</i>/<i>L</i> = <i>μ</i><sub>0</sub><i>I</i><sub>1</sub><i>I</i><sub>2</sub>/(2π<i>d</i>) = 2·10<sup>−7</sup>·6·9/0,20 = <b>5,4·10<sup>−5</sup> N/m</b>. Corrientes en el mismo sentido: <b>atractiva</b>. El hilo 1 tira del 2 con la misma fuerza con que el 2 tira del 1.",
       "<b>d) Punto neutro:</b> entre los hilos los campos son opuestos; <i>I</i><sub>1</sub>/<i>x</i> = <i>I</i><sub>2</sub>/(<i>d</i> − <i>x</i>) ⇒ <i>x</i> = <i>d</i>·<i>I</i><sub>1</sub>/(<i>I</i><sub>1</sub> + <i>I</i><sub>2</sub>) = 0,20·6/15 = <b>0,080 m del hilo 1</b> (más cerca del que lleva menos corriente). Aquí el punto medio da 6·10<sup>−6</sup> T hacia abajo, porque domina el hilo 2.",
       "<b>Interpretación:</b> los campos se suman como vectores; el resultado entre hilos es menor que fuera. Misma estructura que el problema de dos masas del tema 1, con la diferencia de que aquí el sentido (mano derecha) decide si se suma o se resta."])) });

  nuevas.push({ h: "7. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid, el campo magnético suele aparecer como un <b>problema</b> (carga en un campo, o hilos con superposición y fuerza) y como una <b>cuestión</b> «razone». Los patrones más repetidos:</p>" +
    tabla(["Pregunta típica", "Lo que hay que decir"], [
      ["¿Realiza trabajo la fuerza magnética?", "No: <b>F</b> ⊥ <b>v</b>; <i>E</i><sub>c</sub> y |<b>v</b>| constantes; sólo cambia la dirección."],
      ["¿Qué trayectoria sigue una carga que entra ⊥ a B?", "Circunferencia (MCU), <i>r</i> = <i>mv</i>/(<i>qB</i>); si θ ≠ 90°, hélice; si θ = 0°, recta."],
      ["¿Cómo se mueve en un E y un B cruzados sin desviarse?", "<i>qE</i> = <i>qvB</i> ⇒ <i>v</i> = <i>E</i>/<i>B</i>, sea cual sea <i>q</i> y <i>m</i>."],
      ["¿Se atraen o repelen dos hilos?", "Mismo sentido de corriente: atracción; sentido contrario: repulsión."],
      ["¿Es conservativo el campo magnético?", "No: líneas cerradas, no hay potencial; la fuerza no hace trabajo."],
      ["¿Qué fuerza siente una carga en reposo en un campo B?", "Ninguna: <i>F</i> = <i>qvB</i> sen θ con <i>v</i> = 0."],
      ["¿Por qué gira una espira con corriente?", "Las fuerzas en lados opuestos forman un par: τ = <i>N I A B</i> sen θ."]
    ], "q3t") +
    "<h5>Plantilla para responder bien</h5>" +
    "<ol><li><b>Dibujo</b>: ejes, <b>B</b> con ⊙/⊗, <b>v</b>, signo de la carga y <b>F</b> con la mano derecha.</li><li><b>Ley</b>: Lorentz, igualar a la centrípeta, o campo del hilo y fuerza sobre el segundo hilo.</li><li><b>Fórmula literal</b> antes de sustituir; después números con unidades del SI.</li><li><b>Vectores</b>: dirección y sentido, sobre todo con cargas negativas y con superposición.</li><li><b>Una frase</b> que interprete.</li></ol>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis3a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
