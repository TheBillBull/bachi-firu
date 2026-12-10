/* ============================================================
   Física II · ampliaciones · Tema 5 (parte B): Ondas. El sonido
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (las de los exámenes de Madrid): v(sonido) = 340 m/s; I₀ = 1,0·10⁻¹² W/m².
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t5.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t5/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "Una onda transporta <b>energía sin transportar materia</b>. La frecuencia la fija la fuente; la velocidad, el medio: <b>v = λ·f = λ/T</b>. Cambiar de medio cambia v y λ, no f.",
    "Onda armónica: <b>y = A·sen(ωt ∓ kx + φ₀)</b>, con ω = 2π/T, k = 2π/λ, v = ω/k. «−» viaja hacia +x; «+», hacia −x. La velocidad de vibración (máx. <b>Aω</b>) no es la de propagación.",
    "Diferencia de fase entre dos puntos: <b>Δφ = k·Δx</b>. En fase si Δx = nλ; en oposición si Δx = (2n+1)·λ/2.",
    "Sonido: onda mecánica longitudinal. <b>I = P/(4πr²)</b> (I/4 al doblar r), <b>β = 10·log(I/I₀)</b> (+3 dB al doblar I, −6 dB al doblar r). Se suman intensidades, no decibelios.",
    "Onda estacionaria: <b>y = 2A·sen(kx)·cos(ωt)</b>; nodos cada λ/2. Cuerda y tubo abierto: f = n·v/2L; tubo cerrado: f = (2n−1)·v/4L. Doppler: <b>f′ = f(v+v_o)/(v−v_s)</b>; acercarse sube la frecuencia."
  ];

  var vistazo = {
    titulo: "Ondas. El sonido",
    autores: [
      { n: "Qué estudia", f: "cómo se propaga una perturbación con energía, sin transporte de materia, y el caso del sonido", l: "A (m) · λ (m) · T (s) · f (Hz) · v (m/s) · I (W/m²) · β (dB)" },
      { n: "Christian Doppler", f: "1842", l: "cambio de frecuencia por movimiento relativo" },
      { n: "Buys Ballot", f: "1845", l: "lo comprueba con una locomotora y trompetistas" },
      { n: "Bell", f: "1876", l: "el decibelio se llama así en su honor" }
    ],
    obras: ["v(sonido) = 340 m/s", "I₀ = 1,0·10⁻¹² W/m²"],
    bloques: [
      { t: "Magnitudes de una onda", frases: ["<b>v = λ·f = λ/T</b>; ω = 2πf; k = 2π/λ.", "La fuente fija f; el medio fija v.", "Transversal: vibra ⊥ a v. Longitudinal: vibra ∥."],
        tabla: { cab: ["Propagación", "Vibración"], filas: [["v = λ/T, constante", "máx. A·ω, variable"], ["de la onda entera", "de cada partícula (MAS)"]] } },
      { t: "Ecuación de onda", frases: ["<b>y = A·sen(ωt ∓ kx + φ₀)</b>.", "ωt − kx: hacia +x. ωt + kx: hacia −x.", "Δφ = k·Δx; en oposición si Δx = λ/2."],
        tabla: { cab: ["y frente a x", "y frente a t"], filas: [["foto: se lee λ", "vídeo de un punto: se lee T"]] } },
      { t: "Sonido", frases: ["Onda mecánica y longitudinal; no existe en el vacío.", "Audible: 20 Hz a 20 000 Hz.", "Tono ↔ f; intensidad ↔ A²; timbre ↔ armónicos."] },
      { t: "Intensidad y decibelios", frases: ["<b>I = P/(4πr²)</b>; I ∝ A² ∝ 1/r².", "<b>β = 10·log(I/I₀)</b>, I₀ = 10⁻¹² W/m².", "Doblar r: I/4, −6 dB. Doblar I: +3 dB."],
        tabla: { cab: ["β (dB)", "I (W/m²)"], filas: [["0 (umbral)", "10⁻¹²"], ["60", "10⁻⁶"], ["120 (dolor)", "1"]] } },
      { t: "Estacionarias y armónicos", frases: ["<b>y = 2A·sen(kx)·cos(ωt)</b> (extremo fijo).", "Nodos y vientres cada λ/2.", "Cuerda y tubo abierto: f = n·v/2L; cerrado: f = (2n−1)·v/4L."],
        tabla: { cab: ["Extremo fijo / cerrado", "Extremo libre / abierto"], filas: [["nodo", "vientre"]] } },
      { t: "Doppler y fenómenos", frases: ["<b>f′ = f·(v + v_o)/(v − v_s)</b>; acercarse ⇒ f′ &gt; f.", "Refracción: f no cambia; v y λ sí.", "Interferencia constructiva: Δr = nλ."] }
    ],
    resumen: [
      "La <b>velocidad de propagación</b> es constante; la <b>de vibración</b> oscila y vale como máximo Aω.",
      "Doblar la distancia a un foco: <b>I/4</b>, amplitud/2, <b>−6 dB</b>.",
      "Estacionaria: <b>sin transporte de energía</b>; nodos cada λ/2.",
      "Al cambiar de medio, <b>f se conserva</b>; cambian v y λ."
    ],
    conecta: [
      { con: "Física y Química I, tema 13 (MAS):", rel: "cada partícula del medio hace un MAS; ω = 2πf." },
      { con: "Tema 6 (óptica física):", rel: "reflexión, refracción, interferencia: las mismas ideas con luz." },
      { con: "Matemáticas II (trigonometría y derivadas):", rel: "v_y = ∂y/∂t, sen/cos y desfases; logaritmos de los dB." }
    ],
    claves: [
      ["Longitud de onda", "distancia entre dos puntos consecutivos en fase"],
      ["Número de ondas k", "k = 2π/λ: ciclos de fase por metro (rad/m)"],
      ["Fase", "argumento del seno: ωt ∓ kx + φ₀"],
      ["Intensidad", "potencia por unidad de superficie, I = P/S (W/m²)"],
      ["Nivel de intensidad", "β = 10·log(I/I₀) en decibelios"],
      ["Onda estacionaria", "superposición de dos ondas opuestas: nodos y vientres fijos"],
      ["Nodo / vientre", "punto de amplitud nula / máxima (2A)"],
      ["Armónico", "modo de vibración permitido: f = n·f₁"],
      ["Efecto Doppler", "cambio de la frecuencia percibida por movimiento relativo"],
      ["Interferencia", "suma de ondas: constructiva en fase, destructiva en oposición"]
    ],
    cita: { txt: "La onda viaja; el medio sólo vibra en su sitio.", autor: "Dato para recordar", obra: "v = λ·f es de la onda; Aω es de cada partícula" }
  };

  var datos = {
    quiz1: { titulo: "Test: ondas y sonido", preguntas: [
      { q: "En y = 0,2·sen(6t − 3x) (SI), la onda se propaga…", op: ["hacia +x a 2 m/s", "hacia −x a 2 m/s", "hacia +x a 18 m/s", "hacia −x a 0,5 m/s"], ok: 0, porque: "El signo «−» entre ωt y kx indica +x; v = ω/k = 6/3 = 2 m/s." },
      { q: "La velocidad de vibración de una partícula del medio…", op: ["varía con el tiempo y su máximo es Aω", "es siempre λ·f", "es constante", "es igual a la de propagación"], ok: 0, porque: "Cada partícula hace un MAS: v_y = Aω cos(fase)." },
      { q: "Una onda pasa del aire al agua. ¿Qué magnitud no cambia?", op: ["la frecuencia", "la longitud de onda", "la velocidad", "la amplitud siempre"], ok: 0, porque: "La frecuencia la impone la fuente. v y λ cambian en la misma proporción." },
      { q: "Si doblas la distancia a una fuente sonora puntual, la intensidad…", op: ["se reduce a la cuarta parte", "se reduce a la mitad", "se duplica", "no cambia"], ok: 0, porque: "I = P/(4πr²) ∝ 1/r²." },
      { q: "Dos fuentes iguales de 60 dB funcionan a la vez en un punto. El nivel es…", op: ["63 dB", "120 dB", "66 dB", "60 dB"], ok: 0, porque: "Se suman intensidades: 2I ⇒ +10·log 2 = +3 dB." },
      { q: "Entre dos nodos consecutivos de una onda estacionaria hay una distancia…", op: ["λ/2", "λ", "λ/4", "2λ"], ok: 0, porque: "Nodos (y vientres) cada media longitud de onda." },
      { q: "Un tubo cerrado por un extremo puede resonar con…", op: ["f₁, 3f₁, 5f₁…", "f₁, 2f₁, 3f₁…", "sólo f₁", "sólo con múltiplos de 4f₁"], ok: 0, porque: "L = (2n−1)λ/4: sólo armónicos impares." },
      { q: "Una ambulancia con la sirena encendida se acerca. El peatón percibe…", op: ["una frecuencia mayor que la emitida", "una menor", "la misma", "una mayor sólo si el sonido va más rápido"], ok: 0, porque: "f′ = f·v/(v − v_s) > f." },
      { q: "Dos puntos de una onda separados λ/2 están…", op: ["en oposición de fase", "en fase", "en cuadratura", "con desfase nulo"], ok: 0, porque: "Δφ = 2π·(λ/2)/λ = π." },
      { q: "El sonido es una onda…", op: ["mecánica y longitudinal", "electromagnética y transversal", "mecánica y transversal", "electromagnética y longitudinal"], ok: 0, porque: "Necesita medio material y las moléculas vibran en la dirección de avance." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«En y = 0,05·sen(10πt − 4πx), la velocidad de propagación es v = A·ω = 0,5π m/s».", op: ["v = ω/k = 2,5 m/s; Aω es la velocidad máxima de vibración", "Es correcto", "v = k/ω", "v = A·k"], ok: 0, porque: "La propagación es ω/k = 10π/4π = 2,5 m/s." },
      { q: "«De 40 dB a 80 dB la intensidad se duplica».", op: ["Se multiplica por 10⁴: cada 10 dB, ×10", "Es correcto", "Se multiplica por 40", "Se multiplica por 2⁴"], ok: 0, porque: "ΔI/I = 10^(40/10) = 10 000." },
      { q: "«Dos altavoces de 70 dB dan 140 dB».", op: ["Se suman intensidades: 73 dB", "Es correcto", "Dan 70 dB", "Dan 35 dB"], ok: 0, porque: "70 + 10·log 2 = 73 dB." },
      { q: "«Al pasar la luz de un medio a otro se mantiene la longitud de onda».", op: ["Lo que se mantiene es la frecuencia; v y λ cambian", "Es correcto", "Cambian f y v, no λ", "No cambia nada"], ok: 0, porque: "f la fija la fuente." },
      { q: "«y = 0,1·sen(kx − ωt) tiene fase inicial 0».", op: ["sen(kx − ωt) = sen(ωt − kx + π): φ₀ = π", "Es correcto", "φ₀ = π/2", "La amplitud es −0,1"], ok: 0, porque: "Se pasa a la forma estándar con ωt primero." },
      { q: "«Al doblar la distancia a la fuente, la intensidad se divide entre 2».", op: ["Se divide entre 4 (I ∝ 1/r²)", "Es correcto", "Se divide entre 8", "No cambia"], ok: 0, porque: "El área de la esfera crece como r²." },
      { q: "«Una onda estacionaria transporta energía hacia el extremo».", op: ["No transporta energía neta: nodos y vientres fijos", "Es correcto", "Sólo en los vientres", "Sólo en los nodos"], ok: 0, porque: "Las dos ondas llevan energías opuestas." },
      { q: "«Fuente que se aleja a 20 m/s: f′ = f·v/(v − 20)».", op: ["Si se aleja, f′ = f·v/(v + 20)", "Es correcto", "f′ = f·(v + 20)/v", "f′ = f"], ok: 0, porque: "Alejarse baja la frecuencia." }
    ] },
    tj1: { titulo: "Tarjetas: ondas y sonido", cartas: [
      { a: "Velocidad de una onda", b: "v = λ·f = λ/T = ω/k" },
      { a: "Onda armónica hacia +x", b: "y = A·sen(ωt − kx + φ₀)" },
      { a: "Número de ondas", b: "k = 2π/λ (rad/m)" },
      { a: "Velocidad de vibración", b: "v_y = Aω·cos(ωt − kx + φ₀); máx. Aω" },
      { a: "Diferencia de fase entre dos puntos", b: "Δφ = k·Δx = 2πΔx/λ" },
      { a: "Intensidad de una fuente puntual", b: "I = P/(4πr²)" },
      { a: "Nivel de intensidad", b: "β = 10·log(I/I₀), I₀ = 10⁻¹² W/m²" },
      { a: "Doblar la distancia a la fuente", b: "I/4, A/2, −6 dB" },
      { a: "Onda estacionaria (extremo fijo)", b: "y = 2A·sen(kx)·cos(ωt); nodos en x = nλ/2" },
      { a: "Cuerda fija o tubo abierto", b: "f_n = n·v/(2L)" },
      { a: "Tubo cerrado", b: "f_n = (2n−1)·v/(4L)" },
      { a: "Efecto Doppler", b: "f′ = f·(v + v_o)/(v − v_s); acercarse ⇒ f′ mayor" },
      { a: "Refracción", b: "f constante; λ₁/λ₂ = v₁/v₂" },
      { a: "Interferencia constructiva", b: "Δr = nλ; destructiva: (2n+1)λ/2" }
    ] },
    emp1: { titulo: "Magnitud, símbolo y unidad", consigna: "Une cada magnitud con su unidad en el SI.", pares: [
      ["Frecuencia f", "Hz = s⁻¹"],
      ["Número de ondas k", "rad/m"],
      ["Frecuencia angular ω", "rad/s"],
      ["Intensidad I", "W/m²"],
      ["Nivel de intensidad β", "dB"],
      ["Velocidad de vibración", "m/s"]
    ] },
    cla1: { titulo: "¿Viajera o estacionaria?", consigna: "Clasifica cada afirmación según el tipo de onda.", categorias: ["Onda viajera", "Onda estacionaria"], items: [
      { t: "y = A·sen(ωt − kx)", c: 0 }, { t: "Todos los puntos tienen la misma amplitud", c: 0 }, { t: "Transporta energía", c: 0 },
      { t: "y = 2A·sen(kx)·cos(ωt)", c: 1 }, { t: "Tiene nodos que nunca se mueven", c: 1 }, { t: "Se forma por reflexión e interferencia", c: 1 }
    ] },
    orden1: { titulo: "Problema de nivel de intensidad: los pasos", consigna: "Ordena el método.", items: [
      { t: "Pasa los datos al SI (potencia en W, distancia en m)." },
      { t: "Calcula la intensidad I = P/(4πr²)." },
      { t: "Si hay varias fuentes, suma las intensidades." },
      { t: "Aplica β = 10·log(I/I₀) con I₀ = 10⁻¹² W/m²." },
      { t: "Comprueba el orden de magnitud con las reglas +3 dB y −6 dB." },
      { t: "Interpreta el resultado con una frase." }
    ] }
  };

  // ---------------------------------------------------------------- ejercicios
  var N = [];
  function O(id, nv, enun, ops, ok, pasos, res) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "opcion", etiqueta: "Tu respuesta", opciones: ops, ok: ok }, pasos: pasos, resultado: res || ops[ok] });
  }
  function C(et, ops, ok) { return { tipo: "opcion", etiqueta: et, opciones: ops, ok: ok }; }
  var VF = ["Verdadero", "Falso"];
  function V(id, nv, enun, ver, justif, ok, pasos) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: [C("¿Verdadero o falso?", VF, ver ? 0 : 1), C("Justificación", justif, ok)], pasos: pasos, resultado: (ver ? "Verdadero: " : "Falso: ") + justif[ok] });
  }
  function X(id, nv, enun, et, valor, unidad, pasos, res, extra) {
    var c = { tipo: "num", etiqueta: et, valor: valor, unidad: unidad };
    if (extra) for (var k in extra) c[k] = extra[k];
    N.push({ id: id, nivel: nv, enunciado: enun, check: c, pasos: pasos, resultado: res });
  }
  function M(id, nv, enun, campos, pasos, res) { N.push({ id: id, nivel: nv, enunciado: enun, check: campos, pasos: pasos, resultado: res }); }
  function Nn(et, valor, unidad, extra) { var c = { tipo: "num", etiqueta: et, valor: valor, unidad: unidad }; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function R(id, enun, items, pasos, res) { N.push({ id: id, nivel: 3, enunciado: enun, check: { tipo: "rubrica", etiqueta: "Tu respuesta", filas: 8, items: items }, pasos: pasos, resultado: res }); }
  var CTE = " (v<sub>sonido</sub> = 340 m/s; I<sub>0</sub> = 10<sup>−12</sup> W/m²)";

  // ---- nivel 1
  M("a1", 1, "Una onda armónica tiene amplitud 0,05 m, periodo 2 s y longitud de onda 4 m. Calcula su frecuencia y su velocidad de propagación.",
    [Nn("f =", 0.5, "Hz", { ph: "0,5" }), Nn("v =", 2, "m/s", { ph: "2" })], ["f = 1/T = 1/2.", "v = λ/T = 4/2."], "f = 0,5 Hz · v = 2 m/s");
  M("a2", 1, "Una onda tiene frecuencia 5 Hz y longitud de onda 2 m. Calcula su número de ondas k y su frecuencia angular ω.",
    [Nn("k =", 3.14159265, "rad/m", { ph: "3,14" }), Nn("ω =", 31.4159265, "rad/s", { ph: "31,4" })], ["k = 2π/λ = 2π/2 = π.", "ω = 2πf = 2π·5 = 10π."], "k = π ≈ 3,14 rad/m · ω = 10π ≈ 31,4 rad/s");
  X("a3", 1, "La ecuación de una onda es y = 0,02·sen(4πt − 2πx) (SI). ¿Cuál es su frecuencia?", "f =", 2, "Hz", ["ω = 4π rad/s.", "f = ω/2π = 4π/2π."], "f = 2 Hz", { ph: "2" });
  X("a4", 1, "En la misma onda, y = 0,02·sen(4πt − 2πx), calcula la velocidad de propagación.", "v =", 2, "m/s", ["k = 2π rad/m ⇒ λ = 1 m.", "v = ω/k = 4π/2π = 2 m/s."], "v = 2 m/s (hacia +x)", { ph: "2" });
  X("a5", 1, "Un sonido de 680 Hz se propaga por el aire." + CTE + " Calcula su longitud de onda.", "λ =", 0.5, "m", ["λ = v/f.", "= 340/680."], "λ = 0,5 m", { ph: "0,5" });
  X("a6", 1, "Calcula la longitud de onda de un sonido de 20 Hz (el más grave audible)." + CTE, "λ =", 17, "m", ["λ = v/f = 340/20."], "λ = 17 m", { ph: "17" });
  X("a7", 1, "Un foco sonoro puntual emite con 3 W. Calcula la intensidad a 1,5 m de distancia.", "I =", 0.1061033, "W/m²", ["I = P/(4πr²).", "= 3/(4π·1,5²) = 3/28,27."], "I ≈ 0,106 W/m²", { ph: "0,106" });
  X("a8", 1, "Un sonido tiene intensidad 10⁻⁶ W/m². Calcula su nivel de intensidad." + CTE, "β =", 60, "dB", ["β = 10·log(I/I₀) = 10·log(10⁻⁶/10⁻¹²).", "= 10·log 10⁶ = 60."], "β = 60 dB", { ph: "60" });
  X("a9", 1, "Calcula el nivel de intensidad de un sonido de 2,0·10⁻⁶ W/m²." + CTE, "β =", 63.0103, "dB", ["β = 10·log(2·10⁻⁶/10⁻¹²) = 10·log(2·10⁶).", "= 10·(0,301 + 6)."], "β ≈ 63,0 dB", { ph: "63,0" });
  X("a10", 1, "Un ruido tiene un nivel de 80 dB. Calcula su intensidad." + CTE, "I =", 1e-4, "W/m²", ["I = I₀·10^(β/10) = 10⁻¹²·10⁸."], "I = 10⁻⁴ W/m²", { ph: "10^-4" });
  X("a11", 1, "Una ambulancia emite 500 Hz y se acerca a un observador en reposo a 20 m/s." + CTE + " Calcula la frecuencia percibida.", "f′ =", 531.25, "Hz", ["f′ = f·v/(v − v_s).", "= 500·340/320."], "f′ = 531,25 Hz (más aguda)", { ph: "531,25" });
  X("a12", 1, "Una cuerda de 0,60 m, fija por los dos extremos, transmite ondas a 120 m/s. Calcula la frecuencia del modo fundamental.", "f₁ =", 100, "Hz", ["λ₁ = 2L = 1,2 m.", "f₁ = v/λ₁ = 120/1,2."], "f₁ = 100 Hz", { ph: "100" });
  O("b1", 1, "El sonido en el aire es una onda…", ["longitudinal y mecánica", "transversal y mecánica", "longitudinal y electromagnética", "transversal y electromagnética"], 0, ["Las moléculas vibran en la dirección de avance y hace falta medio."]);
  O("b2", 1, "Al refractarse una onda en otro medio, permanece constante…", ["la frecuencia", "la longitud de onda", "la velocidad", "el número de ondas"], 0, ["La frecuencia la fija la fuente."]);
  O("b3", 1, "La onda y = A·sen(ωt + kx) se propaga hacia…", ["−x", "+x", "arriba", "no se propaga"], 0, ["El signo «+» entre ωt y kx indica sentido −x."]);
  O("b4", 1, "Si la amplitud de una onda sonora se duplica, su intensidad…", ["se cuadruplica", "se duplica", "se reduce a la mitad", "no cambia"], 0, ["I ∝ A²."]);
  V("v1", 1, "El sonido puede propagarse en el vacío.", false, ["necesita un medio material", "viaja a 3·10⁸ m/s", "sólo si es agudo", "las ondas electromagnéticas lo transportan"], 0, ["Es una onda mecánica."]);
  V("v2", 1, "Al pasar una onda de un medio a otro cambia su frecuencia.", false, ["la frecuencia la impone la fuente y no cambia", "cambia siempre", "cambia sólo si baja la velocidad", "cambia sólo la amplitud"], 0, ["Cambian v y λ."]);
  V("v3", 1, "La velocidad de vibración de una partícula es igual a la velocidad de propagación de la onda.", false, ["son distintas: una varía y es transversal en la cuerda; la otra es constante", "son iguales por ser v = λf", "son iguales sólo en los máximos", "depende de la amplitud únicamente"], 0, ["v_y = Aω cos θ frente a v = λ/T."]);
  V("v4", 1, "Dos puntos de una onda separados una longitud de onda vibran en fase.", true, ["Δφ = 2π", "Δφ = π", "Δφ = π/2", "no tienen relación"], 0, ["Δφ = kΔx = 2π."]);

  // ---- nivel 2
  M("p1", 2, "Una onda viene dada por y = 0,03·cos(50t − 2x) (SI). Calcula: a) su frecuencia; b) su longitud de onda; c) su velocidad de propagación.",
    [Nn("a) f =", 7.957747, "Hz", { ph: "7,96" }), Nn("b) λ =", 3.141593, "m", { ph: "3,14" }), Nn("c) v =", 25, "m/s", { ph: "25" })],
    ["ω = 50 rad/s ⇒ f = 50/2π = 7,96 Hz.", "k = 2 rad/m ⇒ λ = 2π/2 = π m.", "v = ω/k = 50/2 = 25 m/s."], "f = 7,96 Hz · λ = 3,14 m · v = 25 m/s");
  X("p2", 2, "Una onda es y = 0,05·sen(4πt − 2πx + π/6) (SI). Calcula la elongación del punto x = 0,25 m en t = 0,10 s (¡calculadora en radianes!).", "y =", 0.0103956, "m", ["θ = 4π·0,10 − 2π·0,25 + π/6 = 0,4π − 0,5π + π/6 = π/15.", "y = 0,05·sen(π/15) = 0,05·0,2079."], "y ≈ 0,0104 m", { ph: "0,0104", tol: 0.01 });
  M("p3", 2, "Un punto de una cuerda vibra con amplitud 2 cm y frecuencia 50 Hz. Calcula: a) su velocidad máxima de vibración; b) su aceleración máxima.",
    [Nn("a) v<sub>máx</sub> =", 6.283185, "m/s", { ph: "6,28" }), Nn("b) a<sub>máx</sub> =", 1973.92, "m/s²", { ph: "1,97*10^3" })],
    ["ω = 2π·50 = 100π rad/s.", "a) v = Aω = 0,02·100π = 2π.", "b) a = Aω² = 0,02·(100π)²."], "v_máx = 6,28 m/s · a_máx = 1 974 m/s²");
  X("p4", 2, "En una onda de longitud de onda 2 m, calcula la diferencia de fase entre dos puntos separados 0,50 m en el mismo instante.", "Δφ =", 1.570796, "rad", ["Δφ = 2π·Δx/λ = 2π·0,5/2.", "= π/2 (cuadratura)."], "Δφ = π/2 ≈ 1,57 rad", { ph: "1,57" });
  X("p5", 2, "El periodo de una onda es 0,40 s. Calcula la diferencia de fase de un mismo punto entre dos instantes separados 0,30 s.", "Δφ =", 4.712389, "rad", ["Δφ = 2π·Δt/T = 2π·0,3/0,4.", "= 3π/2."], "Δφ = 3π/2 ≈ 4,71 rad", { ph: "4,71" });
  M("p6", 2, "Un sonido de 500 Hz pasa del aire (340 m/s) al agua (1 500 m/s). Calcula: a) su longitud de onda en el aire; b) su longitud de onda en el agua; c) su frecuencia en el agua.",
    [Nn("a) λ aire =", 0.68, "m", { ph: "0,68" }), Nn("b) λ agua =", 3, "m", { ph: "3,0" }), Nn("c) f agua =", 500, "Hz", { ph: "500" })],
    ["a) λ = 340/500.", "b) λ = 1500/500.", "c) f no cambia."], "0,68 m · 3,0 m · 500 Hz");
  X("p7", 2, "Una fuente puntual de 100 W emite sonido en todas las direcciones. Calcula el nivel de intensidad a 10 m." + CTE, "β =", 109.0079, "dB", ["I = 100/(4π·100) = 0,0796 W/m².", "β = 10·log(0,0796/10⁻¹²) = 10·log(7,96·10¹⁰)."], "β ≈ 109 dB", { ph: "109" });
  X("p8", 2, "A 3 m de un foco sonoro la intensidad es 4·10⁻⁵ W/m². Calcula la intensidad a 12 m.", "I =", 2.5e-6, "W/m²", ["r se multiplica por 4 ⇒ I se divide entre 16.", "4·10⁻⁵/16."], "I = 2,5·10⁻⁶ W/m²", { ph: "2,5*10^-6" });
  X("p9", 2, "Dos fuentes iguales producen cada una 70 dB en un punto. Calcula el nivel cuando funcionan a la vez." + CTE, "β =", 73.0103, "dB", ["I = 10⁻⁵ W/m² cada una; total 2·10⁻⁵.", "β = 10·log(2·10⁷) = 73,0."], "β ≈ 73,0 dB", { ph: "73,0" });
  X("p10", 2, "Un coche emite una bocina de 400 Hz y se aleja de un peatón en reposo a 30 m/s." + CTE + " Calcula la frecuencia percibida.", "f′ =", 367.5676, "Hz", ["Se aleja: f′ = f·v/(v + v_s).", "= 400·340/370."], "f′ ≈ 367,6 Hz (más grave)", { ph: "367,6" });
  X("p11", 2, "Un observador se aleja a 15 m/s de una fuente en reposo que emite 600 Hz." + CTE + " ¿Qué frecuencia percibe?", "f′ =", 573.5294, "Hz", ["Observador que se aleja: (v − v_o).", "f′ = 600·(340 − 15)/340."], "f′ ≈ 573,5 Hz", { ph: "573,5" });
  M("p12", 2, "Una cuerda fija por ambos extremos mide 1 m, con tensión de 64 N y densidad lineal 0,01 kg/m. Calcula: a) la velocidad de las ondas; b) la frecuencia fundamental.",
    [Nn("a) v =", 80, "m/s", { ph: "80" }), Nn("b) f₁ =", 40, "Hz", { ph: "40" })],
    ["a) v = √(T/μ) = √(64/0,01) = √6400.", "b) f₁ = v/(2L) = 80/2."], "v = 80 m/s · f₁ = 40 Hz");
  M("p13", 2, "Un tubo abierto por los dos extremos mide 0,85 m." + CTE + " Calcula las dos frecuencias más bajas con las que resuena.",
    [Nn("f₁ =", 200, "Hz", { ph: "200" }), Nn("f₂ =", 400, "Hz", { ph: "400" })], ["f_n = n·v/(2L) = n·340/1,7."], "200 Hz y 400 Hz");
  M("p14", 2, "Un tubo cerrado por un extremo mide 0,425 m." + CTE + " Calcula la frecuencia fundamental y la del siguiente armónico permitido.",
    [Nn("f₁ =", 200, "Hz", { ph: "200" }), Nn("siguiente =", 600, "Hz", { ph: "600" })], ["f = (2n−1)·v/(4L) = (2n−1)·340/1,7.", "n = 1: 200; n = 2: 3·200."], "200 Hz y 600 Hz");
  X("p15", 2, "En una cuerda con ondas estacionarias de longitud de onda 0,60 m, ¿qué distancia hay entre dos nodos consecutivos?", "d =", 0.3, "m", ["Entre nodos consecutivos hay λ/2.", "= 0,60/2."], "d = 0,30 m", { ph: "0,30" });
  M("p16", 2, "Una onda estacionaria es y = 0,02·sen(5πx)·cos(100πt) (SI). Calcula: a) la longitud de onda; b) la velocidad de las ondas que la forman; c) la amplitud de cada una de ellas.",
    [Nn("a) λ =", 0.4, "m", { ph: "0,4" }), Nn("b) v =", 20, "m/s", { ph: "20" }), Nn("c) A =", 0.01, "m", { ph: "0,01" })],
    ["k = 5π ⇒ λ = 2π/5π = 0,4 m.", "ω = 100π ⇒ v = ω/k = 20 m/s.", "2A = 0,02 ⇒ A = 0,01 m."], "λ = 0,4 m · v = 20 m/s · A = 0,01 m");
  O("d1", 2, "Si se triplica la distancia a un foco puntual, la intensidad se multiplica por…", ["1/9", "1/3", "9", "3"], 0, ["I ∝ 1/r²."]);
  O("d2", 2, "La onda y = 0,1·sen(kx − ωt) equivale a y = 0,1·sen(ωt − kx + φ₀) con φ₀ =", ["π", "0", "π/2", "−π/2"], 0, ["sen(−θ) = sen(θ + π)."]);
  V("d3", 2, "Una onda estacionaria transporta energía de un extremo al otro.", false, ["no hay transporte neto de energía: nodos y vientres fijos", "transporta la misma que la viajera", "sólo la transporta en los vientres", "la transporta el doble"], 0, ["Las dos ondas componentes llevan energía en sentidos opuestos."]);
  O("d4", 2, "Dos altavoces iguales y en fase emiten 170 Hz (λ = 2 m). Un punto está a 5 m de uno y a 6 m del otro. Allí hay…", ["interferencia destructiva (silencio)", "interferencia constructiva", "el doble de intensidad", "ningún efecto"], 0, ["Δr = 1 m = λ/2 ⇒ oposición de fase."]);
  X("d5", 2, "Oyes un trueno 3,0 s después de ver el relámpago." + CTE + " ¿A qué distancia ha caído el rayo? (Desprecia el tiempo de la luz.)", "d =", 1020, "m", ["d = v·t = 340·3."], "d = 1 020 m", { ph: "1020" });
  X("d6", 2, "Un sonar emite un pulso y recibe el eco del fondo 0,80 s después. Si v = 1 500 m/s en el agua, calcula la profundidad.", "h =", 600, "m", ["El sonido recorre ida y vuelta: 2h = v·t.", "h = 1500·0,8/2."], "h = 600 m", { ph: "600" });

  // ---- nivel 3
  M("q1", 3, "Una onda es y = 0,2·cos(100πt + 4πx) (SI). Escríbela en la forma A·sen(ωt ∓ kx + φ₀) y calcula: a) la velocidad de propagación; b) la fase inicial φ₀ (en rad); c) el sentido de avance.",
    [Nn("a) v =", 25, "m/s", { ph: "25" }), Nn("b) φ₀ =", 1.570796, "rad", { ph: "1,57" }), C("c) Se propaga hacia…", ["−x", "+x", "arriba", "no se propaga"], 0)],
    ["cos θ = sen(θ + π/2) ⇒ y = 0,2·sen(100πt + 4πx + π/2).", "v = ω/k = 100π/4π = 25 m/s.", "El signo «+» entre ωt y kx: sentido −x."], "v = 25 m/s · φ₀ = π/2 · hacia −x");
  X("q2", 3, "A 5 m de un altavoz el nivel es de 90 dB. ¿A qué distancia es de 70 dB?" + CTE, "r =", 50, "m", ["Bajar 20 dB = dividir I entre 100.", "I ∝ 1/r² ⇒ r se multiplica por 10: 5·10 = 50 m."], "r = 50 m", { ph: "50" });
  X("q3", 3, "Diez máquinas iguales producen cada una 80 dB en un punto. ¿Qué nivel se mide con todas funcionando?" + CTE, "β =", 90, "dB", ["10 veces la intensidad de una.", "β = 80 + 10·log 10 = 90."], "β = 90 dB", { ph: "90" });
  X("q4", 3, "Una fuente puntual de 0,20 W emite sonido sin absorción. ¿A qué distancia se haría inaudible (β = 0 dB)?" + CTE, "r =", 126156.6, "m", ["I = I₀ = 10⁻¹² W/m².", "r = √(P/(4πI₀)) = √(0,2/(4π·10⁻¹²)) = 1,26·10⁵ m."], "r ≈ 1,26·10⁵ m (126 km: en la práctica la absorción lo impide antes)", { ph: "1,26*10^5", tol: 0.01 });
  M("q5", 3, "Un tren que se mueve a 30 m/s hace sonar un silbato de 1 000 Hz." + CTE + " Un viajero en reposo en el andén percibe: a) ¿qué frecuencia mientras el tren se acerca?; b) ¿y cuando ya se aleja?",
    [Nn("a) acercándose f′ =", 1096.774, "Hz", { ph: "1097" }), Nn("b) alejándose f′ =", 918.919, "Hz", { ph: "919" })], ["a) f′ = 1000·340/(340 − 30) = 1096,8.", "b) f′ = 1000·340/(340 + 30) = 918,9."], "1 097 Hz y 919 Hz");
  X("q6", 3, "Una fuente emite 800 Hz. Un observador en reposo percibe 880 Hz porque la fuente se acerca. ¿A qué velocidad?" + CTE, "v<sub>s</sub> =", 30.909, "m/s", ["880 = 800·340/(340 − v_s).", "340 − v_s = 800·340/880 = 309,09 ⇒ v_s = 30,9 m/s."], "v_s ≈ 30,9 m/s", { ph: "30,9" });
  X("q7", 3, "Un tubo abierto por los dos extremos debe tener como fundamental el la de 440 Hz." + CTE + " ¿Qué longitud necesita?", "L =", 0.386364, "m", ["f₁ = v/(2L) ⇒ L = v/(2f₁).", "= 340/880."], "L ≈ 0,386 m", { ph: "0,386" });
  M("q8", 3, "Una cuerda de guitarra de 0,65 m, atada por los dos extremos, suena a 110 Hz en su fundamental. a) Calcula la velocidad de las ondas en ella. b) El guitarrista pisa un traste, y la parte que vibra queda reducida; ¿qué longitud debe tener para que suene a 165 Hz?",
    [Nn("a) v =", 143, "m/s", { ph: "143" }), Nn("b) L′ =", 0.433333, "m", { ph: "0,433" })],
    ["a) v = 2L·f₁ = 2·0,65·110 = 143 m/s.", "b) L′ = v/(2f) = 143/330."], "v = 143 m/s · L′ = 0,433 m");
  M("q9", 3, "De una onda se sabe: en una foto, dos crestas consecutivas están en x = 0,20 m y x = 1,00 m; en el vídeo de un punto, dos crestas consecutivas están en t = 0,10 s y t = 0,50 s. Calcula: a) λ; b) T; c) v.",
    [Nn("a) λ =", 0.8, "m", { ph: "0,8" }), Nn("b) T =", 0.4, "s", { ph: "0,4" }), Nn("c) v =", 2, "m/s", { ph: "2" })],
    ["λ = distancia entre crestas en la foto = 0,80 m.", "T = tiempo entre crestas en el vídeo = 0,40 s.", "v = λ/T = 2 m/s."], "λ = 0,80 m · T = 0,40 s · v = 2 m/s");
  X("q10", 3, "La amplitud de una onda esférica a 2 m del foco es de 4 mm. ¿Qué amplitud tiene a 8 m? (La amplitud es proporcional a 1/r.)", "A =", 0.001, "m", ["r × 4 ⇒ A ÷ 4.", "4 mm/4 = 1 mm."], "A = 1 mm = 1·10⁻³ m", { ph: "10^-3" });
  X("q11", 3, "La energía de una onda es proporcional a f²·A². Si se duplica la frecuencia y se reduce la amplitud a la mitad, ¿cuál es el cociente E₂/E₁?", "E₂/E₁ =", 1, undefined, ["(2)²·(1/2)² = 4·1/4."], "E₂/E₁ = 1: la energía no cambia");
  R("c1", "Razone la diferencia entre velocidad de propagación y velocidad de vibración en una onda armónica transversal, y diga cómo se calcula cada una.",
    [{ t: "La propagación es de la onda (la forma); la vibración, de cada partícula", p: 0.25 }, { t: "v = λ/T = ω/k, constante en un medio dado", p: 0.25 }, { t: "v_y = ∂y/∂t = Aω·cos(ωt − kx + φ₀): MAS, varía con el tiempo", p: 0.25 }, { t: "Máximo Aω; perpendicular a la propagación en una onda transversal", p: 0.25 }],
    ["Derivar y respecto a t."], "La onda avanza con v = λ/T = ω/k, constante, sin transportar materia. Cada partícula oscila con MAS: v_y = Aω·cos(ωt − kx + φ₀), máxima en Aω al pasar por el equilibrio, y perpendicular a la propagación si la onda es transversal.");
  R("c2", "Explique qué es el nivel de intensidad sonora, por qué se mide en decibelios y qué ocurre con él si se duplica la distancia a un foco puntual.",
    [{ t: "β = 10·log(I/I₀), I₀ = 10⁻¹² W/m²", p: 0.25 }, { t: "Escala logarítmica: la respuesta del oído abarca un rango enorme", p: 0.25 }, { t: "I = P/(4πr²): doblar r divide I entre 4", p: 0.25 }, { t: "β disminuye 10·log 4 ≈ 6 dB", p: 0.25 }],
    ["Aplica la definición."], "β = 10·log(I/I₀) con I₀ = 10⁻¹² W/m². Es logarítmica porque el oído percibe un rango de 12 órdenes de magnitud. Para un foco puntual I ∝ 1/r²: al doblar r, I/4 y β baja 6 dB.");
  R("c3", "Describa cómo se forma una onda estacionaria en una cuerda sujeta por ambos extremos y explique por qué sólo existen ciertas frecuencias.",
    [{ t: "Superposición de la incidente y la reflejada (misma A, f y λ, sentidos opuestos)", p: 0.25 }, { t: "Nodos (amplitud nula) y vientres (2A) fijos, a λ/2 entre sí", p: 0.25 }, { t: "Los extremos fijos son nodos: L = n·λ/2", p: 0.25 }, { t: "Frecuencias f_n = n·v/(2L): fundamental y armónicos", p: 0.25 }],
    ["Condiciones de contorno."], "La onda incidente y la reflejada se superponen y dan y = 2A·sen(kx)·cos(ωt): nodos y vientres fijos. Como los extremos son nodos, L = nλ/2 y sólo son posibles f_n = n·v/2L.");
  R("c4", "Explique el efecto Doppler y razone qué ocurre con la frecuencia percibida cuando una fuente sonora se acerca o se aleja de un observador en reposo. ¿Cambia la velocidad del sonido?",
    [{ t: "Cambio de la frecuencia percibida por el movimiento relativo", p: 0.25 }, { t: "Fuente que se acerca: frentes más juntos, λ menor, f′ = f·v/(v − v_s) > f", p: 0.25 }, { t: "Fuente que se aleja: f′ = f·v/(v + v_s) < f", p: 0.25 }, { t: "La velocidad del sonido depende sólo del medio: no cambia", p: 0.25 }],
    ["Dibuja los frentes de onda."], "Al acercarse la fuente, los frentes se comprimen delante de ella (λ menor), el observador oye f′ = f·v/(v − v_s), mayor que f; al alejarse, f′ = f·v/(v + v_s), menor. La velocidad del sonido la fija el medio y no cambia.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Ondas y sonido: las fórmulas", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Velocidad de la onda", "v = λ·f = λ/T = ω/k"], ["Ecuación armónica", "y = A·sen(ωt ∓ kx + φ₀)"], ["Vibración", "v_y = Aω·cos(fase) · máx. Aω"],
        ["Desfase entre puntos", "Δφ = k·Δx = 2πΔx/λ"], ["Intensidad", "I = P/(4πr²)"], ["Nivel", "β = 10·log(I/I₀)"],
        ["Estacionaria", "y = 2A·sen(kx)·cos(ωt)"], ["Cuerda / tubo abierto", "f_n = n·v/(2L)"], ["Tubo cerrado", "f_n = (2n−1)·v/(4L)"], ["Doppler", "f′ = f·(v+v_o)/(v−v_s)"]
      ] } },
    { titulo: "Dos gráficas", ancha: true,
      tabla: { cab: ["Gráfica", "Se lee"], filas: [["y–x (foto)", "A y λ"], ["y–t (un punto)", "A y T"], ["Con ambas", "v = λ/T"]] } },
    { titulo: "Analizar una ecuación de onda",
      pasos: ["Forma estándar: A·sen(ωt ∓ kx + φ₀).", "ω → f = ω/2π, T = 1/f.", "k → λ = 2π/k.", "v = ω/k; el signo da el sentido.", "Sustituye con la calculadora en radianes."],
      nota: "Amplitud siempre positiva: si sale negativa, suma π a la fase." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "v = A·ω es la velocidad de la onda", bien: "v = λ·f; Aω es la máxima de vibración", por: "Dos velocidades distintas." },
        { mal: "Doblar r: I/2", bien: "I/4", por: "I ∝ 1/r²." },
        { mal: "60 dB + 60 dB = 120 dB", bien: "63 dB", por: "Se suman intensidades." },
        { mal: "Al refractarse se mantiene λ", bien: "se mantiene f", por: "La impone la fuente." },
        { mal: "Tubo cerrado: todos los armónicos", bien: "sólo los impares", por: "L = (2n−1)λ/4." },
        { mal: "Calculadora en grados con ωt − kx", bien: "radianes", por: "La fase está en rad." }
      ] }
  ];

  var nuevas = B.parte.fis5a.nuevas;
  nuevas.push({ h: "13. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar unidades, distinguir onda viajera y estacionaria y recordar el método con decibelios.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t5", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis5a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
