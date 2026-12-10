/* ============================================================
   Física II · ampliaciones · Tema 3 (parte B): Campo magnético
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (las de los exámenes de Madrid): μ₀ = 4π·10⁻⁷ T·m/A; e = 1,6·10⁻¹⁹ C; m_e = 9,1·10⁻³¹ kg;
   m_p = 1,67·10⁻²⁷ kg; 1 u = 1,66·10⁻²⁷ kg; g = 9,8 m/s².
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t3.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo;
  function w(n, ref) { return H.w(n, ref && "fisica2/t3/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "La fuerza de Lorentz es <b>F = q·v × B</b>: perpendicular a v y a B, nula si v ∥ B o si v = 0; con carga negativa el sentido se invierte (mano derecha).",
    "Como F ⊥ v, la fuerza magnética <b>no hace trabajo</b>: |v| y la energía cinética no cambian. Con v ⊥ B la carga describe una circunferencia de <b>r = mv/(qB)</b> y periodo <b>T = 2πm/(qB)</b>, independiente de v.",
    "Aplicaciones: selector de velocidades (<b>v = E/B</b>), espectrómetro de masas (<b>r ∝ m</b>) y ciclotrón (frecuencia fija <b>f = qB/2πm</b>).",
    "Una corriente crea campo: hilo <b>B = μ₀I/2πr</b>, centro de espira <b>μ₀NI/2R</b>, solenoide <b>μ₀NI/L</b>; las líneas de B son cerradas (no hay monopolos) y el campo no es conservativo.",
    "Sobre un conductor, <b>F = I·L × B</b>; entre dos hilos paralelos, <b>F/L = μ₀I₁I₂/2πd</b>: se atraen si las corrientes van en el mismo sentido. Una espira sufre un par <b>τ = N·I·A·B·sen θ</b> (motor)."
  ];

  var vistazo = {
    titulo: "Campo magnético",
    autores: [
      { n: "Qué estudia", f: "las fuerzas sobre cargas y corrientes en movimiento y los campos que crean las corrientes", l: "B (T) · F (N) · r (m) · T (s) · I (A) · τ (N·m)" },
      { n: "Ørsted", f: "1820", l: "una corriente desvía una brújula" },
      { n: "Ampère", f: "1820–1826", l: "fuerza entre corrientes paralelas" },
      { n: "Lorentz", f: "≈ 1895", l: "fuerza sobre una carga en E y B" },
      { n: "Thomson", f: "1897", l: "mide e/m del electrón con E y B cruzados" }
    ],
    obras: ["μ₀ = 4π·10⁻⁷ T·m/A", "e = 1,6·10⁻¹⁹ C", "m_e = 9,1·10⁻³¹ kg", "m_p = 1,67·10⁻²⁷ kg"],
    bloques: [
      { t: "Fuerza de Lorentz", frases: ["<b>F = q·v × B</b>, |F| = |q|·v·B·sen θ.", "Perpendicular a v y B; mano derecha, invertida si q &lt; 0.", "Nula si v = 0 o v ∥ B."],
        tabla: { cab: ["Campo eléctrico", "Campo magnético"], filas: [["actúa sobre cargas en reposo", "sólo en movimiento"], ["F ∥ E, hace trabajo", "F ⊥ v, no hace trabajo"], ["conservativo (V)", "no conservativo"]] } },
      { t: "Movimiento en B uniforme", frases: ["v ⊥ B: circunferencia, <b>r = mv/(qB)</b>.", "<b>T = 2πm/(qB)</b>: no depende de v.", "θ ≠ 90°: hélice; θ = 0°: recta."] },
      { t: "Selector y espectrómetro", frases: ["Selector: qE = qvB ⇒ <b>v = E/B</b>.", "Espectrómetro: <b>r = mv/(qB′)</b>, r ∝ m.", "Ciclotrón: <b>f = qB/2πm</b>, E<sub>c</sub> = q²B²R²/2m."],
        tabla: { cab: ["Si v &gt; E/B", "Si v &lt; E/B"], filas: [["gana F magnética", "gana F eléctrica"]] } },
      { t: "Campo creado por corrientes", frases: ["Hilo: <b>B = μ₀I/(2πr)</b>.", "Centro de espira: <b>μ₀NI/(2R)</b>; solenoide: <b>μ₀NI/L</b>.", "Líneas cerradas; no hay monopolos."],
        tabla: { cab: ["Fuente", "B"], filas: [["hilo", "∝ 1/r"], ["espira (centro)", "∝ N·I/R"], ["solenoide (dentro)", "uniforme, ∝ n·I"]] } },
      { t: "Fuerzas sobre conductores", frases: ["<b>F = I·L × B</b>, F = B·I·L·sen θ.", "Hilos paralelos: <b>F/L = μ₀I₁I₂/(2πd)</b>."],
        tabla: { cab: ["Corrientes", "Fuerza entre hilos"], filas: [["mismo sentido", "atracción"], ["sentidos contrarios", "repulsión"]] } },
      { t: "Espira y motor", frases: ["<b>τ = N·I·A·B·sen θ</b> (θ: normal-B).", "Máximo con el plano paralelo a B.", "El conmutador invierte I: el motor sigue girando."] }
    ],
    resumen: [
      "La fuerza magnética es <b>perpendicular a v</b>: curva la trayectoria pero no cambia la rapidez.",
      "<b>r = mv/qB</b> depende de la partícula; <b>T = 2πm/qB</b> no depende de v.",
      "Corrientes <b>paralelas</b> en el <b>mismo</b> sentido se <b>atraen</b>.",
      "Campo magnético: líneas cerradas, sin monopolos, no conservativo."
    ],
    conecta: [
      { con: "Tema 2 (campo eléctrico):", rel: "F = q(E + v × B); comparación de ambos campos." },
      { con: "Tema 4 (inducción):", rel: "espira que gira en B genera fem (motor al revés)." },
      { con: "Mates II (producto vectorial) y FyQ I (fuerza centrípeta, MCU):", rel: "base de la mano derecha y del radio r." }
    ],
    claves: [
      ["Tesla (T)", "unidad de B: 1 T = 1 N/(A·m)"],
      ["Fuerza de Lorentz", "F = q·v × B sobre una carga en movimiento"],
      ["Regla de la mano derecha", "da el sentido de v × B (invertir si q &lt; 0)"],
      ["Selector de velocidades", "E y B cruzados: pasan las partículas con v = E/B"],
      ["Espectrómetro de masas", "separa iones por el radio r = mv/(qB)"],
      ["Ciclotrón", "acelera partículas con frecuencia fija f = qB/2πm"],
      ["Ley de Ampère", "relaciona la circulación de B con la corriente que atraviesa la curva"],
      ["Solenoide", "bobina larga; B = μ₀NI/L uniforme en su interior"],
      ["Momento magnético", "m = N·I·A (normal por la mano derecha); τ = m × B"],
      ["Amperio", "intensidad que da 2·10⁻⁷ N/m entre dos hilos a 1 m"]
    ],
    cita: { txt: "El campo magnético desvía la carga pero no la acelera: su fuerza no hace trabajo.", autor: "Dato para recordar", obra: "F ⊥ v ⇒ W = 0 ⇒ Ec constante" }
  };

  var datos = {
    quiz1: { titulo: "Test: campo magnético", preguntas: [
      { q: "Una carga positiva se mueve hacia la derecha en un campo B que entra en el papel. La fuerza magnética apunta…", op: ["hacia arriba", "hacia abajo", "hacia la derecha", "hacia ti (sale del papel)"], ok: 0, porque: "v × B: x × (−z) = +y. Hacia arriba (y hacia abajo si la carga fuera negativa)." },
      { q: "Si se duplica la velocidad de una partícula que gira en un campo B uniforme (v ⊥ B), el periodo…", op: ["no cambia", "se duplica", "se reduce a la mitad", "se cuadruplica"], ok: 0, porque: "T = 2πm/(qB) no depende de v; el radio sí se duplica." },
      { q: "¿Qué trabajo realiza la fuerza magnética sobre una carga en movimiento?", op: ["Nulo, porque F ⊥ v", "Positivo siempre", "q·v·B·r", "Depende del periodo"], ok: 0, porque: "W = F·dr = 0: la fuerza es perpendicular al desplazamiento." },
      { q: "Dos hilos paralelos con corrientes en sentidos contrarios…", op: ["se repelen", "se atraen", "no interaccionan", "giran"], ok: 0, porque: "Mismo sentido: atracción; contrario: repulsión." },
      { q: "En un selector de velocidades pasan sin desviarse las partículas con v =", op: ["E/B", "B/E", "E·B", "√(E/B)"], ok: 0, porque: "qE = qvB ⇒ v = E/B." },
      { q: "En el interior de un solenoide largo el campo magnético es…", op: ["uniforme y de valor μ₀NI/L", "nulo", "máximo en los extremos", "proporcional a 1/r"], ok: 0, porque: "B = μ₀·n·I dentro; fuera es casi cero." },
      { q: "Al duplicar la distancia a un hilo recto indefinido, el campo B…", op: ["se reduce a la mitad", "se reduce a la cuarta parte", "se duplica", "no cambia"], ok: 0, porque: "B = μ₀I/(2πr) ∝ 1/r." },
      { q: "El campo magnético es no conservativo porque…", op: ["sus líneas son cerradas", "es muy débil", "es un escalar", "depende de la carga"], ok: 0, porque: "Líneas cerradas: la circulación no es cero (Ampère); no hay potencial." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«El electrón se mueve hacia la derecha con B ⊗: F = q v × B apunta hacia arriba».", op: ["Para q &lt; 0 la fuerza se invierte: apunta hacia abajo", "B ⊗ da fuerza hacia la derecha", "No hay fuerza", "Es correcto"], ok: 0, porque: "x × (−z) = +y, pero q &lt; 0 invierte el sentido." },
      { q: "«Radio de un protón: r = m·v/(e·B) = 1,67·10⁻²⁷·10⁶/(1,6·10⁻¹⁹·0,1) = 1,04 cm».", op: ["Es 1,04·10⁻¹ m = 10,4 cm; mal convertido", "La fórmula es r = qB/mv", "Falta elevar v al cuadrado", "Es correcto"], ok: 0, porque: "El cálculo da 0,104 m = 10,4 cm." },
      { q: "«La fuerza magnética acelera al protón y por eso aumenta su energía».", op: ["F ⊥ v: no hace trabajo y Ec no cambia", "Sí, la fuerza acelera siempre", "Sólo si v es pequeña", "Es correcto"], ok: 0, porque: "El campo magnético sólo cambia la dirección de v." },
      { q: "«Hilo de 5 A: a 0,1 m, B = 4π·10⁻⁷·5/0,1 = 6,3·10⁻⁵ T».", op: ["Falta el 2π del denominador: B = 10⁻⁵ T", "Debe ir r², no r", "Es correcto", "μ₀ es 4π·10⁻⁷ N"], ok: 0, porque: "B = μ₀I/(2πr) = 10⁻⁵ T." },
      { q: "«Dos hilos con corrientes en el mismo sentido se repelen, como las cargas del mismo signo».", op: ["Se atraen; el magnetismo es al revés que en la electrostática", "Se repelen siempre", "No se afectan", "Es correcto"], ok: 0, porque: "El campo de uno ejerce sobre el otro una fuerza hacia él cuando las corrientes son paralelas." },
      { q: "«Una carga en reposo en un campo B sufre F = qB».", op: ["Si v = 0 no hay fuerza magnética", "Es correcto", "F = qB²", "F = q/B"], ok: 0, porque: "F = qvB sen θ: sin velocidad, no hay fuerza." },
      { q: "«El campo en el centro de una espira de N vueltas es B = μ₀I/(2R), sin N».", op: ["Falta el factor N: B = μ₀NI/(2R)", "Es correcto", "Sobra el 2", "Es μ₀I·R/2"], ok: 0, porque: "Cada vuelta aporta lo mismo: N veces el campo de una." }
    ] },
    tj1: { titulo: "Tarjetas: campo magnético", cartas: [
      { a: "Fuerza de Lorentz", b: "F = q·v × B; |F| = |q|·v·B·sen θ" },
      { a: "Radio de la trayectoria (v ⊥ B)", b: "r = m·v/(|q|·B)" },
      { a: "Periodo y frecuencia", b: "T = 2πm/(|q|B); f = |q|B/(2πm); no dependen de v" },
      { a: "Selector de velocidades", b: "qE = qvB ⇒ v = E/B" },
      { a: "Espectrómetro de masas", b: "r = mv/(qB′); impacto a 2r; r ∝ m" },
      { a: "Energía de salida de un ciclotrón", b: "Ec = q²B²R²/(2m)" },
      { a: "Campo de un hilo", b: "B = μ₀I/(2πr), líneas circulares" },
      { a: "Campo en el centro de una espira", b: "B = μ₀NI/(2R)" },
      { a: "Campo en un solenoide", b: "B = μ₀NI/L = μ₀nI (dentro)" },
      { a: "Fuerza sobre un conductor", b: "F = I·L × B; F = B·I·L·sen θ" },
      { a: "Fuerza entre dos hilos paralelos", b: "F/L = μ₀I₁I₂/(2πd); mismo sentido ⇒ atracción" },
      { a: "Momento sobre una espira", b: "τ = N·I·A·B·sen θ = m × B" },
      { a: "Hélice", b: "v no ⊥ B: r = mv sen θ/(qB); paso = v cos θ·T" },
      { a: "Fuerza si hay E y B", b: "F = q(E + v × B)" }
    ] },
    emp1: { titulo: "Magnitud, unidad y carácter", consigna: "Une cada magnitud con su unidad en el SI.", pares: [
      ["Campo magnético B", "T = N/(A·m)"],
      ["Fuerza de Lorentz", "N"],
      ["Constante μ₀", "T·m/A"],
      ["Momento magnético m = N·I·A", "A·m²"],
      ["Momento de giro τ", "N·m"],
      ["Frecuencia de ciclotrón", "Hz"]
    ] },
    cla1: { titulo: "Qué hace cada campo", consigna: "Clasifica cada afirmación según el campo al que corresponde.", categorias: ["Campo eléctrico", "Campo magnético"], items: [
      { t: "Actúa sobre una carga en reposo", c: 0 }, { t: "Sus líneas salen de las cargas positivas", c: 0 }, { t: "Realiza trabajo sobre la carga", c: 0 },
      { t: "La fuerza es perpendicular a v", c: 1 }, { t: "Sus líneas son cerradas", c: 1 }, { t: "No existen monopolos", c: 1 }
    ] },
    orden1: { titulo: "Carga en un campo B: los pasos", consigna: "Ordena el método para calcular la trayectoria de una carga.", items: [
      { t: "Dibuja B (⊙/⊗), v y el signo de la carga." },
      { t: "Obtén el sentido de F con la mano derecha (invierte si q &lt; 0)." },
      { t: "Iguala F = |q|vB con la fuerza centrípeta mv²/r." },
      { t: "Despeja r = mv/(|q|B) y T = 2πm/(|q|B)." },
      { t: "Sustituye en el SI y da el resultado con unidades." },
      { t: "Interpreta: no hay trabajo, Ec constante." }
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
  var CTE = " (e = 1,6·10<sup>−19</sup> C; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg; m<sub>p</sub> = 1,67·10<sup>−27</sup> kg; μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A)";

  // ---- nivel 1
  X("a1", 1, "Una carga de 3 µC se mueve a 4·10⁵ m/s perpendicularmente a un campo de 0,2 T. Calcula la fuerza magnética.", "F =", 0.24, "N", ["F = q·v·B·sen 90°.", "= 3·10⁻⁶·4·10⁵·0,2."], "F = 0,24 N", { ph: "0,24" });
  X("a2", 1, "Un electrón se mueve a 3·10⁶ m/s perpendicular a un campo de 0,02 T. Calcula el módulo de la fuerza magnética." + CTE, "F =", 9.6e-15, "N", ["F = e·v·B.", "= 1,6·10⁻¹⁹·3·10⁶·0,02."], "F = 9,6·10⁻¹⁵ N", { ph: "9,6*10^-15" });
  X("a3", 1, "Un protón con v = 2·10⁶ m/s entra en un campo de 0,1 T formando 30° con él. Calcula la fuerza." + CTE, "F =", 1.6e-14, "N", ["F = q·v·B·sen θ con sen 30° = 0,5.", "= 1,6·10⁻¹⁹·2·10⁶·0,1·0,5."], "F = 1,6·10⁻¹⁴ N", { ph: "1,6*10^-14" });
  X("a4", 1, "Calcula el radio de la trayectoria de un protón que entra perpendicularmente en un campo de 0,1 T con v = 10⁶ m/s." + CTE, "r =", 0.104375, "m", ["r = mv/(qB).", "= 1,67·10⁻²⁷·10⁶/(1,6·10⁻¹⁹·0,1)."], "r ≈ 0,104 m (10,4 cm)", { ph: "0,104", tol: 0.01 });
  X("a5", 1, "Un electrón con v = 4·10⁶ m/s entra perpendicularmente en un campo de 5 mT. Calcula el radio de su órbita." + CTE, "r =", 0.00455, "m", ["B = 5·10⁻³ T (¡pasa de mT a T!).", "r = mv/(eB) = 9,1·10⁻³¹·4·10⁶/(1,6·10⁻¹⁹·5·10⁻³)."], "r ≈ 4,55·10⁻³ m (4,55 mm)", { ph: "4,55*10^-3" });
  X("a6", 1, "Calcula el periodo del movimiento circular de un electrón en un campo uniforme de 0,01 T." + CTE, "T =", 3.5736e-9, "s", ["T = 2πm/(eB).", "= 2π·9,1·10⁻³¹/(1,6·10⁻¹⁹·0,01)."], "T ≈ 3,57·10⁻⁹ s", { ph: "3,57*10^-9" });
  X("a7", 1, "Calcula el campo magnético a 5 cm de un hilo rectilíneo muy largo por el que circulan 10 A." + CTE, "B =", 4e-5, "T", ["B = μ₀I/(2πr).", "= 4π·10⁻⁷·10/(2π·0,05) = 2·10⁻⁷·10/0,05."], "B = 4·10⁻⁵ T (40 µT)", { ph: "4*10^-5" });
  X("a8", 1, "Calcula el campo en el centro de una espira circular de 10 cm de radio por la que circulan 5 A." + CTE, "B =", 3.1416e-5, "T", ["B = μ₀I/(2R) con N = 1.", "= 4π·10⁻⁷·5/(2·0,1) = π·10⁻⁵."], "B ≈ 3,14·10⁻⁵ T", { ph: "3,14*10^-5" });
  X("a9", 1, "Un solenoide de 1 000 espiras y 0,5 m de longitud lleva 2 A. Calcula el campo en su interior." + CTE, "B =", 0.0050265, "T", ["n = N/L = 2 000 espiras/m.", "B = μ₀nI = 4π·10⁻⁷·2 000·2."], "B ≈ 5,03·10⁻³ T", { ph: "5,03*10^-3" });
  X("a10", 1, "Un tramo de 0,3 m de conductor con 5 A es perpendicular a un campo de 0,4 T. Calcula la fuerza." , "F =", 0.6, "N", ["F = B·I·L·sen 90°.", "= 0,4·5·0,3."], "F = 0,6 N", { ph: "0,6" });
  X("a11", 1, "Dos hilos paralelos separados 10 cm transportan 10 A cada uno. Calcula la fuerza por unidad de longitud entre ellos." + CTE, "F/L =", 2e-4, "N/m", ["F/L = μ₀I₁I₂/(2πd).", "= 2·10⁻⁷·10·10/0,1."], "F/L = 2·10⁻⁴ N/m", { ph: "2*10^-4" });
  X("a12", 1, "Una bobina de 50 espiras, 200 cm² y 2 A está en un campo de 0,3 T con su plano paralelo al campo. Calcula el momento de giro." , "τ =", 0.6, "N·m", ["Plano ∥ B ⇒ normal ⊥ B ⇒ θ = 90°.", "τ = N·I·A·B = 50·2·0,02·0,3 (A = 0,02 m²)."], "τ = 0,6 N·m", { ph: "0,6" });
  O("b1", 1, "Un protón se mueve hacia la derecha en un campo magnético que sale del papel (⊙). La fuerza sobre él apunta…", ["hacia abajo", "hacia arriba", "hacia la derecha", "hacia la izquierda"], 0, ["v × B: x × z = −y."], "hacia abajo");
  O("b2", 1, "La fuerza magnética sobre una carga en movimiento…", ["no cambia su energía cinética", "aumenta su energía cinética", "disminuye su energía cinética", "siempre la frena"], 0, ["F ⊥ v ⇒ W = 0."]);
  O("b3", 1, "Una partícula cargada entra en una zona con E y B cruzados y no se desvía. Su velocidad vale…", ["E/B", "E·B", "B/E", "depende de su carga y su masa"], 0, ["qE = qvB."]);
  O("b4", 1, "Dos hilos paralelos con corrientes del mismo sentido…", ["se atraen", "se repelen", "no se afectan", "giran sin moverse"], 0, ["El campo de uno actúa sobre el otro: F/L = μ₀I₁I₂/(2πd) hacia el otro."]);
  V("v1", 1, "Un electrón en reposo en un campo magnético sufre una fuerza magnética.", false, ["F = qvB sen θ vale 0 si v = 0", "F = qB siempre", "los electrones siempre sufren fuerza", "depende de la dirección de B"], 0, ["La fuerza magnética necesita velocidad."]);
  V("v2", 1, "El periodo de una partícula que describe circunferencias en un campo B uniforme no depende de su velocidad.", true, ["T = 2πm/(qB) no contiene v", "T = 2πr/v y v es fija", "T depende de v al cuadrado", "sólo si B es débil"], 0, ["Si v aumenta, r aumenta en la misma proporción."]);
  V("v3", 1, "Las líneas de campo magnético son cerradas.", true, ["no existen monopolos magnéticos", "salen de los polos norte y mueren en los sur sin continuar", "salen de las cargas positivas", "sólo son cerradas en los solenoides"], 0, ["Dentro del imán van del sur al norte."]);
  V("v4", 1, "La fuerza magnética sobre una carga en movimiento es paralela al campo B.", false, ["es perpendicular a B y a v", "es paralela a v", "es paralela a B si q &gt; 0", "es paralela a B si v ⊥ B"], 0, ["F = q·v × B es perpendicular a ambos."]);

  // ---- nivel 2
  M("p1", 2, "Un electrón, inicialmente en reposo, se acelera con 500 V y entra perpendicularmente en un campo de 2 mT. Calcula: a) su velocidad; b) el radio de su órbita." + CTE,
    [Nn("a) v =", 13259871, "m/s", { ph: "1,33*10^7" }), Nn("b) r =", 0.0377078, "m", { ph: "3,77*10^-2" })],
    ["a) eΔV = ½mv² ⇒ v = √(2eΔV/m) = 1,33·10⁷ m/s.", "b) r = mv/(eB) = 9,1·10⁻³¹·1,326·10⁷/(1,6·10⁻¹⁹·2·10⁻³)."], "v = 1,33·10⁷ m/s · r = 3,77·10⁻² m");
  M("p2", 2, "En un selector de velocidades hay E = 3·10⁴ V/m y B = 0,06 T. Los protones que lo atraviesan sin desviarse entran después en otro campo de 0,2 T perpendicular a su velocidad. Calcula: a) su velocidad; b) el radio de su órbita." + CTE,
    [Nn("a) v =", 500000, "m/s", { ph: "5*10^5" }), Nn("b) r =", 0.02609375, "m", { ph: "2,61*10^-2" })],
    ["a) v = E/B = 3·10⁴/0,06 = 5·10⁵ m/s.", "b) r = mv/(eB′) = 1,67·10⁻²⁷·5·10⁵/(1,6·10⁻¹⁹·0,2)."], "v = 5·10⁵ m/s · r = 2,61·10⁻² m");
  M("p3", 2, "Un ion con carga +e y velocidad 10⁵ m/s entra en un espectrómetro con B′ = 0,5 T y choca con la placa a 10 cm del punto de entrada. Calcula: a) su masa; b) su número másico (1 u = 1,66·10⁻²⁷ kg)." + CTE,
    [Nn("a) m =", 4e-26, "kg", { ph: "4,0*10^-26" }), Nn("b) A =", 24.096, "u", { ph: "24,1", tol: 0.01 })],
    ["Impacto a 2r = 0,10 m ⇒ r = 0,05 m.", "a) m = eB′r/v = 1,6·10⁻¹⁹·0,5·0,05/10⁵ = 4,0·10⁻²⁶ kg.", "b) A = m/(1 u) = 4,0·10⁻²⁶/1,66·10⁻²⁷ ≈ 24 (¡magnesio-24!)."], "m = 4,0·10⁻²⁶ kg · A ≈ 24");
  M("p4", 2, "Un ciclotrón tiene B = 1,5 T y las «D» miden R = 0,5 m. Para protones, calcula: a) la frecuencia del campo eléctrico; b) la energía cinética máxima al salir." + CTE,
    [Nn("a) f =", 22872567, "Hz", { ph: "2,29*10^7" }), Nn("b) E<sub>c</sub> =", 4.3114e-12, "J", { ph: "4,31*10^-12" })],
    ["a) f = eB/(2πm) = 1,6·10⁻¹⁹·1,5/(2π·1,67·10⁻²⁷) = 2,29·10⁷ Hz.", "b) v = eBR/m; Ec = e²B²R²/(2m) = (1,2·10⁻¹⁹)²/(3,34·10⁻²⁷) = 4,31·10⁻¹² J (≈ 27 MeV)."], "f = 2,29·10⁷ Hz · Ec = 4,31·10⁻¹² J");
  X("p5", 2, "¿A qué distancia de un hilo recto largo que lleva 8 A el campo magnético vale 4·10⁻⁵ T?" + CTE, "r =", 0.04, "m", ["r = μ₀I/(2πB).", "= 2·10⁻⁷·8/4·10⁻⁵."], "r = 0,04 m (4 cm)", { ph: "0,04" });
  X("p6", 2, "Dos hilos paralelos, separados 10 cm, llevan 4 A y 8 A en sentidos contrarios. Calcula el módulo del campo en el punto medio." + CTE, "B =", 4.8e-5, "T", ["Cada hilo está a 0,05 m del punto medio.", "Corrientes opuestas: entre los hilos los campos tienen el mismo sentido y se SUMAN: 2·10⁻⁷(4 + 8)/0,05."], "B = 4,8·10⁻⁵ T", { ph: "4,8*10^-5" });
  X("p7", 2, "Dos hilos paralelos separados 0,4 m llevan 3 A y 9 A en el mismo sentido. ¿A qué distancia del hilo de 3 A, entre los dos, el campo es nulo?", "x =", 0.1, "m", ["I₁/x = I₂/(d − x) ⇒ x = d·I₁/(I₁ + I₂).", "= 0,4·3/12."], "x = 0,10 m", { ph: "0,10" });
  X("p8", 2, "Un conductor de 0,25 m con 6 A forma 30° con un campo uniforme de 0,8 T. Calcula la fuerza sobre él.", "F =", 0.6, "N", ["F = B·I·L·sen θ con θ = 30°.", "= 0,8·6·0,25·0,5."], "F = 0,6 N", { ph: "0,6" });
  X("p9", 2, "Dos hilos paralelos separados 6 cm llevan 5 A y 12 A. Calcula la fuerza sobre un tramo de 2 m de cualquiera de ellos." + CTE, "F =", 4e-4, "N", ["F/L = μ₀I₁I₂/(2πd) = 2·10⁻⁷·60/0,06 = 2·10⁻⁴ N/m.", "F = (F/L)·L con L = 2 m."], "F = 4·10⁻⁴ N", { ph: "4*10^-4" });
  X("p10", 2, "¿Cuántas espiras debe tener un solenoide de 40 cm de longitud, con 2 A, para crear en su interior 0,01 T?" + CTE, "N =", 1591.5, "espiras", ["B = μ₀NI/L ⇒ N = B·L/(μ₀·I).", "= 0,01·0,4/(4π·10⁻⁷·2)."], "N ≈ 1 592 espiras", { ph: "1592", tol: 0.01 });
  X("p11", 2, "Una bobina de 20 espiras de 5 cm de radio lleva 3 A. Calcula el campo en su centro." + CTE, "B =", 7.5398e-4, "T", ["B = μ₀NI/(2R).", "= 4π·10⁻⁷·20·3/(2·0,05)."], "B ≈ 7,54·10⁻⁴ T", { ph: "7,54*10^-4" });
  M("p12", 2, "Un protón con v = 10⁶ m/s entra en un campo de 0,1 T formando 60° con él. Calcula: a) el radio de la hélice; b) su paso (avance por vuelta)." + CTE,
    [Nn("a) r =", 0.0903914, "m", { ph: "9,04*10^-2" }), Nn("b) paso =", 0.327904, "m", { ph: "0,328" })],
    ["a) r = m·v·sen θ/(eB) = 1,67·10⁻²⁷·10⁶·0,866/(1,6·10⁻²⁰).", "b) T = 2πm/(eB) = 6,56·10⁻⁷ s; paso = v·cos θ·T = 5·10⁵·6,56·10⁻⁷."], "r = 9,04·10⁻² m · paso = 0,328 m");
  O("d1", 2, "Un protón y un electrón entran con la misma velocidad perpendicularmente en el mismo campo B. ¿Cuál describe una circunferencia mayor?", ["el protón: mayor masa, mayor radio", "el electrón: tiene más carga", "las dos iguales", "ninguna: no se desvían"], 0, ["r = mv/(|q|B): misma |q|, v y B; r ∝ m."]);
  V("v5", 2, "Dos hilos paralelos con corrientes de sentidos contrarios se atraen.", false, ["se repelen: el campo de uno empuja al otro hacia fuera", "se atraen porque las cargas opuestas se atraen", "no se afectan", "sólo se atraen si I₁ = I₂"], 0, ["Mismo sentido ⇒ atracción; contrario ⇒ repulsión."]);
  V("v6", 2, "Una carga que entra paralela a las líneas de campo magnético sigue una trayectoria recta.", true, ["sen θ = 0 ⇒ F = 0", "el campo siempre desvía", "describe una espiral", "su velocidad se anula"], 0, ["Sin fuerza, MRU."]);
  O("d2", 2, "En una espira rectangular, el momento de giro es máximo cuando…", ["su plano es paralelo a B", "su plano es perpendicular a B", "no hay corriente", "es cero siempre"], 0, ["τ = NIAB sen θ con θ entre la normal y B: máximo con θ = 90°, es decir, plano ∥ B."]);
  O("d3", 2, "Si se duplica el campo magnético B en el que gira una partícula (misma v), su radio…", ["se reduce a la mitad", "se duplica", "no cambia", "se reduce a la cuarta parte"], 0, ["r ∝ 1/B."]);

  // ---- nivel 3
  X("q1", 3, "Un haz de iones atraviesa sin desviarse una zona con E = 10⁴ V/m y B = 0,1 T. Si se quita el campo eléctrico, los iones describen una circunferencia de 5 cm de radio. Calcula su relación carga/masa.", "q/m =", 2e7, "C/kg", ["v = E/B = 10⁵ m/s.", "Sólo B: r = mv/(qB) ⇒ q/m = v/(B·r) = 10⁵/(0,1·0,05)."], "q/m = 2·10⁷ C/kg", { ph: "2*10^7" });
  M("q2", 3, "Un hilo recto con 50 A lleva la corriente hacia el norte. A 5 cm, un electrón se mueve paralelo al hilo, también hacia el norte, con v = 2·10⁶ m/s. Calcula: a) el campo en el electrón; b) la fuerza sobre él; c) razona si el electrón se acerca o se aleja del hilo." + CTE,
    [Nn("a) B =", 2e-4, "T", { ph: "2*10^-4" }), Nn("b) F =", 6.4e-17, "N", { ph: "6,4*10^-17" }), C("c) El electrón…", ["se aleja del hilo (repulsión)", "se acerca al hilo (atracción)", "no se desvía", "gira alrededor del hilo sin cambiar de distancia"], 0)],
    ["a) B = μ₀I/(2πr) = 2·10⁻⁷·50/0,05 = 2·10⁻⁴ T.", "b) F = evB = 1,6·10⁻¹⁹·2·10⁶·2·10⁻⁴ (v ⊥ B).", "c) Una carga positiva paralela a la corriente sería atraída (como un hilo paralelo); el electrón, negativo, es repelido."], "B = 2·10⁻⁴ T · F = 6,4·10⁻¹⁷ N · se aleja");
  X("q3", 3, "Un hilo horizontal de 20 cm y 10 g está en un campo horizontal de 0,5 T perpendicular al hilo. ¿Qué intensidad debe circular para que el hilo quede suspendido sin caer? (g = 9,8 m/s².)", "I =", 0.98, "A", ["F magnética hacia arriba = peso: B·I·L = m·g.", "I = m·g/(B·L) = 0,01·9,8/(0,5·0,2)."], "I = 0,98 A (con g = 9,81: 0,981 A)", { ph: "0,98", tol: 0.01 });
  X("q4", 3, "Iones ²⁰Ne⁺ y ²²Ne⁺ (masa = A·u, 1 u = 1,66·10⁻²⁷ kg) entran con v = 2·10⁵ m/s en un espectrómetro con B′ = 0,2 T. Calcula la distancia entre los puntos de impacto." + CTE, "Δd =", 0.0415, "m", ["d = 2r = 2mv/(eB′); Δd = 2(m₂ − m₁)v/(eB′).", "= 2·(2·1,66·10⁻²⁷)·2·10⁵/(1,6·10⁻¹⁹·0,2)."], "Δd = 4,15·10⁻² m (4,15 cm)", { ph: "4,15*10^-2" });
  X("q5", 3, "Una bobina de 200 espiras rectangulares de 5 × 8 cm lleva 1,5 A en un campo de 0,4 T. La normal al plano de la bobina forma 30° con el campo. Calcula el momento de giro.", "τ =", 0.24, "N·m", ["A = 0,05·0,08 = 4·10⁻³ m².", "τ = N·I·A·B·sen 30° = 200·1,5·4·10⁻³·0,4·0,5."], "τ = 0,24 N·m", { ph: "0,24" });
  O("q6", 3, "Un electrón da una vuelta completa en un campo magnético uniforme. El trabajo realizado por la fuerza magnética en esa vuelta es…", ["cero", "positivo, 2πr·F", "negativo", "igual a su energía cinética"], 0, ["F ⊥ v en cada instante ⇒ W = 0, y además vuelve al punto de partida con la misma Ec."]);
  R("c1", "Razone por qué la fuerza magnética no realiza trabajo sobre una carga y qué trayectoria describe una carga que entra perpendicularmente en un campo magnético uniforme.",
    [{ t: "F = q·v × B es perpendicular a v", p: 0.25 }, { t: "P = F·v = 0: no hace trabajo, Ec y |v| constantes", p: 0.25 }, { t: "F de módulo constante y ⊥ v: fuerza centrípeta, MCU", p: 0.25 }, { t: "Obtiene r = mv/(qB) (o T = 2πm/qB)", p: 0.25 }],
    ["Producto vectorial ⇒ F ⊥ v.", "Igualar a mv²/r."], "Como F = q·v × B es perpendicular a v, F·v = 0: no hay trabajo y la rapidez es constante. Con v ⊥ B la fuerza es constante en módulo y centrípeta: movimiento circular uniforme de radio r = mv/(|q|B).");
  R("c2", "Explique el funcionamiento de un selector de velocidades y deduzca la velocidad de las partículas que lo atraviesan sin desviarse. ¿Depende de su carga o de su masa?",
    [{ t: "E y B perpendiculares entre sí y a v", p: 0.25 }, { t: "Fuerza eléctrica qE y magnética qvB en sentidos opuestos", p: 0.25 }, { t: "Igualdad qE = qvB ⇒ v = E/B", p: 0.25 }, { t: "No depende de q ni de m (se cancelan)", p: 0.25 }],
    ["Equilibrio de fuerzas."], "Si qE = qvB las fuerzas se compensan y la partícula sigue recta: v = E/B. La carga y la masa no intervienen, así que el selector filtra sólo por velocidad.");
  R("c3", "Dos conductores rectilíneos, paralelos e indefinidos, transportan corrientes I₁ e I₂. Deduzca la fuerza por unidad de longitud entre ellos y razone cuándo se atraen y cuándo se repelen.",
    [{ t: "Campo de un hilo en el otro: B₁ = μ₀I₁/(2πd)", p: 0.25 }, { t: "Fuerza sobre el segundo: F = B₁·I₂·L, perpendicular", p: 0.25 }, { t: "F/L = μ₀I₁I₂/(2πd), igual en módulo en los dos (3.ª ley)", p: 0.25 }, { t: "Mismo sentido ⇒ atracción; contrario ⇒ repulsión (mano derecha)", p: 0.25 }],
    ["Campo del hilo + fuerza sobre un conductor."], "B₁ = μ₀I₁/(2πd) en el hilo 2; F = B₁I₂L ⇒ F/L = μ₀I₁I₂/(2πd). Los hilos se atraen si las corrientes tienen el mismo sentido y se repelen si son opuestos.");
  R("c4", "Enumere tres diferencias entre el campo magnético y el campo eléctrico y razone por qué el campo magnético no es conservativo.",
    [{ t: "B actúa sólo sobre cargas en movimiento; E también en reposo", p: 0.25 }, { t: "F magnética ⊥ v (no trabaja); F eléctrica ∥ E", p: 0.25 }, { t: "Líneas de B cerradas, sin monopolos; las de E salen de + y llegan a −", p: 0.25 }, { t: "No conservativo: líneas cerradas / circulación no nula, sin potencial", p: 0.25 }],
    ["Tabla de contraste."], "B actúa sólo sobre cargas en movimiento; su fuerza es perpendicular a v y no hace trabajo; sus líneas son cerradas. Por eso la circulación de B a lo largo de una línea cerrada no es nula (Ampère) y no se puede definir un potencial.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Fuerzas y campos magnéticos", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Fuerza sobre una carga", "F = q·v × B"], ["Radio / periodo (v ⊥ B)", "r = mv/(qB) · T = 2πm/(qB)"], ["Selector de velocidades", "v = E/B"],
        ["Hilo recto", "B = μ₀I/(2πr)"], ["Centro de una espira", "B = μ₀NI/(2R)"], ["Solenoide (interior)", "B = μ₀NI/L"],
        ["Conductor", "F = I·L × B"], ["Dos hilos paralelos", "F/L = μ₀I₁I₂/(2πd)"], ["Espira", "τ = N·I·A·B·sen θ"]
      ] } },
    { titulo: "Mano derecha", ancha: true,
      tabla: { cab: ["Qué quieres", "Cómo"], filas: [
        ["F sobre carga +", "dedos en v → hacia B; pulgar = F"], ["F sobre carga −", "lo mismo y se invierte"], ["B de un hilo", "pulgar = I; dedos = líneas de B"], ["B en una espira", "dedos = I; pulgar = B dentro"]
      ] } },
    { titulo: "Resolver un problema de carga en B",
      pasos: ["Dibuja B (⊙/⊗), v y el signo de q.", "Sentido de F con la mano derecha.", "|q|vB = mv²/r.", "Despeja r y T.", "Interpreta: Ec constante."],
      nota: "Con q negativa, invierte la fuerza." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Carga negativa: mismo sentido de F que la positiva", bien: "F se invierte", por: "F = q·v × B." },
        { mal: "B = μ₀I/(2π·r²)", bien: "B = μ₀I/(2π·r)", por: "El hilo da 1/r." },
        { mal: "La fuerza magnética acelera la carga", bien: "Sólo la desvía", por: "F ⊥ v." },
        { mal: "Hilos con I en el mismo sentido se repelen", bien: "se atraen", por: "Al contrario que las cargas." },
        { mal: "mT sin pasar a T", bien: "1 mT = 10⁻³ T", por: "Unidades del SI." }
      ] }
  ];

  // ---------------------------------------------------------------- sección final de práctica
  var nuevas = B.parte.fis3a.nuevas;
  nuevas.push({ h: "8. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar unidades, contrastar los dos campos y el método de los problemas de cargas en un campo magnético.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t3", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis3a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
