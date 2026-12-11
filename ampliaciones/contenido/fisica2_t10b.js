/* ============================================================
   Física II · ampliaciones · Tema 10 (parte B): Física nuclear
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (Madrid): c = 3·10⁸ m/s; 1 u = 1,66·10⁻²⁷ kg = 931,5 MeV; 1 MeV = 1,6·10⁻¹³ J; mₚ = 1,00728 u; mₙ = 1,00867 u; N_A = 6,02·10²³; 1 año = 3,15·10⁷ s.
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t10.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t10/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }
  var UM = 931.5, MP = 1.00728, MN = 1.00867, MEV = 1.6e-13, UKG = 1.66e-27, NA = 6.02e23, AN = 3.15e7, LN2 = Math.LN2, CC = 3e8;

  var resumen = [
    "<b>Núcleo:</b> ᴬ<sub>Z</sub>X con Z protones, N = A − Z neutrones; isótopos = mismo Z, distinto A. La fuerza nuclear fuerte (corto alcance, atractiva) vence a la repulsión eléctrica entre protones.",
    "<b>Energía de enlace:</b> Δm = Z·mₚ + N·mₙ − m<sub>núcleo</sub>; <b>B = Δm·c²</b> (1 u = 931,5 MeV). Lo que mide la estabilidad es <b>B/A</b>: máximo (≈ 8,8 MeV) en la zona del hierro.",
    "<b>Curva B/A:</b> unir ligeros (fusión) o partir pesados (fisión) acerca a la cima y libera la diferencia: Q = Δm·931,5 MeV. Fisión ≈ 200 MeV por núcleo; fusión D+T ≈ 17,5 MeV, pero más por kg.",
    "<b>Desintegraciones:</b> α (A−4, Z−2), β⁻ (Z+1), β⁺ (Z−1), γ (nada cambia). Se conservan A y Z. Penetración: α &lt; β &lt; γ.",
    "<b>Ley:</b> N = N₀e<sup>−λt</sup>, T½ = ln2/λ, τ = 1/λ, A = λN (Bq). N = N₀/2<sup>t/T½</sup>. T½ no depende de la cantidad. Datación: t = (T½/ln2)·ln(N₀/N)."
  ];

  var vistazo = {
    titulo: "Física nuclear",
    autores: [
      { n: "Qué estudia", f: "el núcleo atómico: su estabilidad, sus desintegraciones y la energía de las reacciones nucleares", l: "B (MeV) · A (Bq) · T½ (s, años) · u" },
      { n: "Henri Becquerel", f: "1896", l: "descubre la radiactividad" },
      { n: "Marie y Pierre Curie", f: "1898", l: "polonio y radio" },
      { n: "Ernest Rutherford", f: "1911–1919", l: "núcleo atómico; primera transmutación" },
      { n: "Albert Einstein", f: "1905", l: "E = m·c²" },
      { n: "Otto Hahn y Lise Meitner", f: "1938–39", l: "descubren y explican la fisión" }
    ],
    obras: ["1 u = 931,5 MeV", "1 MeV = 1,6·10⁻¹³ J", "T½ = ln2/λ"],
    bloques: [
      { t: "El núcleo", frases: ["ᴬ<sub>Z</sub>X: <b>A = Z + N</b>; isótopos: igual Z, distinto A.", "Fuerza fuerte: atractiva, de corto alcance (≈ 2–3 fm).", "Por encima de Z = 83 no hay núcleos estables."],
        tabla: { cab: ["Fuerza nuclear fuerte", "Fuerza eléctrica"], filas: [["atrae (p-p, n-n, p-n)", "repele (p-p)"], ["alcance ≈ 2–3 fm", "alcance largo"]] } },
      { t: "Energía de enlace", frases: ["<b>Δm = Z·mₚ + N·mₙ − m<sub>núcleo</sub></b>.", "<b>B = Δm·c²</b>; con Δm en u: <b>B = Δm·931,5 MeV</b>.", "Estabilidad: <b>B/A</b>, no B."],
        tabla: { cab: ["Núcleo", "B/A (MeV)"], filas: [["⁴₂He", "7,07"], ["⁵⁶₂₆Fe", "8,79"], ["²³⁸₉₂U", "7,57"]] } },
      { t: "Desintegraciones", frases: ["Se conservan <b>A</b> y <b>Z</b> (carga).", "γ acompaña a α o β: el hijo queda excitado.", "Penetración: α &lt; β &lt; γ."],
        tabla: { cab: ["Tipo", "Cambio"], filas: [["α", "A − 4, Z − 2"], ["β⁻", "Z + 1"], ["β⁺", "Z − 1"], ["γ", "ninguno"]] } },
      { t: "Ley de desintegración", frases: ["<b>N = N₀e<sup>−λt</sup></b>; <b>A = λ·N</b> en Bq.", "<b>T½ = ln2/λ</b>; τ = 1/λ = 1,44·T½.", "Tras n periodos: N = N₀/2<sup>n</sup>."],
        tabla: { cab: ["Periodos", "Queda"], filas: [["1", "50 %"], ["2", "25 %"], ["3", "12,5 %"], ["10", "≈ 0,1 %"]] } },
      { t: "Fisión y fusión", frases: ["Fisión: núcleo pesado se parte; <b>≈ 200 MeV</b>; cadena.", "Fusión: ligeros se unen; D+T ≈ <b>17,5 MeV</b>; ≈ 10⁸ K.", "Q = Δm·931,5 MeV; por kg, gana la fusión."] },
      { t: "Aplicaciones y riesgos", frases: ["Datación (C-14, T½ = 5730 años), medicina, centrales.", "Protección: tiempo, distancia, blindaje.", "Residuos de vida larga: el gran problema."] }
    ],
    resumen: [
      "El núcleo pesa <b>menos</b> que sus partes: esa masa es la energía de enlace (E = Δm·c²).",
      "Fisión y fusión liberan energía porque <b>suben B/A</b> hacia el hierro.",
      "La desintegración es <b>aleatoria</b> para un núcleo y <b>exponencial</b> para una muestra.",
      "T½ es una propiedad del isótopo: no depende de la cantidad ni de T."
    ],
    conecta: [
      { con: "Tema 8 (relatividad):", rel: "E = m·c² da sentido al defecto de masa." },
      { con: "Tema 9 (física cuántica):", rel: "el fotón γ y los niveles de energía del núcleo; eV y MeV." },
      { con: "Tema 2 (campo eléctrico):", rel: "la repulsión entre protones y la barrera de Coulomb en la fusión." },
      { con: "Matemáticas II (exponenciales y logaritmos):", rel: "N = N₀e<sup>−λt</sup> y despejar t con ln." },
      { con: "Física y Química I (átomo, isótopos):", rel: "Z, A, isótopos y masas atómicas." }
    ],
    claves: [
      ["Número másico A", "protones + neutrones del núcleo"],
      ["Isótopos", "mismo Z, distinto número de neutrones"],
      ["Defecto de masa", "diferencia entre la masa de las piezas y la del núcleo"],
      ["Energía de enlace", "B = Δm·c²: la necesaria para separar el núcleo"],
      ["B/A", "energía de enlace por nucleón: mide la estabilidad"],
      ["Desintegración α, β, γ", "emisión de He, de e⁻/e⁺ o de un fotón"],
      ["Constante λ", "probabilidad de desintegración por unidad de tiempo"],
      ["Periodo de semidesintegración", "T½ = ln2/λ: tiempo para quedar la mitad"],
      ["Actividad", "A = λ·N; desintegraciones por segundo (Bq)"],
      ["Fisión y fusión", "partir pesados / unir ligeros, liberando energía"]
    ],
    cita: { txt: "En una fisión la masa no se pierde: se transforma en energía, E = Δm·c².", autor: "Dato para recordar", obra: "1 g de uranio-235 rinde como ≈ 1,5 t de gasolina" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    quiz1: { titulo: "Test: física nuclear", preguntas: [
      { q: "La masa de un núcleo estable es…", op: ["menor que la suma de las masas de sus nucleones", "igual a la suma", "mayor que la suma", "independiente de la suma"], ok: 0, porque: "El defecto de masa se libera como energía de enlace al formarse el núcleo." },
      { q: "El máximo de la curva B/A está en…", op: ["la zona del hierro (A ≈ 56–62)", "el hidrógeno", "el uranio", "el helio"], ok: 0, porque: "Es la zona de los núcleos más ligados por nucleón." },
      { q: "La fusión de núcleos ligeros libera energía porque…", op: ["el producto tiene mayor B/A", "el producto tiene menor B/A", "los núcleos se repelen", "aumenta Z"], ok: 0, porque: "A la izquierda del hierro, unir sube B/A." },
      { q: "En una desintegración β⁻ el núcleo hijo tiene…", op: ["el mismo A y un protón más", "A − 4 y Z − 2", "el mismo A y un protón menos", "el mismo A y Z"], ok: 0, porque: "n → p + e⁻ + ν̄." },
      { q: "La radiación más penetrante es…", op: ["la γ", "la α", "la β", "las tres igual"], ok: 0, porque: "La α la frena una hoja; la β, unos mm de aluminio; la γ, plomo o hormigón." },
      { q: "Un isótopo tiene T½ = 4 días. Tras 12 días queda…", op: ["1/8 de la muestra", "1/3 de la muestra", "1/4 de la muestra", "nada"], ok: 0, porque: "12 días = 3 periodos: (½)³ = 1/8." },
      { q: "Si se duplica la cantidad de muestra, su periodo de semidesintegración…", op: ["no cambia", "se duplica", "se reduce a la mitad", "se cuadruplica"], ok: 0, porque: "T½ = ln2/λ depende solo del isótopo." },
      { q: "La actividad de una muestra se mide en…", op: ["becquerelios (Bq)", "gray por segundo", "julios", "unidades de masa atómica"], ok: 0, porque: "1 Bq = 1 desintegración por segundo." },
      { q: "La vida media τ y el periodo T½ se relacionan así…", op: ["τ = T½/ln2 ≈ 1,44·T½", "τ = T½·ln2", "τ = T½", "τ = 2·T½"], ok: 0, porque: "T½ = ln2/λ y τ = 1/λ." },
      { q: "¿Por qué la fusión exige temperaturas altísimas?", op: ["para vencer la repulsión eléctrica entre núcleos", "porque la fuerza fuerte es repulsiva", "para romper neutrones", "para que el combustible sea radiactivo"], ok: 0, porque: "Hay que acercar núcleos positivos hasta ≈ 1 fm." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«En la desintegración α del ²²⁶₈₈Ra el hijo es ²²²₉₀Th».", op: ["Z baja 2: el hijo es ²²²₈₆Rn", "Es correcto", "A no cambia", "Z sube 2"], ok: 0, porque: "α: A − 4 y Z − 2, de 88 a 86 (radón)." },
      { q: "«La energía de enlace del ⁴He es Δm·c² con Δm = 4,0015 − 4,0319 = −0,0304 u, así que es negativa y se libera».", op: ["Δm se toma como (piezas − núcleo) = +0,0304 u; B = 28,3 MeV", "Es correcto", "Hay que usar 4 u", "B no se calcula así"], ok: 0, porque: "El defecto de masa es positivo por definición." },
      { q: "«El uranio-235 tiene más energía de enlace por nucleón que el hierro-56 porque su B total es mucho mayor».", op: ["Se compara B/A: el hierro tiene 8,79 y el uranio 7,60", "Es correcto", "Se compara B total", "Son iguales"], ok: 0, porque: "La estabilidad la mide B/A." },
      { q: "«Si el periodo es 8 días, tras 16 días ya no queda nada».", op: ["Quedan ¼ de los núcleos", "Es correcto", "Queda la mitad", "Quedan ⅛"], ok: 0, porque: "16 días = 2 periodos: (½)² = ¼." },
      { q: "«En una β⁻ el hijo tiene un neutrón más».", op: ["Un neutrón se convierte en protón: Z + 1, N − 1", "Es correcto", "Z baja 1", "A baja 1"], ok: 0, porque: "n → p + e⁻ + ν̄." },
      { q: "«Con λ en s⁻¹ y t = 3 años, calculo λ·t = λ·3».", op: ["Hay que pasar t a segundos (3·3,15·10⁷ s) o λ a año⁻¹", "Es correcto", "Hay que dividir por 3", "No importan las unidades"], ok: 0, porque: "El exponente debe ser adimensional." },
      { q: "«La vida media y el periodo son el mismo tiempo».", op: ["τ = 1,44·T½: en τ queda 37 %, en T½ el 50 %", "Es correcto", "τ = T½/2", "τ es menor que T½"], ok: 0, porque: "τ = 1/λ y T½ = ln2/λ." },
      { q: "«Más muestra ⇒ mayor periodo, porque hay más núcleos que desintegrar».", op: ["T½ no depende de la cantidad (aumenta la actividad, no T½)", "Es correcto", "Disminuye", "Se duplica"], ok: 0, porque: "Cada núcleo tiene la misma probabilidad." },
      { q: "«La fisión libera 200 MeV por cada gramo de uranio».", op: ["200 MeV por núcleo; un gramo (2,6·10²¹ núcleos) libera ≈ 8·10¹⁰ J", "Es correcto", "200 MeV por kilogramo", "200 J por átomo"], ok: 0, porque: "MeV es por reacción; hay que contar núcleos con N_A." }
    ] },
    tj1: { titulo: "Tarjetas: física nuclear", cartas: [
      { a: "Notación ᴬ_Z X", b: "A = protones + neutrones; Z = protones; N = A − Z" },
      { a: "Isótopos", b: "mismo Z, distinto A (p. ej. C-12 y C-14)" },
      { a: "Defecto de masa", b: "Δm = Z·mₚ + N·mₙ − m(núcleo) > 0" },
      { a: "Energía de enlace", b: "B = Δm·c²; con Δm en u, B = Δm·931,5 MeV" },
      { a: "B/A", b: "energía de enlace por nucleón; máx. ≈ 8,8 MeV en Fe–Ni" },
      { a: "Desintegración α", b: "emite ⁴₂He: A − 4, Z − 2" },
      { a: "Desintegración β⁻", b: "emite e⁻ + ν̄: n → p; Z + 1, A igual" },
      { a: "Desintegración β⁺", b: "emite e⁺ + ν: p → n; Z − 1, A igual" },
      { a: "Desintegración γ", b: "fotón que baja la energía del núcleo; A y Z iguales" },
      { a: "Ley de desintegración", b: "N = N₀e^(−λt); A = λN = A₀e^(−λt)" },
      { a: "Periodo y vida media", b: "T½ = ln2/λ; τ = 1/λ = 1,44·T½" },
      { a: "N tras n periodos", b: "N = N₀/2ⁿ = N₀·(½)^(t/T½)" },
      { a: "Datación por C-14", b: "t = (T½/ln2)·ln(N₀/N), con T½ = 5730 años" },
      { a: "Fisión", b: "núcleo pesado → dos medianos + neutrones, ≈ 200 MeV" },
      { a: "Fusión", b: "ligeros → uno mayor; D+T → He + n, 17,5 MeV; ≈ 10⁸ K" },
      { a: "Becquerelio", b: "1 Bq = 1 desintegración por segundo; 1 Ci = 3,7·10¹⁰ Bq" }
    ] },
    emp1: { titulo: "Descubrimiento y científico", consigna: "Une cada hallazgo con su autor.", pares: [
      ["Descubre la radiactividad con sales de uranio (1896)", "Becquerel"],
      ["Aísla polonio y radio (1898)", "Marie y Pierre Curie"],
      ["Propone el modelo nuclear del átomo (1911)", "Rutherford"],
      ["Equivalencia masa-energía E = mc² (1905)", "Einstein"],
      ["Explica la fisión del uranio (1939)", "Meitner y Frisch"],
      ["Propone el neutrino para salvar la conservación de la energía (1930)", "Pauli"]
    ] },
    cla1: { titulo: "¿Fisión o fusión?", consigna: "Clasifica cada característica.", categorias: ["Fisión", "Fusión"], items: [
      { t: "Parte un núcleo de uranio-235", c: 0 }, { t: "Funciona en las centrales nucleares actuales", c: 0 }, { t: "Produce residuos de vida muy larga", c: 0 }, { t: "Usa moderador y barras de control", c: 0 },
      { t: "Ocurre en el interior del Sol", c: 1 }, { t: "Necesita ≈ 10⁸ K para vencer la repulsión", c: 1 }, { t: "Une deuterio y tritio", c: 1 }, { t: "Más energía por kilogramo de combustible", c: 1 }
    ] },
    orden1: { titulo: "Datación con carbono-14: los pasos", consigna: "Ordena el método.", items: [
      { t: "Anota T½ = 5730 años y la fracción N/N₀ (o A/A₀) que se mide." },
      { t: "Comprueba qué es razonable: menos de la mitad ⇒ más de un periodo." },
      { t: "Con un número entero de periodos, N = N₀/2ⁿ; si no, usa logaritmos." },
      { t: "Despeja t = (T½/ln2)·ln(N₀/N)." },
      { t: "Sustituye con las unidades (años) y calcula." },
      { t: "Interpreta: ¿concuerda con el yacimiento y sigue dentro de ≈ 50 000 años?" }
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
  var CTN = " (m<sub>p</sub> = 1,00728 u, m<sub>n</sub> = 1,00867 u, 1 u = 931,5 MeV)";
  var CTT = " (1 año = 3,15·10<sup>7</sup> s)";

  // ---- nivel 1
  X("a1", 1, "¿Cuántos neutrones tiene el núcleo de ²³⁵₉₂U?", "N =", 235 - 92, "neutrones", ["N = A − Z = 235 − 92."], "N = 143", { ph: "143" });
  X("a2", 1, "El ²⁰⁸₈₂Pb tiene más neutrones que protones. ¿Cuántos más?", "N − Z =", (208 - 82) - 82, "", ["N = 208 − 82 = 126.", "N − Z = 126 − 82."], "44 neutrones más", { ph: "44" });
  O("a3", 1, "¿Cuál de estas parejas son isótopos?", ["¹²₆C y ¹⁴₆C", "¹⁴₆C y ¹⁴₇N", "¹²₆C y ¹²₅B", "¹⁶₈O y ¹⁶₇N"], 0, ["Isótopos: mismo Z (6), distinto A."]);
  X("a4", 1, "El núcleo de ⁴₂He tiene una masa de 4,0015 u. Calcula su defecto de masa" + CTN + ".", "Δm =", 2 * MP + 2 * MN - 4.0015, "u", ["Piezas: 2·1,00728 + 2·1,00867 = 4,0319 u.", "Δm = 4,0319 − 4,0015."], "Δm = 0,0304 u", { ph: "0,0304" });
  X("a5", 1, "Calcula en MeV la energía equivalente a un defecto de masa de 0,0304 u (1 u = 931,5 MeV).", "B =", 0.0304 * UM, "MeV", ["B = 0,0304·931,5."], "B = 28,3 MeV", { ph: "28,3" });
  X("a6", 1, "La energía de enlace del ⁴₂He es 28,3 MeV. Calcula la energía de enlace por nucleón.", "B/A =", 28.3 / 4, "MeV/nucleón", ["B/A = 28,3/4."], "B/A = 7,08 MeV/nucleón", { ph: "7,08" });
  X("a7", 1, "Expresa 8 MeV en julios (1 MeV = 1,6·10<sup>−13</sup> J).", "E =", 8 * MEV, "J", ["8·1,6·10⁻¹³."], "E = 1,28·10⁻¹² J", { ph: "1,28*10^-12" });
  X("a8", 1, "El ²²⁶₈₈Ra emite una partícula α. ¿Cuál es el número másico del núcleo hijo?", "A =", 222, "", ["α: A baja 4."], "A = 222 (radón-222)", { ph: "222" });
  X("a9", 1, "El ¹⁴₆C se desintegra por β⁻. ¿Cuál es el número atómico Z del núcleo hijo?", "Z =", 7, "", ["β⁻: Z sube 1; A igual."], "Z = 7 (nitrógeno-14)", { ph: "7" });
  X("a10", 1, "El periodo de semidesintegración del yodo-131 es 8,02 días. Calcula su constante de desintegración en días⁻¹.", "λ =", LN2 / 8.02, "d⁻¹", ["λ = ln 2/T½ = 0,693/8,02."], "λ = 0,0864 d⁻¹", { ph: "0,0864" });
  X("a11", 1, "Una muestra tiene 8·10<sup>12</sup> núcleos radiactivos. ¿Cuántos quedan tras 3 periodos de semidesintegración?", "N =", 8e12 / 8, "núcleos", ["Tras 3 periodos: N₀/2³ = N₀/8."], "N = 1·10¹² núcleos", { ph: "1*10^12" });
  X("a12", 1, "Una muestra tiene λ = 2·10<sup>−5</sup> s⁻¹ y 5·10<sup>9</sup> núcleos. Calcula su actividad.", "A =", 2e-5 * 5e9, "Bq", ["A = λ·N = 2·10⁻⁵·5·10⁹."], "A = 1·10⁵ Bq", { ph: "1*10^5" });
  X("a13", 1, "Un isótopo tiene λ = 0,0231 min⁻¹. Calcula su periodo de semidesintegración.", "T½ =", LN2 / 0.0231, "min", ["T½ = ln 2/λ = 0,693/0,0231."], "T½ = 30 min", { ph: "30" });
  O("a14", 1, "¿Cuál de estas radiaciones es la más penetrante?", ["rayos γ", "partículas α", "partículas β", "las tres igual"], 0, ["α: papel; β: aluminio; γ: plomo o hormigón."]);
  X("a15", 1, "Una reacción de fusión tiene un defecto de masa de 0,0188 u. Calcula la energía liberada en MeV.", "Q =", 0.0188 * UM, "MeV", ["Q = Δm·931,5 = 0,0188·931,5."], "Q = 17,5 MeV", { ph: "17,5" });
  V("v1", 1, "La masa de un núcleo estable es mayor que la suma de las masas de sus protones y neutrones por separado.", false, ["falso: es menor; el defecto de masa se libera como energía de enlace", "verdadero: se añade la energía de enlace", "verdadero: los nucleones se comprimen", "depende de los electrones"], 0, ["Δm = piezas − núcleo &gt; 0."]);
  V("v2", 1, "En una desintegración β⁻ el número másico del núcleo no cambia.", true, ["A se conserva: un neutrón se convierte en protón y el total de nucleones es el mismo", "A sube 1", "A baja 4", "A no se conserva en las desintegraciones"], 0, ["n → p + e⁻ + ν̄."]);

  // ---- nivel 2
  X("b1", 2, "El deuterón (²₁H) tiene una masa de 2,01355 u. Calcula su energía de enlace por nucleón" + CTN + ".", "B/A =", (MP + MN - 2.01355) * UM / 2, "MeV/nucleón", ["Δm = 1,00728 + 1,00867 − 2,01355 = 0,0024 u.", "B = 0,0024·931,5 = 2,24 MeV; B/A = 2,24/2."], "B/A ≈ 1,12 MeV/nucleón", { ph: "1,12", tol: 0.01 });
  X("b2", 2, "Calcula en julios la energía equivalente a 0,0304 u (1 u = 1,66·10<sup>−27</sup> kg, c = 3·10<sup>8</sup> m/s).", "E =", 0.0304 * UKG * CC * CC, "J", ["Δm = 0,0304·1,66·10⁻²⁷ = 5,05·10⁻²⁹ kg.", "E = Δm·c² = 5,05·10⁻²⁹·9·10¹⁶."], "E = 4,54·10⁻¹² J (≈ 28,4 MeV)", { ph: "4,54*10^-12", tol: 0.01 });
  M("b3", 2, "El ²²⁶₈₈Ra se desintegra por α. Escribe el núcleo hijo: indica su número másico y su número atómico.", [Nn("Número másico A =", 222, ""), Nn("Número atómico Z =", 86, "")], ["A: 226 − 4 = 222.", "Z: 88 − 2 = 86 (radón)."], "²²²₈₆Rn");
  M("b4", 2, "El ²²₁₁Na se desintegra por β⁺. Indica el número másico y atómico del núcleo hijo.", [Nn("Número másico A =", 22, ""), Nn("Número atómico Z =", 10, "")], ["β⁺: p → n; A igual y Z baja 1.", "Hijo: ²²₁₀Ne."], "²²₁₀Ne");
  X("b5", 2, "El ²³⁸₉₂U se transforma en ²⁰⁶₈₂Pb emitiendo 8 partículas α y varias β⁻. ¿Cuántas β⁻?", "n.º de β⁻ =", 6, "", ["8 α: Z = 92 − 16 = 76 y A = 238 − 32 = 206.", "Para llegar a Z = 82 hacen falta 82 − 76 = 6 β⁻."], "6 partículas β⁻", { ph: "6" });
  X("b6", 2, "El yodo-131 (T½ = 8,02 días) se usa en medicina. ¿Qué porcentaje de una dosis queda sin desintegrar a los 24 días?", "N/N₀ =", 100 * Math.pow(0.5, 24 / 8.02), "%", ["24/8,02 = 2,99 periodos.", "N/N₀ = (½)^2,99 = 0,1257."], "≈ 12,6 %", { ph: "12,6" });
  X("b7", 2, "El cobalto-60 tiene T½ = 5,27 años. ¿Cuánto tarda su actividad en reducirse a la décima parte?", "t =", 5.27 * Math.log(10) / LN2, "años", ["(½)^(t/T) = 0,1 ⇒ t = T·log₂10 = 5,27·3,32."], "t = 17,5 años", { ph: "17,5" });
  X("b8", 2, "Un trozo de madera conserva el 25 % del carbono-14 de un árbol vivo (T½ = 5730 años). ¿Qué antigüedad tiene?", "t =", 2 * 5730, "años", ["25 % = ¼ = (½)² ⇒ 2 periodos.", "t = 2·5730."], "t = 11 460 años", { ph: "11460" });
  X("b9", 2, "Una muestra conserva el 40 % del C-14 original (T½ = 5730 años). Calcula su antigüedad.", "t =", 5730 * Math.log(1 / 0.4) / LN2, "años", ["t = T½·log₂(1/0,4) = 5730·ln 2,5/ln 2.", "ln 2,5 = 0,916; ln 2 = 0,693 ⇒ 1,322 periodos."], "t ≈ 7570 años", { ph: "7570" });
  X("b10", 2, "Calcula la actividad de 1 g de radio-226 (T½ = 1600 años, masa molar 226 g/mol; N<sub>A</sub> = 6,02·10<sup>23</sup>)" + CTT + ".", "A =", NA / 226 * LN2 / (1600 * AN), "Bq", ["N = 6,02·10²³/226 = 2,66·10²¹ núcleos.", "λ = 0,693/(1600·3,15·10⁷) = 1,375·10⁻¹¹ s⁻¹.", "A = λ·N."], "A = 3,66·10¹⁰ Bq (≈ 1 curio)", { ph: "3,66*10^10" });
  X("b11", 2, "Calcula la vida media del cobalto-60 (T½ = 5,27 años).", "τ =", 5.27 / LN2, "años", ["τ = T½/ln 2 = 5,27/0,693."], "τ = 7,60 años", { ph: "7,60" });
  X("b12", 2, "Calcula la energía liberada en ²₁H + ³₁H → ⁴₂He + ¹₀n con masas atómicas 2,0141 u; 3,0160 u; 4,0026 u; 1,0087 u (1 u = 931,5 MeV).", "Q =", (2.0141 + 3.0160 - 4.0026 - 1.0087) * UM, "MeV", ["Reactivos: 5,0301 u. Productos: 5,0113 u.", "Δm = 0,0188 u; Q = 0,0188·931,5."], "Q = 17,5 MeV", { ph: "17,5" });
  X("b13", 2, "Si cada fisión libera 200 MeV, calcula la energía liberada al fisionarse 1 kg de ²³⁵U (N<sub>A</sub> = 6,02·10<sup>23</sup>, 1 MeV = 1,6·10<sup>−13</sup> J).", "E =", 1000 / 235 * NA * 200 * MEV, "J", ["N = 1000/235·6,02·10²³ = 2,56·10²⁴ núcleos.", "E = 2,56·10²⁴·200·1,6·10⁻¹³."], "E = 8,2·10¹³ J", { ph: "8,2*10^13" });
  O("b14", 2, "Comparando ⁵⁶₂₆Fe (B/A = 8,79 MeV) y ²³⁵₉₂U (B/A = 7,60 MeV), ¿cuál es más estable y por qué?", ["el hierro, porque tiene mayor energía de enlace por nucleón", "el uranio, porque tiene mayor energía de enlace total", "el uranio, porque tiene más nucleones", "ambos igual"], 0, ["La estabilidad la mide B/A."]);
  O("b15", 2, "Un isótopo tiene T½ = 10 años. Tras 20 años, ¿qué fracción queda?", ["25 %", "50 %", "0 %", "75 %"], 0, ["2 periodos: ¼."]);
  X("b16", 2, "La actividad de una muestra baja de 4000 Bq a 500 Bq en 9 días. Calcula su periodo de semidesintegración.", "T½ =", 3, "días", ["4000/500 = 8 = 2³ ⇒ 3 periodos.", "T½ = 9/3."], "T½ = 3 días", { ph: "3" });
  X("b17", 2, "Calcula el radio aproximado del núcleo de ²⁷₁₃Al con R = 1,2·A<sup>1/3</sup> fm.", "R =", 1.2 * 3, "fm", ["A^(1/3) = 27^(1/3) = 3.", "R = 1,2·3."], "R = 3,6 fm", { ph: "3,6" });
  V("v3", 2, "Si se duplica la cantidad de una muestra radiactiva, se duplica su periodo de semidesintegración.", false, ["falso: T½ solo depende del isótopo; se duplica la actividad", "verdadero: hay el doble de núcleos que desintegrar", "verdadero: la masa crítica lo exige", "falso: se reduce a la mitad"], 0, ["T½ = ln2/λ."]);
  V("v4", 2, "En una emisión γ el núcleo cambia de elemento químico.", false, ["falso: A y Z no cambian; solo baja la energía", "verdadero: Z baja 2", "verdadero: A baja 1", "falso: el núcleo desaparece"], 0, ["γ: ᴬ_Z X* → ᴬ_Z X + γ."]);
  V("v5", 2, "La fusión nuclear requiere temperaturas muy elevadas porque los núcleos, con carga positiva, se repelen.", true, ["para acercarlos a ≈ 1 fm hay que vencer la repulsión eléctrica", "porque la fuerza fuerte es repulsiva", "para que el deuterio sea radiactivo", "falso: ocurre a temperatura ambiente"], 0, ["Barrera de Coulomb."]);

  // ---- nivel 3
  X("c1", 3, "El núcleo de ²³⁵₉₂U tiene una masa de 234,9934 u. Calcula su energía de enlace por nucleón" + CTN + ".", "B/A =", (92 * MP + 143 * MN - 234.9934) * UM / 235, "MeV/nucleón", ["Δm = 92·1,00728 + 143·1,00867 − 234,9934 = 1,9162 u.", "B = 1,9162·931,5 = 1785 MeV; B/A = 1785/235."], "B/A = 7,60 MeV/nucleón", { ph: "7,60" });
  M("c2", 3, "El ²²⁶Ra (en reposo) se desintegra por α liberando Q = 4,84 MeV. Calcula la energía cinética de la α (reparto por conservación del momento, masas proporcionales a A) y su velocidad (1 u = 1,66·10<sup>−27</sup> kg, 1 MeV = 1,6·10<sup>−13</sup> J).", [Nn("Energía de la α =", 4.84 * 222 / 226, "MeV", { tol: 0.01 }), Nn("Velocidad de la α =", Math.sqrt(2 * 4.84 * 222 / 226 * MEV / (4 * UKG)), "m/s", { tol: 0.01, ph: "1,5*10^7" })], ["p_α = p_Rn ⇒ E ∝ 1/m: E_α = Q·222/226 = 4,76 MeV.", "E = 7,6·10⁻¹³ J; v = √(2E/m) con m = 4·1,66·10⁻²⁷ kg."], "E_α = 4,76 MeV; v ≈ 1,5·10⁷ m/s");
  X("c3", 3, "En un ser vivo la actividad del C-14 es 0,23 Bq por gramo de carbono. Un hueso con 5 g de carbono tiene una actividad de 0,35 Bq (T½ = 5730 años). Calcula su antigüedad.", "t =", 5730 * Math.log(5 * 0.23 / 0.35) / LN2, "años", ["A₀ = 5·0,23 = 1,15 Bq; A₀/A = 3,29.", "t = (5730/ln 2)·ln 3,29 = 8267·1,19."], "t ≈ 9830 años", { ph: "9830", tol: 0.01 });
  X("c4", 3, "Una muestra de carbono-14 tiene una actividad de 3·10<sup>3</sup> Bq. ¿Cuántos núcleos de C-14 contiene? (T½ = 5730 años; 1 año = 3,15·10<sup>7</sup> s)", "N =", 3e3 / (LN2 / (5730 * AN)), "núcleos", ["λ = 0,693/(5730·3,15·10⁷) = 3,84·10⁻¹² s⁻¹.", "N = A/λ = 3·10³/3,84·10⁻¹²."], "N = 7,8·10¹⁴ núcleos", { ph: "7,8*10^14" });
  X("c5", 3, "En el Sol, 4 ¹₁H → ⁴₂He + 2 e⁺ + 2 ν. Con masas atómicas (H: 1,0078 u; He: 4,0026 u) calcula la energía total liberada por cada núcleo de helio formado, incluida la aniquilación de los dos positrones con dos electrones (1 u = 931,5 MeV).", "Q =", (4 * 1.0078 - 4.0026) * UM, "MeV", ["Δm = 4·1,0078 − 4,0026 = 0,0286 u. Con masas ATÓMICAS esta resta ya incluye la aniquilación de los positrones: no hay que restar sus masas aparte.", "Q = 0,0286·931,5. (Sin contar la aniquilación saldría 4·m(H) − m(He) − 4·mₑ ≈ 24,6 MeV.)"], "Q ≈ 26,6 MeV", { ph: "26,6" });
  X("c6", 3, "El Sol radia una potencia de 3,8·10<sup>26</sup> W. ¿Cuánta masa convierte en energía cada segundo? (c = 3·10<sup>8</sup> m/s)", "Δm/t =", 3.8e26 / (CC * CC), "kg/s", ["P = Δm·c²/t ⇒ Δm/t = P/c² = 3,8·10²⁶/9·10¹⁶."], "Δm/t = 4,2·10⁹ kg/s", { ph: "4,2*10^9" });
  X("c7", 3, "Una central de 1000 MW de potencia térmica obtiene su energía de fisiones de 200 MeV cada una. ¿Cuántos gramos de ²³⁵U fisiona al día? (N<sub>A</sub> = 6,02·10<sup>23</sup>, 1 MeV = 1,6·10<sup>−13</sup> J)", "m =", 1e9 / (200 * MEV) * 86400 / NA * 235, "g", ["Fisiones/s = 10⁹/(200·1,6·10⁻¹³) = 3,1·10¹⁹.", "Al día: ×86 400 = 2,7·10²⁴ ⇒ 4,5 mol.", "m = 4,5·235 g."], "m ≈ 1,05·10³ g (≈ 1 kg/día)", { ph: "1,05*10^3" });
  M("c8", 3, "El ²³²₉₀Th se transforma en ²⁰⁸₈₂Pb mediante partículas α y β⁻. ¿Cuántas de cada tipo?", [Nn("Partículas α =", 6, ""), Nn("Partículas β⁻ =", 4, "")], ["α: (232 − 208)/4 = 6.", "Z tras 6α: 90 − 12 = 78; para llegar a 82: 4 β⁻."], "6 α y 4 β⁻");
  X("c9", 3, "¿Qué porcentaje de núcleos queda cuando ha transcurrido exactamente una vida media (t = τ)?", "N/N₀ =", 100 / Math.E, "%", ["N/N₀ = e^(−λτ) = e⁻¹ = 0,368."], "N/N₀ = 36,8 %", { ph: "36,8" });
  X("c10", 3, "El yodo-131 (T½ = 8,02 días) se desea reducir a una milésima de su actividad inicial. ¿Cuántos días hay que esperar?", "t =", 8.02 * Math.log(1000) / LN2, "días", ["(½)^(t/T) = 10⁻³ ⇒ t = T·log₂1000 = 8,02·9,97."], "t = 79,9 días (≈ 10 periodos)", { ph: "80" });
  X("c11", 3, "Calcula la energía liberada en la desintegración β⁻ del ¹⁴₆C con masas atómicas: C-14 = 14,003242 u; N-14 = 14,003074 u (1 u = 931,5 MeV).", "Q =", (14.003242 - 14.003074) * UM, "MeV", ["Con masas atómicas el electrón emitido ya está contado.", "Δm = 0,000168 u; Q = 0,000168·931,5."], "Q = 0,156 MeV", { ph: "0,156", tol: 0.01 });
  X("c12", 3, "En ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n las masas atómicas son: 235,0439; 1,0087; 140,9144; 91,9262 (u). Calcula la energía liberada por fisión (1 u = 931,5 MeV).", "Q =", (235.0439 + 1.0087 - 140.9144 - 91.9262 - 3 * 1.0087) * UM, "MeV", ["Reactivos: 236,0526 u. Productos: 140,9144 + 91,9262 + 3,0261 = 235,8667 u.", "Δm = 0,1859 u; Q = 0,1859·931,5."], "Q = 173 MeV", { ph: "173" });
  X("c13", 3, "Con Q = 173 MeV por fisión, calcula la energía de la fisión de 1 g de ²³⁵U (N<sub>A</sub> = 6,02·10<sup>23</sup>, 1 MeV = 1,6·10<sup>−13</sup> J).", "E =", NA / 235 * 173.17 * MEV, "J", ["N = 6,02·10²³/235 = 2,56·10²¹.", "E = 2,56·10²¹·173·1,6·10⁻¹³."], "E ≈ 7,1·10¹⁰ J", { ph: "7,1*10^10", tol: 0.01 });
  X("c14", 3, "Calcula en MeV la energía en reposo del electrón (m<sub>e</sub> = 9,1·10<sup>−31</sup> kg; c = 3·10<sup>8</sup> m/s; 1 MeV = 1,6·10<sup>−13</sup> J): es la de cada fotón γ de la aniquilación electrón-positrón.", "E =", 9.1e-31 * CC * CC / MEV, "MeV", ["E = m·c² = 9,1·10⁻³¹·9·10¹⁶ = 8,19·10⁻¹⁴ J.", "En MeV: 8,19·10⁻¹⁴/1,6·10⁻¹³."], "E = 0,512 MeV", { ph: "0,512" });
  X("c15", 3, "El plutonio-239 (T½ = 24 000 años) de un residuo se almacena durante 100 000 años. ¿Qué porcentaje queda?", "N/N₀ =", 100 * Math.pow(0.5, 100000 / 24000), "%", ["100 000/24 000 = 4,17 periodos.", "(½)^4,17 = 0,0556."], "≈ 5,6 %", { ph: "5,6" });
  X("c16", 3, "Calcula la fuerza eléctrica de repulsión entre dos protones separados 1 fm (k = 9·10<sup>9</sup> N·m²/C²; e = 1,6·10<sup>−19</sup> C).", "F =", 9e9 * 1.6e-19 * 1.6e-19 / 1e-30, "N", ["F = k·e²/r² = 9·10⁹·(1,6·10⁻¹⁹)²/(10⁻¹⁵)²."], "F = 230 N", { ph: "230" });

  R("r1", "Razona por qué la masa de un núcleo es menor que la suma de las masas de sus protones y neutrones por separado, y qué relación tiene esa diferencia con la estabilidad del núcleo.",
    [{ t: "Define el defecto de masa: Δm = Z·mₚ + N·mₙ − m(núcleo) > 0", p: 0.25 }, { t: "Esa masa se libera como energía al formarse el núcleo: E = Δm·c² (energía de enlace)", p: 0.25 }, { t: "Para separar el núcleo en sus nucleones hay que aportar esa energía", p: 0.25 }, { t: "La estabilidad se mide con B/A: a mayor B/A, más estable (máximo en el hierro)", p: 0.25 }],
    ["Define Δm.", "Relaciónalo con E = Δm·c².", "Llega a B/A."], "El núcleo pesa menos que sus partes porque, al formarse, una parte de la masa se libera como energía de enlace (<i>B</i> = Δ<i>m</i>·<i>c</i>²). Para deshacerlo habría que devolverle esa energía. Cuanto mayor es <i>B</i>/<i>A</i>, más ligado y estable está el núcleo; el máximo (≈ 8,8 MeV por nucleón) está en la zona del hierro.");
  R("r2", "Razona, con ayuda de la curva de energía de enlace por nucleón, por qué tanto la fisión de núcleos pesados como la fusión de núcleos ligeros liberan energía.",
    [{ t: "Describe la curva B/A: sube hasta el hierro (≈ 8,8 MeV) y baja después", p: 0.25 }, { t: "Fusión: núcleos ligeros (B/A bajo) se unen en uno con mayor B/A", p: 0.25 }, { t: "Fisión: un núcleo pesado se parte en dos medianos con mayor B/A", p: 0.25 }, { t: "En ambos casos los productos están más ligados y se libera la diferencia (Δm·c²)", p: 0.25 }],
    ["Describe la curva.", "Fusión: a la izquierda.", "Fisión: a la derecha."], "La curva <i>B</i>/<i>A</i> crece hasta el hierro y luego decrece. Un proceso que acerque los núcleos a la cima aumenta <i>B</i>/<i>A</i>: la fusión (a la izquierda) y la fisión (a la derecha). Como los productos están más ligados, su masa total es menor y la diferencia aparece como energía (<i>Q</i> = Δ<i>m</i>·<i>c</i>²).");
  R("r3", "Una muestra radiactiva tiene un periodo de semidesintegración de 10 años. Razona qué significa, si depende de la cantidad de muestra y qué fracción habrá tras 30 años.",
    [{ t: "T½ es el tiempo para que la muestra se reduzca a la mitad", p: 0.25 }, { t: "No depende de la cantidad ni de T o P: es una propiedad del isótopo (probabilidad por núcleo, λ)", p: 0.25 }, { t: "30 años = 3 periodos: N = N₀/2³", p: 0.25 }, { t: "Queda 1/8 = 12,5 % (y la desintegración de cada núcleo es aleatoria)", p: 0.25 }],
    ["Define T½.", "Independencia de la cantidad.", "n = 3."], "T½ es el tiempo en que el número de núcleos se reduce a la mitad. Depende solo del isótopo (de λ = ln2/T½), no de la cantidad. Tras 30 años han pasado tres periodos: <i>N</i> = <i>N</i><sub>0</sub>/8, un 12,5 %. Cada núcleo se desintegra al azar; la ley exponencial describe el promedio.");
  R("r4", "Compara las radiaciones α, β y γ: qué son, cómo cambia el núcleo (A y Z) y cuál penetra más. Escribe como ejemplo la desintegración α del ²³⁸U.",
    [{ t: "α: núcleo de He (A−4, Z−2); β⁻: electrón (Z+1), β⁺: positrón (Z−1); γ: fotón (sin cambio)", p: 0.25 }, { t: "Penetración: α &lt; β &lt; γ (papel, aluminio, plomo/hormigón)", p: 0.25 }, { t: "Se conservan A y Z (carga) en cada desintegración", p: 0.25 }, { t: "²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He", p: 0.25 }],
    ["Tipo, cambio y penetración.", "Escribe y ajusta la ecuación."], "α es un núcleo de helio (A baja 4 y Z baja 2); β⁻ es un electrón (Z sube 1, A igual); β⁺, un positrón (Z baja 1); γ, un fotón que no cambia A ni Z. Penetra más la γ. Ejemplo: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He (238 = 234 + 4; 92 = 90 + 2).");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Física nuclear: las fórmulas", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Número de neutrones", "N = A − Z"], ["Defecto de masa", "Δm = Z·mₚ + N·mₙ − m(núcleo)"], ["Energía de enlace", "B = Δm·c² ; B (MeV) = Δm (u)·931,5"],
        ["Estabilidad", "B/A (máximo ≈ 8,8 MeV, hierro)"], ["Ley de desintegración", "N = N₀e^(−λt) = N₀/2^(t/T½)"], ["Periodo y vida media", "T½ = ln2/λ ; τ = 1/λ = 1,44·T½"],
        ["Actividad", "A = λ·N = A₀e^(−λt) (Bq)"], ["Datación", "t = (T½/ln2)·ln(N₀/N)"], ["Reacción nuclear", "Q = Δm·931,5 MeV (Δm = reactivos − productos)"]
      ] } },
    { titulo: "Desintegraciones", ancha: true,
      tabla: { cab: ["Tipo", "Emite", "Cambio"], filas: [["α", "⁴₂He", "A − 4, Z − 2"], ["β⁻", "e⁻ + ν̄", "Z + 1"], ["β⁺", "e⁺ + ν", "Z − 1"], ["γ", "fotón", "ninguno"]] } },
    { titulo: "Ajustar una ecuación nuclear",
      pasos: ["Escribe padre, partícula emitida y hijo (ᴬ_Z X).", "Suma A arriba: debe valer lo mismo a ambos lados.", "Suma Z abajo (carga): igual a ambos lados.", "Despeja A y Z del hijo.", "Identifica el elemento por su Z.", "Comprueba que has respetado la partícula."],
      nota: "β⁻: e⁻ tiene Z = −1; β⁺: e⁺ tiene Z = +1." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "Δm = núcleo − piezas", bien: "Δm = piezas − núcleo (positivo)", por: "El defecto es positivo." },
        { mal: "Estabilidad por B total", bien: "Estabilidad por B/A", por: "Hay que comparar por nucleón." },
        { mal: "En β⁻, Z baja", bien: "En β⁻, Z sube 1", por: "n → p + e⁻." },
        { mal: "λ en s⁻¹ y t en años", bien: "Misma unidad de tiempo", por: "λ·t sin unidades." },
        { mal: "Más muestra, más T½", bien: "T½ no depende de la cantidad", por: "Solo cambia la actividad." },
        { mal: "τ = T½", bien: "τ = 1,44·T½", por: "En τ queda el 37 %, no el 50 %." }
      ] }
  ];

  var nuevas = B.parte.fis10a.nuevas;
  nuevas.push({ h: "12. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar quién descubrió qué, qué distingue la fisión de la fusión y el método de una datación con carbono-14.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t10", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis10a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
