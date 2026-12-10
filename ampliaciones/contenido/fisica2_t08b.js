/* ============================================================
   Física II · ampliaciones · Tema 8 (parte B): Relatividad especial
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (las de los exámenes de Madrid): c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C; mₑ = 9,1·10⁻³¹ kg; m_p = 1,67·10⁻²⁷ kg;
   1 u = 1,66·10⁻²⁷ kg; h = 6,63·10⁻³⁴ J·s.
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t8.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t8/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "Los <b>dos postulados</b> (1905): las leyes de la física son iguales en todos los sistemas inerciales y la luz va a <b>c</b> para todos. Michelson-Morley (1887) no detectó el éter; la suma galileana de velocidades falla con la luz.",
    "<b>γ = 1/√(1 − v²/c²) ≥ 1</b>. Para v ≪ c, γ ≈ 1 y la física de Newton vale; solo se nota cerca de c.",
    "<b>Dilatación del tiempo</b>: Δt = γ·Δt₀. El tiempo <b>propio</b> Δt₀ lo mide el reloj que está presente en los dos sucesos. <b>Contracción</b>: L = L₀/γ, solo a lo largo del movimiento; L₀ es la longitud medida en reposo.",
    "<b>E₀ = mc²</b>; <b>E = γmc²</b>; <b>E<sub>c</sub> = (γ − 1)mc²</b> (≈ ½mv² si v ≪ c); <b>p = γmv</b>; <b>E² = (pc)² + (mc²)²</b>. La masa m no cambia con v.",
    "1 eV = 1,6·10⁻¹⁹ J; 1 MeV = 1,6·10⁻¹³ J. Con c = 3·10⁸: m<sub>e</sub>c² = 0,512 MeV; m<sub>p</sub>c² = 939 MeV. Ningún cuerpo con masa alcanza c."
  ];

  var vistazo = {
    titulo: "Relatividad especial",
    autores: [
      { n: "Qué estudia", f: "cómo medimos tiempos, longitudes y energías cuando hay velocidades cercanas a c", l: "c (m/s) · γ (sin unidades) · Δt (s) · L (m) · E (J, eV) · p (kg·m/s)" },
      { n: "Michelson y Morley", f: "1887", l: "no detectan el «viento de éter»" },
      { n: "Albert Einstein", f: "1905", l: "relatividad especial y E = mc²" },
      { n: "Muones atmosféricos", f: "1941", l: "Rossi y Hall miden su vida más larga: prueba directa de la dilatación" }
    ],
    obras: ["c = 3·10⁸ m/s", "1 eV = 1,6·10⁻¹⁹ J", "m<sub>e</sub>c² = 0,512 MeV"],
    bloques: [
      { t: "Postulados", frases: ["Mismas leyes físicas en todo sistema inercial.", "La luz en el vacío va a <b>c</b> para todos.", "Michelson-Morley: sin éter, sin «viento»."],
        tabla: { cab: ["Galileo", "Einstein"], filas: [["velocidades se suman", "la luz va a c siempre"], ["t y L absolutos", "t y L dependen del observador"]] } },
      { t: "Factor γ y tiempo", frases: ["<b>γ = 1/√(1 − v²/c²) ≥ 1</b>.", "<b>Δt = γ·Δt₀</b>: el reloj en movimiento va lento.", "Si v ≪ c, γ ≈ 1."],
        tabla: { cab: ["Tiempo propio Δt₀", "Tiempo medido Δt"], filas: [["un reloj, en los dos sucesos", "dos relojes en dos lugares"], ["el más corto", "mayor: γ·Δt₀"]] } },
      { t: "Longitud", frases: ["<b>L = L₀/γ</b> solo en la dirección del movimiento.", "L₀ (propia): medida en reposo, la máxima.", "Es recíproca; los muones llegan por ella."] },
      { t: "Masa y energía", frases: ["<b>E₀ = mc²</b>: la masa en reposo es energía.", "<b>E = γmc²</b>; <b>E<sub>c</sub> = (γ − 1)mc²</b>.", "m no cambia; E y p sí."],
        tabla: { cab: ["Relativista", "Si v ≪ c"], filas: [["(γ − 1)mc²", "½mv²"], ["γmv", "mv"], ["γmc²", "mc² + ½mv²"]] } },
      { t: "Momento y energía", frases: ["<b>p = γmv</b>.", "<b>E² = (pc)² + (mc²)²</b>.", "Fotón: m = 0 ⇒ <b>E = pc</b>."],
        tabla: { cab: ["Fórmula", "Sirve para"], filas: [["γ = 1 + E<sub>c</sub>/E₀", "hallar v desde la energía"], ["v = c√(1 − 1/γ²)", "hallar v desde γ"]] } },
      { t: "Unidades", frases: ["1 eV = 1,6·10⁻¹⁹ J; 1 MeV = 1,6·10⁻¹³ J.", "J → MeV: divide entre 1,6·10⁻¹³.", "Masas en MeV/c²; 1 u ≈ 931 MeV/c²."] }
    ],
    resumen: [
      "<b>c</b> es igual para todos; <b>t y L</b> dependen del observador.",
      "<b>Δt = γΔt₀</b> y <b>L = L₀/γ</b>: identifica antes qué es lo propio.",
      "<b>E = γmc²</b>; <b>E<sub>c</sub> = (γ − 1)mc²</b>; la masa no crece.",
      "Si v ≪ c, vuelve la mecánica de Newton."
    ],
    conecta: [
      { con: "Tema 7 (inducción y ondas EM):", rel: "las ecuaciones de Maxwell fijan c; de ahí Einstein." },
      { con: "Tema 9 (física cuántica) y tema 10 (nuclear):", rel: "E = mc² y eV/MeV; defecto de masa, fusión y fisión." },
      { con: "Física y Química I (cinemática y energía):", rel: "las fórmulas de Newton son el límite v ≪ c." },
      { con: "Matemáticas II (límites):", rel: "γ → ∞ cuando v → c; desarrollo γ ≈ 1 + v²/2c²." }
    ],
    claves: [
      ["Sistema inercial", "el que no acelera ni gira: v constante respecto a otro"],
      ["Postulados de Einstein", "relatividad de las leyes físicas y constancia de c"],
      ["Factor de Lorentz γ", "γ = 1/√(1 − v²/c²) ≥ 1"],
      ["Tiempo propio", "el medido por el reloj presente en ambos sucesos"],
      ["Dilatación del tiempo", "Δt = γ·Δt₀: el reloj que se mueve va más lento"],
      ["Longitud propia", "la medida en el sistema de reposo del objeto: la mayor"],
      ["Contracción de la longitud", "L = L₀/γ, solo a lo largo del movimiento"],
      ["Energía en reposo", "E₀ = mc²"],
      ["Energía cinética relativista", "E<sub>c</sub> = (γ − 1)mc²"],
      ["Electronvoltio", "1 eV = 1,6·10⁻¹⁹ J, energía de un electrón con 1 V"]
    ],
    cita: { txt: "γ casi no se mueve hasta 0,5c y luego se dispara.", autor: "Dato para recordar", obra: "γ(0,6c) = 1,25 · γ(0,8c) = 5/3 · γ(0,99c) = 7,09" }
  };

  var datos = {
    quiz1: { titulo: "Test: relatividad especial", preguntas: [
      { q: "El resultado del experimento de Michelson-Morley fue que…", op: ["la velocidad de la luz es la misma en todas las direcciones: no hay «viento de éter»", "la luz va más rápida a favor del movimiento de la Tierra", "la luz necesita un medio para propagarse", "la velocidad de la luz depende de la época del año"], ok: 0, porque: "No se desplazaron las franjas: la luz va a c en todas direcciones." },
      { q: "Una nave que viaja a 0,9c enciende un faro hacia delante. Un observador en la Tierra mide la luz a…", op: ["c", "1,9c", "0,1c", "0,9c"], ok: 0, porque: "Segundo postulado: c es igual para todos." },
      { q: "Un reloj en movimiento respecto a ti, comparado con el tuyo…", op: ["va más lento: Δt = γΔt₀", "va más rápido", "va igual", "se para siempre"], ok: 0, porque: "Dilatación del tiempo, con γ ≥ 1." },
      { q: "El tiempo propio entre dos sucesos es el medido por…", op: ["un solo reloj, presente en ambos sucesos", "el observador más rápido", "dos relojes sincronizados en lugares distintos", "el observador en la Tierra siempre"], ok: 0, porque: "Es el intervalo mínimo; los demás miden γ veces más." },
      { q: "Para v = 0,6c, γ vale…", op: ["1,25", "1,6", "0,8", "1,67"], ok: 0, porque: "1/√(1 − 0,36) = 1/0,8 = 1,25." },
      { q: "Una regla se mueve a gran velocidad a lo largo de su longitud. Un observador en reposo mide…", op: ["menos que la longitud propia", "más que la longitud propia", "lo mismo", "cero siempre"], ok: 0, porque: "L = L₀/γ ≤ L₀." },
      { q: "La energía cinética relativista de una partícula es…", op: ["(γ − 1)mc²", "½mv²", "γmc²", "mc²"], ok: 0, porque: "E − E₀ = γmc² − mc²." },
      { q: "¿Qué ocurre con la masa m de una partícula al aumentar su velocidad?", op: ["no cambia; aumentan su energía total y su momento", "aumenta como γm", "disminuye", "se convierte en energía"], ok: 0, porque: "m es una propiedad de la partícula; E = γmc² y p = γmv crecen." },
      { q: "Los muones llegan al suelo aunque su vida media es de 2,2 µs porque…", op: ["su tiempo se dilata para el observador terrestre (o la atmósfera se contrae para ellos)", "viajan más rápido que la luz", "su masa disminuye", "viven más en el aire que en el vacío"], ok: 0, porque: "Dos descripciones del mismo hecho: dilatación del tiempo o contracción de la longitud." },
      { q: "1 MeV equivale a…", op: ["1,6·10⁻¹³ J", "1,6·10⁻¹⁹ J", "1,6·10⁻²⁵ J", "10⁶ J"], ok: 0, porque: "10⁶ eV · 1,6·10⁻¹⁹ J/eV." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«La luz de una nave a 0,5c, lanzada hacia delante, viaja a 1,5c para la Tierra».", op: ["Va a c para todos los observadores", "Es correcto", "Va a 0,5c", "Va a 2c"], ok: 0, porque: "La constancia de c es el segundo postulado." },
      { q: "«Dos relojes en la Tierra miden el tiempo propio entre la salida y llegada de un tren».", op: ["El propio lo mide el reloj del tren (está presente en ambos sucesos); los de la Tierra miden más", "Es correcto", "El propio es el mayor", "No hay tiempo propio"], ok: 0, porque: "El tiempo propio es el del reloj que viaja con los sucesos." },
      { q: "«Un objeto en movimiento se hace más ancho y más largo».", op: ["Solo se contrae, y solo a lo largo del movimiento", "Es correcto", "Se contrae en las tres direcciones", "Se dilata a lo largo"], ok: 0, porque: "La contracción es L = L₀/γ en la dirección de v." },
      { q: "«La masa de un electrón a 0,8c es 1,67 veces mayor que la de reposo».", op: ["La masa no cambia; su energía total es γmc² = 1,67·mc²", "Es correcto", "La masa se duplica", "La masa se anula"], ok: 0, porque: "m es invariante." },
      { q: "«A 0,6c la energía cinética es ½mv²».", op: ["Hay que usar (γ − 1)mc²; ½mv² se queda corta (un 28 %)", "Es correcto", "Es mv²", "Es γ·½mv²"], ok: 0, porque: "Con γ = 1,25: (γ−1)mc² = 0,25mc², frente a 0,18mc² clásica." },
      { q: "«γ = √(1 − v²/c²)».", op: ["γ = 1/√(1 − v²/c²) ≥ 1", "Es correcto", "γ = 1 − v²/c²", "γ = √(1 + v²/c²)"], ok: 0, porque: "γ está en el denominador de la raíz: es ≥ 1." },
      { q: "«Pasar de J a MeV: se divide entre 1,6·10⁻¹⁹».", op: ["Entre 1,6·10⁻¹³ (eso da eV, no MeV)", "Es correcto", "Se multiplica por 1,6·10⁻¹³", "Se divide entre 10⁶ solo"], ok: 0, porque: "1 MeV = 10⁶·1,6·10⁻¹⁹ = 1,6·10⁻¹³ J." },
      { q: "«Un cuerpo con masa puede alcanzar c con suficiente energía».", op: ["Haría falta energía infinita: E = γmc² → ∞", "Es correcto", "Solo en el vacío", "Sí, a 1,01c"], ok: 0, porque: "γ → ∞ cuando v → c." }
    ] },
    tj1: { titulo: "Tarjetas: relatividad especial", cartas: [
      { a: "Postulados de Einstein", b: "Leyes iguales en sistemas inerciales; c igual para todos" },
      { a: "Factor de Lorentz", b: "γ = 1/√(1 − v²/c²) ≥ 1" },
      { a: "Dilatación del tiempo", b: "Δt = γ·Δt₀ (Δt₀: tiempo propio)" },
      { a: "Contracción de la longitud", b: "L = L₀/γ (L₀: longitud propia)" },
      { a: "Energía en reposo", b: "E₀ = mc²" },
      { a: "Energía total", b: "E = γmc²" },
      { a: "Energía cinética relativista", b: "E_c = (γ − 1)mc²" },
      { a: "Momento relativista", b: "p = γmv" },
      { a: "Relación E–p", b: "E² = (pc)² + (mc²)²; fotón: E = pc" },
      { a: "Velocidad desde γ", b: "v = c·√(1 − 1/γ²)" },
      { a: "1 eV / 1 MeV", b: "1,6·10⁻¹⁹ J / 1,6·10⁻¹³ J" },
      { a: "Energía en reposo del electrón", b: "m_e c² = 8,19·10⁻¹⁴ J = 0,512 MeV" },
      { a: "Energía en reposo del protón", b: "m_p c² = 1,50·10⁻¹⁰ J = 939 MeV" },
      { a: "γ para 0,6c y 0,8c", b: "1,25 y 5/3 ≈ 1,667" }
    ] },
    emp1: { titulo: "Concepto y definición", consigna: "Une cada concepto con su significado.", pares: [
      ["Tiempo propio", "el medido por el reloj presente en los dos sucesos"],
      ["Longitud propia", "la medida en el sistema de reposo del objeto"],
      ["Sistema inercial", "el que se mueve con velocidad constante"],
      ["Defecto de masa", "masa que se convierte en energía: E = Δm·c²"],
      ["Electronvoltio", "1,6·10⁻¹⁹ J"],
      ["MeV/c²", "unidad de masa para partículas"]
    ] },
    cla1: { titulo: "¿Clásica o relativista?", consigna: "Clasifica cada afirmación según la física que la sostiene.", categorias: ["Física clásica (Galileo-Newton)", "Relatividad especial"], items: [
      { t: "Las velocidades se suman siempre", c: 0 }, { t: "El tiempo es el mismo para todos", c: 0 }, { t: "Ec = ½mv² siempre", c: 0 },
      { t: "La luz va a c para todos los observadores", c: 1 }, { t: "El reloj en movimiento va más lento", c: 1 }, { t: "E = γmc²", c: 1 }
    ] },
    orden1: { titulo: "Problema de energía relativista: los pasos", consigna: "Ordena el método.", items: [
      { t: "Pasa los datos al SI y decide en qué unidades se piden los resultados (J o MeV)." },
      { t: "Calcula la energía en reposo E₀ = mc²." },
      { t: "Calcula γ a partir de v (o de E_c/E₀ + 1)." },
      { t: "Obtén E = γE₀, E_c = (γ − 1)E₀ o p = γmv, según lo que pida." },
      { t: "Comprueba con E² = (pc)² + E₀² o con el límite v ≪ c." },
      { t: "Interpreta el resultado con una frase y unidades." }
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
  var CTE = " (c = 3·10<sup>8</sup> m/s)";
  var CTEE = " (c = 3·10<sup>8</sup> m/s; e = 1,6·10<sup>−19</sup> C; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg)";
  var CTEP = " (c = 3·10<sup>8</sup> m/s; e = 1,6·10<sup>−19</sup> C; m<sub>p</sub> = 1,67·10<sup>−27</sup> kg)";

  // ---- nivel 1
  X("a1", 1, "Calcula el factor de Lorentz γ de una nave que viaja a v = 0,6c.", "γ =", 1.25, "", ["γ = 1/√(1 − 0,6²) = 1/√0,64 = 1/0,8."], "γ = 1,25", { ph: "1,25" });
  X("a2", 1, "Calcula γ para v = 0,8c.", "γ =", 1.6666667, "", ["γ = 1/√(1 − 0,64) = 1/0,6."], "γ = 1,667 (= 5/3)", { ph: "1,667" });
  X("a3", 1, "Calcula γ para una partícula que viaja a 0,5c.", "γ =", 1.1547005, "", ["γ = 1/√(1 − 0,25) = 1/√0,75."], "γ = 1,155", { ph: "1,155" });
  X("a4", 1, "Un reloj viaja a 0,6c y mide un intervalo propio de 4 s. ¿Cuánto dura ese intervalo para un observador en reposo?", "Δt =", 5, "s", ["γ = 1,25 (a 0,6c).", "Δt = γ·Δt₀ = 1,25·4."], "Δt = 5 s", { ph: "5" });
  X("a5", 1, "Un fenómeno dura 10 s medido por un observador en la Tierra; ocurre en una nave que viaja a 0,8c. ¿Cuánto dura medido en la nave (tiempo propio)?", "Δt₀ =", 6, "s", ["Δt = γΔt₀ con γ = 5/3.", "Δt₀ = Δt/γ = 10/1,667."], "Δt₀ = 6 s", { ph: "6" });
  X("a6", 1, "Un tren tiene una longitud propia de 50 m y viaja a 0,6c. ¿Cuánto mide para un observador en el andén?", "L =", 40, "m", ["γ = 1,25.", "L = L₀/γ = 50/1,25."], "L = 40 m", { ph: "40" });
  X("a7", 1, "Calcula la energía en reposo de 1 kg de materia." + CTE, "E₀ =", 9e16, "J", ["E₀ = mc² = 1·(3·10⁸)² = 9·10¹⁶ J."], "E₀ = 9·10¹⁶ J", { ph: "9*10^16" });
  X("a8", 1, "Calcula la energía en reposo del electrón en julios." + CTEE, "E₀ =", 8.19e-14, "J", ["E₀ = 9,1·10⁻³¹·(3·10⁸)² = 9,1·10⁻³¹·9·10¹⁶."], "E₀ = 8,19·10⁻¹⁴ J", { ph: "8,19*10^-14" });
  X("a9", 1, "Expresa en MeV la energía en reposo del electrón (8,19·10⁻¹⁴ J)." + CTEE, "E₀ =", 0.511875, "MeV", ["1 MeV = 1,6·10⁻¹³ J.", "E₀ = 8,19·10⁻¹⁴/1,6·10⁻¹³."], "E₀ = 0,512 MeV", { ph: "0,512" });
  X("a10", 1, "Una reacción libera 4,5·10¹⁴ J. ¿Qué masa se ha convertido en energía?" + CTE, "Δm =", 0.005, "kg", ["Δm = E/c² = 4,5·10¹⁴/9·10¹⁶."], "Δm = 5·10⁻³ kg = 5 g", { ph: "5*10^-3" });
  X("a11", 1, "Expresa 2 MeV en julios." + CTEE, "E =", 3.2e-13, "J", ["1 MeV = 1,6·10⁻¹³ J.", "2·1,6·10⁻¹³."], "E = 3,2·10⁻¹³ J", { ph: "3,2*10^-13" });
  X("a12", 1, "Calcula la energía en reposo del protón en MeV." + CTEP, "E₀ =", 939.375, "MeV", ["E₀ = 1,67·10⁻²⁷·9·10¹⁶ = 1,503·10⁻¹⁰ J.", "÷ 1,6·10⁻¹³ J/MeV."], "E₀ ≈ 939 MeV", { ph: "939" });
  O("b1", 1, "El segundo postulado de Einstein dice que…", ["la velocidad de la luz en el vacío es la misma para todos los observadores inerciales", "la luz necesita éter para propagarse", "las velocidades siempre se suman", "nada se mueve en reposo absoluto"], 0, ["Es el postulado de la constancia de c."]);
  O("b2", 1, "Para v ≪ c, γ vale aproximadamente…", ["1", "0", "∞", "v/c"], 0, ["γ = 1/√(1 − v²/c²) ≈ 1."]);
  O("b3", 1, "El tiempo propio entre dos sucesos es…", ["el menor posible, medido por un reloj presente en ambos", "el mayor posible", "el mismo para todos", "el que mide el observador más lento"], 0, ["Δt = γΔt₀ ≥ Δt₀."]);
  O("b4", 1, "La energía en reposo de una partícula de masa m es…", ["mc²", "½mc²", "mv²", "m·c"], 0, ["E₀ = mc²."]);
  V("v1", 1, "La velocidad de la luz en el vacío depende de la velocidad de la fuente que la emite.", false, ["es c para todos los observadores", "suma la velocidad de la fuente", "solo si la fuente se acerca", "depende del color"], 0, ["Segundo postulado."]);
  V("v2", 1, "El factor γ puede ser menor que 1.", false, ["γ = 1/√(1 − v²/c²) ≥ 1 siempre", "si v es muy pequeña", "si v > c", "si la masa es grande"], 0, ["Como v < c, la raíz es menor que 1 y γ ≥ 1."]);
  V("v3", 1, "Un cuerpo en movimiento se contrae en la dirección perpendicular a su velocidad.", false, ["solo se contrae a lo largo del movimiento", "se contrae en las tres direcciones", "solo se contrae si es esférico", "se dilata"], 0, ["Las dimensiones transversales no cambian."]);
  V("v4", 1, "La luz de una linterna lanzada desde una nave en movimiento sigue viajando a c respecto a la Tierra.", true, ["segundo postulado: c es igual para todos", "se suma a la velocidad de la nave", "la luz se frena", "depende de la nave"], 0, ["No se suma la velocidad de la nave."]);

  // ---- nivel 2
  X("p1", 2, "¿A qué velocidad (en fracción de c) debe moverse un reloj para que γ = 2?", "v/c =", 0.8660254, "", ["γ = 2 ⇒ 1 − v²/c² = 1/4.", "v/c = √(3/4)."], "v = 0,866c ≈ 2,6·10⁸ m/s", { ph: "0,866" });
  M("p2", 2, "Un muón (vida propia 2,2 µs) viaja a 0,98c respecto a la Tierra." + CTE + " Calcula: a) su vida medida desde la Tierra; b) la distancia que recorre vista desde la Tierra.",
    [Nn("a) Δt =", 11.055416, "µs", { ph: "11,06" }), Nn("b) d =", 3250.2923, "m", { ph: "3,25*10^3" })],
    ["γ = 1/√(1 − 0,98²) = 5,025.", "Δt = γΔt₀ = 5,025·2,2 = 11,06 µs.", "d = vΔt = 0,98·3·10⁸·1,106·10⁻⁵ = 3,25·10³ m."], "Δt = 11,06 µs · d = 3,25 km");
  M("p3", 2, "Una nave viaja a la estrella de una distancia propia de 10 años-luz (medida desde la Tierra) a 0,8c. Calcula: a) el tiempo del viaje medido en la Tierra; b) el medido por la tripulación.",
    [Nn("a) t Tierra =", 12.5, "años", { ph: "12,5" }), Nn("b) t nave =", 7.5, "años", { ph: "7,5" })],
    ["a) t = d/v = 10 al/0,8c = 12,5 años.", "b) El tiempo propio lo mide la nave (un solo reloj, sale y llega con ella): Δt₀ = Δt/γ = 12,5/1,667 = 7,5 años."], "12,5 años en la Tierra · 7,5 años en la nave");
  X("p4", 2, "Una partícula inestable tiene una vida propia de 2·10⁻⁸ s. En un acelerador se observa que vive 5·10⁻⁸ s. ¿A qué velocidad (fracción de c) va?", "v/c =", 0.9165151, "", ["γ = Δt/Δt₀ = 2,5.", "v/c = √(1 − 1/γ²) = √(1 − 0,16)."], "v ≈ 0,917c", { ph: "0,917" });
  X("p5", 2, "Una regla de 1 m pasa junto a ti a 0,9c, a lo largo de su longitud. ¿Cuánto mide para ti?", "L =", 0.4358899, "m", ["γ = 1/√(1 − 0,81) = 2,294.", "L = 1/γ = √0,19."], "L = 0,436 m", { ph: "0,436" });
  X("p6", 2, "Calcula la energía cinética de un electrón que viaja a 0,6c." + CTEE, "E<sub>c</sub> =", 2.0475e-14, "J", ["γ = 1,25; E₀ = 8,19·10⁻¹⁴ J.", "E_c = (γ − 1)E₀ = 0,25·8,19·10⁻¹⁴."], "E_c = 2,05·10⁻¹⁴ J ≈ 0,128 MeV", { ph: "2,05*10^-14" });
  M("p7", 2, "Un electrón se mueve a 0,8c." + CTEE + " Calcula: a) su energía total; b) su energía cinética; c) su momento lineal.",
    [Nn("a) E =", 1.365e-13, "J", { ph: "1,365*10^-13" }), Nn("b) E<sub>c</sub> =", 5.46e-14, "J", { ph: "5,46*10^-14" }), Nn("c) p =", 3.64e-22, "kg·m/s", { ph: "3,64*10^-22" })],
    ["γ = 5/3; E₀ = 8,19·10⁻¹⁴ J.", "a) E = γE₀ = 1,365·10⁻¹³ J.", "b) E_c = (γ−1)E₀ = 5,46·10⁻¹⁴ J.", "c) p = γmv = 1,667·9,1·10⁻³¹·2,4·10⁸ = 3,64·10⁻²² kg·m/s."], "E = 1,365·10⁻¹³ J · E_c = 5,46·10⁻¹⁴ J · p = 3,64·10⁻²² kg·m/s");
  M("p8", 2, "Un electrón parte del reposo y se acelera con 2,0·10⁵ V." + CTEE + " Calcula su factor γ y su velocidad en fracción de c.",
    [Nn("γ =", 1.3907204, "", { ph: "1,39" }), Nn("v/c =", 0.694956, "", { ph: "0,695" })],
    ["E_c = eΔV = 3,2·10⁻¹⁴ J; E₀ = 8,19·10⁻¹⁴ J.", "γ = 1 + E_c/E₀ = 1,391.", "v/c = √(1 − 1/γ²) = 0,695."], "γ = 1,39 · v = 0,695c ≈ 2,08·10⁸ m/s");
  M("p9", 2, "Se convierten por completo 1,0 g de masa en energía." + CTE + " Calcula la energía en J y en kWh (1 kWh = 3,6·10⁶ J).",
    [Nn("E =", 9e13, "J", { ph: "9*10^13" }), Nn("E =", 2.5e7, "kWh", { ph: "2,5*10^7" })],
    ["m = 10⁻³ kg; E = mc² = 10⁻³·9·10¹⁶ = 9·10¹³ J.", "9·10¹³/3,6·10⁶ = 2,5·10⁷ kWh."], "9·10¹³ J = 2,5·10⁷ kWh");
  X("p10", 2, "El Sol radia 3,8·10²⁶ W. ¿Cuánta masa pierde cada segundo?" + CTE, "Δm/t =", 4.2222222e9, "kg/s", ["E = Δm·c² ⇒ Δm/t = P/c²."], "≈ 4,2·10⁹ kg/s", { ph: "4,2*10^9" });
  M("p11", 2, "Un protón se mueve con una energía total igual al doble de su energía en reposo." + CTEP + " Calcula su energía cinética en MeV y su velocidad en fracción de c.",
    [Nn("E<sub>c</sub> =", 939.375, "MeV", { ph: "939" }), Nn("v/c =", 0.8660254, "", { ph: "0,866" })],
    ["E = γE₀ = 2E₀ ⇒ γ = 2.", "E_c = E − E₀ = E₀ = 939 MeV.", "v/c = √(1 − 1/4) = 0,866."], "E_c = 939 MeV · v = 0,866c");
  X("p12", 2, "Un electrón tiene una energía cinética de 1,0 MeV. Calcula su momento en forma de pc (en MeV). Usa E₀ = 0,511875 MeV.", "pc =", 1.4225857, "MeV", ["E = E_c + E₀ = 1,511875 MeV.", "(pc)² = E² − E₀² = 2,28576 − 0,26202.", "pc = √2,02374."], "pc ≈ 1,42 MeV", { ph: "1,42" });
  M("p13", 2, "Una nave viaja a 0,6c hacia una estrella a 9 años-luz (distancia medida desde la Tierra). Calcula el tiempo del viaje: a) en la Tierra; b) en la nave.",
    [Nn("a) t Tierra =", 15, "años", { ph: "15" }), Nn("b) t nave =", 12, "años", { ph: "12" })],
    ["a) t = 9/0,6 = 15 años.", "b) γ = 1,25; Δt₀ = 15/1,25 = 12 años (el reloj de la nave mide el tiempo propio)."], "15 años en la Tierra · 12 años en la nave");
  X("p14", 2, "Un tubo pasa a 0,8c a lo largo de su eje y un observador mide 30 m. ¿Cuál es su longitud propia?", "L₀ =", 50, "m", ["L = L₀/γ ⇒ L₀ = γL = 1,667·30."], "L₀ = 50 m", { ph: "50" });
  M("p15", 2, "En una reacción nuclear desaparece una masa de 0,20 u." + CTEE + " (1 u = 1,66·10⁻²⁷ kg). Calcula la energía liberada en J y en MeV.",
    [Nn("E =", 2.988e-11, "J", { ph: "2,99*10^-11" }), Nn("E =", 186.75, "MeV", { ph: "187" })],
    ["Δm = 0,20·1,66·10⁻²⁷ = 3,32·10⁻²⁸ kg.", "E = Δm c² = 3,32·10⁻²⁸·9·10¹⁶ = 2,99·10⁻¹¹ J.", "÷ 1,6·10⁻¹³ = 187 MeV."], "2,99·10⁻¹¹ J = 187 MeV");
  X("p16", 2, "Un fotón tiene una energía de 2 MeV. Calcula su momento lineal." + CTEE, "p =", 1.0666667e-21, "kg·m/s", ["E = 2·1,6·10⁻¹³ = 3,2·10⁻¹³ J.", "Fotón: E = pc ⇒ p = E/c."], "p = 1,07·10⁻²¹ kg·m/s", { ph: "1,07*10^-21" });
  O("d1", 2, "Un observador mide la duración de un viaje de una nave entre dos puntos A y B (fijos en su sistema). ¿Quién mide el tiempo propio?", ["la nave, que está presente en los dos sucesos", "el observador en reposo en A y B", "ambos miden lo mismo", "ninguno"], 0, ["Un solo reloj presente en la salida y la llegada: el de la nave."]);
  O("d2", 2, "Al aumentar la velocidad de una partícula hacia c, su energía total…", ["tiende a infinito", "tiende a mc²", "tiende a cero", "se mantiene"], 0, ["E = γmc² y γ → ∞."]);
  V("d3", 2, "Para v = 0,1c, la energía cinética clásica ½mv² difiere de la relativista en menos del 1 %.", true, ["γ ≈ 1,005 y (γ−1)mc² = 0,00504mc² frente a 0,005mc²", "difiere en un 28 %", "difiere en un factor 2", "son siempre muy distintas"], 0, ["Ec rel/cl = 1,0076."]);
  V("d4", 2, "Desde la nave que viaja a 0,8c, la longitud de la estación en su sistema de reposo parece mayor que su longitud propia.", false, ["también se contrae (es recíproco): L < L₀", "se dilata", "queda igual", "depende del color"], 0, ["La contracción afecta a lo que se mueve respecto a quien mide."]);

  // ---- nivel 3
  M("q1", 3, "Una viajera va a 0,8c a una estrella a 4 años-luz (distancia medida desde la Tierra) y vuelve de inmediato a la misma velocidad. Calcula: a) la duración del viaje medida en la Tierra; b) lo que envejece la viajera.",
    [Nn("a) t Tierra =", 10, "años", { ph: "10" }), Nn("b) t viajera =", 6, "años", { ph: "6" })],
    ["a) 8 al a 0,8c: 8/0,8 = 10 años.", "b) Δt₀ = 10/γ = 10·0,6 = 6 años (relojes de la viajera)."], "10 años en la Tierra · 6 años para ella: vuelve 4 años más joven");
  X("q2", 3, "¿A qué velocidad (m/s) debe moverse un reloj para que su tiempo se dilate un 1 %?" + CTE, "v =", 4.2111228e7, "m/s", ["γ = 1,01.", "v = c·√(1 − 1/1,01²) = 0,1404c."], "v ≈ 4,2·10⁷ m/s ≈ 0,14c", { ph: "4,21*10^7" });
  X("q3", 3, "Un electrón viaja a 0,1c. ¿En qué porcentaje la energía cinética clásica ½mv² se queda corta respecto a la relativista? Responde (E_c rel − E_c cl)/E_c rel en %." + CTEE, "error =", 0.7506281, "%", ["E_c cl = ½·9,1·10⁻³¹·(3·10⁷)² = 4,095·10⁻¹⁶ J.", "γ = 1,005038; E_c rel = 0,005038·8,19·10⁻¹⁴ = 4,126·10⁻¹⁶ J.", "(4,126 − 4,095)/4,126 = 0,75 %."], "≈ 0,75 %", { ph: "0,75", tol: 0.01 });
  X("q4", 3, "¿Qué energía hay que dar a un electrón para pasar de 0,6c a 0,8c?" + CTEE, "ΔE =", 3.4125e-14, "J", ["E_c(0,8c) − E_c(0,6c) = (γ₂ − γ₁)·E₀.", "(1,6667 − 1,25)·8,19·10⁻¹⁴."], "ΔE = 3,41·10⁻¹⁴ J ≈ 0,213 MeV", { ph: "3,41*10^-14" });
  M("q5", 3, "Muones que viajan a 0,998c se producen a 10 km de altura (vida propia 2,2 µs). Calcula qué fracción llega al suelo: a) con relatividad; b) sin relatividad (la vida media se mide igual en todos los sistemas). Se cumple N/N₀ = exp(−t/τ₀) con t el tiempo transcurrido según el reloj del muón." + CTE,
    [Nn("a) con relatividad N/N₀ =", 0.3830054, "", { ph: "0,383", tol: 0.02 }), Nn("b) sin relatividad N/N₀ =", 2.5503146e-7, "", { ph: "2,6*10^-7", tol: 0.05 })],
    ["γ = 15,82. Tiempo propio del viaje: t₀ = d/(vγ) = 10⁴/(0,998·3·10⁸·15,82) = 2,11 µs.", "a) N/N₀ = exp(−2,11/2,2) = 0,383.", "b) sin relatividad t = d/v = 33,4 µs: exp(−33,4/2,2) = 2,6·10⁻⁷."], "Con relatividad llega el 38 %; sin ella, uno de cada cuatro millones");
  M("q6", 3, "Un protón tiene una energía total de 3000 MeV. Con E₀ = 939,375 MeV, calcula: a) γ; b) v/c; c) pc en MeV.",
    [Nn("a) γ =", 3.1936128, "", { ph: "3,19" }), Nn("b) v/c =", 0.9497119, "", { ph: "0,950" }), Nn("c) pc =", 2849.1358, "MeV", { ph: "2849" })],
    ["a) γ = E/E₀ = 3000/939,375 = 3,194.", "b) v/c = √(1 − 1/γ²) = 0,950.", "c) pc = √(E² − E₀²) = √(9·10⁶ − 8,825·10⁵) = 2849 MeV."], "γ = 3,19 · v = 0,950c · pc = 2849 MeV");
  M("q7", 3, "En la fusión deuterio + tritio se liberan 17,6 MeV por reacción." + CTEE + " (1 u = 1,66·10⁻²⁷ kg). ¿Qué defecto de masa hay, en kg y en u?",
    [Nn("Δm =", 3.1288889e-29, "kg", { ph: "3,13*10^-29" }), Nn("Δm =", 0.0188487, "u", { ph: "0,0188" })],
    ["E = 17,6·1,6·10⁻¹³ = 2,816·10⁻¹² J.", "Δm = E/c² = 2,816·10⁻¹²/9·10¹⁶ = 3,13·10⁻²⁹ kg.", "÷ 1,66·10⁻²⁷ = 0,0188 u."], "Δm = 3,13·10⁻²⁹ kg = 0,0188 u");
  X("q8", 3, "Un electrón y un positrón (misma masa) se aniquilan en reposo y producen dos fotones iguales. Calcula la longitud de onda de cada fotón (h = 6,63·10⁻³⁴ J·s)." + CTEE, "λ =", 2.4285714e-12, "m", ["Cada fotón lleva la energía de reposo de una partícula: E = 8,19·10⁻¹⁴ J.", "λ = hc/E = 6,63·10⁻³⁴·3·10⁸/8,19·10⁻¹⁴."], "λ = 2,43·10⁻¹² m (rayos gamma)", { ph: "2,43*10^-12" });
  M("q9", 3, "Una nave de 120 m de longitud propia pasa por delante de una estación a 0,6c." + CTE + " ¿Cuánto tarda en pasar según un observador en la estación? ¿Y según el piloto (que ve pasar la estación)?",
    [Nn("a) estación =", 5.3333333e-7, "s", { ph: "5,33*10^-7" }), Nn("b) piloto =", 6.6666667e-7, "s", { ph: "6,67*10^-7" })],
    ["γ = 1,25; para la estación L = 120/1,25 = 96 m.", "a) Δt = L/v = 96/(1,8·10⁸) = 5,33·10⁻⁷ s (tiempo propio: los dos sucesos ocurren en el mismo punto de la estación).", "b) Piloto: 120/(1,8·10⁸) = 6,67·10⁻⁷ s = 1,25·5,33·10⁻⁷."], "5,33·10⁻⁷ s para la estación · 6,67·10⁻⁷ s para el piloto");
  X("q10", 3, "Una central de 1000 MW funciona un año (365 días) con rendimiento ideal de conversión masa-energía. ¿Cuánta masa necesitaría convertir?" + CTE, "Δm =", 0.3504, "kg", ["E = P·t = 10⁹·3,1536·10⁷ = 3,1536·10¹⁶ J.", "Δm = E/c² = 3,1536·10¹⁶/9·10¹⁶."], "Δm ≈ 0,35 kg", { ph: "0,35" });
  O("e1", 3, "Un electrón y un protón tienen la misma energía cinética relativista de 10 MeV. ¿Cuál tiene mayor γ?", ["el electrón", "el protón", "los dos igual", "depende del sentido"], 0, ["γ = 1 + E_c/E₀; E₀ es mucho menor en el electrón (0,512 MeV frente a 939 MeV)."]);
  O("e2", 3, "Un cuerpo de masa m en reposo se acelera hasta que su energía cinética iguala a su energía en reposo. ¿Qué vale γ?", ["2", "1", "1,5", "∞"], 0, ["E_c = (γ−1)E₀ = E₀ ⇒ γ = 2."]);
  V("e3", 3, "Si Δm es el defecto de masa de una reacción, la energía liberada es independiente del sistema de unidades usado.", true, ["E = Δm·c² es una cantidad física; solo cambia el número en J, eV…", "depende de si se usa kg o u", "solo vale en kg", "solo vale en MeV"], 0, ["Distintas unidades, misma energía."]);
  R("c1", "Enuncie los postulados de la relatividad especial y explique el resultado del experimento de Michelson-Morley y por qué contradice la física clásica.",
    [{ t: "Principio de relatividad: mismas leyes físicas en todos los sistemas inerciales", p: 0.25 }, { t: "c igual para todos los observadores, sea cual sea el movimiento de la fuente", p: 0.25 }, { t: "Michelson-Morley: sin diferencia en la velocidad de la luz según la dirección ni la época: no hay éter", p: 0.25 }, { t: "La suma galileana de velocidades haría variar c con el movimiento de la Tierra", p: 0.25 }],
    ["Enuncia y contrasta con Galileo."], "Einstein postula (1) que las leyes son iguales en todo sistema inercial y (2) que c es la misma para todos. Michelson y Morley no hallaron variación de c con la dirección ni con el movimiento de la Tierra, lo que contradice la suma de velocidades de Galileo y elimina el éter.");
  R("c2", "Explique qué se entiende por tiempo propio y por longitud propia, y deduzca qué observador mide cada uno cuando una nave pasa ante una estación.",
    [{ t: "Tiempo propio: el medido por un reloj presente en los dos sucesos", p: 0.25 }, { t: "Longitud propia: la medida en el sistema de reposo del objeto", p: 0.25 }, { t: "Δt = γΔt₀ y L = L₀/γ, con γ ≥ 1", p: 0.25 }, { t: "Aplicación: la nave mide L₀ de la nave; la estación mide el tiempo propio de pasar si ve los dos sucesos en un punto", p: 0.25 }],
    ["Identifica el sistema de cada medida."], "El tiempo propio lo mide el reloj presente en ambos sucesos; la longitud propia, quien está en reposo respecto al objeto. Los demás miden Δt = γΔt₀ (mayor) y L = L₀/γ (menor).");
  R("c3", "¿Qué dice la equivalencia masa-energía? Calcule la energía de reposo de un electrón (m = 9,1·10⁻³¹ kg) en J y en MeV y razone por qué la masa de una partícula no aumenta con la velocidad.",
    [{ t: "E₀ = mc²: la masa es una forma de energía", p: 0.25 }, { t: "8,19·10⁻¹⁴ J", p: 0.25 }, { t: "0,512 MeV (÷ 1,6·10⁻¹³)", p: 0.25 }, { t: "m es invariante; aumentan E = γmc² y p = γmv", p: 0.25 }],
    ["Aplica E₀ = mc² y convierte."], "E₀ = 9,1·10⁻³¹·(3·10⁸)² = 8,19·10⁻¹⁴ J = 0,512 MeV. m es una propiedad invariante de la partícula; lo que crece con la velocidad es la energía total γmc² y el momento γmv.");
  R("c4", "Razone por qué un cuerpo con masa no puede alcanzar la velocidad de la luz, y diga cuándo se puede usar ½mv² para la energía cinética.",
    [{ t: "E = γmc² con γ = 1/√(1 − v²/c²)", p: 0.25 }, { t: "Cuando v → c, γ → ∞: se necesitaría energía infinita", p: 0.25 }, { t: "Para v ≪ c, γ ≈ 1 + v²/2c² ⇒ E_c ≈ ½mv²", p: 0.25 }, { t: "A 0,1c el error es ≈ 0,75 %; a 0,6c, ≈ 28 %", p: 0.25 }],
    ["Desarrolla γ para v pequeña."], "La energía E = γmc² diverge al acercarse v a c: no es posible dar energía infinita. A v ≪ c el desarrollo γ ≈ 1 + v²/2c² da E_c ≈ ½mv², válido con error pequeño (0,75 % a 0,1c).");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Relatividad especial: las fórmulas", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Factor de Lorentz", "γ = 1/√(1 − v²/c²) ≥ 1"], ["Dilatación del tiempo", "Δt = γ·Δt₀"], ["Contracción de la longitud", "L = L₀/γ"],
        ["Energía en reposo", "E₀ = mc²"], ["Energía total", "E = γmc²"], ["Energía cinética", "E_c = (γ − 1)mc²"],
        ["Momento", "p = γmv"], ["Relación E–p", "E² = (pc)² + (mc²)²"], ["Fotón", "E = pc"], ["Velocidad desde γ", "v = c√(1 − 1/γ²)"]
      ] } },
    { titulo: "Valores que conviene saber", ancha: true,
      tabla: { cab: ["v/c", "γ"], filas: [["0,5", "1,155"], ["0,6", "1,25"], ["0,8", "1,667"], ["0,9", "2,294"], ["0,99", "7,09"]] } },
    { titulo: "Dilatación y contracción: método",
      pasos: ["Decide qué es propio (un reloj presente en ambos sucesos; una longitud en reposo).", "Calcula γ.", "Δt = γΔt₀ ; L = L₀/γ.", "Comprueba: lo propio es el menor tiempo y la mayor longitud.", "Interpreta con una frase."],
      nota: "Sin movimiento relativo no hay efecto: γ = 1." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "γ = √(1 − v²/c²)", bien: "γ = 1/√(1 − v²/c²) ≥ 1", por: "γ nunca es menor que 1." },
        { mal: "La luz va a c + v de la nave", bien: "va a c", por: "Segundo postulado." },
        { mal: "La masa aumenta con v", bien: "aumentan E y p; m invariante", por: "E = γmc²." },
        { mal: "Ec = ½mv² a 0,8c", bien: "Ec = (γ − 1)mc²", por: "El error clásico es enorme." },
        { mal: "J → MeV: ÷ 1,6·10⁻¹⁹", bien: "÷ 1,6·10⁻¹³", por: "Eso da eV, no MeV." },
        { mal: "Contracción en las tres direcciones", bien: "solo a lo largo de v", por: "Las perpendiculares no cambian." }
      ] }
  ];

  var nuevas = B.parte.fis8a.nuevas;
  nuevas.push({ h: "11. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar vocabulario, distinguir física clásica y relativista y recordar el método en los problemas de energía.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t8", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis8a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
