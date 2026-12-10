/* ============================================================
   Física II · ampliaciones · Tema 9 (parte B): Física cuántica
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (Madrid): h = 6,63·10⁻³⁴ J·s; c = 3·10⁸ m/s; e = 1,6·10⁻¹⁹ C (1 eV = 1,6·10⁻¹⁹ J); mₑ = 9,1·10⁻³¹ kg; mₚ = 1,67·10⁻²⁷ kg.
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t9.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t9/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  var HP = 6.63e-34, CC = 3e8, QE = 1.6e-19, ME = 9.1e-31, MP = 1.67e-27, PI = Math.PI;

  var resumen = [
    "<b>Planck:</b> la energía se intercambia en cuantos, <b>E = h·f = h·c/λ</b> (h = 6,63·10⁻³⁴ J·s). 1 eV = 1,6·10⁻¹⁹ J. Cuerpo negro: al subir T el máximo se desplaza a menor λ (<b>Wien: λmax·T = 2,898·10⁻³ m·K</b>).",
    "<b>Fotoeléctrico (Einstein):</b> un fotón arranca un electrón; <b>Ec máx = h·f − W</b>. Solo hay emisión si f ≥ f₀ = W/h, por intensa que sea la luz. La intensidad cambia el <b>número</b> de electrones (corriente), no su energía. eV₀ = Ec máx.",
    "<b>Gráfica Ec–f:</b> recta de pendiente h (igual para todos los metales), corte con el eje f en f₀ y con el eje Ec en −W. Otro metal: recta paralela desplazada.",
    "<b>Bohr:</b> Eₙ = −13,6/n² eV; el electrón salta entre niveles y el fotón cumple |ΔE| = h·f = h·c/λ. Emisión al bajar, absorción al subir; espectros de líneas (Lyman UV, Balmer visible, Paschen IR). Ionización desde n = 1: 13,6 eV.",
    "<b>De Broglie:</b> λ = h/(m·v). Electrón acelerado por V: λ = h/√(2·m·e·V). Para objetos grandes λ es indetectable. <b>Heisenberg:</b> Δx·Δp ≥ h/4π: límite conjunto de la naturaleza, no fallo del aparato."
  ];

  var vistazo = {
    titulo: "Física cuántica",
    autores: [
      { n: "Qué estudia", f: "cómo la energía y la materia se comportan en lo muy pequeño: cuantos, fotones, niveles de energía y dualidad onda-corpúsculo", l: "E (J, eV) · f (Hz) · λ (m, nm) · W (J, eV) · V₀ (V) · p (kg·m/s) · h (J·s)" },
      { n: "Max Planck", f: "1900", l: "cuantos de energía, E = h·f" },
      { n: "Albert Einstein", f: "1905", l: "fotones y efecto fotoeléctrico (Nobel 1921)" },
      { n: "Niels Bohr", f: "1913", l: "átomo con niveles de energía" },
      { n: "Louis de Broglie", f: "1924", l: "ondas de materia" },
      { n: "Werner Heisenberg", f: "1927", l: "principio de incertidumbre" }
    ],
    obras: ["h = 6,63·10⁻³⁴ J·s", "1 eV = 1,6·10⁻¹⁹ J", "Eₙ = −13,6/n² eV"],
    bloques: [
      { t: "Cuantos y cuerpo negro", frases: ["Planck: la energía se emite en paquetes <b>E = h·f</b>.", "Wien: <b>λmax·T = 2,898·10⁻³ m·K</b>.", "Al subir T, el máximo pasa a menor λ."],
        tabla: { cab: ["Clásica", "Cuántica"], filas: [["energía continua", "cuantos E = h·f"], ["catástrofe ultravioleta", "curva que cae en el UV"]] } },
      { t: "Efecto fotoeléctrico", frases: ["<b>Ec máx = h·f − W</b>; sale si f ≥ f₀ = W/h.", "Potencial de frenado: <b>e·V₀ = Ec máx</b>.", "Intensidad ⇒ más electrones, no más Ec."],
        tabla: { cab: ["Sube la frecuencia", "Sube la intensidad"], filas: [["sube Ec y V₀", "Ec y V₀ igual"], ["no cambia el número", "sube la corriente"]] } },
      { t: "Gráfica Ec–f", frases: ["Pendiente = <b>h</b> para todos los metales.", "Corte con el eje f: f₀. Corte con Ec: −W.", "Otro metal: recta paralela."],
        tabla: { cab: ["Elemento", "Significado"], filas: [["pendiente", "h"], ["corte en f", "f₀ = W/h"], ["corte en Ec", "−W"]] } },
      { t: "Átomo de Bohr", frases: ["<b>Eₙ = −13,6/n² eV</b>; el electrón salta entre niveles.", "Fotón: <b>|ΔE| = h·f = h·c/λ</b>.", "Emisión al bajar; absorción al subir."],
        tabla: { cab: ["Serie", "Región"], filas: [["Lyman (→1)", "ultravioleta"], ["Balmer (→2)", "visible"], ["Paschen (→3)", "infrarrojo"]] } },
      { t: "De Broglie", frases: ["<b>λ = h/(m·v)</b>: toda partícula tiene onda.", "Electrón con V: <b>λ = h/√(2·m·e·V)</b>.", "Una pelota: λ ≈ 10⁻³⁴ m, indetectable."] },
      { t: "Incertidumbre", frases: ["<b>Δx·Δp ≥ h/4π</b>.", "Es de la naturaleza, no del aparato.", "Importa en lo atómico, no en lo cotidiano."] }
    ],
    resumen: [
      "Luz y materia son <b>a la vez</b> onda y partícula: según el experimento, se ve una u otra cara.",
      "El fotoeléctrico se explica solo con fotones: <b>o hf ≥ W, o no sale nada</b>.",
      "Los niveles de energía explican los espectros de <b>líneas</b>.",
      "No se pueden conocer a la vez posición y momento con precisión ilimitada."
    ],
    conecta: [
      { con: "Tema 6 (ondas electromagnéticas):", rel: "el espectro, E = h·f y la difracción de Young se reinterpretan con fotones." },
      { con: "Tema 10 (física nuclear):", rel: "las energías en MeV y E = mc² usan el mismo eV." },
      { con: "Matemáticas II (funciones y rectas):", rel: "la gráfica Ec–f es una recta: pendiente y ordenada en el origen." },
      { con: "Física y Química I (átomo, estructura de la materia):", rel: "modelos atómicos y espectros." }
    ],
    claves: [
      ["Cuanto / fotón", "paquete mínimo de energía de la luz, E = h·f"],
      ["Constante de Planck", "h = 6,63·10⁻³⁴ J·s; une energía y frecuencia"],
      ["Trabajo de extracción", "W: energía mínima para arrancar un electrón del metal"],
      ["Frecuencia umbral", "f₀ = W/h: por debajo no hay emisión"],
      ["Potencial de frenado", "V₀ con e·V₀ = Ec máx"],
      ["Ley de Wien", "λmax·T = constante: el máximo se desplaza al subir T"],
      ["Nivel de energía", "valor permitido de E del electrón: Eₙ = −13,6/n² eV"],
      ["Espectro de líneas", "emisión o absorción en saltos entre niveles"],
      ["Longitud de De Broglie", "λ = h/(m·v), de la onda asociada a una partícula"],
      ["Principio de incertidumbre", "Δx·Δp ≥ h/4π: límite conjunto de la naturaleza"]
    ],
    cita: { txt: "Un fotón no se divide: o le da toda su energía a un electrón o no le da nada.", autor: "Dato para recordar", obra: "por eso la intensidad no sustituye a la frecuencia" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    quiz1: { titulo: "Test: física cuántica", preguntas: [
      { q: "Al duplicar la intensidad de la luz que incide sobre un metal (con f &gt; f₀), la energía cinética máxima de los electrones…", op: ["no cambia, pero aumenta el número de electrones", "se duplica", "se reduce a la mitad", "aumenta y disminuye el número de electrones"], ok: 0, porque: "La energía de cada fotón h·f no depende de la intensidad; más intensidad = más fotones." },
      { q: "Con luz de f &lt; f₀ y mucha intensidad…", op: ["no se emite ningún electrón", "se emiten electrones lentos", "se emiten tras un tiempo", "se emiten con Ec = h·f"], ok: 0, porque: "Ningún fotón tiene energía suficiente y no se suman." },
      { q: "La pendiente de la gráfica Ec–f en el efecto fotoeléctrico es…", op: ["la constante de Planck, igual para todos los metales", "el trabajo de extracción", "la frecuencia umbral", "la intensidad de la luz"], ok: 0, porque: "Ec = h·f − W: pendiente h." },
      { q: "La energía de un fotón de luz verde (550 nm) es del orden de…", op: ["2·10⁻¹⁹ J", "2·10⁻³⁴ J", "2·10⁻¹⁰ J", "2·10⁻¹ J"], ok: 0, porque: "h·c/λ = 3,6·10⁻¹⁹ J ≈ 2,3 eV." },
      { q: "Un electrón del átomo de hidrógeno baja de n = 3 a n = 1. El átomo…", op: ["emite un fotón de 12,1 eV", "absorbe un fotón de 12,1 eV", "emite un fotón de 1,5 eV", "no cambia de energía"], ok: 0, porque: "Baja ⇒ emite; |ΔE| = 13,6(1 − 1/9) = 12,09 eV." },
      { q: "La longitud de onda de De Broglie de una partícula…", op: ["disminuye al aumentar su momento lineal", "aumenta al aumentar su masa", "no depende de la velocidad", "es igual para todas las partículas"], ok: 0, porque: "λ = h/p." },
      { q: "¿Por qué no observamos la onda asociada a una pelota?", op: ["su λ es inmensamente menor que cualquier obstáculo", "las pelotas no tienen onda asociada", "su λ es mayor que el estadio", "porque h es muy grande"], ok: 0, porque: "λ ≈ 10⁻³⁴ m; no hay rendija tan pequeña." },
      { q: "El principio de incertidumbre afirma que…", op: ["no se pueden conocer a la vez, con precisión ilimitada, la posición y el momento", "los aparatos de medida son defectuosos", "la energía no se conserva", "no se puede medir la posición"], ok: 0, porque: "Δx·Δp ≥ h/4π es un límite de la naturaleza." },
      { q: "Si se calienta un cuerpo negro, el máximo de su emisión…", op: ["se desplaza a menor longitud de onda", "se desplaza a mayor longitud de onda", "no se mueve", "desaparece"], ok: 0, porque: "Wien: λmax = cte/T." },
      { q: "La energía de ionización del hidrógeno (desde n = 1) es…", op: ["13,6 eV", "3,4 eV", "−13,6 eV", "1,51 eV"], ok: 0, porque: "Hay que llevar el electrón de −13,6 eV a 0." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«Luz de f = 1,0·10¹⁵ Hz sobre un metal de W = 3,0·10⁻¹⁹ J: Ec = h·f = 6,63·10⁻¹⁹ J».", op: ["Falta restar W: Ec = 6,63·10⁻¹⁹ − 3,0·10⁻¹⁹ = 3,63·10⁻¹⁹ J", "Es correcto", "Ec = h·f + W", "Ec = f/h − W"], ok: 0, porque: "Ec máx = h·f − W; h·f es la energía del fotón, no la del electrón." },
      { q: "«Si duplico la intensidad, los electrones salen con el doble de energía cinética».", op: ["No: sale el doble de electrones, con la misma Ec", "Es correcto", "Salen con la mitad", "Salen igual y en igual número"], ok: 0, porque: "La intensidad cambia el número de fotones, no su energía." },
      { q: "«Fotón de 3 eV sobre un metal de W = 4 eV: Ec = −1 eV, los electrones salen frenados».", op: ["No sale ningún electrón: Ec no puede ser negativa", "Es correcto", "Salen con 1 eV", "Salen con 7 eV"], ok: 0, porque: "Si h·f &lt; W no hay emisión." },
      { q: "«De n = 3 a n = 2 el átomo absorbe un fotón».", op: ["Baja de nivel: emite un fotón de 1,89 eV", "Es correcto", "Emite un fotón de 3,4 eV", "No ocurre nada"], ok: 0, porque: "Absorción = subir; emisión = bajar." },
      { q: "«La energía del nivel n = 2 del hidrógeno es −13,6/2 = −6,8 eV».", op: ["E₂ = −13,6/2² = −3,4 eV (hay que elevar al cuadrado)", "Es correcto", "E₂ = −13,6·4 eV", "E₂ = −27,2 eV"], ok: 0, porque: "Eₙ = −13,6/n²." },
      { q: "«Convierto 2,5 eV a julios dividiendo entre 1,6·10⁻¹⁹: 1,56·10¹⁹ J».", op: ["Hay que multiplicar: 2,5·1,6·10⁻¹⁹ = 4,0·10⁻¹⁹ J", "Es correcto", "2,5·1,6·10¹⁹ J", "2,5/1,6 J"], ok: 0, porque: "eV → J: multiplica; J → eV: divide." },
      { q: "«La pendiente de la gráfica Ec–f es el trabajo de extracción».", op: ["La pendiente es h; W es el corte con el eje de Ec (con signo −)", "Es correcto", "La pendiente es f₀", "La pendiente es e"], ok: 0, porque: "Ec = h·f − W: pendiente h, ordenada −W." },
      { q: "«Un electrón y un protón con la misma velocidad tienen la misma longitud de onda de De Broglie».", op: ["No: λ = h/(m·v); el electrón, con menos masa, tiene mayor λ", "Es correcto", "El protón tiene mayor λ", "Ninguno tiene onda asociada"], ok: 0, porque: "Con igual v, λ es inversamente proporcional a la masa." },
      { q: "«El principio de incertidumbre se debe a que nuestros aparatos no son lo bastante precisos».", op: ["Es un límite fundamental de la naturaleza, no del instrumento", "Es correcto", "Se evita con aparatos mejores", "Solo vale para la energía"], ok: 0, porque: "Δx·Δp ≥ h/4π es una ley, no un fallo técnico." }
    ] },
    tj1: { titulo: "Tarjetas: física cuántica", cartas: [
      { a: "Energía de un fotón", b: "E = h·f = h·c/λ, con h = 6,63·10⁻³⁴ J·s" },
      { a: "1 electronvoltio", b: "1 eV = 1,6·10⁻¹⁹ J (eV → J: multiplica; J → eV: divide)" },
      { a: "Ley de Wien", b: "λmax·T = 2,898·10⁻³ m·K: al subir T el máximo pasa a menor λ" },
      { a: "Ecuación de Einstein del fotoeléctrico", b: "Ec máx = h·f − W" },
      { a: "Frecuencia umbral", b: "f₀ = W/h; λ₀ = h·c/W; por debajo no se emite nada" },
      { a: "Potencial de frenado", b: "e·V₀ = Ec máx ⇒ V₀ = (h·f − W)/e" },
      { a: "Gráfica Ec–f", b: "recta de pendiente h, corte con f en f₀ y con Ec en −W" },
      { a: "Efecto de la intensidad", b: "más fotones ⇒ más electrones (corriente); la Ec no cambia" },
      { a: "Niveles del hidrógeno (Bohr)", b: "Eₙ = −13,6/n² eV; E₁ = −13,6, E₂ = −3,4, E₃ = −1,51" },
      { a: "Salto entre niveles", b: "|ΔE| = h·f = h·c/λ; baja = emite, sube = absorbe" },
      { a: "Series del hidrógeno", b: "Lyman (→1, UV), Balmer (→2, visible), Paschen (→3, IR)" },
      { a: "Longitud de onda de De Broglie", b: "λ = h/(m·v); electrón con V: λ = h/√(2·m·e·V)" },
      { a: "Principio de incertidumbre", b: "Δx·Δp ≥ h/4π ≈ 5,28·10⁻³⁵ J·s" },
      { a: "Dualidad onda-corpúsculo", b: "luz y materia muestran las dos naturalezas según el experimento" }
    ] },
    emp1: { titulo: "Fenómeno y científico", consigna: "Une cada idea con su autor o su explicación.", pares: [
      ["Cuantos de energía, E = h·f", "Planck (1900)"],
      ["Explicación del efecto fotoeléctrico con fotones", "Einstein (1905)"],
      ["Órbitas estacionarias y saltos entre niveles", "Bohr (1913)"],
      ["Ondas asociadas a la materia", "De Broglie (1924)"],
      ["Límite a conocer a la vez x y p", "Heisenberg (1927)"],
      ["Difracción de electrones en un cristal", "Davisson y Germer (1927)"]
    ] },
    cla1: { titulo: "¿Qué cambia: la intensidad o la frecuencia?", consigna: "Clasifica cada consecuencia según de qué parámetro de la luz depende (con f &gt; f₀).", categorias: ["Depende de la frecuencia", "Depende de la intensidad"], items: [
      { t: "La energía cinética máxima de los electrones", c: 0 }, { t: "El potencial de frenado", c: 0 }, { t: "Que haya o no emisión (umbral)", c: 0 },
      { t: "La corriente (nº de electrones por segundo)", c: 1 }, { t: "El número de fotones por segundo", c: 1 }, { t: "La potencia total absorbida", c: 1 }
    ] },
    orden1: { titulo: "Problema fotoeléctrico: los pasos", consigna: "Ordena el método.", items: [
      { t: "Pasa los datos a unidades del SI (λ → f = c/λ; W de eV a J)." },
      { t: "Calcula la energía del fotón E = h·f." },
      { t: "Compara con W: ¿hay emisión (h·f ≥ W)?" },
      { t: "Calcula Ec máx = h·f − W." },
      { t: "Obtén V₀ = Ec/e o la velocidad con ½mv²." },
      { t: "Interpreta y comprueba el orden de magnitud." }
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
  var CTE = " (h = 6,63·10<sup>−34</sup> J·s; c = 3·10<sup>8</sup> m/s; e = 1,6·10<sup>−19</sup> C)";
  var CTM = " (h = 6,63·10<sup>−34</sup> J·s; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg; e = 1,6·10<sup>−19</sup> C)";

  // ---- nivel 1
  X("a1", 1, "Calcula la energía de un fotón de frecuencia 6·10¹⁴ Hz (h = 6,63·10<sup>−34</sup> J·s).", "E =", HP * 6e14, "J", ["E = h·f = 6,63·10⁻³⁴·6·10¹⁴."], "E = 3,98·10⁻¹⁹ J", { ph: "3,98*10^-19" });
  X("a2", 1, "Calcula en eV la energía de un fotón de luz de 500 nm." + CTE, "E =", HP * CC / 500e-9 / QE, "eV", ["E = h·c/λ = 6,63·10⁻³⁴·3·10⁸/(500·10⁻⁹) = 3,978·10⁻¹⁹ J.", "En eV: 3,978·10⁻¹⁹/1,6·10⁻¹⁹."], "E = 2,49 eV", { ph: "2,49" });
  X("a3", 1, "Expresa 3,2·10<sup>−19</sup> J en electronvoltios (e = 1,6·10<sup>−19</sup> C).", "E =", 2, "eV", ["J → eV: divide entre 1,6·10⁻¹⁹."], "E = 2 eV", { ph: "2" });
  X("a4", 1, "Expresa 2,5 eV en julios (1 eV = 1,6·10<sup>−19</sup> J).", "E =", 2.5 * QE, "J", ["eV → J: multiplica por 1,6·10⁻¹⁹."], "E = 4·10⁻¹⁹ J", { ph: "4*10^-19" });
  X("a5", 1, "El trabajo de extracción de un metal es 3,315·10<sup>−19</sup> J. Calcula su frecuencia umbral (h = 6,63·10<sup>−34</sup> J·s).", "f₀ =", 3.315e-19 / HP, "Hz", ["f₀ = W/h = 3,315·10⁻¹⁹/6,63·10⁻³⁴."], "f₀ = 5·10¹⁴ Hz", { ph: "5*10^14" });
  X("a6", 1, "El trabajo de extracción del sodio es 2,3 eV. Exprésalo en julios (1 eV = 1,6·10<sup>−19</sup> J).", "W =", 2.3 * QE, "J", ["W = 2,3·1,6·10⁻¹⁹."], "W = 3,68·10⁻¹⁹ J", { ph: "3,68*10^-19" });
  X("a7", 1, "Sobre un metal de W = 3,68·10<sup>−19</sup> J incide luz de frecuencia 10¹⁵ Hz. Calcula la energía cinética máxima de los electrones emitidos (h = 6,63·10<sup>−34</sup> J·s).", "Ec máx =", HP * 1e15 - 3.68e-19, "J", ["h·f = 6,63·10⁻³⁴·10¹⁵ = 6,63·10⁻¹⁹ J.", "Ec = 6,63·10⁻¹⁹ − 3,68·10⁻¹⁹."], "Ec máx = 2,95·10⁻¹⁹ J", { ph: "2,95*10^-19" });
  X("a8", 1, "Los electrones de un fotocátodo salen con una energía cinética máxima de 3,2·10<sup>−19</sup> J. Calcula el potencial de frenado (e = 1,6·10<sup>−19</sup> C).", "V₀ =", 2, "V", ["e·V₀ = Ec máx ⇒ V₀ = 3,2·10⁻¹⁹/1,6·10⁻¹⁹."], "V₀ = 2 V", { ph: "2" });
  X("a9", 1, "Calcula la longitud de onda de De Broglie de un electrón que se mueve a 10<sup>6</sup> m/s" + CTM + ".", "λ =", HP / (ME * 1e6), "m", ["λ = h/(m·v) = 6,63·10⁻³⁴/(9,1·10⁻³¹·10⁶)."], "λ = 7,29·10⁻¹⁰ m", { ph: "7,29*10^-10" });
  X("a10", 1, "La posición de un electrón se conoce con una incertidumbre Δx = 10<sup>−9</sup> m. Calcula la incertidumbre mínima en su momento (h = 6,63·10<sup>−34</sup> J·s).", "Δp ≥", HP / (4 * PI * 1e-9), "kg·m/s", ["Δp ≥ h/(4π·Δx) = 6,63·10⁻³⁴/(4π·10⁻⁹)."], "Δp ≥ 5,28·10⁻²⁶ kg·m/s", { ph: "5,28*10^-26" });
  X("a11", 1, "Un horno a 3000 K se comporta como un cuerpo negro. Calcula la longitud de onda del máximo de emisión (ley de Wien: λmax·T = 2,898·10<sup>−3</sup> m·K).", "λmax =", 2.898e-3 / 3000 * 1e9, "nm", ["λmax = 2,898·10⁻³/3000 = 9,66·10⁻⁷ m."], "λmax = 966 nm (infrarrojo cercano)", { ph: "966" });
  X("a12", 1, "Calcula la energía del electrón del hidrógeno en el nivel n = 3 (Eₙ = −13,6/n² eV).", "E₃ =", -13.6 / 9, "eV", ["E₃ = −13,6/3² = −13,6/9."], "E₃ = −1,51 eV", { ph: "-1,51" });
  X("a13", 1, "Calcula la energía del fotón emitido en el salto n = 2 → n = 1 del hidrógeno.", "E =", 13.6 * (1 - 1 / 4), "eV", ["E₂ = −3,4 eV; E₁ = −13,6 eV.", "|ΔE| = 13,6 − 3,4."], "E = 10,2 eV (ultravioleta, serie de Lyman)", { ph: "10,2" });
  O("b1", 1, "Al aumentar la intensidad de la luz incidente (con f &gt; f₀), en el efecto fotoeléctrico aumenta…", ["el número de electrones emitidos", "la energía cinética de cada electrón", "el trabajo de extracción", "la frecuencia umbral"], 0, ["Más intensidad = más fotones = más electrones."]);
  O("b2", 1, "La longitud de onda umbral de un metal es 300 nm. Una luz de 400 nm…", ["no arranca electrones", "sí arranca electrones", "arranca electrones si es muy intensa", "arranca electrones con Ec = 0"], 0, ["400 nm &gt; λ₀ ⇒ f &lt; f₀."]);
  O("b3", 1, "La difracción de electrones por un cristal demuestra que…", ["los electrones tienen comportamiento ondulatorio", "los electrones son más pequeños que el átomo", "la luz es una partícula", "el electrón no tiene masa"], 0, ["Es la confirmación de De Broglie."]);
  O("b4", 1, "Si se calienta un cuerpo negro, el máximo de su emisión se desplaza hacia…", ["longitudes de onda más cortas", "longitudes de onda más largas", "ninguna: no depende de T", "frecuencias más bajas"], 0, ["Wien: λmax·T = cte."]);
  V("v1", 1, "Con luz roja (f &lt; f₀) bastante intensa acabarán saliendo electrones de un metal.", false, ["no: cada fotón individual debe superar W", "sí, la energía se acumula", "sí, tras un tiempo suficiente", "depende del tamaño del metal"], 0, ["Los fotones no se suman."]);
  V("v2", 1, "La energía del nivel n = 2 del hidrógeno (−3,4 eV) es mayor que la del nivel n = 1 (−13,6 eV).", true, ["−3,4 &gt; −13,6: el electrón está menos ligado", "es menor porque 3,4 &lt; 13,6", "son iguales", "depende del signo del campo"], 0, ["Mayor n, menos negativa."]);
  V("v3", 1, "Un electrón y un protón con la misma velocidad tienen la misma longitud de onda de De Broglie.", false, ["λ = h/(m·v): con m menor, el electrón tiene mayor λ", "sí, porque tienen igual carga", "sí, porque tienen igual v", "el protón tiene mayor λ"], 0, ["λ ∝ 1/m."]);

  // ---- nivel 2
  X("p1", 2, "Calcula la longitud de onda umbral del cinc, de trabajo de extracción 4,3 eV" + CTE + ".", "λ₀ =", HP * CC / (4.3 * QE) * 1e9, "nm", ["W = 4,3·1,6·10⁻¹⁹ = 6,88·10⁻¹⁹ J.", "λ₀ = h·c/W = 6,63·10⁻³⁴·3·10⁸/6,88·10⁻¹⁹."], "λ₀ ≈ 289 nm (ultravioleta)", { ph: "289" });
  M("p2", 2, "Sobre sodio (W = 2,3 eV) incide luz de 400 nm. Calcula la energía cinética máxima de los electrones (en julios) y el potencial de frenado." + CTE,
    [Nn("Ec máx =", HP * CC / 400e-9 - 2.3 * QE, "J", { ph: "1,29*10^-19", tol: 0.01 }), Nn("V₀ =", (HP * CC / 400e-9 - 2.3 * QE) / QE, "V", { ph: "0,81", tol: 0.01 })],
    ["E fotón = h·c/λ = 4,9725·10⁻¹⁹ J = 3,108 eV.", "Ec = 3,108 − 2,3 = 0,808 eV = 1,29·10⁻¹⁹ J.", "V₀ = Ec/e = 0,808 V."], "Ec máx = 1,29·10⁻¹⁹ J · V₀ = 0,81 V");
  M("p3", 2, "Al iluminar un metal con luz de frecuencia 10¹⁵ Hz, los electrones salen con una energía cinética máxima de 3·10<sup>−19</sup> J. Calcula el trabajo de extracción y la frecuencia umbral (h = 6,63·10<sup>−34</sup> J·s).",
    [Nn("W =", HP * 1e15 - 3e-19, "J", { ph: "3,63*10^-19" }), Nn("f₀ =", (HP * 1e15 - 3e-19) / HP, "Hz", { ph: "5,47*10^14" })],
    ["W = h·f − Ec = 6,63·10⁻¹⁹ − 3·10⁻¹⁹ = 3,63·10⁻¹⁹ J.", "f₀ = W/h = 3,63·10⁻¹⁹/6,63·10⁻³⁴."], "W = 3,63·10⁻¹⁹ J (2,27 eV) · f₀ = 5,47·10¹⁴ Hz");
  X("p4", 2, "Al iluminar un metal con luz de 300 nm hay que aplicar un potencial de frenado de 1,2 V para anular la corriente. Calcula el trabajo de extracción en eV" + CTE + ".", "W =", HP * CC / 300e-9 / QE - 1.2, "eV", ["E fotón = h·c/λ = 6,63·10⁻¹⁹ J = 4,144 eV.", "Ec = e·V₀ = 1,2 eV.", "W = 4,144 − 1,2."], "W ≈ 2,94 eV", { ph: "2,94" });
  M("p5", 2, "Un experimento da estos puntos Ec máx–f: (8·10¹⁴ Hz; 1,989·10<sup>−19</sup> J) y (1,2·10¹⁵ Hz; 4,641·10<sup>−19</sup> J). Calcula la pendiente de la recta (la constante de Planck) y el trabajo de extracción.",
    [Nn("h =", (4.641e-19 - 1.989e-19) / (1.2e15 - 8e14), "J·s", { ph: "6,63*10^-34" }), Nn("W =", HP * 8e14 - 1.989e-19, "J", { ph: "3,315*10^-19" })],
    ["Pendiente = ΔEc/Δf = (4,641 − 1,989)·10⁻¹⁹/(4·10¹⁴) = 6,63·10⁻³⁴ J·s.", "W = h·f − Ec = 6,63·10⁻³⁴·8·10¹⁴ − 1,989·10⁻¹⁹ = 3,315·10⁻¹⁹ J (f₀ = 5·10¹⁴ Hz)."], "h = 6,63·10⁻³⁴ J·s · W = 3,315·10⁻¹⁹ J");
  M("p6", 2, "Un electrón parte del reposo y se acelera con una diferencia de potencial de 200 V. Calcula su velocidad y su longitud de onda de De Broglie" + CTM + ".",
    [Nn("v =", Math.sqrt(2 * QE * 200 / ME), "m/s", { ph: "8,39*10^6" }), Nn("λ =", HP / (ME * Math.sqrt(2 * QE * 200 / ME)), "m", { ph: "8,69*10^-11" })],
    ["e·V = ½mv² ⇒ v = √(2·1,6·10⁻¹⁹·200/9,1·10⁻³¹) = 8,39·10⁶ m/s.", "p = m·v = 7,63·10⁻²⁴; λ = h/p."], "v = 8,39·10⁶ m/s · λ = 8,69·10⁻¹¹ m");
  X("p7", 2, "¿Qué diferencia de potencial acelera un electrón (desde el reposo) hasta que su longitud de onda de De Broglie es 0,1 nm?" + CTM + ".", "V =", HP * HP / (2 * ME * QE * 1e-20), "V", ["p = h/λ = 6,63·10⁻²⁴ kg·m/s.", "e·V = p²/(2m) ⇒ V = p²/(2·m·e) = (6,63·10⁻²⁴)²/(2·9,1·10⁻³¹·1,6·10⁻¹⁹)."], "V ≈ 151 V", { ph: "151" });
  X("p8", 2, "Un electrón y un protón se mueven con la misma velocidad. Calcula el cociente λ(electrón)/λ(protón) (m<sub>e</sub> = 9,1·10<sup>−31</sup> kg; m<sub>p</sub> = 1,67·10<sup>−27</sup> kg).", "λₑ/λₚ =", MP / ME, "", ["λ = h/(m·v) ⇒ λₑ/λₚ = mₚ/mₑ = 1,67·10⁻²⁷/9,1·10⁻³¹."], "λₑ/λₚ ≈ 1835", { ph: "1835" });
  X("p9", 2, "Calcula la longitud de onda de De Broglie de una pelota de tenis de 57 g que viaja a 40 m/s (h = 6,63·10<sup>−34</sup> J·s).", "λ =", HP / (0.057 * 40), "m", ["p = 0,057·40 = 2,28 kg·m/s.", "λ = 6,63·10⁻³⁴/2,28."], "λ ≈ 2,9·10⁻³⁴ m (indetectable)", { ph: "2,91*10^-34" });
  M("p10", 2, "Un electrón está confinado en una región de 0,05 nm. Calcula la incertidumbre mínima en su momento y en su velocidad (h = 6,63·10<sup>−34</sup> J·s; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg).",
    [Nn("Δp ≥", HP / (4 * PI * 5e-11), "kg·m/s", { ph: "1,06*10^-24" }), Nn("Δv ≥", HP / (4 * PI * 5e-11) / ME, "m/s", { ph: "1,16*10^6" })],
    ["Δp ≥ h/(4π·Δx) = 6,63·10⁻³⁴/(4π·5·10⁻¹¹) = 1,06·10⁻²⁴ kg·m/s.", "Δv = Δp/m = 1,06·10⁻²⁴/9,1·10⁻³¹ = 1,16·10⁶ m/s."], "Δp ≥ 1,06·10⁻²⁴ kg·m/s · Δv ≥ 1,16·10⁶ m/s");
  X("p11", 2, "Calcula la longitud de onda del fotón emitido en la transición n = 5 → n = 2 del hidrógeno (Eₙ = −13,6/n² eV)" + CTE + ".", "λ =", HP * CC / (13.6 * (1 / 4 - 1 / 25) * QE) * 1e9, "nm", ["|ΔE| = 13,6·(1/4 − 1/25) = 2,856 eV = 4,57·10⁻¹⁹ J.", "λ = h·c/ΔE."], "λ ≈ 435 nm (violeta, serie de Balmer)", { ph: "435", tol: 0.01 });
  M("p12", 2, "Calcula la energía mínima (en eV) y la longitud de onda máxima de un fotón capaz de ionizar un átomo de hidrógeno que está en el nivel n = 2." + CTE,
    [Nn("E =", 3.4, "eV", { ph: "3,4" }), Nn("λmáx =", HP * CC / (3.4 * QE) * 1e9, "nm", { ph: "366", tol: 0.01 })],
    ["Ionizar = llegar a E = 0: ΔE = 0 − (−13,6/4) = 3,4 eV.", "λmáx = h·c/ΔE = 6,63·10⁻³⁴·3·10⁸/(3,4·1,6·10⁻¹⁹)."], "E = 3,4 eV · λmáx ≈ 366 nm (UV cercano)");
  X("p13", 2, "El máximo de emisión de una estrella está en 500 nm. Calcula su temperatura superficial (Wien: λmax·T = 2,898·10<sup>−3</sup> m·K).", "T =", 2.898e-3 / 500e-9, "K", ["T = 2,898·10⁻³/(500·10⁻⁹)."], "T ≈ 5800 K (como el Sol)", { ph: "5800" });
  X("p14", 2, "La temperatura de la piel humana es unos 310 K. Calcula la longitud de onda del máximo de su emisión térmica, en micrómetros (Wien: λmax·T = 2,898·10<sup>−3</sup> m·K).", "λmax =", 2.898e-3 / 310 * 1e6, "µm", ["λmax = 2,898·10⁻³/310 = 9,35·10⁻⁶ m."], "λmax ≈ 9,35 µm (infrarrojo)", { ph: "9,35" });
  X("p15", 2, "Un puntero láser de 5 mW emite luz de 633 nm. Calcula cuántos fotones emite por segundo" + CTE + ".", "N =", 5e-3 * 633e-9 / (HP * CC), "fotones/s", ["E fotón = h·c/λ = 3,142·10⁻¹⁹ J.", "N = P/E = 5·10⁻³/3,142·10⁻¹⁹."], "N ≈ 1,59·10¹⁶ fotones/s", { ph: "1,59*10^16" });
  O("o1", 2, "En la gráfica Ec máx–f de un metal, si se sustituye por otro de mayor trabajo de extracción, la recta…", ["es paralela y se desplaza a la derecha", "tiene mayor pendiente", "tiene menor pendiente", "no cambia"], 0, ["Pendiente = h siempre; f₀ = W/h crece."]);
  O("o2", 2, "Un fotón de 10 eV incide sobre un átomo de hidrógeno en el nivel n = 1. ¿Qué ocurre?", ["no lo absorbe: 10 eV no coincide con ningún salto y es menor que 13,6 eV", "lo absorbe y pasa a n = 2", "lo absorbe y se ioniza", "lo absorbe y pasa a n = 3"], 0, ["Saltos desde n = 1: 10,2 eV, 12,09 eV… Y ionización a partir de 13,6 eV."]);
  O("o3", 2, "Si se reduce a la mitad la incertidumbre en la posición de una partícula, la incertidumbre mínima en su momento…", ["se duplica", "se reduce a la mitad", "no cambia", "se cuadruplica"], 0, ["Δp ≥ h/(4π·Δx): inversamente proporcional."]);

  // ---- nivel 3
  X("r1", 3, "Un electrón parte del reposo y se acelera hasta que su longitud de onda de De Broglie es 0,05 nm. Calcula la tensión que lo ha acelerado y su energía cinética en eV" + CTM + ".", "V =", HP * HP / (2 * ME * QE * 2.5e-21), "V", ["p = h/λ = 1,326·10⁻²³ kg·m/s.", "Ec = p²/(2m) = 9,66·10⁻¹⁷ J = 604 eV ⇒ V = 604 V."], "V ≈ 604 V (Ec = 604 eV)", { ph: "604" });
  M("r2", 3, "Sobre una lámina de cinc (W = 4,3 eV) incide luz de 200 nm. Calcula el potencial de frenado y la velocidad máxima de los electrones emitidos" + CTM + "; c = 3·10<sup>8</sup> m/s.",
    [Nn("V₀ =", (HP * CC / 200e-9 - 4.3 * QE) / QE, "V", { ph: "1,92", tol: 0.01 }), Nn("v máx =", Math.sqrt(2 * (HP * CC / 200e-9 - 4.3 * QE) / ME), "m/s", { ph: "8,21*10^5", tol: 0.01 })],
    ["E fotón = h·c/λ = 9,945·10⁻¹⁹ J = 6,216 eV; W = 6,88·10⁻¹⁹ J.", "Ec = 3,065·10⁻¹⁹ J = 1,916 eV ⇒ V₀ = 1,92 V.", "v = √(2·Ec/m) = √(2·3,065·10⁻¹⁹/9,1·10⁻³¹)."], "V₀ = 1,92 V · v máx = 8,21·10⁵ m/s");
  M("r3", 3, "Calcula la longitud de onda de las dos primeras líneas de la serie de Balmer del hidrógeno (3 → 2 y 4 → 2)." + CTE,
    [Nn("λ(3→2) =", HP * CC / (13.6 * (1 / 4 - 1 / 9) * QE) * 1e9, "nm", { ph: "658", tol: 0.01 }), Nn("λ(4→2) =", HP * CC / (13.6 * (1 / 4 - 1 / 16) * QE) * 1e9, "nm", { ph: "487,5", tol: 0.01 })],
    ["3 → 2: ΔE = 13,6(1/4 − 1/9) = 1,889 eV ⇒ λ = h·c/ΔE = 658 nm (roja).", "4 → 2: ΔE = 2,55 eV ⇒ λ = 487,5 nm (azul-verdosa)."], "658 nm (roja) y 487,5 nm (azul-verdosa)");
  X("r4", 3, "Un átomo de hidrógeno en el estado fundamental absorbe un fotón de 12,75 eV. ¿A qué nivel n pasa el electrón?", "n =", 4, "", ["E final = −13,6 + 12,75 = −0,85 eV.", "−13,6/n² = −0,85 ⇒ n² = 16 ⇒ n = 4."], "n = 4", { ph: "4" });
  X("r5", 3, "Una bombilla de 60 W emite como luz visible el 2 % de su potencia, supuesta de 550 nm. Calcula cuántos fotones visibles emite por segundo" + CTE + ".", "N =", 0.02 * 60 * 550e-9 / (HP * CC), "fotones/s", ["Potencia luminosa = 1,2 W.", "E fotón = h·c/λ = 3,616·10⁻¹⁹ J.", "N = 1,2/3,616·10⁻¹⁹."], "N ≈ 3,3·10¹⁸ fotones/s", { ph: "3,32*10^18" });
  M("r6", 3, "Un electrón y un fotón tienen la misma longitud de onda, 0,12 nm. Calcula la energía cinética del electrón y la energía del fotón, ambas en eV" + CTE + "; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg.",
    [Nn("Ec electrón =", Math.pow(HP / 0.12e-9, 2) / (2 * ME) / QE, "eV", { ph: "105", tol: 0.01 }), Nn("E fotón =", HP * CC / 0.12e-9 / QE, "eV", { ph: "10359", tol: 0.01 })],
    ["p = h/λ = 5,525·10⁻²⁴ kg·m/s (igual para los dos).", "Electrón: Ec = p²/(2m) = 1,677·10⁻¹⁷ J = 105 eV.", "Fotón: E = p·c = h·c/λ = 1,6575·10⁻¹⁵ J = 10 359 eV."], "Electrón: 105 eV · Fotón: 10 359 eV (unas 100 veces más)");
  X("r7", 3, "Estima la incertidumbre mínima en la velocidad de un electrón en un átomo, de 10<sup>−10</sup> m de tamaño (Δx = 10<sup>−10</sup> m). ¿Es pequeña frente a una velocidad típica de 2·10⁶ m/s?", "Δv ≥", HP / (4 * PI * 1e-10) / ME, "m/s", ["Δp ≥ h/(4π·Δx) = 5,28·10⁻²⁵ kg·m/s.", "Δv = Δp/m = 5,28·10⁻²⁵/9,1·10⁻³¹. Es ≈ 30 % de la velocidad típica."], "Δv ≥ 5,8·10⁵ m/s: comparable con la velocidad: no hay trayectoria definida", { ph: "5,8*10^5" });
  M("r8", 3, "Estima la incertidumbre mínima en la velocidad de un protón y de un electrón confinados en un núcleo (Δx = 10<sup>−15</sup> m). ¿Qué concluyes?" + " (h = 6,63·10⁻³⁴ J·s; m<sub>p</sub> = 1,67·10⁻²⁷ kg; m<sub>e</sub> = 9,1·10⁻³¹ kg)",
    [Nn("Δv protón =", HP / (4 * PI * 1e-15) / MP, "m/s", { ph: "3,16*10^7" }), Nn("Δv electrón =", HP / (4 * PI * 1e-15) / ME, "m/s", { ph: "5,8*10^10" })],
    ["Δp ≥ h/(4π·10⁻¹⁵) = 5,28·10⁻²⁰ kg·m/s.", "Protón: Δv = 5,28·10⁻²⁰/1,67·10⁻²⁷ = 3,16·10⁷ m/s (≈ 10 % de c, posible).", "Electrón: Δv = 5,8·10¹⁰ m/s &gt; c (imposible): el electrón no puede estar en el núcleo."], "Protón 3,16·10⁷ m/s (admisible) · Electrón 5,8·10¹⁰ m/s &gt; c: no puede estar confinado en el núcleo");
  M("r9", 3, "Sobre cesio (W = 2,1 eV) incide luz de 500 nm. Calcula la energía cinética máxima en eV y la velocidad máxima de los electrones" + CTM + "; c = 3·10<sup>8</sup> m/s.",
    [Nn("Ec máx =", HP * CC / 500e-9 / QE - 2.1, "eV", { ph: "0,386", tol: 0.01 }), Nn("v máx =", Math.sqrt(2 * (HP * CC / 500e-9 - 2.1 * QE) / ME), "m/s", { ph: "3,68*10^5", tol: 0.01 })],
    ["E fotón = 3,978·10⁻¹⁹ J = 2,486 eV.", "Ec = 2,486 − 2,1 = 0,386 eV = 6,18·10⁻²⁰ J.", "v = √(2·6,18·10⁻²⁰/9,1·10⁻³¹) = 3,68·10⁵ m/s."], "Ec máx = 0,386 eV · v máx = 3,68·10⁵ m/s");
  M("r10", 3, "Una estrella tiene su máximo de emisión en 290 nm. Calcula su temperatura superficial y la energía, en eV, de un fotón de esa longitud de onda (Wien: λmax·T = 2,898·10<sup>−3</sup> m·K)" + CTE + ".",
    [Nn("T =", 2.898e-3 / 290e-9, "K", { ph: "9990" }), Nn("E =", HP * CC / 290e-9 / QE, "eV", { ph: "4,29", tol: 0.01 })],
    ["T = 2,898·10⁻³/(290·10⁻⁹) = 9993 K.", "E = h·c/λ = 6,858·10⁻¹⁹ J = 4,29 eV."], "T ≈ 9990 K (estrella blanco-azulada) · E ≈ 4,29 eV");
  R("c1", "Explique por qué, según la física clásica, no se podía justificar la existencia de una frecuencia umbral en el efecto fotoeléctrico, y cómo lo explica Einstein.",
    [{ t: "Clásica: más intensidad = más energía, así que cualquier frecuencia acabaría arrancando electrones", p: 0.25 }, { t: "Einstein: la luz son fotones de energía h·f; cada fotón cede su energía a un solo electrón (todo o nada)", p: 0.25 }, { t: "Condición de emisión: h·f ≥ W, es decir, f ≥ f₀ = W/h", p: 0.25 }, { t: "Los fotones no se suman: por debajo de f₀ no sale nada por intensa que sea la luz", p: 0.25 }],
    ["Piensa en lo que hace un fotón individual."], "La teoría ondulatoria clásica esperaba que, al aumentar la intensidad, el electrón acumulase energía hasta salir, sin umbral. Einstein propuso que la luz está formada por fotones de energía <i>h·f</i>; cada uno interacciona con un solo electrón y le cede toda su energía. El electrón sale si <i>h·f</i> ≥ <i>W</i>, es decir, si <i>f</i> ≥ <i>f</i><sub>0</sub> = <i>W/h</i>, con <i>E</i><sub>c</sub> = <i>h·f</i> − <i>W</i>. Si <i>f</i> &lt; <i>f</i><sub>0</sub>, ningún fotón alcanza para arrancar un electrón y no se pueden sumar entre sí, por mucha intensidad que haya.");
  R("c2", "En un experimento fotoeléctrico se duplica la intensidad de la luz sin cambiar su frecuencia (f &gt; f₀). Razone qué ocurre con la energía cinética máxima de los electrones, con el potencial de frenado y con la corriente. ¿Y si se duplica la frecuencia?",
    [{ t: "La energía de cada fotón h·f no depende de la intensidad: Ec máx y V₀ no cambian", p: 0.25 }, { t: "El doble de intensidad = doble número de fotones ⇒ doble número de electrones ⇒ corriente doble", p: 0.25 }, { t: "Si se duplica f: Ec = h·(2f) − W", p: 0.25 }, { t: "Más que se duplica (Ec′ = 2h·f − W = 2Ec + W) y V₀ también", p: 0.25 }],
    ["Distingue energía de cada fotón y número de fotones."], "La energía cinética máxima <i>E</i><sub>c</sub> = <i>h·f</i> − <i>W</i> y el potencial de frenado <i>V</i><sub>0</sub> = <i>E</i><sub>c</sub>/<i>e</i> solo dependen de <i>f</i> y del metal, así que no cambian. Al duplicar la intensidad llegan el doble de fotones por segundo y se arrancan el doble de electrones: la corriente se duplica. Si se duplica la frecuencia, <i>E</i><sub>c</sub>′ = 2<i>h·f</i> − <i>W</i> = 2<i>E</i><sub>c</sub> + <i>W</i>: más del doble, y <i>V</i><sub>0</sub> crece igual.");
  R("c3", "Explique la hipótesis de De Broglie y por qué no se observa el carácter ondulatorio de los objetos macroscópicos pero sí el de los electrones. Cite un experimento que lo confirme.",
    [{ t: "Toda partícula tiene asociada una onda de longitud λ = h/(m·v)", p: 0.25 }, { t: "Para un objeto macroscópico λ es ínfima (~10⁻³⁴ m) por ser h tan pequeña y p grande", p: 0.25 }, { t: "Para un electrón λ ≈ 10⁻¹⁰ m, comparable a las distancias entre átomos de un cristal", p: 0.25 }, { t: "Experimento: difracción de electrones por un cristal (Davisson–Germer) o microscopio electrónico", p: 0.25 }],
    ["Calcula un orden de magnitud de λ para una pelota."], "De Broglie propuso que toda partícula con momento <i>p</i> = <i>m·v</i> lleva asociada una onda de longitud <i>λ</i> = <i>h/p</i>. Para una pelota <i>λ</i> ≈ 10⁻³⁴ m, inmensamente menor que cualquier obstáculo, así que no hay difracción observable. Para un electrón acelerado con unos 100 V, <i>λ</i> ≈ 10⁻¹⁰ m, similar al espaciado entre los átomos de un cristal, que actúa como red de difracción: así lo vieron Davisson y Germer en 1927.");
  R("c4", "Explique cómo justifica el modelo de Bohr los espectros de líneas del hidrógeno y calcule la energía del fotón emitido en la transición n = 3 → n = 1.",
    [{ t: "Solo son posibles ciertos niveles de energía: Eₙ = −13,6/n² eV", p: 0.25 }, { t: "Al saltar a un nivel inferior se emite un fotón con |ΔE| = h·f (energía exacta)", p: 0.25 }, { t: "Como los niveles son discretos, solo hay ciertas frecuencias: espectro de líneas", p: 0.25 }, { t: "ΔE = 13,6·(1 − 1/9) = 12,09 eV (ultravioleta)", p: 0.25 }],
    ["Calcula E₃ y E₁ y resta."], "Según Bohr el electrón solo puede estar en niveles de energía <i>E</i><sub><i>n</i></sub> = −13,6/<i>n</i>² eV. Al saltar de un nivel superior a uno inferior, el átomo emite un fotón cuya energía es justo la diferencia, <i>h·f</i> = |Δ<i>E</i>|; como solo hay saltos de ciertos valores, aparecen líneas sueltas y no un espectro continuo. De <i>n</i> = 3 a <i>n</i> = 1: Δ<i>E</i> = −1,51 − (−13,6) = 12,09 eV (ultravioleta, serie de Lyman).");
  R("c5", "Enuncie el principio de incertidumbre de Heisenberg y explique por qué no afecta a los objetos cotidianos, aunque sí al electrón de un átomo.",
    [{ t: "Enunciado: Δx·Δp ≥ h/4π: no se pueden conocer a la vez posición y momento con precisión ilimitada", p: 0.25 }, { t: "Es una propiedad de la naturaleza, no un fallo del aparato de medida", p: 0.25 }, { t: "Para un objeto cotidiano (masa grande), Δv = Δp/m es ridículamente pequeña", p: 0.25 }, { t: "Para un electrón en un átomo (Δx ≈ 10⁻¹⁰ m), Δv ≈ 10⁶ m/s: comparable a su velocidad", p: 0.25 }],
    ["Calcula Δv para una pelota y para un electrón."], "El principio afirma que Δ<i>x</i>·Δ<i>p</i> ≥ <i>h</i>/4π; no se debe a imperfecciones de los instrumentos, sino a la naturaleza cuántica de la materia. Para una pelota de 57 g con Δ<i>x</i> = 1 mm, Δ<i>v</i> ≈ 10⁻³⁰ m/s: irrelevante. Para un electrón en un átomo (Δ<i>x</i> ≈ 10⁻¹⁰ m), Δ<i>v</i> ≳ 5,8·10⁵ m/s, comparable con su velocidad: la idea de órbita precisa pierde sentido.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Física cuántica: las fórmulas", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Energía del fotón", "E = h·f = h·c/λ"], ["eV ↔ J", "1 eV = 1,6·10⁻¹⁹ J"], ["Wien", "λmax·T = 2,898·10⁻³ m·K"],
        ["Fotoeléctrico", "Ec máx = h·f − W ; f₀ = W/h"], ["Potencial de frenado", "e·V₀ = Ec máx"], ["Niveles del hidrógeno", "Eₙ = −13,6/n² eV"],
        ["Salto entre niveles", "|ΔE| = h·f = h·c/λ"], ["De Broglie", "λ = h/(m·v) ; electrón con V: λ = h/√(2·m·e·V)"], ["Incertidumbre", "Δx·Δp ≥ h/4π"]
      ] } },
    { titulo: "La gráfica Ec–f", ancha: true,
      tabla: { cab: ["Elemento", "Significado"], filas: [["Pendiente", "h (igual para todos los metales)"], ["Corte con el eje f", "f₀ = W/h"], ["Corte con el eje Ec", "−W"], ["Otro metal", "recta paralela desplazada"], ["Más intensidad", "no cambia la recta"]] } },
    { titulo: "Resolver un problema fotoeléctrico",
      pasos: ["Pasa a SI: f = c/λ; W de eV a J.", "Energía del fotón h·f.", "¿Hay emisión? h·f ≥ W.", "Ec máx = h·f − W.", "V₀ = Ec/e; v con ½mv².", "Interpreta y revisa el orden de magnitud."],
      nota: "La intensidad solo cambia el número de electrones." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Ec = h·f (olvidar W)", bien: "Ec = h·f − W", por: "W se gasta al salir." },
        { mal: "Más intensidad ⇒ más Ec", bien: "Más electrones, misma Ec", por: "La Ec depende de f." },
        { mal: "eV → J dividiendo", bien: "Multiplicar por 1,6·10⁻¹⁹", por: "El julio es mucho menor." },
        { mal: "E₂ = −13,6/2", bien: "−13,6/2² = −3,4 eV", por: "Hay que elevar n al cuadrado." },
        { mal: "Pendiente Ec–f = W", bien: "Pendiente = h", por: "−W es la ordenada." },
        { mal: "Subir de nivel emite un fotón", bien: "Subir = absorber; bajar = emitir", por: "La energía crece al subir." }
      ] }
  ];

  var nuevas = B.parte.fis9a.nuevas;
  nuevas.push({ h: "12. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar quién propuso qué, qué depende de la frecuencia y qué de la intensidad, y el método de un problema fotoeléctrico.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t9", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis9a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
