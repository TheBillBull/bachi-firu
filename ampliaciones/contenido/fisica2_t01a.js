/* ============================================================
   Física II · ampliaciones · Tema 1: Campo gravitatorio
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t01b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t1.js (f2_energia, f2_superpos, f2_lineas); se reutilizan f11_* de lab_gravitacion.js.

   ESTILO DE FÍSICA II (lo copiarán los demás temas):
     · secciones originales ampliadas con «<h5>»; secciones nuevas numeradas a continuación;
     · constantes declaradas en una tabla al principio y usadas igual en toda la teoría y los ejercicios;
     · signos y criterios en recuadros «ojo(...)»; un problema PAU resuelto con datos, esquema, planteamiento,
       cálculo con unidades, resultado e interpretación; cierre con «Cómo se pregunta en la PAU», test y «encuentra el error».

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Signo de Ep, V y Em (negativas) y qué significan → sección 3 y 5, ojo, rúbricas, test.
   2. Trabajo del campo frente a trabajo de una fuerza externa; W = −ΔEp = m(V_A − V_B) → sección 3 + ejemplo.
   3. Superposición vectorial del campo de dos masas y potencial como suma de escalares → sección 2 + widget f2_superpos + ejemplo.
   4. Punto neutro (g = 0) y que no implica V = 0 → sección 2 + f11_neutro + cuestión «razone».
   5. Líneas de campo y superficies equipotenciales: cómo se dibujan y qué relación tienen → sección 2 + widget f2_lineas.
   6. Órbita circular: v, T, Ec, Ep, Em; cómo cambian al subir de órbita → sección 5 + widget f2_energia + ejemplo PAU.
   7. Velocidad de escape, energía de lanzamiento y altura máxima por conservación de la energía → sección 5 + f11_escape.
   8. Conservación del momento angular y 2.ª ley de Kepler (perihelio/afelio) → sección 4 + f11_orbita.
   9. 3.ª ley de Kepler: masa de un astro a partir de un satélite → sección 4 + f11_kepler3.
   10. Confundir r con h (distancia al centro, no a la superficie) y mg·h con −GMm/r → ojos y «encuentra el error».
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t1/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Repaso
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Constante de gravitación universal, <i>G</i>", "6,67·10<sup>−11</sup> N·m²/kg²"],
      ["Masa de la Tierra, <i>M</i><sub>T</sub>", "5,97·10<sup>24</sup> kg"],
      ["Radio de la Tierra, <i>R</i><sub>T</sub>", "6,37·10<sup>6</sup> m"],
      ["Masa y radio de la Luna", "7,35·10<sup>22</sup> kg · 1,74·10<sup>6</sup> m"],
      ["Distancia Tierra–Luna", "3,84·10<sup>8</sup> m"],
      ["Masa del Sol", "1,99·10<sup>30</sup> kg"],
      ["Gravedad en la superficie, <i>g</i><sub>0</sub>", "9,8 m/s² (el cálculo GM/R² da 9,81)"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. Si en tu libro aparece <i>G</i> = 6,674·10<sup>−11</sup> o <i>g</i> = 9,81, el resultado cambia en la tercera cifra: no pasa nada, pero <b>usa siempre los datos que da el enunciado</b>. En los ejercicios de este tema la tolerancia de corrección tiene en cuenta ese redondeo.</p>" +
    "<h5>La ley de gravitación en forma vectorial</h5>" +
    "<p>En 1.º viste el módulo, <i>F</i> = <i>G</i>·<i>m</i><sub>1</sub><i>m</i><sub>2</sub>/<i>r</i>². En 2.º hay que escribirla como un <b>vector</b>: si la masa <i>M</i> está en el origen y la masa <i>m</i> a una distancia <i>r</i>, con <b>u</b><sub>r</sub> el vector unitario que va de <i>M</i> hacia <i>m</i>,</p>" +
    "<div class='formula-wrap'><div class='formula'><b>F</b> = −<i>G</i>·<i>M</i>·<i>m</i>/<i>r</i>² · <b>u</b><sub>r</sub></div></div>" +
    "<p>El signo menos no significa que la fuerza sea «negativa»: significa que <b>apunta hacia <i>M</i></b>, en sentido contrario a <b>u</b><sub>r</sub>. La gravedad siempre atrae. Además cumple la <b>tercera ley de Newton</b>: la Tierra atrae a la Luna con la misma fuerza (1,98·10<sup>20</sup> N) con que la Luna atrae a la Tierra, aunque sus aceleraciones sean muy distintas porque sus masas lo son.</p>" +
    ojo("<i>r</i> es la distancia entre los <b>centros</b> de las masas, no la altura sobre la superficie. Un satélite a <i>h</i> = 400 km de altura está a <i>r</i> = <i>R</i><sub>T</sub> + <i>h</i> = 6,77·10<sup>6</sup> m. Olvidar sumar el radio terrestre es el error más repetido del tema.") +
    "<h5>Cuándo vale «g = 9,8» y cuándo no</h5>" +
    "<p>El valor 9,8 m/s² solo es válido en la superficie. A una altura <i>h</i> el campo es <i>g</i> = <i>GM</i>/(<i>R</i> + <i>h</i>)² = <i>g</i><sub>0</sub>·(<i>R</i>/(<i>R</i> + <i>h</i>))². A 400 km (donde orbita la Estación Espacial) vale 8,69 m/s²: casi el 89 % del valor de la superficie. Los astronautas flotan no porque allí «no haya gravedad», sino porque la estación y ellos <b>caen juntos</b> alrededor de la Tierra.</p>" +
    w("f11_campo"));

  // ---------------------------------------------------------------- 2. Campo vectorial
  secciones[1] = env(
    "<h5>Campo: una propiedad del espacio</h5>" +
    "<p>Una masa <i>M</i> modifica el espacio que la rodea: en cada punto, cualquier masa de prueba <i>m</i> sentiría una fuerza. El campo <b>g</b> es esa fuerza por unidad de masa, <b>g</b> = <b>F</b>/<i>m</i> = −<i>GM</i>/<i>r</i>²·<b>u</b><sub>r</sub>. Se mide en N/kg o, lo que es lo mismo, en m/s². Es un campo <b>central</b> (apunta siempre al centro de <i>M</i>), <b>atractivo</b> y <b>conservativo</b>.</p>" +
    "<p>Una esfera (o un planeta) de masa <i>M</i> crea <b>fuera</b> de ella el mismo campo que una masa puntual de valor <i>M</i> situada en su centro. Por eso se puede hablar de «la distancia a la Tierra» como la distancia a su centro.</p>" +
    "<h5>Principio de superposición</h5>" +
    "<p>Si hay varias masas, el campo total en un punto es la <b>suma vectorial</b> de los campos que crearía cada una por separado: <b>g</b> = <b>g</b><sub>1</sub> + <b>g</b><sub>2</sub> + … Cada masa actúa como si las demás no existieran. En un examen suele haber dos masas y un punto <i>P</i>. El método seguro:</p>" +
    "<ol><li>Dibuja las masas, el punto <i>P</i> y las distancias <i>r</i><sub>1</sub> y <i>r</i><sub>2</sub>.</li><li>Dibuja <b>g</b><sub>1</sub> y <b>g</b><sub>2</sub> en <i>P</i>, <b>cada uno apuntando hacia su masa</b>.</li><li>Calcula los módulos <i>GM</i><sub>i</sub>/<i>r</i><sub>i</sub>².</li><li>Escribe cada uno en componentes (<b>i</b>, <b>j</b>) y suma componente a componente.</li><li>Da el módulo, √(<i>g</i><sub>x</sub>² + <i>g</i><sub>y</sub>²), y la dirección.</li></ol>" +
    ojo("|<b>g</b>| <b>no</b> es |<b>g</b><sub>1</sub>| + |<b>g</b><sub>2</sub>| salvo que los dos vectores tengan la misma dirección y sentido. Los campos se suman como vectores, no como números.") +
    w("f2_superpos") +
    "<h5>Punto neutro</h5>" +
    "<p>Entre dos masas hay un punto, sobre la recta que las une, donde los dos campos tienen el mismo módulo y sentidos opuestos: <b>g</b> = 0. Si <i>x</i> es su distancia a <i>M</i><sub>1</sub> y <i>d</i> la distancia entre las masas, <i>GM</i><sub>1</sub>/<i>x</i>² = <i>GM</i><sub>2</sub>/(<i>d</i> − <i>x</i>)², de donde <i>x</i> = <i>d</i>/(1 + √(<i>M</i><sub>2</sub>/<i>M</i><sub>1</sub>)). El punto neutro queda <b>más cerca de la masa pequeña</b>. En el punto neutro el campo vale cero, pero el potencial <b>no</b>: es la suma de dos números negativos.</p>" +
    w("f11_neutro") +
    "<h5>Líneas de campo</h5>" +
    "<p>Las <b>líneas de campo</b> son curvas tangentes en cada punto a <b>g</b>. Reglas para dibujarlas: <b>entran</b> en las masas (el campo es atractivo; no hay «cargas negativas» gravitatorias de donde salgan); no se cortan nunca; cuanto más juntas, más intenso es el campo. Alrededor de una masa puntual son radiales hacia ella; cerca de la superficie de un planeta, vistas en un trozo pequeño, son <b>paralelas y equiespaciadas</b>: un campo uniforme de 9,8 N/kg hacia abajo.</p>" +
    w("f2_lineas") +
    "<h5>Ficha de contraste: campo gravitatorio y campo eléctrico (para el Tema 2)</h5>" +
    tabla(["Gravitatorio", "Eléctrico"], [
      ["Fuente: la masa (siempre positiva)", "Fuente: la carga (positiva o negativa)"],
      ["Solo atractivo", "Atractivo o repulsivo"],
      ["<i>g</i> = <i>GM</i>/<i>r</i>²", "<i>E</i> = <i>kQ</i>/<i>r</i>²"],
      ["Las líneas entran en las masas", "Salen de + y entran en −"],
      ["Muy débil (<i>G</i> = 6,67·10<sup>−11</sup>)", "Muy intenso (<i>k</i> = 9·10<sup>9</sup>)"]
    ], "q3t"));

  // ---------------------------------------------------------------- 3. Potencial y energía
  secciones[2] = env(
    "<h5>De dónde sale el signo menos</h5>" +
    "<p>Una fuerza conservativa permite definir una energía potencial con <b>W</b><sub>campo</sub> = −Δ<i>E</i><sub>p</sub>. Elegimos el origen de energías en el infinito (<i>E</i><sub>p</sub>(∞) = 0). Para traer una masa <i>m</i> desde el infinito hasta <i>r</i>, <b>el campo realiza trabajo positivo</b> (fuerza y desplazamiento van en el mismo sentido), así que Δ<i>E</i><sub>p</sub> = <i>E</i><sub>p</sub>(<i>r</i>) − 0 tiene que ser <b>negativa</b>: <i>E</i><sub>p</sub> = −<i>GMm</i>/<i>r</i>. Al acercarse a <i>M</i>, la energía potencial disminuye (se hace más negativa): la masa «cae» en un pozo.</p>" +
    "<p>El potencial es lo mismo pero por unidad de masa: <i>V</i> = <i>E</i><sub>p</sub>/<i>m</i> = −<i>GM</i>/<i>r</i> (J/kg). Fíjate en la diferencia: <b>g es un vector, V es un escalar</b>. Con varias masas, el potencial total es la <b>suma de números</b>: <i>V</i> = −<i>G</i>(<i>M</i><sub>1</sub>/<i>r</i><sub>1</sub> + <i>M</i><sub>2</sub>/<i>r</i><sub>2</sub>), sin descomponer en ejes.</p>" +
    "<h5>Trabajo del campo y trabajo de una fuerza externa</h5>" +
    tabla(["Quién trabaja", "Expresión", "Signo típico al alejarse de M"], [
      ["El campo gravitatorio", "<i>W</i><sub>campo</sub> = −Δ<i>E</i><sub>p</sub> = <i>m</i>(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>)", "negativo (el campo frena)"],
      ["Una fuerza externa (a velocidad constante)", "<i>W</i><sub>ext</sub> = +Δ<i>E</i><sub>p</sub>", "positivo (tú empujas)"]
    ], "q3t") +
    "<p>El trabajo del campo <b>no depende de la trayectoria</b>, solo de los puntos inicial y final (por eso es conservativo). Y a lo largo de una <b>superficie equipotencial</b> (<i>V</i> constante) el trabajo del campo es <b>cero</b>, porque Δ<i>V</i> = 0: las superficies equipotenciales son esferas concéntricas, siempre <b>perpendiculares a las líneas de campo</b>.</p>" +
    ojo("«La energía potencial es negativa» no significa que la masa tenga «energía menos que nada». Significa que está <b>ligada</b>: hay que aportar energía para sacarla hasta el infinito, donde <i>E</i><sub>p</sub> = 0. Y el campo siempre desplaza a las masas hacia donde <i>E</i><sub>p</sub> es menor (hacia <i>M</i>).") +
    "<h5>Por qué <i>mgh</i> es una aproximación</h5>" +
    "<p>Subir una masa desde <i>R</i> hasta <i>R</i> + <i>h</i> aumenta la energía potencial en Δ<i>E</i><sub>p</sub> = <i>GMm</i>(1/<i>R</i> − 1/(<i>R</i> + <i>h</i>)) = <i>GMm</i>·<i>h</i>/(<i>R</i>(<i>R</i> + <i>h</i>)). Si <i>h</i> ≪ <i>R</i>, el denominador es ≈ <i>R</i>² y, con <i>g</i><sub>0</sub> = <i>GM</i>/<i>R</i>², queda Δ<i>E</i><sub>p</sub> ≈ <i>m</i>·<i>g</i><sub>0</sub>·<i>h</i>. A 100 km de altura el error de usar <i>mgh</i> ya es de ≈ 1,5 %; a 6 000 km es enorme. Regla: <b>si el enunciado habla de satélites o de alturas comparables a R, usa −GMm/r</b>.</p>" +
    ejemplo("Trabajo al subir un satélite",
      "¿Qué trabajo hace el campo gravitatorio terrestre cuando un satélite de 500 kg pasa de la superficie a una altura <i>h</i> = <i>R</i><sub>T</sub>? ¿Qué trabajo debe hacer una fuerza externa para subirlo sin variar su energía cinética?",
      ["<b>Datos:</b> <i>m</i> = 500 kg; <i>r</i><sub>1</sub> = <i>R</i><sub>T</sub> = 6,37·10<sup>6</sup> m; <i>r</i><sub>2</sub> = <i>R</i><sub>T</sub> + <i>h</i> = 2<i>R</i><sub>T</sub>. Aquí <i>r</i><sub>2</sub> es la distancia al <b>centro</b>.",
       "<b>Planteamiento:</b> <i>W</i><sub>campo</sub> = −Δ<i>E</i><sub>p</sub> = −[<i>E</i><sub>p</sub>(<i>r</i><sub>2</sub>) − <i>E</i><sub>p</sub>(<i>r</i><sub>1</sub>)].",
       "<i>E</i><sub>p</sub>(<i>r</i><sub>1</sub>) = −<i>GM</i><sub>T</sub><i>m</i>/<i>R</i><sub>T</sub> = −6,67·10<sup>−11</sup>·5,97·10<sup>24</sup>·500/6,37·10<sup>6</sup> = −3,13·10<sup>10</sup> J; <i>E</i><sub>p</sub>(<i>r</i><sub>2</sub>) = la mitad en valor absoluto = −1,56·10<sup>10</sup> J.",
       "Δ<i>E</i><sub>p</sub> = −1,56·10<sup>10</sup> − (−3,13·10<sup>10</sup>) = +1,56·10<sup>10</sup> J. Por tanto <i>W</i><sub>campo</sub> = <b>−1,56·10<sup>10</sup> J</b> y <i>W</i><sub>ext</sub> = <b>+1,56·10<sup>10</sup> J</b>.",
       "<b>Interpretación:</b> el campo frena al satélite al subir (trabajo negativo) y nosotros ponemos la energía. Con <i>mgh</i> saldría 500·9,8·6,37·10<sup>6</sup> = 3,12·10<sup>10</sup> J: el doble, porque <i>g</i> disminuye con la altura y <i>mgh</i> no lo tiene en cuenta."]));

  // ---------------------------------------------------------------- 4. Kepler
  secciones[3] = env(
    "<h5>Las tres leyes de Kepler, con su porqué</h5>" +
    tabla(["Ley", "Enunciado", "Se explica por…"], [
      ["1.ª", "Los planetas describen <b>elipses</b> con el Sol en uno de los focos", "fuerza que decrece como 1/<i>r</i>²"],
      ["2.ª", "El radio vector barre <b>áreas iguales en tiempos iguales</b>", "conservación del <b>momento angular</b> (fuerza central)"],
      ["3.ª", "<i>T</i>² es proporcional a <i>a</i>³ (<i>a</i>: semieje mayor)", "gravitación + dinámica del movimiento circular"]
    ], "q3t") +
    "<h5>Momento angular: la clave para perihelio y afelio</h5>" +
    "<p><b>L</b> = <b>r</b> × <i>m</i><b>v</b>. Como la fuerza gravitatoria es central (<b>F</b> ∥ <b>r</b>), su momento respecto al Sol es <b>r</b> × <b>F</b> = 0, y entonces d<b>L</b>/d<i>t</i> = 0: <b>L es constante</b> (módulo, dirección y sentido). Dos consecuencias: la órbita es <b>plana</b> y la velocidad areolar, d<i>A</i>/d<i>t</i> = <i>L</i>/(2<i>m</i>), es constante (2.ª ley). En el perihelio y el afelio la velocidad es perpendicular al radio, así que |<b>L</b>| = <i>m</i>·<i>r</i>·<i>v</i> y</p>" +
    "<div class='formula-wrap'><div class='formula'><i>r</i><sub>p</sub>·<i>v</i><sub>p</sub> = <i>r</i><sub>a</sub>·<i>v</i><sub>a</sub></div></div>" +
    "<p>(la masa <i>m</i> se cancela). Cuanto más lejos, más lenta. Fíjate en lo que cambia y lo que no: en una órbita elíptica <b>no se conserva la velocidad</b> ni la energía cinética ni la potencial por separado; se conservan el <b>momento angular</b> y la <b>energía mecánica</b>.</p>" +
    w("f11_orbita") +
    "<h5>Tercera ley: de dónde sale y para qué sirve</h5>" +
    "<p>Para una órbita circular, la gravedad hace de fuerza centrípeta: <i>GMm</i>/<i>r</i>² = <i>m</i>·<i>v</i>²/<i>r</i> con <i>v</i> = 2π<i>r</i>/<i>T</i>. Despejando, <i>T</i>² = 4π²<i>r</i>³/(<i>GM</i>). La constante depende solo de la masa <b>central</b> <i>M</i>, no de la del satélite. Dos usos clásicos: (1) comparar dos satélites de un mismo astro, <i>T</i><sub>1</sub>²/<i>r</i><sub>1</sub>³ = <i>T</i><sub>2</sub>²/<i>r</i><sub>2</sub>³ (sin necesidad de <i>G</i> ni de <i>M</i>); (2) <b>pesar un astro</b> a partir del periodo y el radio de un satélite: <i>M</i> = 4π²<i>r</i>³/(<i>G</i>·<i>T</i>²). Para una elipse se sustituye <i>r</i> por el semieje mayor <i>a</i>.</p>" +
    w("f11_kepler3") +
    ejemplo("Pesar la Tierra con la Luna",
      "La Luna orbita la Tierra a 3,84·10<sup>8</sup> m con un periodo de 27,3 días. Calcula la masa de la Tierra.",
      ["<b>Datos:</b> <i>r</i> = 3,84·10<sup>8</sup> m; <i>T</i> = 27,3 d·86 400 s/d = 2,36·10<sup>6</sup> s.",
       "<b>Planteamiento:</b> fuerza gravitatoria = fuerza centrípeta ⇒ <i>M</i> = 4π²<i>r</i>³/(<i>G T</i>²).",
       "<b>Cálculo:</b> <i>r</i>³ = 5,66·10<sup>25</sup> m³; 4π²·5,66·10<sup>25</sup> = 2,23·10<sup>27</sup>; <i>G T</i>² = 6,67·10<sup>−11</sup>·5,57·10<sup>12</sup> = 3,72·10<sup>2</sup>; <i>M</i> = 2,23·10<sup>27</sup>/3,72·10<sup>2</sup> ≈ <b>6,0·10<sup>24</sup> kg</b>.",
       "<b>Interpretación:</b> coincide con la masa conocida de la Tierra (5,97·10<sup>24</sup> kg) con un 1 % de diferencia: la Luna «pesa» a la Tierra sin necesidad de balanza."]));

  // ---------------------------------------------------------------- 5. Energía orbital y escape
  secciones[4] = env(
    "<h5>Órbita circular: todo en función de <i>r</i></h5>" +
    "<p>De <i>GMm</i>/<i>r</i>² = <i>mv</i>²/<i>r</i> salen la velocidad orbital y la energía cinética; con <i>E</i><sub>p</sub> = −<i>GMm</i>/<i>r</i> sale la mecánica:</p>" +
    tabla(["Magnitud", "Expresión", "Al aumentar r…"], [
      ["Velocidad orbital", "<i>v</i> = √(<i>GM</i>/<i>r</i>)", "disminuye"],
      ["Periodo", "<i>T</i> = 2π√(<i>r</i>³/<i>GM</i>)", "aumenta"],
      ["Energía cinética", "<i>E</i><sub>c</sub> = <i>GMm</i>/2<i>r</i>", "disminuye"],
      ["Energía potencial", "<i>E</i><sub>p</sub> = −<i>GMm</i>/<i>r</i>", "aumenta (menos negativa)"],
      ["Energía mecánica", "<i>E</i><sub>m</sub> = −<i>GMm</i>/2<i>r</i>", "aumenta (menos negativa)"]
    ], "q3t") +
    "<p>Relaciones que te ahorran cuentas: <i>E</i><sub>m</sub> = −<i>E</i><sub>c</sub> = <i>E</i><sub>p</sub>/2. Ninguna depende de otra cosa que de <i>M</i>, <i>m</i> y <i>r</i>. Y la velocidad orbital no depende de la masa del satélite: un tornillo y la estación espacial a la misma altura van igual de rápido.</p>" +
    ojo("Un satélite que <b>sube</b> de órbita va <b>más despacio</b>, no más deprisa, aunque haya ganado energía mecánica. La energía que se le da se convierte en energía potencial (que aumenta el doble de lo que baja la cinética). Es la paradoja típica de «razone».") +
    w("f11_satelite") +
    "<h5>Cambio de órbita</h5>" +
    "<p>Para pasar de una órbita circular de radio <i>r</i><sub>1</sub> a otra de radio <i>r</i><sub>2</sub> &gt; <i>r</i><sub>1</sub> hay que aportar Δ<i>E</i><sub>m</sub> = <i>E</i><sub>m2</sub> − <i>E</i><sub>m1</sub> = (<i>GMm</i>/2)(1/<i>r</i><sub>1</sub> − 1/<i>r</i><sub>2</sub>) &gt; 0. Y para subir un satélite <b>desde el suelo</b> a una órbita hay que tener en cuenta que en el suelo (en reposo respecto al centro) la energía mecánica es −<i>GMm</i>/<i>R</i>, mientras que en órbita es −<i>GMm</i>/2<i>r</i>: la energía necesaria es la diferencia (se desprecia el giro de la Tierra, salvo que el enunciado lo pida). Juega con las dos órbitas:</p>" +
    w("f2_energia") +
    "<h5>Satélite geoestacionario</h5>" +
    "<p>Es el que tiene periodo <i>T</i> = 24 h y órbita ecuatorial, así que está siempre sobre el mismo punto de la Tierra (televisión, comunicaciones). De <i>T</i>² = 4π²<i>r</i>³/<i>GM</i> con <i>T</i> = 86 400 s: <i>r</i> = 4,22·10<sup>7</sup> m, es decir, <i>h</i> = <i>r</i> − <i>R</i><sub>T</sub> = 3,59·10<sup>7</sup> m ≈ 36 000 km sobre la superficie, con <i>v</i> = 3,07 km/s. Solo hay <b>un</b> radio posible: no se puede «colocar a otra altura» un satélite geoestacionario.</p>" +
    "<h5>Energía mecánica y tipo de trayectoria</h5>" +
    tabla(["Energía mecánica", "Tipo de movimiento", "Ejemplo"], [
      ["<i>E</i><sub>m</sub> &lt; 0", "ligado: órbita cerrada (circular o elíptica) o vuelve a caer", "planetas, satélites, la piedra que lanzas"],
      ["<i>E</i><sub>m</sub> = 0", "justo escapa: llega al infinito con <i>v</i> = 0 (parábola)", "lanzar con la velocidad de escape"],
      ["<i>E</i><sub>m</sub> &gt; 0", "escapa y llega al infinito con velocidad (hipérbola)", "sondas interplanetarias"]
    ], "q3t") +
    "<h5>Velocidad de escape y alturas máximas</h5>" +
    "<p>Es la velocidad mínima para que una masa lanzada desde la superficie llegue al infinito con velocidad cero: <i>E</i><sub>m</sub> = ½<i>mv</i><sub>e</sub>² − <i>GMm</i>/<i>R</i> = 0 ⇒ <i>v</i><sub>e</sub> = √(2<i>GM</i>/<i>R</i>) = √2·<i>v</i><sub>orbital rasante</sub>. Para la Tierra, 1,12·10<sup>4</sup> m/s; para la Luna, 2,37·10<sup>3</sup> m/s (por eso la Luna no retiene atmósfera). Y si se lanza con una velocidad <i>menor</i>, la <b>altura máxima</b> sale de conservar la energía mecánica: ½<i>v</i><sub>0</sub>² − <i>GM</i>/<i>R</i> = −<i>GM</i>/<i>r</i><sub>máx</sub>.</p>" +
    w("f11_escape") +
    ojo("La velocidad de escape es el doble de energía que la órbita rasante, no el doble de velocidad: <i>v</i><sub>e</sub> = √2·<i>v</i><sub>orb</sub> ≈ 1,41·<i>v</i><sub>orb</sub>. Tampoco depende de la masa del objeto que escapa ni de la dirección del lanzamiento (si se desprecia la atmósfera).") +
    "<h5>Agujeros negros</h5>" +
    "<p>Si la velocidad de escape desde una superficie llegara a ser <i>c</i> = 3·10<sup>8</sup> m/s, ni la luz escaparía. Igualando √(2<i>GM</i>/<i>R</i>) = <i>c</i> aparece el radio de Schwarzschild, <i>R</i><sub>s</sub> = 2<i>GM</i>/<i>c</i>²: para el Sol, 2,95 km; para la Tierra, unos 9 mm. (Es un cálculo ilustrativo: la descripción rigurosa es de la relatividad general.)</p>");

  // ---------------------------------------------------------------- 6. Cosmología
  secciones[5] = env(
    "<h5>Corrimiento al rojo y ley de Hubble, con cifras</h5>" +
    "<p>El corrimiento al rojo se mide con <i>z</i> = (λ<sub>obs</sub> − λ<sub>0</sub>)/λ<sub>0</sub>; para velocidades pequeñas frente a <i>c</i>, <i>z</i> ≈ <i>v</i>/<i>c</i>. En 1929 Edwin Hubble (con datos de Slipher y la interpretación previa de Lemaître, 1927) halló que <i>v</i> = <i>H</i><sub>0</sub>·<i>d</i>, con <i>H</i><sub>0</sub> ≈ 70 km/s por megaparsec (1 Mpc ≈ 3,1·10<sup>22</sup> m). Una galaxia a 100 Mpc se aleja a unos 7 000 km/s. Como 1/<i>H</i><sub>0</sub> ≈ 1,4·10<sup>10</sup> años, da un orden de magnitud de la edad del universo, coherente con los 13 800 millones de años.</p>" +
    "<h5>Tres pruebas del Big Bang</h5>" +
    tabla(["Evidencia", "Qué se observa"], [
      ["Expansión", "las galaxias se alejan más rápido cuanto más lejos (Hubble)"],
      ["Fondo cósmico de microondas", "radiación a 2,7 K llegando de todas partes (Penzias y Wilson, 1965): la luz «enfriada» del universo joven"],
      ["Abundancia de elementos ligeros", "≈ 75 % de H y ≈ 25 % de He en masa, como predice la nucleosíntesis primordial"]
    ], "q3t") +
    "<p>Otra pista de la gravitación a gran escala: las estrellas del borde de las galaxias giran más rápido de lo que la materia visible permite. Se explica con <b>materia oscura</b>, que solo notamos por su gravedad. Para la PAU basta con saber que es una hipótesis, de qué observación nace y que no es lo mismo que la energía oscura (que se asocia a la aceleración de la expansión).</p>");

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "7. Problema PAU 1: campo y potencial de dos masas", html: env(
    "<p>Es el problema más repetido del tema. Fíjate en el orden: dibujo, módulos, vectores, suma, potencial.</p>" +
    ejemplo("Dos masas iguales y un punto fuera de la recta",
      "Dos masas iguales de 3·10<sup>24</sup> kg están en los puntos A(−4·10<sup>7</sup>, 0) m y B(4·10<sup>7</sup>, 0) m. Calcula en P(0, 3·10<sup>7</sup>) m: a) el campo gravitatorio, b) el potencial, c) el trabajo del campo para llevar 10 kg desde P hasta el origen.",
      ["<b>Esquema:</b> P está en el eje y; las distancias a A y B son iguales: <i>r</i> = √((4·10<sup>7</sup>)² + (3·10<sup>7</sup>)²) = 5·10<sup>7</sup> m. Los dos campos apuntan hacia sus masas (abajo y hacia cada lado).",
       "<b>a) Módulos:</b> <i>g</i><sub>1</sub> = <i>g</i><sub>2</sub> = <i>GM</i>/<i>r</i>² = 6,67·10<sup>−11</sup>·3·10<sup>24</sup>/(5·10<sup>7</sup>)² = 8,00·10<sup>−2</sup> m/s².",
       "<b>Componentes:</b> el ángulo con la vertical cumple cos α = 3/5 y sen α = 4/5. <b>g</b><sub>1</sub> = 0,08·(4/5, −3/5) = (0,064, −0,048); <b>g</b><sub>2</sub> = (−0,064, −0,048) m/s².",
       "<b>Suma:</b> las componentes horizontales se anulan por simetría: <b>g</b> = (0, −0,096) m/s², es decir, |<b>g</b>| = 9,6·10<sup>−2</sup> m/s² hacia el origen (nota: 0,096 ≠ 0,16 = <i>g</i><sub>1</sub> + <i>g</i><sub>2</sub>).",
       "<b>b) Potencial (suma de escalares):</b> <i>V</i> = 2·(−<i>GM</i>/<i>r</i>) = −2·6,67·10<sup>−11</sup>·3·10<sup>24</sup>/5·10<sup>7</sup> = <b>−8,0·10<sup>6</sup> J/kg</b>.",
       "<b>c)</b> En el origen <i>r</i> = 4·10<sup>7</sup> m para cada masa: <i>V</i><sub>0</sub> = −2·6,67·10<sup>−11</sup>·3·10<sup>24</sup>/4·10<sup>7</sup> = −1,0·10<sup>7</sup> J/kg. <i>W</i> = <i>m</i>(<i>V</i><sub>P</sub> − <i>V</i><sub>0</sub>) = 10·(−8,0·10<sup>6</sup> + 1,0·10<sup>7</sup>) = <b>+2,0·10<sup>7</sup> J</b>.",
       "<b>Interpretación:</b> el trabajo es positivo: el campo «tira» de la masa hacia el origen, donde el potencial es menor (más negativo)."])) });

  nuevas.push({ h: "8. Problema PAU 2: satélite, energía y cambio de órbita", html: env(
    ejemplo("Un satélite de 500 kg alrededor de la Tierra",
      "Un satélite de 500 kg describe una órbita circular de radio 2<i>R</i><sub>T</sub> alrededor de la Tierra. Calcula: a) su velocidad y su periodo, b) su energía mecánica, c) la energía que hay que comunicarle para pasarlo a una órbita de radio 4<i>R</i><sub>T</sub>, d) razona cómo cambian <i>E</i><sub>c</sub> y <i>E</i><sub>p</sub>.",
      ["<b>Datos:</b> <i>r</i><sub>1</sub> = 2<i>R</i><sub>T</sub> = 1,274·10<sup>7</sup> m; <i>r</i><sub>2</sub> = 4<i>R</i><sub>T</sub> = 2,548·10<sup>7</sup> m; <i>GM</i><sub>T</sub> = 6,67·10<sup>−11</sup>·5,97·10<sup>24</sup> = 3,982·10<sup>14</sup> m³/s². (¡Radio de la órbita, <b>no</b> altura!)",
       "<b>a)</b> <i>v</i> = √(<i>GM</i>/<i>r</i><sub>1</sub>) = √(3,982·10<sup>14</sup>/1,274·10<sup>7</sup>) = <b>5,59·10<sup>3</sup> m/s</b>. <i>T</i> = 2π<i>r</i><sub>1</sub>/<i>v</i> = 2π·1,274·10<sup>7</sup>/5,59·10<sup>3</sup> = 1,43·10<sup>4</sup> s ≈ <b>3,98 h</b>.",
       "<b>b)</b> <i>E</i><sub>m1</sub> = −<i>GMm</i>/2<i>r</i><sub>1</sub> = −3,982·10<sup>14</sup>·500/(2·1,274·10<sup>7</sup>) = <b>−7,81·10<sup>9</sup> J</b>.",
       "<b>c)</b> <i>E</i><sub>m2</sub> = −<i>GMm</i>/2<i>r</i><sub>2</sub> = −3,91·10<sup>9</sup> J. Δ<i>E</i><sub>m</sub> = <i>E</i><sub>m2</sub> − <i>E</i><sub>m1</sub> = <b>+3,91·10<sup>9</sup> J</b> (la mitad en valor absoluto de <i>E</i><sub>m1</sub>, porque <i>r</i> se duplica).",
       "<b>d)</b> <i>E</i><sub>c</sub> = −<i>E</i><sub>m</sub> pasa de +7,81·10<sup>9</sup> a +3,91·10<sup>9</sup> J (<b>disminuye</b>, va más lento); <i>E</i><sub>p</sub> = 2<i>E</i><sub>m</sub> pasa de −1,56·10<sup>10</sup> a −7,81·10<sup>9</sup> J (<b>aumenta</b>). Aumenta más la <i>E</i><sub>p</sub> (7,81·10<sup>9</sup>) de lo que disminuye la <i>E</i><sub>c</sub> (3,91·10<sup>9</sup>): la diferencia es la energía aportada.",
       "<b>Interpretación:</b> subir de órbita cuesta energía, y el satélite acaba <b>más lento</b>. Comprobación: Δ<i>E</i><sub>p</sub> + Δ<i>E</i><sub>c</sub> = 7,81·10<sup>9</sup> − 3,91·10<sup>9</sup> = 3,91·10<sup>9</sup> J ✓."]) +
    ejemplo("Altura máxima y velocidad de escape",
      "Se lanza verticalmente desde la superficie terrestre una sonda con <i>v</i><sub>0</sub> = 5 000 m/s. Calcula la altura máxima (sin rozamiento) y compárala con la que daría <i>h</i> = <i>v</i><sub>0</sub>²/2<i>g</i>. ¿Y con qué velocidad se escaparía?",
      ["<b>Planteamiento:</b> la energía mecánica se conserva: ½<i>v</i><sub>0</sub>² − <i>GM</i>/<i>R</i><sub>T</sub> = −<i>GM</i>/<i>r</i><sub>máx</sub>.",
       "½<i>v</i><sub>0</sub>² = 1,25·10<sup>7</sup> J/kg; <i>GM</i>/<i>R</i><sub>T</sub> = 6,25·10<sup>7</sup> J/kg. Luego <i>E</i><sub>m</sub>/<i>m</i> = −5,00·10<sup>7</sup> J/kg &lt; 0: <b>ligada</b>, volverá a caer.",
       "<i>r</i><sub>máx</sub> = <i>GM</i>/(5,00·10<sup>7</sup>) = 7,96·10<sup>6</sup> m ⇒ <i>h</i> = <i>r</i><sub>máx</sub> − <i>R</i><sub>T</sub> = <b>1,59·10<sup>6</sup> m</b>.",
       "Con <i>g</i> constante: <i>h</i> = 5000²/(2·9,8) = 1,28·10<sup>6</sup> m: un 20 % menos, porque <i>g</i> decrece al subir.",
       "<b>Escape:</b> <i>v</i><sub>e</sub> = √(2<i>GM</i>/<i>R</i>) = <b>1,12·10<sup>4</sup> m/s</b> (11,2 km/s): hacen falta más del doble de velocidad que los 5 km/s del lanzamiento."]) +
    ojo("La altura no es proporcional a <i>v</i><sub>0</sub>, porque <i>g</i> cambia con la altura. Con <i>v</i><sub>0</sub> = 10 km/s la sonda alcanza ≈ 2,5·10<sup>7</sup> m, unas 16 veces más que con 5 km/s, y muy cerca ya de la velocidad de escape el resultado se dispara.")) });

  nuevas.push({ h: "9. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<h5>Cuestiones teóricas de «razone»</h5>" +
    tabla(["Pregunta típica", "Respuesta en una línea (argumento clave)"], [
      ["¿Por qué la energía mecánica de un satélite es negativa?", "Porque está ligado: <i>E</i><sub>m</sub> = −<i>GMm</i>/2<i>r</i> = −<i>E</i><sub>c</sub>; hay que aportar |<i>E</i><sub>m</sub>| para llevarlo al infinito (<i>E</i><sub>m</sub> = 0)."],
      ["¿Puede haber un punto donde g = 0 y V ≠ 0?", "Sí: el punto neutro entre dos masas; <i>V</i> es suma de números negativos y nunca se anula."],
      ["¿Qué trabajo se realiza al mover una masa sobre una equipotencial?", "Cero: <i>W</i> = <i>m</i>(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>) = 0; la fuerza es perpendicular al desplazamiento."],
      ["¿Un satélite que sube de órbita va más rápido?", "No: <i>v</i> = √(<i>GM</i>/<i>r</i>) disminuye; gana <i>E</i><sub>p</sub> y pierde <i>E</i><sub>c</sub>."],
      ["¿Depende la velocidad de escape de la masa del cuerpo?", "No: <i>m</i> se cancela al igualar <i>E</i><sub>m</sub> = 0; depende de <i>M</i> y <i>R</i> del astro."],
      ["¿Por qué un planeta va más rápido en el perihelio?", "Se conserva <i>L</i> = <i>m r v</i>: si <i>r</i> baja, <i>v</i> sube."]
    ], "q3t") +
    "<h5>Plantilla para responder bien</h5>" +
    "<ol><li><b>Dibujo</b> con ejes, masas y vectores.</li><li><b>Principio o ley</b> que usas (gravitación, conservación de la energía o de <i>L</i>, 3.ª ley).</li><li><b>Fórmula literal</b> antes de sustituir; después números con unidades del SI.</li><li><b>Signo</b> y sentido del resultado.</li><li><b>Una frase</b> que diga qué significa.</li></ol>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis1a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
