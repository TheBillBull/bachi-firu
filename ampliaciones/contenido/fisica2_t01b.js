/* ============================================================
   Física II · ampliaciones · Tema 1 (parte B): Campo gravitatorio
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (las de los exámenes de Madrid): G = 6,67·10⁻¹¹; M_T = 5,97·10²⁴ kg; R_T = 6,37·10⁶ m;
   M_L = 7,35·10²² kg; R_L = 1,74·10⁶ m; d_TL = 3,84·10⁸ m; g0 = 9,8 m/s².
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t1.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo;
  function w(n, ref) { return H.w(n, ref && "fisica2/t1/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "El campo gravitatorio <b>g = GM/r²</b> es un vector que apunta a la masa; con varias masas se <b>suman vectores</b> (superposición). El punto neutro tiene g = 0 pero V ≠ 0.",
    "El potencial <b>V = −GM/r</b> y la energía potencial <b>Ep = −GMm/r</b> son negativos (ligado); el campo hace trabajo <b>W = −ΔEp = m(V<sub>A</sub> − V<sub>B</sub>)</b>, nulo sobre una equipotencial.",
    "La fuerza es central: se conserva el <b>momento angular</b> L = m·r·v (2.ª ley de Kepler: más rápido en el perihelio) y la 3.ª ley da T² = 4π²r³/GM.",
    "En órbita circular: <b>v = √(GM/r)</b>, <b>Ec = GMm/2r</b>, <b>Em = −GMm/2r</b>; al subir de órbita v baja y Em sube. La <b>velocidad de escape √(2GM/R)</b> no depende de la masa que escapa."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "Campo gravitatorio",
    autores: [
      { n: "Qué estudia", f: "la interacción entre masas: campo, energía y órbitas", l: "g (m/s²) · V (J/kg) · Ep, Em (J) · L (kg·m²/s)" },
      { n: "Kepler", f: "1609–1619", l: "tres leyes del movimiento planetario" },
      { n: "Newton", f: "1687", l: "ley de gravitación universal (<i>Principia</i>)" },
      { n: "Cavendish", f: "1798", l: "mide G con una balanza de torsión" },
      { n: "Hubble", f: "1929", l: "v = H₀·d: el universo se expande" }
    ],
    obras: ["G = 6,67·10⁻¹¹", "M_T = 5,97·10²⁴ kg", "R_T = 6,37·10⁶ m", "g₀ = 9,8 m/s²"],
    bloques: [
      { t: "Campo y superposición", frases: ["<b>g</b> = −GM/r²·<b>u</b>ᵣ: vector hacia la masa; siempre atractivo.", "Varias masas: se suman <b>vectores</b> (¡no módulos!).", "r es la distancia al <b>centro</b> (r = R + h)."],
        tabla: { cab: ["Gravitatorio", "Eléctrico (T2)"], filas: [["fuente: masa (+)", "carga (+ o −)"], ["solo atractivo", "atractivo o repulsivo"], ["G = 6,67·10⁻¹¹", "k = 9·10⁹"]] } },
      { t: "Potencial y energía potencial", frases: ["<b>V = −GM/r</b> (escalar); <b>Ep = −GMm/r</b>, con Ep(∞) = 0.", "<b>W</b><sub>campo</sub> = −ΔEp = m(V<sub>A</sub> − V<sub>B</sub>); sobre equipotencial, 0.", "mgh solo vale si h ≪ R."] },
      { t: "Momento angular y Kepler", frases: ["Fuerza central ⇒ <b>L = m·r·v</b> constante.", "2.ª ley: r<sub>p</sub>v<sub>p</sub> = r<sub>a</sub>v<sub>a</sub> (más veloz en el perihelio).", "3.ª ley: <b>T² = 4π²r³/GM</b>; sirve para pesar astros."] },
      { t: "Órbita circular", frases: ["<b>v = √(GM/r)</b>; Ec = GMm/2r; Ep = −GMm/r.", "<b>Em = −GMm/2r</b> = −Ec = Ep/2 &lt; 0 (ligado).", "Subir de órbita: v ↓, T ↑, Ep ↑, Em ↑."],
        tabla: { cab: ["Al aumentar r", "Efecto"], filas: [["v", "disminuye"], ["T", "aumenta"], ["Em", "aumenta (menos negativa)"]] } },
      { t: "Escape y energía mecánica", frases: ["<b>v</b><sub>e</sub> = √(2GM/R) = √2·v<sub>orb</sub>; no depende de m.", "Em &lt; 0 ligado · Em = 0 escape justo · Em &gt; 0 escapa.", "Altura máxima: ½v₀² − GM/R = −GM/r<sub>máx</sub>."],
        tabla: { cab: ["Cuerpo", "v escape"], filas: [["Tierra", "11,2 km/s"], ["Luna", "2,37 km/s"]] } },
      { t: "Cosmología", frases: ["Hubble: <b>v = H₀·d</b>, H₀ ≈ 70 km/s/Mpc.", "Pruebas del Big Bang: expansión, fondo de microondas (2,7 K), H y He.", "Corrimiento al rojo: z = Δλ/λ₀ ≈ v/c."] }
    ],
    resumen: [
      "La gravedad es atractiva: g y fuerza <b>hacia</b> la masa; V, Ep y Em ligada son <b>negativos</b>.",
      "g es un <b>vector</b> (se suma por componentes); V y Ep son <b>escalares</b> (se suman con su signo).",
      "Fuerza central ⇒ se conserva <b>L</b>; fuerza conservativa ⇒ se conserva <b>Em</b>.",
      "Un satélite que sube de órbita va <b>más lento</b> pero tiene <b>más energía</b>."
    ],
    conecta: [
      { con: "Tema 2 (campo eléctrico):", rel: "misma estructura con k y Q; allí hay repulsión." },
      { con: "Mates II (vectores, producto vectorial):", rel: "L = r × p y superposición por componentes." },
      { con: "FyQ I (T11, trabajo y energía):", rel: "ley de gravitación, mgh como aproximación." }
    ],
    claves: [
      ["Campo gravitatorio", "fuerza por unidad de masa: g = F/m (N/kg)"],
      ["Potencial", "energía potencial por unidad de masa: V = −GM/r"],
      ["Superficie equipotencial", "puntos con igual V; perpendicular a las líneas de campo"],
      ["Fuerza central", "su dirección pasa siempre por el mismo punto"],
      ["Momento angular", "L = r × m·v; constante bajo una fuerza central"],
      ["Perihelio / afelio", "punto de la órbita más cercano / más lejano al Sol"],
      ["Velocidad de escape", "mínima para llegar al infinito con v = 0 (Em = 0)"],
      ["Energía de ligadura", "|Em| de un satélite: lo que hay que aportar para escapar"],
      ["Punto neutro", "donde g = 0 por compensarse dos campos"],
      ["Ley de Hubble", "v = H₀·d: las galaxias se alejan más rápido cuanto más lejos"]
    ],
    cita: { txt: "Un satélite que sube de órbita va más lento, no más rápido.", autor: "Dato para recordar", obra: "v = √(GM/r): a mayor r, menor v" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    quiz1: { titulo: "Test: campo gravitatorio", preguntas: [
      { q: "¿Cómo cambia g si la distancia al centro de la Tierra se duplica?", op: ["Se reduce a la cuarta parte", "Se reduce a la mitad", "No cambia", "Se duplica"], ok: 0, porque: "g = GM/r²: al duplicar r, g se divide por 2² = 4." },
      { q: "La energía potencial gravitatoria de una masa m a distancia r de M es…", op: ["−GMm/r", "+GMm/r", "−GMm/r²", "mgh siempre"], ok: 0, porque: "Con Ep(∞) = 0 es negativa. mgh solo vale cerca de la superficie." },
      { q: "Un satélite en órbita circular tiene energía mecánica…", op: ["negativa e igual a −Ec", "positiva e igual a Ec", "nula", "negativa e igual a −2Ec"], ok: 0, porque: "Em = Ec + Ep = GMm/2r − GMm/r = −GMm/2r = −Ec." },
      { q: "Entre dos masas distintas, el punto neutro está…", op: ["más cerca de la masa menor", "más cerca de la masa mayor", "siempre en el punto medio", "fuera de la recta que las une"], ok: 0, porque: "x = d/(1 + √(M₂/M₁)): la masa pequeña necesita estar más cerca para igualar el campo de la grande." },
      { q: "En el afelio, un planeta tiene…", op: ["velocidad mínima", "velocidad máxima", "momento angular nulo", "energía mecánica mayor que en el perihelio"], ok: 0, porque: "r·v se conserva: r máximo ⇒ v mínima. Em también es constante." },
      { q: "La velocidad de escape de la Tierra para un cohete de 5 000 kg frente a un guijarro es…", op: ["la misma", "5 000 veces mayor", "5 000 veces menor", "depende del combustible"], ok: 0, porque: "m se cancela: v_e = √(2GM/R)." },
      { q: "El trabajo del campo gravitatorio al mover una masa sobre una superficie equipotencial es…", op: ["cero", "positivo", "negativo", "depende del camino"], ok: 0, porque: "W = m(V_A − V_B) = 0 porque V es constante." },
      { q: "Si un satélite pasa a una órbita de mayor radio, su energía mecánica…", op: ["aumenta (se hace menos negativa)", "disminuye", "se mantiene", "se hace positiva"], ok: 0, porque: "Em = −GMm/2r crece hacia 0 al aumentar r." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«Satélite a 400 km de altura: g = 6,67·10⁻¹¹·5,97·10²⁴/(4·10⁵)²».", op: ["Usa la altura como r; debe ser R_T + h", "Falta multiplicar por m", "G está mal", "No hay error"], ok: 0, porque: "r es la distancia al centro: r = 6,37·10⁶ + 4·10⁵ = 6,77·10⁶ m." },
      { q: "«Para subir el satélite 1 000 km: Ep = mgh = m·9,8·10⁶».", op: ["g no es constante a esa altura; hay que usar −GMm/r", "Falta pasar km a m", "Ep debe ser negativa", "No hay error"], ok: 0, porque: "A 1 000 km g ya es ≈ 7,3 m/s², y mgh no sirve para alturas comparables a R." },
      { q: "«|g| = |g₁| + |g₂| = 0,08 + 0,08 = 0,16 m/s²» (campos con ángulo entre sí).", op: ["Los campos son vectores: hay que sumar componentes", "Falta elevar al cuadrado", "Debe restarse", "No hay error"], ok: 0, porque: "Solo se suman módulos si los vectores tienen la misma dirección y sentido." },
      { q: "«Energía mecánica del satélite: Em = Ec + Ep = GMm/2r + GMm/r = +3GMm/2r».", op: ["Ep es negativa: Em = −GMm/2r", "Ec es negativa", "Falta dividir por m", "No hay error"], ok: 0, porque: "Ep = −GMm/r. Em = GMm/2r − GMm/r = −GMm/2r." },
      { q: "«Al subir de órbita el satélite gana energía, así que va más rápido».", op: ["Va más lento: v = √(GM/r) disminuye", "Es correcto", "Va igual", "Solo vale en órbitas elípticas"], ok: 0, porque: "La energía ganada se invierte en Ep (que sube el doble de lo que baja Ec)." },
      { q: "«Velocidad de escape: v = √(GM/R)».", op: ["Falta el factor 2: √(2GM/R)", "Sobra la raíz", "Es la velocidad de escape de la Luna", "No hay error"], ok: 0, porque: "√(GM/R) es la velocidad orbital rasante; la de escape es √2 veces mayor." },
      { q: "«El potencial en el punto neutro es 0 porque g = 0».", op: ["g = 0 no implica V = 0: V es suma de términos negativos", "Es correcto", "V vale infinito", "V vale GM/r"], ok: 0, porque: "g es la derivada (gradiente) de V, no V." }
    ] },
    tj1: { titulo: "Tarjetas: campo gravitatorio", cartas: [
      { a: "Campo gravitatorio de una masa M", b: "g = GM/r² hacia M (N/kg = m/s²)" },
      { a: "Potencial y energía potencial", b: "V = −GM/r; Ep = −GMm/r (Ep(∞) = 0)" },
      { a: "Trabajo del campo entre A y B", b: "W = −ΔEp = m(V_A − V_B)" },
      { a: "Velocidad orbital", b: "v = √(GM/r), independiente de m" },
      { a: "Energías en órbita circular", b: "Ec = GMm/2r · Ep = −GMm/r · Em = −GMm/2r" },
      { a: "Tercera ley de Kepler", b: "T² = 4π²r³/(GM)" },
      { a: "Segunda ley y momento angular", b: "L = m·r·v constante: r_p v_p = r_a v_a" },
      { a: "Velocidad de escape", b: "v_e = √(2GM/R) (Em = 0)" },
      { a: "Punto neutro entre M₁ y M₂", b: "x = d/(1 + √(M₂/M₁)) desde M₁" },
      { a: "Energía para cambiar de órbita (r₁ → r₂)", b: "ΔEm = (GMm/2)(1/r₁ − 1/r₂)" },
      { a: "Ley de Hubble", b: "v = H₀·d, H₀ ≈ 70 km/s/Mpc" },
      { a: "Radio de Schwarzschild", b: "R_s = 2GM/c²" }
    ] },
    emp1: { titulo: "Magnitud, unidad y carácter", consigna: "Une cada magnitud con su unidad en el SI.", pares: [
      ["Intensidad de campo g", "N/kg = m/s²"],
      ["Potencial V", "J/kg"],
      ["Energía potencial Ep", "J"],
      ["Momento angular L", "kg·m²/s"],
      ["Constante G", "N·m²/kg²"],
      ["Constante de Hubble H₀", "km/s por Mpc"]
    ] },
    cla1: { titulo: "Escalar o vectorial", consigna: "Clasifica cada magnitud.", categorias: ["Vectorial", "Escalar"], items: [
      { t: "Intensidad de campo g", c: 0 }, { t: "Fuerza gravitatoria", c: 0 }, { t: "Momento angular L", c: 0 },
      { t: "Potencial V", c: 1 }, { t: "Energía potencial", c: 1 }, { t: "Energía mecánica", c: 1 }
    ] },
    orden1: { titulo: "Problema de satélite: los pasos", consigna: "Ordena el método para calcular la energía de un satélite.", items: [
      { t: "Dibuja la órbita y marca r = R + h (al centro)." },
      { t: "Iguala fuerza gravitatoria y fuerza centrípeta." },
      { t: "Despeja v = √(GM/r)." },
      { t: "Calcula Ec = GMm/2r y Ep = −GMm/r." },
      { t: "Suma: Em = −GMm/2r y comprueba que es negativa." },
      { t: "Da el resultado con unidades e interprétalo." }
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
  var CTE = " (G = 6,67·10<sup>−11</sup> N·m²/kg²; M<sub>T</sub> = 5,97·10<sup>24</sup> kg; R<sub>T</sub> = 6,37·10<sup>6</sup> m)";

  // ---- nivel 1
  X("a1", 1, "Calcula la intensidad del campo gravitatorio en la superficie de la Tierra." + CTE, "g =", 9.813, "m/s²", ["g = GM/R².", "= 6,67·10⁻¹¹·5,97·10²⁴/(6,37·10⁶)² = 3,982·10¹⁴/4,058·10¹³."], "g ≈ 9,81 m/s² (en los exámenes se usa también 9,8)", { ph: "9,81", tol: 0.01 });
  X("a2", 1, "¿Cuánto vale g a 400 km de altura sobre la superficie terrestre (órbita de la Estación Espacial)?" + CTE, "g =", 8.688, "m/s²", ["r = R_T + h = 6,37·10⁶ + 4·10⁵ = 6,77·10⁶ m (¡al centro!).", "g = GM/r² = 3,982·10¹⁴/(6,77·10⁶)²."], "g ≈ 8,69 m/s²", { ph: "8,69" });
  X("a3", 1, "Calcula la fuerza con que la Tierra atrae a la Luna (M<sub>L</sub> = 7,35·10²² kg; distancia 3,84·10⁸ m)." + CTE, "F =", 1.9848e20, "N", ["F = G M_T M_L / d².", "= 6,67·10⁻¹¹·5,97·10²⁴·7,35·10²²/(3,84·10⁸)²."], "F ≈ 1,98·10²⁰ N", { ph: "1,98*10^20", tol: 0.01 });
  X("a4", 1, "Calcula g en la superficie de la Luna (M<sub>L</sub> = 7,35·10²² kg; R<sub>L</sub> = 1,74·10⁶ m; G = 6,67·10⁻¹¹).", "g<sub>L</sub> =", 1.6193, "m/s²", ["g = G M_L / R_L².", "= 6,67·10⁻¹¹·7,35·10²²/(1,74·10⁶)²."], "g_L ≈ 1,62 m/s², unas 6 veces menos que en la Tierra", { ph: "1,62" });
  X("a5", 1, "Calcula la energía potencial gravitatoria de una masa de 100 kg en la superficie terrestre (origen de energías en el infinito)." + CTE, "E<sub>p</sub> =", -6.2512e9, "J", ["Ep = −GMm/R.", "= −3,982·10¹⁴·100/6,37·10⁶. Sale negativa."], "Ep ≈ −6,25·10⁹ J", { ph: "-6,25*10^9" });
  X("a6", 1, "Calcula el potencial gravitatorio terrestre a una altura sobre la superficie igual al radio de la Tierra." + CTE, "V =", -3.1256e7, "J/kg", ["r = R_T + R_T = 2R_T (¡no R_T!).", "V = −GM/(2R_T) = −3,982·10¹⁴/1,274·10⁷."], "V ≈ −3,13·10⁷ J/kg", { ph: "-3,13*10^7" });
  X("a7", 1, "Calcula la velocidad orbital de un satélite que describe una órbita circular a 600 km de altura sobre la Tierra." + CTE, "v =", 7558.5, "m/s", ["r = 6,37·10⁶ + 6·10⁵ = 6,97·10⁶ m.", "v = √(GM/r) = √(3,982·10¹⁴/6,97·10⁶)."], "v ≈ 7,56·10³ m/s (7,56 km/s)", { ph: "7,56*10^3" });
  X("a8", 1, "Calcula la velocidad de escape desde la superficie de la Tierra." + CTE, "v<sub>e</sub> =", 11181, "m/s", ["v_e = √(2GM/R).", "= √(2·3,982·10¹⁴/6,37·10⁶) = √(1,250·10⁸)."], "v_e ≈ 1,12·10⁴ m/s (11,2 km/s)", { ph: "1,12*10^4", tol: 0.01 });
  X("a9", 1, "Calcula el radio de la órbita de un satélite geoestacionario (periodo 24 h = 86 400 s)." + CTE, "r =", 4.2227e7, "m", ["GMm/r² = m(2π/T)²r ⇒ r³ = GM T²/4π².", "r³ = 3,982·10¹⁴·86400²/(4π²) = 7,53·10²² ⇒ r = 4,22·10⁷ m."], "r ≈ 4,22·10⁷ m (h ≈ 3,59·10⁷ m sobre la superficie)", { ph: "4,22*10^7", tol: 0.01 });
  X("a10", 1, "Calcula la energía mecánica de un satélite de 200 kg en una órbita circular de radio 2R<sub>T</sub>." + CTE, "E<sub>m</sub> =", -3.1256e9, "J", ["Em = −GMm/2r con r = 2R_T = 1,274·10⁷ m.", "= −3,982·10¹⁴·200/(2·1,274·10⁷) ... recuerda el 2 del denominador."], "Em ≈ −3,13·10⁹ J", { ph: "-3,13*10^9" });
  X("a11", 1, "Un planeta tarda 8 años terrestres en dar una vuelta al Sol. ¿Cuál es el semieje mayor de su órbita en unidades astronómicas (UA)?", "a =", 4, "UA", ["Tercera ley con la Tierra (T = 1 año, a = 1 UA): T²/a³ = 1.", "a³ = 8² = 64 ⇒ a = 4 UA."], "a = 4 UA", { tol: 0.005 });
  X("a12", 1, "La Tierra (5,97·10²⁴ kg) orbita el Sol a 1,496·10¹¹ m con v = 2,98·10⁴ m/s (perpendicular al radio). Calcula el módulo de su momento angular.", "L =", 2.6615e40, "kg·m²/s", ["L = m·r·v (v ⊥ r).", "= 5,97·10²⁴·1,496·10¹¹·2,98·10⁴."], "L ≈ 2,66·10⁴⁰ kg·m²/s", { ph: "2,66*10^40" });
  O("b1", 1, "Si la distancia al centro de un planeta se triplica, el campo gravitatorio…", ["se reduce a la novena parte", "se reduce a la tercera parte", "se triplica", "no cambia"], 0, ["g ∝ 1/r²: 1/3² = 1/9."]);
  O("b2", 1, "El signo de la energía potencial gravitatoria Ep = −GMm/r indica que…", ["la masa está ligada: hay que aportar energía para llevarla al infinito", "la fuerza es repulsiva", "la masa no tiene energía", "m es negativa"], 0, ["Ep(∞) = 0 y Ep disminuye al acercarse: es un pozo de energía."]);
  O("b3", 1, "En una órbita elíptica alrededor del Sol se conserva…", ["el momento angular y la energía mecánica", "la velocidad", "la energía cinética", "la energía potencial"], 0, ["Fuerza central ⇒ L constante; fuerza conservativa ⇒ Em constante."]);
  O("b4", 1, "Las líneas de campo gravitatorio de una masa puntual son…", ["radiales y entrantes", "radiales y salientes", "circunferencias", "paralelas"], 0, ["El campo apunta hacia la masa."]);
  V("v1", 1, "La velocidad de escape de un planeta depende de la masa del objeto que se lanza.", false, ["m se cancela al imponer Em = 0", "a mayor masa, más energía hace falta, luego más velocidad", "depende solo de la dirección", "se lanza siempre a 11,2 km/s"], 0, ["½mv² = GMm/R ⇒ v = √(2GM/R)."]);
  V("v2", 1, "Las líneas de campo gravitatorio de dos masas pueden cortarse en el punto neutro.", false, ["en cada punto g tiene una sola dirección; en el punto neutro simplemente no hay línea (g = 0)", "se cortan en ángulo recto", "se cortan siempre", "el punto neutro es una masa"], 0, ["Dos líneas que se cortasen darían dos direcciones de g en un mismo punto."]);
  V("v3", 1, "El trabajo del campo gravitatorio al llevar una masa por una superficie equipotencial es nulo.", true, ["W = m(V_A − V_B) = 0 porque V es constante", "la fuerza es nula", "no hay desplazamiento", "siempre es positivo"], 0, ["Equipotencial: mismo V en todos sus puntos."]);
  V("v4", 1, "Si g = 0 en un punto entre dos masas, entonces el potencial en ese punto también es 0.", false, ["V = −G(M₁/r₁ + M₂/r₂) es suma de términos negativos y no se anula", "V siempre vale 0 si g = 0", "V es infinito", "g y V son proporcionales"], 0, ["Potencial y campo son magnitudes distintas."]);

  // ---- nivel 2
  X("m1", 2, "Calcula el trabajo que realiza el campo gravitatorio terrestre cuando un satélite de 500 kg pasa de la superficie a una altura igual a R<sub>T</sub>." + CTE, "W<sub>campo</sub> =", -1.5628e10, "J", ["W_campo = −ΔEp = −(Ep₂ − Ep₁).", "Ep₁ = −GMm/R_T; Ep₂ = −GMm/2R_T; ΔEp = GMm/2R_T = +1,56·10¹⁰ J.", "El campo frena al satélite: trabajo negativo."], "W ≈ −1,56·10¹⁰ J", { ph: "-1,56*10^10" });
  X("m2", 2, "Se lanza verticalmente una sonda desde la superficie de la Tierra con 5 000 m/s. Calcula la altura máxima sobre la superficie (sin rozamiento)." + CTE, "h<sub>máx</sub> =", 1.5921e6, "m", ["Em/m = ½·5000² − GM/R = 1,25·10⁷ − 6,25·10⁷ = −5,0·10⁷ J/kg.", "−GM/r_máx = −5,0·10⁷ ⇒ r_máx = 7,96·10⁶ m.", "h = r_máx − R_T."], "h ≈ 1,59·10⁶ m", { ph: "1,59*10^6", tol: 0.01 });
  X("m3", 2, "Calcula a qué distancia del centro de la Tierra el campo gravitatorio terrestre-lunar es nulo (sobre la recta que las une). M<sub>L</sub> = 7,35·10²² kg; d = 3,84·10⁸ m; M<sub>T</sub> = 5,97·10²⁴ kg.", "x =", 3.4565e8, "m", ["GM_T/x² = GM_L/(d − x)² ⇒ x/(d − x) = √(M_T/M_L) = 9,01.", "x = d/(1 + √(M_L/M_T)) = 3,84·10⁸/1,111."], "x ≈ 3,46·10⁸ m (el 90 % de la distancia, más cerca de la Luna)", { ph: "3,46*10^8" });
  X("m4", 2, "Dos masas de 3·10²⁴ kg están en A(−4·10⁷, 0) m y B(4·10⁷, 0) m. Calcula el módulo del campo gravitatorio en P(0, 3·10⁷) m (G = 6,67·10⁻¹¹).", "|g| =", 0.096048, "m/s²", ["r = 5·10⁷ m; g₁ = g₂ = GM/r² = 0,0800 m/s².", "Las componentes x se anulan; cada componente y vale 0,0800·(3/5).", "|g| = 2·0,0800·0,6 (¡no 0,16!)."], "|g| ≈ 9,6·10⁻² m/s², dirigido hacia el eje x (−y)", { ph: "9,6*10^-2" });
  X("m5", 2, "Con las mismas masas del ejercicio anterior (3·10²⁴ kg en A y B), calcula el potencial gravitatorio en P(0, 3·10⁷) m (G = 6,67·10⁻¹¹).", "V =", -8.004e6, "J/kg", ["V = V₁ + V₂ = −2GM/r, con r = 5·10⁷ m.", "Se suman escalares: no hay que descomponer."], "V ≈ −8,0·10⁶ J/kg", { ph: "-8,0*10^6" });
  X("m6", 2, "Un meteorito se deja caer desde el reposo a una altura igual a R<sub>T</sub> sobre la superficie. Calcula con qué velocidad llega al suelo, sin atmósfera." + CTE, "v =", 7906.4, "m/s", ["Em conservada: −GM/2R = ½v² − GM/R.", "v² = GM/R ⇒ v = √(GM/R)."], "v ≈ 7,91·10³ m/s", { ph: "7,91*10^3" });
  X("m7", 2, "¿Qué energía hay que comunicar a un satélite de 1 000 kg, inicialmente en reposo en el suelo, para ponerlo en órbita circular a 400 km de altura? (desprecia el giro de la Tierra)." + CTE, "ΔE =", 3.3103e10, "J", ["Em₁ = −GMm/R = −6,25·10¹⁰ J.", "Em₂ = −GMm/(2(R + h)) = −2,94·10¹⁰ J con r = 6,77·10⁶ m.", "ΔE = Em₂ − Em₁."], "ΔE ≈ 3,31·10¹⁰ J", { ph: "3,31*10^10" });
  X("m8", 2, "¿Qué energía hay que aportar a un satélite de 500 kg para pasarlo de una órbita circular de radio 1,5R<sub>T</sub> a otra de radio 3R<sub>T</sub>?" + CTE, "ΔE<sub>m</sub> =", 5.2093e9, "J", ["ΔEm = (GMm/2)(1/r₁ − 1/r₂).", "1/r₁ − 1/r₂ = 1/(9,555·10⁶) − 1/(1,911·10⁷) = 5,23·10⁻⁸."], "ΔEm ≈ 5,21·10⁹ J", { ph: "5,21*10^9" });
  X("m9", 2, "Un cometa pasa por el perihelio a 8,8·10¹⁰ m del Sol con v = 5,4·10⁴ m/s. En el afelio está a 5,25·10¹² m. Calcula su velocidad en el afelio.", "v<sub>a</sub> =", 905.14, "m/s", ["Se conserva L: r_p·v_p = r_a·v_a (v ⊥ r en ambos puntos).", "v_a = 8,8·10¹⁰·5,4·10⁴/5,25·10¹²."], "v_a ≈ 905 m/s (casi 60 veces menos)", { ph: "9,05*10^2" });
  X("m10", 2, "La Luna tarda 27,3 días (2,36·10⁶ s) en dar una vuelta a la Tierra, a 3,84·10⁸ m. Calcula la masa de la Tierra. (G = 6,67·10⁻¹¹)", "M<sub>T</sub> =", 6.0173e24, "kg", ["M = 4π²r³/(G T²).", "r³ = 5,66·10²⁵; T² = 5,57·10¹²."], "M ≈ 6,0·10²⁴ kg", { ph: "6,0*10^24", tol: 0.02 });
  X("m11", 2, "¿A qué altura sobre la superficie de la Tierra el campo gravitatorio vale la mitad que en la superficie? (R<sub>T</sub> = 6,37·10⁶ m)", "h =", 2.6385e6, "m", ["GM/r² = ½·GM/R² ⇒ r² = 2R² ⇒ r = √2·R.", "h = r − R = (√2 − 1)R."], "h ≈ 2,64·10⁶ m", { ph: "2,64*10^6" });
  X("m12", 2, "Calcula la velocidad de escape de la Luna (M<sub>L</sub> = 7,35·10²² kg; R<sub>L</sub> = 1,74·10⁶ m; G = 6,67·10⁻¹¹).", "v<sub>e</sub> =", 2373.8, "m/s", ["v_e = √(2GM_L/R_L) = √(5,63·10⁶)."], "v_e ≈ 2,37·10³ m/s", { ph: "2,37*10^3" });
  X("m13", 2, "Calcula el periodo, en minutos, de la Estación Espacial en órbita circular a 400 km de altura." + CTE, "T =", 92.440, "min", ["r = 6,77·10⁶ m; v = √(GM/r) = 7,67·10³ m/s.", "T = 2πr/v = 5546 s ÷ 60."], "T ≈ 92,4 min (unas 15,6 vueltas al día)", { ph: "92,4" });
  X("m14", 2, "Calcula la densidad media de la Tierra (suponla esférica)." + CTE, "ρ =", 5514.0, "kg/m³", ["ρ = M/(4/3·π·R³).", "R³ = 2,585·10²⁰ m³."], "ρ ≈ 5,5·10³ kg/m³", { ph: "5,5*10^3" });
  X("m15", 2, "Si a 100 km de altura se calcula el aumento de energía potencial con mgh (g₀ = GM/R²) en lugar de la fórmula exacta, ¿qué error relativo (en %) se comete?", "error =", 1.5699, "%", ["Exacta: ΔEp = GMm h/(R(R + h)). Aproximada: GMm h/R².", "Error relativo = (aproximada − exacta)/exacta = (R + h)/R − 1 = h/R = 100/6370 ≈ 1,57 %. (Si se divide entre la aproximada sale h/(R + h) ≈ 1,55 %: también se acepta.)"], "≈ 1,6 % por exceso", { ph: "1,6", tol: 0.02 });
  O("b5", 2, "Un satélite pasa a una órbita de mayor radio. Entonces…", ["Ec disminuye, Ep aumenta y Em aumenta", "Ec aumenta, Ep disminuye y Em disminuye", "las tres aumentan", "Em no cambia"], 0, ["v = √(GM/r) baja; Ep = −GMm/r sube; Em = −GMm/2r sube."]);
  O("b6", 2, "Un cuerpo se lanza con Em &gt; 0 desde la superficie de un planeta. Su trayectoria es…", ["abierta: llega al infinito con velocidad no nula", "una elipse", "una circunferencia", "cae al planeta"], 0, ["Em &gt; 0 ⇒ no está ligado: escapa."]);
  O("b7", 2, "Dos satélites A y B de masas m y 4m orbitan a la misma altura. Entonces…", ["tienen la misma velocidad y B tiene 4 veces más energía cinética", "B va 4 veces más rápido", "B va 2 veces más rápido", "A tiene más energía cinética"], 0, ["v no depende de m; Ec = GMm/2r sí."]);
  V("v5", 2, "Un satélite en órbita circular tiene energía mecánica negativa.", true, ["Em = −GMm/2r &lt; 0: está ligado", "Em = +GMm/2r", "Em = 0 en toda órbita", "Em es positiva si v es grande"], 0, ["Em = Ec + Ep = GMm/2r − GMm/r."]);
  V("v6", 2, "Al subir un satélite de órbita, el trabajo del campo es positivo.", false, ["el campo atrae y el desplazamiento es hacia fuera: W = −ΔEp &lt; 0", "el campo empuja hacia fuera", "el campo no hace trabajo", "W = ΔEp"], 0, ["Ep aumenta ⇒ W_campo = −ΔEp negativo."]);

  // ---- nivel 3
  M("p1", 3, "Un satélite de 500 kg describe una órbita circular de radio 2R<sub>T</sub> alrededor de la Tierra." + CTE + " Calcula: a) su velocidad; b) su energía mecánica; c) la energía que hay que aportarle para pasar a una órbita de radio 4R<sub>T</sub>.",
    [Nn("a) v =", 5590.7, "m/s", { ph: "5,59*10^3" }), Nn("b) E<sub>m</sub> =", -7.814e9, "J", { ph: "-7,81*10^9" }), Nn("c) ΔE =", 3.907e9, "J", { ph: "3,91*10^9" })],
    ["r = 1,274·10⁷ m. a) v = √(GM/r) = 5,59·10³ m/s.", "b) Em = −GMm/2r = −7,81·10⁹ J.", "c) Em₂ = −GMm/(2·4R_T) = Em₁/2 ⇒ ΔE = +3,91·10⁹ J."], "v = 5,59·10³ m/s · Em = −7,81·10⁹ J · ΔE = 3,91·10⁹ J");
  M("p2", 3, "Calcula en el punto medio entre la Tierra y la Luna: a) el módulo del campo gravitatorio total; b) el potencial gravitatorio. (M<sub>T</sub> = 5,97·10²⁴ kg; M<sub>L</sub> = 7,35·10²² kg; d = 3,84·10⁸ m; G = 6,67·10⁻¹¹)",
    [Nn("a) |g| =", 0.010669, "m/s²", { ph: "1,07*10^-2" }), Nn("b) V =", -2.0995e6, "J/kg", { ph: "-2,10*10^6" })],
    ["r = 1,92·10⁸ m para las dos. Los campos son opuestos: g = G(M_T − M_L)/r² (hacia la Tierra).", "V = −G(M_T + M_L)/r (los potenciales se suman)."], "|g| = 1,07·10⁻² m/s² hacia la Tierra · V = −2,10·10⁶ J/kg");
  X("p3", 3, "Un satélite artificial de la Tierra con órbita de radio 7,0·10⁶ m tiene un periodo de 5 830 s. Otro satélite orbita a 2,8·10⁷ m del centro. Sin usar G ni M, calcula su periodo.", "T<sub>2</sub> =", 46640, "s", ["T₂²/T₁² = (r₂/r₁)³ = 4³ = 64.", "T₂ = 8·T₁."], "T₂ ≈ 4,66·10⁴ s (≈ 13 h)", { ph: "4,66*10^4" });
  M("p4", 3, "Un planeta tiene M = 6,42·10²³ kg y R = 3,39·10⁶ m (G = 6,67·10⁻¹¹). Calcula: a) la velocidad de escape; b) la energía mínima necesaria para que una sonda de 2 000 kg en su superficie escape.",
    [Nn("a) v<sub>e</sub> =", 5026.3, "m/s", { ph: "5,03*10^3" }), Nn("b) E<sub>mín</sub> =", 2.5263e10, "J", { ph: "2,53*10^10" })],
    ["a) v_e = √(2GM/R) = 5,03·10³ m/s.", "b) Em debe pasar de −GMm/R a 0: E = GMm/R = ½ m v_e² = 2,53·10¹⁰ J."], "v_e = 5,03·10³ m/s · E = 2,53·10¹⁰ J");
  X("p5", 3, "Una sonda se lanza desde la superficie terrestre con 12 000 m/s. Calcula su velocidad cuando esté muy lejos de la Tierra (en el infinito), sin rozamiento." + CTE, "v<sub>∞</sub> =", 4356.2, "m/s", ["Em/m = ½·12000² − GM/R = 7,2·10⁷ − 6,25·10⁷ = 9,5·10⁶ J/kg &gt; 0.", "En el infinito Ep = 0: ½v∞² = 9,5·10⁶."], "v∞ ≈ 4,36·10³ m/s", { ph: "4,36*10^3" });
  M("p6", 3, "Un satélite geoestacionario de 1 000 kg órbita la Tierra con periodo 24 h." + CTE + " Calcula: a) su altura sobre la superficie; b) su energía mecánica; c) su velocidad.",
    [Nn("a) h =", 3.5857e7, "m", { ph: "3,59*10^7", tol: 0.01 }), Nn("b) E<sub>m</sub> =", -4.715e9, "J", { ph: "-4,71*10^9", tol: 0.01 }), Nn("c) v =", 3070.8, "m/s", { ph: "3,07*10^3", tol: 0.01 })],
    ["r³ = GM·T²/4π² ⇒ r = 4,22·10⁷ m; h = r − R_T.", "Em = −GMm/2r.", "v = √(GM/r) = 2πr/T."], "h = 3,59·10⁷ m · Em = −4,71·10⁹ J · v = 3,07·10³ m/s");
  R("c1", "Razone por qué la energía mecánica de un satélite en órbita circular es negativa y qué significa ese signo.",
    [{ t: "Escribe Ec = GMm/2r y Ep = −GMm/r (o equivalentes)", p: 0.25 }, { t: "Concluye Em = Ec + Ep = −GMm/2r &lt; 0", p: 0.25 }, { t: "Interpreta: satélite ligado; Ep(∞) = 0", p: 0.25 }, { t: "Indica que |Em| es la energía que hay que aportar para escapar", p: 0.25 }],
    ["Fuerza gravitatoria = fuerza centrípeta ⇒ mv² = GMm/r.", "Sustituye en Em = ½mv² − GMm/r."], "Em = Ec + Ep = GMm/2r − GMm/r = −GMm/2r &lt; 0: el satélite está ligado. Hay que aportarle |Em| para llevarlo al infinito, donde Em = 0.");
  R("c2", "Enuncia la segunda ley de Kepler y explica, usando el momento angular, por qué un planeta se mueve más deprisa en el perihelio que en el afelio.",
    [{ t: "Enuncia: áreas iguales en tiempos iguales", p: 0.25 }, { t: "Fuerza central ⇒ momento de la fuerza nulo ⇒ L constante", p: 0.25 }, { t: "Usa L = m·r·v (v perpendicular a r en los extremos)", p: 0.25 }, { t: "Concluye: r menor ⇒ v mayor", p: 0.25 }],
    ["τ = r × F = 0 ⇒ dL/dt = 0."], "La gravedad es central, luego L = m r v es constante. En el perihelio r es mínimo, así que v es máxima; en el afelio r es máximo y v mínima.");
  R("c3", "Deduzca la expresión de la velocidad de escape desde la superficie de un planeta y razone si depende de la masa del cuerpo lanzado.",
    [{ t: "Plantea Em = 0 (energía en el infinito con v = 0)", p: 0.25 }, { t: "½mv² − GMm/R = 0", p: 0.25 }, { t: "Obtiene v = √(2GM/R)", p: 0.25 }, { t: "Dice que m se cancela: no depende", p: 0.25 }],
    ["Conservación de la energía mecánica."], "½ m v_e² − GMm/R = 0 ⇒ v_e = √(2GM/R). La masa m se cancela, luego no depende de ella.");
  R("c4", "¿Puede ser nulo el campo gravitatorio en un punto en el que el potencial no lo es? Razónelo con dos masas iguales y pon un ejemplo.",
    [{ t: "Dice que sí (punto neutro)", p: 0.25 }, { t: "En el punto medio los campos son iguales y opuestos: g = 0", p: 0.25 }, { t: "V = −G(M/r + M/r) ≠ 0", p: 0.25 }, { t: "Explica: g es vector (se anula), V es escalar con suma de negativos", p: 0.25 }],
    ["Superposición del campo y del potencial."], "Sí: en el punto medio de dos masas iguales los campos se anulan (g = 0), pero V = −2GM/r ≠ 0 porque se suman potenciales negativos.");
  R("c5", "Dibuja y describe las líneas de campo y las superficies equipotenciales de una masa puntual. ¿Qué relación guardan y qué trabajo realiza el campo sobre una equipotencial?",
    [{ t: "Líneas radiales, entrantes en la masa", p: 0.25 }, { t: "Equipotenciales: esferas concéntricas", p: 0.25 }, { t: "Son perpendiculares entre sí", p: 0.25 }, { t: "Trabajo nulo sobre una equipotencial", p: 0.25 }],
    ["W = m(V_A − V_B)."], "Líneas radiales hacia la masa; equipotenciales, esferas concéntricas perpendiculares a ellas. Sobre una equipotencial V no cambia y el trabajo del campo es nulo.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Fórmulas del campo gravitatorio", ancha: true,
      tabla: { cab: ["Magnitud", "Expresión"], filas: [
        ["Campo", "g = GM/r² (hacia M)"], ["Potencial", "V = −GM/r"], ["Energía potencial", "Ep = −GMm/r"],
        ["Trabajo del campo", "W = −ΔEp = m(V_A − V_B)"], ["Velocidad de escape", "v_e = √(2GM/R)"]
      ] } },
    { titulo: "Órbita circular (radio r)", ancha: true,
      tabla: { cab: ["Magnitud", "Expresión"], filas: [
        ["v", "√(GM/r)"], ["T", "2π√(r³/GM)"], ["Ec", "GMm/2r"], ["Ep", "−GMm/r"], ["Em", "−GMm/2r = −Ec"]
      ] } },
    { titulo: "Resolver un problema de satélite",
      pasos: ["Dibuja y marca r = R + h.", "Fuerza gravitatoria = centrípeta.", "Despeja v (y T).", "Calcula Ec, Ep y Em con signo.", "Interpreta el signo."],
      nota: "r siempre al centro del astro." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "r = h", bien: "r = R + h", por: "La distancia es al centro." },
        { mal: "|g| = |g₁| + |g₂|", bien: "suma vectorial", por: "Los campos son vectores." },
        { mal: "Em = +GMm/2r", bien: "Em = −GMm/2r", por: "Ep es negativa." },
        { mal: "Al subir de órbita va más rápido", bien: "va más lento", por: "v = √(GM/r)." },
        { mal: "v_e = √(GM/R)", bien: "v_e = √(2GM/R)", por: "Es √2 veces la orbital." }
      ] }
  ];

  // ---------------------------------------------------------------- sección final de práctica (se añade a las nuevas de la parte A)
  var nuevas = B.parte.fis1a.nuevas;
  nuevas.push({ h: "10. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar unidades, el carácter escalar o vectorial y el método de los problemas de satélite.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t1", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis1a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
