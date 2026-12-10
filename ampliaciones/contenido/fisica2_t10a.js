/* ============================================================
   Física II · ampliaciones · Tema 10: Física nuclear
   (parte A: teoría y problemas resueltos. Parte B, fisica2_t10b.js: ficha, actividades, ejercicios, lámina y registro.)
   Widgets nuevos en ampliaciones/lab_fis2_t10.js: f2_curvaBA, f2_ajusta, f2_desint, f2_c14, f2_balance.
   Constantes: c = 3·10⁸ m/s; 1 u = 1,66·10⁻²⁷ kg ≡ 931,5 MeV/c²; 1 MeV = 1,6·10⁻¹³ J; mₚ = 1,00728 u; mₙ = 1,00867 u;
   N_A = 6,02·10²³ mol⁻¹; 1 año = 3,15·10⁷ s; k = 9·10⁹ N·m²/C²; e = 1,6·10⁻¹⁹ C.

   IDEAS QUE MÁS CUESTAN / MÁS CAEN EN LA PAU DE MADRID EN ESTE TEMA, Y QUÉ SE HIZO CON CADA UNA
   1. Notación ᴬ_Z X, isótopos, contar protones y neutrones → sección 1.
   2. Defecto de masa y energía de enlace; pasar de u a MeV (1 u = 931,5 MeV) y a julios → sección 1 + problema 1.
   3. Energía de enlace POR NUCLEÓN y por qué es la que mide la estabilidad (curva B/A, máximo en la zona Fe–Ni) → sección 1 + f2_curvaBA.
   4. Por qué la curva B/A explica la fisión y la fusión → secciones 1 y 5 + f2_curvaBA + f2_balance.
   5. Ajustar desintegraciones α, β⁻, β⁺, γ (conservar A y Z) y series radiactivas → sección 2 + f2_ajusta.
   6. N = N₀·e^(−λt), T½ = ln2/λ, vida media, actividad A = λ·N en Bq, y no mezclar unidades (años/s) → secciones 3 y 4 + f2_desint + problema 2.
   7. Datación por carbono-14 (despejar el tiempo con logaritmos o con periodos) → sección 4 + f2_c14 + problema 3.
   8. Balance energético de una fisión o fusión y energía por masa de combustible → sección 5 + f2_balance + problema 4.
   9. Aplicaciones y riesgos (medicina, centrales, residuos, protección) → sección 6.
   10. Cuestiones «razone»: por qué la masa del núcleo es menor que la de sus partes, por qué T½ no depende de la cantidad → sección 11.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "fisica2/t10/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  B.parte = B.parte || {};
  var secciones = {};

  // ---------------------------------------------------------------- 1. Estructura y estabilidad
  secciones[0] = env(
    "<h5>Las constantes de este tema (las que dan los exámenes de Madrid)</h5>" +
    tabla(["Magnitud", "Valor"], [
      ["Velocidad de la luz, <i>c</i>", "3·10<sup>8</sup> m/s"],
      ["Unidad de masa atómica, 1 u", "1,66·10<sup>−27</sup> kg, equivalente a <b>931,5 MeV/<i>c</i>²</b>"],
      ["Masa del protón, <i>m</i><sub>p</sub>", "1,00728 u"],
      ["Masa del neutrón, <i>m</i><sub>n</sub>", "1,00867 u"],
      ["Electronvoltio y megaelectronvoltio", "1 eV = 1,6·10<sup>−19</sup> J; 1 MeV = 1,6·10<sup>−13</sup> J"],
      ["Número de Avogadro, <i>N</i><sub>A</sub>", "6,02·10<sup>23</sup> mol<sup>−1</sup>"],
      ["Un año", "3,15·10<sup>7</sup> s"]
    ], "q3t") +
    "<p>Todos los ejemplos y ejercicios usan estos valores. Ojo con un detalle: si conviertes 1 u a MeV con <i>c</i> = 3·10<sup>8</sup> y 1 u = 1,66·10<sup>−27</sup> kg te sale 933,8 MeV, y con los valores exactos, 931,5 MeV. La diferencia es de un 0,25 %: está dentro de la tolerancia de la corrección y de lo que admiten los exámenes. En este tema <b>usa 931,5 MeV por u</b> siempre que puedas, que es más corto y más exacto.</p>" +
    "<h5>Cómo se escribe un núcleo: A, Z, N e isótopos</h5>" +
    "<p>Un núcleo se describe con tres números. <b>Z</b>, el número atómico, es el número de protones (y decide qué elemento es). <b>N</b> es el número de neutrones. <b>A = Z + N</b>, el número másico, cuenta todos los nucleones (protones más neutrones). Se escribe así:</p>" +
    "<div class='formula-wrap'><div class='formula'>ᴬ<sub>Z</sub>X &nbsp;&nbsp; por ejemplo &nbsp;&nbsp; ¹⁴₆C: &nbsp; Z = 6, A = 14, N = 14 − 6 = 8</div></div>" +
    "<p>El símbolo y el Z dicen lo mismo (si es C, Z = 6), así que a veces se escribe solo «carbono-14» o «C-14». Los <b>isótopos</b> son núcleos del mismo elemento (mismo Z) con distinto número de neutrones, y por tanto distinto A. El carbono-12 (6 protones y 6 neutrones) y el carbono-14 (6 y 8) son isótopos: químicamente se comportan igual, porque tienen los mismos electrones, pero el núcleo del C-14 es inestable. El hidrógeno tiene tres: protio (¹₁H, 1 protón), deuterio (²₁H, con 1 neutrón) y tritio (³₁H, con 2 neutrones), este último radiactivo.</p>" +
    ojo("La masa que sale en la tabla periódica es una media de los isótopos naturales, ponderada por su abundancia (por eso el cloro pesa 35,45 u, y no 35 o 37). La masa de un núcleo concreto se mide en u y casi coincide con su número másico A, pero no es exactamente A: esa diferencia es el tema de más abajo.") +
    "<h5>Tamaño y densidad: un núcleo es diminuto y densísimo</h5>" +
    "<p>El radio de un núcleo crece con la raíz cúbica del número de nucleones: <i>R</i> ≈ 1,2·10<sup>−15</sup>·<i>A</i><sup>1/3</sup> m (el femtómetro, 1 fm = 10<sup>−15</sup> m, se llama también «fermi»). El núcleo de uranio-235 mide unos 7,4 fm de radio, unas 10<sup>4</sup> veces menos que el átomo. Como el volumen es proporcional a <i>A</i> y la masa también, <b>todos los núcleos tienen casi la misma densidad</b>: ≈ 2·10<sup>17</sup> kg/m³. Una cucharadita de materia nuclear pesaría unos mil millones de toneladas.</p>" +
    "<h5>Por qué el núcleo no estalla: la fuerza nuclear fuerte</h5>" +
    "<p>Dos protones a 1 fm de distancia se repelen con una fuerza eléctrica <i>F</i> = <i>k</i>·<i>e</i>²/<i>r</i>² = 9·10<sup>9</sup>·(1,6·10<sup>−19</sup>)²/(10<sup>−15</sup>)² ≈ 230 N: ¡la fuerza de levantar un saco de 23 kg, aplicada a una partícula de 10<sup>−27</sup> kg! Si solo existiera la fuerza eléctrica, los núcleos se desharían al instante. Los mantiene unidos la <b>interacción nuclear fuerte</b>, que:</p>" +
    "<ul><li>es <b>atractiva</b> y mucho más intensa que la eléctrica a distancias de 1–2 fm;</li>" +
    "<li>tiene <b>corto alcance</b> (unos 2–3 fm): casi no se nota más allá, así que cada nucleón solo «agarra» a sus vecinos más cercanos;</li>" +
    "<li>actúa igual entre dos protones, dos neutrones o un protón y un neutrón (no depende de la carga);</li>" +
    "<li>no se nota en la vida diaria precisamente porque no sale del núcleo.</li></ul>" +
    "<p>La repulsión eléctrica, en cambio, es de largo alcance: cada protón repele a <i>todos</i> los demás. Por eso, al crecer el núcleo, la repulsión se acumula más deprisa que la atracción y hacen falta <b>más neutrones que protones</b> para diluirla (los neutrones atraen sin repeler). En los núcleos ligeros <i>N</i> ≈ <i>Z</i> (el ¹²₆C, el ¹⁶₈O); en los pesados <i>N</i> es bastante mayor (el ²⁰⁸₈₂Pb tiene 126 neutrones y 82 protones). Por encima de <i>Z</i> = 83 (bismuto) ningún núcleo es estable: todos los elementos más pesados son radiactivos.</p>" +
    "<h5>Defecto de masa: el núcleo pesa menos que sus piezas</h5>" +
    "<p>Si pesas por separado los protones y neutrones de un núcleo y los sumas, sale <b>más</b> que la masa del núcleo ya formado. Esa diferencia es el <b>defecto de masa</b>:</p>" +
    "<div class='formula-wrap'><div class='formula'>Δ<i>m</i> = <i>Z</i>·<i>m</i><sub>p</sub> + <i>N</i>·<i>m</i><sub>n</sub> − <i>m</i><sub>núcleo</sub></div></div>" +
    "<p>La masa «desaparecida» se fue en forma de energía al formarse el núcleo (como la energía que se desprende al unirse dos imanes), de acuerdo con la equivalencia masa-energía de Einstein (Tema 8): <b><i>E</i> = Δ<i>m</i>·<i>c</i>²</b>. Esa energía es la <b>energía de enlace</b> <i>B</i>: la que habría que <i>aportar</i> para separar el núcleo en todos sus nucleones sueltos. Con la equivalencia 1 u = 931,5 MeV/<i>c</i>²:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>B</i> (MeV) = Δ<i>m</i> (u) · 931,5 &nbsp;&nbsp;&nbsp;&nbsp; <i>B</i>/<i>A</i> = energía de enlace por nucleón</div></div>" +
    ojo("Cuidado con el tipo de masa que te dan. Si te dan la masa del <b>núcleo</b>, usa m<sub>p</sub> y m<sub>n</sub>. Si te dan la masa del <b>átomo neutro</b>, usa la masa del átomo de hidrógeno (1,007825 u, que ya incluye su electrón) en lugar de m<sub>p</sub>, para que los electrones se compensen. En los problemas de Madrid el enunciado casi siempre dice cuál es.") +
    ejemplo("Helio-4",
      "El núcleo de ⁴₂He tiene una masa de 4,0015 u. Calcula su defecto de masa, su energía de enlace y la energía de enlace por nucleón.",
      ["<b>Piezas:</b> 2 protones y 2 neutrones. <i>Z·m</i><sub>p</sub> + <i>N·m</i><sub>n</sub> = 2·1,00728 + 2·1,00867 = 4,0319 u.",
       "<b>Defecto de masa:</b> Δ<i>m</i> = 4,0319 − 4,0015 = <b>0,0304 u</b>.",
       "<b>Energía:</b> <i>B</i> = 0,0304·931,5 = <b>28,3 MeV</b>.",
       "<b>Por nucleón:</b> <i>B</i>/<i>A</i> = 28,3/4 = <b>7,08 MeV/nucleón</b>.",
       "<b>Interpretación:</b> para arrancar los cuatro nucleones del helio hay que dar 28,3 MeV; es muchísimo más que los eV de un enlace químico (un millón de veces mayor)."]) +
    "<h5>La energía por nucleón decide la estabilidad: la curva <i>B</i>/<i>A</i></h5>" +
    "<p>La energía de enlace total no sirve para comparar núcleos de distinto tamaño (el uranio tiene más nucleones y, por tanto, más <i>B</i> total que el hierro). Lo que mide lo «apretado» que está un núcleo es la <b>energía de enlace por nucleón, <i>B</i>/<i>A</i></b>: cuanto mayor, más energía hay que dar por cada nucleón para arrancarlo y más estable es el núcleo. Dibujada frente a <i>A</i>, tiene una forma que lo explica casi todo:</p>" +
    tabla(["Núcleo", "<i>B</i>/<i>A</i> (MeV/nucleón)", "Comentario"], [
      ["²₁H (deuterio)", "1,11", "apenas ligado"],
      ["⁴₂He", "7,07", "muy ligado para su tamaño (por eso la partícula α es tan estable)"],
      ["¹²₆C", "7,68", ""],
      ["⁵⁶₂₆Fe", "8,79", "en la cima: de los más estables (el ⁶²Ni llega a 8,795)"],
      ["²³⁸₉₂U", "7,57", "menos ligado que el hierro"]
    ], "q3t") +
    "<ul><li><b>Sube deprisa</b> hasta <i>A</i> ≈ 56 (hierro y níquel): al añadir nucleones cada uno tiene más vecinos que lo sujeten.</li>" +
    "<li><b>Después baja despacio</b>: la repulsión eléctrica de tantos protones empieza a ganar, y el uranio está menos ligado que el hierro.</li>" +
    "<li>El máximo (≈ 8,8 MeV por nucleón) está en la zona del hierro: ningún núcleo puede ganar más ligándose.</li></ul>" +
    "<p><b>La idea clave:</b> la naturaleza «tiende» hacia mayor <i>B</i>/<i>A</i>, y la diferencia se libera como energía. A la izquierda de la cima, <b>unir núcleos ligeros</b> (fusión) sube <i>B</i>/<i>A</i>; a la derecha, <b>partir núcleos pesados</b> (fisión) también la sube. En ambos casos el producto está más ligado que el material de partida y se libera la diferencia. Lo ves en el simulador: elige el helio, el hierro y el uranio.</p>" +
    w("f2_curvaBA") +
    ojo("«Energía de enlace» no es energía almacenada que se pueda sacar rompiendo el núcleo en nucleones: romperlo cuesta energía (la B). Lo que se libera en la fisión es la <i>diferencia</i> de B entre los productos y el núcleo de partida. Y no confundas B/A (por nucleón, mide estabilidad) con B (total)."));

  // ---------------------------------------------------------------- 2. Radiactividad
  secciones[1] = env(
    "<h5>Por qué se desintegra un núcleo</h5>" +
    "<p>Un núcleo es inestable cuando puede pasar a otro con menos energía (más ligado), ya sea porque es demasiado grande (los pesados, <i>Z</i> &gt; 83), porque tiene demasiados neutrones o demasiados protones para su tamaño, o porque está en un estado excitado. El proceso es espontáneo: no depende de la temperatura, de la presión ni de si el átomo está en una molécula. Lo descubrió <b>Becquerel en 1896</b> con sales de uranio, y lo estudiaron <b>Marie y Pierre Curie</b> (polonio y radio, 1898); Rutherford distinguió después la radiación α y la β por su comportamiento en un campo magnético.</p>" +
    "<h5>Lo que siempre se conserva</h5>" +
    "<p>En cualquier reacción o desintegración nuclear se conservan: <b>(1) el número másico A</b> (el total de nucleones), <b>(2) la carga eléctrica</b> (el total de Z, contando el electrón como −1 y el positrón como +1), <b>(3) la energía total</b> (incluida la masa, <i>E</i> = <i>mc</i>²) y <b>(4) el momento lineal</b>. Las dos primeras son las que usas para <b>ajustar</b> una ecuación: lo que hay a la izquierda arriba (A) y abajo (Z) debe sumar lo mismo a la derecha.</p>" +
    "<h5>Los tipos de desintegración con su ecuación</h5>" +
    tabla(["Tipo", "Qué se emite", "Cambio en el núcleo", "Ecuación general"], [
      ["<b>α</b>", "núcleo de helio ⁴₂He", "A baja 4, Z baja 2", "ᴬ<sub>Z</sub>X → ᴬ⁻⁴<sub>Z−2</sub>Y + ⁴₂He"],
      ["<b>β⁻</b>", "electrón e⁻ y antineutrino ν̄", "A igual, Z sube 1", "ᴬ<sub>Z</sub>X → ᴬ<sub>Z+1</sub>Y + ⁰₋₁e + ν̄"],
      ["<b>β⁺</b>", "positrón e⁺ y neutrino ν", "A igual, Z baja 1", "ᴬ<sub>Z</sub>X → ᴬ<sub>Z−1</sub>Y + ⁰₊₁e + ν"],
      ["<b>γ</b>", "fotón de muy alta energía", "A y Z iguales; baja la energía", "ᴬ<sub>Z</sub>X* → ᴬ<sub>Z</sub>X + γ"]
    ], "q3t") +
    "<ul><li><b>α:</b> sobre todo en núcleos muy pesados (uranio, radio, radón). Sale el paquete más estable posible, el helio-4. Ej.: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.</li>" +
    "<li><b>β⁻:</b> núcleos con exceso de neutrones. <i>Dentro</i> del núcleo un neutrón se transforma en protón: n → p + e⁻ + ν̄. El electrón no estaba antes dentro: se crea en el momento de la desintegración. Ej.: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e + ν̄.</li>" +
    "<li><b>β⁺:</b> núcleos con exceso de protones: p → n + e⁺ + ν. El positrón es la antipartícula del electrón (misma masa, carga +). Ej.: ²²₁₁Na → ²²₁₀Ne + ⁰₊₁e + ν. Al encontrar un electrón, el positrón se aniquila y emite dos fotones γ de 0,511 MeV: es lo que detecta una PET en un hospital.</li>" +
    "<li><b>γ:</b> casi siempre acompaña a una α o una β, porque el núcleo hijo queda excitado (se escribe con asterisco, ᴬ<sub>Z</sub>X*) y se relaja emitiendo un fotón. Es radiación electromagnética (Tema 7), de frecuencia altísima (E = h·f, Tema 9).</li></ul>" +
    "<p><b>¿Por qué el antineutrino?</b> En la β⁻ el electrón sale con energías distintas en cada desintegración, aunque el núcleo sea siempre el mismo. Para que se conservaran la energía y el momento, Pauli propuso en 1930 una tercera partícula neutra y casi sin masa, el neutrino (detectado en 1956). En los problemas de Madrid basta escribir ν̄ o ν en la ecuación sin más, y se ignoran para ajustar A y Z (tienen A = 0 y carga 0).</p>" +
    w("f2_ajusta") +
    ejemplo("Ajustar una desintegración α",
      "El uranio-238 se desintegra emitiendo una partícula α. Escribe la ecuación y di cuál es el núcleo hijo.",
      ["Padre: ²³⁸₉₂U. Partícula α: ⁴₂He. Hijo: ᴬ<sub>Z</sub>Y.",
       "<b>Conserva A:</b> 238 = <i>A</i> + 4 ⇒ <i>A</i> = 234. <b>Conserva Z:</b> 92 = <i>Z</i> + 2 ⇒ <i>Z</i> = 90.",
       "El elemento con Z = 90 es el torio (Th): <b>²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He</b>."]) +
    ejemplo("Ajustar una β⁻ y una β⁺",
      "a) El carbono-14 emite una partícula β⁻. b) El sodio-22 emite una β⁺. Escribe ambas ecuaciones.",
      ["<b>a)</b> ¹⁴₆C → ᴬ<sub>Z</sub>Y + ⁰₋₁e + ν̄. A: 14 = A + 0 ⇒ A = 14. Carga: 6 = Z + (−1) ⇒ Z = 7 (nitrógeno): <b>¹⁴₆C → ¹⁴₇N + ⁰₋₁e + ν̄</b>.",
       "<b>b)</b> ²²₁₁Na → ᴬ<sub>Z</sub>Y + ⁰₊₁e + ν. A = 22; carga: 11 = Z + 1 ⇒ Z = 10 (neón): <b>²²₁₁Na → ²²₁₀Ne + ⁰₊₁e + ν</b>.",
       "Truco: en la β⁻ el electrón «tiene carga −1», así que el hijo tiene un protón <i>más</i>; en la β⁺ tiene uno <i>menos</i>."]) +
    "<h5>Penetración y peligro de cada radiación</h5>" +
    tabla(["Radiación", "Qué es", "La detiene", "Peligro principal"], [
      ["α", "núcleos de He (+2e, pesados)", "una hoja de papel o la piel", "muy ionizante pero poco penetrante: peligrosa si se inhala o ingiere"],
      ["β⁻, β⁺", "electrones o positrones", "unos milímetros de aluminio", "quemaduras en la piel; penetra algo en el cuerpo"],
      ["γ", "fotones (sin masa ni carga)", "varios centímetros de plomo o metros de hormigón", "muy penetrante: atraviesa el cuerpo"]
    ], "q3t") +
    "<p>Cuanto más carga y masa tiene una radiación, más ioniza (arranca electrones a los átomos que atraviesa) pero antes se frena. Una α no atraviesa la piel; un γ casi todo. Son <b>radiaciones ionizantes</b>: pueden dañar las moléculas de las células (el ADN), lo que explica tanto su uso contra tumores como su riesgo.</p>" +
    "<h5>Series radiactivas</h5>" +
    "<p>El núcleo hijo a veces también es inestable y se desintegra de nuevo, y así sucesivamente hasta llegar a uno estable. El uranio-238 acaba en plomo-206 tras 8 desintegraciones α y 6 β⁻ (comprobación: 238 − 8·4 = 206; carga: 92 − 8·2 + 6 = 82, que es el plomo). Esa cadena incluye el radio y el radón, y es la razón de que el radón (un gas) salga del suelo de zonas graníticas y haya que ventilar los sótanos.</p>");

  // ---------------------------------------------------------------- 3. Ley de desintegración
  secciones[2] = env(
    "<h5>Cada núcleo es una lotería, y la muestra es una ley</h5>" +
    "<p>Imagina un dado con una cara pintada de rojo que lanzas a cada segundo: no puedes saber cuándo saldrá el rojo, pero sí cuántos dados de un millón lo habrán sacado al cabo de un minuto. Un núcleo inestable es parecido: tiene una <b>probabilidad λ por unidad de tiempo</b> de desintegrarse, no importa lo viejo que sea (no «envejece»: un núcleo que lleva mil años sin desintegrarse tiene la misma probabilidad de hacerlo mañana que uno recién formado). Con 10<sup>20</sup> núcleos, el azar se promedia y la evolución de la muestra es exacta.</p>" +
    "<p>En un instante dt se desintegra una fracción λ·dt de los núcleos que quedan: d<i>N</i> = −λ·<i>N</i>·d<i>t</i>. La solución de esta ecuación (Matemáticas II, ecuaciones diferenciales de variables separadas) es la ley exponencial:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>N</i>(<i>t</i>) = <i>N</i><sub>0</sub>·e<sup>−λ<i>t</i></sup></div></div>" +
    "<p><i>λ</i> es la <b>constante de desintegración</b> (unidad: s⁻¹, año⁻¹…). Cuanto mayor es, más deprisa se desintegra el isótopo. Su inversa es la <b>vida media</b>, <i>τ</i> = 1/<i>λ</i>: el tiempo para que quede 1/e ≈ 37 % de la muestra (y también la media de lo que vive cada núcleo).</p>" +
    "<h5>Actividad: cuántas desintegraciones por segundo</h5>" +
    "<p>La <b>actividad</b> de una muestra es el número de desintegraciones por segundo: <i>A</i> = −d<i>N</i>/d<i>t</i> = <b>λ·<i>N</i></b>. Como <i>N</i> baja exponencialmente, la actividad también:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>A</i> = λ·<i>N</i> = <i>A</i><sub>0</sub>·e<sup>−λ<i>t</i></sup></div></div>" +
    "<p>Se mide en <b>becquerelios (Bq)</b>: 1 Bq = 1 desintegración por segundo. Una unidad antigua pero que aún sale es el <b>curio</b>: 1 Ci = 3,7·10<sup>10</sup> Bq (la actividad aproximada de 1 g de radio-226). Con un contador Geiger no se mide <i>N</i>, sino la actividad; de ella se deduce <i>N</i> si se conoce λ.</p>" +
    ejemplo("Pasar de N a la actividad",
      "Una muestra de yodo-131 tiene λ = 1,0·10⁻⁶ s⁻¹ y contiene 3·10¹⁵ núcleos. ¿Qué actividad tiene y cuántos núcleos quedan al cabo de 5 días?",
      ["<b>Actividad:</b> <i>A</i> = λ·<i>N</i> = 1,0·10⁻⁶·3·10¹⁵ = <b>3·10⁹ Bq</b>.",
       "<b>5 días en segundos:</b> <i>t</i> = 5·86 400 = 4,32·10⁵ s. λ·<i>t</i> = 0,432.",
       "<i>N</i> = 3·10¹⁵·e<sup>−0,432</sup> = 3·10¹⁵·0,649 = <b>1,95·10¹⁵ núcleos</b> (queda un 65 %).",
       "<b>Interpretación:</b> el yodo-131 pierde un tercio de sus núcleos en 5 días: por eso en medicina nuclear se usa y deja de ser radiactivo en semanas."]) +
    w("f2_desint") +
    ojo("La unidad del tiempo en λ·t debe ser la misma que la de λ: si λ está en s⁻¹, t en segundos; si está en año⁻¹, t en años. El exponente λ·t no tiene unidades. Y la actividad en Bq exige λ en s⁻¹ (por eso 1 año = 3,15·10⁷ s)."));

  // ---------------------------------------------------------------- 4. Periodo, datación
  secciones[3] = env(
    "<h5>Periodo de semidesintegración, vida media y la ley en forma «de mitades»</h5>" +
    "<p>Si llamamos <i>T</i><sub>½</sub> al tiempo que tarda en quedar la mitad, cuando <i>t</i> = <i>T</i><sub>½</sub> se cumple <i>N</i> = <i>N</i><sub>0</sub>/2 = <i>N</i><sub>0</sub>e<sup>−λ<i>T</i>½</sup>. Tomando logaritmos neperianos: ln 2 = λ·<i>T</i><sub>½</sub>. Las relaciones que hay que saber de memoria son:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>T</i><sub>½</sub> = ln 2/λ = 0,693/λ &nbsp;&nbsp;&nbsp; <i>τ</i> = 1/λ = <i>T</i><sub>½</sub>/ln 2 = 1,44·<i>T</i><sub>½</sub> &nbsp;&nbsp;&nbsp; <i>N</i> = <i>N</i><sub>0</sub>·(½)<sup><i>t</i>/<i>T</i>½</sup></div></div>" +
    "<p>La última forma es la más cómoda cuando el tiempo es un número entero de periodos: tras 1 periodo queda ½, tras 2 queda ¼, tras 3 queda ⅛, tras 10 queda 1/1024 ≈ 0,1 %. Cuando no lo es, usa la exponencial o despeja con logaritmos: <i>t</i> = (<i>T</i><sub>½</sub>/ln 2)·ln(<i>N</i><sub>0</sub>/<i>N</i>) = <i>T</i><sub>½</sub>·log<sub>2</sub>(<i>N</i><sub>0</sub>/<i>N</i>). <b>Lo mismo vale para la actividad:</b> <i>A</i> = <i>A</i><sub>0</sub>·(½)<sup><i>t</i>/<i>T</i>½</sup>.</p>" +
    "<p>El periodo es una característica del isótopo, <b>independiente de la cantidad de muestra</b> (con 10<sup>10</sup> núcleos o con 10<sup>20</sup>, la mitad desaparece en el mismo tiempo), de la temperatura y de la química. Y es muy variable:</p>" +
    tabla(["Isótopo", "Periodo <i>T</i><sub>½</sub>", "Dónde sale"], [
      ["Polonio-214", "164 µs", "serie del uranio, casi instantáneo"],
      ["Yodo-131", "8,02 días", "tiroides, medicina nuclear; accidentes"],
      ["Cobalto-60", "5,27 años", "radioterapia, esterilización"],
      ["Carbono-14", "5730 años", "datación de restos orgánicos"],
      ["Radio-226", "1600 años", "pinturas luminosas antiguas, serie del uranio"],
      ["Plutonio-239", "24 000 años", "residuos de centrales"],
      ["Uranio-238", "4,47·10⁹ años", "similar a la edad de la Tierra (4,5·10⁹ años)"]
    ], "q3t") +
    ejemplo("Del periodo a la constante y a la vida media",
      "El cobalto-60 tiene un periodo de semidesintegración de 5,27 años. Calcula λ en s⁻¹, la vida media y el tiempo para que su actividad baje a la décima parte.",
      ["<b>Periodo en segundos:</b> <i>T</i><sub>½</sub> = 5,27·3,15·10⁷ = 1,66·10⁸ s.",
       "<b>λ</b> = ln 2/<i>T</i><sub>½</sub> = 0,693/1,66·10⁸ = <b>4,18·10⁻⁹ s⁻¹</b>.",
       "<b>Vida media:</b> <i>τ</i> = 5,27/0,693 = <b>7,60 años</b>.",
       "<b>A/A₀ = 1/10:</b> 2<sup>−<i>t</i>/<i>T</i></sup> = 0,1 ⇒ <i>t</i> = <i>T</i>·log₂10 = 5,27·3,32 = <b>17,5 años</b>."]) +
    "<h5>Datación por carbono-14</h5>" +
    "<p>La radiación cósmica produce continuamente C-14 en la atmósfera (a partir del nitrógeno). Ese C-14 se oxida a CO₂ y entra en las plantas (por fotosíntesis) y en los animales que se las comen. Mientras un ser vive, la proporción de C-14 respecto al carbono total se mantiene (≈ 1,2·10<sup>−12</sup> átomos de C-14 por cada átomo de C, unos 0,23 Bq por gramo de carbono). <b>Al morir deja de incorporarlo</b>, y el que tiene empieza a decaer con <i>T</i><sub>½</sub> = 5730 años. Midiendo qué fracción queda se calcula el tiempo transcurrido:</p>" +
    "<div class='formula-wrap'><div class='formula'><i>t</i> = (<i>T</i><sub>½</sub>/ln 2)·ln(<i>N</i><sub>0</sub>/<i>N</i>) = (<i>T</i><sub>½</sub>/ln 2)·ln(<i>A</i><sub>0</sub>/<i>A</i>)</div></div>" +
    "<p>Funciona para restos orgánicos (madera, hueso, tela, carbón de una hoguera) de hasta unos 50 000 años; más allá queda tan poco C-14 que no se puede medir. Se supone que la proporción en la atmósfera era la misma en la época (se corrige con anillos de árboles). Para rocas muy antiguas se usan isótopos con periodos largos: uranio-238 → plomo-206, potasio-40 → argón-40.</p>" +
    w("f2_c14") +
    ojo("Si te dan «el 25 % de la actividad» (o de los núcleos), son 2 periodos exactos: 2<sup>2</sup> = 4. Con un 30 % no sale un número entero y hay que usar logaritmos: <i>t</i> = <i>T</i><sub>½</sub>·log₂(1/0,3) = 1,74·<i>T</i><sub>½</sub>. Siempre debe cumplirse: menos fracción ⇒ más tiempo, y fracción entre 0 y 1."));

  // ---------------------------------------------------------------- nuevas
  var nuevas = [];

  nuevas.push({ h: "5. Fisión y fusión: el balance de energía", html: env(
    "<h5>Reacciones nucleares y cómo se ajustan</h5>" +
    "<p>Una <b>reacción nuclear</b> es un proceso en el que los núcleos cambian por choque con otra partícula (en vez de desintegrarse solos). Se ajusta igual: conserva A y la carga Z a ambos lados. Ejemplo: ¹⁴₇N + ⁴₂He → ¹⁷₈O + ¹₁H (Rutherford, 1919, la primera transmutación artificial: 14 + 4 = 17 + 1 y 7 + 2 = 8 + 1).</p>" +
    "<h5>El balance de masa y energía (la parte que siempre se pregunta)</h5>" +
    "<p>Sumas las masas de los reactivos, sumas las de los productos y restas: <b>Δ<i>m</i> = <i>m</i>(reactivos) − <i>m</i>(productos)</b>. Si Δ<i>m</i> &gt; 0 se libera energía (la reacción es <i>exotérmica</i>): <b><i>Q</i> = Δ<i>m</i>·931,5 MeV</b> (con Δ<i>m</i> en u). Si Δ<i>m</i> &lt; 0 hay que aportarla. Si te dan masas de átomos neutros, el número de electrones se compensa solo; si te dan masas de núcleos, ajusta también la carga.</p>" +
    "<h5>Fisión: partir un núcleo pesado</h5>" +
    "<p>Un neutrón lento (térmico) es capturado por el uranio-235, que se vuelve inestable y se rompe en dos núcleos medianos más 2 o 3 neutrones libres: <b>²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energía</b>. Los productos están más cerca de la cima de la curva B/A (≈ 8,5 MeV por nucleón frente a 7,6 del uranio); la diferencia, ≈ 0,9 MeV por cada uno de los 235 nucleones, suma unos <b>170–200 MeV por fisión</b>. (El valor de 200 MeV es el que suele dar Madrid como dato.) La mayor parte sale como energía cinética de los fragmentos, que se calienta y a partir de ahí se produce vapor.</p>" +
    "<p><b>Reacción en cadena.</b> Cada fisión libera 2 o 3 neutrones que pueden provocar otras fisiones. Si en promedio más de un neutrón de cada fisión produce otra, la cadena crece exponencialmente (bomba); si se mantiene exactamente en 1, es estable (<b>reactor</b>). En una central: <b>combustible</b> (uranio enriquecido), <b>moderador</b> (agua; frena los neutrones para que el uranio-235 los capture), <b>barras de control</b> (cadmio o boro, que absorben neutrones y regulan la potencia), <b>refrigerante</b> (extrae el calor para mover turbinas) y un <b>blindaje</b> con contención.</p>" +
    "<h5>Fusión: unir núcleos ligeros</h5>" +
    "<p>Dos núcleos ligeros se unen en uno mayor, p. ej. <b>²₁H + ³₁H → ⁴₂He + ¹₀n</b> (deuterio + tritio) con unos 17,5 MeV. En las estrellas, el Sol funde hidrógeno en helio (4 ¹₁H → ⁴₂He + 2 e⁺ + 2 ν, unos 26,7 MeV por helio formado) y convierte unos 4·10<sup>9</sup> kg de masa en energía <i>cada segundo</i> (<i>P</i> = Δ<i>m</i>·<i>c</i>²/<i>t</i> ⇒ 3,8·10<sup>26</sup> W/9·10<sup>16</sup> = 4,2·10<sup>9</sup> kg/s). El problema es la <b>barrera de Coulomb</b>: los dos núcleos son positivos y se repelen; para acercarse a 1 fm hace falta una energía cinética enorme, o sea, <b>temperaturas de decenas o cientos de millones de kelvin</b>, donde la materia es un plasma. En la Tierra se investiga confinarlo con campos magnéticos (tokamak, como ITER) o con láser (confinamiento inercial).</p>" +
    tabla(["", "Fisión", "Fusión"], [
      ["Qué ocurre", "un núcleo pesado se parte en dos medianos", "dos ligeros se unen en uno mayor"],
      ["Material", "U-235, Pu-239", "deuterio, tritio (hidrógeno)"],
      ["Energía por reacción", "≈ 170–200 MeV", "≈ 17,5 MeV (D+T)"],
      ["Energía por kg de combustible", "≈ 7·10¹³ J/kg", "≈ 3,4·10¹⁴ J/kg (D+T)"],
      ["Dificultad", "controlar la cadena y los residuos", "alcanzar y mantener 10⁸ K"],
      ["Residuos", "radiactivos, de vida larga", "pocos y de vida corta (el reactor se activa)"],
      ["Dónde existe", "centrales y bombas atómicas", "estrellas; en la Tierra, solo experimental y bomba H"]
    ], "q3t") +
    w("f2_balance") +
    ojo("Por <b>reacción</b>, la fisión da mucha más energía que la fusión (≈ 200 contra 17,5 MeV), pero por <b>kilogramo</b> la fusión gana, porque sus núcleos pesan mucho menos y hay muchos más por kilo. Si en un problema te piden «energía por gramo», cuenta los núcleos con N<sub>A</sub>: <i>N</i> = (masa/masa molar)·6,02·10²³.")) });

  nuevas.push({ h: "6. Aplicaciones y riesgos", html: env(
    "<h5>Para qué sirve la radiactividad</h5>" +
    "<ul><li><b>Datación:</b> carbono-14 en restos orgánicos de hasta ≈ 50 000 años; uranio-plomo y potasio-argón en rocas y en la edad de la Tierra (≈ 4,5·10<sup>9</sup> años).</li>" +
    "<li><b>Medicina:</b> el <b>yodo-131</b> se acumula en la tiroides (diagnóstico y tratamiento); el <b>tecnecio-99m</b> (<i>T</i><sub>½</sub> = 6 h, γ) es el trazador más usado en gammagrafía; el <b>cobalto-60</b> (γ) y los aceleradores se usan en radioterapia; la <b>PET</b> usa un emisor β⁺ (flúor-18 en una molécula de glucosa) y detecta los dos fotones γ de 0,511 MeV de la aniquilación positrón-electrón (<i>m</i><sub>e</sub>·<i>c</i>² = 0,511 MeV).</li>" +
    "<li><b>Industria y alimentación:</b> radiografía de soldaduras y tuberías con γ, trazadores para localizar fugas, esterilización de material médico y alimentos, detectores de humo (americio-241, un emisor α).</li>" +
    "<li><b>Energía:</b> las centrales de fisión producen una fracción importante de la electricidad sin emitir CO₂ en funcionamiento; las naves y satélites lejanos usan baterías de plutonio-238 que dan calor por su desintegración α.</li></ul>" +
    "<h5>Riesgos y protección</h5>" +
    "<p>La radiación ionizante puede dañar el ADN. El efecto depende de la <b>dosis absorbida</b> (J/kg = gray, Gy) y del tipo de radiación; la <b>dosis equivalente</b> (en sievert, Sv) tiene en cuenta que la α daña más que la γ para la misma energía absorbida. El fondo natural (radón, suelo, rayos cósmicos, alimentos) supone del orden de 2–3 mSv al año por persona; una radiografía de tórax, una fracción de mSv; dosis de varios sievert de golpe son mortales. Las tres reglas de protección son: <b>poco tiempo</b>, <b>distancia</b> (la intensidad de una fuente puntual baja con 1/<i>r</i>²) y <b>blindaje</b> (plomo, hormigón, agua).</p>" +
    "<p><b>Residuos.</b> Los de baja actividad se almacenan hasta que decaen (decenas de años). Los de alta actividad contienen isótopos de vida larga (plutonio-239, 24 000 años) y necesitan almacenamiento geológico durante miles de años: es el gran problema social de la fisión. <b>Accidentes</b> graves como Chernóbil (1986) y Fukushima (2011) marcan el debate. La energía de fusión, de funcionar, tendría residuos de vida mucho más corta, pero aún no se ha conseguido un reactor que genere más energía eléctrica de la que consume.</p>" +
    ojo("Radiactividad no es lo mismo que contaminación radiactiva: una persona irradiada con rayos γ no se vuelve radiactiva; sí lo es quien ingiere o se pega a la piel un material radiactivo y lo lleva consigo.")) });

  nuevas.push({ h: "7. Problema PAU 1: energía de enlace del hierro y del uranio", html: env(
    ejemplo("Energía de enlace por nucleón",
      "Las masas de los núcleos ⁵⁶₂₆Fe y ²³⁵₉₂U son 55,9207 u y 234,9934 u. Calcula: a) el defecto de masa y la energía de enlace de cada uno; b) la energía de enlace por nucleón y cuál es más estable; c) la energía que se libera, aproximadamente, al partir un núcleo de uranio-235 en dos núcleos medianos de B/A = 8,5 MeV/nucleón. (<i>m</i><sub>p</sub> = 1,00728 u, <i>m</i><sub>n</sub> = 1,00867 u, 1 u = 931,5 MeV)",
      ["<b>a) Hierro</b> (<i>Z</i> = 26, <i>N</i> = 30): 26·1,00728 + 30·1,00867 = 26,18928 + 30,2601 = 56,44938 u. Δ<i>m</i> = 56,44938 − 55,9207 = <b>0,52868 u</b>; <i>B</i> = 0,52868·931,5 = <b>492,5 MeV</b>.",
       "<b>Uranio</b> (<i>Z</i> = 92, <i>N</i> = 143): 92·1,00728 + 143·1,00867 = 92,66976 + 144,23981 = 236,90957 u. Δ<i>m</i> = 236,90957 − 234,9934 = <b>1,91617 u</b>; <i>B</i> = 1,91617·931,5 = <b>1785 MeV</b>.",
       "<b>b)</b> Hierro: 492,5/56 = <b>8,79 MeV/nucleón</b>. Uranio: 1785/235 = <b>7,60 MeV/nucleón</b>. El uranio tiene más energía de enlace total, pero el hierro más <i>por nucleón</i>: <b>el hierro es más estable</b> (está más cerca de la cima de la curva).",
       "<b>c)</b> Si los dos fragmentos (A total = 235) tienen B/A = 8,5, su energía de enlace suma 235·8,5 = 1997,5 MeV. Se libera la diferencia: 1997,5 − 1785 ≈ <b>212 MeV</b> (del orden de 200 MeV por fisión, como suele darse en los enunciados; el valor depende de qué fragmentos se formen).",
       "<b>Interpretación:</b> en la fisión no se «rompe» energía: los productos están más ligados que el uranio y esa ganancia se libera."]) ) });

  nuevas.push({ h: "8. Problema PAU 2: desintegración α del radio", html: env(
    ejemplo("Radio-226",
      "El ²²⁶₈₈Ra se desintegra emitiendo una partícula α. a) Escribe la ecuación y calcula la energía liberada. b) Reparte esa energía entre la partícula α y el núcleo hijo, y calcula la velocidad de la α. (Masas atómicas: Ra-226, 226,0254 u; Rn-222, 222,0176 u; He-4, 4,0026 u; 1 u = 1,66·10⁻²⁷ kg = 931,5 MeV; 1 MeV = 1,6·10⁻¹³ J)",
      ["<b>a) Ecuación:</b> ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He (226 = 222 + 4; 88 = 86 + 2).",
       "<b>Defecto de masa:</b> Δ<i>m</i> = 226,0254 − (222,0176 + 4,0026) = 226,0254 − 226,0202 = <b>0,0052 u</b>. <b><i>Q</i></b> = 0,0052·931,5 = <b>4,84 MeV</b> (en forma de energía cinética de los productos).",
       "<b>b) Reparto:</b> el radio estaba en reposo, así que el momento total es cero y <i>p</i><sub>α</sub> = <i>p</i><sub>Rn</sub> (iguales y opuestos). Como <i>E</i><sub>c</sub> = <i>p</i>²/(2<i>m</i>), la energía se reparte en proporción inversa a las masas: <i>E</i><sub>α</sub>/<i>E</i><sub>Rn</sub> = <i>m</i><sub>Rn</sub>/<i>m</i><sub>α</sub> = 222/4. Así <i>E</i><sub>α</sub> = <i>Q</i>·222/226 = <b>4,76 MeV</b> y <i>E</i><sub>Rn</sub> = 0,09 MeV.",
       "<b>Velocidad de la α:</b> <i>E</i><sub>α</sub> = 4,76·1,6·10⁻¹³ = 7,6·10⁻¹³ J; <i>m</i><sub>α</sub> ≈ 4·1,66·10⁻²⁷ = 6,64·10⁻²⁷ kg ⇒ <i>v</i> = √(2·7,6·10⁻¹³/6,64·10⁻²⁷) = <b>1,5·10⁷ m/s</b> (5 % de <i>c</i>: se puede tratar sin relatividad).",
       "<b>Interpretación:</b> casi toda la energía se la lleva la α, la partícula ligera; el núcleo de radón, pesado, retrocede despacio."]) ) });

  nuevas.push({ h: "9. Problema PAU 3: datación por carbono-14", html: env(
    ejemplo("Un hueso antiguo",
      "En un ser vivo, la actividad del carbono-14 es de 0,23 Bq por gramo de carbono. Un hueso hallado en un yacimiento contiene 5 g de carbono y presenta una actividad de 0,35 Bq. El periodo de semidesintegración del C-14 es 5730 años. Calcula: a) la constante de desintegración (en s⁻¹ y en año⁻¹) y la vida media; b) la antigüedad del hueso; c) la actividad que tendría esa muestra dentro de 5730 años; d) el número de núcleos de C-14 que tiene hoy.",
      ["<b>a)</b> λ = ln 2/<i>T</i><sub>½</sub> = 0,693/5730 = <b>1,21·10⁻⁴ año⁻¹</b> = 0,693/(5730·3,15·10⁷) = <b>3,84·10⁻¹² s⁻¹</b>. Vida media <i>τ</i> = 1/λ = <b>8270 años</b>.",
       "<b>b)</b> Actividad inicial de los 5 g: <i>A</i><sub>0</sub> = 5·0,23 = 1,15 Bq. De <i>A</i> = <i>A</i><sub>0</sub>·e<sup>−λ<i>t</i></sup>: <i>t</i> = (1/λ)·ln(<i>A</i><sub>0</sub>/<i>A</i>) = 8270·ln(1,15/0,35) = 8270·ln 3,286 = 8270·1,190 = <b>9,8·10³ años</b> (≈ 9,8·10³ años).",
       "<b>Comprobación:</b> A/A₀ = 0,30 ≈ entre ½ (5730 años) y ¼ (11 460 años): 9800 años queda entre ambos ✓.",
       "<b>c)</b> Un periodo después la actividad se divide por 2: <i>A</i> = 0,35/2 = <b>0,175 Bq</b>.",
       "<b>d)</b> <i>N</i> = <i>A</i>/λ = 0,35/3,84·10⁻¹² = <b>9,1·10¹⁰ núcleos</b> (diminuta cantidad: unos 2·10⁻¹² g de C-14).",
       "<b>Interpretación:</b> el hueso murió hace unos 9800 años (Mesolítico/Neolítico temprano). Un error del 5 % en la medición de la actividad mueve la edad solo unos 400 años."]) ) });

  nuevas.push({ h: "10. Problema PAU 4: fisión del uranio-235 en una central", html: env(
    ejemplo("Energía de un gramo de uranio",
      "En una fisión ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n, las masas atómicas son: U-235, 235,0439 u; Ba-141, 140,9144 u; Kr-92, 91,9262 u; neutrón, 1,0087 u. a) Calcula la energía liberada por fisión. b) La energía de la fisión completa de 1 g de uranio-235. c) Cuántos kilogramos de gasolina (4,6·10⁷ J/kg) equivalen. d) Cuántos gramos de uranio-235 consume al día una central de 1000 MW de potencia térmica si cada fisión libera 200 MeV. (<i>N</i><sub>A</sub> = 6,02·10²³, 1 MeV = 1,6·10⁻¹³ J)",
      ["<b>a) Masas:</b> reactivos 235,0439 + 1,0087 = 236,0526 u. Productos 140,9144 + 91,9262 + 3·1,0087 = 235,8667 u. Δ<i>m</i> = <b>0,1859 u</b>; <i>Q</i> = 0,1859·931,5 = <b>173 MeV</b>.",
       "<b>b) Núcleos en 1 g:</b> <i>N</i> = (1/235)·6,02·10²³ = 2,56·10²¹. Energía: 2,56·10²¹·173·1,6·10⁻¹³ = <b>7,1·10¹⁰ J</b>.",
       "<b>c)</b> 7,1·10¹⁰/4,6·10⁷ = <b>1,5·10³ kg</b>: un gramo de uranio rinde lo que 1,5 toneladas de gasolina.",
       "<b>d)</b> Fisiones por segundo: 10⁹ W/(200·1,6·10⁻¹³ J) = 3,1·10¹⁹ s⁻¹. Al día (86 400 s): 2,7·10²⁴ fisiones = 4,5 mol ⇒ 4,5·235 = <b>1,05·10³ g ≈ 1 kg al día</b>.",
       "<b>Interpretación:</b> una central de ese tamaño quema un kilo de uranio-235 al día; una de carbón de igual potencia necesita unos 3·10⁶ kg de carbón (≈ 3000 toneladas, a 2,9·10⁷ J/kg)."]) ) });

  nuevas.push({ h: "11. Cómo se pregunta en la PAU y cómo responder", html: env(
    "<p>En Madrid este tema suele aparecer como un <b>problema</b> (energía de enlace, desintegración y actividad, datación, balance de una reacción) o como una <b>cuestión</b> «razone». Recomendaciones:</p>" +
    "<ul><li><b>Escribe primero la ecuación nuclear ajustada</b> (A y Z a ambos lados) y di cuál es la partícula. Es lo que más puntos asegura.</li>" +
    "<li><b>Defecto de masa:</b> declara si usas masa del núcleo o del átomo, suma las masas de las piezas y resta. Convierte con 931,5 MeV/u; pasa a julios con 1,6·10⁻¹³ J/MeV.</li>" +
    "<li><b>Tiempos:</b> pasa todo a la misma unidad antes de operar. Con un número entero de periodos usa N = N₀/2ⁿ; si no, N₀e<sup>−λt</sup> y logaritmos. Comprueba que el resultado es razonable (queda menos de la mitad ⇒ más de un periodo).</li>" +
    "<li><b>Cuestiones tipo.</b> «¿Por qué el núcleo pesa menos que sus nucleones?» (defecto de masa = energía de enlace, <i>E</i> = Δ<i>m</i>·<i>c</i>²). «¿Por qué fisión y fusión liberan energía?» (curva B/A: los productos están más ligados). «¿Depende T½ de la cantidad de muestra?» (no: es una probabilidad por núcleo). «¿Qué ocurre con Z y A en una β⁻?» (Z sube 1, A igual).</li>" +
    "<li><b>Cifras:</b> 3 cifras significativas y la unidad. Termina con una frase de interpretación.</li></ul>" +
    "<h5>Lo que pide la Comunidad de Madrid (resumen)</h5>" +
    tabla(["Tema", "Qué debes saber hacer"], [
      ["Núcleo y enlace", "ᴬ<sub>Z</sub>X, isótopos; Δ<i>m</i>, <i>B</i> = Δ<i>m</i>·<i>c</i>², <i>B</i>/<i>A</i>; interpretar la curva"],
      ["Radiactividad", "ajustar α, β⁻, β⁺, γ; conocer su poder de penetración"],
      ["Ley de desintegración", "<i>N</i> = <i>N</i><sub>0</sub>e<sup>−λ<i>t</i></sup>, <i>T</i><sub>½</sub> = ln 2/λ, <i>τ</i>, <i>A</i> = λ·<i>N</i> (Bq)"],
      ["Datación", "tiempo a partir de la fracción que queda o de la actividad"],
      ["Fisión y fusión", "balance <i>Q</i> = Δ<i>m</i>·931,5 MeV; energía por gramo; ventajas y riesgos"]
    ], "q3t") +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz1") + w("quiz", "errores") + w("tarjetas", "tj1")) });

  B.parte.fis10a = { secciones: secciones, nuevas: nuevas };
})(typeof window !== "undefined" ? window : this);
