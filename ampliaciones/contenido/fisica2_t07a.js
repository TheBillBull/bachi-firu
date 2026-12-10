/* ============================================================
   Física II · ampliaciones · Tema 7: Óptica geométrica
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t07b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t7.js: f2_snell, f2_lamina, f2_dioptrio, f2_lente, f2_espejo, f2_ojo.
   Constantes: c = 3·10⁸ m/s; n(aire) = 1; n(agua) = 1,33; n(vidrio) = 1,5; n(diamante) = 2,42.
   CRITERIO DE SIGNOS: normas DIN (el que usan los exámenes de Madrid). El texto original usa p, q con «real = positivo»;
   la sección 2 incluye la tabla de traducción p = −s, q = s′ (lentes) o q = −s′ (espejos).

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Criterio de signos DIN (s < 0 el objeto real; f′ > 0 convergente; f < 0 espejo cóncavo; R > 0 centro a la derecha) → sección 2 + tabla de traducción.
   2. Ley de Snell: ángulos respecto a la NORMAL, acercarse o alejarse según n → sección 1 + f2_snell.
   3. Ángulo límite y reflexión total (solo de mayor a menor n); fibra óptica → sección 1 + f2_snell + problema 1.
   4. Lámina de caras paralelas: sale paralelo pero desplazado; prisma → sección 5 + f2_lamina.
   5. Dioptrio plano (profundidad aparente) y esférico → sección 6 + f2_dioptrio.
   6. Ecuación de espejos y de lentes con signos, aumento lateral → secciones 2, 3 + f2_espejo/f2_lente + problemas 2 y 3.
   7. Trazado de rayos: los tres rayos notables y leer si la imagen es real/virtual, derecha/invertida, mayor/menor → secciones 2–4.
   8. Potencia de una lente (dioptrías) y fórmula del constructor de lentes → sección 3.
   9. El ojo: miopía e hipermetropía y la lente que las corrige → sección 7 + f2_ojo + problema 4.
   10. Lupa y sistemas de dos lentes (aumento total = producto) → sección 8.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t7/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Rayos, reflexión y refracción
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Magnitud", "Valor"], [
      ["Velocidad de la luz en el vacío, <i>c</i>", "3·10<sup>8</sup> m/s"],
      ["Índice del aire (y del vacío)", "<i>n</i> = 1"],
      ["Índice del agua", "<i>n</i> = 1,33"],
      ["Índice del vidrio (crown)", "<i>n</i> = 1,5"],
      ["Índice del diamante", "<i>n</i> = 2,42"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. Algunos libros dan 1,33 para el agua y 1,52 para el vidrio: los resultados cambian en la tercera cifra, y la corrección acepta pequeñas diferencias por redondeo.</p>" +
    "<h5>Qué es un rayo y por qué podemos usarlo</h5>" +
    "<p>Una linterna ilumina un pasillo en línea recta: la luz parece viajar por «caminos» que no se doblan. Esa idea es el <b>rayo de luz</b>: una línea que indica la dirección en que se propaga la energía luminosa (en el tema 6 verás que es perpendicular a los frentes de onda). El modelo funciona mientras los objetos que la luz encuentra (espejos, lentes, gotas, ojos) sean <b>mucho mayores que la longitud de onda</b> (≈ 500 nm). Cuando no lo son, aparecen la difracción y la interferencia, que la óptica geométrica no explica.</p>" +
    "<p>En un medio transparente, homogéneo e isótropo los rayos son rectas. Solo cambian de dirección al llegar a una <b>superficie de separación</b> entre dos medios, donde ocurren a la vez <b>reflexión</b> (parte de la luz vuelve) y <b>refracción</b> (parte pasa al otro medio con otra dirección).</p>" +
    "<h5>Índice de refracción</h5>" +
    "<p>La luz no va igual de rápido en todos los medios: en el vacío a <i>c</i> = 3·10<sup>8</sup> m/s, y más despacio en el agua o en el vidrio. El <b>índice de refracción</b> mide cuánto más lenta es:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>n</i> = <i>c</i>/<i>v</i> &nbsp; (<i>n</i> ≥ 1, sin unidades) &nbsp; ⇒ &nbsp; <i>v</i> = <i>c</i>/<i>n</i></div></div>" +
    "<p>En el vidrio, <i>v</i> = 3·10<sup>8</sup>/1,5 = 2·10<sup>8</sup> m/s. Al cambiar de medio la <b>frecuencia no cambia</b> (la fija la fuente), de modo que <b>la longitud de onda sí</b>: <i>λ</i> = <i>λ</i><sub>0</sub>/<i>n</i>. Una luz roja de 700 nm en el vacío tiene 700/1,5 = 467 nm dentro del vidrio, y sigue viéndose roja porque el color depende de la frecuencia. Un medio con mayor <i>n</i> se llama <b>más refringente</b> (o «más denso ópticamente»; no confundas con más denso en kg/m³).</p>" +
    "<h5>Cómo se miden los ángulos: respecto a la normal</h5>" +
    "<p>La <b>normal</b> es la recta perpendicular a la superficie en el punto de incidencia. Todos los ángulos de óptica (incidencia, reflexión, refracción) se miden <b>desde la normal</b>, nunca desde la superficie. Un rayo que «roza» el espejo formando 20° con él tiene un ángulo de incidencia de 70°. Es el error de lectura más repetido del tema.</p>" +
    "<h5>Leyes de la reflexión y de la refracción</h5>" +
    "<ul><li><b>Reflexión:</b> el rayo incidente, la normal y el rayo reflejado están en un mismo plano y <i>θ</i><sub>1</sub>′ = <i>θ</i><sub>1</sub>. En una superficie lisa (espejo) la reflexión es <b>especular</b>: rayos paralelos salen paralelos y se forma imagen. En una superficie rugosa (una pared, un folio) es <b>difusa</b>: cada rayo cumple la ley, pero las normales apuntan a todas partes y por eso vemos el objeto desde cualquier sitio.</li>" +
    "<li><b>Refracción (ley de Snell):</b> el rayo refractado también está en el plano de incidencia y <div class='formula-wrap'><div class='formula'><i>n</i><sub>1</sub>·sen <i>θ</i><sub>1</sub> = <i>n</i><sub>2</sub>·sen <i>θ</i><sub>2</sub> &nbsp; ⇔ &nbsp; sen <i>θ</i><sub>1</sub>/sen <i>θ</i><sub>2</sub> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub> = <i>n</i><sub>2</sub>/<i>n</i><sub>1</sub></div></div></li></ul>" +
    "<p>Para recordar el sentido: <b>al entrar en un medio con mayor <i>n</i> el rayo se acerca a la normal</b> (aire → agua: el rayo se «endereza»); al pasar a un medio con menor <i>n</i> se <b>aleja</b> de la normal. Con incidencia normal (<i>θ</i><sub>1</sub> = 0) no hay desvío en ningún caso. Piensa en un carrito que pasa del asfalto al barro: la rueda que entra primero frena y el carrito gira hacia el lado lento.</p>" +
    w("f2_snell") +
    "<h5>Ángulo límite y reflexión total</h5>" +
    "<p>Si la luz va de un medio con <i>n</i> grande a otro con <i>n</i> pequeño (vidrio → aire), <i>θ</i><sub>2</sub> es mayor que <i>θ</i><sub>1</sub>. Hay un ángulo de incidencia en el que el refractado sale rasante (<i>θ</i><sub>2</sub> = 90°): es el <b>ángulo límite</b>. Con <i>n</i><sub>2</sub>·sen 90° = <i>n</i><sub>2</sub>:</p>" +
    "<div class='formula-wrap'><div class='formula'>sen <i>θ</i><sub>L</sub> = <i>n</i><sub>2</sub>/<i>n</i><sub>1</sub> &nbsp; (solo si <i>n</i><sub>1</sub> &gt; <i>n</i><sub>2</sub>)</div></div>" +
    "<p>Para incidencias <b>mayores que <i>θ</i><sub>L</sub></b> no hay rayo refractado (la ecuación pediría un seno mayor que 1): toda la luz se refleja. Es la <b>reflexión total</b>. Las dos condiciones son: (1) la luz va de un medio más refringente a uno menos; (2) <i>θ</i><sub>1</sub> &gt; <i>θ</i><sub>L</sub>. Vidrio → aire: <i>θ</i><sub>L</sub> = arcsen(1/1,5) = 41,8°. Agua → aire: 48,8°. Diamante → aire: 24,4° (por eso un diamante tallado «atrapa» la luz y brilla tanto).</p>" +
    ojo("La reflexión total <b>nunca</b> ocurre del aire al agua o al vidrio (de menor a mayor <i>n</i>): ahí siempre hay refracción, porque sen <i>θ</i><sub>2</sub> = (<i>n</i><sub>1</sub>/<i>n</i><sub>2</sub>)·sen <i>θ</i><sub>1</sub> &lt; 1. Y el ángulo límite se mide, como todos, respecto a la normal.") +
    "<h5>Fibra óptica y otras aplicaciones</h5>" +
    "<p>Una <b>fibra óptica</b> es un hilo de vidrio (<b>núcleo</b>, <i>n</i><sub>1</sub>) rodeado de otro vidrio (<b>cubierta</b>, <i>n</i><sub>2</sub> &lt; <i>n</i><sub>1</sub>). La luz que entra con poca inclinación llega a la pared con un ángulo mayor que el límite y se refleja totalmente una y otra vez, sin pérdida apreciable, aunque la fibra se curve. Así viajan internet y las llamadas entre continentes. Con <i>n</i><sub>1</sub> = 1,50 y <i>n</i><sub>2</sub> = 1,45, el ángulo límite núcleo-cubierta es arcsen(1,45/1,50) = 75,2°. Otras aplicaciones: los prismas de los prismáticos (reflexión total a 45° en vidrio, mejor que un espejo porque no se empaña ni absorbe), los catadióptricos de bicicletas y el endoscopio médico.</p>" +
    "<h5>Dispersión: por qué hay arco iris</h5>" +
    "<p>El índice de refracción depende un poco de la longitud de onda: en el vidrio, <i>n</i> es algo mayor para el violeta (≈ 1,53) que para el rojo (≈ 1,51). Al refractarse, la luz blanca se abre en colores: el violeta se desvía más. Un prisma lo muestra; el arco iris es lo mismo en gotas de lluvia (refracción, reflexión interior y refracción). En los problemas, salvo que digan lo contrario, <i>n</i> es un solo número.</p>"
  );

  // ---------------------------------------------------------------- 2. Espejos y criterio DIN
  secciones[1] = env(
    "<h5>Antes de nada: el criterio de signos (normas DIN)</h5>" +
    "<p>El texto de arriba usa unas letras <i>p</i>, <i>q</i> y «imagen real = positiva». Es un criterio válido y sencillo, pero <b>los exámenes de Madrid usan el criterio DIN</b> (el de las normas alemanas, el de la mayoría de libros españoles), y es el que usaremos en el resto del tema. Hay que declararlo y mantenerlo en todo el problema. Las reglas:</p>" +
    "<ol><li>La luz viaja <b>de izquierda a derecha</b>.</li><li>El <b>origen</b> está en el elemento óptico: vértice del espejo, centro de la lente o vértice del dioptrio.</li><li>Distancias horizontales: <b>positivas a la derecha, negativas a la izquierda</b>. Alturas: positivas hacia arriba.</li><li>Un <b>objeto real</b> está a la izquierda: <b>s &lt; 0</b>. Se escribe <i>s</i> = −30 cm, no 30 cm.</li><li>Radios de curvatura: <i>R</i> &gt; 0 si el centro de curvatura está a la derecha; <i>R</i> &lt; 0 si está a la izquierda.</li></ol>" +
    "<p>Las letras: <i>s</i> (objeto), <i>s</i>′ (imagen), <i>f</i> y <i>f</i>′ (focos objeto e imagen), <i>y</i> e <i>y</i>′ (alturas). La tabla traduce el criterio «del libro» (<i>p</i>, <i>q</i>) al DIN. <b>Si te dan datos con un criterio, contesta con el mismo.</b></p>" +
    tabla(["Qué", "Criterio del texto (p, q)", "Criterio DIN (s, s′)"], [
      ["Objeto real a 30 cm", "<i>p</i> = +30 cm", "<i>s</i> = −30 cm"],
      ["Imagen real de una lente", "<i>q</i> &gt; 0", "<i>s</i>′ &gt; 0 (a la derecha)"],
      ["Imagen real de un espejo", "<i>q</i> &gt; 0", "<i>s</i>′ &lt; 0 (delante del espejo)"],
      ["Lente convergente", "<i>f</i> &gt; 0", "<i>f</i>′ &gt; 0"],
      ["Espejo cóncavo", "<i>f</i> &gt; 0", "<i>f</i> = <i>R</i>/2 &lt; 0 (centro a la izquierda)"],
      ["Ecuación de la lente", "1/<i>p</i> + 1/<i>q</i> = 1/<i>f</i>", "1/<i>s</i>′ − 1/<i>s</i> = 1/<i>f</i>′"],
      ["Ecuación del espejo", "1/<i>p</i> + 1/<i>q</i> = 1/<i>f</i>", "1/<i>s</i>′ + 1/<i>s</i> = 1/<i>f</i> = 2/<i>R</i>"],
      ["Aumento lateral", "<i>m</i> = −<i>q</i>/<i>p</i>", "lente: <i>M</i><sub>L</sub> = <i>s</i>′/<i>s</i>; espejo: <i>M</i><sub>L</sub> = −<i>s</i>′/<i>s</i>"]
    ], "q3t") +
    "<p>La conversión: lente → <i>p</i> = −<i>s</i>, <i>q</i> = <i>s</i>′, <i>f</i> = <i>f</i>′; espejo → <i>p</i> = −<i>s</i>, <i>q</i> = −<i>s</i>′, <i>f</i><sub>texto</sub> = −<i>f</i><sub>DIN</sub>. Con las dos se llega al mismo resultado físico (misma imagen en el mismo sitio): lo que cambia es el signo con que se escribe. Los simuladores de este tema muestran siempre las dos lecturas.</p>" +
    "<h5>Espejos planos</h5>" +
    "<p>Un espejo plano forma una imagen <b>virtual</b> (los rayos no pasan por ella, solo sus prolongaciones), <b>derecha</b>, del <b>mismo tamaño</b> y a la <b>misma distancia detrás</b> del espejo que el objeto delante: <i>s</i>′ = −<i>s</i> (en DIN, <i>s</i> = −1,5 m da <i>s</i>′ = +1,5 m) y <i>M</i><sub>L</sub> = +1. Está «invertida» solo en el sentido izquierda-derecha (la imagen es de una mano derecha que parece izquierda), no arriba-abajo. Para verte entero basta un espejo de media altura, y no depende de cuánto te alejes.</p>" +
    "<h5>Espejos esféricos</h5>" +
    "<p>Un espejo esférico es un casquete de esfera de radio <i>R</i>. Es <b>cóncavo</b> si la luz llega por el lado interior (el centro de curvatura <i>C</i> queda delante, a la izquierda: <i>R</i> &lt; 0) y <b>convexo</b> si llega por el exterior (<i>R</i> &gt; 0). Para rayos poco inclinados y cerca del eje (<b>aproximación paraxial</b>; fuera de ella hay aberración esférica y la imagen se emborrona) todos los rayos paralelos al eje se reflejan pasando por un punto, el <b>foco</b> <i>F</i>, a mitad de camino del centro:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>f</i> = <i>R</i>/2 &nbsp; · &nbsp; 1/<i>s</i>′ + 1/<i>s</i> = 1/<i>f</i> = 2/<i>R</i> &nbsp; · &nbsp; <i>M</i><sub>L</sub> = <i>y</i>′/<i>y</i> = −<i>s</i>′/<i>s</i></div></div>" +
    "<p>Ejemplo de signos: un cóncavo de <i>R</i> = −40 cm tiene <i>f</i> = −20 cm (el foco real está delante). Un convexo de <i>R</i> = +40 cm tiene <i>f</i> = +20 cm (foco virtual, detrás). En el cóncavo, un objeto muy alejado forma su imagen real en el foco, y de ahí los espejos de telescopio y de los hornos solares.</p>" +
    "<h5>Los tres rayos notables (espejo)</h5>" +
    "<ol><li>Rayo <b>paralelo al eje</b> → se refleja pasando por <i>F</i> (o su prolongación).</li><li>Rayo que <b>pasa por <i>F</i></b> → se refleja <b>paralelo</b> al eje.</li><li>Rayo que llega al <b>vértice</b> → se refleja simétrico respecto al eje (ángulo de salida = de entrada). (Otro posible: el que apunta al centro <i>C</i> vuelve por el mismo camino.)</li></ol>" +
    "<p>La imagen del punto superior del objeto está donde <b>se cruzan</b> los rayos reflejados (imagen real) o sus prolongaciones por detrás del espejo (imagen virtual). Dos rayos bastan; el tercero comprueba.</p>" +
    w("f2_espejo") +
    "<h5>Qué esperar según el tipo de espejo</h5>" +
    tabla(["Espejo", "Objeto", "Imagen"], [
      ["Cóncavo", "más allá de <i>C</i> (|<i>s</i>| &gt; 2|<i>f</i>|)", "real, invertida, menor, entre <i>F</i> y <i>C</i>"],
      ["Cóncavo", "en <i>C</i>", "real, invertida, igual, en <i>C</i>"],
      ["Cóncavo", "entre <i>C</i> y <i>F</i>", "real, invertida, mayor, más allá de <i>C</i>"],
      ["Cóncavo", "en <i>F</i>", "en el infinito (rayos paralelos: faros, linternas)"],
      ["Cóncavo", "entre <i>F</i> y el espejo", "<b>virtual, derecha, mayor</b> (espejo de afeitar o de maquillaje)"],
      ["Convexo", "cualquiera (real)", "<b>virtual, derecha, menor</b>, entre el vértice y <i>F</i> (retrovisor, espejos de seguridad: gran campo de visión)"],
      ["Plano", "cualquiera", "virtual, derecha, igual, simétrica"]
    ], "q3t") +
    ojo("En un espejo, <b>real significa <i>s</i>′ &lt; 0</b> (delante, donde está la luz) y virtual <i>s</i>′ &gt; 0. En una lente es al revés: real es <i>s</i>′ &gt; 0 (detrás, donde llega la luz). Un truco: la imagen real está siempre del lado por el que sale la luz del elemento (espejo: izquierda; lente: derecha).")
  );

  // ---------------------------------------------------------------- 3. Lentes
  secciones[2] = env(
    "<h5>Lentes delgadas con el criterio DIN</h5>" +
    "<p>Una lente es un trozo de material transparente limitado por dos superficies curvas. La lente es <b>delgada</b> si su grosor es despreciable frente a los radios y las distancias: se supone que la desviación ocurre en un solo plano, el de la lente. Los <b>focos</b> son dos: el <b>foco imagen</b> <i>F</i>′ (a donde convergen los rayos paralelos al eje; a la derecha si converge) y el <b>foco objeto</b> <i>F</i> (simétrico, a la izquierda). Con el criterio DIN, <i>f</i> = −<i>f</i>′. Atención: <b>las lentes y los espejos tienen ecuaciones distintas en DIN</b> (el original las daba iguales porque usaba otro criterio).</p>" +
    "<div class='formula-wrap'><div class='formula'>1/<i>s</i>′ − 1/<i>s</i> = 1/<i>f</i>′ &nbsp; · &nbsp; <i>M</i><sub>L</sub> = <i>y</i>′/<i>y</i> = <i>s</i>′/<i>s</i> &nbsp; · &nbsp; <i>P</i> = 1/<i>f</i>′ (en dioptrías si <i>f</i>′ va en metros)</div></div>" +
    "<ul><li><b>Convergente</b> (más gruesa en el centro, lupa): <i>f</i>′ &gt; 0, <i>P</i> &gt; 0.</li><li><b>Divergente</b> (más fina en el centro): <i>f</i>′ &lt; 0, <i>P</i> &lt; 0.</li><li>Una lente de <i>f</i>′ = +25 cm tiene <i>P</i> = 1/0,25 = +4 D. Una de −50 cm, −2 D. Las dioptrías <b>se suman</b> si se pegan dos lentes: <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub> (las gafas de lejos y el cristal de contacto, por ejemplo).</li></ul>" +
    "<h5>De qué depende la potencia: la fórmula del constructor de lentes</h5>" +
    "<p>Una lente de índice <i>n</i> en el aire, con radios <i>R</i><sub>1</sub> (primera cara) y <i>R</i><sub>2</sub> (segunda cara), cumple <b>1/<i>f</i>′ = (<i>n</i> − 1)·(1/<i>R</i><sub>1</sub> − 1/<i>R</i><sub>2</sub>)</b>. Una lente biconvexa tiene <i>R</i><sub>1</sub> &gt; 0 y <i>R</i><sub>2</sub> &lt; 0 (en DIN), así que el paréntesis es positivo: converge. Más curvatura (<i>R</i> pequeños) y mayor <i>n</i> dan más potencia: por eso las gafas para graduaciones altas se hacen con plásticos de índice alto, para que no sean tan gruesas. La misma lente metida en agua (más <i>n</i> exterior) converge menos: por eso ves borroso bajo el agua sin gafas de buceo, ya que la córnea pierde casi toda su potencia.</p>" +
    "<h5>Los tres rayos notables (lente)</h5>" +
    "<ol><li>Rayo <b>paralelo al eje</b> → sale pasando por <i>F</i>′ (si diverge, parece venir de <i>F</i>′).</li><li>Rayo que <b>pasa por el centro óptico</b> → <b>no se desvía</b>.</li><li>Rayo que <b>pasa por <i>F</i></b> (o apunta a él) → sale <b>paralelo</b> al eje.</li></ol>" +
    "<p>La imagen del extremo del objeto está donde <b>se cruzan</b> los rayos que salen de la lente (real, a la derecha) o sus prolongaciones hacia atrás (virtual). Con dos rayos basta; es útil dibujar el tercero para comprobar.</p>" +
    w("f2_lente") +
    "<h5>Un ejemplo para leer el resultado</h5>" +
    "<p>Lente convergente de <i>f</i>′ = +10 cm y un objeto de 3 cm a 30 cm: <i>s</i> = −30 cm. 1/<i>s</i>′ = 1/<i>f</i>′ + 1/<i>s</i> = 1/10 − 1/30 = 2/30 ⇒ <b><i>s</i>′ = +15 cm</b> (a la derecha: <b>real</b>). <i>M</i><sub>L</sub> = <i>s</i>′/<i>s</i> = 15/(−30) = <b>−0,5</b> (negativo: <b>invertida</b>; módulo menor que 1: <b>menor</b>), de modo que <i>y</i>′ = −1,5 cm. Es el ejemplo del texto original con otro criterio: allí <i>p</i> = 30, <i>q</i> = 15, <i>m</i> = −0,5. El resultado físico es el mismo.</p>"
  );

  // ---------------------------------------------------------------- 4. Leer la imagen
  secciones[3] = env(
    "<h5>Leer la imagen en cuatro preguntas (criterio DIN)</h5>" +
    tabla(["Pregunta", "Mira…", "Si el resultado es…"], [
      ["¿Real o virtual?", "el signo de <i>s</i>′", "<b>lente</b>: <i>s</i>′ &gt; 0 real, &lt; 0 virtual · <b>espejo</b>: <i>s</i>′ &lt; 0 real, &gt; 0 virtual"],
      ["¿Derecha o invertida?", "el signo de <i>M</i><sub>L</sub>", "<i>M</i><sub>L</sub> &gt; 0 derecha · <i>M</i><sub>L</sub> &lt; 0 invertida"],
      ["¿Mayor o menor?", "|<i>M</i><sub>L</sub>|", "&gt; 1 mayor · &lt; 1 menor · = 1 igual"],
      ["¿Dónde está?", "<i>s</i>′ (con su signo)", "a la derecha o a la izquierda del elemento, a |<i>s</i>′| cm"]
    ], "q3t") +
    "<p>Un truco útil: <b>real e invertida van juntas, virtual y derecha van juntas</b> (con un solo elemento, lente o espejo, y objeto real). Si te sale «real y derecha», has cometido un error de signo.</p>" +
    "<h5>Lente convergente: la imagen según dónde pongas el objeto</h5>" +
    tabla(["Objeto", "Imagen"], [
      ["más allá de 2<i>F</i> (|<i>s</i>| &gt; 2<i>f</i>′)", "real, invertida, menor, entre <i>F</i>′ y 2<i>F</i>′ (cámara de fotos, ojo)"],
      ["en 2<i>F</i>", "real, invertida, igual, en 2<i>F</i>′"],
      ["entre 2<i>F</i> y <i>F</i>", "real, invertida, mayor, más allá de 2<i>F</i>′ (proyector)"],
      ["en <i>F</i>", "en el infinito"],
      ["entre <i>F</i> y la lente", "<b>virtual, derecha, mayor</b> (lupa)"]
    ], "q3t") +
    "<p>Una <b>lente divergente</b> con objeto real da siempre imagen virtual, derecha y menor, entre la lente y <i>F</i>′ (por eso se usa en gafas de miopía y en las «mirillas» de las puertas).</p>" +
    ojo("Una imagen <b>real</b> se puede recoger en una pantalla (la luz pasa de verdad por ella: cine, cámara, retina). Una <b>virtual</b> solo se ve mirando a través del sistema, porque los rayos no pasan por ella, solo sus prolongaciones (espejo del baño, lupa). Que sea virtual no significa que «no exista»: tu ojo la ve y el cerebro la sitúa donde parecen cortarse los rayos.") +
    "<p>Si el objeto está <b>delante de un sistema</b> pero los rayos que le llegan ya convergen (objeto virtual, por ejemplo la imagen de otra lente), la ecuación sigue valiendo con <i>s</i> &gt; 0. Lo verás en la sección 8.</p>"
  );

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "5. Lámina de caras paralelas y prisma", html: env(
    "<p>Una <b>lámina de caras paralelas</b> (un cristal de ventana, una cubeta de acuario) tiene dos refracciones seguidas. Al entrar, <i>n</i><sub>1</sub> sen <i>θ</i><sub>1</sub> = <i>n</i> sen <i>θ</i><sub>2</sub>; en la segunda cara, el ángulo de incidencia es de nuevo <i>θ</i><sub>2</sub> (las normales son paralelas), y al salir <i>n</i> sen <i>θ</i><sub>2</sub> = <i>n</i><sub>1</sub> sen <i>θ</i><sub>3</sub>. Resulta <b><i>θ</i><sub>3</sub> = <i>θ</i><sub>1</sub></b>: el rayo sale <b>paralelo</b> al incidente, pero <b>desplazado</b> lateralmente una distancia</p>" +
    "<div class='formula-wrap'><div class='formula'><i>d</i> = <i>e</i>·sen(<i>θ</i><sub>1</sub> − <i>θ</i><sub>2</sub>)/cos <i>θ</i><sub>2</sub></div></div>" +
    "<p>donde <i>e</i> es el espesor. Se deduce con geometría: dentro de la lámina el rayo recorre <i>e</i>/cos <i>θ</i><sub>2</sub>, y <i>d</i> es la proyección perpendicular a la dirección original. Con incidencia normal, <i>d</i> = 0. Observa dos cosas: el desplazamiento crece con el espesor, con el ángulo y con <i>n</i>; y no puede haber reflexión total en la segunda cara, porque allí el ángulo es <i>θ</i><sub>2</sub>, siempre menor que el ángulo límite vidrio-aire (si no, el rayo no habría podido entrar). Por eso ves a través de una ventana, aunque algo desplazado el paisaje.</p>" +
    w("f2_lamina") +
    "<h5>Prisma</h5>" +
    "<p>Un <b>prisma</b> es un medio transparente limitado por dos caras planas que forman un ángulo <i>A</i> (ángulo del prisma). Las dos refracciones desvían el rayo hacia la <b>base</b> (la parte más gruesa), formando un ángulo de <b>desviación</b> <i>δ</i> = <i>θ</i><sub>1</sub> + <i>θ</i><sub>4</sub> − <i>A</i> (<i>θ</i><sub>4</sub> es el ángulo de salida). La desviación es <b>mínima</b> cuando el rayo atraviesa el prisma simétricamente (<i>θ</i><sub>1</sub> = <i>θ</i><sub>4</sub>), y entonces <i>n</i> = sen[(<i>A</i> + <i>δ</i><sub>mín</sub>)/2]/sen(<i>A</i>/2). Como <i>n</i> depende del color, el prisma abre la luz blanca en un espectro; el violeta se desvía más que el rojo. Un prisma rectángulo isósceles (45°-45°-90°) de vidrio, con la luz entrando por una cara perpendicular, la refleja <b>totalmente</b> en la hipotenusa (incidencia 45° &gt; 41,8°): así funcionan los prismáticos.</p>")
  });

  nuevas.push({ h: "6. Dioptrio plano y esférico", html: env(
    "<p>Un <b>dioptrio</b> es una superficie que separa dos medios de índices distintos, <i>n</i> (el del objeto) y <i>n</i>′ (el de la imagen). Es la pieza elemental de la que están hechas las lentes, y el ojo (la córnea es un dioptrio). Para rayos paraxiales y con el criterio DIN:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>n</i>′/<i>s</i>′ − <i>n</i>/<i>s</i> = (<i>n</i>′ − <i>n</i>)/<i>R</i> &nbsp; · &nbsp; <i>M</i><sub>L</sub> = <i>n</i>·<i>s</i>′/(<i>n</i>′·<i>s</i>)</div></div>" +
    "<p>(<i>s</i> y <i>s</i>′ son las distancias al vértice; <i>R</i> &gt; 0 si el centro de curvatura está a la derecha). En un <b>dioptrio plano</b> <i>R</i> → ∞, el segundo miembro es 0 y queda <b><i>s</i>′ = <i>s</i>·<i>n</i>′/<i>n</i></b>, con <i>M</i><sub>L</sub> = +1: imagen virtual, derecha, del mismo tamaño y <b>a distinta profundidad</b>.</p>" +
    "<p><b>Profundidad aparente.</b> Un pez a 1,2 m bajo la superficie (<i>n</i> = 1,33) visto desde arriba (<i>n</i>′ = 1): <i>s</i> = −1,2 m, <i>s</i>′ = −1,2·1/1,33 = −0,90 m. Lo ves a 90 cm. Por eso una piscina parece menos honda de lo que es, y un palo metido en el agua parece «quebrado».</p>" +
    w("f2_dioptrio") +
    ejemplo("Dioptrio esférico",
      "Una superficie esférica de vidrio (<i>n</i>′ = 1,5), convexa hacia el objeto, de radio 20 cm, separa el vidrio del aire. Un objeto en el aire está a 60 cm del vértice. ¿Dónde se forma la imagen y con qué aumento?",
      ["<b>Datos (DIN):</b> <i>n</i> = 1, <i>n</i>′ = 1,5, <i>R</i> = +20 cm (centro a la derecha), <i>s</i> = −60 cm.",
       "<i>n</i>′/<i>s</i>′ = <i>n</i>/<i>s</i> + (<i>n</i>′ − <i>n</i>)/<i>R</i> = 1/(−60) + 0,5/20 = −0,01667 + 0,025 = 0,00833 cm<sup>−1</sup>.",
       "<i>s</i>′ = 1,5/0,00833 = <b>+180 cm</b>: imagen real, a la derecha, dentro del vidrio.",
       "<i>M</i><sub>L</sub> = <i>n</i>·<i>s</i>′/(<i>n</i>′·<i>s</i>) = 1·180/(1,5·(−60)) = <b>−2</b>: invertida y doble.",
       "<b>Interpretación:</b> una sola superficie curva ya forma imágenes; una lente es la suma de dos de ellas."]) +
    "<p>Una <b>lente delgada</b> es dos dioptrios seguidos con el grosor despreciable: aplicando la fórmula a cada superficie se obtiene la ecuación de la lente y la fórmula del constructor de la sección 3.</p>")
  });

  nuevas.push({ h: "7. El ojo humano y sus defectos", html: env(
    "<p>El ojo es un sistema óptico convergente: la <b>córnea</b> (dioptrio, ≈ 43 D, hace el 70 % del trabajo) y el <b>cristalino</b> (lente de potencia variable) forman sobre la <b>retina</b> una imagen <b>real, invertida y menor</b>; el cerebro la «endereza». Para un objeto lejano el cristalino está relajado; para uno cercano, los músculos ciliares lo abomban y aumenta su potencia: es la <b>acomodación</b>. Usaremos un <b>ojo reducido</b> (modelo simplificado): una lente de 58,8 D relajada (la retina está a 17 mm), que puede subir hasta +4 D.</p>" +
    tabla(["Ojo normal", "Valor"], [
      ["Punto remoto (el más lejano que se ve nítido)", "infinito"],
      ["Punto próximo (el más cercano)", "≈ 25 cm (distancia de lectura)"],
      ["Acomodación disponible", "≈ 4 D (disminuye con la edad: presbicia)"]
    ], "q3t") +
    w("f2_ojo") +
    "<h5>Miopía</h5>" +
    "<p>El ojo es demasiado potente (o demasiado largo): la imagen de los objetos lejanos se forma <b>delante de la retina</b>. El miope ve bien de cerca, pero su <b>punto remoto está a distancia finita</b>. Se corrige con una lente <b>divergente</b> que haga que un objeto en el infinito forme su imagen virtual en el punto remoto: <i>s</i> = −∞, <i>s</i>′ = −<i>d</i><sub>R</sub> ⇒ 1/<i>f</i>′ = 1/<i>s</i>′ − 1/<i>s</i> = −1/<i>d</i><sub>R</sub>. <b>Potencia: <i>P</i> = −1/<i>d</i><sub>R</sub></b> (negativa). Con <i>d</i><sub>R</sub> = 80 cm: <i>P</i> = −1,25 D.</p>" +
    "<h5>Hipermetropía</h5>" +
    "<p>El ojo es demasiado poco potente (o demasiado corto): el foco cae <b>detrás de la retina</b>. El hipermétrope acomoda de más hasta para lejos (cansancio, dolor de cabeza) y no ve nada cerca: su <b>punto próximo está lejos</b>. Se corrige con lente <b>convergente</b> que haga que un objeto a la distancia de lectura (25 cm) forme su imagen virtual en su punto próximo <i>d</i><sub>P</sub>: <i>s</i> = −0,25 m, <i>s</i>′ = −<i>d</i><sub>P</sub> ⇒ <b><i>P</i> = −1/<i>d</i><sub>P</sub> + 1/0,25 = 4 − 1/<i>d</i><sub>P</sub></b>. Con <i>d</i><sub>P</sub> = 75 cm: <i>P</i> = 4 − 1,33 = +2,67 D.</p>" +
    ojo("La lente correctora <b>no</b> forma la imagen en la retina: forma una imagen <b>virtual</b> en el punto remoto (miopía) o próximo (hipermetropía) del ojo, y es el ojo quien hace el resto. Y en problemas: ¿es lejos o cerca? Miope → objeto en ∞ ⇒ <i>s</i>′ = −<i>d</i><sub>R</sub>. Hipermétrope → objeto a 25 cm ⇒ <i>s</i>′ = −<i>d</i><sub>P</sub>. Las gafas se suponen pegadas al ojo; con distancia al ojo, se resta.") +
    "<p>Otros defectos: el <b>astigmatismo</b> (córnea con curvaturas distintas en cada eje; se corrige con lentes cilíndricas) y la <b>presbicia</b> o «vista cansada» (el cristalino pierde acomodación con la edad: gafas de cerca, o progresivas).</p>")
  });

  nuevas.push({ h: "8. Lupa y sistemas de dos lentes", html: env(
    "<h5>La lupa</h5>" +
    "<p>El tamaño con que vemos algo depende del <b>ángulo</b> que subtiende en el ojo. Sin ayuda, lo más grande que vemos un objeto es acercándolo al punto próximo, 25 cm. Una lupa es una lente convergente que se usa con el objeto <b>entre <i>F</i> y la lente</b>: forma una imagen virtual, derecha y mayor. El <b>aumento angular</b> compara el ángulo con lupa y el ángulo sin ella a 25 cm:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>M</i> = 25 cm/<i>f</i>′ (imagen en el infinito, ojo relajado) &nbsp; · &nbsp; <i>M</i> = 1 + 25 cm/<i>f</i>′ (imagen en el punto próximo, 25 cm)</div></div>" +
    "<p>Una lupa de <i>f</i>′ = 5 cm da <i>M</i> = 5 (o 6 acomodando al máximo). Cuanto menor sea <i>f</i>′, más aumenta. Los microscopios y telescopios combinan dos lentes (objetivo y ocular): el primero forma una imagen real; el segundo actúa de lupa sobre ella.</p>" +
    "<h5>Sistemas de dos lentes</h5>" +
    "<p>Se resuelve <b>lente a lente</b>: la imagen de la primera es el <b>objeto</b> de la segunda, y se mide su posición desde la segunda lente. El aumento total es el <b>producto</b>: <i>M</i><sub>L</sub> = <i>M</i><sub>1</sub>·<i>M</i><sub>2</sub>. Si la imagen de la primera cae más allá de la segunda lente (a su derecha), actúa como <b>objeto virtual</b> y <i>s</i><sub>2</sub> &gt; 0.</p>" +
    ejemplo("Dos lentes",
      "Una lente convergente de <i>f</i>′<sub>1</sub> = 10 cm y una divergente de <i>f</i>′<sub>2</sub> = −20 cm están separadas 40 cm. Un objeto de 2 cm está a 15 cm delante de la primera. Halla la imagen final.",
      ["<b>Primera lente:</b> <i>s</i><sub>1</sub> = −15 cm. 1/<i>s</i>′<sub>1</sub> = 1/10 − 1/15 = 1/30 ⇒ <i>s</i>′<sub>1</sub> = +30 cm; <i>M</i><sub>1</sub> = 30/(−15) = −2 (imagen de −4 cm).",
       "<b>Segunda lente:</b> la imagen está a 30 cm de la 1.ª, o sea a 40 − 30 = 10 cm <b>antes</b> de la 2.ª: <i>s</i><sub>2</sub> = −10 cm. 1/<i>s</i>′<sub>2</sub> = 1/(−20) + 1/(−10) = −3/20 ⇒ <i>s</i>′<sub>2</sub> = −6,67 cm; <i>M</i><sub>2</sub> = (−6,67)/(−10) = +0,667.",
       "<b>Total:</b> <i>M</i><sub>L</sub> = (−2)·(0,667) = <b>−1,33</b>; <i>y</i>′ = −1,33·2 = <b>−2,67 cm</b>. La imagen final es <b>virtual</b> (<i>s</i>′<sub>2</sub> &lt; 0), a 6,67 cm a la izquierda de la 2.ª lente, e invertida respecto al objeto original."]))
  });

  // ---------------------------------------------------------------- problemas PAU
  nuevas.push({ h: "9. Problema PAU 1: refracción, ángulo límite y lámina", html: env(
    ejemplo("Un rayo atraviesa un cristal",
      "Un rayo de luz que viaja por el aire incide con un ángulo de 40° sobre una lámina de vidrio de caras paralelas (<i>n</i> = 1,5) de 5 cm de espesor. Calcula: a) el ángulo de refracción y la velocidad de la luz en el vidrio; b) el desplazamiento lateral del rayo al salir; c) el ángulo límite vidrio-aire y si puede haber reflexión total en la segunda cara.",
      ["<b>Datos:</b> <i>n</i><sub>1</sub> = 1; <i>n</i> = 1,5; <i>θ</i><sub>1</sub> = 40°; <i>e</i> = 5 cm. <b>Esquema:</b> un rayo que baja inclinado, se acerca a la normal dentro del vidrio y sale paralelo.",
       "<b>a)</b> Snell: sen <i>θ</i><sub>2</sub> = sen 40°/1,5 = 0,6428/1,5 = 0,4285 ⇒ <i>θ</i><sub>2</sub> = <b>25,4°</b> (menor que 40°: se acerca a la normal, como debe al entrar en un medio con mayor <i>n</i>). <i>v</i> = <i>c</i>/<i>n</i> = 3·10<sup>8</sup>/1,5 = <b>2,0·10<sup>8</sup> m/s</b>.",
       "<b>b)</b> <i>d</i> = <i>e</i>·sen(<i>θ</i><sub>1</sub> − <i>θ</i><sub>2</sub>)/cos <i>θ</i><sub>2</sub> = 5·sen(14,6°)/cos(25,4°) = 5·0,2525/0,9035 = <b>1,40 cm</b>.",
       "<b>c)</b> sen <i>θ</i><sub>L</sub> = 1/1,5 ⇒ <i>θ</i><sub>L</sub> = <b>41,8°</b>. En la segunda cara el ángulo de incidencia es <i>θ</i><sub>2</sub> = 25,4° &lt; 41,8°: <b>no hay reflexión total</b>; el rayo sale con <i>θ</i><sub>3</sub> = 40°.",
       "<b>Interpretación:</b> el rayo se desplaza algo más de un centímetro pero conserva su dirección; por eso una ventana no deforma lo que ves, solo lo mueve un poco."])) });

  nuevas.push({ h: "10. Problema PAU 2: espejo cóncavo", html: env(
    ejemplo("Imágenes en un espejo de afeitar",
      "Un espejo esférico cóncavo tiene 40 cm de radio. Un objeto de 2 cm de altura se coloca a 30 cm del espejo. a) Calcula la posición, el tamaño y la naturaleza de la imagen y haz el diagrama de rayos. b) Repite el cálculo con el objeto a 10 cm. Criterio DIN.",
      ["<b>Datos:</b> <i>R</i> = −40 cm (cóncavo: centro a la izquierda) ⇒ <i>f</i> = <i>R</i>/2 = −20 cm; <i>y</i> = +2 cm. <b>Esquema:</b> espejo en el origen, <i>F</i> en −20 cm, <i>C</i> en −40 cm, objeto entre <i>C</i> y <i>F</i> (a 30 cm).",
       "<b>a)</b> <i>s</i> = −30 cm. 1/<i>s</i>′ = 1/<i>f</i> − 1/<i>s</i> = −1/20 + 1/30 = −1/60 ⇒ <b><i>s</i>′ = −60 cm</b> (delante del espejo: <b>real</b>). <i>M</i><sub>L</sub> = −<i>s</i>′/<i>s</i> = −(−60)/(−30) = <b>−2</b> ⇒ <i>y</i>′ = −4 cm: <b>invertida y mayor</b>. Diagrama: rayo paralelo → refleja por <i>F</i>; rayo por <i>F</i> → refleja paralelo; se cruzan a 60 cm, debajo del eje.",
       "<b>b)</b> <i>s</i> = −10 cm (entre <i>F</i> y el espejo). 1/<i>s</i>′ = −1/20 + 1/10 = +1/20 ⇒ <b><i>s</i>′ = +20 cm</b> (detrás del espejo: <b>virtual</b>). <i>M</i><sub>L</sub> = −20/(−10) = <b>+2</b> ⇒ <i>y</i>′ = +4 cm: <b>derecha y mayor</b>.",
       "<b>Interpretación:</b> el mismo espejo da una imagen real invertida (a) o una virtual derecha (b) según la distancia. Por eso un espejo de afeitar o de maquillaje agranda tu cara solo si te acercas dentro del foco; más lejos te ves del revés."])) });

  nuevas.push({ h: "11. Problema PAU 3: lente convergente", html: env(
    ejemplo("Una lente de 5 dioptrías",
      "Una lente delgada convergente tiene una potencia de 5 D. Se coloca un objeto de 3 cm de altura a 30 cm de la lente. a) Calcula la distancia focal y la posición, tamaño y naturaleza de la imagen. b) Repite con el objeto a 10 cm. Criterio DIN.",
      ["<b>Datos:</b> <i>P</i> = +5 D ⇒ <i>f</i>′ = 1/5 = 0,20 m = +20 cm; <i>y</i> = 3 cm.",
       "<b>a)</b> <i>s</i> = −30 cm. 1/<i>s</i>′ = 1/<i>f</i>′ + 1/<i>s</i> = 1/20 − 1/30 = 1/60 ⇒ <b><i>s</i>′ = +60 cm</b> (derecha: <b>real</b>). <i>M</i><sub>L</sub> = <i>s</i>′/<i>s</i> = 60/(−30) = <b>−2</b> ⇒ <i>y</i>′ = −6 cm: invertida y mayor (objeto entre <i>F</i> y 2<i>F</i>: caso del proyector).",
       "<b>b)</b> <i>s</i> = −10 cm. 1/<i>s</i>′ = 1/20 − 1/10 = −1/20 ⇒ <b><i>s</i>′ = −20 cm</b> (izquierda, mismo lado que el objeto: <b>virtual</b>). <i>M</i><sub>L</sub> = −20/(−10) = <b>+2</b> ⇒ <i>y</i>′ = +6 cm: derecha y mayor. Es la lupa (objeto dentro del foco).",
       "<b>Interpretación:</b> un solo número, la posición del objeto respecto al foco, decide si la lente proyecta (real) o amplía (lupa)."])) });

  nuevas.push({ h: "12. Problema PAU 4: miopía, hipermetropía y lupa", html: env(
    ejemplo("Gafas y lupa",
      "a) Un miope no ve con nitidez los objetos situados a más de 80 cm. Calcula la potencia de la lente que le corrige la visión lejana. b) Un hipermétrope tiene el punto próximo a 75 cm. Calcula la potencia de la lente para que lea a 25 cm. c) ¿Qué aumento da una lupa de 4 cm de distancia focal? Criterio DIN, gafas pegadas al ojo.",
      ["<b>a)</b> Objeto en el infinito (<i>s</i> = −∞) con imagen virtual en el punto remoto: <i>s</i>′ = −0,80 m. 1/<i>f</i>′ = 1/<i>s</i>′ − 1/<i>s</i> = −1/0,80 − 0 = −1,25 D ⇒ <b><i>P</i> = −1,25 D</b> (divergente: <i>f</i>′ = −0,80 m).",
       "<b>b)</b> Objeto a <i>s</i> = −0,25 m con imagen virtual en el punto próximo: <i>s</i>′ = −0,75 m. 1/<i>f</i>′ = 1/<i>s</i>′ − 1/<i>s</i> = −1/0,75 + 1/0,25 = −1,333 + 4 = <b>+2,67 D</b> (convergente: <i>f</i>′ = 37,5 cm).",
       "<b>c)</b> Con la imagen en el infinito: <i>M</i> = 25/<i>f</i>′ = 25/4 = <b>6,25</b>. Con la imagen en el punto próximo (25 cm): <i>M</i> = 1 + 25/4 = 7,25.",
       "<b>Interpretación:</b> el miope necesita una lente divergente y el hipermétrope una convergente; la potencia, en valor absoluto, mide lo desenfocado que está el ojo. Cuidado: «lejos» o «cerca» decide qué punto del ojo se usa."])) });

  // ---------------------------------------------------------------- cómo se pregunta
  nuevas.push({ h: "13. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid, óptica geométrica aparece como una <b>cuestión</b> «razone» (¿qué imagen da? ¿es posible la reflexión total?) o como un <b>problema</b> con lente, espejo o ángulo límite, casi siempre pidiendo <b>diagrama de rayos</b>. Patrones más repetidos:</p>" +
    tabla(["Pregunta típica", "Lo que hay que decir"], [
      ["Calcula el ángulo refractado o el límite", "Snell con ángulos respecto a la <b>normal</b>; el límite solo si va de mayor a menor <i>n</i>."],
      ["¿Es posible la reflexión total?", "Solo de mayor a menor <i>n</i> <b>y</b> ángulo mayor que <i>θ</i><sub>L</sub>."],
      ["Posición y tamaño de la imagen (lente o espejo)", "Declara el criterio (DIN); ecuación con signos; <i>M</i><sub>L</sub>; interpreta."],
      ["Dibuja la formación de la imagen", "Al menos <b>dos rayos notables</b>, el eje, <i>F</i> y <i>F</i>′ marcados, flechas y la naturaleza de la imagen."],
      ["¿Real o virtual? ¿Derecha o invertida?", "Signo de <i>s</i>′ (según elemento) y de <i>M</i><sub>L</sub>."],
      ["Potencia de una lente o de unas gafas", "<i>P</i> = 1/<i>f</i>′ en metros; miope divergente, hipermétrope convergente."],
      ["Lámina de caras paralelas", "Sale paralelo; desplazamiento <i>d</i> = <i>e</i>·sen(<i>θ</i><sub>1</sub> − <i>θ</i><sub>2</sub>)/cos <i>θ</i><sub>2</sub>."],
      ["Dos lentes", "Una por una; imagen 1 = objeto 2; <i>M</i> total = producto."]
    ], "q3t") +
    "<h5>Plantilla para responder bien</h5>" +
    "<ol><li><b>Declara el criterio de signos</b> (DIN) y escribe los datos con signo (<i>s</i> = −30 cm).</li><li><b>Unidades coherentes</b>: cm con cm, o m con m; dioptrías exigen metros.</li><li><b>Ecuación literal</b> adecuada (lente ≠ espejo), luego números.</li><li><b>Interpreta</b> con las cuatro preguntas (real/virtual, derecha/invertida, mayor/menor, dónde).</li><li><b>Dibuja</b> con regla: dos rayos notables como mínimo, y comprueba que concuerda con el cálculo.</li></ol>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis7a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
