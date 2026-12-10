/* ============================================================
   Física II · ampliaciones · Tema 9: Física cuántica
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t09b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t9.js: f2_cuerpo, f2_fotoelectrico, f2_bohr, f2_debroglie, f2_incert.
   Constantes: h = 6,63·10⁻³⁴ J·s; c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C (1 eV = 1,6·10⁻¹⁹ J); mₑ = 9,1·10⁻³¹ kg; mₚ = 1,67·10⁻²⁷ kg;
   Wien: λmax·T = 2,898·10⁻³ m·K; hidrógeno de Bohr: Eₙ = −13,6/n² eV.

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Efecto fotoeléctrico: Ec = h·f − W, frecuencia umbral, por qué por debajo de f₀ no sale nada aunque suba la intensidad → sección 2 + f2_fotoelectrico + problema 1.
   2. La intensidad cambia el NÚMERO de electrones (corriente), no su energía; la frecuencia cambia la energía → sección 2 + f2_fotoelectrico.
   3. Potencial de frenado V₀ = Ec/e y gráfica Ec–f (pendiente h, corte −W, corte con el eje f en f₀) → sección 2 + problema 4.
   4. Conversión J ↔ eV y órdenes de magnitud (1 eV = 1,6·10⁻¹⁹ J) → sección 1.
   5. Cuerpo negro: Wien (λmax·T = cte), catástrofe ultravioleta, hipótesis de Planck → sección 1 + f2_cuerpo.
   6. Espectros atómicos y modelo de Bohr: ΔE = h·f, líneas de emisión/absorción, series → sección 5 + f2_bohr + problema 3.
   7. De Broglie: λ = h/(m·v); electrón acelerado por V: λ = h/√(2·m·e·V) → sección 3 + f2_debroglie + problema 2.
   8. Por qué no vemos la onda de una pelota; difracción de electrones → sección 3.
   9. Principio de incertidumbre: Δx·Δp ≥ h/4π; es una propiedad de la naturaleza, no del aparato → sección 4 + f2_incert.
   10. Cuestiones teóricas «razone»: qué explicó Einstein que no explicaba la física clásica → sección 11.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t9/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Planck, cuerpo negro, eV
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Magnitud", "Valor"], [
      ["Constante de Planck, <i>h</i>", "6,63·10<sup>−34</sup> J·s"],
      ["Velocidad de la luz, <i>c</i>", "3·10<sup>8</sup> m/s"],
      ["Carga elemental, <i>e</i> (y 1 eV)", "1,6·10<sup>−19</sup> C (1 eV = 1,6·10<sup>−19</sup> J)"],
      ["Masa del electrón, <i>m</i><sub>e</sub>", "9,1·10<sup>−31</sup> kg"],
      ["Masa del protón, <i>m</i><sub>p</sub>", "1,67·10<sup>−27</sup> kg"],
      ["Energía del nivel <i>n</i> del hidrógeno", "<i>E</i><sub><i>n</i></sub> = −13,6/<i>n</i>² eV"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. Si tu libro da <i>h</i> = 6,626·10<sup>−34</sup> J·s, los resultados cambian en la tercera cifra: la corrección acepta esas pequeñas diferencias.</p>" +
    "<h5>El problema que nadie sabía resolver: la luz de un cuerpo caliente</h5>" +
    "<p>Una barra de hierro que se calienta pasa de no brillar a un rojo apagado, luego a naranja y, si pudieras seguir, a blanco azulado. Todo cuerpo emite radiación por estar a una temperatura <i>T</i>, y la forma en que reparte esa energía entre las distintas longitudes de onda (su <b>espectro</b>) depende casi solo de <i>T</i>. El caso ideal es el <b>cuerpo negro</b>: un objeto que absorbe toda la radiación que le llega y, al calentarse, emite la máxima posible (una cavidad con un agujerito pequeño se comporta así). El Sol, una estufa o el filamento de una bombilla se parecen mucho a un cuerpo negro.</p>" +
    "<p>Lo que se observaba era sencillo de describir: al subir <i>T</i>, la curva de emisión crece mucho y su <b>máximo se desplaza hacia longitudes de onda más cortas</b>. Esa regla tiene nombre y una fórmula que sí piden en la PAU:</p>" +
    "<div class='formula-wrap'><div class='formula'><b>Ley de Wien:</b> &nbsp; <i>λ</i><sub>máx</sub>·<i>T</i> = 2,898·10<sup>−3</sup> m·K</div></div>" +
    "<p>Ejemplos: el Sol (<i>T</i> ≈ 5800 K) tiene <i>λ</i><sub>máx</sub> = 2,898·10<sup>−3</sup>/5800 ≈ 500 nm, justo en el centro del visible (verde-amarillo): no es casualidad, nuestros ojos evolucionaron para ver la luz que más abunda. Una persona (310 K) tiene <i>λ</i><sub>máx</sub> ≈ 9,35 µm: infrarrojo, por eso no nos vemos brillar pero una cámara térmica sí. Una estrella azulada como Sirio (≈ 9900 K) tiene el máximo en el ultravioleta cercano (≈ 293 nm). Si <i>T</i> se duplica, <i>λ</i><sub>máx</sub> se reduce a la mitad.</p>" +
    w("f2_cuerpo") +
    "<h5>La catástrofe ultravioleta y la idea de Planck (1900)</h5>" +
    "<p>La física clásica (la de los temas anteriores) trataba la energía de las ondas como algo <b>continuo</b>, que se puede dar en cualquier cantidad. Con esa idea, la teoría predecía que un cuerpo negro emitiría una cantidad <i>infinita</i> de energía en el ultravioleta: la llamada <b>catástrofe ultravioleta</b>. Es evidente que no ocurre (si no, una tostadora nos mataría), así que algo fallaba en la base.</p>" +
    "<p><b>Max Planck</b> lo arregló con una hipótesis que a él mismo le parecía un truco matemático: los átomos de las paredes solo pueden emitir o absorber energía en «paquetes» llamados <b>cuantos</b>, y la energía de cada cuanto es proporcional a la frecuencia:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>E</i> = <i>h</i>·<i>f</i> &nbsp; = &nbsp; <i>h</i>·<i>c</i>/<i>λ</i> &nbsp; (<i>h</i> = 6,63·10<sup>−34</sup> J·s)</div></div>" +
    "<p>Con ella, las frecuencias altas exigen cuantos muy grandes que casi nunca se emiten, y la curva cae en el ultravioleta como en los experimentos. La constante <i>h</i> es diminuta; por eso en la vida cotidiana la energía parece continua: una bombilla emite ≈ 10<sup>19</sup> fotones por segundo y no notas los «escalones». Piensa en comprar arena con una pala (continuo) o en comprar monedas (solo múltiplos de la moneda mínima).</p>" +
    "<h5>El electronvoltio (eV): la unidad cómoda</h5>" +
    "<p>Un julio es enorme para un fotón (≈ 10<sup>−19</sup> J). Por eso en física atómica se usa el <b>electronvoltio</b>: la energía que gana un electrón al acelerarse con una diferencia de potencial de 1 V, <i>E</i> = <i>q</i>·<i>V</i> = 1,6·10<sup>−19</sup> C · 1 V:</p>" +
    "<div class='formula-wrap'><div class='formula'>1 eV = 1,6·10<sup>−19</sup> J &nbsp;&nbsp; ⇒ &nbsp;&nbsp; J → eV: divide entre 1,6·10<sup>−19</sup> &nbsp;·&nbsp; eV → J: multiplica</div></div>" +
    "<p>Ejemplo: un fotón de luz de 600 nm tiene <i>E</i> = <i>h·c</i>/<i>λ</i> = 6,63·10<sup>−34</sup>·3·10<sup>8</sup>/(600·10<sup>−9</sup>) = 3,315·10<sup>−19</sup> J = 2,07 eV. Un truco útil: <i>E</i>(eV) ≈ 1243/<i>λ</i>(nm); así 600 nm → 2,07 eV y 400 nm → 3,1 eV. Los fotones visibles tienen entre ≈ 1,7 y 3,3 eV; los rayos X, miles de eV.</p>" +
    ojo("Un error muy frecuente: usar eV en una fórmula con <i>h</i> en J·s. Elige un sistema y no lo mezcles: o todo en julios (y <i>h</i> = 6,63·10<sup>−34</sup>) o pasa <i>h·f</i> a eV dividiendo entre 1,6·10<sup>−19</sup>. Y no confundas el <b>voltio</b> (potencial) con el <b>electronvoltio</b> (energía): <i>E</i> = <i>e</i>·<i>V</i>.")
  );

  // ---------------------------------------------------------------- 2. Fotoeléctrico
  secciones[1] = env(
    "<h5>El experimento y lo que desconcertó a los físicos</h5>" +
    "<p>En 1887 Hertz y después Hallwachs vieron que una placa de metal limpia, al iluminarla con luz ultravioleta, perdía carga: la luz arrancaba <b>electrones</b>. Con un montaje sencillo (una célula con el metal como «cátodo», un «ánodo» enfrente y un amperímetro) se mide la corriente. Los resultados, descritos con la teoría ondulatoria clásica, no tenían sentido:</p>" +
    tabla(["Observación experimental", "Predicción de la física clásica"], [
      ["Hay una <b>frecuencia umbral</b> <i>f</i><sub>0</sub>: por debajo de ella no sale ningún electrón, ¡aunque la luz sea muy intensa!", "Una luz más intensa (más energía) debería acabar arrancando electrones con cualquier frecuencia."],
      ["La <b>energía cinética</b> de los electrones depende de la frecuencia y <b>no de la intensidad</b>.", "Más intensidad ⇒ electrones más rápidos."],
      ["La emisión es <b>instantánea</b> (&lt; 10<sup>−9</sup> s), incluso con luz muy débil, si <i>f</i> &gt; <i>f</i><sub>0</sub>.", "Con luz débil el electrón tardaría tiempo en acumular energía."],
      ["Más intensidad (con <i>f</i> &gt; <i>f</i><sub>0</sub>) ⇒ <b>más electrones</b> (más corriente).", "(Sí lo explica.)"]
    ], "q3t") +
    "<h5>La explicación de Einstein (1905)</h5>" +
    "<p>Einstein llevó la idea de Planck más lejos: <b>la propia luz está formada por cuantos</b>, llamados <b>fotones</b>, cada uno con energía <i>E</i> = <i>h·f</i>. Un fotón choca con <i>un</i> electrón y le cede toda su energía de golpe (o todo o nada). El electrón gasta una parte, el <b>trabajo de extracción</b> <i>W</i> (la «entrada» que hay que pagar para salir del metal, distinta en cada metal), y el resto es su energía cinética. Balance de energía:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>h</i>·<i>f</i> = <i>W</i> + <i>E</i><sub>c máx</sub> &nbsp; ⇒ &nbsp; <i>E</i><sub>c máx</sub> = <i>h</i>·<i>f</i> − <i>W</i></div></div>" +
    "<p>Es una <b>energía cinética máxima</b> porque los electrones que estaban en la superficie salen con todo ese exceso, y los de más adentro pierden algo por el camino. De esta ecuación salen las cuatro observaciones:</p>" +
    "<ul><li><b>Frecuencia umbral:</b> el electrón sale si <i>h·f</i> ≥ <i>W</i>, es decir, si <i>f</i> ≥ <i>f</i><sub>0</sub> = <i>W</i>/<i>h</i>. Equivale a una <b>longitud de onda umbral</b> <i>λ</i><sub>0</sub> = <i>c</i>/<i>f</i><sub>0</sub> = <i>h·c</i>/<i>W</i>: la luz debe tener <i>λ</i> ≤ <i>λ</i><sub>0</sub> (¡mayor frecuencia = menor longitud de onda!).</li>" +
    "<li><b>La intensidad no cambia la <i>E</i><sub>c</sub>:</b> una luz más intensa trae <i>más fotones</i>, no fotones más energéticos. Cada electrón recibe de <i>un</i> fotón. Con 1000 fotones de 2 eV no arrancas un electrón de <i>W</i> = 4 eV: no se suman entre sí (es como intentar saltar una valla de 2 m con 1000 personas que saltan 1 m cada una, por separado).</li>" +
    "<li><b>Instantáneo:</b> no hay que «acumular» energía: o el fotón basta o no.</li>" +
    "<li><b>Corriente:</b> a más fotones (más intensidad), más electrones arrancados por segundo: la corriente es proporcional a la intensidad (mientras <i>f</i> &gt; <i>f</i><sub>0</sub>).</li></ul>" +
    w("f2_fotoelectrico") +
    "<h5>Potencial de frenado</h5>" +
    "<p>Para medir <i>E</i><sub>c máx</sub> se aplica una tensión que <b>frena</b> los electrones (ánodo negativo respecto al cátodo). El <b>potencial de frenado</b> <i>V</i><sub>0</sub> es la tensión mínima que anula la corriente: el campo eléctrico realiza un trabajo −<i>e·V</i><sub>0</sub> que detiene hasta al electrón más rápido, así que</p>" +
    "<div class='formula-wrap'><div class='formula'><i>e</i>·<i>V</i><sub>0</sub> = <i>E</i><sub>c máx</sub> = <i>h</i>·<i>f</i> − <i>W</i> &nbsp; ⇒ &nbsp; <i>V</i><sub>0</sub> = (<i>h</i>·<i>f</i> − <i>W</i>)/<i>e</i></div></div>" +
    "<p>Si <i>E</i><sub>c</sub> = 2,0 eV, <i>V</i><sub>0</sub> = 2,0 V: numéricamente coinciden (eV ↔ V) porque el electrón tiene carga <i>e</i>. Y <i>V</i><sub>0</sub> depende de <i>f</i>, no de la intensidad.</p>" +
    "<h5>La gráfica Ec–f (la que más cae)</h5>" +
    "<p>La ecuación <i>E</i><sub>c máx</sub> = <i>h·f</i> − <i>W</i> es una <b>recta</b> <i>y</i> = <i>m·x</i> + <i>n</i> con <i>x</i> = <i>f</i> e <i>y</i> = <i>E</i><sub>c</sub>. Aprende a leerla:</p>" +
    tabla(["Elemento de la gráfica", "Qué es"], [
      ["Pendiente", "<b><i>h</i></b> = 6,63·10<sup>−34</sup> J·s: es <b>la misma para todos los metales</b> (rectas paralelas)"],
      ["Corte con el eje de frecuencias (<i>E</i><sub>c</sub> = 0)", "<b>frecuencia umbral</b> <i>f</i><sub>0</sub> = <i>W</i>/<i>h</i>"],
      ["Corte con el eje de energías (prolongando a <i>f</i> = 0)", "<b>−<i>W</i></b> (el trabajo de extracción, con signo negativo)"],
      ["Otro metal con más <i>W</i>", "recta paralela, desplazada a la derecha (<i>f</i><sub>0</sub> mayor)"],
      ["Más intensidad", "<b>la recta no cambia</b>; solo sube la corriente"]
    ], "q3t") +
    "<p>Para <i>f</i> &lt; <i>f</i><sub>0</sub> la recta no existe (no hay electrones): la prolongación hacia abajo se dibuja discontinua. <b>Millikan</b> (1916) comprobó con medidas muy cuidadas la ecuación de Einstein y obtuvo <i>h</i> con ese método: la pendiente de la recta. Einstein recibió el Nobel de 1921 por esta explicación, no por la relatividad.</p>" +
    ojo("Tres confusiones clásicas: (1) «más intensidad ⇒ electrones más rápidos»: falso, más <i>cantidad</i>; (2) «con la luz roja muy intensa saldrán electrones»: si <i>f</i> &lt; <i>f</i><sub>0</sub>, no, nunca; (3) usar <i>λ</i> donde va <i>f</i>: <i>E</i> = <i>h·c</i>/<i>λ</i>. Además, <i>W</i> es una propiedad del <b>metal</b>, no de la luz.") +
    "<h5>Aplicaciones</h5>" +
    "<p>Las <b>células fotoeléctricas</b> abren puertas automáticas y encienden farolas al anochecer (un haz de luz que se interrumpe corta la corriente); los <b>sensores de las cámaras digitales</b> (CCD/CMOS) y las <b>placas solares</b> usan una versión del mismo principio en materiales semiconductores (efecto fotovoltaico): fotón que entra, electrón que se libera y corriente. Los sensores de humo y la lectura del sonido de las películas antiguas también.</p>"
  );

  // ---------------------------------------------------------------- 3. De Broglie
  secciones[2] = env(
    "<h5>Si la luz tiene cara de partícula, ¿y la materia tiene cara de onda?</h5>" +
    "<p>En 1924, <b>Louis de Broglie</b> razonó por simetría. Un fotón tiene energía <i>E</i> = <i>h·f</i> y, además, una cantidad de movimiento <i>p</i> = <i>E</i>/<i>c</i> = <i>h·f</i>/<i>c</i> = <i>h</i>/<i>λ</i>. Proponer que <b>cualquier partícula</b> con momento lineal <i>p</i> = <i>m·v</i> lleva asociada una onda cuya longitud de onda es</p>" +
    "<div class='formula-wrap'><div class='formula'><i>λ</i> = <i>h</i>/<i>p</i> = <i>h</i>/(<i>m</i>·<i>v</i>)</div></div>" +
    "<p>Es la <b>hipótesis de De Broglie</b>. Cuanto mayor es el momento, menor es <i>λ</i>. En 1927, Davisson y Germer (y G. P. Thomson) vieron que los electrones <b>difractan</b> al atravesar o rebotar en un cristal, igual que los rayos X: el comportamiento ondulatorio de la materia era real.</p>" +
    w("f2_debroglie") +
    "<h5>Órdenes de magnitud: ¿por qué no ves la onda de una pelota?</h5>" +
    tabla(["Objeto", "Momento (kg·m/s)", "<i>λ</i> de De Broglie"], [
      ["Pelota de tenis (0,057 kg, 40 m/s)", "2,28", "2,9·10<sup>−34</sup> m"],
      ["Electrón (v = 10<sup>6</sup> m/s)", "9,1·10<sup>−25</sup>", "7,3·10<sup>−10</sup> m (≈ tamaño de un átomo)"],
      ["Electrón acelerado con 150 V", "6,6·10<sup>−24</sup>", "1,0·10<sup>−10</sup> m (0,1 nm)"],
      ["Protón acelerado con 150 V", "2,8·10<sup>−22</sup>", "2,3·10<sup>−12</sup> m"]
    ], "q3t") +
    "<p>Para ver los efectos ondulatorios, la <i>λ</i> debe ser comparable al tamaño de los obstáculos o rendijas (tema 5 y 6: difracción). Una pelota tiene una <i>λ</i> unas 10<sup>23</sup> veces menor que un átomo: no hay rendija en el universo tan estrecha. Un electrón sí: los espacios entre átomos de un cristal (≈ 0,1–0,3 nm) son perfectos. De ahí el <b>microscopio electrónico</b>: la resolución de un microscopio depende de <i>λ</i>, y los electrones rápidos tienen <i>λ</i> miles de veces menor que la luz visible (400–700 nm), así que ven detalles de átomos.</p>" +
    "<h5>Electrón acelerado por una diferencia de potencial</h5>" +
    "<p>Es <b>el cálculo más habitual</b>. Un electrón parte del reposo y se acelera con una tensión <i>V</i>: el campo eléctrico realiza un trabajo <i>e·V</i> que se convierte en energía cinética (si <i>v</i> ≪ <i>c</i>):</p>" +
    "<div class='formula-wrap'><div class='formula'><i>e</i>·<i>V</i> = ½<i>m</i><i>v</i>² &nbsp; ⇒ &nbsp; <i>v</i> = √(2<i>eV</i>/<i>m</i>) &nbsp; ⇒ &nbsp; <i>λ</i> = <i>h</i>/<i>p</i> = <i>h</i>/√(2·<i>m</i>·<i>e</i>·<i>V</i>)</div></div>" +
    "<p>Como <i>p</i> = √(2<i>m</i>·<i>E</i><sub>c</sub>), también vale <i>λ</i> = <i>h</i>/√(2<i>m</i>·<i>E</i><sub>c</sub>) para cualquier partícula. Con <i>V</i> = 150 V da <i>λ</i> ≈ 1,0·10<sup>−10</sup> m; en general, para un electrón <i>λ</i> ≈ 1,23/√<i>V</i> nm (con <i>V</i> en voltios).</p>" +
    "<h5>Fotón y electrón con la misma <i>λ</i>: ¡no tienen la misma energía!</h5>" +
    "<p>Un fotón de <i>λ</i> = 0,1 nm tiene <i>E</i> = <i>h·c</i>/<i>λ</i> ≈ 12 400 eV (es un rayo X). Un electrón con la misma <i>λ</i> tiene <i>E</i><sub>c</sub> = <i>p</i>²/(2<i>m</i>) ≈ 150 eV. El fotón tiene mucha más energía porque su <i>E</i> = <i>p·c</i> (va a la velocidad de la luz) mientras la del electrón es <i>p</i>²/2<i>m</i>. Por eso los electrones son más «suaves» que los rayos X para observar muestras delicadas.</p>" +
    ojo("(1) Si usas <i>m</i> = 9,1·10<sup>−31</sup> kg la velocidad debe ir en m/s y la masa en kg. (2) La <i>λ</i> de De Broglie no es el «tamaño de la partícula»; es la longitud de la onda asociada. (3) Si <i>v</i> se acerca a <i>c</i> (tensiones de más de unos 50 kV) hay que usar relatividad; en Madrid no se pide.")
  );

  // ---------------------------------------------------------------- 4. Heisenberg
  secciones[3] = env(
    "<h5>Medir sin perturbar es imposible a escala atómica</h5>" +
    "<p>Para conocer a la vez posición y velocidad de un electrón habría que «verlo»: iluminarlo. Para precisar bien <i>dónde</i> está necesitas luz de longitud de onda muy pequeña (si no, la imagen es borrosa), pero esos fotones tienen mucha energía y momento (<i>p</i> = <i>h</i>/<i>λ</i>) y le dan un golpe que cambia su velocidad de forma impredecible. Cuanto mejor mides la posición, más desconoces el momento. El razonamiento de Heisenberg (1927) es más profundo que este «golpe» (viene de la propia naturaleza ondulatoria: una onda muy localizada es una suma de muchas longitudes de onda) y se enuncia así:</p>" +
    "<div class='formula-wrap'><div class='formula'><b>Principio de incertidumbre:</b> &nbsp; Δ<i>x</i>·Δ<i>p</i> ≥ <i>h</i>/(4π) &nbsp; (≈ 5,28·10<sup>−35</sup> J·s)</div></div>" +
    "<p>Δ<i>x</i> es la incertidumbre en la posición y Δ<i>p</i> en el momento (Δ<i>p</i> = <i>m</i>·Δ<i>v</i>). Hay otra forma equivalente con energía y tiempo: Δ<i>E</i>·Δ<i>t</i> ≥ <i>h</i>/4π (un estado que dura poco tiempo tiene la energía mal definida; por eso las líneas espectrales tienen una anchura natural).</p>" +
    w("f2_incert") +
    "<p>Ejemplos: un electrón en un átomo (Δ<i>x</i> ≈ 10<sup>−10</sup> m) tiene Δ<i>v</i> ≥ 5,8·10<sup>5</sup> m/s: es enorme, así que no se puede hablar de «órbita» con trayectoria exacta (más bien de <b>orbital</b>, una zona de probabilidad). Un electrón dentro de un núcleo (Δ<i>x</i> ≈ 10<sup>−15</sup> m) tendría Δ<i>v</i> ≥ 5,8·10<sup>10</sup> m/s, mayor que <i>c</i>: es imposible que haya electrones «dentro» del núcleo. Una pelota de 57 g localizada con 1 mm de precisión tiene Δ<i>v</i> ≥ 9·10<sup>−31</sup> m/s: la incertidumbre no se nota jamás.</p>" +
    ojo("Lo que NO dice el principio: no es un defecto de los instrumentos (con aparatos perfectos seguiría valiendo), ni dice que no se pueda medir bien <i>solo</i> la posición. Dice que <b>los dos a la vez</b> tienen un límite conjunto. Tampoco significa «todo es incierto»: afecta a lo muy pequeño (<i>h</i> es diminuta).") +
    "<h5>La idea de fondo: de las trayectorias a las probabilidades</h5>" +
    "<p>La mecánica cuántica abandona la idea de trayectoria y describe cada partícula con una <b>función de onda</b> Ψ: su cuadrado |Ψ|² da la <b>probabilidad</b> de encontrarla en cada lugar (Born). Si Ψ está concentrada en un punto (posición precisa) es una mezcla de muchas longitudes de onda (momento impreciso): de ahí sale Heisenberg. Es una consecuencia de la dualidad onda-corpúsculo, no una regla suelta. Este tema solo exige que conozcas el principio, sepas calcular Δ<i>p</i> y Δ<i>v</i> mínimos y expliques por qué no afecta a lo cotidiano.</p>"
  );

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "5. Espectros atómicos y modelo de Bohr", html: env(
    "<h5>El «código de barras» de cada elemento</h5>" +
    "<p>Si calientas un gas (hidrógeno, neón, sodio…) y miras su luz con un prisma no ves un arcoíris continuo, sino unas <b>líneas brillantes</b> en colores concretos: es el <b>espectro de emisión</b> (las farolas amarillas de sodio, los carteles de neón). Y si haces pasar luz blanca a través del gas frío, faltan justo esas mismas líneas, que aparecen oscuras: <b>espectro de absorción</b>. Cada elemento tiene sus líneas, como una huella dactilar: así se sabe de qué está hecho el Sol.</p>" +
    "<p>Para el hidrógeno, <b>Balmer</b> halló en 1885 (visible) y <b>Rydberg</b> generalizó una fórmula empírica: 1/<i>λ</i> = <i>R</i>(1/<i>n</i><sub>f</sub>² − 1/<i>n</i><sub>i</sub>²). Nadie sabía por qué funcionaba. Con la física clásica era además un desastre: un electrón orbitando emite radiación, perdería energía y caería en espiral al núcleo en 10<sup>−11</sup> s: los átomos no serían estables.</p>" +
    "<h5>Los postulados de Bohr (1913)</h5>" +
    "<ol><li>El electrón gira alrededor del núcleo solo en ciertas <b>órbitas permitidas</b> (estados estacionarios); en ellas <b>no radia</b>.</li>" +
    "<li>Solo son posibles las órbitas con momento angular <i>L</i> = <i>m·v·r</i> = <i>n</i>·<i>h</i>/2π (<i>n</i> = 1, 2, 3… <b>cuantización</b>).</li>" +
    "<li>El electrón puede <b>saltar</b> de un nivel a otro. Al bajar emite un fotón; para subir hay que absorber uno, y la energía debe ser <b>exactamente</b> la diferencia entre los niveles:</li></ol>" +
    "<div class='formula-wrap'><div class='formula'>|Δ<i>E</i>| = |<i>E</i><sub>f</sub> − <i>E</i><sub>i</sub>| = <i>h</i>·<i>f</i> = <i>h</i>·<i>c</i>/<i>λ</i></div></div>" +
    "<p>Para el hidrógeno, las energías y los radios son <b><i>E</i><sub><i>n</i></sub> = −13,6/<i>n</i>² eV</b> y <i>r</i><sub><i>n</i></sub> = 0,053·<i>n</i>² nm. La energía es <b>negativa</b> porque el electrón está ligado al núcleo; <i>E</i> = 0 corresponde al electrón libre (átomo ionizado). Nivel fundamental (<i>n</i> = 1): −13,6 eV, por lo que la <b>energía de ionización</b> del hidrógeno es 13,6 eV. El nivel <i>n</i> = 2 es −3,4 eV, el 3 es −1,51 eV…, y los niveles se «apelmazan» al crecer <i>n</i>.</p>" +
    w("f2_bohr") +
    tabla(["Serie (nivel final)", "Región", "Línea típica"], [
      ["Lyman (<i>n</i><sub>f</sub> = 1)", "ultravioleta", "2 → 1: 10,2 eV, 121,9 nm"],
      ["Balmer (<i>n</i><sub>f</sub> = 2)", "visible", "3 → 2 (Hα): 1,89 eV, 658 nm (roja) · 4 → 2 (Hβ): 2,55 eV, 487,5 nm (azul-verdosa)"],
      ["Paschen (<i>n</i><sub>f</sub> = 3)", "infrarrojo", "4 → 3: 0,66 eV, 1880 nm"]
    ], "q3t") +
    "<p>Una consecuencia directa: desde <i>n</i> = 4 son posibles <b>6 saltos</b> hacia abajo (4→3, 4→2, 4→1, 3→2, 3→1, 2→1), luego se pueden ver hasta 6 líneas distintas. Y la absorción es el camino contrario: un fotón de 10,2 eV puede ser absorbido por un átomo en <i>n</i> = 1 (lo sube a <i>n</i> = 2), pero uno de 10 eV <b>no</b>: no coincide con ningún salto y el átomo lo deja pasar. Un fotón con más de 13,6 eV sí ioniza el átomo (el resto se lo lleva el electrón como energía cinética, exactamente igual que en el efecto fotoeléctrico).</p>" +
    ojo("(1) En un salto, <i>λ</i> se calcula con la <b>diferencia</b> de energías, no con las energías por separado. (2) Emisión = bajar de nivel (ΔE &lt; 0 para el átomo); la energía del fotón es |ΔE| &gt; 0. (3) Los signos: <i>E</i><sub>2</sub> = −3,4 eV es <i>mayor</i> que <i>E</i><sub>1</sub> = −13,6 eV. (4) El modelo de Bohr solo funciona bien para el hidrógeno (e iones con un electrón); la mecánica cuántica lo sustituyó por los orbitales, que son consistentes con De Broglie: el electrón en la órbita <i>n</i> es una onda estacionaria cuya longitud de circunferencia contiene <i>n</i> longitudes de onda (2π<i>r</i> = <i>n·λ</i>), y de ahí sale justamente <i>L</i> = <i>n·h</i>/2π.")
  ) });

  nuevas.push({ h: "6. Láser, qué es un fotón y otras aplicaciones", html: env(
    "<p>Muchos aparatos son «física cuántica con enchufe». Los más citados:</p>" +
    "<ul><li><b>Láser:</b> los átomos excitados caen a un nivel inferior emitiendo fotones; un fotón que pasa cerca provoca otra emisión <i>idéntica</i> (emisión estimulada, Einstein 1917). Resultado: luz de una sola frecuencia, en fase y muy direccional. Lectores de código de barras, cirugía, fibra óptica.</li>" +
    "<li><b>Placas solares y cámaras:</b> efecto fotoeléctrico interno en semiconductores (sección 2).</li>" +
    "<li><b>Microscopio electrónico:</b> usa <i>λ</i> de De Broglie de electrones (sección 3): resolución ≈ <i>λ</i> ≈ 0,01 nm.</li>" +
    "<li><b>Análisis espectral:</b> las líneas de absorción del Sol revelaron el helio (1868) antes de aislarlo en la Tierra (1895). Hoy se identifican elementos en estrellas lejanas.</li>" +
    "<li><b>Efecto túnel:</b> consecuencia ondulatoria (la onda «se filtra» en barreras): permite al Sol fusionar hidrógeno y funciona en el microscopio de efecto túnel.</li></ul>" +
    "<h5>¿Un fotón es una bola o una onda?</h5>" +
    "<p>Ninguna de las dos del todo. La luz se propaga, interfiere y difracta como una onda (tema 6: Young), pero intercambia energía con la materia en paquetes localizados (fotoeléctrico). Un solo fotón en el experimento de Young va dejando puntos sueltos en la pantalla (partícula) que, al sumarse miles, dibujan las franjas (onda). La dualidad no es «a veces una cosa, a veces otra por capricho»: según el experimento que hagas, se manifiesta un aspecto u otro. Y ocurre lo mismo con electrones, neutrones y hasta moléculas grandes.</p>" +
    tabla(["Magnitud del fotón", "Fórmula", "Un fotón de 500 nm"], [
      ["Energía", "<i>E</i> = <i>h·f</i> = <i>h·c</i>/<i>λ</i>", "3,98·10<sup>−19</sup> J = 2,49 eV"],
      ["Momento lineal", "<i>p</i> = <i>h</i>/<i>λ</i>", "1,33·10<sup>−27</sup> kg·m/s"],
      ["Masa en reposo", "0", "0 (pero tiene <i>p</i> y <i>E</i>)"]
    ], "q3t") +
    "<p>Fotones por segundo de una fuente de potencia <i>P</i> que emite luz de longitud de onda <i>λ</i>: <i>N</i> = <i>P</i>/(<i>h·c</i>/<i>λ</i>). Un puntero láser de 1 mW rojo (650 nm) emite ≈ 3,3·10<sup>15</sup> fotones cada segundo. Que sea un número tan grande explica por qué la luz parece continua.</p>"
  ) });

  nuevas.push({ h: "7. Problema PAU 1: efecto fotoeléctrico en el cinc", html: env(
    ejemplo("Luz ultravioleta sobre una lámina de cinc",
      "Sobre una lámina de cinc, cuyo trabajo de extracción es 4,3 eV, incide luz de longitud de onda 250 nm. Calcula: a) la frecuencia y la energía de los fotones; b) la energía cinética máxima de los electrones y el potencial de frenado; c) la frecuencia y la longitud de onda umbral; d) ¿qué pasaría si la longitud de onda fuese 350 nm? (<i>h</i> = 6,63·10⁻³⁴ J·s, <i>c</i> = 3·10⁸ m/s, <i>e</i> = 1,6·10⁻¹⁹ C)",
      ["<b>Datos:</b> <i>W</i> = 4,3 eV = 4,3·1,6·10⁻¹⁹ = 6,88·10⁻¹⁹ J; <i>λ</i> = 250·10⁻⁹ m.",
       "<b>a)</b> <i>f</i> = <i>c</i>/<i>λ</i> = 3·10⁸/(250·10⁻⁹) = <b>1,2·10¹⁵ Hz</b>. <i>E</i> = <i>h·f</i> = 6,63·10⁻³⁴·1,2·10¹⁵ = <b>7,96·10⁻¹⁹ J</b> = 4,97 eV.",
       "<b>b)</b> <i>E</i><sub>c máx</sub> = <i>h·f</i> − <i>W</i> = 7,956·10⁻¹⁹ − 6,88·10⁻¹⁹ = <b>1,08·10⁻¹⁹ J</b> (0,67 eV). Como <i>e·V</i><sub>0</sub> = <i>E</i><sub>c máx</sub>: <i>V</i><sub>0</sub> = 1,076·10⁻¹⁹/1,6·10⁻¹⁹ = <b>0,67 V</b>.",
       "<b>c)</b> <i>f</i><sub>0</sub> = <i>W</i>/<i>h</i> = 6,88·10⁻¹⁹/6,63·10⁻³⁴ = <b>1,04·10¹⁵ Hz</b>; <i>λ</i><sub>0</sub> = <i>c</i>/<i>f</i><sub>0</sub> = <b>289 nm</b>. Comprobación: 250 nm &lt; 289 nm ✓ (hay emisión).",
       "<b>d)</b> 350 nm &gt; 289 nm ⇒ <i>f</i> = 8,57·10¹⁴ Hz &lt; <i>f</i><sub>0</sub>: <b>no sale ningún electrón</b>, por intensa que sea la luz (<i>E</i> fotón = 3,55 eV &lt; 4,3 eV).",
       "<b>Interpretación:</b> con luz UV de 250 nm cada fotón sobra 0,67 eV; con 350 nm cada fotón se queda corto 0,75 eV y, por mucho que se junten, un electrón no se arranca."]) +
    ejemplo("Si se duplica la intensidad",
      "En el apartado anterior, ¿qué cambia si se duplica la intensidad de la luz de 250 nm?",
      ["La energía de cada fotón (7,96·10⁻¹⁹ J) no cambia, así que <i>E</i><sub>c máx</sub> = 1,08·10⁻¹⁹ J y <i>V</i><sub>0</sub> = 0,67 V <b>siguen igual</b>.",
       "Llegan el doble de fotones por segundo ⇒ se arrancan el doble de electrones ⇒ la <b>corriente</b> (fotocorriente) se duplica."])
  ) });

  nuevas.push({ h: "8. Problema PAU 2: De Broglie de un electrón acelerado", html: env(
    ejemplo("Electrones en un microscopio",
      "Un electrón parte del reposo y se acelera con una diferencia de potencial de 150 V. Calcula: a) su velocidad; b) su longitud de onda de De Broglie; c) la longitud de onda de De Broglie de un protón acelerado con la misma tensión; d) la energía de un fotón de la misma longitud de onda que el electrón. (<i>m</i><sub>e</sub> = 9,1·10⁻³¹ kg, <i>m</i><sub>p</sub> = 1,67·10⁻²⁷ kg, <i>e</i> = 1,6·10⁻¹⁹ C, <i>h</i> = 6,63·10⁻³⁴ J·s, <i>c</i> = 3·10⁸ m/s)",
      ["<b>Planteamiento:</b> el trabajo eléctrico se convierte en energía cinética: <i>e·V</i> = ½<i>m</i><i>v</i>².",
       "<b>a)</b> <i>v</i> = √(2·<i>e</i>·<i>V</i>/<i>m</i><sub>e</sub>) = √(2·1,6·10⁻¹⁹·150/9,1·10⁻³¹) = <b>7,26·10⁶ m/s</b> (un 2,4 % de <i>c</i>: cálculo no relativista válido).",
       "<b>b)</b> <i>p</i> = <i>m</i><sub>e</sub>·<i>v</i> = 9,1·10⁻³¹·7,26·10⁶ = 6,61·10⁻²⁴ kg·m/s. <i>λ</i> = <i>h</i>/<i>p</i> = 6,63·10⁻³⁴/6,61·10⁻²⁴ = <b>1,00·10⁻¹⁰ m</b> (0,1 nm, como la distancia entre átomos).",
       "<b>c)</b> Misma energía <i>e·V</i>, pero <i>p</i> = √(2<i>m</i>·<i>eV</i>): <i>λ</i><sub>p</sub> = <i>h</i>/√(2·1,67·10⁻²⁷·1,6·10⁻¹⁹·150) = <b>2,34·10⁻¹² m</b>. Es <i>λ</i><sub>e</sub>·√(<i>m</i><sub>e</sub>/<i>m</i><sub>p</sub>) ≈ 1/43 veces menor.",
       "<b>d)</b> <i>E</i> = <i>h·c</i>/<i>λ</i> = 6,63·10⁻³⁴·3·10⁸/1,003·10⁻¹⁰ = 1,98·10⁻¹⁵ J ≈ <b>12 400 eV</b>, unas 83 veces la del electrón (150 eV).",
       "<b>Interpretación:</b> con solo 150 V, un electrón tiene una λ del tamaño de un átomo y puede difractarse en un cristal; un protón, a la misma energía, la tiene mucho menor porque es mucho más pesado."])
  ) });

  nuevas.push({ h: "9. Problema PAU 3: saltos en el átomo de hidrógeno", html: env(
    ejemplo("Del nivel 4 al 2 y ionización",
      "En el átomo de hidrógeno, <i>E</i><sub><i>n</i></sub> = −13,6/<i>n</i>² eV. Un electrón salta del nivel <i>n</i> = 4 al <i>n</i> = 2. Calcula: a) la energía, frecuencia y longitud de onda del fotón emitido y la región del espectro; b) cuántas líneas distintas pueden emitirse desde <i>n</i> = 4; c) la energía mínima y la longitud de onda máxima de un fotón capaz de ionizar el átomo desde <i>n</i> = 2. (<i>h</i> = 6,63·10⁻³⁴ J·s, <i>c</i> = 3·10⁸ m/s, 1 eV = 1,6·10⁻¹⁹ J)",
      ["<b>Niveles:</b> <i>E</i><sub>4</sub> = −13,6/16 = −0,85 eV; <i>E</i><sub>2</sub> = −13,6/4 = −3,4 eV.",
       "<b>a)</b> |Δ<i>E</i>| = |−3,4 − (−0,85)| = <b>2,55 eV</b> = 2,55·1,6·10⁻¹⁹ = 4,08·10⁻¹⁹ J (se emite porque el electrón baja). <i>f</i> = Δ<i>E</i>/<i>h</i> = 4,08·10⁻¹⁹/6,63·10⁻³⁴ = <b>6,15·10¹⁴ Hz</b>. <i>λ</i> = <i>c</i>/<i>f</i> = <b>487,5 nm</b>: <b>visible</b> (azul-verdosa), línea Hβ de la serie de Balmer.",
       "<b>b)</b> Desde <i>n</i> = 4 se puede bajar a 3, 2 o 1; desde 3 a 2 o 1; desde 2 a 1: 3 + 2 + 1 = <b>6 líneas</b> posibles.",
       "<b>c)</b> Ionizar = llevar el electrón a <i>E</i> = 0: Δ<i>E</i> = 0 − (−3,4) = <b>3,4 eV</b> = 5,44·10⁻¹⁹ J. Es la energía mínima; con más, el sobrante es energía cinética del electrón. <i>λ</i><sub>máx</sub> = <i>h·c</i>/Δ<i>E</i> = 6,63·10⁻³⁴·3·10⁸/5,44·10⁻¹⁹ = <b>366 nm</b> (ultravioleta cercano).",
       "<b>Interpretación:</b> todo fotón de <i>λ</i> mayor de 366 nm no ioniza un átomo de hidrógeno que está en <i>n</i> = 2, por muy intensa que sea la luz: la misma lógica del umbral fotoeléctrico."])
  ) });

  nuevas.push({ h: "10. Problema PAU 4: leer una gráfica Ec–f", html: env(
    ejemplo("Gráfica de un experimento fotoeléctrico",
      "En un experimento con un metal se mide la energía cinética máxima de los electrones emitidos para varias frecuencias y se obtiene una recta que corta el eje de frecuencias en 5,0·10¹⁴ Hz y pasa por el punto (9,0·10¹⁴ Hz; 2,65·10⁻¹⁹ J). Calcula: a) el trabajo de extracción; b) la pendiente de la recta y su significado; c) la energía cinética máxima y el potencial de frenado para luz de 400 nm; d) la longitud de onda umbral. (<i>c</i> = 3·10⁸ m/s, <i>e</i> = 1,6·10⁻¹⁹ C)",
      ["<b>a)</b> La recta corta el eje de frecuencias donde <i>E</i><sub>c</sub> = 0, es decir, en <i>f</i><sub>0</sub> = 5,0·10¹⁴ Hz. Entonces <i>W</i> = <i>h·f</i><sub>0</sub> = 6,63·10⁻³⁴·5,0·10¹⁴ = <b>3,3·10⁻¹⁹ J</b> (2,07 eV).",
       "<b>b)</b> Pendiente = Δ<i>E</i><sub>c</sub>/Δ<i>f</i> = (2,65·10⁻¹⁹ − 0)/(9,0·10¹⁴ − 5,0·10¹⁴) = 2,65·10⁻¹⁹/4,0·10¹⁴ = <b>6,6·10⁻³⁴ J·s</b> ≈ <i>h</i> (la constante de Planck, igual para cualquier metal).",
       "<b>c)</b> <i>f</i> = <i>c</i>/<i>λ</i> = 3·10⁸/(400·10⁻⁹) = 7,5·10¹⁴ Hz &gt; <i>f</i><sub>0</sub>: hay emisión. <i>E</i><sub>c máx</sub> = <i>h</i>(<i>f</i> − <i>f</i><sub>0</sub>) = 6,63·10⁻³⁴·2,5·10¹⁴ = <b>1,66·10⁻¹⁹ J</b>; <i>V</i><sub>0</sub> = 1,66·10⁻¹⁹/1,6·10⁻¹⁹ = <b>1,04 V</b>.",
       "<b>d)</b> <i>λ</i><sub>0</sub> = <i>c</i>/<i>f</i><sub>0</sub> = 3·10⁸/5,0·10¹⁴ = <b>600 nm</b> (luz naranja): con luz más roja que ésta, nada.",
       "<b>Interpretación:</b> la recta fija el metal (<i>f</i><sub>0</sub>, <i>W</i>) y la pendiente es una constante universal. Con otro metal de <i>W</i> mayor, la recta sería paralela pero más a la derecha."])
  ) });

  nuevas.push({ h: "11. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid esta parte aparece como un <b>problema</b> (fotoeléctrico, De Broglie, un salto de Bohr…) o como una <b>cuestión</b> «razone». Recomendaciones:</p>" +
    "<ul><li><b>Escribe la ecuación base y las unidades.</b> «<i>E</i><sub>c máx</sub> = <i>h·f</i> − <i>W</i>». Convierte <i>W</i> de eV a J (×1,6·10⁻¹⁹) <b>antes</b> de operar.</li>" +
    "<li><b>Cuestiones tipo.</b> «Razone por qué no se emiten electrones aunque aumentemos la intensidad»: cada fotón individual debe tener <i>h·f</i> ≥ <i>W</i>; la intensidad solo aumenta el número de fotones, no su energía. «¿Cómo cambia <i>E</i><sub>c</sub> al duplicar <i>f</i>?»: <i>E</i><sub>c</sub> = <i>h·f</i> − <i>W</i> no es proporcional a <i>f</i>; duplicar <i>f</i> más que duplica <i>E</i><sub>c</sub> (cuando hay emisión).</li>" +
    "<li><b>Gráficas:</b> pendiente = <i>h</i>; corte en <i>f</i> = <i>f</i><sub>0</sub>; corte en <i>E</i><sub>c</sub> = −<i>W</i>; para otro metal, recta paralela.</li>" +
    "<li><b>Bohr:</b> calcula los niveles, resta con signo y trabaja con |Δ<i>E</i>|. Di si es emisión o absorción.</li>" +
    "<li><b>De Broglie:</b> <i>p</i> primero (con <i>E</i><sub>c</sub> o con <i>V</i>), luego <i>λ</i> = <i>h</i>/<i>p</i>.</li>" +
    "<li><b>Cifras:</b> 3 cifras significativas y la unidad. Frases de interpretación al final («es visible», «la onda es indetectable»).</li></ul>" +
    "<h5>Lo que pide la Comunidad de Madrid (resumen)</h5>" +
    tabla(["Tema", "Qué debes saber hacer"], [
      ["Fotoeléctrico", "Explicar con fotones; <i>E</i><sub>c</sub> = <i>h·f</i> − <i>W</i>; <i>f</i><sub>0</sub>, <i>λ</i><sub>0</sub>, <i>V</i><sub>0</sub>; leer la gráfica"],
      ["Dualidad", "<i>λ</i> = <i>h</i>/(<i>m·v</i>), electrón acelerado; razonar por qué no se ve en objetos grandes"],
      ["Espectros / Bohr", "Δ<i>E</i> = <i>h·f</i> con <i>E</i><sub><i>n</i></sub> = −13,6/<i>n</i>²; emisión y absorción"],
      ["Incertidumbre", "Δ<i>x</i>·Δ<i>p</i> ≥ <i>h</i>/4π; interpretar"],
      ["Cuerpo negro / Planck", "Idea de cuanto, <i>E</i> = <i>h·f</i>, ley de Wien"]
    ], "q3t") +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis9a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
