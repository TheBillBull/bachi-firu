/* ============================================================
   Física II · ampliaciones · Tema 8: Relatividad especial
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t08b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t8.js: f2_gamma, f2_relojes, f2_energia.
   Constantes (las de los exámenes de Madrid): c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C; mₑ = 9,1·10⁻³¹ kg; m_p = 1,67·10⁻²⁷ kg;
   1 u = 1,66·10⁻²⁷ kg; h = 6,63·10⁻³⁴ J·s; 1 eV = 1,6·10⁻¹⁹ J.

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Por qué fallaba la relatividad de Galileo (Michelson-Morley) y qué dicen los dos postulados → sección 1.
   2. Qué es γ y cuándo importa (v/c pequeño ⇒ γ ≈ 1) → sección 2 + f2_gamma + sección 6.
   3. Tiempo propio: quién lo mide (el reloj que va contigo, los dos sucesos en el mismo lugar) → sección 2 + f2_relojes + problema 1.
   4. Longitud propia y contracción solo en la dirección del movimiento → sección 3 + f2_relojes.
   5. Muones atmosféricos: llegan al suelo por la dilatación (o la contracción, según quién cuente) → sección 2 + problema 1.
   6. E = mc², energía en reposo; E_c = (γ−1)mc² frente a ½mv²; E = γmc²; E² = (pc)² + (mc²)² → sección 4 + f2_energia + problemas 2 y 3.
   7. Unidades: eV, MeV, MeV/c² y paso J ↔ MeV → sección 5.
   8. Qué NO dice la relatividad (no «la masa crece», no se supera c, es recíproca) → sección 6 y errores del test.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t8/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Postulados
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Velocidad de la luz en el vacío, <i>c</i>", "3·10<sup>8</sup> m/s"],
      ["Carga elemental, <i>e</i> (1 eV = 1,6·10<sup>−19</sup> J)", "1,6·10<sup>−19</sup> C"],
      ["Masa del electrón, <i>m</i><sub>e</sub>", "9,1·10<sup>−31</sup> kg"],
      ["Masa del protón, <i>m</i><sub>p</sub>", "1,67·10<sup>−27</sup> kg"],
      ["Unidad de masa atómica, 1 u", "1,66·10<sup>−27</sup> kg"],
      ["Constante de Planck, <i>h</i>", "6,63·10<sup>−34</sup> J·s"]
    ], "q3t") +
    "<p>Con ellas, la energía en reposo del electrón sale <i>m</i><sub>e</sub><i>c</i>² = 8,19·10<sup>−14</sup> J = 0,512 MeV. Los libros dan 0,511 MeV (usan constantes con más cifras): la diferencia es del 0,2 %, menor que la tolerancia de la corrección.</p>" +
    "<h5>La relatividad de Galileo: lo que nos dice el sentido común</h5>" +
    "<p>Ya en el siglo XVII Galileo sabía que dentro de un barco que navega suave y recto <b>no se puede saber, con experimentos mecánicos, si el barco se mueve</b>: una bola cae igual que en tierra y un pez nada igual en su pecera. Es el <b>principio de relatividad</b>: las leyes de la física son las mismas en todos los <b>sistemas de referencia inerciales</b> (los que no aceleran ni giran, es decir, los que se mueven con velocidad constante unos respecto a otros).</p>" +
    "<p>En la física de Galileo y Newton, además, las velocidades <b>se suman</b>: si en el tren que va a 30 m/s lanzas una pelota hacia delante a 10 m/s, desde el andén se mide 40 m/s. Y el tiempo y las distancias son iguales para todos. Esto funciona perfectamente… hasta que se aplica a la luz.</p>" +
    "<h5>El problema de la luz: Maxwell y el «éter»</h5>" +
    "<p>Las ecuaciones de Maxwell (tema 7) predicen que las ondas electromagnéticas viajan a <i>c</i> = 1/√(<i>μ</i><sub>0</sub><i>ε</i><sub>0</sub>) ≈ 3·10<sup>8</sup> m/s, un valor fijo. ¿Respecto a qué? Como las ondas del sonido necesitan aire y las del mar necesitan agua, se supuso que la luz necesitaba un medio, el <b>éter luminífero</b>, en reposo absoluto. La Tierra, al moverse por el éter a unos 30 km/s en su órbita, debería sentir un «viento de éter», y la velocidad de la luz medida debería depender de la dirección, como la del sonido depende del viento.</p>" +
    "<h5>Michelson y Morley (1887): el experimento que no encontró nada</h5>" +
    "<p>Albert Michelson y Edward Morley construyeron un <b>interferómetro</b>: un rayo de luz se divide en dos que recorren dos brazos perpendiculares, se reflejan en espejos y vuelven a juntarse. Si hubiera viento de éter, el rayo que va a favor y en contra del viento tardaría un poco distinto que el que va de lado, y al girar el aparato las franjas de interferencia se habrían desplazado. <b>No se desplazaron</b>: la velocidad de la luz era la misma en todas las direcciones y en todas las épocas del año. Dicho con una imagen: nadaban a favor y en contra de una corriente que no existía.</p>" +
    "<h5>Los dos postulados de Einstein (1905)</h5>" +
    "<p>En vez de salvar el éter con parches, Einstein tomó el resultado como un principio y construyó la teoría a partir de dos postulados:</p>" +
    "<ol><li><b>Principio de relatividad</b>: las leyes de la física (también las del electromagnetismo) son las mismas en todos los sistemas de referencia inerciales.</li><li><b>Constancia de <i>c</i></b>: la velocidad de la luz en el vacío vale <i>c</i> para todos los observadores inerciales, <b>sea cual sea el movimiento de la fuente o del observador</b>.</li></ol>" +
    "<p>El segundo choca con la suma de velocidades: si una nave que va a 0,9<i>c</i> enciende un faro hacia delante, <b>desde la nave y desde la Tierra se mide la luz a <i>c</i></b>, no a 1,9<i>c</i>. Para que esto sea posible no queda más remedio que cambiar lo que Galileo daba por obvio: <b>el tiempo y la longitud dejan de ser iguales para todos los observadores</b>. Las dos secciones siguientes lo cuantifican.</p>" +
    ojo("<b>El éter no se «refuta» solo con Michelson-Morley, pero sobra</b>: el resultado nulo es lo que cuenta la PAU. Y ojo con una idea frecuente: la relatividad <b>no</b> dice que «todo es relativo»; dice que las leyes y la velocidad <i>c</i> son <b>absolutas</b> (iguales para todos), y que lo que depende del observador son los intervalos de tiempo y de espacio.") +
    "<h5>La simultaneidad deja de ser absoluta</h5>" +
    "<p>Una consecuencia inmediata: dos sucesos simultáneos para un observador pueden no serlo para otro en movimiento. Imagina un vagón con una lámpara en el centro que se enciende; la luz llega a la vez a las dos paredes para quien va dentro. Para quien mira desde el andén, la pared de atrás avanza hacia la luz y la de delante se aleja, pero la luz va a <i>c</i> en los dos sentidos: <b>llega antes a la pared de atrás</b>. Esta «pérdida de la simultaneidad» es la raíz de la dilatación del tiempo y de la contracción de la longitud.</p>"
  );

  // ---------------------------------------------------------------- 2. Dilatación del tiempo
  secciones[1] = env(
    "<h5>Un reloj de luz y la fórmula sin trucos</h5>" +
    "<p>Construye un reloj con dos espejos separados una distancia <i>d</i>; un pulso de luz rebota entre ellos y cada «tic» es un viaje de ida y vuelta: <i>Δt</i><sub>0</sub> = 2<i>d</i>/<i>c</i>. Si ese reloj va en una nave, para quien va en ella el pulso sube y baja en vertical. Para quien lo ve pasar con velocidad <i>v</i>, el pulso recorre una trayectoria <b>oblicua</b>, más larga, y como la luz sigue yendo a <i>c</i>, tarda más. Con Pitágoras: (<i>c</i>·<i>Δt</i>/2)² = <i>d</i>² + (<i>v</i>·<i>Δt</i>/2)². Despejando:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>Δt</i> = <i>γ</i>·<i>Δt</i><sub>0</sub> &nbsp; con &nbsp; <i>γ</i> = " + H.fr("1", "√(1 − <i>v</i>²/<i>c</i>²)") + "</div></div>" +
    "<p>(En el texto original del tema la fracción se ve «1√1 − v²/c²»: se lee <b>γ = 1 dividido entre la raíz de 1 − v²/c²</b>.) Como <i>v</i> &lt; <i>c</i>, <i>γ</i> ≥ 1 y el tiempo medido <i>Δt</i> es siempre mayor o igual que el propio <i>Δt</i><sub>0</sub>.</p>" +
    ojo("<b>Tiempo propio: ¿quién lo mide?</b> El tiempo propio <i>Δt</i><sub>0</sub> es el que mide <b>un solo reloj, el que está presente en los dos sucesos</b> (los ve en el mismo lugar): el reloj que viaja con la nave, o con el muón. El otro observador necesita <b>dos relojes sincronizados en dos lugares</b> y mide un tiempo mayor. Antes de sustituir, pregúntate: «¿qué reloj está en reposo respecto a los dos sucesos?». Ese es <i>Δt</i><sub>0</sub>.") +
    "<h5>El factor γ: cuándo importa de verdad</h5>" +
    tabla(["v / c", "v (m/s)", "γ", "Comentario"], [
      ["0,0000008 (avión)", "250", "1 + 3,5·10<sup>−13</sup>", "Imperceptible; solo con relojes atómicos"],
      ["0,1", "3·10<sup>7</sup>", "1,005", "Efecto del 0,5 %"],
      ["0,5", "1,5·10<sup>8</sup>", "1,155", "Efecto del 15 %"],
      ["0,6", "1,8·10<sup>8</sup>", "1,25", "Número «bonito»: 3-4-5"],
      ["0,8", "2,4·10<sup>8</sup>", "1,667", "Otro número bonito: 5/3"],
      ["0,9", "2,7·10<sup>8</sup>", "2,294", "Más del doble"],
      ["0,99", "2,97·10<sup>8</sup>", "7,09", "Siete veces"],
      ["0,998 (muón)", "2,994·10<sup>8</sup>", "15,8", "Cada segundo propio, 15,8 fuera"]
    ], "q3t") +
    "<p>A velocidades cotidianas, <i>γ</i> ≈ 1 + <i>v</i>²/(2<i>c</i>²): una cifra tan pequeña que la mecánica de Newton es una aproximación perfecta. La relatividad «se nota» cuando <i>v</i> se acerca a una fracción apreciable de <i>c</i>: electrones en un tubo de rayos X o en un acelerador, partículas de los rayos cósmicos, núcleos que se desintegran. Juega con la curva: <b>γ casi no se mueve hasta 0,5<i>c</i> y luego se dispara</b>.</p>" +
    w("f2_gamma") +
    "<h5>Los muones: la prueba que cae del cielo</h5>" +
    "<p>Cuando los rayos cósmicos chocan con la alta atmósfera (a unos 10 km de altura) producen <b>muones</b>, partículas inestables que se desintegran en promedio a los <i>τ</i><sub>0</sub> = 2,2 µs <b>de su propio reloj</b>. Aun a 0,998<i>c</i>, la física clásica dice que recorrerían solo 0,998·3·10<sup>8</sup>·2,2·10<sup>−6</sup> ≈ 660 m antes de desintegrarse, y casi ninguno llegaría al suelo. Y sin embargo se detectan <b>muchos</b>. La explicación: desde la Tierra su reloj va γ = 15,8 veces más lento, así que viven (visto desde aquí) <i>Δt</i> = 15,8·2,2 = 35 µs y recorren ≈ 10 km. Es la comprobación experimental más directa de la dilatación del tiempo; el problema 1 la desarrolla con números.</p>" +
    ojo("<b>¿Quién tiene razón, la Tierra o el muón?</b> Los dos, cada uno en su sistema. Desde la Tierra: el reloj del muón va lento y le da tiempo a llegar. Desde el muón: su reloj va normal, pero <b>la atmósfera está contraída</b> (sección 3) y solo debe recorrer unos 660 m. Distinta explicación, mismo resultado: el muón llega. Lo que no existe es una contradicción.")
  );

  // ---------------------------------------------------------------- 3. Contracción de la longitud
  secciones[2] = env(
    "<h5>Longitud propia y longitud medida</h5>" +
    "<p>La <b>longitud propia</b> <i>L</i><sub>0</sub> de un objeto es la que mide un observador <b>en reposo respecto a él</b> (la de la regla en tu mesa). Un observador que ve pasar el objeto con velocidad <i>v</i> mide, <b>a lo largo de la dirección del movimiento</b>:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>L</i> = " + H.fr("<i>L</i><sub>0</sub>", "<i>γ</i>") + " = <i>L</i><sub>0</sub>·√(1 − <i>v</i>²/<i>c</i>²)</div></div>" +
    "<p>Siempre <i>L</i> ≤ <i>L</i><sub>0</sub>: la longitud propia es la <b>máxima</b>. Las dimensiones perpendiculares al movimiento no cambian (una nave a 0,9<i>c</i> mide lo mismo de alto y de ancho, pero su largo se acorta a 0,436 de su valor).</p>" +
    "<h5>De dónde sale: es el mismo efecto que la dilatación</h5>" +
    "<p>Para medir la longitud de algo que se mueve hay que anotar <b>a la vez</b> dónde están sus dos extremos. Pero «a la vez» depende del observador (sección 1). Una forma limpia de verlo es con el tiempo: un observador de la estación ve pasar una nave de longitud propia <i>L</i><sub>0</sub> a velocidad <i>v</i> y cronometra cuánto tarda en pasar delante de él: <i>Δt</i> = <i>L</i>/<i>v</i>. El piloto, que ve la estación moverse hacia atrás a <i>v</i>, cronometra <i>Δt</i><sub>0</sub> = <i>L</i><sub>0</sub>/<i>v</i>. Los dos sucesos (morro y cola pasan por la estación) ocurren <b>en el mismo punto para la estación</b>, así que <b>el tiempo propio lo mide la estación</b> y el del piloto es mayor: <i>L</i><sub>0</sub>/<i>v</i> = <i>γ</i>·<i>L</i>/<i>v</i> ⇒ <i>L</i> = <i>L</i><sub>0</sub>/<i>γ</i>. La contracción es la dilatación del tiempo vista de otra manera.</p>" +
    w("f2_relojes") +
    ejemplo("Una nave de 100 m a 0,8c", "Una nave tiene 100 m de longitud propia y pasa ante una estación a 0,8<i>c</i>. ¿Cuánto mide para la estación y cuánto tarda en pasar?", [
      "<i>γ</i> = 1/√(1 − 0,64) = 1/0,6 = 1,667.",
      "<i>L</i> = <i>L</i><sub>0</sub>/<i>γ</i> = 100/1,667 = <b>60 m</b>.",
      "Tiempo en la estación: <i>Δt</i> = <i>L</i>/<i>v</i> = 60/(2,4·10<sup>8</sup>) = <b>2,5·10<sup>−7</sup> s</b> (propio, mide un solo reloj).",
      "Tiempo en la nave: 100/(2,4·10<sup>8</sup>) = 4,17·10<sup>−7</sup> s = 1,667·2,5·10<sup>−7</sup> ✓."
    ]) +
    ojo("<b>La contracción no es «ver» más corto:</b> es lo que <i>miden</i> observadores con relojes y reglas sincronizados. Lo ves en las fotos distorsionado por el tiempo que tarda la luz en llegar. Y es <b>recíproca</b>: desde la nave, es la estación la que se contrae. La longitud propia es la del objeto en <i>su</i> sistema de reposo. Distinguir cuál es esa longitud es el 90 % de estos problemas.")
  );

  // ---------------------------------------------------------------- 4. Masa-energía
  secciones[3] = env(
    "<h5>Energía en reposo: E₀ = mc²</h5>" +
    "<p>La conclusión más famosa: <b>un cuerpo de masa <i>m</i> en reposo tiene una energía</b> <i>E</i><sub>0</sub> = <i>m</i>·<i>c</i>² <b>sólo por existir</b>. Masa y energía son dos caras de la misma magnitud; <i>c</i>² (9·10<sup>16</sup> m²/s²) es el factor de cambio de unidades. De ahí que 1 g de materia equivalga a 9·10<sup>13</sup> J (la energía de ≈ 20 000 toneladas de TNT) y que, en las reacciones nucleares (tema 10), una pérdida diminuta de masa —el <b>defecto de masa</b>— se libere como una energía enorme: <i>E</i> = <i>Δm</i>·<i>c</i>².</p>" +
    "<h5>Energía total, cinética y momento: lo que cambia a velocidades altas</h5>" +
    "<p>Cuando un cuerpo se mueve, su energía total es mayor que la de reposo. Con el factor <i>γ</i> de la sección 2:</p>" +
    tabla(["Magnitud", "Expresión relativista", "Límite v ≪ c"], [
      ["Energía total", "<i>E</i> = <i>γ</i>·<i>m</i><i>c</i>²", "<i>mc</i>² + ½<i>mv</i>²"],
      ["Energía en reposo", "<i>E</i><sub>0</sub> = <i>m</i><i>c</i>²", "—"],
      ["Energía cinética", "<i>E</i><sub>c</sub> = <i>E</i> − <i>E</i><sub>0</sub> = (<i>γ</i> − 1)·<i>m</i><i>c</i>²", "½<i>mv</i>²"],
      ["Momento lineal", "<i>p</i> = <i>γ</i>·<i>m</i>·<i>v</i>", "<i>mv</i>"],
      ["Relación útil", "<i>E</i>² = (<i>pc</i>)² + (<i>mc</i>²)²", "—"],
      ["Partícula sin masa (fotón)", "<i>E</i> = <i>pc</i>", "—"]
    ], "q3t") +
    "<p>La <b>energía cinética relativista</b> es (<i>γ</i> − 1)<i>mc</i>², y no ½<i>mv</i>²: a baja velocidad, desarrollando <i>γ</i> ≈ 1 + <i>v</i>²/2<i>c</i>², las dos coinciden. A <i>v</i> = 0,1<i>c</i> la fórmula clásica se equivoca solo en el 0,75 %; a 0,6<i>c</i>, en un 28 % (comprueba ambas cifras en el simulador). Como <i>E</i> = <i>γmc</i>² crece sin límite cuando <i>v</i> → <i>c</i>, <b>acelerar un cuerpo con masa hasta <i>c</i> exigiría energía infinita</b>: <i>c</i> es el límite de velocidad.</p>" +
    w("f2_energia") +
    "<h5>Cómo se resuelven los problemas de energía relativista</h5>" +
    "<ol><li>Calcula <i>E</i><sub>0</sub> = <i>mc</i>² (en J, y en MeV si te lo piden).</li><li>Calcula <i>γ</i> a partir de <i>v</i>, o a partir de la energía: <i>γ</i> = 1 + <i>E</i><sub>c</sub>/<i>E</i><sub>0</sub> = <i>E</i>/<i>E</i><sub>0</sub>.</li><li>Obtén lo que pidan: <i>E</i><sub>c</sub> = (<i>γ</i> − 1)<i>E</i><sub>0</sub>; <i>E</i> = <i>γE</i><sub>0</sub>; <i>p</i> = <i>γmv</i>; <i>v</i> = <i>c</i>·√(1 − 1/<i>γ</i>²).</li><li>Comprueba con <i>E</i>² = (<i>pc</i>)² + (<i>mc</i>²)² si tienes dudas.</li></ol>" +
    ojo("<b>Dos errores clásicos.</b> (1) Usar ½<i>mv</i>² a velocidades de 0,5<i>c</i> o más. (2) Decir que «la masa aumenta con la velocidad»: la <b>masa <i>m</i></b> es una propiedad de la partícula y no cambia; lo que crece con la velocidad es la <b>energía total</b> (y el momento). En los libros antiguos oirás «masa relativista» = <i>γm</i>; el currículo actual la evita.")
  );

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "5. Unidades: eV, MeV y MeV/c²", html: env(
    "<p>Los julios son enormes para una partícula. Por eso en física atómica y nuclear se usa el <b>electronvoltio (eV)</b>: la energía que gana un electrón (carga <i>e</i>) al acelerarse con una diferencia de potencial de 1 V, <i>E</i> = <i>q</i>·<i>ΔV</i> = 1,6·10<sup>−19</sup> C · 1 V.</p>" +
    "<div class='formula-wrap'><div class='formula'>1 eV = 1,6·10<sup>−19</sup> J &nbsp; · &nbsp; 1 keV = 10³ eV &nbsp; · &nbsp; 1 MeV = 10⁶ eV = 1,6·10<sup>−13</sup> J &nbsp; · &nbsp; 1 GeV = 10⁹ eV</div></div>" +
    "<p>Paso de julios a MeV: <b>dividir entre 1,6·10<sup>−13</sup></b>. Por ejemplo, <i>m</i><sub>e</sub><i>c</i>² = 8,19·10<sup>−14</sup> J ÷ 1,6·10<sup>−13</sup> = <b>0,512 MeV</b>; <i>m</i><sub>p</sub><i>c</i>² = 1,503·10<sup>−10</sup> J = <b>939 MeV</b>. Un electrón acelerado desde el reposo por una diferencia de potencial de 200 kV tiene <i>E</i><sub>c</sub> = 200 keV = 0,2 MeV sin hacer más cuentas.</p>" +
    "<h5>Masas en MeV/c²</h5>" +
    "<p>Como <i>E</i><sub>0</sub> = <i>mc</i>², se puede dar la masa de una partícula como <i>m</i> = <i>E</i><sub>0</sub>/<i>c</i>² y medirla en <b>MeV/c²</b>: electrón 0,512 MeV/<i>c</i>²; protón 939 MeV/<i>c</i>²; 1 u = 931 MeV/<i>c</i>² (con las constantes de Madrid: 1,66·10<sup>−27</sup>·9·10<sup>16</sup>/1,6·10<sup>−13</sup> = 933,75; los libros dan 931,5 por usar <i>c</i> = 2,998·10⁸). Es la unidad natural para el defecto de masa: <b>1 u de masa ⇔ ≈ 931 MeV</b>. Del mismo modo, el momento se expresa en <b>MeV/c</b> (<i>pc</i> en MeV).</p>" +
    tabla(["Magnitud", "Unidad habitual en partículas", "Equivalencia SI"], [
      ["Energía", "eV, keV, MeV, GeV", "1 MeV = 1,6·10<sup>−13</sup> J"],
      ["Masa", "MeV/c²  (o u)", "1 MeV/c² = 1,6·10<sup>−13</sup>/9·10<sup>16</sup> = 1,78·10<sup>−30</sup> kg"],
      ["Momento", "MeV/c", "1 MeV/c = 5,33·10<sup>−22</sup> kg·m/s"]
    ], "q3t") +
    ojo("<b>Ojo con el paso de unidades en un examen:</b> primero decide si el resultado se pide en J o en MeV, y no mezcles. Si <i>m</i> está en kg, <i>E</i> sale en J; para pasar a MeV divide entre 1,6·10<sup>−13</sup>. Un error típico es dividir entre 1,6·10<sup>−19</sup> y quedarse en eV sin darse cuenta.")
  ) });

  nuevas.push({ h: "6. Cuándo importa la relatividad (y lo que no dice)", html: env(
    "<h5>Aplicaciones en las que no se puede ignorar</h5>" +
    "<ul><li><b>GPS</b>: los relojes de los satélites (a 3,9 km/s) van más lentos por su velocidad (≈ −7 µs al día) y, por la relatividad general (gravedad más débil), más rápidos (≈ +45 µs al día). Sin corregir el balance (+38 µs/día), el error de posición crecería ≈ 11 km al día, porque 1 µs de error de reloj son 300 m.</li><li><b>Aceleradores de partículas</b> (LHC): un protón con energía de 7 TeV tiene γ ≈ 7500 y se mueve a 0,999999991<i>c</i>; solo se diseña bien con la relatividad.</li><li><b>Rayos cósmicos y muones</b>: sección 2.</li><li><b>PET médico</b>: un positrón y un electrón se aniquilan y su masa se convierte en dos fotones de 0,511 MeV cada uno, que detecta el aparato.</li><li><b>El Sol</b>: pierde ≈ 4,2·10⁹ kg de masa cada segundo, convertidos en luz (problema 3).</li></ul>" +
    "<h5>Qué no dice la relatividad (ideas que se confunden)</h5>" +
    tabla(["Idea errónea", "Lo correcto"], [
      ["«Todo es relativo»", "Las leyes físicas y <i>c</i> son iguales para todos; lo relativo son los intervalos de tiempo y de espacio"],
      ["«La masa aumenta con la velocidad»", "<i>m</i> no cambia; aumentan <i>E</i> = <i>γmc</i>² y <i>p</i> = <i>γmv</i>"],
      ["«Nada puede ir más rápido que c»", "Ningún cuerpo <b>con masa</b> puede alcanzarla ni superarla; la luz (sin masa) va siempre a <i>c</i>"],
      ["«El reloj en movimiento se atrasa de verdad solo para él»", "Es recíproco: cada observador ve el reloj del otro más lento. Ninguna asimetría hasta que uno acelera para volver"],
      ["«Un cuerpo en movimiento se encoge en las tres direcciones»", "Solo en la dirección del movimiento"]
    ], "q3t") +
    "<h5>La paradoja de los gemelos, sin misterio</h5>" +
    "<p>Una gemela viaja a 0,8<i>c</i> a una estrella a 4 años-luz y vuelve. Para la Tierra el viaje dura 10 años; el reloj de la viajera mide 10/<i>γ</i> = 6 años; al volver, ella es 4 años más joven. ¿Por qué no es simétrico? Porque <b>ella cambia de sistema de referencia</b> al dar la vuelta (acelera), y su sistema de reposo no es inercial en todo el viaje; el hermano de la Tierra sí lo es siempre. La asimetría es real, y está confirmada con relojes atómicos en aviones.</p>" +
    "<p>Fuera del temario de la PAU de Madrid queda la suma relativista de velocidades (<i>u</i> = (<i>u</i>′ + <i>v</i>)/(1 + <i>u′v</i>/<i>c</i>²)), pero ya habrás visto lo importante: la luz de una linterna lanzada desde una nave sigue viajando a <i>c</i>.</p>"
  ) });

  nuevas.push({ h: "7. Problema PAU 1: dilatación del tiempo y contracción (muones)", html: env(
    ejemplo("Muones que llegan al suelo",
      "Un muón creado en la alta atmósfera viaja hacia el suelo a <i>v</i> = 0,98<i>c</i>. Su vida media propia es <i>τ</i><sub>0</sub> = 2,2 µs. (<i>c</i> = 3·10<sup>8</sup> m/s). a) Calcula γ. b) ¿Cuánto dura su vida medida desde la Tierra? c) ¿Qué distancia recorre vista desde la Tierra, y cuánto sería sin relatividad? d) ¿Qué espesor de atmósfera «ve» el muón?", [
      "<b>Datos</b>: <i>v</i>/<i>c</i> = 0,98; <i>τ</i><sub>0</sub> = 2,2·10<sup>−6</sup> s (tiempo <b>propio</b>: lo mide el reloj del muón, que está en los dos sucesos).",
      "<b>a)</b> <i>γ</i> = 1/√(1 − 0,98²) = 1/√0,0396 = 1/0,19900 = <b>5,03</b>.",
      "<b>b)</b> <i>Δt</i> = <i>γτ</i><sub>0</sub> = 5,03·2,2 µs = <b>11,1 µs</b> (5 veces más que la vida propia).",
      "<b>c)</b> <i>d</i> = <i>v</i>·<i>Δt</i> = 0,98·3·10<sup>8</sup>·1,106·10<sup>−5</sup> = <b>3,25·10<sup>3</sup> m</b> ≈ 3,25 km. Sin relatividad: <i>vτ</i><sub>0</sub> = 0,98·3·10<sup>8</sup>·2,2·10<sup>−6</sup> = 647 m.",
      "<b>d)</b> Desde el muón, los 3,25 km de atmósfera se contraen: <i>L</i> = <i>L</i><sub>0</sub>/<i>γ</i> = 3250/5,03 = <b>647 m</b>, justo lo que recorre en su vida propia <i>vτ</i><sub>0</sub> = 647 m. <b>Mismo suceso, dos explicaciones coherentes.</b>",
      "<b>Interpretación</b>: con la física clásica el muón recorrería solo 647 m y casi ninguno llegaría al suelo; con la relatividad recorre 3,25 km y los detectores confirman que llegan. Cuanto mayor es γ, más lejos llegan."
    ])
  ) });

  nuevas.push({ h: "8. Problema PAU 2: energía de un electrón acelerado", html: env(
    ejemplo("Electrón acelerado por 200 kV",
      "Un electrón parte del reposo y se acelera con una diferencia de potencial de 2,0·10<sup>5</sup> V. (<i>c</i> = 3·10<sup>8</sup> m/s; <i>e</i> = 1,6·10<sup>−19</sup> C; <i>m</i><sub>e</sub> = 9,1·10<sup>−31</sup> kg). a) Energía cinética en J y en MeV. b) Su energía en reposo. c) γ y velocidad. d) Qué velocidad daría la fórmula clásica.", [
      "<b>a)</b> <i>E</i><sub>c</sub> = <i>e</i>·<i>ΔV</i> = 1,6·10<sup>−19</sup>·2·10<sup>5</sup> = <b>3,2·10<sup>−14</sup> J</b> = 0,20 MeV.",
      "<b>b)</b> <i>E</i><sub>0</sub> = <i>m</i><sub>e</sub><i>c</i>² = 9,1·10<sup>−31</sup>·9·10<sup>16</sup> = <b>8,19·10<sup>−14</sup> J</b> = 0,512 MeV.",
      "<b>c)</b> <i>γ</i> = 1 + <i>E</i><sub>c</sub>/<i>E</i><sub>0</sub> = 1 + 3,2/8,19 = <b>1,391</b>. <i>v</i> = <i>c</i>·√(1 − 1/<i>γ</i>²) = <i>c</i>·√(1 − 0,517) = 0,695<i>c</i> = <b>2,08·10<sup>8</sup> m/s</b>.",
      "<b>d)</b> Clásica: <i>v</i> = √(2<i>E</i><sub>c</sub>/<i>m</i>) = √(2·3,2·10<sup>−14</sup>/9,1·10<sup>−31</sup>) = 2,65·10<sup>8</sup> m/s = 0,88<i>c</i>: <b>un 27 % de más</b>.",
      "<b>Interpretación</b>: con solo 200 kV (un tubo de rayos X), el electrón ya va al 70 % de <i>c</i> y la mecánica de Newton falla de forma notable; sin relatividad se calcularían mal los microscopios electrónicos."
    ])
  ) });

  nuevas.push({ h: "9. Problema PAU 3: masa que se convierte en energía", html: env(
    ejemplo("El Sol pierde masa",
      "El Sol radia una potencia de 3,8·10<sup>26</sup> W. (<i>c</i> = 3·10<sup>8</sup> m/s). a) ¿Cuánta masa convierte en energía cada segundo? b) ¿Y en un año (365 días)? c) Si la masa del Sol es 2·10<sup>30</sup> kg, ¿qué fracción pierde en un año?", [
      "<b>Planteamiento</b>: <i>E</i> = <i>Δm</i>·<i>c</i>², y <i>P</i> = <i>E</i>/<i>t</i>.",
      "<b>a)</b> <i>Δm</i>/<i>t</i> = <i>P</i>/<i>c</i>² = 3,8·10<sup>26</sup>/9·10<sup>16</sup> = <b>4,2·10<sup>9</sup> kg/s</b>.",
      "<b>b)</b> 1 año = 3,15·10<sup>7</sup> s ⇒ <i>Δm</i> = 4,22·10<sup>9</sup>·3,15·10<sup>7</sup> = <b>1,3·10<sup>17</sup> kg</b>.",
      "<b>c)</b> 1,33·10<sup>17</sup>/2·10<sup>30</sup> = <b>6,7·10<sup>−14</sup></b>.",
      "<b>Interpretación</b>: 4 millones de toneladas por segundo suena brutal, pero es una fracción 10<sup>−13</sup> de la masa al año: el Sol puede brillar miles de millones de años."
    ])
  ) });

  nuevas.push({ h: "10. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid el tema aparece sobre todo en <b>cuestiones teóricas cortas</b> (de 1 a 1,5 puntos) y en algún <b>problema numérico sencillo</b> mezclado con física cuántica o nuclear:</p>" +
    "<ul><li><b>Postulados y Michelson-Morley</b>: enuncia los dos postulados y di qué resultado tuvo el experimento y por qué contradecía la suma galileana de velocidades.</li><li><b>Dilatación y contracción</b>: «un astronauta viaja a 0,8c; ¿qué mide cada uno?». Pasos: identifica el tiempo o la longitud propia, calcula γ, aplica <i>Δt</i> = <i>γΔt</i><sub>0</sub> o <i>L</i> = <i>L</i><sub>0</sub>/<i>γ</i>.</li><li><b>E = mc²</b>: energía liberada por una pérdida de masa; pasar de J a MeV.</li><li><b>Energía cinética relativista</b>: (γ − 1)mc² y compararla con ½mv².</li></ul>" +
    ojo("<b>Plantilla para «razone»:</b> 1) el principio (postulado o fórmula con su significado); 2) la expresión con las magnitudes definidas (cuál es propia); 3) el cálculo o el límite (v ≪ c ⇒ γ ≈ 1); 4) una frase de conclusión con unidades. Un «razone» sin fórmula o sin decir quién mide el tiempo propio pierde puntos.") +
    "<p>Practica con las siguientes actividades: un test de diez preguntas, otro de «¿qué falla aquí?» con errores de examen, y tarjetas con las fórmulas.</p>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis8a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
