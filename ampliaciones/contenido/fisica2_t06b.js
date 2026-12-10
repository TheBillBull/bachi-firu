/* ============================================================
   Física II · ampliaciones · Tema 6 (parte B): Ondas electromagnéticas
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (las de los exámenes de Madrid): c = 3·10⁸ m/s; ε₀ = 8,85·10⁻¹² C²/(N·m²); h = 6,63·10⁻³⁴ J·s; e = 1,6·10⁻¹⁹ C.
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t6.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t6/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "Onda EM: <b>E y B perpendiculares entre sí y a la propagación, en fase</b>; avanza en el sentido de <b>E × B</b>. En el vacío, <b>c = 1/√(μ₀ε₀) = 3·10⁸ m/s</b> para toda frecuencia, y <b>E₀ = c·B₀</b>. Ecuación: E = E₀·sen(ωt − kx).",
    "<b>c = λ·f</b>. Espectro (de menor a mayor f y E): radio, microondas, infrarrojo, visible (380–750 nm), ultravioleta, rayos X, γ. <b>E = h·f = hc/λ</b>; más frecuencia ⇒ más energía por fotón (X y γ, ionizantes).",
    "Cambio de medio: <b>f no cambia</b>; <b>n = c/v ≥ 1</b>, <b>v = c/n</b>, <b>λ = λ₀/n</b>. El color lo da f. La dispersión (n depende de λ) separa los colores en un prisma.",
    "Interferencia: constructiva si <b>Δr = mλ</b>, destructiva si Δr = (m+½)λ. Young: <b>i = λD/d</b>. Difracción en una rendija: primer mínimo en <b>λD/a</b>; la luz se abre más cuanto más estrecha es la rendija.",
    "Polarización (ampliación): sólo las ondas transversales se polarizan; ley de Malus I = I₀cos²θ."
  ];

  var vistazo = {
    titulo: "Ondas electromagnéticas",
    autores: [
      { n: "Qué estudia", f: "ondas de campos eléctrico y magnético que se propagan, incluso en el vacío, y sus fenómenos ondulatorios", l: "E (V/m) · B (T) · c (m/s) · f (Hz) · λ (m) · n · E fotón (J, eV)" },
      { n: "James C. Maxwell", f: "1865", l: "predice las ondas EM y calcula c = 1/√(μ₀ε₀)" },
      { n: "Thomas Young", f: "1801", l: "interferencia de la luz con dos rendijas" },
      { n: "Heinrich Hertz", f: "1887", l: "genera y detecta ondas de radio" }
    ],
    obras: ["c = 3·10⁸ m/s", "h = 6,63·10⁻³⁴ J·s", "ε₀ = 8,85·10⁻¹² C²/(N·m²)"],
    bloques: [
      { t: "Naturaleza", frases: ["<b>E ⟂ B ⟂ propagación</b>, en fase; avance según E × B.", "Se propaga en el vacío; <b>c = 1/√(μ₀ε₀) = 3·10⁸ m/s</b>.", "<b>E₀ = c·B₀</b>; ecuación: E = E₀·sen(ωt − kx)."],
        tabla: { cab: ["Onda EM", "Onda sonora"], filas: [["transversal, sin medio", "longitudinal, con medio"], ["v = c en el vacío", "v = 340 m/s en el aire"]] } },
      { t: "Espectro", frases: ["<b>c = λ·f</b>: más f ⇒ menos λ.", "Radio · micro · IR · visible · UV · X · γ.", "Visible: 380–750 nm (≈ 4–8·10¹⁴ Hz)."],
        tabla: { cab: ["Banda", "λ típica"], filas: [["radio FM", "3 m"], ["microondas/wifi", "12 cm"], ["visible", "500 nm"], ["rayos X", "0,1 nm"]] } },
      { t: "Energía", frases: ["<b>E = h·f = hc/λ</b> (por fotón).", "1 eV = 1,6·10⁻¹⁹ J.", "X y γ: ionizantes; la radio no.", "<b>I ∝ E₀²</b>."] },
      { t: "Cambio de medio", frases: ["<b>f constante</b>; v y λ disminuyen.", "<b>n = c/v ≥ 1</b>; λ = λ₀/n.", "Dispersión: n depende de λ."],
        tabla: { cab: ["Se conserva", "Cambia"], filas: [["f (y el color)", "v = c/n"], ["la fase en la frontera", "λ = λ₀/n"]] } },
      { t: "Interferencia (Young)", frases: ["Máximo: Δr = mλ; mínimo: (m+½)λ.", "<b>Interfranja i = λD/d</b>.", "En agua, i se divide por n."],
        tabla: { cab: ["Interferencia", "Difracción (1 rendija)"], filas: [["máximos en mλD/d", "mínimos en mλD/a"], ["2 focos coherentes", "a ≈ λ: se nota"]] } },
      { t: "Polarización y fotón", frases: ["Sólo las ondas transversales se polarizan.", "Malus: <b>I = I₀·cos²θ</b> (ampliación).", "Onda al propagarse, fotones al interaccionar."] }
    ],
    resumen: [
      "E y B <b>perpendiculares y en fase</b>; E₀ = c·B₀; avanza según E × B.",
      "<b>c = λ·f</b> y <b>E = h·f</b>: más frecuencia, más energía.",
      "Al cambiar de medio <b>f se conserva</b>; v = c/n y λ = λ₀/n.",
      "Young: <b>i = λD/d</b>; difracción: se nota si a ≈ λ."
    ],
    conecta: [
      { con: "Tema 5 (ondas y sonido):", rel: "misma ecuación de onda, c = λf; interferencia y difracción de las ondas mecánicas." },
      { con: "Tema 9 (física cuántica):", rel: "E = h·f lleva al efecto fotoeléctrico y a los fotones." },
      { con: "Tema 7 (óptica geométrica):", rel: "reflexión y refracción con ángulos, n = c/v, lentes y espejos." },
      { con: "Temas 3 y 4 (campo magnético e inducción):", rel: "Faraday + Maxwell dan lugar a las ondas EM." },
      { con: "Matemáticas II:", rel: "producto vectorial (E × B), trigonometría y potencias de 10." }
    ],
    claves: [
      ["Onda electromagnética", "oscilación acoplada de E y B que se propaga, transversal, sin medio"],
      ["Velocidad de la luz", "c = 1/√(μ₀ε₀) ≈ 3·10⁸ m/s en el vacío"],
      ["Espectro EM", "ordenación de las ondas EM por f (o λ)"],
      ["Fotón", "paquete de energía E = h·f de la radiación EM"],
      ["Índice de refracción", "n = c/v ≥ 1; dice cuánto frena el medio la luz"],
      ["Dispersión", "dependencia de n con λ; separa los colores"],
      ["Interferencia", "suma de ondas coherentes; refuerzo o cancelación"],
      ["Interfranja", "distancia entre dos máximos consecutivos: i = λD/d"],
      ["Difracción", "la onda se abre al pasar por una abertura de tamaño ≈ λ"],
      ["Polarización", "E vibra en una sola dirección; prueba de que la luz es transversal"]
    ],
    cita: { txt: "La luz es una onda electromagnética: lo único que cambia entre la radio y los rayos X es la frecuencia.", autor: "Dato para recordar", obra: "c = λ·f es igual para todas; E = h·f crece con f" }
  };

  var datos = {
    quiz1: { titulo: "Test: ondas electromagnéticas", preguntas: [
      { q: "En una onda electromagnética plana, E y B son…", op: ["perpendiculares entre sí y a la propagación, y en fase", "paralelos entre sí", "perpendiculares y con desfase de 90°", "paralelos a la propagación"], ok: 0, porque: "Es transversal: E ⟂ B ⟂ v, y E y B se anulan y son máximos a la vez." },
      { q: "En el vacío, la velocidad de las ondas electromagnéticas…", op: ["es c para todas las frecuencias", "depende de la frecuencia", "es mayor para la luz violeta", "es menor para la radio"], ok: 0, porque: "c = 1/√(μ₀ε₀) sólo depende del vacío." },
      { q: "Ordenadas de menor a mayor frecuencia: radio, microondas, …", op: ["infrarrojo, visible, ultravioleta, X, γ", "visible, infrarrojo, ultravioleta, X, γ", "infrarrojo, ultravioleta, visible, γ, X", "γ, X, ultravioleta, visible, infrarrojo"], ok: 0, porque: "Radio, micro, IR, visible, UV, X, γ." },
      { q: "¿Qué fotón tiene más energía?", op: ["el de rayos X", "el de luz visible", "el de microondas", "el de radio FM"], ok: 0, porque: "E = h·f: mayor f, mayor energía." },
      { q: "Al pasar la luz del aire al agua, ¿qué no cambia?", op: ["la frecuencia", "la longitud de onda", "la velocidad", "el índice de refracción"], ok: 0, porque: "La frecuencia la impone la fuente." },
      { q: "Si n = 1,5, la velocidad de la luz en ese medio es…", op: ["2·10⁸ m/s", "4,5·10⁸ m/s", "3·10⁸ m/s", "1,5·10⁸ m/s"], ok: 0, porque: "v = c/n = 3·10⁸/1,5." },
      { q: "Una luz de 600 nm en el vacío tiene en un vidrio de n = 1,5 una longitud de onda de…", op: ["400 nm", "900 nm", "600 nm", "300 nm"], ok: 0, porque: "λ = λ₀/n." },
      { q: "En el experimento de Young, la interfranja aumenta si…", op: ["aumenta λ", "aumenta d", "disminuye D", "se sumerge en agua"], ok: 0, porque: "i = λD/d." },
      { q: "Una onda EM se propaga hacia +x con E en +y. B apunta en…", op: ["+z", "−z", "+y", "−x"], ok: 0, porque: "ĵ × k̂ = î: el avance es E × B." },
      { q: "¿Qué onda NO se puede polarizar?", op: ["el sonido en el aire", "la luz", "las ondas de radio", "los rayos X"], ok: 0, porque: "Sólo las transversales; el sonido es longitudinal." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«Al entrar en el agua, la luz cambia su frecuencia y por eso cambia de color».", op: ["La frecuencia (y el color) no cambia; cambian v y λ", "Es correcto", "Cambian f y λ, no v", "Cambia sólo la amplitud"], ok: 0, porque: "f la fija la fuente." },
      { q: "«La luz va más rápido en el vidrio que en el aire porque es más denso».", op: ["Va más lenta: v = c/n con n ≥ 1", "Es correcto", "Va igual", "Depende del color únicamente"], ok: 0, porque: "n > 1 frena la luz." },
      { q: "«En una onda EM, E y B están desfasados 90°».", op: ["Están en fase: máximos y ceros a la vez", "Es correcto", "Están en oposición de fase", "B está retrasado un periodo"], ok: 0, porque: "E = E₀sen(ωt − kx) y B = B₀sen(ωt − kx)." },
      { q: "«Una radio de 100 MHz tiene λ = 3 000 m».", op: ["λ = c/f = 3 m", "Es correcto", "λ = 300 m", "λ = 0,3 m"], ok: 0, porque: "3·10⁸/10⁸ = 3 m (¡cuidado con M = 10⁶!)." },
      { q: "«Los rayos X tienen menos energía que la luz visible porque su λ es menor».", op: ["Menor λ ⇒ mayor f ⇒ mayor energía", "Es correcto", "Tienen la misma", "Depende de la intensidad"], ok: 0, porque: "E = hc/λ." },
      { q: "«B₀ = E₀·c».", op: ["B₀ = E₀/c", "Es correcto", "B₀ = E₀/c²", "B₀ = c/E₀"], ok: 0, porque: "E₀ = c·B₀." },
      { q: "«En agua, la interfranja de Young crece porque λ aumenta».", op: ["λ disminuye en el agua y la interfranja se reduce un factor n", "Es correcto", "No cambia", "Crece un factor n"], ok: 0, porque: "i = λD/d con λ = λ₀/n." },
      { q: "«Si estrecho la rendija, la mancha de luz se hace más estrecha».", op: ["Se ensancha (difracción)", "Es correcto", "No cambia", "Se hace más intensa y estrecha"], ok: 0, porque: "y₁ = λD/a crece al disminuir a." }
    ] },
    tj1: { titulo: "Tarjetas: ondas electromagnéticas", cartas: [
      { a: "Velocidad de la luz en el vacío", b: "c = 1/√(μ₀ε₀) ≈ 3·10⁸ m/s" },
      { a: "Relación entre campos", b: "E₀ = c·B₀" },
      { a: "Onda EM hacia +x", b: "E = E₀·sen(ωt − kx) ĵ ; B = B₀·sen(ωt − kx) k̂" },
      { a: "Sentido de propagación", b: "El de E × B" },
      { a: "Relación λ, f", b: "c = λ·f" },
      { a: "Energía de un fotón", b: "E = h·f = hc/λ" },
      { a: "1 eV", b: "1,6·10⁻¹⁹ J" },
      { a: "Orden del espectro (menor a mayor f)", b: "radio, micro, IR, visible, UV, X, γ" },
      { a: "Visible", b: "380–750 nm; 4–8·10¹⁴ Hz" },
      { a: "Índice de refracción", b: "n = c/v ≥ 1" },
      { a: "Al cambiar de medio", b: "f constante; v = c/n; λ = λ₀/n" },
      { a: "Dispersión", b: "n depende de λ; el violeta se desvía más" },
      { a: "Young: interfranja", b: "i = λD/d" },
      { a: "Difracción por una rendija", b: "mínimos: a·sen θ = mλ; y₁ = λD/a" }
    ] },
    emp1: { titulo: "Banda y ejemplo", consigna: "Une cada banda del espectro con un ejemplo típico.", pares: [
      ["Ondas de radio", "emisora FM, λ ≈ 3 m"],
      ["Microondas", "horno y wifi, λ ≈ 12 cm"],
      ["Infrarrojo", "mando a distancia"],
      ["Luz visible", "λ entre 380 y 750 nm"],
      ["Ultravioleta", "bronceado y esterilización"],
      ["Rayos X", "radiografía, λ ≈ 0,1 nm"]
    ] },
    cla1: { titulo: "¿Electromagnética o mecánica?", consigna: "Clasifica cada afirmación según el tipo de onda.", categorias: ["Onda electromagnética", "Onda sonora (mecánica)"], items: [
      { t: "Se propaga en el vacío", c: 0 }, { t: "E y B perpendiculares", c: 0 }, { t: "Velocidad 3·10⁸ m/s en el vacío", c: 0 },
      { t: "Es longitudinal", c: 1 }, { t: "Necesita un medio material", c: 1 }, { t: "Velocidad 340 m/s en el aire", c: 1 }
    ] },
    orden1: { titulo: "Espectro: de menor a mayor energía", consigna: "Ordena de menor a mayor energía por fotón.", items: [
      { t: "Ondas de radio" }, { t: "Microondas" }, { t: "Infrarrojo" }, { t: "Luz visible" }, { t: "Ultravioleta" }, { t: "Rayos X" }, { t: "Rayos γ" }
    ] },
    orden2: { titulo: "Problema de fotones: los pasos", consigna: "Ordena el método.", items: [
      { t: "Pasa λ al SI (nm → 10⁻⁹ m)." },
      { t: "Calcula la frecuencia f = c/λ." },
      { t: "Calcula E = h·f en julios." },
      { t: "Si piden eV, divide entre 1,6·10⁻¹⁹." },
      { t: "Interpreta: ¿banda del espectro?, ¿ionizante?" }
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
  var CTE = " (<i>c</i> = 3·10<sup>8</sup> m/s)";
  var CTH = " (<i>c</i> = 3·10<sup>8</sup> m/s; <i>h</i> = 6,63·10<sup>−34</sup> J·s; 1 eV = 1,6·10<sup>−19</sup> J)";

  // ---- nivel 1
  X("a1", 1, "El horno de microondas y el wifi usan 2,45 GHz." + CTE + " Calcula la longitud de onda.", "λ =", 0.12244898, "m", ["λ = c/f.", "= 3·10⁸/2,45·10⁹."], "λ ≈ 0,122 m", { ph: "0,122" });
  X("a2", 1, "Una luz naranja tiene λ = 600 nm en el vacío." + CTE + " Calcula su frecuencia.", "f =", 5e14, "Hz", ["600 nm = 6·10⁻⁷ m.", "f = c/λ = 3·10⁸/6·10⁻⁷."], "f = 5·10¹⁴ Hz", { ph: "5*10^14" });
  X("a3", 1, "Un radar emite ondas de 3 cm de longitud de onda." + CTE + " Calcula su frecuencia.", "f =", 1e10, "Hz", ["3 cm = 0,03 m.", "f = 3·10⁸/0,03."], "f = 10¹⁰ Hz (10 GHz)", { ph: "10^10" });
  X("a4", 1, "El campo eléctrico de una onda EM tiene amplitud 60 V/m." + CTE + " Calcula la amplitud del campo magnético.", "B₀ =", 2e-7, "T", ["B₀ = E₀/c.", "= 60/3·10⁸."], "B₀ = 2·10⁻⁷ T", { ph: "2*10^-7" });
  X("a5", 1, "Una onda EM tiene B₀ = 1,5·10⁻⁷ T." + CTE + " Calcula E₀.", "E₀ =", 45, "V/m", ["E₀ = c·B₀.", "= 3·10⁸·1,5·10⁻⁷."], "E₀ = 45 V/m", { ph: "45" });
  X("a6", 1, "Una luz tiene f = 5·10¹⁴ Hz. Calcula su periodo.", "T =", 2e-15, "s", ["T = 1/f = 1/5·10¹⁴."], "T = 2·10⁻¹⁵ s", { ph: "2*10^-15" });
  X("a7", 1, "Calcula la energía de un fotón de frecuencia 5·10¹⁴ Hz (<i>h</i> = 6,63·10<sup>−34</sup> J·s).", "E =", 3.315e-19, "J", ["E = h·f.", "= 6,63·10⁻³⁴·5·10¹⁴."], "E = 3,32·10⁻¹⁹ J", { ph: "3,32*10^-19" });
  X("a8", 1, "Expresa en eV la energía del fotón del ejercicio anterior (3,315·10⁻¹⁹ J; 1 eV = 1,6·10⁻¹⁹ J).", "E =", 2.071875, "eV", ["E(eV) = E(J)/1,6·10⁻¹⁹.", "= 3,315·10⁻¹⁹/1,6·10⁻¹⁹."], "E ≈ 2,07 eV", { ph: "2,07" });
  X("a9", 1, "La luz del Sol tarda en llegar a la Tierra, a 1,5·10¹¹ m." + CTE + " ¿Cuántos segundos tarda?", "t =", 500, "s", ["t = d/c.", "= 1,5·10¹¹/3·10⁸."], "t = 500 s (≈ 8 min 20 s)", { ph: "500" });
  X("a10", 1, "Calcula la velocidad de la luz en un vidrio de índice de refracción 1,5." + CTE, "v =", 2e8, "m/s", ["v = c/n.", "= 3·10⁸/1,5."], "v = 2·10⁸ m/s", { ph: "2*10^8" });
  X("a11", 1, "Una luz de 600 nm en el vacío entra en un vidrio de n = 1,5. Calcula su longitud de onda en el vidrio.", "λ =", 400, "nm", ["λ = λ₀/n.", "= 600/1,5."], "λ = 400 nm", { ph: "400" });
  X("a12", 1, "La luz viaja a 2,25·10⁸ m/s en cierto líquido." + CTE + " Calcula su índice de refracción.", "n =", 1.333333, undefined, ["n = c/v.", "= 3·10⁸/2,25·10⁸."], "n = 1,33 (agua)", { ph: "1,33" });
  O("b1", 1, "Una onda electromagnética es…", ["transversal y no necesita medio", "longitudinal y necesita medio", "transversal y necesita medio", "longitudinal y no necesita medio"], 0, ["E y B vibran perpendiculares a la propagación; se propaga en el vacío."]);
  O("b2", 1, "¿Cuál de estas radiaciones tiene mayor longitud de onda?", ["ondas de radio", "luz visible", "rayos X", "ultravioleta"], 0, ["λ = c/f: la de menor frecuencia."]);
  O("b3", 1, "Al pasar la luz del aire al vidrio, permanece constante…", ["la frecuencia", "la velocidad", "la longitud de onda", "el índice de refracción"], 0, ["La fija la fuente."]);
  V("v1", 1, "Los rayos X tienen más energía por fotón que la luz visible.", true, ["mayor frecuencia ⇒ E = h·f mayor", "tienen mayor longitud de onda", "viajan más rápido", "tienen más amplitud siempre"], 0, ["E = h·f."]);
  V("v2", 1, "Las ondas de radio viajan en el vacío más rápido que la luz visible.", false, ["todas las ondas EM van a c en el vacío", "tienen mayor frecuencia", "son mecánicas", "sólo viajan por el aire"], 0, ["c = 1/√(μ₀ε₀) no depende de f."]);
  V("v3", 1, "La luz necesita un medio material para propagarse.", false, ["llega del Sol a través del vacío", "es una onda longitudinal", "sólo viaja por el aire", "es una onda mecánica"], 0, ["Es una onda EM."]);

  // ---- nivel 2
  M("p1", 2, "El campo eléctrico de una onda EM en el vacío es E = 90·sen(10⁹π·t − (10π/3)·x) ĵ (SI)." + CTE + " Calcula: a) la frecuencia; b) la longitud de onda; c) la amplitud del campo magnético.",
    [Nn("a) f =", 5e8, "Hz", { ph: "5*10^8" }), Nn("b) λ =", 0.6, "m", { ph: "0,6" }), Nn("c) B₀ =", 3e-7, "T", { ph: "3*10^-7" })],
    ["f = ω/2π = 10⁹π/2π.", "λ = 2π/k = 2π/(10π/3) = 0,6 m (o c/f).", "B₀ = E₀/c = 90/3·10⁸."], "f = 5·10⁸ Hz · λ = 0,6 m · B₀ = 3·10⁻⁷ T");
  X("p2", 2, "Un pulso láser enviado a la Luna vuelve tras 2,56 s." + CTE + " Calcula la distancia a la Luna.", "d =", 3.84e8, "m", ["Ida y vuelta: 2d = c·t.", "d = 3·10⁸·2,56/2."], "d = 3,84·10⁸ m", { ph: "3,84*10^8" });
  X("p3", 2, "Unos rayos X tienen λ = 0,10 nm." + CTH + " Calcula la energía de un fotón en keV.", "E =", 12.43125, "keV", ["E = hc/λ = 6,63·10⁻³⁴·3·10⁸/10⁻¹⁰ = 1,989·10⁻¹⁵ J.", "÷1,6·10⁻¹⁹ = 12 431 eV."], "E ≈ 12,4 keV", { ph: "12,4" });
  M("p4", 2, "Una luz de 500 nm (vacío) entra en agua (n = 1,33)." + CTE + " Calcula en el agua: a) la longitud de onda; b) la velocidad.",
    [Nn("a) λ =", 375.94, "nm", { ph: "376" }), Nn("b) v =", 2.2556e8, "m/s", { ph: "2,26*10^8" })],
    ["λ = λ₀/n = 500/1,33.", "v = c/n = 3·10⁸/1,33."], "λ ≈ 376 nm · v ≈ 2,26·10⁸ m/s");
  X("p5", 2, "El campo eléctrico de una onda EM tiene amplitud 100 V/m. Calcula su intensidad media <i>I</i> = ½·<i>ε</i><sub>0</sub>·<i>c</i>·<i>E</i><sub>0</sub>² (<i>ε</i><sub>0</sub> = 8,85·10<sup>−12</sup> C²/N·m²; <i>c</i> = 3·10<sup>8</sup> m/s).", "I =", 13.275, "W/m²", ["I = ½·8,85·10⁻¹²·3·10⁸·100².", "= 0,5·8,85·10⁻¹²·3·10⁸·10⁴."], "I ≈ 13,3 W/m²", { ph: "13,3" });
  M("p6", 2, "En un experimento de Young se usa luz de 500 nm, rendijas separadas 0,50 mm y una pantalla a 1,5 m. Calcula: a) la interfranja; b) la posición del cuarto máximo respecto al central.",
    [Nn("a) i =", 1.5e-3, "m", { ph: "1,5*10^-3" }), Nn("b) y₄ =", 6e-3, "m", { ph: "6*10^-3" })],
    ["i = λD/d = 5·10⁻⁷·1,5/5·10⁻⁴.", "y₄ = 4·i."], "i = 1,5 mm · y₄ = 6 mm");
  X("p7", 2, "Un puntero láser de 5,0 mW emite luz de 633 nm." + CTH + " ¿Cuántos fotones emite por segundo?", "N =", 1.5912519e16, "fotones/s", ["Energía de un fotón: hc/λ = 3,14·10⁻¹⁹ J.", "N = P/E = 5·10⁻³/3,14·10⁻¹⁹."], "N ≈ 1,6·10¹⁶ fotones/s", { ph: "1,59*10^16" });
  X("p8", 2, "¿Qué longitud de onda tiene un fotón de energía 2,0 eV?" + CTH, "λ =", 621.5625, "nm", ["E = 3,2·10⁻¹⁹ J.", "λ = hc/E = 6,63·10⁻³⁴·3·10⁸/3,2·10⁻¹⁹ = 6,22·10⁻⁷ m."], "λ ≈ 622 nm (rojo-naranja)", { ph: "622" });
  M("p9", 2, "Luz de 500 nm incide sobre una rendija de 0,10 mm de anchura; la pantalla está a 2,0 m. Calcula: a) la posición del primer mínimo; b) la anchura del máximo central.",
    [Nn("a) y₁ =", 0.01, "m", { ph: "0,01" }), Nn("b) anchura =", 0.02, "m", { ph: "0,02" })],
    ["y₁ = λD/a = 5·10⁻⁷·2/10⁻⁴ = 10⁻² m.", "Anchura = 2y₁."], "y₁ = 10 mm · anchura = 20 mm");
  M("p10", 2, "Una emisora de radio FM emite a 98,8 MHz." + CTE + " Calcula: a) su longitud de onda; b) su periodo.",
    [Nn("a) λ =", 3.0364372, "m", { ph: "3,04" }), Nn("b) T =", 1.0121457e-8, "s", { ph: "1,01*10^-8" })],
    ["λ = c/f = 3·10⁸/9,88·10⁷.", "T = 1/f."], "λ ≈ 3,04 m · T ≈ 1,01·10⁻⁸ s");
  X("p11", 2, "En una onda EM, ω = 6π·10⁸ rad/s." + CTE + " Calcula el número de ondas <i>k</i>.", "k =", 6.2831853, "rad/m", ["k = ω/c.", "= 6π·10⁸/3·10⁸ = 2π."], "k = 2π ≈ 6,28 rad/m", { ph: "6,28" });
  X("p12", 2, "Calcula la longitud de onda del wifi de 5 GHz." + CTE, "λ =", 0.06, "m", ["λ = c/f = 3·10⁸/5·10⁹."], "λ = 0,06 m = 6 cm", { ph: "0,06" });
  X("p13", 2, "¿Cuántas longitudes de onda caben en una lámina de vidrio (n = 1,52) de 1,0 mm de espesor para luz de 550 nm (en el vacío)?", "N =", 2763.6364, undefined, ["N = nL/λ₀.", "= 1,52·10⁻³/5,5·10⁻⁷."], "N ≈ 2 764 longitudes de onda", { ph: "2764" });
  X("p14", 2, "(Ampliación) Luz natural de 100 W/m² atraviesa un polarizador y después otro con el eje a 30° del primero. Calcula la intensidad final.", "I =", 37.5, "W/m²", ["Tras el primero: 100/2 = 50 W/m².", "Malus: 50·cos²30° = 50·0,75."], "I = 37,5 W/m²", { ph: "37,5" });
  O("o1", 2, "E apunta a +y y B a −z. La onda se propaga hacia…", ["−x", "+x", "+z", "−y"], 0, ["ĵ × (−k̂) = −î."]);
  O("o2", 2, "Luz roja (700 nm) y violeta (400 nm) en el vacío. ¿Cuál tiene fotones más energéticos?", ["el violeta", "el rojo", "los dos igual", "depende de la intensidad"], 0, ["E = hc/λ: menor λ, mayor E."]);
  V("v4", 2, "Si se duplica la frecuencia de una onda EM en el vacío, su longitud de onda se reduce a la mitad.", true, ["c = λ·f con c constante", "c se duplica", "λ no cambia", "la amplitud se reduce"], 0, ["λ = c/f."]);
  V("v5", 2, "Un fotón de luz roja tiene más energía que uno de luz violeta.", false, ["el violeta tiene mayor f y por tanto mayor E", "el rojo tiene mayor f", "tienen igual E", "depende del medio"], 0, ["E = h·f."]);

  // ---- nivel 3
  M("q1", 3, "El campo magnético de una onda EM en el vacío es B = 2,0·10⁻⁷·sen(3π·10⁸·t − π·x) k̂ (SI)." + CTE + " Calcula: a) la amplitud del campo eléctrico; b) la longitud de onda; c) la intensidad media (<i>ε</i><sub>0</sub> = 8,85·10<sup>−12</sup> C²/N·m²).",
    [Nn("a) E₀ =", 60, "V/m", { ph: "60" }), Nn("b) λ =", 2, "m", { ph: "2" }), Nn("c) I =", 4.7790, "W/m²", { ph: "4,78" })],
    ["E₀ = c·B₀ = 3·10⁸·2·10⁻⁷ = 60 V/m.", "k = π ⇒ λ = 2π/k = 2 m (y f = 1,5·10⁸ Hz).", "I = ½·8,85·10⁻¹²·3·10⁸·60² = 4,78 W/m²."], "E₀ = 60 V/m · λ = 2 m · I ≈ 4,78 W/m²");
  X("q2", 3, "En un montaje de Young la interfranja en el aire es 4,0 mm. Al sumergirlo en un líquido pasa a 3,0 mm. Calcula el índice de refracción del líquido.", "n =", 1.3333333, undefined, ["En el líquido λ = λ₀/n ⇒ i′ = i/n.", "n = i/i′ = 4/3."], "n ≈ 1,33 (agua)", { ph: "1,33" });
  M("q3", 3, "En un experimento de Young (λ = 600 nm, d = 0,30 mm, D = 2,0 m) se coloca delante de una rendija una lámina transparente de 12 µm de espesor e índice 1,5. El camino óptico de esa rendija aumenta en (n − 1)·e. Calcula: a) el número de franjas que se desplaza el patrón; b) el desplazamiento de la franja central.",
    [Nn("a) N =", 10, undefined, { ph: "10" }), Nn("b) Δy =", 0.04, "m", { ph: "0,04" })],
    ["Δr extra = (n − 1)e = 0,5·12·10⁻⁶ = 6·10⁻⁶ m.", "N = Δr/λ = 6·10⁻⁶/6·10⁻⁷ = 10 franjas.", "Δy = N·i = 10·4 mm = 40 mm (i = λD/d = 4 mm)."], "10 franjas · Δy = 4,0 cm");
  X("q4", 3, "Un fotón tiene λ₁ = 300 nm y otro λ₂ = 600 nm. ¿Cuánto vale E₁/E₂?", "E₁/E₂ =", 2, undefined, ["E = hc/λ ⇒ E₁/E₂ = λ₂/λ₁.", "= 600/300."], "E₁/E₂ = 2", { ph: "2" });
  M("q5", 3, "La intensidad de la radiación solar sobre la Tierra es 1 361 W/m² (suponla una onda plana)." + CTE + " Con I = ½·ε₀·c·E₀² (ε₀ = 8,85·10⁻¹²) calcula: a) la amplitud del campo eléctrico; b) la del campo magnético.",
    [Nn("a) E₀ =", 1012.54, "V/m", { ph: "1,01*10^3" }), Nn("b) B₀ =", 3.3751e-6, "T", { ph: "3,38*10^-6" })],
    ["E₀ = √(2I/(ε₀c)) = √(2·1361/(8,85·10⁻¹²·3·10⁸)).", "B₀ = E₀/c."], "E₀ ≈ 1,0·10³ V/m · B₀ ≈ 3,4·10⁻⁶ T");
  M("q6", 3, "Una bombilla radia 100 W de forma isótropa como ondas EM." + CTE + " (ε₀ = 8,85·10⁻¹²) A 2,0 m de ella, calcula: a) la intensidad; b) la amplitud del campo eléctrico.",
    [Nn("a) I =", 1.9894368, "W/m²", { ph: "1,99" }), Nn("b) E₀ =", 38.712, "V/m", { ph: "38,7" })],
    ["I = P/(4πr²) = 100/(4π·4).", "E₀ = √(2I/(ε₀c))."], "I ≈ 1,99 W/m² · E₀ ≈ 38,7 V/m");
  M("q7", 3, "La luz ultravioleta de 300 nm tiene una frecuencia y una energía por fotón que quieres conocer." + CTH + " Calcula: a) la frecuencia; b) la energía en eV.",
    [Nn("a) f =", 1e15, "Hz", { ph: "10^15" }), Nn("b) E =", 4.14375, "eV", { ph: "4,14" })],
    ["f = c/λ = 3·10⁸/3·10⁻⁷.", "E = hf = 6,63·10⁻¹⁹ J ÷ 1,6·10⁻¹⁹."], "f = 10¹⁵ Hz · E ≈ 4,14 eV");
  X("q8", 3, "Luz de 600 nm atraviesa una rendija de 0,20 mm y la pantalla está a 3,0 m. Calcula la posición del segundo mínimo respecto al centro.", "y₂ =", 0.018, "m", ["y_m = m·λD/a con m = 2.", "= 2·6·10⁻⁷·3/2·10⁻⁴."], "y₂ = 18 mm", { ph: "0,018" });
  R("c1", "Describa las características de una onda electromagnética plana: dirección de los campos, relación entre sus amplitudes y velocidad en el vacío.",
    [{ t: "E y B perpendiculares entre sí y a la propagación (transversal)", p: 0.25 }, { t: "En fase; avance en el sentido de E × B", p: 0.25 }, { t: "E₀ = c·B₀", p: 0.25 }, { t: "c = 1/√(μ₀ε₀) ≈ 3·10⁸ m/s en el vacío, para toda frecuencia; no necesita medio", p: 0.25 }],
    ["Piensa en E, B y v como un triedro."], "La onda EM es transversal: E y B son perpendiculares entre sí y a la propagación, oscilan en fase y la onda avanza en el sentido de E × B. Sus amplitudes cumplen E₀ = c·B₀. Se propaga en el vacío a c = 1/√(μ₀ε₀) ≈ 3·10⁸ m/s, igual para todas las frecuencias.");
  R("c2", "Ordene las regiones del espectro electromagnético por energía de sus fotones y explique por qué los rayos X son más peligrosos que las ondas de radio.",
    [{ t: "Radio < microondas < IR < visible < UV < X < γ por f y E", p: 0.25 }, { t: "E = h·f (o hc/λ)", p: 0.25 }, { t: "Rayos X: f muy alta, fotones de miles de eV", p: 0.25 }, { t: "Ionizan átomos y moléculas (dañan tejidos); la radio no", p: 0.25 }],
    ["Relaciona f, λ y E."], "De menor a mayor energía: radio, microondas, infrarrojo, visible, ultravioleta, X y γ, porque E = h·f crece con f. Un fotón X (≈ 10⁴ eV) tiene energía de sobra para ionizar átomos y romper moléculas de los tejidos; un fotón de radio (≈ 10⁻⁷ eV) no.");
  R("c3", "Una luz monocromática pasa del aire al vidrio. Explique qué ocurre con su frecuencia, velocidad y longitud de onda, y justifique si cambia su color.",
    [{ t: "La frecuencia no cambia (la fija la fuente)", p: 0.25 }, { t: "n = c/v > 1: la velocidad disminuye, v = c/n", p: 0.25 }, { t: "λ = v/f = λ₀/n disminuye", p: 0.25 }, { t: "El color depende de f: no cambia", p: 0.25 }],
    ["Usa v = λ·f."], "La frecuencia se mantiene. La velocidad baja a v = c/n y, como v = λf, la longitud de onda también: λ = λ₀/n. El color lo determina la frecuencia, así que sigue siendo el mismo.");
  R("c4", "Explique en qué consiste el experimento de Young y qué ocurre con las franjas si se aumenta la separación entre las rendijas o se sumerge todo en agua.",
    [{ t: "Dos focos coherentes que interfieren en una pantalla", p: 0.25 }, { t: "Máximos si Δr = mλ, mínimos si (m+½)λ", p: 0.25 }, { t: "i = λD/d: al aumentar d las franjas se acercan", p: 0.25 }, { t: "En agua λ = λ₀/n: i disminuye en el factor n", p: 0.25 }],
    ["Escribe i = λD/d."], "Dos rendijas iluminadas por la misma luz actúan como focos coherentes; en la pantalla hay máximos donde Δr = mλ y mínimos donde Δr = (m+½)λ. La interfranja es i = λD/d: aumentar d la reduce; en agua, λ = λ₀/n y i también se divide por n.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Ondas electromagnéticas: las fórmulas", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Velocidad en el vacío", "c = 1/√(μ₀ε₀) = 3·10⁸ m/s"], ["Relación c, λ, f", "c = λ·f"], ["Campos", "E₀ = c·B₀"],
        ["Ecuación de onda", "E = E₀·sen(ωt − kx)"], ["Energía del fotón", "E = h·f = hc/λ"], ["Índice de refracción", "n = c/v"],
        ["Cambio de medio", "f igual; v = c/n; λ = λ₀/n"], ["Young: interfranja", "i = λD/d"], ["Difracción (1 rendija)", "y₁ = λD/a"]
      ] } },
    { titulo: "Espectro electromagnético", ancha: true,
      tabla: { cab: ["Banda", "λ típica"], filas: [["Radio", "> 1 m"], ["Microondas", "1 mm – 1 m"], ["Infrarrojo", "750 nm – 1 mm"], ["Visible", "380 – 750 nm"], ["Ultravioleta", "10 – 380 nm"], ["Rayos X", "10 pm – 10 nm"], ["Rayos γ", "< 10 pm"]] },
      nota: "De radio a γ aumentan f y E, y disminuye λ." },
    { titulo: "Problema típico de fotón",
      pasos: ["λ al SI.", "f = c/λ.", "E = h·f (J).", "E/1,6·10⁻¹⁹ para eV.", "Identifica la banda."],
      nota: "Mayor energía = mayor f = menor λ." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Al entrar en el agua cambia f", bien: "cambian v y λ; f es constante", por: "La fija la fuente." },
        { mal: "En el vidrio la luz va más rápido", bien: "más lenta: v = c/n", por: "n ≥ 1." },
        { mal: "B₀ = c·E₀", bien: "B₀ = E₀/c", por: "E₀ = c·B₀." },
        { mal: "100 MHz = 100·10³ Hz", bien: "100·10⁶ Hz", por: "M = mega." },
        { mal: "E y B desfasados 90°", bien: "en fase", por: "Ambos con sen(ωt − kx)." },
        { mal: "La rendija estrecha da una franja más estrecha", bien: "más ancha", por: "y₁ = λD/a." }
      ] }
  ];

  var nuevas = B.parte.fis6a.nuevas;
  nuevas.push({ h: "13. Practica con actividades", html: env(
    "<p>Tres actividades cortas para recordar las bandas del espectro, distinguir onda EM y mecánica, y ordenarlas por energía.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1") + w("orden", "orden2")) });

  B.registrar("fisica2", "t6", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis6a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
