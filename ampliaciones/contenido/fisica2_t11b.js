/* ============================================================
   Física II · ampliaciones · Tema 11 (parte B): Física de partículas
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (las de los exámenes de Madrid): c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C; h = 6,63·10⁻³⁴ J·s; mₑ = 9,1·10⁻³¹ kg;
   m_p = 1,67·10⁻²⁷ kg; G = 6,67·10⁻¹¹ N·m²/kg²; k = 9·10⁹ N·m²/C².
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t11.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t11/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "<b>Quarks y leptones</b>: 6 + 6 partículas elementales en <b>3 generaciones</b>. Quarks: u, c, t (+2/3) y d, s, b (−1/3). Leptones: e, μ, τ (−1) y sus neutrinos (0). La materia estable usa solo u, d y e⁻.",
    "<b>Hadrones</b>: bariones (qqq, B = 1: p = uud, n = udd) y mesones (q q̄, B = 0: π⁺ = u d̄). Carga = suma de las de los quarks (el antiquark, la contraria): siempre un número entero. Los quarks no se ven libres (confinamiento).",
    "<b>Cuatro interacciones</b>: fuerte (gluón, 10⁻¹⁵ m), electromagnética (fotón, alcance infinito), débil (W⁺, W⁻, Z⁰; 10⁻¹⁸ m) y gravitatoria (gravitón hipotético, alcance infinito). Intensidad: fuerte &gt; electromagnética &gt; débil &gt; gravitatoria.",
    "<b>Reacciones</b>: se conservan Q, B y L (y la energía). Cada partícula tiene su antipartícula (misma masa, Q, B y L opuestos); e⁻ + e⁺ → γ + γ. <b>β⁻</b>: d → u + W⁻, W⁻ → e⁻ + ν̄ₑ.",
    "<b>Higgs</b> (125 GeV/c², 2012): da masa a las partículas elementales. <b>LHC</b>: 27 km, protones a 6,5 TeV por haz; crear una partícula exige E ≥ mc²."
  ];

  var vistazo = {
    titulo: "Física de partículas",
    autores: [
      { n: "Qué estudia", f: "de qué está hecha la materia y cómo interaccionan sus constituyentes elementales", l: "Q (e) · B · L · m (MeV/c², GeV/c²) · E (eV, MeV, GeV, TeV)" },
      { n: "Dirac / Anderson", f: "1928 / 1932", l: "predicción y hallazgo del positrón (la antimateria)" },
      { n: "Gell-Mann y Zweig", f: "1964", l: "modelo de quarks" },
      { n: "ATLAS y CMS (LHC, CERN)", f: "2012", l: "descubren el bosón de Higgs (≈ 125 GeV/c²)" }
    ],
    obras: ["1 eV = 1,6·10⁻¹⁹ J", "1 GeV = 1,6·10⁻¹⁰ J", "m<sub>e</sub>c² = 0,512 MeV", "m<sub>p</sub>c² = 939 MeV"],
    bloques: [
      { t: "Quarks y leptones", frases: ["Seis quarks y seis leptones, en <b>tres generaciones</b>.", "Quarks: +2/3 (u, c, t) y −1/3 (d, s, b).", "Leptones: carga −1 (e, μ, τ) o 0 (neutrinos)."],
        tabla: { cab: ["Quarks", "Leptones"], filas: [["sienten la fuerte", "no la sienten"], ["carga ±1/3, ±2/3", "carga −1 o 0"], ["confinados en hadrones", "libres"]] } },
      { t: "Hadrones", frases: ["<b>Barión</b> = qqq (B = 1): p = uud, n = udd.", "<b>Mesón</b> = q q̄ (B = 0): π⁺ = u d̄.", "Q = suma de cargas; siempre entera."],
        tabla: { cab: ["Hadrón", "Carga"], filas: [["protón uud", "+2/3 + 2/3 − 1/3 = +1"], ["neutrón udd", "+2/3 − 1/3 − 1/3 = 0"], ["pión π⁺ (u d̄)", "+2/3 + 1/3 = +1"]] } },
      { t: "Cuatro interacciones", frases: ["Cada una se transmite con un <b>bosón mediador</b>.", "Más masa del mediador: menos alcance.", "Neutrinos: solo débil (y gravedad)."],
        tabla: { cab: ["Interacción", "Mediador · alcance"], filas: [["fuerte", "gluón · 10⁻¹⁵ m"], ["electromagnética", "fotón · infinito"], ["débil", "W⁺, W⁻, Z⁰ · 10⁻¹⁸ m"], ["gravitatoria", "gravitón (hipot.) · infinito"]] } },
      { t: "Conservación y antimateria", frases: ["Se conservan <b>Q, B y L</b> (y E, p).", "Antipartícula: misma masa, Q, B y L opuestos.", "e⁻ + e⁺ → γ + γ (0,511 MeV cada uno)."],
        tabla: { cab: ["Partícula", "Q · B · L"], filas: [["e⁻ · e⁺", "−1 · 0 · +1 | +1 · 0 · −1"], ["ν̄ₑ", "0 · 0 · −1"], ["p̄ · n̄", "−1 · −1 · 0 | 0 · −1 · 0"]] } },
      { t: "Desintegración β", frases: ["<b>β⁻</b>: d → u + W⁻; W⁻ → e⁻ + ν̄ₑ.", "n (udd) → p (uud) + e⁻ + ν̄ₑ.", "El antineutrino compensa el número leptónico."] },
      { t: "Higgs y LHC", frases: ["El campo de Higgs da masa a las partículas elementales.", "LHC: 27 km, protones a 6,5 TeV (γ ≈ 6900).", "Crear una partícula de masa m exige E ≥ mc²."] }
    ],
    resumen: [
      "Carga de un hadrón: <b>suma</b> de las de sus quarks (el antiquark, con signo contrario).",
      "Reacción posible ⇔ se conservan <b>Q, B y L</b>; hay que mirar los tres.",
      "Interacciones: fuerte &gt; electromagnética &gt; débil &gt; gravitatoria.",
      "β⁻: <b>d → u + W⁻</b>, y el W⁻ da e⁻ + ν̄ₑ."
    ],
    conecta: [
      { con: "Tema 10 (física nuclear):", rel: "la desintegración β y la fuerza nuclear son las interacciones débil y fuerte residual." },
      { con: "Tema 8 (relatividad) y tema 9 (cuántica):", rel: "E = mc², γ de los haces y λ = h/p." },
      { con: "Temas 1, 3 y 5 (campos):", rel: "ley de Coulomb frente a gravitación; trayectoria circular en un campo B." },
      { con: "Física y Química I (átomo):", rel: "protón, neutrón y electrón ya no son «lo último»." }
    ],
    claves: [
      ["Quark", "partícula elemental que siente la fuerza fuerte; carga ±1/3 o ±2/3"],
      ["Leptón", "partícula elemental sin color: electrón, muón, tau y sus neutrinos"],
      ["Hadrón", "partícula compuesta de quarks: barión (qqq) o mesón (q q̄)"],
      ["Antipartícula", "misma masa, carga y números B y L opuestos"],
      ["Bosón mediador", "partícula que transmite una interacción (fotón, gluón, W, Z)"],
      ["Número bariónico", "B = +1 bariones, −1 antibariones, 0 el resto"],
      ["Número leptónico", "L = +1 leptones, −1 antileptones, 0 el resto"],
      ["Desintegración β⁻", "n → p + e⁻ + ν̄ₑ, por la interacción débil"],
      ["Bosón de Higgs", "excitación del campo que da masa; ≈ 125 GeV/c²"],
      ["Aniquilación", "partícula + antipartícula → fotones"]
    ],
    cita: { txt: "El protón pesa 938 MeV/c² pero sus tres quarks suman solo unos 9: el resto es energía de la fuerte.", autor: "Dato para recordar", obra: "E = mc² dentro del protón" }
  };

  // ---------------------------------------------------------------- actividades
  var datos = {
    quiz1: { titulo: "Test: física de partículas", preguntas: [
      { q: "El protón está formado por los quarks…", op: ["u u d", "u d d", "u d s", "d d s"], ok: 0, porque: "uud: +2/3 + 2/3 − 1/3 = +1." },
      { q: "¿Cuál de estas partículas es un leptón?", op: ["el muón", "el pión", "el neutrón", "el quark up"], ok: 0, porque: "Los leptones son e, μ, τ y sus neutrinos; el pión y el neutrón son hadrones." },
      { q: "Un mesón está formado por…", op: ["un quark y un antiquark", "tres quarks", "tres leptones", "un quark y un leptón"], ok: 0, porque: "Mesón = q q̄ (B = 0); barión = qqq (B = 1)." },
      { q: "La interacción que actúa sobre los neutrinos (además de la gravedad) es…", op: ["la débil", "la fuerte", "la electromagnética", "ninguna"], ok: 0, porque: "No tienen carga eléctrica ni color; solo sienten la débil." },
      { q: "El mediador de la interacción electromagnética es…", op: ["el fotón", "el gluón", "el bosón W", "el gravitón"], ok: 0, porque: "Fotón: electromagnética; gluón: fuerte; W y Z: débil." },
      { q: "¿Qué distingue a un positrón de un electrón?", op: ["su carga (+1 frente a −1); misma masa", "su masa", "su espín", "nada"], ok: 0, porque: "Antipartícula: misma masa y espín, carga y L opuestos." },
      { q: "La reacción n → p + e⁻ no es posible porque no se conserva…", op: ["el número leptónico", "la carga", "el número bariónico", "la masa"], ok: 0, porque: "Q = 0 → 0 y B = 1 → 1, pero L pasa de 0 a +1; falta ν̄ₑ." },
      { q: "En la desintegración β⁻, a nivel de quarks, ocurre…", op: ["d → u + W⁻", "u → d + W⁺", "d → s", "u → u + g"], ok: 0, porque: "El neutrón (udd) pasa a protón (uud)." },
      { q: "El descubrimiento del bosón de Higgs (2012) se hizo en…", op: ["el LHC del CERN", "el telescopio Hubble", "un reactor nuclear", "el ciclotrón de un hospital"], ok: 0, porque: "Experimentos ATLAS y CMS, con colisiones protón-protón." },
      { q: "Ordena las interacciones de más a menos intensa:", op: ["fuerte, electromagnética, débil, gravitatoria", "gravitatoria, débil, electromagnética, fuerte", "electromagnética, fuerte, gravitatoria, débil", "fuerte, débil, electromagnética, gravitatoria"], ok: 0, porque: "≈ 1 · 10⁻² · 10⁻⁶ · 10⁻³⁸." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«El protón tiene carga +1, así que sus quarks tienen cargas +1, 0 y 0».", op: ["Los quarks tienen carga ±1/3 o ±2/3: uud da +2/3 + 2/3 − 1/3 = +1", "Es correcto", "Los quarks no tienen carga", "El protón está formado por tres electrones"], ok: 0, porque: "Los quarks tienen cargas fraccionarias; solo la suma es entera." },
      { q: "«El antineutrón es igual que el neutrón porque no tiene carga».", op: ["Tiene número bariónico −1 y quarks ū d̄ d̄: no es la misma partícula", "Es correcto", "El antineutrón tiene carga +1", "No existe el antineutrón"], ok: 0, porque: "Ser neutro no basta: B y la composición cambian." },
      { q: "«p + p → p + n cumple la conservación porque hay dos partículas a cada lado».", op: ["Hay que comparar cargas: +2 antes y +1 después; no se conserva Q", "Es correcto", "No se conserva B", "No se conserva L"], ok: 0, porque: "Contar partículas no sirve; hay que sumar Q, B y L." },
      { q: "«n → p + e⁻ + νₑ conserva el número leptónico».", op: ["Debe ser el antineutrino ν̄ₑ: L = +1 − 1 = 0 (con νₑ sería +2)", "Es correcto", "Se viola la carga", "Se viola B"], ok: 0, porque: "El e⁻ tiene L = +1 y ν̄ₑ L = −1." },
      { q: "«La interacción fuerte actúa sobre electrones y neutrinos».", op: ["No: solo sobre quarks (los leptones no tienen color)", "Es correcto", "Solo sobre electrones", "Solo sobre neutrinos"], ok: 0, porque: "Leptones: sin color, sin fuerza fuerte." },
      { q: "«La gravedad entre dos protones es mayor que la repulsión eléctrica porque la masa es muy grande».", op: ["La eléctrica es ≈ 10³⁶ veces mayor: la gravedad se ignora", "Es correcto", "Son iguales", "La eléctrica es 10⁻³⁶ veces la gravitatoria"], ok: 0, porque: "kₑ²/(Gm²) = 1,2·10³⁶." },
      { q: "«El bosón de Higgs da su masa a la materia: el 99 % de la masa del protón viene de él».", op: ["La masa del protón viene sobre todo de la energía de la fuerte; el Higgs da masa a las partículas elementales", "Es correcto", "El Higgs no da masa a nada", "El protón no tiene masa"], ok: 0, porque: "u + u + d ≈ 9 MeV de 938 MeV." }
    ] },
    tj1: { titulo: "Tarjetas: física de partículas", cartas: [
      { a: "Carga de u, c, t · d, s, b", b: "+2/3 e · −1/3 e" },
      { a: "Protón · neutrón", b: "uud (+1) · udd (0)" },
      { a: "Barión · mesón", b: "qqq (B = 1) · q q̄ (B = 0)" },
      { a: "Antipartícula", b: "misma masa; Q, B y L opuestos" },
      { a: "Mediadores", b: "fuerte: gluón; EM: fotón; débil: W⁺ W⁻ Z⁰; gravedad: gravitón (hipotético)" },
      { a: "Intensidad relativa", b: "1 · 10⁻² · 10⁻⁶ · 10⁻³⁸ (fuerte, EM, débil, gravitatoria)" },
      { a: "Conservación en reacciones", b: "Q, B y L (y energía y momento)" },
      { a: "Desintegración β⁻", b: "n → p + e⁻ + ν̄ₑ ; d → u + W⁻" },
      { a: "Aniquilación e⁻ + e⁺", b: "→ γ + γ de 0,511 MeV cada uno" },
      { a: "Bosón de Higgs", b: "≈ 125 GeV/c² (2012), da masa a partículas elementales" },
      { a: "LHC", b: "27 km; protones a 6,5 TeV por haz; γ ≈ 6900" },
      { a: "Eléctrica / gravitatoria entre dos protones", b: "ke²/(Gm²) ≈ 1,2·10³⁶" }
    ] },
    emp1: { titulo: "Partícula y composición", consigna: "Une cada partícula con su composición.", pares: [
      ["Protón", "uud"], ["Neutrón", "udd"], ["Pión positivo π⁺", "u d̄"], ["Pión negativo π⁻", "ū d"], ["Antiprotón", "ū ū d̄"], ["Kaón positivo K⁺", "u s̄"]
    ] },
    cla1: { titulo: "¿Quark, leptón, hadrón o mediador?", consigna: "Clasifica cada partícula.", categorias: ["Quark", "Leptón", "Hadrón", "Bosón mediador"], items: [
      { t: "quark strange", c: 0 }, { t: "quark top", c: 0 }, { t: "electrón", c: 1 }, { t: "neutrino muónico", c: 1 }, { t: "tau", c: 1 },
      { t: "protón", c: 2 }, { t: "pión", c: 2 }, { t: "neutrón", c: 2 }, { t: "fotón", c: 3 }, { t: "gluón", c: 3 }, { t: "bosón Z⁰", c: 3 }
    ] },
    orden1: { titulo: "Ordena el método para decidir si una reacción es posible", consigna: "Ordena los pasos.", items: [
      { t: "Escribe la tabla de Q, B y L de cada partícula, sin olvidar los signos de las antipartículas." },
      { t: "Suma Q, B y L del miembro de la izquierda." },
      { t: "Suma Q, B y L del miembro de la derecha." },
      { t: "Compara cada magnitud: si las tres coinciden, está permitida; si una falla, prohibida." },
      { t: "Di cuál no se conserva y, si hace falta, qué partícula falta." }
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
  var Q13 = " (carga del quark u = +2/3 <i>e</i>; del quark d y del s = −1/3 <i>e</i>)";
  var CTE = " (c = 3·10<sup>8</sup> m/s; e = 1,6·10<sup>−19</sup> C)";
  var CTEE = " (c = 3·10<sup>8</sup> m/s; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg; e = 1,6·10<sup>−19</sup> C)";
  var CTEP = " (c = 3·10<sup>8</sup> m/s; m<sub>p</sub> = 1,67·10<sup>−27</sup> kg; e = 1,6·10<sup>−19</sup> C)";
  var CTEH = " (c = 3·10<sup>8</sup> m/s; h = 6,63·10<sup>−34</sup> J·s; e = 1,6·10<sup>−19</sup> C)";
  var LEP = " Usa la tabla de Q, B y L de la sección 5.";

  // ---- nivel 1
  X("a1", 1, "Calcula la carga del protón (quarks u u d)." + Q13, "Q =", 1, "e", ["Q = 2/3 + 2/3 − 1/3 = 3/3."], "Q = +1 e", { ph: "1" });
  X("a2", 1, "Calcula la carga de la partícula Δ⁺⁺, formada por tres quarks up (u u u)." + Q13, "Q =", 2, "e", ["Q = 3·(2/3)."], "Q = +2 e", { ph: "2" });
  X("a3", 1, "Calcula la carga del barión Σ⁻, formado por d d s." + Q13, "Q =", -1, "e", ["Q = −1/3 − 1/3 − 1/3."], "Q = −1 e", { ph: "-1" });
  X("a4", 1, "Calcula la carga del antiquark d̄ (antipartícula del quark d)." + Q13, "Q =", 0.333333, "e", ["El antiquark tiene la carga contraria: +1/3."], "Q = +1/3 e ≈ +0,333 e", { ph: "0,333" });
  O("a5", 1, "La carga del neutrón (u d d) es…", ["0", "+1/3 e", "−1/3 e", "+1 e"], 0, ["2/3 − 1/3 − 1/3 = 0."]);
  X("a6", 1, "El bosón de Higgs tiene una energía en reposo de 125 GeV. Exprésala en julios." + CTE + " (1 GeV = 10⁹ eV)", "E =", 2e-8, "J", ["125·10⁹ eV · 1,6·10⁻¹⁹ J/eV."], "E = 2,0·10⁻⁸ J", { ph: "2*10^-8" });
  X("a7", 1, "Calcula la masa del bosón de Higgs en kg a partir de su energía en reposo, 2,0·10⁻⁸ J." + CTE, "m =", 2.2222e-25, "kg", ["m = E/c² = 2,0·10⁻⁸/9·10¹⁶."], "m = 2,2·10⁻²⁵ kg", { ph: "2,2*10^-25" });
  X("a8", 1, "Un TeV equivale a 10¹² eV. Exprésalo en julios." + CTE, "E =", 1.6e-7, "J", ["10¹² · 1,6·10⁻¹⁹."], "1 TeV = 1,6·10⁻⁷ J", { ph: "1,6*10^-7" });
  X("a9", 1, "Un electrón y un positrón en reposo se aniquilan. Calcula la energía total en reposo de ambos, 2m<sub>e</sub>c², en julios." + CTEE, "E =", 1.638e-13, "J", ["2·9,1·10⁻³¹·(3·10⁸)² = 2·8,19·10⁻¹⁴."], "E = 1,64·10⁻¹³ J", { ph: "1,64*10^-13" });
  X("a10", 1, "Expresa en MeV la energía anterior, 1,638·10⁻¹³ J (1 MeV = 1,6·10⁻¹³ J)." + CTEE, "E =", 1.02375, "MeV", ["1,638·10⁻¹³ / 1,6·10⁻¹³."], "E = 1,02 MeV", { ph: "1,02" });
  X("a11", 1, "En esa aniquilación se emiten dos fotones iguales. ¿Qué energía lleva cada uno, en MeV?" + CTEE, "E<sub>γ</sub> =", 0.511875, "MeV", ["Cada fotón se lleva la mitad: 1,02375/2."], "E<sub>γ</sub> = 0,512 MeV", { ph: "0,512" });
  X("a12", 1, "Calcula la energía en reposo del protón en GeV." + CTEP + " (1 GeV = 1,6·10⁻¹⁰ J)", "E<sub>0</sub> =", 0.939375, "GeV", ["1,67·10⁻²⁷·9·10¹⁶ = 1,503·10⁻¹⁰ J.", "÷ 1,6·10⁻¹⁰."], "E₀ = 0,939 GeV", { ph: "0,939" });
  O("b1", 1, "El mediador de la interacción nuclear fuerte entre quarks es…", ["el gluón", "el fotón", "el bosón W", "el gravitón"], 0, ["Cada interacción tiene su bosón: gluón (fuerte), fotón (EM), W y Z (débil)."]);
  O("b2", 1, "Además de la gravitatoria, la única interacción que sienten los neutrinos es…", ["la débil", "la fuerte", "la electromagnética", "ninguna otra"], 0, ["Sin carga eléctrica ni color."]);
  O("b3", 1, "¿Cuál es una partícula elemental?", ["el quark up", "el protón", "el neutrón", "el pión"], 0, ["p, n y π son hadrones (compuestos)."]);
  O("b4", 1, "El positrón es…", ["la antipartícula del electrón: misma masa y carga +1", "un electrón con más energía", "un protón sin masa", "un neutrino cargado"], 0, ["Antipartícula: misma masa, carga opuesta."]);
  V("v1", 1, "El quark up tiene carga −1/3 e.", false, ["su carga es +2/3 e (el down es −1/3 e)", "es la carga del electrón", "solo en un neutrón", "depende del hadrón"], 0, ["u: +2/3; d: −1/3."]);
  V("v2", 1, "Un mesón está formado por un quark y un antiquark.", true, ["mesón = q q̄, con número bariónico 0", "un mesón son tres quarks", "un mesón es un leptón", "son dos quarks iguales"], 0, ["Barión = qqq; mesón = q q̄."]);
  V("v3", 1, "Los neutrinos sienten la interacción electromagnética.", false, ["no tienen carga eléctrica: solo la débil y la gravedad", "sienten todas las interacciones", "sienten la fuerte", "solo si van rápido"], 0, ["Carga eléctrica nula."]);
  V("v4", 1, "El fotón es su propia antipartícula.", true, ["no tiene carga ni números B o L que cambiar", "el antifotón tiene carga negativa", "no existe el antifotón porque no tiene masa", "tiene B = −1"], 0, ["Todos sus números cuánticos son 0."]);

  // ---- nivel 2
  O("c1", 2, "En n → p + e⁻ + ν̄ₑ, el antineutrino aparece para que se conserve…", ["el número leptónico", "la carga", "el número bariónico", "la masa en reposo"], 0, ["e⁻: L = +1; ν̄ₑ: L = −1; total 0 = L del neutrón."]);
  M("c2", 2, "Considera p + p → p + n." + LEP, [Nn("Carga total antes", 2, "e"), Nn("Carga total después", 1, "e"), C("¿Es posible?", ["No: no se conserva la carga", "Sí, se conserva todo", "No: no se conserva B", "No: no se conserva L"], 0)],
    ["Antes: +1 + 1 = +2.", "Después: +1 + 0 = +1.", "La carga no se conserva."], "Q: 2 → 1. Prohibida.");
  O("c3", 2, "La desintegración π⁻ → μ⁻ + ν̄<sub>μ</sub>…" + LEP, ["es posible: se conservan Q, B y L<sub>μ</sub>", "es imposible por la carga", "es imposible por el número bariónico", "es imposible por L<sub>μ</sub>"], 0, ["Q: −1 → −1 + 0.", "B: 0 → 0.", "L<sub>μ</sub>: 0 → +1 − 1 = 0."]);
  O("c4", 2, "¿Qué se viola en p → e⁺ + γ?" + LEP, ["el número bariónico y el leptónico (no la carga)", "solo la carga", "solo el número leptónico", "nada: es posible"], 0, ["Q: +1 → +1 ✔.", "B: 1 → 0 ✘.", "L<sub>e</sub>: 0 → −1 ✘."]);
  O("c5", 2, "En π⁺ → μ⁺ + X, la partícula X es…" + LEP, ["el neutrino muónico ν<sub>μ</sub>", "el antineutrino muónico ν̄<sub>μ</sub>", "el neutrino electrónico νₑ", "el fotón"], 0, ["Q: +1 = +1 + 0 → X neutra.", "L<sub>μ</sub>: 0 = (−1) + L → L = +1: νμ."]);
  O("c6", 2, "En μ⁻ → e⁻ + ν̄ₑ + X, la partícula X es…" + LEP, ["el neutrino muónico ν<sub>μ</sub>", "el antineutrino muónico ν̄<sub>μ</sub>", "un positrón", "un fotón"], 0, ["L<sub>μ</sub>: +1 = 0 + 0 + L → L = +1.", "L<sub>e</sub>: 0 = +1 − 1 ✔."]);
  O("c7", 2, "El π⁻ está formado por…", ["ū d", "u d̄", "u d", "ū d̄"], 0, ["Carga: −2/3 − 1/3 = −1."]);
  X("c8", 2, "En la aniquilación p + p̄ → γ + γ (en reposo), ¿qué energía lleva cada fotón? Da el resultado en MeV." + CTEP, "E<sub>γ</sub> =", 939.375, "MeV", ["Energía total: 2·m<sub>p</sub>c² = 3,006·10⁻¹⁰ J.", "Cada fotón: m<sub>p</sub>c² = 1,503·10⁻¹⁰ J ÷ 1,6·10⁻¹³."], "E<sub>γ</sub> ≈ 939 MeV", { ph: "939" });
  X("c9", 2, "Calcula la frecuencia de un fotón de 0,512 MeV (8,19·10⁻¹⁴ J), como los que emite la aniquilación e⁻e⁺." + CTEH, "f =", 1.2353e20, "Hz", ["f = E/h = 8,19·10⁻¹⁴ / 6,63·10⁻³⁴."], "f = 1,24·10²⁰ Hz", { ph: "1,24*10^20" });
  X("c10", 2, "Un fotón de energía suficiente puede convertirse en un par protón-antiprotón. ¿Cuál es la energía mínima en julios?" + CTEP, "E<sub>mín</sub> =", 3.006e-10, "J", ["Mínimo: 2·m<sub>p</sub>c²."], "E mín = 3,0·10⁻¹⁰ J (1,88 GeV)", { ph: "3,0*10^-10" });
  X("c11", 2, "En el LHC, dos haces de 6,5 TeV chocan de frente. Calcula la energía de colisión en julios." + CTE, "E =", 2.08e-6, "J", ["2·6,5 = 13 TeV.", "13·10¹²·1,6·10⁻¹⁹."], "E = 2,08·10⁻⁶ J", { ph: "2,08*10^-6" });
  X("c12", 2, "¿Cuántas veces es mayor la energía en reposo del Higgs (125 GeV) que la del protón?" + CTEP, "Cociente =", 133.07, "", ["m<sub>p</sub>c² = 0,939375 GeV.", "125/0,939375."], "≈ 133", { ph: "133" });
  V("c13", 2, "Un protón libre puede desintegrarse en n + e⁺ + νₑ porque cumple la conservación de Q, B y L.", false, ["cumple Q, B y L, pero el neutrón pesa más que el protón: no hay energía", "viola la carga", "viola el número bariónico", "viola el número leptónico"], 0, ["Q: +1 = 0 + 1 + 0; B: 1 = 1; L: 0 = −1 + 1.", "La masa del neutrón es mayor: la reacción necesitaría energía."]);
  V("c14", 2, "En la desintegración β⁻ un quark d del neutrón se transforma en un quark u.", true, ["la carga pasa de −1/3 a +2/3 y el W⁻ se lleva −1", "se transforma un quark u en un d", "se transforma el quark s en un u", "no cambia ningún quark"], 0, ["n = udd → p = uud."]);
  O("c15", 2, "El orden correcto de intensidad (mayor a menor) es…", ["fuerte, electromagnética, débil, gravitatoria", "electromagnética, fuerte, débil, gravitatoria", "fuerte, débil, electromagnética, gravitatoria", "gravitatoria, débil, electromagnética, fuerte"], 0, ["≈ 1, 10⁻², 10⁻⁶ y 10⁻³⁸."]);
  O("c16", 2, "Los bosones W⁺, W⁻ y Z⁰ son los mediadores de…", ["la interacción débil", "la interacción fuerte", "la electromagnética", "la gravitatoria"], 0, ["Tienen masa grande (≈ 80 y 91 GeV/c²), de ahí su corto alcance."]);

  // ---- nivel 3
  X("d1", 3, "Un protón del LHC tiene una energía total de 6,5 TeV. Calcula su factor γ = E/(m<sub>p</sub>c²)." + CTEP, "γ =", 6919.49, "", ["E = 6,5·10¹²·1,6·10⁻¹⁹ = 1,04·10⁻⁶ J.", "m<sub>p</sub>c² = 1,503·10⁻¹⁰ J.", "γ = 1,04·10⁻⁶ / 1,503·10⁻¹⁰."], "γ ≈ 6,9·10³", { ph: "6,9*10^3" });
  X("d2", 3, "¿Cuánto le falta a ese protón (γ = 6919,5) para alcanzar la velocidad de la luz? Calcula c − v. Usa 1 − β ≈ 1/(2γ²)." + CTE, "c − v =", 3.1329, "m/s", ["1/(2γ²) = 1/(2·6919,5²) = 1,044·10⁻⁸.", "c − v = 3·10⁸·1,044·10⁻⁸."], "c − v ≈ 3,1 m/s", { ph: "3,13", tol: 0.01 });
  X("d3", 3, "Un protón de 6,5 TeV se mueve en un campo magnético perpendicular describiendo una circunferencia de radio 2804 m. Calcula B con p ≈ E/c (E ≫ mc²)." + CTE, "B =", 7.7272, "T", ["p = E/c = 1,04·10⁻⁶/3·10⁸ = 3,467·10⁻¹⁵ kg·m/s.", "evB = pv/r ⇒ B = p/(er)."], "B ≈ 7,7 T", { ph: "7,7", tol: 0.01 });
  X("d4", 3, "Calcula cuántas veces es mayor la repulsión eléctrica que la atracción gravitatoria entre dos protones (k = 9·10⁹ N·m²/C²; G = 6,67·10⁻¹¹ N·m²/kg²; e = 1,6·10⁻¹⁹ C; m<sub>p</sub> = 1,67·10⁻²⁷ kg).", "F<sub>e</sub>/F<sub>g</sub> =", 1.2386e36, "", ["F<sub>e</sub>/F<sub>g</sub> = ke²/(Gm<sub>p</sub>²); la distancia se cancela.", "ke² = 2,304·10⁻²⁸; Gm<sub>p</sub>² = 1,860·10⁻⁶⁴."], "≈ 1,24·10³⁶", { ph: "1,24*10^36" });
  X("d5", 3, "El Higgs puede desintegrarse en dos fotones iguales (H → γγ). Si estaba en reposo con 125 GeV, calcula la longitud de onda de cada fotón." + CTEH, "λ =", 1.989e-17, "m", ["Cada fotón: 62,5 GeV = 1,0·10⁻⁸ J.", "λ = hc/E = 6,63·10⁻³⁴·3·10⁸/1,0·10⁻⁸."], "λ ≈ 2,0·10⁻¹⁷ m", { ph: "1,99*10^-17" });
  X("d6", 3, "El muón se desintegra μ⁻ → e⁻ + ν̄ₑ + ν<sub>μ</sub>. Con m<sub>μ</sub> = 105,7 MeV/c² y m<sub>e</sub> = 0,511 MeV/c² (neutrinos de masa casi nula), calcula la energía liberada.", "E =", 105.189, "MeV", ["E = (m<sub>μ</sub> − m<sub>e</sub>)c² = (105,7 − 0,511) MeV."], "E ≈ 105,2 MeV", { ph: "105,2" });
  X("d7", 3, "En la desintegración β⁻ del neutrón, con m<sub>n</sub> = 939,565 MeV/c², m<sub>p</sub> = 938,272 MeV/c² y m<sub>e</sub> = 0,511 MeV/c² (despreciando la masa del neutrino), calcula la energía liberada en MeV.", "E =", 0.782, "MeV", ["E = (m<sub>n</sub> − m<sub>p</sub> − m<sub>e</sub>)c²", "= 939,565 − 938,272 − 0,511."], "E = 0,782 MeV", { ph: "0,782" });
  X("d8", 3, "Un pión neutro en reposo (m = 135 MeV/c²) se desintegra π⁰ → γ + γ. Calcula la frecuencia de cada fotón." + CTEH, "f =", 1.62896e22, "Hz", ["Cada fotón: 135/2 = 67,5 MeV = 1,08·10⁻¹¹ J.", "f = E/h = 1,08·10⁻¹¹/6,63·10⁻³⁴."], "f ≈ 1,63·10²² Hz", { ph: "1,63*10^22" });
  X("d9", 3, "<b>Ampliación.</b> Estima el alcance de la interacción débil: R ≈ ħc/(Mc²), con ħ = h/2π y M = 80,4 GeV/c² (el bosón W)." + CTEH, "R =", 2.4608e-18, "m", ["ħc = 6,63·10⁻³⁴·3·10⁸/(2π) = 3,166·10⁻²⁶ J·m.", "Mc² = 80,4·10⁹·1,6·10⁻¹⁹ = 1,286·10⁻⁸ J.", "R = 3,166·10⁻²⁶ / 1,286·10⁻⁸."], "R ≈ 2,5·10⁻¹⁸ m (menos que un protón)", { ph: "2,5*10^-18", tol: 0.02 });
  X("d10", 3, "Con una energía de colisión de 13 TeV, ¿cuál es la masa máxima, en kg, que podría crearse (m = E/c²)?" + CTE, "m =", 2.3111e-23, "kg", ["E = 13·10¹²·1,6·10⁻¹⁹ = 2,08·10⁻⁶ J.", "m = 2,08·10⁻⁶ / 9·10¹⁶."], "m ≈ 2,3·10⁻²³ kg (≈ 14 000 protones)", { ph: "2,31*10^-23" });
  O("d11", 3, "¿Es posible p + p → p + n + π⁺?" + LEP, ["sí: se conservan Q, B y L", "no: falla la carga", "no: falla B", "no: falla L"], 0, ["Q: +2 → +1 + 0 + 1 = +2 ✔.", "B: 2 → 1 + 1 + 0 = 2 ✔.", "L: 0 → 0 ✔."]);
  V("d12", 3, "Un hadrón formado por u u d̄ puede existir.", false, ["su carga sería 5/3 e (no entera) y no es qqq ni q q̄", "su carga es +1", "su carga es 0", "es un mesón normal"], 0, ["2/3 + 2/3 + 1/3 = 5/3."]);
  O("d13", 3, "¿Es posible e⁻ + e⁺ → μ⁻ + μ⁺ (con energía suficiente)?" + LEP, ["sí: se conservan Q, B, L<sub>e</sub> y L<sub>μ</sub>", "no: falla la carga", "no: falla L<sub>e</sub>", "no: falla B"], 0, ["Q: 0 → 0.", "L<sub>e</sub>: +1 − 1 = 0 → 0.", "L<sub>μ</sub>: 0 → +1 − 1 = 0."]);
  R("r1", "Explique la desintegración β⁻ del neutrón en términos de quarks y razone por qué se emite un antineutrino.",
    [{ t: "Un quark d del neutrón (udd) se convierte en un quark u: el neutrón pasa a protón (uud)", p: 0.25 }, { t: "Interacción débil: d → u + W⁻ y W⁻ → e⁻ + ν̄ₑ", p: 0.25 }, { t: "Se conservan la carga (−1/3 = 2/3 − 1) y B", p: 0.25 }, { t: "El número leptónico: e⁻ (+1) y ν̄ₑ (−1) suman 0", p: 0.25 }],
    ["Escribe la reacción y balancea."], "n (udd) → p (uud) + e⁻ + ν̄ₑ: d → u + W⁻, W⁻ → e⁻ + ν̄ₑ. Q, B y L se conservan; sin el antineutrino, L pasaría de 0 a +1.");
  R("r2", "¿Por qué no se observan quarks libres? Explique qué son los hadrones.",
    [{ t: "Los hadrones son partículas compuestas de quarks: bariones (qqq) y mesones (q q̄)", p: 0.25 }, { t: "Confinamiento: la interacción fuerte aumenta con la distancia", p: 0.25 }, { t: "Al separar quarks se crea un par quark-antiquark (E = mc²)", p: 0.25 }, { t: "El resultado son nuevos hadrones, nunca un quark aislado", p: 0.25 }],
    ["Define hadrón y explica la goma elástica."], "Los quarks se agrupan en hadrones. La fuerza entre ellos crece con la distancia; al estirar, la energía es suficiente para crear un par q q̄ y se forman dos hadrones en vez de un quark libre.");
  R("r3", "Enumere las cuatro interacciones fundamentales con su mediador, su alcance y ordénelas por intensidad.",
    [{ t: "Fuerte: gluón, ≈ 10⁻¹⁵ m", p: 0.25 }, { t: "Electromagnética: fotón, alcance infinito", p: 0.25 }, { t: "Débil: W⁺, W⁻, Z⁰, ≈ 10⁻¹⁸ m; gravitatoria: gravitón (hipotético), infinito", p: 0.25 }, { t: "Orden: fuerte > electromagnética > débil > gravitatoria", p: 0.25 }],
    ["Haz una tabla de cuatro filas."], "Fuerte (gluón, 10⁻¹⁵ m), electromagnética (fotón, ∞), débil (W y Z, 10⁻¹⁸ m), gravitatoria (gravitón hipotético, ∞). Intensidad relativa: 1, 10⁻², 10⁻⁶, 10⁻³⁸.");
  R("r4", "¿Qué papel desempeña el bosón de Higgs en el modelo estándar y qué no explica?",
    [{ t: "El campo de Higgs da masa a las partículas elementales (W, Z, quarks, electrón…)", p: 0.25 }, { t: "El bosón de Higgs es la excitación de ese campo", p: 0.25 }, { t: "Descubierto en 2012 en el LHC (≈ 125 GeV/c²)", p: 0.25 }, { t: "No explica la mayor parte de la masa del protón (energía de la fuerte)", p: 0.25 }],
    ["Distingue campo y partícula."], "El Higgs es una vibración del campo que da masa a las partículas elementales. Se halló en 2012. La masa de protones y neutrones procede sobre todo de la energía de la interacción fuerte.");
  R("r5", "¿Por qué hacen falta aceleradores tan grandes y energéticos como el LHC? Relaciónelo con E = mc².",
    [{ t: "Para crear una partícula de masa m hay que aportar al menos E = mc²", p: 0.25 }, { t: "Las partículas pesadas (Higgs, top, W, Z) exigen energías de cientos de GeV", p: 0.25 }, { t: "Mayor energía → mayor momento → menor longitud de onda λ = h/p: se explora lo más pequeño", p: 0.25 }, { t: "Campos eléctricos aceleran y campos magnéticos curvan el haz", p: 0.25 }],
    ["Relaciona energía, masa y λ."], "Para fabricar partículas pesadas se necesita E ≥ mc²; además, más energía permite sondear distancias menores (λ = h/p). El LHC acelera con campos eléctricos y curva el haz con imanes superconductores.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Partículas elementales: las tres generaciones", ancha: true,
      tabla: { cab: ["", "1.ª", "2.ª", "3.ª", "Carga"], filas: [["Quarks", "u", "c", "t", "+2/3"], ["", "d", "s", "b", "−1/3"], ["Leptones", "e⁻", "μ⁻", "τ⁻", "−1"], ["", "νₑ", "ν_μ", "ν_τ", "0"]] } },
    { titulo: "Las cuatro interacciones", ancha: true,
      tabla: { cab: ["Interacción", "Mediador", "Alcance", "Intensidad"], filas: [["Fuerte", "gluón", "10⁻¹⁵ m", "1"], ["Electromagnética", "fotón", "∞", "10⁻²"], ["Débil", "W⁺, W⁻, Z⁰", "10⁻¹⁸ m", "10⁻⁶"], ["Gravitatoria", "gravitón (hip.)", "∞", "10⁻³⁸"]] } },
    { titulo: "¿Es posible la reacción? Método",
      pasos: ["Tabla de Q, B y L de cada partícula (antipartículas: signos contrarios).", "Suma izquierda y suma derecha.", "Compara Q, B y L por separado.", "Si todo coincide, permitida; si no, di qué no se conserva.", "Para una partícula X que falta: resta."],
      nota: "Cumplir Q, B y L no basta: también debe haber energía." },
    { titulo: "Carga de hadrones", ancha: true,
      tabla: { cab: ["Hadrón", "Quarks", "Q"], filas: [["protón", "uud", "+1"], ["neutrón", "udd", "0"], ["π⁺", "u d̄", "+1"], ["π⁻", "ū d", "−1"], ["K⁺", "u s̄", "+1"], ["antiprotón", "ū ū d̄", "−1"]] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Carga del antiquark igual a la del quark", bien: "carga contraria (d̄ = +1/3)", por: "Antipartícula: Q, B y L opuestos." },
        { mal: "n → p + e⁻", bien: "n → p + e⁻ + ν̄ₑ", por: "Falta el número leptónico." },
        { mal: "Contar partículas en lugar de sumar Q, B y L", bien: "sumar cada magnitud", por: "p + p → p + n falla la carga." },
        { mal: "Los neutrinos sienten la fuerte", bien: "solo la débil (y la gravedad)", por: "Sin carga eléctrica ni color." },
        { mal: "El Higgs da la masa del protón", bien: "da la de las partículas elementales", por: "La del protón es sobre todo energía de la fuerte." },
        { mal: "La gravedad domina en partículas", bien: "es 10³⁶ veces menor que la eléctrica", por: "Se desprecia." }
      ] }
  ];

  var nuevas = B.parte.fis11a.nuevas;
  nuevas.push({ h: "12. Practica con actividades", html: env(
    "<p>Tres actividades cortas: une partículas con su composición, clasifica por tipos y recuerda el método para decidir si una reacción es posible.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t11", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis11a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
