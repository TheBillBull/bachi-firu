/* ============================================================
   Física II · ampliaciones · Tema 4: Inducción electromagnética
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t04b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t4.js: f2_flujo, f2_lenz, f2_faraday, f2_varilla, f2_alternador, f2_transformador, f2_linea, f2_autoind.
   Estilo de Física II (igual que los temas 1–3): constantes al principio, signos y criterios en «ojo», problemas PAU con
   datos, esquema, planteamiento, cálculo con unidades, resultado e interpretación, y cierre con «Cómo se pregunta en la PAU».

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Flujo Φ = B·S·cos θ: θ es con la NORMAL, y el signo depende del sentido elegido para n → sección 1 + f2_flujo.
   2. Faraday: ε = −N·ΔΦ/Δt; fem media frente a instantánea; qué hace variar Φ (B, S o θ) → sección 2 + f2_faraday.
   3. Interpretar gráficas Φ(t) y pasar a ε(t) (menos la pendiente) → sección 2 + f2_faraday + ejercicios.
   4. Lenz: sentido de la corriente inducida (aumenta/disminuye, ⊗/⊙, imán que se acerca) → sección 3 + f2_lenz + rúbrica.
   5. Varilla móvil ε = B·L·v, sentido de I, fuerza que frena y balance de energía → sección 2 + f2_varilla + problema 3.
   6. Espira girando: Φ(t) = N·B·S·cos ωt, ε(t) = N·B·S·ω·sen ωt, ε₀ y valor eficaz → sección 4 + f2_alternador + problema 2.
   7. Transformador: V₂/V₁ = N₂/N₁, I₁/I₂ = N₂/N₁, P₁ = P₂; no funciona con continua → sección 5 + f2_transformador.
   8. Por qué se transporta a alta tensión (P = I²R) → sección 5 + f2_linea.
   9. Autoinducción: ε = −L·ΔI/Δt, L de un solenoide y energía ½LI² → sección 6 + f2_autoind.
   10. Lenz y conservación de la energía: por qué cuesta mover el imán o la varilla → sección 3 y 2, rúbrica c4.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t4/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Flujo
  secciones[0] = env(
    "<h5>Las constantes de este tema</h5>" +
    tabla(["Constante", "Valor (SI)"], [
      ["Permeabilidad del vacío, <i>μ</i><sub>0</sub> (sólo para calcular <i>L</i> de un solenoide)", "4π·10<sup>−7</sup> T·m/A"],
      ["Frecuencia de la red eléctrica europea", "50 Hz (periodo 20 ms)"],
      ["Tensión de la red doméstica (valor eficaz)", "220 V en los problemas (230 V nominales hoy)"]
    ], "q3t") +
    "<p>La unidad de flujo es el <b>weber</b> (Wb): 1 Wb = 1 T·m². Y como veremos, 1 V = 1 Wb/s: un voltio es el voltaje que se induce cuando el flujo cambia un weber cada segundo. La unidad de autoinducción es el <b>henrio</b> (H) = 1 V·s/A = 1 Wb/A.</p>" +
    "<h5>El flujo, paso a paso</h5>" +
    "<p>Piensa en un aro de alambre sujeto en medio de una corriente de agua: si el aro está de frente a la corriente pasa el máximo de agua; si lo giras de canto, casi nada. El flujo magnético es esa misma idea con las líneas de campo: es <b>cuánto campo atraviesa la superficie</b>. Con un campo <b>uniforme</b> y una superficie <b>plana</b>:</p>" +
    "<div class='formula-wrap'><div class='formula'>Φ = <b>B</b>·<b>S</b> = B·S·cos θ</div></div>" +
    "<p>donde <b>S</b> es el <i>vector superficie</i>: módulo igual al área <i>S</i>, dirección perpendicular a la superficie (la <b>normal</b> <b>n</b>) y el sentido que tú elijas. El ángulo θ es el que forman <b>B</b> y la <b>normal</b>, no el que forman <b>B</b> y el plano. Es el error más repetido del tema: si el enunciado dice «el plano de la espira forma 30° con el campo», el ángulo con la normal es 60° y cos 60° = 0,5.</p>" +
    tabla(["θ (B con la normal)", "cos θ", "Φ", "Qué ocurre"], [
      ["0°", "1", "+B·S (máximo)", "B perpendicular a la espira, la atraviesa de frente"],
      ["60°", "0,5", "+B·S/2", "la mitad de líneas"],
      ["90°", "0", "0", "B paralelo al plano: «roza» la espira"],
      ["180°", "−1", "−B·S", "atraviesa de frente, pero en sentido contrario a n"]
    ], "q3t") +
    ojo("<b>Signo del flujo.</b> Φ es una magnitud con signo: cambia al invertir la normal. Da igual qué sentido elijas para <b>n</b> mientras lo mantengas todo el problema, porque en la ley de Faraday lo que importa es la <i>variación</i> de Φ y el sentido que le corresponde a la corriente (que se decide con Lenz, no con el signo de un número). Cuando el enunciado sólo pide «el valor de la fem», da el módulo y justifica el sentido con la ley de Lenz.") +
    "<p>Para un <b>campo no uniforme</b> o una superficie curva se suma (se integra) el flujo de cada trocito: Φ = ∫<b>B</b>·d<b>S</b>. En 2.º de Bachillerato casi siempre te darán B uniforme sobre una espira plana. Para una <b>bobina</b> de N espiras iguales se habla del <b>flujo total</b> N·Φ, porque cada espira lo atraviesa.</p>" +
    "<p><b>Órdenes de magnitud.</b> El campo terrestre (5·10<sup>−5</sup> T) a través de una puerta de 2 m² (de frente) da un flujo de 1·10<sup>−4</sup> Wb. Un imán de nevera sobre una espira de 1 cm² da unos 5·10<sup>−7</sup> Wb. Un flujo de 1 Wb es enorme: lo que se mueve en la práctica son mWb o µWb.</p>" +
    ejemplo("Flujo con el plano inclinado",
      "Una espira de 40 cm² está en un campo uniforme de 0,5 T. Calcula el flujo cuando su plano forma 30° con el campo y cuando es perpendicular al campo.",
      ["<b>Datos:</b> <i>S</i> = 40 cm² = 4,0·10<sup>−3</sup> m²; <i>B</i> = 0,5 T. Pasa siempre a m².",
       "<b>Plano a 30° del campo:</b> ángulo con la normal θ = 90° − 30° = 60°. Φ = 0,5·4,0·10<sup>−3</sup>·cos 60° = <b>1,0·10<sup>−3</sup> Wb</b>.",
       "<b>Plano perpendicular a B:</b> la normal es paralela a B, θ = 0°, Φ = 0,5·4,0·10<sup>−3</sup> = <b>2,0·10<sup>−3</sup> Wb</b> (el máximo).",
       "<b>Interpretación:</b> al inclinar la espira 60° respecto a la posición de frente, el flujo se reduce a la mitad aunque B y S no hayan cambiado: así de sensible es el flujo al ángulo."]) +
    w("f2_flujo")
  );

  // ---------------------------------------------------------------- 2. Faraday
  secciones[1] = env(
    "<h5>Qué dice exactamente la ley</h5>" +
    "<p>Faraday (1831) y, por su cuenta, Henry descubrieron que <b>un campo magnético constante no produce corriente, pero uno que cambia sí</b>. Lo que importa no es el valor del flujo, sino <b>lo deprisa que cambia</b>. La fuerza electromotriz inducida en un circuito de <i>N</i> espiras es:</p>" +
    "<div class='formula-wrap'><div class='formula'>ε = −N·dΦ/dt &nbsp;&nbsp; (media: ε<sub>m</sub> = −N·ΔΦ/Δt)</div></div>" +
    "<p>En la <b>fórmula media</b> pones el cambio de flujo total entre dos instantes dividido por el tiempo que ha tardado: da la fem media. En la <b>fórmula instantánea</b> (derivada) obtienes la fem en cada momento; es la que se usa si te dan Φ(t) como función, por ejemplo Φ = 0,5 t² − 0,2 t. Si el flujo varía linealmente, la media y la instantánea coinciden.</p>" +
    "<p>Una fem es un «voltaje» que empuja las cargas por el circuito. Si el circuito está cerrado y tiene resistencia <i>R</i>, circula una corriente <b>I = ε/R</b> (ley de Ohm) y se disipa potencia <i>P</i> = ε²/<i>R</i>. Con el circuito abierto hay fem pero no hay corriente.</p>" +
    "<h5>Las tres maneras de variar el flujo</h5>" +
    "<p>Como Φ = B·S·cos θ, hay exactamente tres formas de que Φ cambie con el tiempo, y todas aparecen en la PAU:</p>" +
    tabla(["Cambia…", "Ejemplo cotidiano o de laboratorio", "Resultado"], [
      ["el campo <i>B</i>", "acercar o alejar un imán a una bobina; electroimán que se conecta o se apaga", "ε = −N·S·cos θ·ΔB/Δt"],
      ["la superficie <i>S</i>", "una espira que se estira, o que entra o sale de la zona del campo; varilla que desliza", "ε = −N·B·cos θ·ΔS/Δt"],
      ["el ángulo θ", "una espira que gira (alternador, dínamo de bicicleta)", "ε = N·B·S·ω·sen ωt"]
    ], "q3t") +
    "<h5>Número de espiras y cantidad de carga</h5>" +
    "<p>Si en vez de una espira usas una bobina de <i>N</i> espiras, la fem es <i>N</i> veces mayor porque las espiras están en serie (por eso las dinamos y los transformadores usan bobinas). Hay un resultado curioso que cae en problemas: la <b>carga total</b> que circula por el circuito es Q = ∫I dt = N·|ΔΦ|/R, <b>independiente del tiempo</b> que tarde el cambio: un cambio lento da poca corriente durante mucho tiempo y uno rápido da mucha durante poco, pero la carga es la misma.</p>" +
    ejemplo("Bobina en un campo que crece",
      "Una bobina de 50 espiras de 20 cm² está en un campo perpendicular que crece uniformemente de 0 a 0,6 T en 0,3 s. Su resistencia es 4 Ω. Calcula la fem media, la intensidad y la carga que circula.",
      ["<b>Datos:</b> <i>N</i> = 50; <i>S</i> = 20 cm² = 2,0·10<sup>−3</sup> m²; θ = 0°; Δ<i>B</i> = 0,6 T; Δ<i>t</i> = 0,3 s; <i>R</i> = 4 Ω.",
       "<b>Variación del flujo (por espira):</b> ΔΦ = Δ<i>B</i>·<i>S</i> = 0,6·2,0·10<sup>−3</sup> = 1,2·10<sup>−3</sup> Wb.",
       "<b>Fem:</b> |ε| = <i>N</i>·ΔΦ/Δ<i>t</i> = 50·1,2·10<sup>−3</sup>/0,3 = <b>0,20 V</b>.",
       "<b>Intensidad:</b> <i>I</i> = ε/<i>R</i> = 0,20/4 = <b>0,050 A</b> (50 mA).",
       "<b>Carga:</b> <i>Q</i> = <i>I</i>·Δ<i>t</i> = 0,050·0,3 = <b>1,5·10<sup>−2</sup> C</b>; también <i>Q</i> = <i>N</i>ΔΦ/<i>R</i> = 50·1,2·10<sup>−3</sup>/4 = 1,5·10<sup>−2</sup> C.",
       "<b>Interpretación:</b> con 50 espiras la fem es 50 veces mayor que con una; con un campo de 0,6 T se obtienen sólo décimas de voltio porque el cambio es suave."]) +
    "<h5>De la gráfica Φ(t) a la gráfica ε(t)</h5>" +
    "<p>La <b>fem es menos la pendiente</b> de la gráfica del flujo. Un tramo con Φ creciente da una ε negativa constante; un tramo horizontal (Φ constante, aunque Φ sea grande) da ε = 0; un tramo decreciente da ε positiva. Si la gráfica Φ(t) es una recta, ε es una línea horizontal; si es una parábola, ε es una recta; si Φ es senoidal, ε también lo es, desfasada un cuarto de periodo. Practica con el simulador cambiando los valores de B en cada tramo.</p>" +
    w("f2_faraday") +
    "<h5>Varilla móvil: la fem de movimiento</h5>" +
    "<p>Una varilla conductora de longitud <i>L</i> se desliza con velocidad <b>v</b> por dos carriles conectados por una resistencia, dentro de un campo <b>B</b> perpendicular al circuito. El área del circuito crece cada segundo en <i>L</i>·<i>v</i>, así que dΦ/dt = B·L·v y:</p>" +
    "<div class='formula-wrap'><div class='formula'>|ε| = B·L·v &nbsp;&nbsp; I = ε/R &nbsp;&nbsp; F = B·I·L &nbsp;&nbsp; P = ε·I = F·v</div></div>" +
    "<p>Es el mismo resultado visto desde la fuerza de Lorentz del tema 3: sobre los electrones de la varilla actúa <b>F</b> = q<b>v</b> × <b>B</b>, que los empuja a lo largo de la varilla, y el trabajo por unidad de carga a lo largo de L es v·B·L. El <b>sentido de la corriente</b> en la varilla es el de <b>v</b> × <b>B</b> (mano derecha, para la carga positiva), y la fuerza magnética sobre la varilla (F = I·<b>L</b> × <b>B</b>) <b>siempre se opone a v</b>: si no te lo crees, es Lenz otra vez, porque si la fuerza ayudara al movimiento la varilla aceleraría por sí sola y se generaría energía de la nada.</p>" +
    "<p><b>Balance de energía.</b> Para mantener v constante tienes que empujar con una fuerza igual a B·I·L. La potencia mecánica que aportas (F·v = B·I·L·v) coincide con la eléctrica ε·I disipada en la resistencia. La inducción convierte trabajo mecánico en energía eléctrica sin crear ni destruir nada.</p>" +
    ojo("<b>Si la varilla se mueve paralela a B, o si v es paralela a la varilla, no hay fem</b>: en la fórmula general ε = (<b>v</b> × <b>B</b>)·<b>L</b> los tres vectores deben ser mutuamente perpendiculares. Y si la varilla se mueve pero el circuito no está cerrado, hay ε entre sus extremos pero no corriente ni fuerza que la frene.") +
    w("f2_varilla")
  );

  // ---------------------------------------------------------------- 3. Lenz
  secciones[2] = env(
    "<h5>Método para el sentido de la corriente inducida</h5>" +
    "<p>La ley de Lenz es lo que da sentido al signo menos. Para aplicarla sin dudar, sigue siempre estos cuatro pasos:</p>" +
    "<ol><li><b>¿Qué campo atraviesa la espira?</b> (entrando ⊗ o saliendo ⊙ del papel, o qué polo del imán está enfrente).</li>" +
    "<li><b>¿Aumenta o disminuye el flujo?</b> (en módulo: si el imán se acerca, o B crece, o la espira entra en el campo, aumenta; si se aleja, B decrece o la espira sale, disminuye).</li>" +
    "<li><b>El campo inducido se opone al cambio</b>: si el flujo <b>aumenta</b>, B inducido tiene sentido <b>contrario</b> al externo; si <b>disminuye</b>, <b>el mismo</b> sentido que el externo (para compensar la pérdida).</li>" +
    "<li><b>Mano derecha</b>: pulgar en el sentido de B inducido (dentro de la espira) y los otros dedos te dan el sentido de la corriente: ⊙ ⇒ antihoraria; ⊗ ⇒ horaria.</li></ol>" +
    tabla(["B externo", "Flujo", "B inducido", "Corriente"], [
      ["entra ⊗", "aumenta", "sale ⊙", "antihoraria ↺"],
      ["entra ⊗", "disminuye", "entra ⊗", "horaria ↻"],
      ["sale ⊙", "aumenta", "entra ⊗", "horaria ↻"],
      ["sale ⊙", "disminuye", "sale ⊙", "antihoraria ↺"]
    ], "q3t") +
    ojo("<b>Error clásico:</b> «la corriente inducida crea un campo opuesto al externo». Sólo es cierto si el flujo <i>aumenta</i>. Si el flujo disminuye, el campo inducido <b>refuerza</b> el externo. Lenz dice que se opone a la <i>variación</i> del flujo, no al campo.") +
    "<h5>Con un imán</h5>" +
    "<p>Si acercas el <b>polo norte</b> de un imán a una espira, la corriente inducida convierte la cara de la espira que mira al imán en otro polo norte: <b>repele</b> al imán (te cuesta acercarlo). Si lo alejas, la cara se convierte en polo sur y <b>lo atrae</b> (te cuesta alejarlo). Con el polo sur, al revés. En los dos casos la espira se opone al movimiento, y es <b>tu trabajo contra esa fuerza</b> el que acaba convertido en energía eléctrica (calor en la espira). Si Lenz fuera al revés, el imán sería empujado hacia la espira cada vez más deprisa y la corriente crecería sin que nadie pusiera energía: un móvil perpetuo. La conservación de la energía obliga al signo menos.</p>" +
    "<h5>Lenz en la vida real</h5>" +
    "<ul><li><b>Cocina de inducción:</b> una bobina bajo el cristal crea un campo alterno que induce corrientes en el fondo metálico de la sartén y la calienta (efecto Joule); el cristal apenas se calienta.</li>" +
    "<li><b>Freno magnético</b> de atracciones y trenes: un imán que pasa junto a una placa metálica induce en ella corrientes (de Foucault) que frenan el movimiento sin contacto.</li>" +
    "<li><b>Carga inalámbrica</b> del móvil y <b>micrófono dinámico</b>: un campo variable o una bobina en movimiento inducen la señal.</li>" +
    "<li><b>Detector de metales</b> y <b>tarjeta de transporte</b>: la bobina del lector induce corriente en la antena de la tarjeta, que se alimenta y responde.</li></ul>" +
    w("f2_lenz")
  );

  // ---------------------------------------------------------------- 4. Corriente alterna
  secciones[3] = env(
    "<h5>De la espira que gira a la fórmula</h5>" +
    "<p>Una espira de área <i>S</i> gira con velocidad angular constante <i>ω</i> alrededor de un eje perpendicular a un campo uniforme <b>B</b>. El ángulo entre <b>B</b> y la normal es θ = <i>ωt</i> (tomamos θ = 0 en t = 0, con la espira de frente al campo). Para una bobina de <i>N</i> espiras:</p>" +
    "<div class='formula-wrap'><div class='formula'>Φ(t) = N·B·S·cos ωt &nbsp;&nbsp; ε(t) = −dΦ/dt = N·B·S·ω·sen ωt = ε<sub>0</sub>·sen ωt</div></div>" +
    "<p>con <b>ε<sub>0</sub> = N·B·S·ω</b> (valor máximo o amplitud), ω = 2π<i>f</i> = 2π/<i>T</i>. Observa tres cosas que se preguntan: (1) la fem máxima crece con N, B, S <b>y con la frecuencia</b>; (2) <b>Φ es máximo cuando ε = 0</b> (espira de frente a B: el flujo está en su máximo y por tanto no cambia en ese instante) y ε es máxima cuando Φ = 0 (espira paralela a B, donde el flujo cambia más deprisa); (3) la corriente cambia de sentido cada medio periodo.</p>" +
    ojo("<b>Convención de fase.</b> Si el enunciado mide el ángulo desde el plano de la espira paralelo al campo, o si en t = 0 la espira está de canto, saldrá Φ = B·S·sen ωt y ε = ε₀·cos ωt. No hay una fórmula «correcta»: depende de dónde empiece el reloj. Lo que no cambia es ε₀ = N·B·S·ω y el desfase de 90° entre Φ y ε. En la PAU suelen darte ε(t) ya escrita, o decirte que en t = 0 la espira está perpendicular al campo.") +
    "<h5>Valor eficaz</h5>" +
    "<p>Una tensión alterna sube y baja, y su valor medio es cero. Para comparar con la continua se usa el <b>valor eficaz</b>: el de la tensión continua que calentaría una resistencia igual que la alterna. Para una sinusoide es <b>ε<sub>ef</sub> = ε<sub>0</sub>/√2 ≈ 0,707·ε<sub>0</sub></b>. Los 220 V de un enchufe son eficaces: el valor máximo es 220·√2 ≈ 311 V. Los voltímetros y amperímetros de alterna dan valores eficaces. Con una resistencia <i>R</i>, la potencia media es P<sub>m</sub> = ε<sub>ef</sub>²/<i>R</i>.</p>" +
    "<h5>Dínamo, alternador y red eléctrica</h5>" +
    "<p>Un <b>alternador</b> (central eléctrica, coche) genera ε senoidal; una <b>dínamo</b> añade un conmutador que invierte las conexiones cada media vuelta y da una corriente de un solo sentido, pero pulsante. La red europea tiene <i>f</i> = 50 Hz: la espira del generador da 50 vueltas por segundo y la corriente se anula 100 veces por segundo (por eso una bombilla antigua «parpadea» pero no se nota). Un <b>motor</b> eléctrico es el proceso inverso (tema 3): corriente ⇒ par de giro; un generador: giro ⇒ corriente. De hecho, un motor que gira genera una fem que se opone a la tensión que lo alimenta (fuerza contraelectromotriz): otra vez Lenz.</p>" +
    ejemplo("Valores medios en medio giro",
      "Una espira de 100 cm² gira a 50 Hz en un campo de 0,2 T. ¿Cuánto vale la fem máxima y cuál es el valor medio de |ε| durante un cuarto de vuelta, desde Φ máximo hasta Φ = 0?",
      ["<b>Fem máxima:</b> ω = 2π·50 = 100π rad/s = 314 rad/s; ε<sub>0</sub> = <i>B</i>·<i>S</i>·ω = 0,2·0,01·314,2 = <b>0,628 V</b> (con N = 1).",
       "<b>Media en T/4:</b> el flujo pasa de <i>B·S</i> = 2·10<sup>−3</sup> Wb a 0 en <i>T</i>/4 = 5 ms: |ε|<sub>m</sub> = 2·10<sup>−3</sup>/0,005 = <b>0,40 V</b>.",
       "<b>Interpretación:</b> la media (0,40 V) es 2ε₀/π ≈ 0,64·ε₀, no ε₀; no confundas valor medio de un cuarto de vuelta (0,40 V), valor eficaz (0,444 V) y valor máximo (0,628 V)."]) +
    w("f2_alternador")
  );

  // ---------------------------------------------------------------- 5. Transformadores
  secciones[4] = env(
    "<h5>Cómo funciona</h5>" +
    "<p>Un transformador son dos bobinas (<b>primario</b> con N<sub>1</sub> espiras y <b>secundario</b> con N<sub>2</sub>) arrolladas sobre un mismo núcleo de hierro que conduce el flujo. La corriente alterna del primario crea un flujo variable Φ(t) que atraviesa también el secundario. Como es el <b>mismo flujo</b> en ambas bobinas, las fem son ε<sub>1</sub> = −N<sub>1</sub>·dΦ/dt y ε<sub>2</sub> = −N<sub>2</sub>·dΦ/dt, y al dividir:</p>" +
    "<div class='formula-wrap'><div class='formula'>V<sub>2</sub>/V<sub>1</sub> = N<sub>2</sub>/N<sub>1</sub> &nbsp;&nbsp; (ideal) I<sub>1</sub>/I<sub>2</sub> = N<sub>2</sub>/N<sub>1</sub> &nbsp;&nbsp; V<sub>1</sub>·I<sub>1</sub> = V<sub>2</sub>·I<sub>2</sub></div></div>" +
    tabla(["", "Elevador", "Reductor"], [
      ["Espiras", "N₂ &gt; N₁", "N₂ &lt; N₁"],
      ["Tensión", "V₂ &gt; V₁", "V₂ &lt; V₁"],
      ["Intensidad", "I₂ &lt; I₁", "I₂ &gt; I₁"],
      ["Potencia (ideal)", "P₂ = P₁", "P₂ = P₁"],
      ["Dónde se usa", "salida de la central", "cargador del móvil, barrio, enchufe"]
    ], "q3t") +
    ojo("<b>Un transformador no multiplica la energía.</b> Si la tensión sube, la intensidad baja en la misma proporción: V·I se conserva (en uno real, P₂ es un 1–5 % menor por el calor en las bobinas y el núcleo). Y <b>sólo funciona con corriente alterna</b>: con continua, Φ es constante, dΦ/dt = 0 y no se induce nada en el secundario. Por eso, al enchufar un transformador a una pila, sólo notarás un cambio al conectar o desconectar.") +
    "<h5>Por qué alta tensión para transportar energía</h5>" +
    "<p>Una central entrega una potencia P a una tensión V: la línea transporta una corriente I = P/V. Como los cables tienen resistencia <i>R</i>, se pierde por efecto Joule <b>P<sub>pérdida</sub> = I²·R = P²R/V²</b>. Si multiplicas la tensión por 10, la intensidad se divide por 10 y las pérdidas <b>por 100</b>. De ahí el esquema: un transformador <i>elevador</i> a la salida de la central (cientos de kV), líneas de alta tensión, y transformadores <i>reductores</i> sucesivos hasta los 230 V de tu casa.</p>" +
    ejemplo("Dos tensiones para la misma línea",
      "Una línea de resistencia 10 Ω transporta 2 MW. Calcula la intensidad y la potencia perdida si se transporta a 20 kV y a 200 kV.",
      ["<b>Datos:</b> <i>P</i> = 2·10<sup>6</sup> W; <i>R</i> = 10 Ω.",
       "<b>A 20 kV:</b> <i>I</i> = <i>P</i>/<i>V</i> = 2·10<sup>6</sup>/2·10<sup>4</sup> = 100 A; <i>P</i><sub>pérd</sub> = <i>I</i>²<i>R</i> = 100²·10 = <b>1,0·10<sup>5</sup> W</b> (100 kW, un 5 %).",
       "<b>A 200 kV:</b> <i>I</i> = 2·10<sup>6</sup>/2·10<sup>5</sup> = 10 A; <i>P</i><sub>pérd</sub> = 10²·10 = <b>1,0·10<sup>3</sup> W</b> (1 kW, un 0,05 %).",
       "<b>Interpretación:</b> tensión ×10 ⇒ pérdidas ÷100. Se pierde cien veces menos energía, a costa de aislar bien los cables."]) +
    w("f2_transformador") + w("f2_linea")
  );

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "6. Autoinducción", html: env(
    "<p>Hasta ahora el flujo lo variaba algo externo (un imán, otra bobina). Pero una bobina por la que pasa una corriente <b>crea su propio campo</b>, y ese campo crea un flujo a través de ella misma. Si la corriente cambia, el flujo propio cambia y se induce una fem <b>en la propia bobina</b>: es la <b>autoinducción</b>. El flujo propio es proporcional a la intensidad:</p>" +
    "<div class='formula-wrap'><div class='formula'>Φ = L·I &nbsp;&nbsp; ε<sub>L</sub> = −L·dI/dt (media: −L·ΔI/Δt) &nbsp;&nbsp; E = ½·L·I²</div></div>" +
    "<p><i>L</i> es el <b>coeficiente de autoinducción</b> y depende sólo de la geometría (y del núcleo). Para un solenoide largo de N espiras, área S y longitud ℓ: <b>L = μ₀·N²·S/ℓ</b> (porque B = μ₀NI/ℓ y Φ total = N·B·S). El signo menos es Lenz: <b>la bobina se opone a los cambios de corriente</b>. Al cerrar el interruptor, ε<sub>L</sub> es contraria a la pila y retrasa la subida de la corriente; al abrirlo, ε<sub>L</sub> tiene el sentido de la corriente que cae e intenta mantenerla (por eso salta una chispa al desenchufar algo con bobina). Es la «inercia eléctrica», igual que la masa es la inercia mecánica.</p>" +
    "<p>La energía almacenada en el campo de la bobina es <b>E = ½·L·I²</b>: es el trabajo que hace la pila contra la fem autoinducida mientras la corriente sube de 0 a I (se devuelve al circuito cuando la corriente cae). Se habla también de <b>inducción mutua</b>: una bobina induce fem en otra; ése es el principio del transformador.</p>" +
    ejemplo("Solenoide y corriente variable",
      "Un solenoide de 500 espiras, 20 cm² de sección y 25 cm de longitud se recorre por una corriente que pasa de 0 a 4 A en 20 ms. Calcula su autoinducción, la fem autoinducida y la energía almacenada al final.",
      ["<b>Datos:</b> <i>N</i> = 500; <i>S</i> = 2,0·10<sup>−3</sup> m²; ℓ = 0,25 m; Δ<i>I</i> = 4 A; Δ<i>t</i> = 0,020 s; <i>μ</i><sub>0</sub> = 4π·10<sup>−7</sup>.",
       "<b>Autoinducción:</b> <i>L</i> = μ₀N²S/ℓ = 4π·10<sup>−7</sup>·500²·2,0·10<sup>−3</sup>/0,25 = <b>2,51·10<sup>−3</sup> H</b> (2,51 mH).",
       "<b>Fem:</b> |ε<sub>L</sub>| = <i>L</i>·Δ<i>I</i>/Δ<i>t</i> = 2,51·10<sup>−3</sup>·4/0,020 = <b>0,503 V</b>, de sentido contrario a la corriente que crece.",
       "<b>Energía:</b> <i>E</i> = ½·<i>L</i>·<i>I</i>² = 0,5·2,51·10<sup>−3</sup>·16 = <b>2,01·10<sup>−2</sup> J</b>.",
       "<b>Interpretación:</b> sólo se inducen 0,5 V, pero si abres el circuito en 0,1 ms en vez de 20 ms, ε<sub>L</sub> = 2,51·10<sup>−3</sup>·4/10<sup>−4</sup> ≈ 101 V: por eso aparecen chispas al abrir circuitos con bobinas."]) +
    w("f2_autoind")) });

  nuevas.push({ h: "7. Problema PAU 1: espira en un campo variable", html: env(
    ejemplo("Flujo, fem, intensidad y sentido",
      "Una bobina de 10 espiras circulares de 5 cm de radio, resistencia total 2 Ω, está en un campo magnético uniforme, perpendicular a su plano y entrando en el papel, cuyo valor es <i>B</i>(<i>t</i>) = 0,2·<i>t</i>² (T, con <i>t</i> en s). Calcula: a) el flujo a través de una espira en <i>t</i> = 2 s; b) la fem inducida en <i>t</i> = 2 s; c) la intensidad; d) el sentido de la corriente.",
      ["<b>Datos:</b> <i>N</i> = 10; <i>r</i> = 0,05 m ⇒ <i>S</i> = π·0,05² = 7,85·10<sup>−3</sup> m²; <i>R</i> = 2 Ω; θ = 0° (B ∥ normal). <b>Esquema:</b> espira en el papel, B entrando ⊗, creciendo con t.",
       "<b>a) Flujo por espira:</b> en t = 2 s, <i>B</i> = 0,2·2² = 0,80 T. Φ = <i>B</i>·<i>S</i>·cos 0° = 0,80·7,85·10<sup>−3</sup> = <b>6,28·10<sup>−3</sup> Wb</b>.",
       "<b>b) Fem:</b> el flujo total es <i>N</i>·<i>B</i>(<i>t</i>)·<i>S</i> = 10·0,2·<i>t</i>²·<i>S</i>; derivando, ε = −<i>N</i>·<i>S</i>·d<i>B</i>/d<i>t</i> = −10·7,85·10<sup>−3</sup>·0,4·<i>t</i>. En t = 2 s: ε = −10·7,85·10<sup>−3</sup>·0,8 = <b>−6,28·10<sup>−2</sup> V</b> (módulo 0,063 V). Atención: aquí sí hay que derivar; no valen valores medios.",
       "<b>c) Intensidad:</b> |<i>I</i>| = |ε|/<i>R</i> = 6,28·10<sup>−2</sup>/2 = <b>3,14·10<sup>−2</sup> A</b>.",
       "<b>d) Sentido (Lenz):</b> el campo externo entra (⊗) y su módulo crece ⇒ el flujo aumenta ⇒ el campo inducido sale (⊙) para oponerse ⇒ con la mano derecha, la corriente es <b>antihoraria</b>.",
       "<b>Interpretación:</b> la fem crece con el tiempo porque dB/dt = 0,4t crece; y el signo negativo de ε = −dΦ/dt es coherente con haber tomado la normal entrante (paralela a B, Φ &gt; 0 y creciente): ε &lt; 0 significa sentido contrario al que daría la mano derecha con esa normal, es decir, antihorario."])) });

  nuevas.push({ h: "8. Problema PAU 2: alternador", html: env(
    ejemplo("Fem alterna de una bobina que gira",
      "Una bobina rectangular de 200 espiras y lados 10 cm × 5 cm gira a 50 Hz alrededor de un eje perpendicular a un campo uniforme de 0,2 T. En t = 0 la bobina está perpendicular al campo. Calcula: a) la expresión de la fem inducida; b) su valor eficaz; c) la fem en t = 1 ms; d) el primer instante en que la fem es máxima.",
      ["<b>Datos:</b> <i>N</i> = 200; <i>S</i> = 0,10·0,05 = 5,0·10<sup>−3</sup> m²; <i>B</i> = 0,2 T; <i>f</i> = 50 Hz ⇒ ω = 2π·50 = 314,2 rad/s.",
       "<b>a) Expresión:</b> en t = 0, θ = 0 ⇒ Φ = N·B·S·cos ωt y ε(t) = N·B·S·ω·sen ωt. ε<sub>0</sub> = 200·0,2·5,0·10<sup>−3</sup>·314,2 = <b>62,8 V</b>; ε(t) = <b>62,8·sen(314,2·t)</b> (V).",
       "<b>b) Valor eficaz:</b> ε<sub>ef</sub> = ε<sub>0</sub>/√2 = 62,8/1,414 = <b>44,4 V</b>.",
       "<b>c) t = 1 ms:</b> ωt = 314,16·0,001 = 0,3142 rad = 18° ⇒ ε = 62,83·sen 18° = <b>19,4 V</b> (calculadora en radianes, ¡o convierte a grados!).",
       "<b>d) Primer máximo:</b> sen ωt = 1 ⇒ ωt = π/2 ⇒ <i>t</i> = <i>T</i>/4 = 1/(4·50) = <b>5,0 ms</b>.",
       "<b>Interpretación:</b> con una sola bobina se obtienen unas decenas de voltios; en un alternador real, el rotor tiene muchas espiras, campo intenso (electroimán) y gira más deprisa para llegar a miles de voltios."])) });

  nuevas.push({ h: "9. Problema PAU 3: varilla en carriles", html: env(
    ejemplo("Varilla móvil: fem, corriente, fuerza y potencia",
      "Una varilla conductora de 0,40 m se desliza sobre dos carriles horizontales unidos por una resistencia de 2 Ω, con velocidad constante de 6 m/s hacia la derecha, en un campo uniforme de 0,5 T perpendicular al plano del circuito y saliendo hacia ti (⊙). La resistencia de varilla y carriles es despreciable. Calcula: a) la fem; b) la intensidad y su sentido; c) la fuerza que hay que aplicar para mantener la velocidad; d) la potencia disipada y la que aportas.",
      ["<b>Datos:</b> <i>L</i> = 0,40 m; <i>v</i> = 6 m/s; <i>B</i> = 0,5 T; <i>R</i> = 2 Ω. <b>Esquema:</b> el circuito queda a la izquierda de la varilla; al moverse a la derecha su área crece.",
       "<b>a) Fem:</b> ε = <i>B</i>·<i>L</i>·<i>v</i> = 0,5·0,40·6 = <b>1,2 V</b>.",
       "<b>b) Intensidad:</b> <i>I</i> = ε/<i>R</i> = 1,2/2 = <b>0,60 A</b>. <b>Sentido:</b> el flujo saliente aumenta ⇒ B inducido entrante ⇒ corriente <b>horaria</b>; en la varilla va hacia abajo (comprobación: <b>v</b> × <b>B</b> con v = +x y B = +z da −y).",
       "<b>c) Fuerza:</b> sobre la varilla actúa <i>F</i><sub>m</sub> = <i>B</i>·<i>I</i>·<i>L</i> = 0,5·0,60·0,40 = <b>0,12 N</b>, dirigida a la izquierda (opuesta a v); para mantener la velocidad hay que aplicar <b>0,12 N a la derecha</b>.",
       "<b>d) Potencias:</b> disipada en R: ε·<i>I</i> = 1,2·0,6 = 0,72 W (o I²R = 0,36·2). Aportada: <i>F</i>·<i>v</i> = 0,12·6 = <b>0,72 W</b>. Coinciden: conservación de la energía.",
       "<b>Interpretación:</b> si dejas de empujar, la fuerza magnética frena la varilla hasta pararla y toda su energía cinética se convierte en calor en la resistencia."])) });

  nuevas.push({ h: "10. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid, la inducción suele aparecer como una <b>cuestión</b> («razone el sentido de la corriente», «¿por qué el transformador no funciona con continua?») o como un <b>problema</b> con espira en campo variable, espira girando o varilla móvil, a menudo con una gráfica Φ(t) o ε(t). Patrones más repetidos:</p>" +
    tabla(["Pregunta típica", "Lo que hay que decir"], [
      ["Enuncie la ley de Faraday-Lenz.", "ε = −dΦ/dt: la fem es menos la rapidez de variación del flujo; el signo (Lenz) indica que la corriente inducida se opone a la variación del flujo."],
      ["Sentido de la corriente al acercar un imán", "Flujo aumenta ⇒ B inducido contrario ⇒ la cara de la espira se comporta como el mismo polo que se acerca (repele); mano derecha."],
      ["¿Hay corriente si B es grande pero constante?", "No: sólo importa dΦ/dt; Φ constante ⇒ ε = 0."],
      ["Gráfica Φ(t): ¿cuándo es mayor la fem?", "Donde la pendiente sea mayor en módulo; donde Φ es constante, ε = 0."],
      ["Espira que gira: ¿cuándo es máxima la fem?", "Cuando Φ = 0 (espira paralela a B) y cambia más deprisa; ε₀ = N·B·S·ω."],
      ["¿Por qué no funciona con corriente continua el transformador?", "Φ constante ⇒ dΦ/dt = 0 ⇒ sin fem en el secundario."],
      ["¿Por qué se transporta a alta tensión?", "P = V·I fija: más V ⇒ menos I ⇒ menos pérdidas I²R."],
      ["Varilla móvil: ¿por qué hay que empujar?", "La corriente inducida sufre una fuerza B·I·L opuesta a v (Lenz); tu trabajo se convierte en energía eléctrica."]
    ], "q3t") +
    "<h5>Plantilla para responder bien</h5>" +
    "<ol><li><b>Dibujo</b>: B (⊗/⊙), sentido de la normal que eliges, cómo cambia el flujo.</li><li><b>Flujo</b>: escribe Φ(t) con las magnitudes del problema (sin números).</li><li><b>Ley</b>: ε = −N·dΦ/dt; deriva o toma ΔΦ/Δt.</li><li><b>Número con unidades</b> y, si piden I, I = ε/R.</li><li><b>Sentido</b> con Lenz en dos frases: «el flujo aumenta/disminuye ⇒ B inducido…».</li><li><b>Comprueba</b>: el orden de magnitud y que has pasado cm² a m² y mT a T.</li></ol>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis4a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
