/* ============================================================
   Física II · ampliaciones · Tema 7 (parte B): Óptica geométrica
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (Madrid): c = 3·10⁸ m/s; n(aire) = 1; n(agua) = 1,33; n(vidrio) = 1,5; n(diamante) = 2,42.
   Criterio de signos: DIN (s < 0 objeto real; f′ > 0 lente convergente; f < 0 espejo cóncavo; R > 0 centro a la derecha).
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t7.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t7/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "Rayo = dirección de propagación. <b>Reflexión:</b> θ′ = θ. <b>Snell:</b> n₁·sen θ₁ = n₂·sen θ₂, ángulos respecto a la <b>normal</b>; al entrar en mayor n el rayo se acerca a la normal. n = c/v; la frecuencia no cambia.",
    "<b>Reflexión total:</b> solo de mayor a menor n y con θ &gt; θ_L, sen θ_L = n₂/n₁ (vidrio–aire 41,8°; agua–aire 48,8°). Fibra óptica, prismáticos. Lámina de caras paralelas: el rayo sale paralelo pero desplazado.",
    "<b>Criterio DIN:</b> luz de izquierda a derecha, origen en el elemento; objeto real s &lt; 0; lente convergente f′ &gt; 0; espejo cóncavo f = R/2 &lt; 0. Lente: <b>1/s′ − 1/s = 1/f′</b>, M_L = s′/s. Espejo: <b>1/s′ + 1/s = 1/f</b>, M_L = −s′/s. Potencia P = 1/f′ (D).",
    "Leer la imagen: real = s′ &gt; 0 en lente y s′ &lt; 0 en espejo; M_L &lt; 0 invertida; |M_L| &gt; 1 mayor. Real e invertida van juntas; virtual y derecha, juntas. Dos rayos notables bastan para dibujarla.",
    "Dioptrio: n′/s′ − n/s = (n′ − n)/R (plano: profundidad aparente s′ = s·n′/n). Ojo: miope → divergente (P &lt; 0), hipermétrope → convergente (P &gt; 0); lupa M = 25/f′. Dos lentes: lente a lente, M total = M₁·M₂."
  ];

  var vistazo = {
    titulo: "Óptica geométrica",
    autores: [
      { n: "Qué estudia", f: "cómo se propagan, se reflejan y se refractan los rayos de luz y cómo forman imágenes espejos, lentes y ojo", l: "n (sin unidades) · θ (°) · s, s′, f, f′, R (m, cm) · P (D = m⁻¹) · M_L" },
      { n: "Alhazen", f: "s. XI", l: "Libro de óptica: la visión es luz que entra en el ojo" },
      { n: "Willebrord Snell", f: "≈ 1621", l: "ley de la refracción" },
      { n: "Isaac Newton", f: "1666", l: "descompone la luz blanca con un prisma" }
    ],
    obras: ["c = 3·10⁸ m/s", "n(agua) = 1,33", "n(vidrio) = 1,5"],
    bloques: [
      { t: "Reflexión y refracción", frases: ["Ángulos siempre respecto a la <b>normal</b>.", "Reflexión: <b>θ′ = θ</b>. Snell: <b>n₁·sen θ₁ = n₂·sen θ₂</b>.", "n = c/v; la frecuencia no cambia, λ sí."],
        tabla: { cab: ["Entra en mayor n", "Entra en menor n"], filas: [["se acerca a la normal", "se aleja de la normal"], ["v menor", "v mayor"]] } },
      { t: "Reflexión total", frases: ["Solo de mayor a menor n.", "<b>sen θ_L = n₂/n₁</b>; para θ &gt; θ_L no hay refractado.", "Fibra óptica, prismáticos, catadióptricos."],
        tabla: { cab: ["Paso", "Ángulo límite"], filas: [["vidrio → aire", "41,8°"], ["agua → aire", "48,8°"], ["diamante → aire", "24,4°"]] } },
      { t: "Criterio de signos DIN", frases: ["La luz viaja de izquierda a derecha; origen en el elemento.", "Objeto real: <b>s &lt; 0</b>. Distancias a la derecha: +.", "Lente convergente: f′ &gt; 0. Espejo cóncavo: f = R/2 &lt; 0."],
        tabla: { cab: ["Lente", "Espejo"], filas: [["s′ &gt; 0: real", "s′ &lt; 0: real"], ["s′ &lt; 0: virtual", "s′ &gt; 0: virtual"]] } },
      { t: "Ecuaciones de espejos y lentes", frases: ["Lente: <b>1/s′ − 1/s = 1/f′</b>, M_L = s′/s.", "Espejo: <b>1/s′ + 1/s = 1/f</b>, M_L = −s′/s.", "Potencia <b>P = 1/f′</b> en dioptrías (f′ en m)."],
        tabla: { cab: ["M_L &lt; 0", "M_L &gt; 0"], filas: [["invertida", "derecha"], ["|M_L| &gt; 1: mayor", "|M_L| &lt; 1: menor"]] } },
      { t: "Trazado de rayos", frases: ["Paralelo al eje → pasa por el foco.", "Por el centro de la lente: no se desvía.", "Por el foco → sale paralelo. Con dos rayos basta."] },
      { t: "Dioptrio, ojo y lupa", frases: ["Dioptrio: n′/s′ − n/s = (n′ − n)/R.", "Miope: lente divergente. Hipermétrope: convergente.", "Lupa: <b>M = 25/f′</b>. Dos lentes: M = M₁·M₂."] }
    ],
    resumen: [
      "Con <b>un solo criterio de signos</b> (DIN) y la ecuación del elemento correcto, todo sale igual.",
      "Real e invertida van juntas; virtual y derecha van juntas.",
      "La <b>reflexión total</b> exige mayor → menor n y ángulo mayor que el límite.",
      "Miope: divergente (P &lt; 0). Hipermétrope: convergente (P &gt; 0)."
    ],
    conecta: [
      { con: "Tema 6 (óptica física):", rel: "la luz como onda; la refracción cambia v y λ pero no f." },
      { con: "Tema 5 (ondas):", rel: "refracción y reflexión de cualquier onda; n = c/v." },
      { con: "Matemáticas II (trigonometría y funciones):", rel: "ley de los senos, arcsen y ecuaciones con fracciones." },
      { con: "Física y Química I (rectas y vectores):", rel: "ángulos con la normal y descomposición de direcciones." }
    ],
    claves: [
      ["Índice de refracción", "n = c/v ≥ 1; mide cuánto más lenta es la luz en el medio"],
      ["Ley de Snell", "n₁·sen θ₁ = n₂·sen θ₂, ángulos respecto a la normal"],
      ["Ángulo límite", "θ_L con sen θ_L = n₂/n₁ (solo si n₁ &gt; n₂)"],
      ["Reflexión total", "toda la luz se refleja cuando θ &gt; θ_L"],
      ["Foco", "punto donde convergen los rayos paralelos al eje (o sus prolongaciones)"],
      ["Distancia focal", "f′ de la lente, f = R/2 del espejo; P = 1/f′"],
      ["Aumento lateral", "M_L = y′/y: signo ⇒ derecha/invertida; módulo ⇒ tamaño"],
      ["Imagen real / virtual", "real: los rayos pasan por ella (se proyecta); virtual: sus prolongaciones"],
      ["Miopía / hipermetropía", "foco antes / después de la retina; divergente / convergente"],
      ["Aumento de la lupa", "M = 25 cm/f′, imagen en el infinito"]
    ],
    cita: { txt: "El signo de s′ dice si la imagen es real o virtual; el de M_L, si está derecha o invertida.", autor: "Dato para recordar", obra: "en lente real es s′ > 0; en espejo real es s′ < 0" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    quiz1: { titulo: "Test: óptica geométrica", preguntas: [
      { q: "Un rayo pasa del aire al agua con incidencia oblicua. El rayo refractado…", op: ["se acerca a la normal", "se aleja de la normal", "no se desvía", "se refleja totalmente"], ok: 0, porque: "Entra en un medio de mayor n: sen θ₂ = sen θ₁/1,33 &lt; sen θ₁." },
      { q: "La reflexión total puede ocurrir al pasar la luz de…", op: ["vidrio a aire, con ángulo mayor que el límite", "aire a vidrio con ángulo grande", "agua a vidrio", "aire a agua con incidencia rasante"], ok: 0, porque: "Solo de mayor a menor n y para θ &gt; θ_L." },
      { q: "Al pasar la luz del aire al vidrio, lo que no cambia es…", op: ["la frecuencia", "la longitud de onda", "la velocidad", "el ángulo con la normal"], ok: 0, porque: "La frecuencia la fija la fuente; v = c/n y λ = λ₀/n cambian." },
      { q: "Con el criterio DIN, un objeto real situado a 30 cm de una lente tiene…", op: ["s = −30 cm", "s = +30 cm", "s′ = −30 cm", "f′ = −30 cm"], ok: 0, porque: "La luz viaja hacia la derecha: el objeto real está a la izquierda, s &lt; 0." },
      { q: "Un espejo cóncavo de R = −40 cm tiene una focal…", op: ["f = −20 cm", "f = +20 cm", "f = −40 cm", "f = +40 cm"], ok: 0, porque: "f = R/2 y el centro está a la izquierda: f &lt; 0." },
      { q: "Una lente convergente da una imagen real, invertida y menor cuando el objeto está…", op: ["más allá de 2F", "entre F y la lente", "en F", "entre F y 2F"], ok: 0, porque: "|s| &gt; 2f′ ⇒ imagen entre F′ y 2F′ (cámara)." },
      { q: "Para ver una imagen derecha y mayor con una lupa, el objeto debe estar…", op: ["entre el foco y la lente", "más allá de 2F", "en 2F", "a cualquier distancia"], ok: 0, porque: "Con |s| &lt; f′ la imagen es virtual, derecha y mayor." },
      { q: "Un espejo convexo, con un objeto real, forma siempre una imagen…", op: ["virtual, derecha y menor", "real, invertida y menor", "virtual, invertida y mayor", "real y derecha"], ok: 0, porque: "Por eso se usa de retrovisor: gran campo de visión." },
      { q: "Un miope se corrige con una lente…", op: ["divergente", "convergente", "plano-paralela", "cilíndrica"], ok: 0, porque: "Su ojo converge demasiado; una lente con P &lt; 0 retrasa el foco hasta la retina." },
      { q: "Un rayo atraviesa una lámina de caras paralelas. A la salida…", op: ["es paralelo al incidente, pero desplazado", "se acerca a la normal", "cambia de dirección", "no se desplaza"], ok: 0, porque: "Las dos refracciones se compensan: dirección igual, desplazamiento d &gt; 0." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«Aire → vidrio, θ₁ = 30°: sen θ₂ = 1,5·sen 30° = 0,75; θ₂ = 48,6°».", op: ["n₁ sen θ₁ = n₂ sen θ₂ ⇒ sen θ₂ = sen 30°/1,5; θ₂ = 19,5°", "Es correcto", "θ₂ = 30°·1,5 = 45°", "θ₂ = 30°/1,5 = 20°"], ok: 0, porque: "Se había puesto n₂ en el numerador; al entrar en vidrio el rayo se acerca a la normal." },
      { q: "«El ángulo límite del agua al aire es arcsen(1,33/1) = 71°».", op: ["θ_L = arcsen(n₂/n₁) = arcsen(1/1,33) = 48,8°", "Es correcto", "θ_L = arcsen(1,33·1) = 90°", "No existe para el agua"], ok: 0, porque: "Es n menor entre n mayor; si sale más de 1 no existe." },
      { q: "«Un rayo de aire a vidrio con 80° sufre reflexión total».", op: ["Es imposible: de menor a mayor n siempre hay refracción", "Es correcto", "Sí, porque 80° &gt; 41,8°", "Sí, solo si el vidrio es muy grueso"], ok: 0, porque: "La reflexión total solo va de mayor a menor n." },
      { q: "«Lente divergente de f′ = −20 cm, objeto a 30 cm: 1/s′ = 1/20 + 1/30 ⇒ s′ = 12 cm, imagen real».", op: ["Con f′ = −20 y s = −30: 1/s′ = −1/20 − 1/30 ⇒ s′ = −12 cm, virtual", "Es correcto", "s′ = −50 cm", "s′ = +60 cm"], ok: 0, porque: "Hay que usar los signos DIN: f′ &lt; 0 y s &lt; 0." },
      { q: "«Espejo cóncavo, objeto a 10 cm, f = −20 cm: 1/s′ = −1/20 + 1/10 ⇒ s′ = +20 cm, imagen real».", op: ["s′ &gt; 0 en un espejo es virtual (detrás del espejo)", "Es correcto", "s′ = −20 cm real", "No hay imagen"], ok: 0, porque: "En el espejo, real ⇒ s′ &lt; 0. Aquí el objeto está dentro del foco." },
      { q: "«Una lente de f′ = 25 cm tiene P = 25 D».", op: ["P = 1/0,25 m = 4 D", "Es correcto", "P = 0,25 D", "P = 2,5 D"], ok: 0, porque: "Las dioptrías exigen la focal en metros." },
      { q: "«Una imagen real y derecha de una lente»", op: ["Imposible con un solo elemento y objeto real: real ⇒ invertida", "Es lo habitual en la lupa", "Es lo típico del espejo plano", "Siempre se da con las divergentes"], ok: 0, porque: "Real e invertida van juntas; virtual y derecha, juntas." },
      { q: "«Al pasar del aire al agua el color rojo cambia de frecuencia y por eso se ve más oscuro».", op: ["La frecuencia no cambia; cambian v y λ", "Es correcto", "Cambia la frecuencia pero no la longitud de onda", "Cambia solo la amplitud"], ok: 0, porque: "La frecuencia la fija el emisor." }
    ] },
    tj1: { titulo: "Tarjetas: óptica geométrica", cartas: [
      { a: "Índice de refracción", b: "n = c/v ≥ 1 (aire 1; agua 1,33; vidrio 1,5; diamante 2,42)" },
      { a: "Ley de la reflexión", b: "θ′ = θ, ángulos respecto a la normal" },
      { a: "Ley de Snell", b: "n₁·sen θ₁ = n₂·sen θ₂" },
      { a: "Ángulo límite", b: "sen θ_L = n₂/n₁ (n₁ &gt; n₂); vidrio–aire 41,8°" },
      { a: "Criterio DIN: objeto real", b: "s &lt; 0 (a la izquierda del elemento)" },
      { a: "Ecuación de la lente (DIN)", b: "1/s′ − 1/s = 1/f′; M_L = s′/s" },
      { a: "Ecuación del espejo (DIN)", b: "1/s′ + 1/s = 1/f = 2/R; M_L = −s′/s" },
      { a: "Potencia de una lente", b: "P = 1/f′ (dioptrías, f′ en metros)" },
      { a: "Constructor de lentes", b: "1/f′ = (n − 1)(1/R₁ − 1/R₂)" },
      { a: "Imagen real en una lente / en un espejo", b: "s′ &gt; 0 / s′ &lt; 0" },
      { a: "Espejo plano", b: "virtual, derecha, igual; s′ = −s" },
      { a: "Dioptrio plano (profundidad aparente)", b: "s′ = s·n′/n" },
      { a: "Miopía / hipermetropía", b: "lente divergente (P &lt; 0) / convergente (P &gt; 0)" },
      { a: "Lupa", b: "M = 25 cm/f′ (imagen en el infinito)" }
    ] },
    emp1: { titulo: "Situación y tipo de imagen", consigna: "Une cada situación con la imagen que se forma.", pares: [
      ["Lente convergente, objeto más allá de 2F", "real, invertida, menor"],
      ["Lente convergente, objeto entre F y la lente", "virtual, derecha, mayor (lupa)"],
      ["Lente divergente, objeto real", "virtual, derecha, menor, entre la lente y F′"],
      ["Espejo cóncavo, objeto entre C y F", "real, invertida, mayor"],
      ["Espejo convexo, objeto real", "virtual, derecha, menor, entre el vértice y F"],
      ["Espejo plano", "virtual, derecha, del mismo tamaño"]
    ] },
    cla1: { titulo: "¿Reflexión o refracción?", consigna: "Clasifica cada afirmación según el fenómeno al que corresponde.", categorias: ["Reflexión", "Refracción"], items: [
      { t: "θ′ = θ", c: 0 }, { t: "El rayo vuelve al mismo medio", c: 0 }, { t: "Es lo que hace un espejo", c: 0 },
      { t: "n₁·sen θ₁ = n₂·sen θ₂", c: 1 }, { t: "Cambia la velocidad de la luz", c: 1 }, { t: "Explica la profundidad aparente de una piscina", c: 1 }
    ] },
    orden1: { titulo: "Problema de lente o espejo: los pasos", consigna: "Ordena el método.", items: [
      { t: "Declara el criterio de signos (DIN) y escribe los datos con signo." },
      { t: "Pon todo en las mismas unidades (cm o m)." },
      { t: "Escribe la ecuación del elemento correcto (lente ≠ espejo)." },
      { t: "Despeja s′ y calcula el aumento lateral M_L." },
      { t: "Interpreta: real o virtual, derecha o invertida, mayor o menor." },
      { t: "Dibuja con dos rayos notables y comprueba que coincide." }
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
  var CTE = " (c = 3·10<sup>8</sup> m/s; n<sub>agua</sub> = 1,33; n<sub>vidrio</sub> = 1,5)";
  var DIN = " Criterio DIN.";

  // ---- nivel 1
  X("a1", 1, "Calcula la velocidad de la luz en un vidrio de índice 1,5." + CTE, "v =", 2e8, "m/s", ["v = c/n.", "= 3·10⁸/1,5."], "v = 2,0·10⁸ m/s", { ph: "2*10^8" });
  X("a2", 1, "Calcula la velocidad de la luz en el agua." + CTE, "v =", 3e8 / 1.33, "m/s", ["v = c/n = 3·10⁸/1,33."], "v ≈ 2,26·10⁸ m/s", { ph: "2,26*10^8" });
  X("a3", 1, "En cierto medio la luz va a 2,5·10⁸ m/s. Calcula su índice de refracción (c = 3·10<sup>8</sup> m/s).", "n =", 1.2, "", ["n = c/v = 3·10⁸/2,5·10⁸."], "n = 1,2", { ph: "1,2" });
  X("a4", 1, "Un rayo pasa del aire al vidrio (n = 1,5) con ángulo de incidencia de 30°. Calcula el ángulo de refracción.", "θ₂ =", 19.4712206, "°", ["n₁ sen θ₁ = n₂ sen θ₂ ⇒ sen θ₂ = 1·sen 30°/1,5 = 0,3333.", "θ₂ = arcsen(0,3333)."], "θ₂ ≈ 19,5° (se acerca a la normal)", { ph: "19,5" });
  X("a5", 1, "Calcula el ángulo límite para un rayo que va del vidrio (n = 1,5) al aire.", "θ_L =", 41.8103149, "°", ["sen θ_L = n₂/n₁ = 1/1,5 = 0,6667.", "θ_L = arcsen(0,6667)."], "θ_L ≈ 41,8°", { ph: "41,8" });
  X("a6", 1, "Calcula el ángulo límite para un rayo que va del agua (n = 1,33) al aire.", "θ_L =", 48.7534666, "°", ["sen θ_L = 1/1,33 = 0,7519.", "θ_L = arcsen(0,7519)."], "θ_L ≈ 48,8°", { ph: "48,8" });
  X("a7", 1, "Una luz roja de 700 nm de longitud de onda en el aire entra en un vidrio de n = 1,5. Calcula su longitud de onda en el vidrio.", "λ =", 466.666667, "nm", ["La frecuencia no cambia: λ = λ₀/n.", "= 700/1,5."], "λ ≈ 467 nm", { ph: "467" });
  X("a8", 1, "Te miras en un espejo plano a 2 m de distancia. ¿A qué distancia de ti está tu imagen?", "d =", 4, "m", ["Imagen virtual simétrica: s′ = −s, a 2 m detrás del espejo.", "Distancia total = 2 + 2."], "d = 4 m", { ph: "4" });
  X("a9", 1, "Una lente tiene una potencia de +4 D. Calcula su distancia focal imagen en centímetros.", "f′ =", 25, "cm", ["f′ = 1/P = 1/4 m = 0,25 m."], "f′ = +25 cm (convergente)", { ph: "25" });
  X("a10", 1, "Una lente divergente tiene f′ = −50 cm. Calcula su potencia en dioptrías.", "P =", -2, "D", ["f′ = −0,50 m.", "P = 1/f′ = 1/(−0,5)."], "P = −2 D", { ph: "-2" });
  X("a11", 1, "Un espejo cóncavo tiene 60 cm de radio. Calcula su distancia focal f = R/2." + DIN, "f =", -30, "cm", ["Cóncavo: R = −60 cm (centro a la izquierda).", "f = R/2 = −30 cm."], "f = −30 cm", { ph: "-30" });
  M("a12", 1, "Una lente convergente de f′ = 10 cm forma la imagen de un objeto situado a 30 cm. Calcula la posición de la imagen y el aumento lateral." + DIN,
    [Nn("s′ =", 15, "cm", { ph: "15" }), Nn("M_L =", -0.5, "", { ph: "-0,5" })],
    ["s = −30 cm. 1/s′ = 1/f′ + 1/s = 1/10 − 1/30 = 2/30 ⇒ s′ = +15 cm.", "M_L = s′/s = 15/(−30) = −0,5."], "s′ = +15 cm (real) · M_L = −0,5 (invertida, mitad)");
  X("a13", 1, "Calcula el aumento de una lupa de distancia focal 5 cm (imagen en el infinito).", "M =", 5, "", ["M = 25 cm/f′ = 25/5."], "M = 5", { ph: "5" });
  O("b1", 1, "Un rayo pasa del aire al agua con incidencia oblicua. El rayo refractado…", ["se acerca a la normal", "se aleja de la normal", "no se desvía", "se refleja totalmente"], 0, ["Entra en un medio con mayor n: θ₂ &lt; θ₁."]);
  O("b2", 1, "La reflexión total puede ocurrir cuando la luz pasa de…", ["vidrio a aire con un ángulo mayor que el límite", "aire a vidrio con ángulo grande", "aire a agua", "agua a vidrio"], 0, ["Solo de mayor a menor n y con θ &gt; θ_L."]);
  O("b3", 1, "Una lente convergente, con el objeto más allá de 2F, forma una imagen…", ["real, invertida y menor", "virtual, derecha y mayor", "real, derecha y menor", "virtual, invertida y mayor"], 0, ["|s| &gt; 2f′ ⇒ entre F′ y 2F′."]);
  O("b4", 1, "Una persona miope se corrige con una lente…", ["divergente", "convergente", "con P &gt; 0", "plano-paralela"], 0, ["P &lt; 0 retrasa el foco hasta la retina."]);
  V("v1", 1, "La imagen que forma un espejo plano es real.", false, ["es virtual: los rayos no pasan por ella", "es real porque está a la misma distancia", "es real si el espejo es grande", "depende del objeto"], 0, ["s′ = −s, detrás del espejo."]);
  V("v2", 1, "La frecuencia de la luz cambia al pasar del aire al vidrio.", false, ["la frecuencia no cambia; cambian v y λ", "cambia porque cambia v", "cambia solo la amplitud", "cambia el color"], 0, ["La fija la fuente."]);
  V("v3", 1, "Una lente divergente puede formar una imagen real de un objeto real.", false, ["siempre da imagen virtual, derecha y menor", "sí, si el objeto está lejos", "sí, si el objeto está en el foco", "sí, con un objeto grande"], 0, ["s′ &lt; 0 siempre."]);

  // ---- nivel 2
  X("p1", 2, "Un rayo sale del agua (n = 1,33) al aire con ángulo de incidencia de 30°. Calcula el ángulo de refracción.", "θ₂ =", 41.6823254, "°", ["sen θ₂ = 1,33·sen 30° = 0,665.", "Como 30° &lt; θ_L = 48,8°, hay refracción: θ₂ = arcsen(0,665)."], "θ₂ ≈ 41,7° (se aleja de la normal)", { ph: "41,7" });
  X("p2", 2, "Un pez está a 1,2 m bajo la superficie de un estanque (n = 1,33). ¿A qué profundidad lo ve una persona que mira desde arriba en vertical?", "profundidad =", 1.2 / 1.33, "m", ["Dioptrio plano: s′ = s·n′/n con n = 1,33, n′ = 1.", "s′ = −1,2/1,33."], "Lo ve a 0,90 m (más cerca de la superficie)", { ph: "0,90" });
  X("p3", 2, "Una fibra óptica tiene un núcleo de n = 1,48 y una cubierta de n = 1,46. Calcula el ángulo límite núcleo-cubierta.", "θ_L =", 80.5699921, "°", ["sen θ_L = n₂/n₁ = 1,46/1,48 = 0,9865.", "θ_L = arcsen(0,9865)."], "θ_L ≈ 80,6°: la luz debe llegar muy rasante a la pared", { ph: "80,6" });
  X("p4", 2, "Un rayo incide con 50° sobre una lámina de vidrio (n = 1,5) de 3 cm de espesor, rodeada de aire. Calcula el desplazamiento lateral del rayo al salir.", "d =", 1.15268995, "cm", ["sen θ₂ = sen 50°/1,5 = 0,5107 ⇒ θ₂ = 30,71°.", "d = e·sen(θ₁ − θ₂)/cos θ₂ = 3·sen(19,29°)/cos(30,71°)."], "d ≈ 1,15 cm", { ph: "1,15" });
  M("p5", 2, "Un espejo cóncavo de 40 cm de radio forma la imagen de un objeto situado a 60 cm. Calcula la posición de la imagen y el aumento lateral." + DIN,
    [Nn("s′ =", -30, "cm", { ph: "-30" }), Nn("M_L =", -0.5, "", { ph: "-0,5" })],
    ["R = −40 ⇒ f = −20 cm; s = −60 cm.", "1/s′ = 1/f − 1/s = −1/20 + 1/60 = −2/60 ⇒ s′ = −30 cm (real).", "M_L = −s′/s = −(−30)/(−60) = −0,5."], "s′ = −30 cm (real, delante del espejo) · M_L = −0,5 (invertida, menor)");
  M("p6", 2, "Un espejo convexo de 30 cm de radio forma la imagen de un objeto a 45 cm. Calcula la posición de la imagen y el aumento lateral." + DIN,
    [Nn("s′ =", 11.25, "cm", { ph: "11,25" }), Nn("M_L =", 0.25, "", { ph: "0,25" })],
    ["R = +30 ⇒ f = +15 cm; s = −45 cm.", "1/s′ = 1/f − 1/s = 1/15 + 1/45 = 4/45 ⇒ s′ = +11,25 cm (virtual).", "M_L = −s′/s = −11,25/(−45) = +0,25."], "s′ = +11,25 cm (virtual, detrás) · M_L = +0,25 (derecha, cuarta parte)");
  M("p7", 2, "Una lente convergente de f′ = 20 cm forma la imagen de un objeto a 50 cm. Calcula s′ y el aumento lateral." + DIN,
    [Nn("s′ =", 100 / 3, "cm", { ph: "33,3" }), Nn("M_L =", -2 / 3, "", { ph: "-0,667" })],
    ["s = −50 cm. 1/s′ = 1/20 − 1/50 = 3/100 ⇒ s′ = +33,3 cm.", "M_L = 33,3/(−50) = −0,667."], "s′ = +33,3 cm (real) · M_L = −0,667 (invertida, menor)");
  M("p8", 2, "Una lente divergente de f′ = −15 cm forma la imagen de un objeto a 30 cm. Calcula s′ y el aumento lateral." + DIN,
    [Nn("s′ =", -10, "cm", { ph: "-10" }), Nn("M_L =", 1 / 3, "", { ph: "0,333" })],
    ["s = −30 cm. 1/s′ = −1/15 − 1/30 = −3/30 ⇒ s′ = −10 cm.", "M_L = −10/(−30) = +1/3."], "s′ = −10 cm (virtual, delante de la lente) · M_L = +0,333 (derecha, menor)");
  X("p9", 2, "Un objeto de 4 cm de altura está a 15 cm de una lente convergente de f′ = 10 cm. Calcula la altura de la imagen (con su signo)." + DIN, "y′ =", -8, "cm", ["s = −15: 1/s′ = 1/10 − 1/15 = 1/30 ⇒ s′ = +30 cm.", "M_L = 30/(−15) = −2.", "y′ = M_L·y = −2·4."], "y′ = −8 cm (real, invertida, doble)", { ph: "-8" });
  X("p10", 2, "Una lente biconvexa de vidrio (n = 1,5) tiene radios R₁ = +20 cm y R₂ = −20 cm. Calcula su potencia.", "P =", 5, "D", ["1/f′ = (n − 1)(1/R₁ − 1/R₂) = 0,5·(1/0,20 + 1/0,20) = 0,5·10 = 5 m⁻¹."], "P = +5 D (f′ = 20 cm)", { ph: "5" });
  X("p11", 2, "Un miope no ve nítidamente nada más allá de 50 cm. Calcula la potencia de la lente (pegada al ojo) que le corrige la visión lejana." + DIN, "P =", -2, "D", ["Objeto en el infinito ⇒ imagen virtual en el punto remoto: s′ = −0,50 m.", "1/f′ = 1/s′ − 1/s = −1/0,50 − 0 = −2 D."], "P = −2 D (divergente)", { ph: "-2" });
  X("p12", 2, "Un hipermétrope tiene el punto próximo a 100 cm. Calcula la potencia de la lente (pegada al ojo) para que pueda leer a 25 cm." + DIN, "P =", 3, "D", ["s = −0,25 m; imagen virtual en el punto próximo: s′ = −1,00 m.", "1/f′ = 1/s′ − 1/s = −1 + 4 = +3 D."], "P = +3 D (convergente)", { ph: "3" });
  X("p13", 2, "Calcula el aumento de una lupa de 2,5 cm de distancia focal con la imagen en el infinito.", "M =", 10, "", ["M = 25 cm/f′ = 25/2,5."], "M = 10", { ph: "10" });
  X("p14", 2, "Una superficie esférica de agua (n = 1,33), de radio +10 cm (convexa hacia el aire), separa el aire del agua. Un objeto en el aire está a 40 cm del vértice. Calcula la posición de la imagen." + DIN, "s′ =", 166.25, "cm", ["n = 1, n′ = 1,33, R = +10 cm, s = −40 cm.", "n′/s′ = n/s + (n′ − n)/R = −1/40 + 0,33/10 = 0,008.", "s′ = 1,33/0,008."], "s′ = +166 cm (real, dentro del agua)", { ph: "166,25" });
  X("p15", 2, "Un rayo incide desde el aire con 45° y se refracta con 30°. Calcula el índice de refracción del segundo medio.", "n =", Math.SQRT2, "", ["n₂ = n₁ sen θ₁/sen θ₂ = sen 45°/sen 30°.", "= 0,7071/0,5."], "n ≈ 1,41", { ph: "1,41" });
  O("q1", 2, "Un espejo cóncavo forma una imagen real e invertida de un objeto real cuando este está…", ["más allá del foco", "entre el foco y el espejo", "en el vértice", "en cualquier posición"], 0, ["Solo si |s| &gt; |f| se cumple s′ &lt; 0 (real)."]);
  O("q2", 2, "En una lente, M_L = −2 significa que la imagen es…", ["invertida y de doble tamaño", "derecha y de doble tamaño", "invertida y de mitad de tamaño", "derecha y de mitad de tamaño"], 0, ["El signo − es invertida; |M_L| = 2 es doble."]);
  V("v4", 2, "El ángulo límite agua–aire es mayor que el vidrio–aire.", true, ["48,8° &gt; 41,8°, porque n del agua es menor", "porque el agua tiene mayor n", "porque el agua es más densa", "son iguales"], 0, ["θ_L = arcsen(1/n): menor n, mayor ángulo."]);
  V("v5", 2, "Si un rayo incide perpendicularmente a la superficie de separación, se desvía al entrar en otro medio.", false, ["θ₁ = 0° ⇒ θ₂ = 0°: no se desvía, aunque cambie v", "se desvía hacia la normal", "se desvía más cuanto mayor es n", "se refleja totalmente"], 0, ["sen 0° = 0."]);
  V("v6", 2, "Un espejo convexo forma, de un objeto real, una imagen virtual, derecha y menor.", true, ["con f &gt; 0, s′ &gt; 0 y 0 &lt; M_L &lt; 1 siempre", "real e invertida", "mayor y derecha", "depende de la distancia"], 0, ["Retrovisores y espejos de seguridad."]);

  // ---- nivel 3
  M("r1", 3, "Se usa una lente convergente de f′ = 12 cm como lupa: un objeto de 3 cm se coloca a 8 cm de la lente. Calcula la posición y el tamaño de la imagen (con su signo)." + DIN,
    [Nn("s′ =", -24, "cm", { ph: "-24" }), Nn("y′ =", 9, "cm", { ph: "9" })],
    ["s = −8 cm. 1/s′ = 1/12 − 1/8 = −1/24 ⇒ s′ = −24 cm (virtual).", "M_L = s′/s = −24/(−8) = +3 ⇒ y′ = 3·3 = +9 cm."], "s′ = −24 cm (virtual, del mismo lado que el objeto) · y′ = +9 cm (derecha, triple)");
  M("r2", 3, "Una lente convergente de f′₁ = 20 cm y otra de f′₂ = 10 cm están separadas 50 cm. Un objeto está a 30 cm delante de la primera. Calcula la posición de la imagen final respecto a la segunda lente y el aumento lateral total." + DIN,
    [Nn("s′₂ =", 5, "cm", { ph: "5" }), Nn("M_L =", -1, "", { ph: "-1" })],
    ["Lente 1: s₁ = −30. 1/s′₁ = 1/20 − 1/30 = 1/60 ⇒ s′₁ = +60 cm; M₁ = 60/(−30) = −2.", "La imagen está a 60 cm de L₁, o sea 10 cm <b>detrás</b> de L₂: es objeto virtual, s₂ = +10 cm.", "1/s′₂ = 1/10 + 1/10 = 1/5 ⇒ s′₂ = +5 cm; M₂ = 5/10 = +0,5.", "M_L = M₁·M₂ = −2·0,5 = −1."], "s′₂ = +5 cm (real) · M_L = −1 (invertida, mismo tamaño)");
  M("r3", 3, "Un espejo cóncavo forma una imagen real e invertida tres veces mayor que un objeto situado a 20 cm del espejo. Calcula la posición de la imagen y el radio de curvatura." + DIN,
    [Nn("s′ =", -60, "cm", { ph: "-60" }), Nn("R =", -30, "cm", { ph: "-30" })],
    ["M_L = −3 = −s′/s ⇒ s′ = 3s = 3·(−20) = −60 cm (real).", "1/f = 1/s′ + 1/s = −1/60 − 1/20 = −4/60 ⇒ f = −15 cm.", "R = 2f = −30 cm."], "s′ = −60 cm · f = −15 cm · R = −30 cm (cóncavo)");
  X("r4", 3, "Una fibra óptica tiene un núcleo de n = 1,50 y una cubierta de n = 1,40. Calcula el ángulo límite y razona si una luz que llega a la pared con 75° queda guiada.", "θ_L =", 68.9605302, "°", ["sen θ_L = 1,40/1,50 = 0,9333 ⇒ θ_L = 69,0°.", "75° &gt; 69,0° y n₁ &gt; n₂: hay reflexión total y la luz queda guiada."], "θ_L ≈ 69,0°: con 75° sí hay reflexión total", { ph: "69,0" });
  M("r5", 3, "Una lente plano-convexa de vidrio (n = 1,5) tiene una cara de radio R₁ = +15 cm y la otra plana. Calcula su distancia focal y su potencia.",
    [Nn("f′ =", 30, "cm", { ph: "30" }), Nn("P =", 10 / 3, "D", { ph: "3,33" })],
    ["R₂ = ∞ ⇒ 1/R₂ = 0.", "1/f′ = (n − 1)/R₁ = 0,5/0,15 = 3,333 m⁻¹ ⇒ f′ = 0,30 m.", "P = 1/f′ = 3,33 D."], "f′ = +30 cm · P = +3,33 D");
  M("r6", 3, "Calcula los ángulos límite del diamante (n = 2,42) al aire y al agua (n = 1,33).",
    [Nn("θ_L(aire) =", 24.4074689, "°", { ph: "24,4" }), Nn("θ_L(agua) =", 33.3386688, "°", { ph: "33,3" })],
    ["Al aire: sen θ_L = 1/2,42 = 0,4132.", "Al agua: sen θ_L = 1,33/2,42 = 0,5496."], "24,4° (aire) y 33,3° (agua): el diamante «atrapa» la luz y por eso brilla");
  M("r7", 3, "Un haz pasa del agua (n = 1,33) al vidrio (n = 1,5) con 30° de incidencia, y después el vidrio sale al aire. Calcula el ángulo de refracción en el vidrio y el que forma el rayo al salir al aire (lámina plana, caras paralelas).",
    [Nn("θ_vidrio =", 26.3167551, "°", { ph: "26,3" }), Nn("θ_aire =", 41.6823254, "°", { ph: "41,7" })],
    ["En el vidrio: sen θ₂ = 1,33·sen 30°/1,5 = 0,4433 ⇒ θ₂ = 26,3°.", "Al aire: 1,5·sen 26,3° = 1·sen θ₃ ⇒ sen θ₃ = 0,665 ⇒ θ₃ = 41,7°.", "Es el mismo que si pasara del agua al aire directamente: la lámina intermedia no importa."], "26,3° en el vidrio y 41,7° en el aire");
  R("c1", "Razone en qué condiciones se produce la reflexión total y calcule el ángulo límite para un rayo que pasa del vidrio (n = 1,5) al aire. Dé una aplicación.",
    [{ t: "Solo si la luz va de un medio de mayor n a uno de menor n", p: 0.25 }, { t: "Y el ángulo de incidencia supera el límite: sen θ_L = n₂/n₁", p: 0.25 }, { t: "θ_L = arcsen(1/1,5) = 41,8°; para θ mayor no hay refractado", p: 0.25 }, { t: "Aplicación: fibra óptica, prismáticos o catadióptricos", p: 0.25 }],
    ["Aplica Snell con θ₂ = 90°."], "La reflexión total exige n₁ &gt; n₂ y θ &gt; θ_L, con sen θ_L = n₂/n₁. Vidrio–aire: θ_L = arcsen(1/1,5) = 41,8°. Con incidencias mayores no hay rayo refractado y toda la luz se refleja. Se usa en fibras ópticas y en los prismas de los prismáticos.");
  R("c2", "Una lente convergente forma imágenes distintas según la posición del objeto. Describa, con ayuda de un esquema de rayos, la imagen para un objeto situado más allá de 2F y para uno situado entre F y la lente. ¿Qué aplicación tiene cada caso?",
    [{ t: "Declara el criterio de signos y los rayos notables (paralelo, centro, foco)", p: 0.25 }, { t: "Más allá de 2F: imagen real, invertida y menor, entre F′ y 2F′", p: 0.25 }, { t: "Entre F y la lente: virtual, derecha y mayor, del mismo lado que el objeto", p: 0.25 }, { t: "Aplicaciones: cámara/ojo (real) y lupa (virtual)", p: 0.25 }],
    ["Dibuja el eje, F y F′."], "Con |s| &gt; 2f′ la imagen es real, invertida y menor (cámara, ojo). Con |s| &lt; f′ los rayos salen divergentes y sus prolongaciones forman una imagen virtual, derecha y mayor: la lupa. La ecuación 1/s′ − 1/s = 1/f′ lo confirma con los signos de s′ y M_L.");
  R("c3", "Explique en qué consisten la miopía y la hipermetropía, dónde se forma la imagen en cada caso y con qué tipo de lente se corrige.",
    [{ t: "Miopía: imagen de objetos lejanos delante de la retina; punto remoto a distancia finita", p: 0.25 }, { t: "Hipermetropía: foco detrás de la retina; punto próximo lejano", p: 0.25 }, { t: "Miopía: lente divergente (P &lt; 0); hipermetropía: convergente (P &gt; 0)", p: 0.25 }, { t: "La lente forma una imagen virtual en el punto remoto o próximo, y el ojo la enfoca", p: 0.25 }],
    ["Piensa dónde cae el foco respecto a la retina."], "El miope converge demasiado: el foco cae antes de la retina; se corrige con una lente divergente que forme la imagen virtual en su punto remoto. El hipermétrope converge poco: el foco cae tras la retina; se corrige con una lente convergente que acerque la imagen virtual a su punto próximo.");
  R("c4", "Explique la diferencia entre imagen real y virtual y cómo se distingue en una lente y en un espejo con el criterio de signos DIN. Cite un ejemplo de cada una.",
    [{ t: "Real: los rayos pasan por ella (se puede proyectar); virtual: solo sus prolongaciones", p: 0.25 }, { t: "Lente: real si s′ &gt; 0 (a la derecha)", p: 0.25 }, { t: "Espejo: real si s′ &lt; 0 (delante); virtual si s′ &gt; 0", p: 0.25 }, { t: "Ejemplos: cine o retina (real); espejo del baño o lupa (virtual)", p: 0.25 }],
    ["Piensa a qué lado llega la luz."], "Una imagen real se forma donde se cruzan los rayos y puede recogerse en una pantalla (cine, retina). Una virtual está donde se cruzan sus prolongaciones (espejo plano, lupa). En DIN: lente real si s′ &gt; 0; espejo real si s′ &lt; 0, porque la luz llega a la izquierda.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Óptica geométrica: las fórmulas", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Índice de refracción", "n = c/v"], ["Reflexión", "θ′ = θ"], ["Snell", "n₁ sen θ₁ = n₂ sen θ₂"],
        ["Ángulo límite", "sen θ_L = n₂/n₁ (n₁ > n₂)"], ["Lente (DIN)", "1/s′ − 1/s = 1/f′ ; M_L = s′/s"], ["Espejo (DIN)", "1/s′ + 1/s = 1/f = 2/R ; M_L = −s′/s"],
        ["Potencia", "P = 1/f′ (D)"], ["Constructor de lentes", "1/f′ = (n − 1)(1/R₁ − 1/R₂)"], ["Dioptrio", "n′/s′ − n/s = (n′ − n)/R"], ["Lupa", "M = 25 cm/f′"]
      ] } },
    { titulo: "Cómo leer la imagen (DIN)", ancha: true,
      tabla: { cab: ["Pregunta", "Respuesta"], filas: [["¿Real? (lente)", "s′ > 0"], ["¿Real? (espejo)", "s′ < 0"], ["¿Derecha?", "M_L > 0"], ["¿Mayor?", "|M_L| > 1"]] } },
    { titulo: "Resolver un problema de lente o espejo",
      pasos: ["Declara el criterio (DIN) y los datos con signo.", "Mismas unidades (cm o m).", "Ecuación del elemento (lente ≠ espejo).", "Despeja s′ y calcula M_L.", "Interpreta con las cuatro preguntas.", "Dibuja dos rayos notables."],
      nota: "Real e invertida van juntas; virtual y derecha, juntas." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Medir los ángulos desde la superficie", bien: "Desde la normal", por: "Snell lo exige." },
        { mal: "Reflexión total del aire al vidrio", bien: "Solo de mayor a menor n", por: "Si no, sen θ₂ < 1 siempre." },
        { mal: "Objeto real con s > 0", bien: "s < 0 en DIN", por: "Está a la izquierda." },
        { mal: "Potencia de f′ = 25 cm: 25 D", bien: "4 D", por: "f′ en metros." },
        { mal: "Espejo: imagen real con s′ > 0", bien: "s′ < 0", por: "La luz vuelve a la izquierda." },
        { mal: "Miope con lente convergente", bien: "Divergente (P < 0)", por: "Su ojo converge de más." }
      ] }
  ];

  var nuevas = B.parte.fis7a.nuevas;
  nuevas.push({ h: "14. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar qué imagen da cada situación, distinguir reflexión de refracción y recordar el método de los problemas.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t7", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis7a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
