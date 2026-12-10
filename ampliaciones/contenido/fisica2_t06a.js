/* ============================================================
   Física II · ampliaciones · Tema 6: Ondas electromagnéticas
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t06b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t6.js: f2_ondaem, f2_espectro, f2_medio, f2_dispersion, f2_young.
   Constantes (las de los exámenes de Madrid): c = 3·10⁸ m/s; μ₀ = 4π·10⁻⁷ T·m/A; ε₀ = 8,85·10⁻¹² C²/(N·m²); h = 6,63·10⁻³⁴ J·s; e = 1,6·10⁻¹⁹ C.

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. E y B perpendiculares entre sí y a la propagación, en fase; el sentido de avance es el de E×B → sección 1 + f2_ondaem + problema 1.
   2. c = 1/√(μ₀ε₀) y E₀ = c·B₀ (de dónde sale c, y que no depende de f) → sección 1 + problema 1.
   3. Ecuación de la onda EM: leer ω, k, f, λ, sentido y calcular B a partir de E → sección 1 + problema 1.
   4. Espectro: orden de bandas y órdenes de magnitud de λ y f; qué es más energético → sección 2 + f2_espectro + problema 2.
   5. Energía del fotón E = h·f (en J y en eV) como puente al tema 9 → sección 2 + problema 2.
   6. Cambio de medio: f no cambia; v = c/n y λ = λ₀/n → sección 4 + f2_medio + problema 3.
   7. Dispersión: n depende de λ; por qué el prisma separa colores → sección 5 + f2_dispersion.
   8. Interferencia de Young: Δr = nλ / (n+½)λ, interfranja i = λD/d, y qué pasa en agua → sección 7 + f2_young + problema 4.
   9. Difracción: se nota cuando la abertura es del orden de λ; el máximo central se ensancha al estrechar la rendija → sección 7 + f2_young.
   10. Polarización (ampliación; prueba la transversalidad; ley de Malus) → sección 6.
   Nota de alcance: la reflexión y refracción con ángulos (ley de Snell, ángulo límite, lentes) son del tema 7; aquí sólo incidencia normal.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t6/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Naturaleza
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Velocidad de la luz en el vacío, <i>c</i>", "3·10<sup>8</sup> m/s"],
      ["Permeabilidad del vacío, <i>μ</i><sub>0</sub>", "4π·10<sup>−7</sup> T·m/A"],
      ["Permitividad del vacío, <i>ε</i><sub>0</sub> (= 1/4π<i>k</i>)", "8,85·10<sup>−12</sup> C²/(N·m²)"],
      ["Constante de Planck, <i>h</i>", "6,63·10<sup>−34</sup> J·s"],
      ["Carga del electrón, <i>e</i> (1 eV = 1,6·10<sup>−19</sup> J)", "1,6·10<sup>−19</sup> C"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. Con ellos, 1/√(<i>μ</i><sub>0</sub><i>ε</i><sub>0</sub>) = 2,998·10<sup>8</sup> m/s ≈ 3·10<sup>8</sup> m/s: la diferencia es de un 0,05 %, dentro de la tolerancia de la corrección.</p>" +
    "<h5>Cómo se llegó a la idea: Maxwell y Hertz</h5>" +
    "<p>En los temas 3 y 4 viste dos hechos: una carga que se mueve crea un campo magnético, y un campo magnético que <b>varía</b> crea un campo eléctrico (inducción de Faraday). En 1865 <b>James Clerk Maxwell</b> añadió la pieza que faltaba: un campo eléctrico que <b>varía</b> crea un campo magnético. Con las dos «varía → crea» juntas, cada campo alimenta al otro y la perturbación puede <b>avanzar sola por el espacio vacío</b>, como una ola que se sostiene a sí misma. Maxwell calculó la velocidad de esa onda y obtuvo</p>" +
    "<div class='formula-wrap'><div class='formula'><i>c</i> = 1/√(<i>μ</i><sub>0</sub>·<i>ε</i><sub>0</sub>) = 1/√(4π·10<sup>−7</sup>·8,85·10<sup>−12</sup>) ≈ 3·10<sup>8</sup> m/s</div></div>" +
    "<p>un número que ya se conocía por medidas astronómicas y de laboratorio… ¡como la velocidad de la <b>luz</b>! Concluyó que la luz es una onda electromagnética. En 1887 <b>Heinrich Hertz</b> generó y detectó ondas de radio en el laboratorio y comprobó que se reflejan, refractan e interfieren como la luz. Fíjate en lo importante: la velocidad de la onda sale sólo de dos constantes del vacío (<i>μ</i><sub>0</sub> y <i>ε</i><sub>0</sub>); por eso es la <b>misma para todas las frecuencias</b>.</p>" +
    "<h5>Cómo es una onda electromagnética plana</h5>" +
    "<ul>" +
    "<li><b>Transversal</b>: <b>E</b> y <b>B</b> son perpendiculares entre sí y a la dirección de propagación.</li>" +
    "<li><b>En fase</b>: E y B alcanzan sus máximos y se anulan <b>a la vez</b> (no hay desfase entre ellos).</li>" +
    "<li>El sentido de avance es el del producto vectorial <b>E × B</b> (vector de Poynting). Si <b>E</b> apunta a +y y <b>B</b> a +z, la onda avanza hacia +x (ĵ × k̂ = î).</li>" +
    "<li>Sus módulos están ligados: <b>E₀ = c·B₀</b>, y en cada instante <i>E</i> = <i>c</i>·<i>B</i>.</li>" +
    "<li>No necesita medio: se propaga en el vacío (por eso nos llega el Sol). Es la gran diferencia con las ondas mecánicas del tema 5.</li>" +
    "</ul>" +
    "<p>Para una onda plana que avanza hacia +x, con <b>E</b> en el eje y y <b>B</b> en el eje z:</p>" +
    "<div class='formula-wrap'><div class='formula'><b>E</b>(<i>x</i>,<i>t</i>) = <i>E</i><sub>0</sub>·sen(<i>ωt</i> − <i>kx</i>) <b>ĵ</b> &nbsp; · &nbsp; <b>B</b>(<i>x</i>,<i>t</i>) = <i>B</i><sub>0</sub>·sen(<i>ωt</i> − <i>kx</i>) <b>k̂</b> &nbsp; · &nbsp; <i>E</i><sub>0</sub> = <i>c</i>·<i>B</i><sub>0</sub></div></div>" +
    "<p>Es la misma ecuación de onda armónica del tema 5, con <i>ω</i> = 2π<i>f</i>, <i>k</i> = 2π/<i>λ</i> y <i>v</i> = <i>ω</i>/<i>k</i> = <i>λf</i> = <i>c</i>. Si la fase fuera <i>ωt</i> + <i>kx</i>, la onda viajaría hacia −x. Mueve las frecuencias en el simulador y comprueba que cambia λ pero no c ni la relación entre E y B:</p>" +
    w("f2_ondaem") +
    ojo("La relación E₀ = c·B₀ no sale de pura casualidad de unidades: en una onda electromagnética <b>B es mucho más pequeño</b> que E en números (E = 30 V/m ⇒ B = 10<sup>−7</sup> T, una diezmillonésima de tesla; el campo magnético terrestre es de unos 5·10<sup>−5</sup> T). Por eso, a efectos de fuerza sobre una carga, domina casi siempre E.") +
    "<h5>Energía que transporta</h5>" +
    "<p>Una onda EM transporta <b>energía</b> (por eso el Sol calienta) y <b>cantidad de movimiento</b>, sin transportar materia. La <b>intensidad</b> es la potencia que atraviesa cada metro cuadrado perpendicular a la propagación. Su valor medio, en función de la amplitud del campo eléctrico, es</p>" +
    "<div class='formula-wrap'><div class='formula'><i>I</i> = ½·<i>ε</i><sub>0</sub>·<i>c</i>·<i>E</i><sub>0</sub>² &nbsp; (W/m²) &nbsp; · &nbsp; para una fuente puntual: <i>I</i> = <i>P</i>/(4π<i>r</i>²)</div></div>" +
    "<p>Igual que con el sonido (tema 5): <b>la energía es proporcional al cuadrado de la amplitud</b> (<i>I</i> ∝ <i>E</i>₀²), así que doblar el campo eléctrico cuadruplica la intensidad; y al alejarse del foco <i>I</i> baja como 1/<i>r</i>² y <i>E</i>₀ como 1/<i>r</i>. (Esta fórmula de la intensidad en función de ε₀ es ampliación: en Madrid suele bastar con saber que <i>I</i> ∝ <i>E</i>₀².)</p>"
  );

  // ---------------------------------------------------------------- 2. Espectro
  secciones[1] = env(
    "<h5>Un solo fenómeno, muchos nombres</h5>" +
    "<p>Radio, microondas, luz visible o rayos X son <b>lo mismo</b>: ondas electromagnéticas. Se distinguen sólo por su frecuencia (o λ). Como <i>c</i> es fija, <i>λ</i> = <i>c</i>/<i>f</i>: a más frecuencia, menos longitud de onda. Los órdenes de magnitud que conviene tener memorizados (los límites exactos cambian de un libro a otro):</p>" +
    tabla(["Banda", "Longitud de onda λ", "Frecuencia f", "Ejemplo cotidiano"], [
      ["Ondas de radio", "&gt; 1 m (hasta km)", "&lt; 3·10<sup>8</sup> Hz", "radio FM (100 MHz, λ = 3 m), AM"],
      ["Microondas", "1 mm – 1 m", "3·10<sup>8</sup> – 3·10<sup>11</sup> Hz", "horno y wifi (2,45 GHz, λ = 12 cm), móvil, radar"],
      ["Infrarrojo", "750 nm – 1 mm", "3·10<sup>11</sup> – 4·10<sup>14</sup> Hz", "calor de una estufa, mando de la tele"],
      ["Luz visible", "380 – 750 nm", "4·10<sup>14</sup> – 8·10<sup>14</sup> Hz", "rojo (700 nm) a violeta (400 nm)"],
      ["Ultravioleta", "10 – 380 nm", "8·10<sup>14</sup> – 3·10<sup>16</sup> Hz", "bronceado, esterilizar"],
      ["Rayos X", "10 pm – 10 nm", "3·10<sup>16</sup> – 3·10<sup>19</sup> Hz", "radiografías"],
      ["Rayos γ", "&lt; 10 pm", "&gt; 3·10<sup>19</sup> Hz", "núcleos radiactivos, radioterapia"]
    ], "q3t") +
    "<p>Fíjate en las escalas: del radio a los rayos γ la longitud de onda baja de kilómetros a una billonésima de metro (más de <b>15 órdenes de magnitud</b>), y la luz visible, lo único que ve el ojo, ocupa una franja minúscula (menos de una octava: de 380 a 750 nm). Explora el espectro completo en escala logarítmica:</p>" +
    w("f2_espectro") +
    "<h5>La energía depende de la frecuencia: E = h·f</h5>" +
    "<p>La radiación electromagnética se emite y se absorbe en «paquetes» de energía llamados <b>fotones</b> (lo verás con detalle en el tema 9). La energía de cada fotón es proporcional a la frecuencia:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>E</i> = <i>h</i>·<i>f</i> = <i>h</i>·<i>c</i>/<i>λ</i> &nbsp; · &nbsp; <i>h</i> = 6,63·10<sup>−34</sup> J·s &nbsp; · &nbsp; 1 eV = 1,6·10<sup>−19</sup> J</div></div>" +
    "<p>Conclusión que cae en el examen: <b>mayor frecuencia ⇒ menor λ ⇒ mayor energía por fotón</b>. Un fotón de luz verde (500 nm, 6·10<sup>14</sup> Hz) lleva 4,0·10<sup>−19</sup> J ≈ 2,5 eV; uno de radio FM, 6,6·10<sup>−26</sup> J, es unas 6·10<sup>6</sup> veces más pequeño. Por eso los rayos X y γ y la parte alta del ultravioleta (fotones de decenas o miles de eV, capaces de arrancar electrones de los átomos) son <b>ionizantes</b> y peligrosos, y las ondas de radio no. Ojo: la potencia total no es lo mismo que la energía de un fotón. Un horno de microondas calienta mucho con fotones poco energéticos porque lanza una cantidad enorme de ellos.</p>" +
    ojo("Un truco para ordenar bandas: «<b>R</b>adio, <b>M</b>icroondas, <b>I</b>nfrarrojo, <b>V</b>isible, <b>U</b>ltravioleta, <b>X</b>, <b>G</b>amma» (de menor a mayor frecuencia y energía; de mayor a menor λ). Cuidado con el orden al revés: preguntan «de mayor a menor longitud de onda» tanto como «de menor a mayor energía».")
  );

  // ---------------------------------------------------------------- 3. Fenómenos (ampliación de la sección original)
  secciones[2] = env(
    "<p>Estos cuatro fenómenos son la prueba de que la luz se comporta como una onda. En las secciones siguientes los desarrollamos con números: <b>medios materiales e índice de refracción</b> (4), <b>dispersión</b> (5), <b>polarización</b> (6) e <b>interferencia y difracción</b> (7). Un resumen de lo que debes saber de cada uno:</p>" +
    tabla(["Fenómeno", "Qué ocurre con la luz", "Qué hay que saber"], [
      ["Reflexión", "rebota en una superficie", "ángulo de incidencia = de reflexión (con ángulos, tema 7)"],
      ["Refracción", "pasa a otro medio y cambia de v y λ", "<i>f</i> no cambia; <i>n</i> = <i>c</i>/<i>v</i>; <i>λ</i> = <i>λ</i><sub>0</sub>/<i>n</i> (sección 4)"],
      ["Interferencia", "dos ondas coherentes se suman", "constructiva si Δ<i>r</i> = <i>mλ</i>; destructiva si Δ<i>r</i> = (<i>m</i>+½)<i>λ</i> (sección 7)"],
      ["Difracción", "se abre al pasar por una rendija u obstáculo", "notable si el tamaño ≈ <i>λ</i> (sección 7)"]
    ], "q3t") +
    "<p>Que la luz interfiera y se difracte fue la gran prueba de su naturaleza ondulatoria (Young, 1801); que arranque electrones de un metal con energía <i>hf</i> (tema 9) obligará a añadir la naturaleza corpuscular: la luz se comporta como onda al propagarse y como partículas (fotones) al interaccionar con la materia.</p>"
  );

  var nuevas = [];

  // ---------------------------------------------------------------- 4. Medios
  nuevas.push({ h: "4. La luz en un medio material: índice de refracción", html: env(
    "<p>En el vacío todas las ondas electromagnéticas viajan a <i>c</i>. En un medio material (aire, agua, vidrio) la onda avanza <b>más despacio</b>: la luz hace vibrar los electrones del material y esa interacción la frena. Se mide con el <b>índice de refracción</b>:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>n</i> = <i>c</i>/<i>v</i> &nbsp; ≥ 1 &nbsp; · &nbsp; <i>v</i> = <i>c</i>/<i>n</i></div></div>" +
    tabla(["Medio", "n (aprox.)", "v = c/n"], [
      ["Vacío", "1 (exacto)", "3,00·10<sup>8</sup> m/s"],
      ["Aire", "1,0003 ≈ 1", "≈ 3,00·10<sup>8</sup> m/s"],
      ["Agua", "1,33", "2,26·10<sup>8</sup> m/s"],
      ["Vidrio", "1,5", "2,0·10<sup>8</sup> m/s"],
      ["Diamante", "2,42", "1,24·10<sup>8</sup> m/s"]
    ], "q3t") +
    "<h5>Lo que cambia y lo que no, al entrar en el medio</h5>" +
    "<p>Imagina un tren de ondas que llega a una frontera. Los cambios de campo que llegan por un lado salen por el otro al mismo ritmo, así que <b>la frecuencia no cambia</b>: la fija la fuente. Lo que cambia es la velocidad y, como <i>v</i> = <i>λf</i> con <i>f</i> constante, también la longitud de onda:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>f</i> = constante &nbsp; · &nbsp; <i>v</i> = <i>c</i>/<i>n</i> &nbsp; · &nbsp; <i>λ</i> = <i>v</i>/<i>f</i> = <i>λ</i><sub>0</sub>/<i>n</i></div></div>" +
    "<p>(λ₀ es la longitud de onda en el vacío.) Como <i>n</i> ≥ 1, en el medio la luz va más lenta y su λ es <b>menor</b>. Ejemplo: luz roja de 700 nm en agua tiene λ = 700/1,33 = 526 nm, pero sigue siendo <b>roja</b>, porque el color lo da la frecuencia (4,3·10<sup>14</sup> Hz), no la longitud de onda. Compruébalo:</p>" +
    w("f2_medio") +
    "<h5>Camino óptico (idea útil para interferencias)</h5>" +
    "<p>Si la luz recorre una distancia <i>L</i> dentro de un material de índice <i>n</i>, en ella caben <i>L</i>/(<i>λ</i><sub>0</sub>/<i>n</i>) = <i>nL</i>/<i>λ</i><sub>0</sub> longitudes de onda: es como si hubiera recorrido <i>nL</i> en el vacío (<b>camino óptico</b>). Y tarda <i>t</i> = <i>L</i>/<i>v</i> = <i>nL</i>/<i>c</i>. Una lámina de vidrio de 2 mm contiene 5 000 longitudes de onda de 600 nm (<i>n</i> = 1,5; <i>λ</i> = 400 nm), frente a 3 333 en el vacío.</p>" +
    ojo("Tres errores muy repetidos: (1) «al entrar en el agua cambia la frecuencia» (no: v y λ); (2) «la luz va más rápido en un medio más denso» (al revés: más lenta, <i>n</i> ≥ 1); (3) «λ aumenta» (disminuye en el factor <i>n</i>). Y el color <b>no</b> depende de λ en el medio, sino de <i>f</i>.") +
    "<p><b>Convenios que verás en los libros</b>: algunos escriben la longitud de onda «en el aire» como si fuera la del vacío (vale, porque <i>n</i><sub>aire</sub> = 1,0003); otros usan 2,998·10<sup>8</sup> m/s. Con los datos del examen, <i>c</i> = 3·10<sup>8</sup> m/s.</p>"
  ) });

  // ---------------------------------------------------------------- 5. Dispersión
  nuevas.push({ h: "5. Dispersión de la luz", html: env(
    "<p>El índice de refracción de un material <b>depende de la longitud de onda</b>: <i>n</i> = <i>n</i>(<i>λ</i>). En el vidrio o el agua, el violeta (λ pequeña) tiene un <i>n</i> algo mayor que el rojo (λ grande). Es la <b>dispersión</b>. En el vacío no existe: todas las frecuencias van a <i>c</i>.</p>" +
    w("f2_dispersion") +
    "<p>Consecuencias:</p>" +
    "<ul><li>Cada color tiene su <i>v</i> = <i>c</i>/<i>n</i> en el material: el violeta va un poquito más lento que el rojo, y por eso se <b>desvía más</b> al pasar de un medio a otro con ángulo (tema 7). Esa es la razón del <b>prisma</b> separando la luz blanca en colores y del <b>arco iris</b> (gotas de lluvia).</li>" +
    "<li>La luz blanca es una mezcla de todas las frecuencias visibles; un prisma no «crea» los colores, los <b>separa</b>.</li>" +
    "<li>Un láser (luz de una sola frecuencia) se llama <b>monocromática</b>; la luz del Sol, no.</li>" +
    "<li>Al cambiar de medio, la que se conserva es la <b>frecuencia</b>; la dispersión explica que, para un mismo ángulo de entrada, cada frecuencia salga con distinto ángulo.</li></ul>" +
    "<p>Una fórmula empírica sencilla (ley de Cauchy) describe el efecto en la zona visible: <i>n</i>(<i>λ</i>) = <i>A</i> + <i>B</i>/<i>λ</i>². Para el vidrio crown, <i>n</i> ≈ 1,531 a 400 nm y 1,513 a 700 nm: una diferencia del 1 %, suficiente para ver los colores. (No necesitas la fórmula para el examen: sólo la idea.)</p>"
  ) });

  // ---------------------------------------------------------------- 6. Polarización
  nuevas.push({ h: "6. Polarización (ampliación)", html: env(
    "<p><i>Esta sección es ampliación: en la PAU de Madrid casi nunca se pide cálculo con polarización, pero sirve para entender por qué la luz es una onda transversal.</i></p>" +
    "<p>En una onda EM el campo <b>E</b> vibra siempre perpendicular a la propagación, pero puede hacerlo en cualquier dirección de ese plano. La luz del Sol o de una bombilla es <b>no polarizada</b>: E vibra en todas las direcciones a la vez. Un <b>polarizador</b> (filtro de las gafas de sol polarizadas) sólo deja pasar la componente de <b>E</b> paralela a su eje; la luz que sale está <b>polarizada linealmente</b>. Esto sólo es posible con ondas <b>transversales</b>: una onda longitudinal (el sonido) no se puede polarizar. Fue la prueba de que la luz es transversal.</p>" +
    "<div class='formula-wrap'><div class='formula'>No polarizada → polarizador: <i>I</i> = <i>I</i><sub>0</sub>/2 &nbsp; · &nbsp; ley de Malus: <i>I</i> = <i>I</i><sub>pol</sub>·cos²<i>θ</i></div></div>" +
    "<p>donde <i>θ</i> es el ángulo entre la dirección de polarización de la luz que llega y el eje del segundo polarizador (analizador). Con θ = 0 pasa todo; con θ = 90° (polarizadores cruzados) no pasa nada. Ejemplo: luz natural de intensidad 100 W/m² atraviesa un polarizador (queda 50 W/m²) y luego otro con el eje a 30°: <i>I</i> = 50·cos²30° = 37,5 W/m². <b>Cuidado:</b> la intensidad depende de cos²θ porque <i>I</i> ∝ <i>E</i>₀² y la componente de E que pasa es <i>E</i>₀cos θ.</p>" +
    "<p>Aplicaciones: gafas de sol (la luz reflejada en el agua o la carretera está polarizada horizontalmente y se filtra con un polarizador vertical), pantallas LCD, fotografía.</p>"
  ) });

  // ---------------------------------------------------------------- 7. Interferencia y difracción
  nuevas.push({ h: "7. Interferencia y difracción de la luz", html: env(
    "<p>Las ondas luminosas cumplen el <b>principio de superposición</b>: donde coinciden dos ondas, el campo resultante es la suma. Si las dos ondas salen de la misma fuente y mantienen una diferencia de fase constante (son <b>coherentes</b>), aparece un patrón estable de zonas brillantes y oscuras. Dos bombillas distintas <b>no</b> interfieren de forma visible: sus fases cambian al azar muchísimas veces por segundo.</p>" +
    "<h5>Experimento de Young (1801): dos rendijas</h5>" +
    "<p>Una luz monocromática ilumina dos rendijas muy estrechas separadas una distancia <i>d</i>; las dos rendijas actúan como dos focos coherentes. A una distancia <i>D</i> ≫ <i>d</i> se coloca una pantalla. Un punto de la pantalla a una altura <i>y</i> del centro recibe las ondas de las dos rendijas con una diferencia de caminos Δ<i>r</i> = <i>d</i>·sen<i>θ</i> ≈ <i>d</i>·<i>y</i>/<i>D</i> (para ángulos pequeños, sen <i>θ</i> ≈ tg <i>θ</i> ≈ <i>y</i>/<i>D</i>).</p>" +
    tabla(["Condición", "Diferencia de caminos", "Resultado", "Posición en la pantalla"], [
      ["Interferencia constructiva", "Δ<i>r</i> = <i>m</i>·<i>λ</i> (<i>m</i> = 0, ±1, ±2…)", "máximo (franja brillante)", "<i>y</i><sub>m</sub> = <i>m</i>·<i>λD</i>/<i>d</i>"],
      ["Interferencia destructiva", "Δ<i>r</i> = (<i>m</i> + ½)·<i>λ</i>", "mínimo (franja oscura)", "<i>y</i> = (<i>m</i> + ½)·<i>λD</i>/<i>d</i>"]
    ], "q3t") +
    "<p>La separación entre dos franjas brillantes consecutivas es la <b>interfranja</b>:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>i</i> = <i>λ</i>·<i>D</i>/<i>d</i></div></div>" +
    "<p>Proporcional a λ y a D, inversamente proporcional a d. Si metes todo el montaje en agua, λ pasa a <i>λ</i><sub>0</sub>/<i>n</i> y la interfranja se reduce en el factor <i>n</i>. Con luz blanca, cada color da su patrón y las franjas salen coloreadas, salvo la central (Δ<i>r</i> = 0, brillante para todos los colores).</p>" +
    "<h5>Difracción por una rendija</h5>" +
    "<p>Si la luz atraviesa una rendija de anchura <i>a</i>, no forma una franja nítida del mismo ancho: se <b>abre</b> (difracta). El resultado es un máximo central ancho y brillante flanqueado de máximos laterales mucho más débiles. Los <b>mínimos</b> cumplen</p>" +
    "<div class='formula-wrap'><div class='formula'><i>a</i>·sen<i>θ</i> = <i>m</i>·<i>λ</i> (<i>m</i> = ±1, ±2…) &nbsp; ⇒ &nbsp; primer mínimo: <i>y</i><sub>1</sub> = <i>λD</i>/<i>a</i> &nbsp; · &nbsp; anchura del máximo central = 2<i>λD</i>/<i>a</i></div></div>" +
    "<p><b>Cuanto más estrecha es la rendija, más se abre la luz</b>. La difracción es apreciable cuando el tamaño de la abertura es del orden de λ o menor: por eso oyes a alguien detrás de una esquina (sonido: λ ~ 1 m) pero no lo ves (luz: λ ~ 5·10<sup>−7</sup> m). Prueba los dos fenómenos en el simulador:</p>" +
    w("f2_young") +
    ojo("Dos fenómenos, no confundirlos: en Young, los <b>máximos</b> están en <i>m</i>·λD/d (interferencia entre dos rendijas); en una sola rendija, los <b>mínimos</b> están en <i>m</i>·λD/a (difracción). En una rendija ancha el primer mínimo está <i>cerca</i> del centro; en una estrecha, lejos.")
  ) });

  // ---------------------------------------------------------------- Problemas PAU
  nuevas.push({ h: "8. Problema PAU 1: analizar una onda electromagnética", html: env(
    ejemplo("De la ecuación del campo eléctrico a todo lo demás",
      "El campo eléctrico de una onda electromagnética plana que se propaga en el vacío es <b>E</b>(<i>x</i>,<i>t</i>) = 30·sen(6π·10<sup>8</sup><i>t</i> − 2π<i>x</i>) <b>ĵ</b> (V/m, unidades del SI). Calcula: a) la frecuencia, el periodo, la longitud de onda y el sentido de propagación; b) la amplitud y la ecuación del campo magnético; c) la intensidad media de la onda (<i>ε</i><sub>0</sub> = 8,85·10<sup>−12</sup> C²/(N·m²)); d) comprueba con el resultado que la onda avanza a <i>c</i>.",
      ["<b>Datos:</b> <i>E</i><sub>0</sub> = 30 V/m; <i>ω</i> = 6π·10<sup>8</sup> rad/s; <i>k</i> = 2π rad/m; <i>c</i> = 3·10<sup>8</sup> m/s. <b>Esquema:</b> E vibra en el eje y; la onda avanza por el eje x; B irá en el eje z.",
       "<b>a)</b> <i>f</i> = <i>ω</i>/2π = 6π·10<sup>8</sup>/2π = <b>3·10<sup>8</sup> Hz</b> (300 MHz); <i>T</i> = 1/<i>f</i> = <b>3,33·10<sup>−9</sup> s</b>; <i>λ</i> = 2π/<i>k</i> = <b>1 m</b>. El signo «−» entre <i>ωt</i> y <i>kx</i> indica propagación hacia <b>+x</b>.",
       "<b>b)</b> <i>B</i><sub>0</sub> = <i>E</i><sub>0</sub>/<i>c</i> = 30/(3·10<sup>8</sup>) = <b>1,0·10<sup>−7</sup> T</b>. Dirección: E en +y y avance en +x exigen que <b>E × B</b> apunte a +x: ĵ × k̂ = î, así que B va en el eje <b>z</b>, en fase con E: <b>B</b>(<i>x</i>,<i>t</i>) = 1,0·10<sup>−7</sup>·sen(6π·10<sup>8</sup><i>t</i> − 2π<i>x</i>) <b>k̂</b> (T).",
       "<b>c)</b> <i>I</i> = ½·<i>ε</i><sub>0</sub>·<i>c</i>·<i>E</i><sub>0</sub>² = ½·8,85·10<sup>−12</sup>·3·10<sup>8</sup>·30² = 0,5·8,85·10<sup>−12</sup>·3·10<sup>8</sup>·900 ≈ <b>1,19 W/m²</b>.",
       "<b>d)</b> <i>v</i> = <i>ω</i>/<i>k</i> = 6π·10<sup>8</sup>/2π = 3·10<sup>8</sup> m/s = <i>c</i> ✓ (también <i>λf</i> = 1·3·10<sup>8</sup>).",
       "<b>Interpretación:</b> es una onda de radio de 300 MHz (λ = 1 m, en el límite entre radio y microondas), con un campo magnético minúsculo (10<sup>−7</sup> T) que acompaña siempre, y en fase, al eléctrico."])) });

  nuevas.push({ h: "9. Problema PAU 2: espectro y energía del fotón", html: env(
    ejemplo("Radio, luz y rayos X",
      "Compara una emisora de radio FM de 100 MHz, un haz de luz verde de 500 nm y unos rayos X de 0,10 nm. Calcula, con <i>c</i> = 3·10<sup>8</sup> m/s y <i>h</i> = 6,63·10<sup>−34</sup> J·s: a) la longitud de onda de la radio y la frecuencia de la luz verde y de los rayos X; b) la energía de un fotón de cada uno, en J y en eV (e = 1,6·10<sup>−19</sup> C); c) cuántas veces es más energético un fotón X que uno de radio; ordénalos.",
      ["<b>Datos:</b> <i>f</i><sub>R</sub> = 10<sup>8</sup> Hz; <i>λ</i><sub>V</sub> = 5·10<sup>−7</sup> m; <i>λ</i><sub>X</sub> = 10<sup>−10</sup> m. <b>Esquema:</b> una escala de frecuencias con las tres posiciones.",
       "<b>a)</b> <i>λ</i><sub>R</sub> = <i>c</i>/<i>f</i> = 3·10<sup>8</sup>/10<sup>8</sup> = <b>3 m</b>. <i>f</i><sub>V</sub> = <i>c</i>/<i>λ</i> = 3·10<sup>8</sup>/5·10<sup>−7</sup> = <b>6·10<sup>14</sup> Hz</b>. <i>f</i><sub>X</sub> = 3·10<sup>8</sup>/10<sup>−10</sup> = <b>3·10<sup>18</sup> Hz</b>.",
       "<b>b)</b> <i>E</i> = <i>h</i>·<i>f</i>. Radio: 6,63·10<sup>−34</sup>·10<sup>8</sup> = <b>6,63·10<sup>−26</sup> J</b> = 4,1·10<sup>−7</sup> eV. Verde: 6,63·10<sup>−34</sup>·6·10<sup>14</sup> = <b>3,98·10<sup>−19</sup> J</b> = 2,49 eV. Rayos X: 6,63·10<sup>−34</sup>·3·10<sup>18</sup> = <b>1,99·10<sup>−15</sup> J</b> = 1,24·10<sup>4</sup> eV (12,4 keV).",
       "<b>c)</b> <i>E</i><sub>X</sub>/<i>E</i><sub>R</sub> = <i>f</i><sub>X</sub>/<i>f</i><sub>R</sub> = 3·10<sup>18</sup>/10<sup>8</sup> = <b>3·10<sup>10</sup></b>. Orden de menor a mayor energía: radio &lt; luz verde &lt; rayos X (y, al revés, de mayor a menor λ).",
       "<b>Interpretación:</b> un fotón de rayos X tiene unas mil veces la energía necesaria para ionizar un átomo (del orden de 10 eV): por eso es ionizante y la radio no. La luz verde, con 2,5 eV, está justo en el rango de las reacciones químicas de la retina."])) });

  nuevas.push({ h: "10. Problema PAU 3: la luz entra en el agua y en el vidrio", html: env(
    ejemplo("Qué cambia y qué no al cambiar de medio",
      "Una luz de longitud de onda 600 nm en el vacío incide perpendicularmente sobre agua (<i>n</i> = 1,33) y sobre una lámina de vidrio de 2,0 mm de espesor (<i>n</i> = 1,50). Calcula: a) la frecuencia de la luz; b) su velocidad y su longitud de onda en el agua; c) su velocidad y su longitud de onda en el vidrio; d) el tiempo que tarda en atravesar la lámina y cuántas longitudes de onda caben en ella.",
      ["<b>Datos:</b> <i>λ</i><sub>0</sub> = 6,00·10<sup>−7</sup> m; <i>n</i><sub>a</sub> = 1,33; <i>n</i><sub>v</sub> = 1,50; <i>L</i> = 2,0·10<sup>−3</sup> m. <b>Esquema:</b> onda que pasa del vacío a un medio; lo que se conserva es <i>f</i>.",
       "<b>a)</b> <i>f</i> = <i>c</i>/<i>λ</i><sub>0</sub> = 3·10<sup>8</sup>/6·10<sup>−7</sup> = <b>5,0·10<sup>14</sup> Hz</b> (naranja), la misma en los tres medios.",
       "<b>b)</b> Agua: <i>v</i> = <i>c</i>/<i>n</i> = 3·10<sup>8</sup>/1,33 = <b>2,26·10<sup>8</sup> m/s</b>; <i>λ</i> = <i>λ</i><sub>0</sub>/<i>n</i> = 600/1,33 = <b>451 nm</b>.",
       "<b>c)</b> Vidrio: <i>v</i> = 3·10<sup>8</sup>/1,50 = <b>2,0·10<sup>8</sup> m/s</b>; <i>λ</i> = 600/1,50 = <b>400 nm</b>. (Comprobación: <i>v</i> = <i>λf</i> = 4·10<sup>−7</sup>·5·10<sup>14</sup> = 2·10<sup>8</sup> ✓.)",
       "<b>d)</b> <i>t</i> = <i>L</i>/<i>v</i> = 2,0·10<sup>−3</sup>/2,0·10<sup>8</sup> = <b>1,0·10<sup>−11</sup> s</b> (en el vacío tardaría 6,7·10<sup>−12</sup> s). Número de ondas: <i>L</i>/<i>λ</i> = 2,0·10<sup>−3</sup>/4,0·10<sup>−7</sup> = <b>5 000</b>.",
       "<b>Interpretación:</b> el color (la frecuencia) no cambia: sigue siendo naranja. Lo que cambia es que en el medio la onda va más despacio y se «comprime»: en 2 mm caben 5 000 longitudes de onda, frente a 3 333 en el vacío."])) });

  nuevas.push({ h: "11. Problema PAU 4: experimento de Young", html: env(
    ejemplo("Franjas de interferencia",
      "Una luz de 600 nm ilumina dos rendijas separadas 0,30 mm. La pantalla está a 2,0 m. Calcula: a) la interfranja; b) la posición del tercer máximo (<i>m</i> = 3) respecto al central; c) la diferencia de caminos en un punto a 6,0 mm del centro y si allí hay máximo o mínimo; d) la nueva interfranja si todo el montaje se sumerge en agua (<i>n</i> = 1,33).",
      ["<b>Datos:</b> <i>λ</i> = 6,0·10<sup>−7</sup> m; <i>d</i> = 3,0·10<sup>−4</sup> m; <i>D</i> = 2,0 m. <b>Esquema:</b> dos rendijas, pantalla, franjas alternas; <i>d</i> ≪ <i>D</i>, así que sen <i>θ</i> ≈ <i>y</i>/<i>D</i>.",
       "<b>a)</b> <i>i</i> = <i>λD</i>/<i>d</i> = 6,0·10<sup>−7</sup>·2,0/3,0·10<sup>−4</sup> = <b>4,0·10<sup>−3</sup> m = 4,0 mm</b>.",
       "<b>b)</b> <i>y</i><sub>3</sub> = 3·<i>i</i> = <b>12 mm</b> (a un lado u otro del centro).",
       "<b>c)</b> Δ<i>r</i> = <i>d</i>·<i>y</i>/<i>D</i> = 3,0·10<sup>−4</sup>·6,0·10<sup>−3</sup>/2,0 = 9,0·10<sup>−7</sup> m = 900 nm = 1,5·<i>λ</i>. Como Δ<i>r</i> = (<i>m</i> + ½)<i>λ</i> con <i>m</i> = 1: interferencia <b>destructiva</b> (mínimo, franja oscura). (Coherente con a): 6 mm = 1,5 interfranjas.)",
       "<b>d)</b> En el agua <i>λ</i>′ = 600/1,33 = 451 nm, así que <i>i</i>′ = <i>i</i>/<i>n</i> = 4,0/1,33 = <b>3,0 mm</b>.",
       "<b>Interpretación:</b> las franjas son de unos milímetros: se ven a simple vista porque <i>D</i> es grande y <i>d</i> pequeña. Al sumergir el montaje la longitud de onda se acorta y las franjas se aprietan un 25 %."])) });

  nuevas.push({ h: "12. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid este tema aparece como cuestión teórica («razone») o como un problema corto con λ, f y energía. Patrones más repetidos:</p>" +
    tabla(["Pregunta típica", "Lo que hay que decir"], [
      ["Características de una onda EM", "Transversal; E y B perpendiculares entre sí y a v, en fase; E₀ = cB₀; se propaga en el vacío a c."],
      ["Dada E(x,t), calcula f, λ, B, sentido", "Comparar con E₀·sen(ωt − kx); B₀ = E₀/c; dirección de B con E × B."],
      ["Ordena por energía / frecuencia / λ", "Radio &lt; microondas &lt; IR &lt; visible &lt; UV &lt; X &lt; γ en f y E; al revés en λ."],
      ["Energía de un fotón", "E = hf = hc/λ; pasar eV ↔ J con 1,6·10⁻¹⁹."],
      ["Qué cambia al pasar de aire a agua/vidrio", "f no cambia; v = c/n y λ = λ₀/n disminuyen."],
      ["¿Por qué un prisma separa colores?", "n depende de λ (dispersión): cada color tiene su v y se desvía distinto."],
      ["Interferencia de Young", "Δr = mλ máx., (m+½)λ mín.; i = λD/d."],
      ["¿Qué pasa con la difracción al estrechar la rendija?", "El máximo central se ensancha; es notable si a ≈ λ."],
      ["¿La luz es onda o partícula?", "Ondulatoria al propagarse (interferencia, difracción); corpuscular al interaccionar (fotones, tema 9)."]
    ], "q3t") +
    "<h5>Plantilla para responder bien</h5>" +
    "<ol><li><b>Datos y unidades</b> en el SI: nm → 10<sup>−9</sup> m; MHz → 10<sup>6</sup> Hz; eV → 1,6·10<sup>−19</sup> J.</li><li><b>Fórmula literal</b> (<i>c</i> = <i>λf</i>, <i>E</i> = <i>hf</i>, <i>n</i> = <i>c</i>/<i>v</i>, <i>i</i> = <i>λD</i>/<i>d</i>) y después los números.</li><li><b>Pregúntate qué se conserva</b>: al cambiar de medio, <i>f</i>; en el vacío, <i>c</i>.</li><li><b>Interpreta</b> en una frase («está en el ultravioleta, es ionizante»).</li></ol>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis6a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
