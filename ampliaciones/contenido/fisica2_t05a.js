/* ============================================================
   Física II · ampliaciones · Tema 5: Ondas. El sonido
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t05b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t5.js: f2_onda, f2_fase, f2_intensidad, f2_estacionaria, f2_armonicos, f2_doppler.
   Constantes (las de los exámenes de Madrid): v(sonido en el aire) = 340 m/s; I₀ = 1,0·10⁻¹² W/m².

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Sacar A, ω, k, λ, T, f, v de una ecuación y(x,t) (signo de kx, fase inicial, pasar cos a sen) → sección 2 + f2_onda + problema 1.
   2. Velocidad de propagación (constante, v = λ/T) frente a velocidad de vibración (varía, máx. Aω) → sección 2 + f2_onda.
   3. Diferencia de fase entre dos puntos (Δφ = kΔx) o dos instantes (ωΔt); concordancia y oposición → sección 2 + f2_fase.
   4. Leer gráficas y–x (λ) e y–t (T) y no confundirlas → sección 2 y errores del test.
   5. Intensidad I = P/(4πr²): al doblar r, I/4; la amplitud baja como 1/r → sección 3 + f2_intensidad + problema 2.
   6. Nivel de intensidad en dB: logaritmo, +3 dB al doblar I, −6 dB al doblar r, sumar fuentes sumando I → sección 3 + problema 2.
   7. Ondas estacionarias: ecuación 2A·sen(kx)·cos(ωt), nodos, vientres, extremo fijo/libre → sección 6 + f2_estacionaria + problema 4.
   8. Armónicos de cuerda y tubos (abierto, cerrado: solo impares) → sección 6 + f2_armonicos + problema 4.
   9. Doppler: signos de v_s y v_o (acercarse = más agudo) → sección 4 + f2_doppler + problema 3.
   10. Reflexión, refracción (f constante, λ cambia), difracción e interferencia → sección 5.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t5/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Conceptos básicos
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Velocidad del sonido en el aire, <i>v</i>", "340 m/s"],
      ["Intensidad umbral de audición, <i>I</i><sub>0</sub>", "1,0·10<sup>−12</sup> W/m²"],
      ["Umbral del dolor", "1 W/m² (120 dB)"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. Algunos libros toman 343 m/s (aire a 20 °C): con un 1 % de diferencia, la corrección acepta ambos donde el redondeo lo permite.</p>" +
    "<h5>Qué es una onda y cómo se clasifican</h5>" +
    "<p>Una onda es una <b>perturbación que se propaga</b> transportando <b>energía y cantidad de movimiento sin transportar materia</b>. Piensa en una ola de estadio: cada persona se levanta y se sienta en su sitio, pero la «ola» recorre el campo. Se clasifican de tres formas que conviene tener a mano:</p>" +
    tabla(["Criterio", "Tipos"], [
      ["Medio de propagación", "<b>Mecánicas</b> (necesitan medio: sonido, cuerda, olas) · <b>electromagnéticas</b> (viajan también en el vacío: luz, radio)"],
      ["Dirección de vibración", "<b>Transversales</b> (vibra ⊥ a la propagación: cuerda, luz) · <b>longitudinales</b> (vibra ∥: sonido, muelle)"],
      ["Dimensiones", "Una (cuerda), dos (superficie del agua), tres (sonido, luz de una bombilla)"],
      ["Forma de la perturbación", "<b>Pulso</b> (una sacudida) · <b>periódica</b> (se repite) · <b>armónica</b> (senoidal: la más importante)"]
    ], "q3t") +
    "<p>Un <b>frente de onda</b> es el conjunto de puntos que vibran en fase; el <b>rayo</b> es la línea perpendicular al frente que indica por dónde viaja la energía. En una onda esférica, los frentes son esferas y los rayos salen radiales.</p>" +
    "<h5>Magnitudes: qué manda la fuente y qué manda el medio</h5>" +
    "<p>La <b>frecuencia f</b> (y por tanto T = 1/f y ω = 2πf) la fija <b>la fuente</b>: es la del foco que vibra y no cambia cuando la onda pasa de un medio a otro. La <b>velocidad de propagación v</b> la fija <b>el medio</b>: en una cuerda tensa <i>v</i> = √(<i>T</i>/<i>μ</i>) (tensión entre masa por unidad de longitud); el sonido va a unos 340 m/s en el aire, 1 500 m/s en el agua y 5 000 m/s en el acero. La longitud de onda sale de la relación <b>λ = v·T = v/f</b>: si cambia el medio, v y λ cambian en la misma proporción y f no.</p>" +
    ojo("<b>Velocidad de propagación y velocidad de vibración son cosas distintas</b>. La primera (v = λ·f) es la velocidad de la <i>forma</i> de la onda: constante y en la dirección de avance. La segunda es la de cada partícula, que oscila sobre su posición de equilibrio con un MAS: varía con el tiempo y su máximo es A·ω. Confundirlas es el error más frecuente del tema.") +
    "<p>Cada partícula del medio realiza un <b>movimiento armónico simple</b> (el del tema 13 de Física y Química I) con la misma amplitud y frecuencia que la fuente, pero <b>con retraso</b>: el punto situado a una distancia <i>x</i> de la fuente repite lo que hizo la fuente un tiempo <i>x/v</i> antes. De ahí sale la ecuación de onda.</p>");

  // ---------------------------------------------------------------- 2. Ecuación
  secciones[1] = env(
    "<h5>De dónde sale la ecuación</h5>" +
    "<p>Si el foco (en x = 0) vibra según <i>y</i>(0,<i>t</i>) = <i>A</i>·sen(<i>ωt</i>), el punto de abscisa <i>x</i> vibra igual pero con un retraso <i>x/v</i>: <i>y</i>(<i>x</i>,<i>t</i>) = <i>A</i>·sen[<i>ω</i>(<i>t</i> − <i>x/v</i>)] = <i>A</i>·sen(<i>ωt</i> − <i>kx</i>), porque <i>ω/v</i> = 2π<i>f</i>/(<i>λf</i>) = 2π/<i>λ</i> = <i>k</i>. Con fase inicial:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>y</i>(<i>x</i>,<i>t</i>) = <i>A</i>·sen(<i>ωt</i> ∓ <i>kx</i> + <i>φ</i><sub>0</sub>) &nbsp; · &nbsp; <i>ω</i> = 2π/<i>T</i> = 2π<i>f</i> &nbsp; · &nbsp; <i>k</i> = 2π/<i>λ</i> &nbsp; · &nbsp; <i>v</i> = <i>ω</i>/<i>k</i> = <i>λ</i>/<i>T</i> = <i>λf</i></div></div>" +
    "<ul><li><b>ωt − kx</b>: la onda viaja hacia <b>+x</b> (si aumentas t, para mantener la fase hay que aumentar x).</li><li><b>ωt + kx</b>: viaja hacia <b>−x</b>.</li><li>La <b>fase</b> es el argumento completo <i>θ</i> = <i>ωt</i> ∓ <i>kx</i> + <i>φ</i><sub>0</sub>; <i>φ</i><sub>0</sub> es la fase en <i>x</i> = 0, <i>t</i> = 0.</li><li>Otra forma muy usada: <i>y</i> = <i>A</i>·sen 2π(<i>t/T</i> − <i>x/λ</i>).</li></ul>" +
    "<p>En los exámenes de Madrid se usa casi siempre el seno. Si te dan un coseno, pásalo a seno con cos θ = sen(θ + π/2).</p>" +
    w("f2_onda") +
    "<h5>Cómo sacar los datos de una ecuación (método en cuatro pasos)</h5>" +
    "<ol><li><b>Escribe la ecuación en la forma estándar</b> con <i>A</i> positiva, seno y términos en el orden ωt, kx, φ₀.</li><li><b>Compara</b>: el número que multiplica a t es <i>ω</i>, el que multiplica a x es <i>k</i>, el factor de delante es <i>A</i> y la constante es <i>φ</i><sub>0</sub>.</li><li><b>Deduce</b>: <i>T</i> = 2π/<i>ω</i>, <i>f</i> = <i>ω</i>/2π, <i>λ</i> = 2π/<i>k</i>, <i>v</i> = <i>ω</i>/<i>k</i>. El signo entre ωt y kx da el sentido.</li><li><b>Sustituye</b> los valores pedidos de x y t.</li></ol>" +
    ojo("Si te dan <i>y</i> = 0,1·sen(<i>kx</i> − <i>ωt</i>), no es la forma estándar: sen(<i>kx</i> − <i>ωt</i>) = −sen(<i>ωt</i> − <i>kx</i>) = sen(<i>ωt</i> − <i>kx</i> + π). Se propaga igualmente hacia +x, pero con <i>φ</i><sub>0</sub> = π. Y si el coeficiente de delante es negativo, no es una amplitud negativa: añade π a la fase. La amplitud siempre es positiva.") +
    "<h5>Velocidad y aceleración de vibración</h5>" +
    "<p>Para ver cómo se mueve <b>un punto concreto</b> (x fija) derivamos respecto al tiempo: <i>v</i><sub>y</sub> = ∂<i>y</i>/∂<i>t</i> = <i>Aω</i>·cos(<i>ωt</i> ∓ <i>kx</i> + <i>φ</i><sub>0</sub>) y <i>a</i><sub>y</sub> = −<i>ω</i>²·<i>y</i>. Sus máximos son <i>v</i><sub>máx</sub> = <i>Aω</i> y <i>a</i><sub>máx</sub> = <i>Aω</i>². Fíjate en que no aparece <i>λ</i> en la velocidad máxima de vibración: depende de A y de la frecuencia, no de lo rápido que viaje la onda. Una cuerda puede transmitir una onda lenta y agitarse con rapidez, o al revés.</p>" +
    "<h5>Dos gráficas, dos preguntas distintas</h5>" +
    tabla(["Gráfica", "Qué es", "Qué se lee"], [
      ["<i>y</i> frente a <i>x</i> (a <i>t</i> fijo)", "una <b>foto</b> de toda la onda", "amplitud y <b>longitud de onda</b> (distancia entre dos crestas)"],
      ["<i>y</i> frente a <i>t</i> (a <i>x</i> fijo)", "el <b>vídeo</b> de un solo punto", "amplitud y <b>periodo</b> (tiempo entre dos crestas)"]
    ], "q3t") +
    "<p>Con las dos gráficas calculas <i>v</i> = <i>λ/T</i>. Un truco: en la foto, para saber si un punto sube o baja, <b>desplaza mentalmente la onda un poquito en el sentido de avance</b>: lo que había detrás de ese punto es lo que va a tener enseguida.</p>" +
    "<h5>Diferencia de fase entre dos puntos o dos instantes</h5>" +
    "<p>Entre dos puntos a distancias <i>x</i><sub>1</sub> y <i>x</i><sub>2</sub> (mismo instante) la diferencia de fase es <b>Δ<i>φ</i> = <i>k</i>·Δ<i>x</i> = 2π·Δ<i>x</i>/<i>λ</i></b>; para el mismo punto en dos instantes, <b>Δ<i>φ</i> = <i>ω</i>·Δ<i>t</i> = 2π·Δ<i>t</i>/<i>T</i></b>. Dos puntos están <b>en fase</b> (concordancia) si Δ<i>x</i> = <i>nλ</i> (Δφ = 2π<i>n</i>) y <b>en oposición de fase</b> si Δ<i>x</i> = (2<i>n</i>+1)<i>λ</i>/2 (Δφ = (2<i>n</i>+1)π): suben y bajan siempre al revés.</p>" +
    w("f2_fase") +
    "<h5>Energía que transporta una onda</h5>" +
    "<p>Cada partícula de masa <i>m</i> tiene la energía de un MAS, <i>E</i> = ½<i>m</i>·<i>ω</i>²·<i>A</i>² = 2π²<i>m</i>·<i>f</i>²·<i>A</i>². Por eso <b>la energía de una onda es proporcional al cuadrado de la amplitud y al cuadrado de la frecuencia</b>: duplicar la amplitud cuadruplica la energía (¡y la potencia!). La onda no arrastra materia: lo que viaja es esa energía de unas partículas a las siguientes.</p>");

  // ---------------------------------------------------------------- 3. Sonido
  secciones[2] = env(
    "<h5>Cómo se produce y se propaga</h5>" +
    "<p>Un altavoz, una cuerda vocal o una cuerda de guitarra empujan el aire y crean zonas de <b>compresión</b> (más presión) y de <b>rarefacción</b> (menos) que se propagan: una onda longitudinal. Las moléculas sólo oscilan unos micrómetros hacia delante y hacia atrás. Necesita medio material: <b>en el vacío no hay sonido</b> (por eso en el espacio, «nadie puede oírte gritar»). Va más rápido cuanto más rígido y menos denso es el medio: ~340 m/s en el aire, ~1 500 m/s en el agua, ~5 000 m/s en el acero. En el aire, la velocidad sube unos 0,6 m/s por cada grado de temperatura.</p>" +
    "<p>El oído humano percibe entre unos <b>20 Hz y 20 000 Hz</b>: por debajo, <b>infrasonidos</b> (elefantes, terremotos); por encima, <b>ultrasonidos</b> (murciélagos, ecografía). Con v = 340 m/s, la longitud de onda audible va de 17 m (20 Hz) a 1,7 cm (20 000 Hz); eso explica por qué los graves rodean las esquinas (difracción) y los agudos no.</p>" +
    "<h5>Intensidad: cuánta energía llega por segundo y metro cuadrado</h5>" +
    "<p>La <b>intensidad</b> es la energía que atraviesa una superficie perpendicular a la propagación por unidad de tiempo y de superficie, es decir, la potencia por metro cuadrado: <b><i>I</i> = <i>P</i>/<i>S</i></b> (W/m²). Para un foco puntual en un medio que no absorbe, la energía se reparte sobre una esfera de área 4π<i>r</i>²:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>I</i> = <i>P</i>/(4π<i>r</i>²) &nbsp; ⇒ &nbsp; <i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = (<i>r</i><sub>2</sub>/<i>r</i><sub>1</sub>)² &nbsp; · &nbsp; <i>I</i> ∝ <i>A</i>² ⇒ <i>A</i> ∝ 1/<i>r</i></div></div>" +
    "<p>Al <b>doblar la distancia</b>, la intensidad se reduce a la <b>cuarta parte</b> y la amplitud a la mitad. Esta es la <b>atenuación geométrica</b>; la <i>absorción</i> del medio añade una pérdida extra que estos problemas no consideran.</p>" +
    "<h5>Nivel de intensidad: los decibelios</h5>" +
    "<p>El oído responde de forma logarítmica: de 10⁻¹² a 1 W/m² hay un factor de un billón entre lo mínimo audible y lo doloroso. Por eso se mide con el <b>nivel de intensidad</b>:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>β</i> = 10·log(<i>I</i>/<i>I</i><sub>0</sub>) dB &nbsp; ⇔ &nbsp; <i>I</i> = <i>I</i><sub>0</sub>·10<sup><i>β</i>/10</sup> &nbsp; · &nbsp; <i>I</i><sub>0</sub> = 10<sup>−12</sup> W/m²</div></div>" +
    tabla(["Fuente", "β (dB)", "I (W/m²)"], [
      ["Umbral de audición", "0", "10<sup>−12</sup>"],
      ["Susurro en una biblioteca", "30", "10<sup>−9</sup>"],
      ["Conversación", "60", "10<sup>−6</sup>"],
      ["Tráfico intenso", "80", "10<sup>−4</sup>"],
      ["Discoteca / concierto", "110", "10<sup>−1</sup>"],
      ["Umbral del dolor", "120", "1"]
    ], "q3t") +
    "<p>Reglas de oro que ahorran cuentas: cada <b>+10 dB</b> multiplica por 10 la intensidad; <b>+3 dB</b> la multiplican por 2 (10·log 2 = 3,01); doblar la distancia a un foco puntual da <b>−6 dB</b> (10·log 4 = 6,02). La diferencia entre dos niveles depende sólo del cociente: <i>β</i><sub>2</sub> − <i>β</i><sub>1</sub> = 10·log(<i>I</i><sub>2</sub>/<i>I</i><sub>1</sub>).</p>" +
    ojo("<b>Los decibelios no se suman</b>: 60 dB + 60 dB no son 120 dB. Se suman las <i>intensidades</i> (en W/m²) y luego se calcula β: dos fuentes iguales de 60 dB dan 63 dB; diez, 70 dB.") +
    w("f2_intensidad") +
    "<h5>Las tres cualidades del sonido, con sus números</h5>" +
    "<p>La <b>intensidad</b> (sonoridad) depende de la amplitud (I ∝ A²); el <b>tono</b> (grave/agudo) depende de la frecuencia; el <b>timbre</b> depende de la forma de la onda, es decir, de los armónicos que acompañan a la frecuencia fundamental. Un la de 440 Hz tocado por un violín y por una flauta tiene la misma frecuencia y la misma altura de tono, pero la mezcla de armónicos es distinta. Y cuidado: sonoridad (lo que el oído nota) y nivel en dB no son lo mismo que intensidad: el oído es más sensible a unas frecuencias (2–4 kHz) que a otras.</p>");

  // ---------------------------------------------------------------- 4. Doppler
  secciones[3] = env(
    "<h5>El caso general: se mueven la fuente y el observador</h5>" +
    "<p>El <b>efecto Doppler</b> es el cambio de la frecuencia percibida cuando hay movimiento relativo entre fuente y observador. Con una fuente que se acerca, los frentes se emiten «cada vez más cerca» unos de otros (λ menor) y se oye más agudo; con un observador que se acerca, recibe los frentes con más frecuencia. La fórmula general, con velocidades medidas respecto al aire:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>f</i>′ = <i>f</i>·(<i>v</i> + <i>v</i><sub>o</sub>)/(<i>v</i> − <i>v</i><sub>s</sub>) &nbsp; · &nbsp; <i>v</i><sub>s</sub> &gt; 0 si la fuente <b>se acerca</b> al observador; <i>v</i><sub>o</sub> &gt; 0 si el observador <b>se acerca</b> a la fuente</div></div>" +
    "<p>Regla para no equivocarse: <b>acercarse siempre sube la frecuencia</b>. El numerador sube si el observador se acerca (+); el denominador baja si la fuente se acerca (−). Si se alejan, se cambia el signo: −<i>v</i><sub>o</sub> arriba y +<i>v</i><sub>s</sub> abajo. El original lo escribe sólo para la fuente que se acerca: <i>f</i>′ = <i>f</i>·<i>v</i>/(<i>v</i> − <i>v</i><sub>s</sub>).</p>" +
    w("f2_doppler") +
    "<h5>Detalles que se preguntan</h5>" +
    "<ul><li>La <b>velocidad del sonido no cambia</b> con el movimiento de la fuente: sólo depende del medio. Lo que cambia es <i>λ</i> (delante de la fuente, <i>λ</i> = (<i>v</i> − <i>v</i><sub>s</sub>)/<i>f</i>) y, con ella, la frecuencia recibida.</li><li>La frecuencia <b>emitida</b> no cambia: <i>f</i> sigue siendo la del foco. Lo que cambia es la <b>percibida</b>.</li><li>Si la fuente se mueve más rápido que el sonido (<i>v</i><sub>s</sub> &gt; <i>v</i>), los frentes se solapan en un cono y se produce una <b>onda de choque</b> (el «estampido sónico» de los aviones supersónicos); la fórmula de arriba ya no vale.</li><li>También se da en la luz (corrimiento al rojo de las galaxias que se alejan, radar de velocidad, ecografía Doppler de la sangre).</li></ul>");

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "5. Fenómenos ondulatorios: reflexión, refracción, difracción e interferencia", html: env(
    "<p>Las ondas se comportan de formas que las partículas no: éstas son las propiedades que las caracterizan.</p>" +
    tabla(["Fenómeno", "Qué ocurre", "Qué se conserva / cambia"], [
      ["<b>Reflexión</b>", "la onda rebota en una superficie; ángulo de incidencia = ángulo de reflexión", "mismo medio: v, f y λ iguales. En un extremo <b>fijo</b> la onda reflejada se invierte (Δφ = π); en un extremo <b>libre</b>, no"],
      ["<b>Refracción</b>", "al pasar a otro medio cambia de dirección: sen <i>i</i>/<i>v</i><sub>1</sub> = sen <i>r</i>/<i>v</i><sub>2</sub>", "<b>f no cambia</b>; v y λ cambian en la misma proporción: <i>λ</i><sub>1</sub>/<i>λ</i><sub>2</sub> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>. Si v disminuye, la onda se acerca a la normal"],
      ["<b>Difracción</b>", "la onda rodea obstáculos o se abre al pasar por una rendija", "es apreciable cuando el tamaño de la abertura es del orden de λ o menor: los graves (λ grande) rodean un muro; la luz (λ pequeñísima) apenas"],
      ["<b>Interferencia</b>", "dos ondas coherentes se suman (principio de superposición)", "constructiva si la diferencia de caminos <i>Δr</i> = <i>nλ</i> (en fase); destructiva si <i>Δr</i> = (2<i>n</i>+1)<i>λ</i>/2 (en oposición)"]
    ], "q3t") +
    "<p><b>Principio de superposición</b>: cuando dos ondas coinciden en un punto, el desplazamiento resultante es la <b>suma</b> de los desplazamientos que producirían por separado, y después cada una sigue su camino como si nada. Con dos altavoces iguales y en fase, un punto a distancias <i>r</i><sub>1</sub> y <i>r</i><sub>2</sub> recibe sonido máximo si |<i>r</i><sub>2</sub> − <i>r</i><sub>1</sub>| = <i>nλ</i> y silencio si es un número impar de semilongitudes de onda: el sonido <i>más</i> el sonido puede dar silencio, eso es lo que usan los auriculares con cancelación de ruido.</p>" +
    ojo("Al refractarse, la que <b>no</b> cambia es la frecuencia (la impone la fuente). Un error típico es decir que «λ se mantiene». Si el sonido pasa del aire (340 m/s) al agua (1 500 m/s), con f = 500 Hz, λ pasa de 0,68 m a 3,0 m.")) });

  nuevas.push({ h: "6. Ondas estacionarias: nodos, vientres y armónicos", html: env(
    "<p>Cuando una onda armónica se refleja en un extremo y vuelve sobre sí misma, la incidente y la reflejada (de igual A, f y λ, y sentidos opuestos) se superponen. Con un <b>extremo fijo en x = 0</b>, la reflejada se invierte (Δφ = π) y la suma es</p>" +
    "<div class='formula-wrap'><div class='formula'><i>y</i> = <i>A</i>·sen(<i>ωt</i> + <i>kx</i>) − <i>A</i>·sen(<i>ωt</i> − <i>kx</i>) = <b>2<i>A</i>·sen(<i>kx</i>)·cos(<i>ωt</i>)</b></div></div>" +
    "<p>No es una onda que avanza: <b>cada punto vibra con su propia amplitud</b> 2<i>A</i>·|sen <i>kx</i>|, todos a la vez en fase o en oposición. Hay puntos que no se mueven nunca (<b>nodos</b>) y otros con la máxima amplitud 2<i>A</i> (<b>vientres</b>).</p>" +
    tabla(["", "Extremo fijo en x = 0", "Extremo libre en x = 0"], [
      ["Ecuación", "2<i>A</i>·sen(<i>kx</i>)·cos(<i>ωt</i>)", "2<i>A</i>·cos(<i>kx</i>)·sen(<i>ωt</i>)"],
      ["Nodos (<i>y</i> = 0 siempre)", "<i>x</i> = <i>nλ</i>/2 (en el extremo hay un nodo)", "<i>x</i> = (2<i>n</i>+1)<i>λ</i>/4"],
      ["Vientres (amplitud 2<i>A</i>)", "<i>x</i> = (2<i>n</i>+1)<i>λ</i>/4", "<i>x</i> = <i>nλ</i>/2 (en el extremo hay un vientre)"]
    ], "q3t") +
    "<p>En los dos casos, <b>entre dos nodos consecutivos (o dos vientres) hay λ/2</b> y entre un nodo y un vientre, λ/4. Todos los puntos entre dos nodos vibran en fase; a un lado y otro de un nodo, en oposición.</p>" +
    w("f2_estacionaria") +
    "<h5>Armónicos: sólo caben algunas ondas</h5>" +
    "<p>Si el medio está limitado (cuerda atada por los dos extremos, tubo de órgano), sólo se mantienen las ondas estacionarias que cumplen las condiciones de contorno en los extremos: nodo en un extremo fijo o cerrado, vientre (de desplazamiento) en uno abierto o libre. Eso <b>cuantiza</b> las frecuencias.</p>" +
    tabla(["Sistema", "Condición", "Longitudes de onda y frecuencias"], [
      ["Cuerda de longitud <i>L</i>, <b>dos extremos fijos</b>", "<i>L</i> = <i>n</i>·<i>λ</i>/2", "<i>λ</i><sub>n</sub> = 2<i>L</i>/<i>n</i>; <i>f</i><sub>n</sub> = <i>n·v</i>/(2<i>L</i>) = <i>n·f</i><sub>1</sub> (n = 1, 2, 3 …)"],
      ["Tubo <b>abierto</b> por los dos extremos", "<i>L</i> = <i>n</i>·<i>λ</i>/2", "igual que la cuerda: todos los armónicos"],
      ["Tubo <b>cerrado</b> por un extremo", "<i>L</i> = (2<i>n</i>−1)·<i>λ</i>/4", "<i>λ</i><sub>n</sub> = 4<i>L</i>/(2<i>n</i>−1); <i>f</i> = (2<i>n</i>−1)·<i>v</i>/(4<i>L</i>): sólo los impares (<i>f</i><sub>1</sub>, 3<i>f</i><sub>1</sub>, 5<i>f</i><sub>1</sub> …)"]
    ], "q3t") +
    "<p>El <b>armónico fundamental</b> (n = 1, <i>f</i><sub>1</sub>) es el más grave; los demás son múltiplos. La mezcla de armónicos de cada instrumento es su timbre. Un tubo cerrado suena una octava más grave que uno abierto de la misma longitud (λ<sub>1</sub> = 4<i>L</i> frente a 2<i>L</i>). En una cuerda, <i>v</i> = √(<i>T</i>/<i>μ</i>): más tensión, más agudo; más gruesa, más grave; más corta (el dedo del guitarrista), más aguda.</p>" +
    w("f2_armonicos") +
    ojo("<b>Onda viajera frente a estacionaria.</b> En la viajera todos los puntos tienen la misma amplitud y la fase avanza (ωt − kx); en la estacionaria la amplitud depende de x (2A·sen kx) y la fase no avanza: x y t están <i>separados</i> en dos factores. No transporta energía neta: la energía queda «encerrada» entre nodos.")) });

  nuevas.push({ h: "7. Del laboratorio a la calle: aplicaciones del sonido", html: env(
    "<h5>Sonar y ecografía: medir con el eco</h5>" +
    "<p>Un <b>sonar</b> emite un pulso, espera el eco y calcula la distancia con <i>d</i> = <i>v·t</i>/2 (el tiempo incluye la ida y la vuelta). Con <i>v</i> = 1 500 m/s en el agua y un eco a 0,80 s, el fondo está a 600 m (ejercicio d6). La <b>ecografía</b> hace lo mismo con ultrasonidos de varios MHz: cada tejido refleja una parte del pulso, y el tiempo de vuelta da la profundidad. Se usan ultrasonidos porque su longitud de onda es pequeña (a 3 MHz en tejido blando, λ ≈ 0,5 mm) y permite distinguir detalles; con un sonido grave, la difracción lo emborronaría todo. Si el tejido se mueve (la sangre, el corazón), el eco vuelve con otra frecuencia por el efecto Doppler: es la <b>ecografía Doppler</b>.</p>" +
    "<h5>Ruido y salud</h5>" +
    "<p>Como la escala de decibelios es logarítmica, una pequeña diferencia de nivel es una gran diferencia de energía: 85 dB, el nivel a partir del cual la exposición prolongada daña el oído, ya es 100 000 veces más intensidad que un susurro de 35 dB. Por eso las normas limitan el tiempo de exposición: cada +3 dB se reduce a la mitad el tiempo seguro. Un buen ejercicio de sentido común: unos auriculares a tope (≈ 100 dB) superan en 15 dB, es decir, unas 30 veces en intensidad, al umbral de riesgo.</p>" +
    "<h5>Instrumentos musicales: ondas estacionarias con nombre propio</h5>" +
    "<p>En una <b>guitarra</b> o un violín la cuerda fija la frecuencia (<i>f</i> = <i>v</i>/2<i>L</i>) y la caja de resonancia amplifica y da el timbre. Al pisar un traste se acorta la cuerda y sube el tono. En una <b>flauta</b> (tubo abierto) tapar agujeros alarga la columna de aire efectiva y baja el tono; el <b>clarinete</b> se comporta como un tubo cerrado en un extremo y por eso suena una octava más grave que una flauta de la misma longitud y con un timbre «hueco» de armónicos impares. Un <b>órgano</b> tiene un tubo por cada nota. Y el <b>vaso de cristal que se rompe con la voz</b> es resonancia: si la frecuencia de la fuente coincide con una frecuencia propia del vaso, la amplitud crece hasta la rotura.</p>" +
    "<h5>Velocidad del sonido y temperatura</h5>" +
    "<p>La velocidad del sonido en el aire sube con la temperatura (≈ 331 m/s a 0 °C y +0,6 m/s por grado). En un día de verano a 30 °C, <i>v</i> ≈ 349 m/s. Por eso un tubo de órgano «se afina» según la temperatura de la sala: con <i>L</i> fija, <i>f</i> = <i>v</i>/2<i>L</i> aumenta cuando el aire se calienta. En los problemas de Madrid se da <i>v</i> como dato; si no, usa 340 m/s.</p>") });

  nuevas.push({ h: "8. Problema PAU 1: analizar una ecuación de onda", html: env(
    ejemplo("De la ecuación a todas las magnitudes",
      "Una onda transversal se propaga por una cuerda según <i>y</i>(<i>x</i>,<i>t</i>) = 0,04·sen(10π<i>t</i> − 5π<i>x</i> + π/3) (SI). Calcula: a) amplitud, frecuencia, periodo, longitud de onda, velocidad y sentido de propagación; b) la elongación y la velocidad de vibración del punto <i>x</i> = 0,10 m en <i>t</i> = 0,05 s; c) la velocidad máxima de vibración; d) la diferencia de fase entre los puntos <i>x</i><sub>1</sub> = 0,10 m y <i>x</i><sub>2</sub> = 0,30 m; ¿cómo vibran uno respecto al otro?",
      ["<b>Datos:</b> comparamos con <i>y</i> = <i>A</i>·sen(<i>ωt</i> − <i>kx</i> + <i>φ</i><sub>0</sub>): ya está en forma estándar. <b>Esquema:</b> una cuerda horizontal con la onda moviéndose a la derecha.",
       "<b>a)</b> <i>A</i> = <b>0,04 m</b>; <i>ω</i> = 10π rad/s ⇒ <i>f</i> = <i>ω</i>/2π = <b>5 Hz</b>, <i>T</i> = 1/<i>f</i> = <b>0,2 s</b>; <i>k</i> = 5π rad/m ⇒ <i>λ</i> = 2π/<i>k</i> = <b>0,4 m</b>; <i>v</i> = <i>λf</i> = 0,4·5 = <b>2 m/s</b> (= <i>ω</i>/<i>k</i> = 10π/5π ✓). El signo es «−»: se propaga hacia <b>+x</b>.",
       "<b>b)</b> Fase: <i>θ</i> = 10π·0,05 − 5π·0,10 + π/3 = π/2 − π/2 + π/3 = π/3. <i>y</i> = 0,04·sen(π/3) = <b>0,0346 m</b>. Velocidad de vibración: <i>v</i><sub>y</sub> = <i>Aω</i>·cos θ = 0,04·10π·cos(π/3) = 0,4π·0,5 = <b>0,628 m/s</b> (hacia arriba).",
       "<b>c)</b> <i>v</i><sub>máx</sub> = <i>Aω</i> = 0,04·10π = 0,4π = <b>1,26 m/s</b>. Obsérvalo: es distinta de la velocidad de propagación, 2 m/s.",
       "<b>d)</b> Δ<i>φ</i> = <i>k</i>·Δ<i>x</i> = 5π·0,20 = <b>π rad</b> (180°). Δ<i>x</i> = 0,20 m = <i>λ</i>/2: los puntos están <b>en oposición de fase</b>: cuando uno está en una cresta, el otro está en un valle. (El punto 2, más lejos de la fuente, va retrasado Δ<i>t</i> = Δ<i>x</i>/<i>v</i> = 0,1 s = <i>T</i>/2.)",
       "<b>Interpretación:</b> un tren de ondas de 5 Hz y 40 cm que avanza a 2 m/s, mientras cada punto de la cuerda se agita arriba y abajo con una velocidad máxima de 1,26 m/s."])) });

  nuevas.push({ h: "9. Problema PAU 2: intensidad y nivel de intensidad", html: env(
    ejemplo("Una fuente sonora puntual y varios oyentes",
      "Una fuente sonora puntual emite con potencia de 0,50 W en un medio que no absorbe. Calcula: a) la intensidad a 2,0 m; b) el nivel de intensidad en ese punto; c) la distancia a la que el nivel es de 60 dB; d) el nivel de intensidad a 2,0 m si funcionan a la vez dos fuentes iguales.",
      ["<b>Datos:</b> <i>P</i> = 0,50 W; <i>r</i> = 2,0 m; <i>I</i><sub>0</sub> = 1,0·10<sup>−12</sup> W/m². <b>Esquema:</b> ondas esféricas que se reparten la potencia sobre esferas crecientes.",
       "<b>a)</b> <i>I</i> = <i>P</i>/(4π<i>r</i>²) = 0,50/(4π·2,0²) = 0,50/50,3 = <b>9,95·10<sup>−3</sup> W/m²</b>.",
       "<b>b)</b> <i>β</i> = 10·log(<i>I</i>/<i>I</i><sub>0</sub>) = 10·log(9,95·10<sup>−3</sup>/10<sup>−12</sup>) = 10·log(9,95·10<sup>9</sup>) = 10·(9,998) = <b>99,98 ≈ 100 dB</b>.",
       "<b>c)</b> 60 dB ⇒ <i>I</i> = <i>I</i><sub>0</sub>·10<sup>6</sup> = 10<sup>−6</sup> W/m². <i>r</i> = √(<i>P</i>/(4π<i>I</i>)) = √(0,50/(4π·10<sup>−6</sup>)) = <b>199,5 m ≈ 2,0·10² m</b>.",
       "<b>d)</b> Dos fuentes: se suman las <b>intensidades</b>, <i>I</i>′ = 2<i>I</i> = 1,99·10<sup>−2</sup> W/m²; <i>β</i>′ = 10·log(1,99·10<sup>10</sup>) = <b>102,99 ≈ 103 dB</b>. (Comprobación: 100 + 10·log 2 = 103 dB.)",
       "<b>Interpretación:</b> 100 dB a dos metros de medio vatio es un volumen de discoteca; basta alejarse 200 m (100 veces más lejos) para bajar 40 dB, hasta el nivel de una conversación. Duplicar las fuentes sólo añade 3 dB: por eso hace falta mucha potencia para que se note."])) });

  nuevas.push({ h: "10. Problema PAU 3: efecto Doppler", html: env(
    ejemplo("La sirena de una ambulancia",
      "Una ambulancia emite una sirena de 700 Hz. Calcula la frecuencia que percibe un peatón en reposo cuando: a) la ambulancia se acerca a 25 m/s; b) se aleja a 25 m/s; c) ¿qué frecuencia percibiría el peatón si, con la ambulancia parada, él caminara hacia ella a 10 m/s? d) ¿Y si se mueven los dos acercándose? Usa v = 340 m/s.",
      ["<b>Datos:</b> <i>f</i> = 700 Hz; <i>v</i> = 340 m/s. <b>Criterio:</b> acercarse eleva la frecuencia: <i>f</i>′ = <i>f</i>(<i>v</i> + <i>v</i><sub>o</sub>)/(<i>v</i> − <i>v</i><sub>s</sub>), con <i>v</i><sub>s</sub> &gt; 0 si la fuente se acerca y <i>v</i><sub>o</sub> &gt; 0 si el observador se acerca.",
       "<b>a)</b> <i>f</i>′ = 700·340/(340 − 25) = 700·340/315 = <b>755,6 Hz</b> (más aguda).",
       "<b>b)</b> Se aleja: <i>v</i><sub>s</sub> = −25 m/s. <i>f</i>′ = 700·340/(340 + 25) = 700·340/365 = <b>652,1 Hz</b> (más grave).",
       "<b>c)</b> Observador que se acerca, fuente en reposo: <i>f</i>′ = 700·(340 + 10)/340 = <b>720,6 Hz</b>.",
       "<b>d)</b> Ambos: <i>f</i>′ = 700·(340 + 10)/(340 − 25) = 700·350/315 = <b>777,8 Hz</b>.",
       "<b>Interpretación:</b> al pasar la ambulancia el tono cae de 756 a 652 Hz (≈ 100 Hz): ese «uiiiuuu» es el efecto Doppler. Observa que a) y c) no dan lo mismo aunque la velocidad relativa sea parecida: la fórmula no es simétrica porque lo que se mueve respecto al aire es distinto."])) });

  nuevas.push({ h: "11. Problema PAU 4: cuerda y tubo", html: env(
    ejemplo("Armónicos de una cuerda y de un tubo cerrado",
      "Una cuerda de 0,80 m, sujeta por ambos extremos, transporta ondas a 100 m/s. a) Calcula la longitud de onda y la frecuencia del modo fundamental y del tercer armónico; b) escribe la posición de los nodos del segundo armónico; c) un tubo de 0,50 m cerrado por un extremo contiene aire (v = 340 m/s): calcula las tres frecuencias más bajas con que puede resonar.",
      ["<b>Datos:</b> <i>L</i> = 0,80 m, <i>v</i> = 100 m/s (cuerda); <i>L</i> = 0,50 m, <i>v</i> = 340 m/s (tubo). <b>Esquema:</b> cuerda con nodos en los extremos; tubo con nodo en el cerrado y vientre en el abierto.",
       "<b>a)</b> <i>L</i> = <i>n</i>·<i>λ</i>/2 ⇒ <i>λ</i><sub>1</sub> = 2<i>L</i> = <b>1,6 m</b>, <i>f</i><sub>1</sub> = <i>v</i>/<i>λ</i><sub>1</sub> = 100/1,6 = <b>62,5 Hz</b>. Tercer armónico: <i>λ</i><sub>3</sub> = 2<i>L</i>/3 = 0,533 m, <i>f</i><sub>3</sub> = 3<i>f</i><sub>1</sub> = <b>187,5 Hz</b>.",
       "<b>b)</b> Segundo armónico: <i>λ</i><sub>2</sub> = <i>L</i> = 0,80 m. Los nodos están cada <i>λ</i>/2 = 0,40 m: en <b><i>x</i> = 0, 0,40 m y 0,80 m</b> (los dos extremos y el centro); el vientre, en 0,20 m y 0,60 m.",
       "<b>c)</b> Tubo cerrado: <i>f</i> = (2<i>n</i>−1)·<i>v</i>/(4<i>L</i>) = (2<i>n</i>−1)·340/2,0 = (2<i>n</i>−1)·170 Hz: <b>170 Hz, 510 Hz y 850 Hz</b> (sólo impares).",
       "<b>Interpretación:</b> la cuerda tiene todos los múltiplos (62,5; 125; 187,5 …); el tubo cerrado sólo 1, 3, 5 veces la fundamental. Para tocar un la de 440 Hz con un tubo cerrado en su fundamental haría falta L = 340/(4·440) = 19 cm."])) });

  nuevas.push({ h: "12. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid, ondas y sonido aparece como una <b>cuestión</b> «razone» o como un <b>problema</b> que parte de una ecuación o de una gráfica. Patrones más repetidos:</p>" +
    tabla(["Pregunta típica", "Lo que hay que decir"], [
      ["Dada y(x,t), calcula A, f, λ, v, sentido", "Forma estándar y comparar: <i>ω</i> = 2π<i>f</i>, <i>k</i> = 2π/<i>λ</i>, <i>v</i> = <i>ω/k</i>; el signo da el sentido."],
      ["Velocidad de vibración de un punto", "Derivar respecto a <i>t</i>: <i>Aω</i>·cos(fase). Máximo <i>Aω</i>. No es <i>v</i>."],
      ["Diferencia de fase entre dos puntos", "Δφ = <i>k</i>Δ<i>x</i>; si Δx = λ/2, oposición de fase."],
      ["¿Qué pasa con la intensidad al duplicar la distancia?", "I/4 (I ∝ 1/r²); A/2; −6 dB."],
      ["Nivel de intensidad con dos fuentes", "Se suman intensidades; dos iguales: +3 dB."],
      ["¿Qué cambia al pasar la onda a otro medio?", "v y λ cambian (en proporción); f y T no."],
      ["Onda estacionaria: nodos y vientres", "Nodos cada λ/2; con extremo fijo hay un nodo en él."],
      ["Frecuencia de un tubo o cuerda", "Fijar la condición de contorno, escribir L en función de λ y despejar f = v/λ."],
      ["Doppler", "Fórmula con signos: acercarse sube f. La velocidad del sonido no cambia."]
    ], "q3t") +
    "<h5>Plantilla para responder bien</h5>" +
    "<ol><li><b>Datos y unidades</b> en el SI (cm → m, Hz, rad).</li><li><b>Identifica</b> qué te piden: foto (x) o vídeo (t), onda viajera o estacionaria, intensidad o nivel.</li><li><b>Fórmula literal</b>, luego números con unidades.</li><li><b>Calculadora en radianes</b> cuando evalúes un seno de la ecuación.</li><li><b>Una frase</b> que interprete el resultado.</li></ol>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis5a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
