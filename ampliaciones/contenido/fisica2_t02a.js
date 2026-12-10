/* ============================================================
   Física II · ampliaciones · Tema 2: Campo eléctrico
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t02b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t2.js (f2e_superpos, f2e_lineas, f2e_uniforme).
   Constantes (las de los exámenes de Madrid): k = 9·10⁹ N·m²/C²; e = 1,6·10⁻¹⁹ C; mₑ = 9,1·10⁻³¹ kg; mₚ = 1,67·10⁻²⁷ kg;
   ε₀ = 8,85·10⁻¹² C²/(N·m²) (= 1/4πk); G = 6,67·10⁻¹¹ (solo para comparar con la gravedad).

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Signos: F, E, V y Ep dependen del signo de las cargas; Ep = qV con q con su signo → sección 3 + ojos + «encuentra el error».
   2. Superposición vectorial de E de cargas de distinto signo (hacia / desde cada carga) → sección 2 + widget f2e_superpos + problema 1.
   3. Potencial como suma de escalares con signo; V = 0 no implica E = 0 (dipolo) y E = 0 no implica V = 0 → sección 2/3 + widget + rúbrica.
   4. Punto neutro: dónde está según los signos (entre cargas iguales, fuera si son opuestas) → sección 2 + problema 1b.
   5. Líneas de campo y equipotenciales: salen de + y entran en −, perpendiculares entre sí → widget f2e_lineas + lámina.
   6. Trabajo del campo W = q(V_A − V_B) y qué hace espontáneamente cada signo de carga → sección 3 y 5 + problema 1.
   7. Carga acelerada por una ddp (v = √(2qΔV/m)) y electronvoltio → sección 5 + problema 2.
   8. Carga en campo uniforme: parábola, como un tiro horizontal → sección 5 + widget f2e_uniforme + problema 2b.
   9. Teorema de Gauss: campo dentro y fuera de un conductor esférico; jaula de Faraday → sección 4.
   10. Comparación con el campo gravitatorio (qué se parece y qué no) → sección 6 + tabla + ficha.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t2/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Carga y Coulomb
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Constante de Coulomb, <i>k</i> = 1/(4π<i>ε</i><sub>0</sub>)", "9·10<sup>9</sup> N·m²/C²"],
      ["Permitividad del vacío, <i>ε</i><sub>0</sub>", "8,85·10<sup>−12</sup> C²/(N·m²)"],
      ["Carga elemental, <i>e</i>", "1,6·10<sup>−19</sup> C"],
      ["Masa del electrón, <i>m</i><sub>e</sub>", "9,1·10<sup>−31</sup> kg"],
      ["Masa del protón, <i>m</i><sub>p</sub>", "1,67·10<sup>−27</sup> kg"],
      ["Constante de gravitación, <i>G</i> (solo para comparar)", "6,67·10<sup>−11</sup> N·m²/kg²"],
      ["Prefijos habituales", "1 µC = 10<sup>−6</sup> C · 1 nC = 10<sup>−9</sup> C · 1 pC = 10<sup>−12</sup> C"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. Si en tu libro <i>k</i> aparece como 8,99·10<sup>9</sup> el resultado cambia en la tercera cifra: no pasa nada, pero <b>usa siempre los datos del enunciado</b>.</p>" +
    "<h5>Qué es la carga y por qué solo hay «unidades enteras»</h5>" +
    "<p>La carga eléctrica es una propiedad de las partículas. Hay dos clases, que por convenio llamamos <b>positiva</b> (protón) y <b>negativa</b> (electrón). Dos propiedades fundamentales:</p>" +
    "<ul><li><b>Se conserva</b>: la carga total de un sistema aislado no cambia. Al frotar un peine con un jersey no se «crea» carga; los electrones pasan de un material a otro, uno queda con defecto (+) y el otro con exceso (−).</li>" +
    "<li><b>Está cuantizada</b>: toda carga es un múltiplo entero de <i>e</i> = 1,6·10<sup>−19</sup> C (<i>q</i> = <i>n</i>·<i>e</i>). Millikan lo midió entre 1909 y 1913 con gotitas de aceite: siempre salían múltiplos de ese valor. Por eso 1 C equivale a 6,25·10<sup>18</sup> electrones, y por eso los coulombios «cotidianos» son enormes: un peine frotado ronda los 10<sup>−8</sup> C.</li></ul>" +
    "<p><b>Ejemplos cotidianos.</b> Los pelos de punta con un globo, la chispa al tocar el pomo de una puerta, el papel que se queda pegado a una regla frotada, el rayo (nubes con ~10<sup>9</sup> V respecto al suelo), la fotocopiadora y los filtros electrostáticos de las chimeneas (que cargan las partículas de humo y las atraen hacia placas) son todos fuerza de Coulomb en acción.</p>" +
    "<h5>La ley de Coulomb en forma vectorial</h5>" +
    "<p>En módulo, <i>F</i> = <i>k</i>·|<i>q</i><sub>1</sub>·<i>q</i><sub>2</sub>|/<i>r</i>². Como vector, sobre la carga <i>q</i><sub>2</sub> debida a <i>q</i><sub>1</sub>, con <b>u</b><sub>r</sub> el vector unitario que va de <i>q</i><sub>1</sub> hacia <i>q</i><sub>2</sub>:</p>" +
    "<div class='formula-wrap'><div class='formula'><b>F</b><sub>12</sub> = <i>k</i>·<i>q</i><sub>1</sub>·<i>q</i><sub>2</sub>/<i>r</i>² · <b>u</b><sub>r</sub></div></div>" +
    "<p>Aquí <b>las cargas se escriben con su signo</b>: si <i>q</i><sub>1</sub>·<i>q</i><sub>2</sub> &gt; 0 (mismo signo), la fuerza tiene el sentido de <b>u</b><sub>r</sub>: <b>repulsión</b>. Si &lt; 0, tiene el sentido contrario: <b>atracción</b>. (Compáralo con la gravedad, donde aparecía un «−» fijo porque la gravedad siempre atrae.) Se cumple la tercera ley de Newton: <b>F</b><sub>21</sub> = −<b>F</b><sub>12</sub>.</p>" +
    "<p>Charles-Augustin de Coulomb midió esta fuerza en 1785 con una balanza de torsión. La constante se escribe también <i>k</i> = 1/(4π<i>ε</i><sub>0</sub>), con <i>ε</i><sub>0</sub> = 8,85·10<sup>−12</sup> C²/(N·m²). Para varias cargas rige el <b>principio de superposición</b>: la fuerza sobre una carga es la suma vectorial de las fuerzas de cada una de las otras, como si las demás no estuvieran.</p>" +
    ojo("Dos cargas de 1 µC separadas 1 m se repelen con solo <i>F</i> = 9·10<sup>9</sup>·10<sup>−12</sup>/1 = 9·10<sup>−3</sup> N. Con 1 C a 1 m serían 9·10<sup>9</sup> N, el peso de casi un millón de toneladas. Si te sale una carga de varios coulombios en un problema, comprueba las potencias de diez: en los ejercicios casi siempre son µC o nC.") +
    "<h5>Eléctrica frente a gravitatoria: el átomo de hidrógeno</h5>" +
    "<p>En el átomo de hidrógeno el electrón y el protón están a unos <i>r</i> = 5,3·10<sup>−11</sup> m. La fuerza eléctrica es <i>F</i><sub>e</sub> = <i>k e</i>²/<i>r</i>² = 8,2·10<sup>−8</sup> N; la gravitatoria entre sus masas es <i>G m</i><sub>e</sub><i>m</i><sub>p</sub>/<i>r</i>² = 3,6·10<sup>−47</sup> N. El cociente vale <b>2,27·10<sup>39</sup></b>, y no depende de <i>r</i> porque ambas fuerzas varían como 1/<i>r</i>². Por eso en física atómica la gravedad se desprecia por completo; y si en la vida diaria la gravedad manda es porque los cuerpos grandes son <b>neutros</b>: las cargas + y − casi se cancelan, mientras que las masas siempre se suman.</p>");

  // ---------------------------------------------------------------- 2. Campo eléctrico
  secciones[1] = env(
    "<h5>Campo: lo que una carga hace al espacio que la rodea</h5>" +
    "<p>Una carga <i>Q</i> modifica el espacio: en cada punto, una <b>carga de prueba</b> <i>q</i> (pequeña y positiva, para no perturbar) sentiría una fuerza. La intensidad de campo es esa fuerza <b>por unidad de carga</b>: <b>E</b> = <b>F</b>/<i>q</i>, en N/C (que equivale a V/m). Para una carga puntual,</p>" +
    "<div class='formula-wrap'><div class='formula'><b>E</b> = <i>k</i>·<i>Q</i>/<i>r</i>² · <b>u</b><sub>r</sub> &nbsp;&nbsp; (<b>u</b><sub>r</sub> va de la carga al punto)</div></div>" +
    "<p>Con <i>Q</i> &gt; 0 el campo <b>se aleja</b> de la carga; con <i>Q</i> &lt; 0 <b>apunta hacia ella</b>. Una vez conocido <b>E</b>, la fuerza sobre cualquier carga es <b>F</b> = <i>q</i>·<b>E</b>: <b>misma dirección que E si q &gt; 0, opuesta si q &lt; 0</b>. Esta es la razón de que un electrón en un campo vaya «al revés» de las líneas.</p>" +
    "<h5>Principio de superposición con cargas de distinto signo</h5>" +
    "<p>El campo total es la suma <b>vectorial</b> de los creados por cada carga. Con dos cargas, el método seguro:</p>" +
    "<ol><li>Dibuja las cargas y el punto <i>P</i> con unos ejes, y calcula las distancias <i>r</i><sub>1</sub> y <i>r</i><sub>2</sub>.</li>" +
    "<li>Calcula los <b>módulos</b> <i>E</i><sub>i</sub> = <i>k</i>|<i>q</i><sub>i</sub>|/<i>r</i><sub>i</sub>² (sin signos).</li>" +
    "<li>Decide el <b>sentido</b> de cada uno: <b>sale de las cargas +</b>, <b>entra en las cargas −</b>; dibuja las flechas.</li>" +
    "<li>Descompón en componentes (con el triángulo del dibujo: senos y cosenos de ángulos que salen de los datos) y suma componente a componente.</li>" +
    "<li>Módulo = √(<i>E</i><sub>x</sub>² + <i>E</i><sub>y</sub>²) y ángulo con la tangente. <b>Nunca sumes módulos</b> salvo que los vectores sean paralelos.</li></ol>" +
    w("f2e_superpos") +
    "<h5>¿Dónde está el punto neutro?</h5>" +
    "<p>Es el punto donde <i>E</i> = 0 porque los campos de las cargas se compensan. Para que sean opuestos:</p>" +
    tabla(["Cargas", "Dónde puede estar el punto neutro", "Distancia a la carga mayor, <i>q</i><sub>1</sub> (separación <i>d</i>)"], [
      ["Mismo signo (+ y +, o − y −)", "<b>Entre</b> ellas, más cerca de la menor", "<i>x</i> = <i>d</i>/(1 + √(<i>q</i><sub>2</sub>/<i>q</i><sub>1</sub>))"],
      ["Signo opuesto (+ y −)", "<b>Fuera</b> del segmento, del lado de la menor (en valor absoluto)", "<i>x</i> = <i>d</i>/(1 − √(|<i>q</i><sub>2</sub>|/<i>q</i><sub>1</sub>))"],
      ["Signo opuesto e iguales en valor absoluto", "No existe (a distancia finita)", "—"]
    ], "q3t") +
    "<p>Se obtiene igualando <i>k q</i><sub>1</sub>/<i>x</i>² = <i>k</i>|<i>q</i><sub>2</sub>|/(<i>x</i> ∓ <i>d</i>)² y extrayendo la raíz. En la PAU conviene plantearlo directamente con la ecuación y no memorizar la fórmula. Entre cargas de signo opuesto el campo no se anula: los dos vectores apuntan al mismo lado (salen de la + y entran en la −), así que se suman.</p>" +
    ojo("El punto neutro tiene <i>E</i> = 0, pero su potencial <b>no</b> tiene por qué ser 0. Y al revés: en el plano que equidista de un dipolo, <i>V</i> = 0 y <i>E</i> ≠ 0 (apunta de la + a la −). <i>E</i> y <i>V</i> son magnitudes distintas: <i>E</i> es un vector que mide cómo <b>cambia</b> <i>V</i>, no el valor de <i>V</i>.") +
    "<h5>Líneas de campo: cómo se dibujan y qué dicen</h5>" +
    "<p>Una línea de campo es una curva cuya tangente en cada punto marca la dirección de <b>E</b>. Reglas que hay que saber:</p>" +
    "<ul><li>Salen de las cargas <b>positivas</b> (o del infinito) y llegan a las <b>negativas</b> (o al infinito). En gravedad solo había «sumideros»; aquí hay fuentes y sumideros.</li>" +
    "<li><b>Nunca se cortan</b> (en un punto, <b>E</b> tiene una sola dirección); en un punto neutro no hay línea porque E = 0.</li>" +
    "<li>Cuanto más <b>juntas</b>, más intenso es el campo; el número de líneas que salen de una carga es proporcional a su valor.</li>" +
    "<li>Son <b>perpendiculares a las superficies equipotenciales</b> y apuntan hacia donde V disminuye.</li></ul>" +
    w("f2e_lineas") +
    "<h5>Campo uniforme y dipolo</h5>" +
    "<p>Entre dos placas paralelas muy grandes con cargas opuestas (un <b>condensador</b>) el campo es <b>uniforme</b>: líneas paralelas y equiespaciadas, mismo módulo y dirección en todos los puntos (de la placa + a la −). Es el «campo constante» que usarás para mover cargas, igual que <i>g</i> es constante cerca del suelo. Un <b>dipolo</b> son dos cargas iguales y opuestas muy próximas; la molécula de agua se comporta como uno, y por eso el agua líquida disuelve las sales: sus extremos (+) y (−) rodean a los iones.</p>");

  // ---------------------------------------------------------------- 3. Potencial
  secciones[2] = env(
    "<h5>Potencial y energía potencial, con el signo bien puesto</h5>" +
    "<p>La fuerza eléctrica es <b>conservativa</b> (central, como la gravitatoria), así que tiene energía potencial. Para una carga puntual <i>Q</i>, con el origen de energías en el infinito:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>V</i> = <i>k</i>·<i>Q</i>/<i>r</i> &nbsp;&nbsp; <i>E</i><sub>p</sub> = <i>q</i>·<i>V</i> = <i>k</i>·<i>Q</i>·<i>q</i>/<i>r</i></div></div>" +
    "<p>Diferencia clave con la gravedad: aquí <i>Q</i> y <i>q</i> llevan <b>su signo</b>, así que <i>V</i> y <i>E</i><sub>p</sub> pueden ser positivos o negativos. Si <i>Q</i> &gt; 0, <i>V</i> &gt; 0 y decrece al alejarse hasta 0; si <i>Q</i> &lt; 0, <i>V</i> &lt; 0 y crece hasta 0. La energía potencial de <b>dos cargas del mismo signo es positiva</b> (repulsión: hay que gastar energía para acercarlas) y <b>la de signo opuesto, negativa</b> (atracción: están «ligadas», como un satélite). El potencial se mide en voltios, 1 V = 1 J/C.</p>" +
    "<p>Con varias cargas, <b>el potencial se suma como escalar</b>: <i>V</i> = Σ <i>k q</i><sub>i</sub>/<i>r</i><sub>i</sub>, con signos y sin vectores. La energía de un sistema de cargas es la suma de las <i>k q</i><sub>i</sub><i>q</i><sub>j</sub>/<i>r</i><sub>ij</sub> de <b>cada pareja</b> (para tres cargas, tres términos).</p>" +
    ojo("Cuando sustituyas en <i>E</i><sub>p</sub> = <i>kQq</i>/<i>r</i> o en <i>V</i> = <i>kQ</i>/<i>r</i>, <b>mete el signo de las cargas</b>. Cuando sustituyas en el módulo del campo <i>E</i> = <i>k</i>|<i>Q</i>|/<i>r</i>², no lo metas: el sentido lo decides con el dibujo. Mezclar las dos reglas es la fuente más común de errores de signo.") +
    "<h5>Trabajo del campo y movimiento espontáneo</h5>" +
    "<p>El trabajo que hace el <b>campo</b> al llevar <i>q</i> de A a B es <i>W</i><sub>A→B</sub> = −Δ<i>E</i><sub>p</sub> = <i>q</i>·(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>): no depende del camino, y es <b>nulo sobre una equipotencial</b> (<i>V</i> constante) y en una trayectoria cerrada. Consecuencias para razonar sin cuentas:</p>" +
    tabla(["Carga", "Se mueve espontáneamente hacia…", "Entonces el campo hace…"], [
      ["<i>q</i> &gt; 0", "potenciales <b>menores</b> (a favor de E)", "trabajo <b>positivo</b>; <i>E</i><sub>p</sub> baja, <i>E</i><sub>c</sub> sube"],
      ["<i>q</i> &lt; 0", "potenciales <b>mayores</b> (contra E)", "trabajo <b>positivo</b>; <i>E</i><sub>p</sub> baja, <i>E</i><sub>c</sub> sube"]
    ], "q3t") +
    "<p>Si una fuerza externa (tú, una pila) mueve la carga <b>sin variar su energía cinética</b>, el trabajo externo es el opuesto al del campo: <i>W</i><sub>ext</sub> = +Δ<i>E</i><sub>p</sub>. En un problema, lee quién hace el trabajo y no mezcles los dos signos.</p>" +
    "<h5>Relación entre campo y potencial</h5>" +
    "<p><b>E</b> apunta hacia donde <i>V</i> disminuye más deprisa, y es perpendicular a las equipotenciales; en una dimensión <i>E</i> = −d<i>V</i>/d<i>r</i> (comprueba que con <i>V</i> = <i>kQ</i>/<i>r</i> sale <i>kQ</i>/<i>r</i>²). Para un campo <b>uniforme</b> la relación es simple: <i>E</i> = |Δ<i>V</i>|/<i>d</i>. Dos placas con 300 V de diferencia y 1,5 cm de separación dan <i>E</i> = 300/0,015 = 2·10<sup>4</sup> V/m = 2·10<sup>4</sup> N/C. Una consecuencia útil: las unidades V/m y N/C son lo mismo.</p>" +
    "<h5>Superficies equipotenciales</h5>" +
    "<p>Son los puntos con el mismo <i>V</i>. Alrededor de una carga puntual, esferas concéntricas (circunferencias en el dibujo); en un campo uniforme, planos paralelos a las placas; en un dipolo, el plano medio es la equipotencial <i>V</i> = 0. Se dibujan <b>perpendiculares a las líneas de campo</b>, y más juntas donde <i>E</i> es mayor, porque allí <i>V</i> cambia más rápido. Dos equipotenciales distintas nunca se cortan.</p>" +
    "<h5>El electronvoltio</h5>" +
    "<p>Para partículas atómicas el julio es absurdamente grande. Se usa el <b>electronvoltio</b>: la energía que gana un electrón (o un protón) al recorrer 1 V de diferencia de potencial. 1 eV = 1,6·10<sup>−19</sup> C · 1 V = <b>1,6·10<sup>−19</sup> J</b>. Una partícula de carga <i>e</i> acelerada con 1 000 V gana 1 000 eV = 1,6·10<sup>−16</sup> J; una de carga 2<i>e</i>, el doble, con la misma ddp.</p>");

  // ---------------------------------------------------------------- 4. Gauss
  secciones[3] = env(
    "<h5>Flujo del campo eléctrico</h5>" +
    "<p>El <b>flujo</b> mide «cuántas líneas atraviesan» una superficie: Φ = ∮<b>E</b>·d<b>S</b> (con d<b>S</b> perpendicular a la superficie y hacia fuera). Para un campo uniforme y una superficie plana de área <i>S</i> con el campo formando un ángulo <i>θ</i> con la normal, Φ = <i>E S</i> cos <i>θ</i>. Se mide en N·m²/C. Si las líneas «salen» de la superficie cerrada, el flujo es positivo; si «entran», negativo.</p>" +
    "<h5>Teorema de Gauss</h5>" +
    "<div class='formula-wrap'><div class='formula'>Φ = ∮ <b>E</b>·d<b>S</b> = <i>Q</i><sub>enc</sub>/<i>ε</i><sub>0</sub></div></div>" +
    "<p>El flujo a través de <b>cualquier superficie cerrada</b> solo depende de la carga <b>encerrada</b>, no de cómo es la superficie ni de dónde están las cargas dentro (ni de las de fuera, que contribuyen con flujo de entrada y de salida que se compensan). Es consecuencia de la dependencia 1/<i>r</i>² y es equivalente a la ley de Coulomb. Su utilidad: si hay <b>simetría</b>, se elige una superficie donde <i>E</i> sea constante y perpendicular, y <i>E</i> sale fuera de la integral.</p>" +
    "<h5>Carga puntual y esfera: demostrar que E = kQ/r²</h5>" +
    "<p>Con una superficie esférica de radio <i>r</i> centrada en la carga, <i>E</i> es radial y constante: Φ = <i>E</i>·4π<i>r</i>² = <i>Q</i>/<i>ε</i><sub>0</sub>, luego <i>E</i> = <i>Q</i>/(4π<i>ε</i><sub>0</sub><i>r</i>²) = <i>k Q</i>/<i>r</i>². Lo mismo vale para una esfera de carga con distribución esférica, <b>en los puntos exteriores</b>: se comporta como una carga puntual en el centro. (Es el mismo argumento que para la gravedad de una esfera.)</p>" +
    "<h5>Conductor en equilibrio: la carga vive en la superficie</h5>" +
    "<p>En un conductor las cargas se mueven libremente hasta que dejan de moverse (equilibrio electrostático). Eso exige:</p>" +
    "<ul><li><b>E = 0 en el interior</b>: si no, las cargas seguirían moviéndose.</li>" +
    "<li>Por Gauss, una superficie interior no encierra carga, así que <b>toda la carga está en la superficie</b>.</li>" +
    "<li><b>V es constante</b> en todo el conductor (volumen y superficie): es un volumen equipotencial, con V = <i>kQ</i>/<i>R</i> para una esfera de radio <i>R</i>.</li>" +
    "<li>En la superficie, <b>E es perpendicular</b> a ella y vale <i>E</i> = <i>σ</i>/<i>ε</i><sub>0</sub> (<i>σ</i> = densidad superficial de carga); es mayor donde la superficie es más puntiaguda: efecto de las puntas, que usa el pararrayos.</li></ul>" +
    tabla(["Esfera conductora de radio <i>R</i>, carga <i>Q</i>", "<i>E</i>", "<i>V</i>"], [
      ["Interior (<i>r</i> &lt; <i>R</i>)", "0", "<i>kQ</i>/<i>R</i> (constante)"],
      ["Superficie (<i>r</i> = <i>R</i>)", "<i>kQ</i>/<i>R</i>² (salto brusco: de 0 a este valor)", "<i>kQ</i>/<i>R</i>"],
      ["Exterior (<i>r</i> &gt; <i>R</i>)", "<i>kQ</i>/<i>r</i>²", "<i>kQ</i>/<i>r</i>"]
    ], "q3t") +
    "<p><b>Jaula de Faraday</b> (Faraday, 1836). Dentro de una cavidad rodeada de metal el campo exterior no entra: las cargas del metal se reordenan y lo cancelan. Por eso estás a salvo en un coche durante una tormenta (las cargas del rayo circulan por la carrocería) y por eso se pierde la cobertura en un ascensor metálico.</p>" +
    "<h5>Ampliación: otras distribuciones con simetría</h5>" +
    tabla(["Distribución", "Campo (módulo)", "Observación"], [
      ["Esfera aislante con carga uniforme, <i>r</i> &lt; <i>R</i>", "<i>kQr</i>/<i>R</i>³", "crece linealmente desde 0; fuera es <i>kQ</i>/<i>r</i>²"],
      ["Hilo infinito, <i>λ</i> = carga por unidad de longitud", "<i>λ</i>/(2π<i>ε</i><sub>0</sub><i>r</i>)", "decrece como 1/<i>r</i>, no 1/<i>r</i>²"],
      ["Plano infinito, <i>σ</i>", "<i>σ</i>/(2<i>ε</i><sub>0</sub>)", "uniforme: no depende de la distancia"],
      ["Entre las placas de un condensador", "<i>σ</i>/<i>ε</i><sub>0</sub>", "dos planos: los campos se suman entre ellos y se anulan fuera"]
    ], "q3t") +
    ojo("Gauss no dice «E = 0 si Φ = 0». Que el flujo total por una superficie sea nulo solo significa que la carga encerrada es nula (entra tanto como sale), pero el campo puede ser enorme en cada punto de la superficie. Y a la inversa: <i>E</i> = 0 dentro del conductor <b>sí</b> viene de las cargas libres, no de que no haya carga alrededor.") +
    "<p><b>Gauss gravitatorio.</b> La misma construcción da <i>g</i> = <i>GM</i>/<i>r</i>² fuera de una esfera: es la prueba de que «toda la masa se puede concentrar en el centro». La diferencia: dentro de un conductor <i>E</i> = 0 porque las cargas <b>se apartan</b> a la superficie; con masas no hay conductores que lo hagan (y no existe «jaula» antigravitatoria, porque no hay masas negativas).</p>");

  // ---------------------------------------------------------------- 5. Movimiento de cargas
  secciones[4] = env(
    "<h5>Energía: una carga entre dos puntos</h5>" +
    "<p>Con solo la fuerza eléctrica, la energía mecánica se conserva: Δ<i>E</i><sub>c</sub> + Δ<i>E</i><sub>p</sub> = 0, es decir, ½<i>mv</i><sub>B</sub>² − ½<i>mv</i><sub>A</sub>² = <i>q</i>(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>) = <i>W</i><sub>campo</sub>. Fíjate en que <i>q</i> y la diferencia de potencial llevan signo: si el resultado es positivo, la partícula acelera; si es negativo, frena (y puede pararse y volver).</p>" +
    "<h5>Cargas aceleradas por una diferencia de potencial</h5>" +
    "<p>Una partícula de carga <i>q</i> y masa <i>m</i> que parte del reposo y atraviesa una ddp Δ<i>V</i> adquiere</p>" +
    "<div class='formula-wrap'><div class='formula'><i>E</i><sub>c</sub> = |<i>q</i>|·Δ<i>V</i> &nbsp;⇒&nbsp; <i>v</i> = √(2|<i>q</i>|Δ<i>V</i>/<i>m</i>)</div></div>" +
    "<p>Es el principio del experimento con que J. J. Thomson midió en 1897 la relación carga/masa del electrón, del tubo de rayos catódicos de las viejas televisiones, del microscopio electrónico y de los aceleradores de partículas. Para un electrón con 100 V: <i>v</i> = 5,9·10<sup>6</sup> m/s (2 % de <i>c</i>). Para el mismo ΔV, un protón sale mucho más lento, porque tiene la misma energía y 1 836 veces más masa. Con voltajes de decenas de kV la fórmula clásica deja de valer (efectos relativistas), pero la PAU no llega ahí.</p>" +
    "<h5>Un campo uniforme es como la gravedad cerca del suelo</h5>" +
    "<p>En un campo uniforme <b>E</b>, la fuerza <i>qE</i> es constante y la partícula tiene aceleración <i>a</i> = <i>qE</i>/<i>m</i>, con el sentido de <b>E</b> si <i>q</i> &gt; 0 y el contrario si <i>q</i> &lt; 0. Si entra <b>perpendicularmente</b> al campo con <i>v</i><sub>0</sub>, es un <b>tiro horizontal</b>:</p>" +
    "<ul><li>Eje x (sin fuerza): <i>x</i> = <i>v</i><sub>0</sub><i>t</i>, velocidad constante.</li><li>Eje y (fuerza constante): <i>v</i><sub>y</sub> = <i>at</i>, <i>y</i> = ½<i>at</i>²; trayectoria <b>parabólica</b>: <i>y</i> = (<i>a</i>/2<i>v</i><sub>0</sub>²)·<i>x</i>².</li><li>A la salida de unas placas de longitud <i>L</i>: <i>t</i> = <i>L</i>/<i>v</i><sub>0</sub>, desviación <i>y</i> = ½<i>a</i>(<i>L</i>/<i>v</i><sub>0</sub>)², ángulo tg <i>θ</i> = <i>v</i><sub>y</sub>/<i>v</i><sub>0</sub>.</li></ul>" +
    w("f2e_uniforme") +
    "<p>Si la partícula entra <b>paralelamente</b> al campo, el movimiento es rectilíneo uniformemente acelerado (o decelerado): se resuelve con la energía o con <i>v</i>² = <i>v</i><sub>0</sub>² + 2<i>ad</i>. En una órbita circular dentro de un campo magnético, que verás en el tema 3, la fuerza no hace trabajo; aquí, en cambio, sí lo hace.</p>" +
    "<h5>¿Y el peso? Despreciable</h5>" +
    "<p>Para un electrón en un campo de 25 000 N/C, la fuerza eléctrica es 4·10<sup>−15</sup> N y su peso es <i>mg</i> = 8,9·10<sup>−30</sup> N: ¡la fuerza eléctrica es 4,5·10<sup>14</sup> veces mayor! En problemas con partículas elementales se ignora el peso. Solo cuenta en partículas macroscópicas, como la gota de aceite de Millikan, donde la fuerza eléctrica equilibra el peso: <i>qE</i> = <i>mg</i>.</p>" +
    "<h5>Consejo de método</h5>" +
    "<p>¿Te dan la ddp o las posiciones? Con <b>ddp</b>, usa energía (más rápido). Con <b>campo y geometría</b> (tiempos, desviaciones), usa cinemática con <i>a</i> = <i>qE</i>/<i>m</i>. Si hay dos formas de hacerlo, haz la segunda como comprobación: te da la nota de «interpretación» sin esfuerzo.</p>");

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Gravitatorio y eléctrico frente a frente", html: env(
    "<p>El campo eléctrico es, matemáticamente, un «calco» del gravitatorio con una diferencia fundamental: hay dos signos. Si dominas el tema 1, dominas casi todo este: sustituye <i>G</i> por <i>k</i> y las masas por cargas, y <b>vuelve a mirar cada signo</b>.</p>" +
    tabla(["Magnitud", "Campo gravitatorio (T1)", "Campo eléctrico (T2)"], [
      ["Fuente", "masa <i>M</i> (siempre positiva)", "carga <i>Q</i> (positiva o negativa)"],
      ["Fuerza", "<i>F</i> = <i>GMm</i>/<i>r</i>², siempre atractiva", "<i>F</i> = <i>kQq</i>/<i>r</i>², atractiva o repulsiva"],
      ["Constante", "<i>G</i> = 6,67·10<sup>−11</sup> (muy pequeña)", "<i>k</i> = 9·10<sup>9</sup> (enorme)"],
      ["Campo", "<b>g</b> = −<i>GM</i>/<i>r</i>²·<b>u</b><sub>r</sub> (hacia <i>M</i>)", "<b>E</b> = <i>kQ</i>/<i>r</i>²·<b>u</b><sub>r</sub> (sale de +, entra en −)"],
      ["Potencial", "<i>V</i> = −<i>GM</i>/<i>r</i> (siempre &lt; 0)", "<i>V</i> = <i>kQ</i>/<i>r</i> (signo de <i>Q</i>)"],
      ["Energía potencial", "−<i>GMm</i>/<i>r</i> (siempre &lt; 0, ligado)", "<i>kQq</i>/<i>r</i> (&lt; 0 si se atraen, &gt; 0 si se repelen)"],
      ["Trabajo del campo", "<i>m</i>(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>)", "<i>q</i>(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>)"],
      ["Líneas de campo", "solo entran en las masas", "salen de + y entran en −"],
      ["Apantallamiento", "imposible: no hay masa negativa", "posible (conductor, jaula de Faraday)"],
      ["Aceleración de la partícula", "<i>g</i>, <b>independiente de <i>m</i></b>", "<i>qE</i>/<i>m</i>: depende de <i>q</i> y de <i>m</i>"],
      ["Gauss", "Φ<sub>g</sub> = −4π<i>G M</i><sub>enc</sub>", "Φ = <i>Q</i><sub>enc</sub>/<i>ε</i><sub>0</sub>"]
    ], "q3t") +
    "<h5>La diferencia que más se pregunta: la aceleración</h5>" +
    "<p>En gravedad, el campo da la <b>misma aceleración a todos los cuerpos</b> (la masa inercial y la gravitatoria se cancelan): una pluma y un martillo caen igual en el vacío. En electricidad la aceleración es <i>a</i> = <i>qE</i>/<i>m</i>: un electrón y un protón en el mismo campo van en sentidos contrarios y con aceleraciones que difieren en un factor 1 836 (más el cociente de cargas). Por eso se puede <b>separar</b> partículas con campos eléctricos y no con la gravedad.</p>" +
    ojo("Aviso para el examen: si una pregunta pide «razone qué se parece y qué se diferencia entre el campo gravitatorio y el eléctrico», responde con tres ideas: <b>(1)</b> ambos son conservativos y centrales, con <i>r</i><sup>−2</sup> y potencial <i>r</i><sup>−1</sup>; <b>(2)</b> la gravedad solo atrae y la fuerza eléctrica atrae o repele; <b>(3)</b> <i>k</i> ≫ <i>G</i>, de modo que a escala atómica la gravedad es despreciable y en la vida diaria domina porque los cuerpos son neutros.")) });

  nuevas.push({ h: "7. Problema PAU 1: campo, potencial y trabajo con cargas de distinto signo", html: env(
    "<p>Es el esquema más repetido: dos cargas, un punto, y luego una tercera carga que se mueve. Orden de trabajo: dibujo → módulos → sentidos → componentes → suma → potencial (escalar) → trabajo.</p>" +
    ejemplo("Una carga positiva y otra negativa",
      "Se colocan q<sub>1</sub> = +5 µC en A(−4, 0) m y q<sub>2</sub> = −3 µC en B(4, 0) m. Calcula: a) el campo eléctrico en P(0, 3) m; b) el potencial en P; c) la fuerza sobre una carga q = −2 nC situada en P; d) el trabajo del campo al llevar esa carga de P al origen O(0, 0). Datos: k = 9·10<sup>9</sup> N·m²/C².",
      ["<b>Esquema:</b> las distancias son <i>r</i><sub>1</sub> = <i>r</i><sub>2</sub> = √(4² + 3²) = 5 m. De A (carga +) sale <b>E</b><sub>1</sub>, que se aleja de A: apunta en la dirección de A a P, (4, 3)/5. Hacia B (carga −) apunta <b>E</b><sub>2</sub>: dirección de P a B, (4, −3)/5.",
       "<b>a) Módulos:</b> <i>E</i><sub>1</sub> = 9·10<sup>9</sup>·5·10<sup>−6</sup>/5² = 1 800 N/C; <i>E</i><sub>2</sub> = 9·10<sup>9</sup>·3·10<sup>−6</sup>/5² = 1 080 N/C.",
       "<b>Vectores:</b> <b>E</b><sub>1</sub> = 1 800·(0,8; 0,6) = (1 440; 1 080) N/C; <b>E</b><sub>2</sub> = 1 080·(0,8; −0,6) = (864; −648) N/C.",
       "<b>Suma:</b> <b>E</b> = (2 304; 432) N/C ⇒ |<b>E</b>| = √(2 304² + 432²) = <b>2,34·10<sup>3</sup> N/C</b>, con ángulo arctg(432/2 304) = 10,6° sobre el eje x (nota: 1 800 + 1 080 = 2 880 ≠ 2 344).",
       "<b>b) Potencial (escalar):</b> <i>V</i> = 9·10<sup>9</sup>·(5·10<sup>−6</sup> − 3·10<sup>−6</sup>)/5 = <b>3,6·10<sup>3</sup> V</b> (positivo: gana la carga positiva, mayor).",
       "<b>c) Fuerza:</b> <b>F</b> = <i>q</i><b>E</b> = −2·10<sup>−9</sup>·(2 304; 432) = (−4,61·10<sup>−6</sup>; −8,64·10<sup>−7</sup>) N; |<b>F</b>| = <b>4,69·10<sup>−6</sup> N</b>. Como <i>q</i> &lt; 0, <b>F</b> tiene sentido opuesto al campo.",
       "<b>d) Trabajo:</b> en O, <i>r</i> = 4 m para las dos: <i>V</i><sub>O</sub> = 9·10<sup>9</sup>·(5 − 3)·10<sup>−6</sup>/4 = 4,5·10<sup>3</sup> V. <i>W</i> = <i>q</i>(<i>V</i><sub>P</sub> − <i>V</i><sub>O</sub>) = −2·10<sup>−9</sup>·(3 600 − 4 500) = <b>+1,8·10<sup>−6</sup> J</b>.",
       "<b>Interpretación:</b> el trabajo es positivo: una carga <b>negativa</b> se mueve espontáneamente hacia potenciales <b>mayores</b> (de 3 600 V a 4 500 V), y el campo hace el trabajo; la energía cinética subiría 1,8 µJ si no hubiese otra fuerza."]) +
    "<p>Pruébalo con el simulador de la sección 2: selecciona «+5 y −3 (problema resuelto)» y comprueba que salen estos números.</p>" +
    ejemplo("Punto neutro y puntos de potencial nulo",
      "Dos cargas, q<sub>1</sub> = +4 µC en x = 0 y q<sub>2</sub> = −1 µC en x = 0,6 m. a) ¿En qué punto del eje x se anula el campo? b) ¿Cuánto vale ahí el potencial? c) ¿En qué puntos del eje es nulo el potencial?",
      ["<b>Dónde buscar:</b> entre las cargas los campos apuntan en el mismo sentido (salen de + y entran en −): no puede anularse. Tiene que estar <b>fuera</b>, del lado de la carga menor (q<sub>2</sub>), es decir, <i>x</i> &gt; 0,6 m.",
       "<b>a) Planteamiento:</b> <i>k</i>·4/<i>x</i>² = <i>k</i>·1/(<i>x</i> − 0,6)² ⇒ 2(<i>x</i> − 0,6) = <i>x</i> ⇒ <b><i>x</i> = 1,2 m</b>. Comprobación: <i>E</i><sub>1</sub> = 9·10<sup>9</sup>·4·10<sup>−6</sup>/1,44 = 2,5·10<sup>4</sup> N/C (hacia +x); <i>E</i><sub>2</sub> = 9·10<sup>9</sup>·10<sup>−6</sup>/0,36 = 2,5·10<sup>4</sup> N/C (hacia −x). ✓",
       "<b>b)</b> <i>V</i> = 9·10<sup>9</sup>·(4·10<sup>−6</sup>/1,2 − 10<sup>−6</sup>/0,6) = 9·10<sup>9</sup>·(3,33 − 1,67)·10<sup>−6</sup> = <b>1,5·10<sup>4</sup> V</b>: <i>E</i> = 0 y <i>V</i> ≠ 0.",
       "<b>c)</b> <i>V</i> = 0 ⇒ 4/|<i>x</i>| = 1/|<i>x</i> − 0,6|. Entre las cargas: 4(0,6 − <i>x</i>) = <i>x</i> ⇒ <b><i>x</i> = 0,48 m</b>. Fuera, a la derecha: 4(<i>x</i> − 0,6) = <i>x</i> ⇒ <b><i>x</i> = 0,80 m</b>. En ambos <i>V</i> = 0 pero el campo no es nulo.",
       "<b>Interpretación:</b> los dos conceptos no coinciden: el campo se anula en x = 1,2 m, y el potencial en 0,48 m y 0,80 m. Es la pregunta de teoría más típica del tema."])) });

  nuevas.push({ h: "8. Problema PAU 2: cargas aceleradas y desviadas", html: env(
    ejemplo("Un electrón entre dos placas",
      "Entre dos placas paralelas separadas 2 cm hay una diferencia de potencial de 500 V. Un electrón parte del reposo de la placa negativa. Calcula: a) el campo entre las placas; b) el trabajo del campo y la velocidad con que llega a la placa positiva; c) la aceleración y el tiempo que tarda; d) cuántas veces mayor es la fuerza eléctrica que el peso. Datos: e = 1,6·10<sup>−19</sup> C; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg; g = 9,8 m/s².",
      ["<b>a)</b> Campo uniforme: <i>E</i> = Δ<i>V</i>/<i>d</i> = 500/0,02 = <b>2,5·10<sup>4</sup> V/m</b>, dirigido de la placa positiva a la negativa.",
       "<b>b)</b> El electrón (negativo) se mueve contra el campo, hacia la placa positiva (potencial mayor): <i>W</i> = <i>q</i>(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>) = (−1,6·10<sup>−19</sup>)·(0 − 500) = <b>8·10<sup>−17</sup> J</b> (= 500 eV). Como parte del reposo, <i>E</i><sub>c</sub> = <i>W</i>: <i>v</i> = √(2·8·10<sup>−17</sup>/9,1·10<sup>−31</sup>) = <b>1,33·10<sup>7</sup> m/s</b> (4,4 % de <i>c</i>).",
       "<b>c)</b> <i>a</i> = <i>eE</i>/<i>m</i> = 1,6·10<sup>−19</sup>·2,5·10<sup>4</sup>/9,1·10<sup>−31</sup> = <b>4,40·10<sup>15</sup> m/s²</b>; <i>t</i> = <i>v</i>/<i>a</i> = 1,33·10<sup>7</sup>/4,40·10<sup>15</sup> = <b>3,0·10<sup>−9</sup> s</b>. Comprobación: <i>d</i> = ½<i>at</i>² = 0,5·4,40·10<sup>15</sup>·(3,02·10<sup>−9</sup>)² = 0,020 m ✓.",
       "<b>d)</b> <i>F</i><sub>e</sub> = <i>eE</i> = 4,0·10<sup>−15</sup> N; <i>P</i> = <i>mg</i> = 8,9·10<sup>−30</sup> N; cociente ≈ <b>4,5·10<sup>14</sup></b>.",
       "<b>Interpretación:</b> un electrón alcanza 13 000 km/s en tres milmillonésimas de segundo, y el peso se puede olvidar sin cometer error apreciable."]) +
    ejemplo("Un electrón desviado en un campo uniforme",
      "Un electrón entra con v<sub>0</sub> = 4·10<sup>7</sup> m/s, perpendicularmente a un campo uniforme de 1,5·10<sup>4</sup> N/C, en una región de longitud L = 5 cm. Calcula: a) la aceleración; b) el tiempo en el campo; c) la desviación vertical a la salida y el ángulo de salida; d) la energía cinética ganada (comprueba con qEy).",
      ["<b>Planteamiento:</b> tiro horizontal: en x velocidad constante; en y, aceleración constante <i>a</i> = <i>eE</i>/<i>m</i> (hacia abajo si el campo va hacia arriba, porque <i>q</i> &lt; 0).",
       "<b>a)</b> <i>a</i> = 1,6·10<sup>−19</sup>·1,5·10<sup>4</sup>/9,1·10<sup>−31</sup> = <b>2,64·10<sup>15</sup> m/s²</b>.",
       "<b>b)</b> <i>t</i> = <i>L</i>/<i>v</i><sub>0</sub> = 0,05/4·10<sup>7</sup> = <b>1,25·10<sup>−9</sup> s</b>.",
       "<b>c)</b> <i>y</i> = ½<i>at</i>² = 0,5·2,64·10<sup>15</sup>·(1,25·10<sup>−9</sup>)² = <b>2,06·10<sup>−3</sup> m</b> (2,1 mm). <i>v</i><sub>y</sub> = <i>at</i> = 3,30·10<sup>6</sup> m/s; tg <i>θ</i> = 3,30·10<sup>6</sup>/4·10<sup>7</sup> = 0,0824 ⇒ <b><i>θ</i> = 4,7°</b>.",
       "<b>d)</b> Δ<i>E</i><sub>c</sub> = ½<i>m v</i><sub>y</sub>² = 0,5·9,1·10<sup>−31</sup>·(3,30·10<sup>6</sup>)² = <b>4,9·10<sup>−18</sup> J</b>. Con la energía: <i>eEy</i> = 1,6·10<sup>−19</sup>·1,5·10<sup>4</sup>·2,06·10<sup>−3</sup> = 4,9·10<sup>−18</sup> J ✓ (el campo solo hace trabajo a lo largo de la desviación vertical).",
       "<b>Interpretación:</b> el electrón sale desviado 4,7° hacia la placa positiva, y su rapidez aumenta solo de 4,00·10<sup>7</sup> a 4,01·10<sup>7</sup> m/s: la mayor parte de su energía sigue siendo horizontal."]) +
    ojo("Cuando una partícula entra perpendicular al campo, <b>no</b> le sumes la ddp «a ojo» a la energía: solo hay trabajo por la caída de potencial recorrida (<i>Ey</i>), no por toda la ddp entre las placas. Y la velocidad final es el módulo de las dos componentes: <i>v</i> = √(<i>v</i><sub>0</sub>² + <i>v</i><sub>y</sub>²).")) });

  nuevas.push({ h: "9. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<h5>Cuestiones teóricas de «razone»</h5>" +
    tabla(["Pregunta típica", "Respuesta en una línea (argumento clave)"], [
      ["¿Puede ser nulo el campo en un punto donde el potencial no lo es? ¿Y al revés?", "Sí a las dos: <i>E</i> es un vector que se suma por componentes y <i>V</i> un escalar con signos. Punto neutro: <i>E</i> = 0, <i>V</i> ≠ 0. Dipolo, plano medio: <i>V</i> = 0, <i>E</i> ≠ 0."],
      ["¿Qué trabajo hace el campo al mover una carga sobre una equipotencial?", "Cero: <i>W</i> = <i>q</i>(<i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>) = 0, porque la fuerza es perpendicular al desplazamiento."],
      ["Una carga negativa se suelta en reposo en un campo. ¿Hacia dónde va?", "Hacia potenciales mayores (contra <b>E</b>): ahí su <i>E</i><sub>p</sub> = <i>qV</i> es menor."],
      ["¿Por qué las líneas de campo no se cortan?", "En cada punto <b>E</b> tiene una dirección única; si se cortaran habría dos."],
      ["¿Qué campo hay dentro de un conductor cargado en equilibrio y por qué?", "Nulo: si no, las cargas libres se moverían; la carga está en la superficie (Gauss)."],
      ["¿Qué se parece y qué difiere entre campo eléctrico y gravitatorio?", "Ambos conservativos, centrales y ∝ 1/<i>r</i>²; el eléctrico puede repeler, la gravedad solo atrae; <i>k</i> ≫ <i>G</i>."],
      ["¿Cómo se mueve un electrón entre dos placas si entra perpendicular al campo?", "Parábola: <i>v</i> constante en x y <i>a</i> = <i>eE</i>/<i>m</i> en y; sale desviado hacia la placa +."],
      ["¿Cuánta energía gana una partícula de carga 2<i>e</i> acelerada con 1 000 V?", "2 000 eV = 3,2·10<sup>−16</sup> J: Δ<i>E</i><sub>c</sub> = |<i>q</i>|Δ<i>V</i>, sin importar la masa."]
    ], "q3t") +
    "<h5>Plantilla para responder bien</h5>" +
    "<ol><li><b>Dibujo</b> con ejes, cargas (con su signo) y vectores en el punto.</li><li><b>Principio</b> que usas: Coulomb, superposición, conservación de la energía, Gauss.</li><li><b>Fórmula literal</b> antes de sustituir; datos en el SI (µC → 10<sup>−6</sup> C, cm → 10<sup>−2</sup> m).</li><li><b>Signos</b>: en <i>V</i> y <i>E</i><sub>p</sub> con el signo de las cargas; en el módulo de <i>E</i> sin signo y el sentido del dibujo.</li><li><b>Resultado</b> con unidades y una frase de interpretación (¿tiene sentido el signo? ¿es la carga la que acelera o frena?).</li></ol>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "quiz2") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis2a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
