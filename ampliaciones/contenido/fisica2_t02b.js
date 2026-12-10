/* ============================================================
   Física II · ampliaciones · Tema 2 (parte B): Campo eléctrico
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes (las de los exámenes de Madrid): k = 9·10⁹ N·m²/C²; e = 1,6·10⁻¹⁹ C; mₑ = 9,1·10⁻³¹ kg; mₚ = 1,67·10⁻²⁷ kg;
   ε₀ = 8,85·10⁻¹² C²/(N·m²); G = 6,67·10⁻¹¹; g = 9,8 m/s².
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t2.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo;
  function w(n, ref) { return H.w(n, ref && "fisica2/t2/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "La ley de Coulomb <b>F = kq₁q₂/r²</b> repele si las cargas tienen el mismo signo y atrae si son opuestas; el campo <b>E = kQ/r²</b> sale de las cargas + y entra en las −, y con varias cargas se <b>suman vectores</b>.",
    "<b>V = kQ/r</b> y <b>Ep = qV</b> llevan el signo de las cargas; el trabajo del campo es <b>W = q(V<sub>A</sub> − V<sub>B</sub>)</b>, nulo sobre una equipotencial. Las cargas + van a V menor y las − a V mayor.",
    "Gauss: <b>Φ = Q<sub>enc</sub>/ε₀</b>. Un conductor en equilibrio tiene E = 0 dentro, V constante y toda la carga en la superficie; fuera se comporta como una carga puntual.",
    "Una carga acelerada por una ddp gana <b>Ec = |q|ΔV</b>; en un campo uniforme describe una <b>parábola</b> con a = qE/m. Frente a la gravedad: mismo esquema, pero con dos signos y k ≫ G."
  ];

  // ---------------------------------------------------------------- ficha de un vistazo
  var vistazo = {
    titulo: "Campo eléctrico",
    autores: [
      { n: "Qué estudia", f: "la interacción entre cargas: campo, potencial y movimiento", l: "q (C) · E (N/C = V/m) · V (V) · Ep, W (J) · Φ (N·m²/C)" },
      { n: "Coulomb", f: "1785", l: "ley de fuerza entre cargas (balanza de torsión)" },
      { n: "Faraday", f: "1836", l: "jaula de Faraday: el campo no entra en un conductor hueco" },
      { n: "Thomson", f: "1897", l: "relación carga/masa del electrón desviándolo en campos" },
      { n: "Millikan", f: "1909–1913", l: "la carga está cuantizada: q = n·e" }
    ],
    obras: ["k = 9·10⁹ N·m²/C²", "e = 1,6·10⁻¹⁹ C", "mₑ = 9,1·10⁻³¹ kg", "ε₀ = 8,85·10⁻¹² C²/(N·m²)"],
    bloques: [
      { t: "Carga y ley de Coulomb", frases: ["<b>F = kq₁q₂/r²</b>: repele si mismo signo, atrae si distinto.", "La carga se conserva y está cuantizada (q = n·e).", "Con varias cargas: superposición de fuerzas (vectores)."],
        tabla: { cab: ["Gravitatorio (T1)", "Eléctrico (T2)"], filas: [["masa (siempre +)", "carga (+ o −)"], ["solo atrae", "atrae o repele"], ["G = 6,67·10⁻¹¹", "k = 9·10⁹"]] } },
      { t: "Campo eléctrico", frases: ["<b>E = F/q = kQ/r²</b>: sale de + y entra en −.", "Fuerza sobre q: <b>F = qE</b> (opuesta a E si q &lt; 0).", "Varias cargas: suma de <b>vectores</b>; punto neutro con E = 0."] },
      { t: "Potencial y energía", frases: ["<b>V = kQ/r</b> y <b>Ep = qV</b>, con el signo de las cargas.", "Varias cargas: V se suma como <b>escalar</b>.", "<b>W</b><sub>campo</sub> = q(V<sub>A</sub> − V<sub>B</sub>) = −ΔEp; sobre equipotencial, 0."],
        tabla: { cab: ["Carga", "Va espontáneamente a…"], filas: [["q &gt; 0", "V menor (a favor de E)"], ["q &lt; 0", "V mayor (contra E)"]] } },
      { t: "Líneas y equipotenciales", frases: ["Las líneas salen de + y llegan a −; nunca se cortan.", "Las equipotenciales son perpendiculares a las líneas.", "Campo uniforme: E = ΔV/d, de la placa + a la −."] },
      { t: "Teorema de Gauss", frases: ["<b>Φ = Q<sub>enc</sub>/ε₀</b> para una superficie cerrada.", "Conductor en equilibrio: E = 0 dentro; carga en la superficie.", "Fuera de una esfera, E = kQ/r² (como una carga puntual)."],
        tabla: { cab: ["Esfera conductora", "E y V"], filas: [["r &lt; R", "E = 0; V = kQ/R"], ["r = R", "E = kQ/R²"], ["r &gt; R", "E = kQ/r²; V = kQ/r"]] } },
      { t: "Movimiento de cargas", frases: ["Acelerada por ΔV: <b>Ec = |q|ΔV</b>; v = √(2|q|ΔV/m).", "1 eV = 1,6·10⁻¹⁹ J.", "En campo uniforme: a = qE/m y trayectoria parabólica."] }
    ],
    resumen: [
      "Misma estructura que la gravedad, pero con <b>dos signos</b>: hay repulsión y V, Ep pueden ser + o −.",
      "E es un <b>vector</b> (se suma por componentes); V y Ep son <b>escalares</b> (se suman con su signo).",
      "<b>E = 0 no implica V = 0</b> (punto neutro) ni V = 0 implica E = 0 (plano medio de un dipolo).",
      "Dentro de un conductor, E = 0 y V es constante; el peso de una partícula atómica es despreciable."
    ],
    conecta: [
      { con: "Tema 1 (campo gravitatorio):", rel: "calco de fórmulas con k en lugar de G y signos de carga." },
      { con: "Tema 3 (campo magnético):", rel: "fuerza de Lorentz F = q(E + v×B) y la partícula en E y B." },
      { con: "Mates II (vectores y integrales):", rel: "superposición por componentes y flujo como integral." },
      { con: "FyQ I (trabajo y energía):", rel: "teorema trabajo–energía cinética, conservación de Em." }
    ],
    claves: [
      ["Carga elemental", "e = 1,6·10⁻¹⁹ C; toda carga es múltiplo entero de e"],
      ["Ley de Coulomb", "fuerza entre cargas puntuales, ∝ q₁q₂/r²"],
      ["Intensidad de campo", "fuerza por unidad de carga positiva: E = F/q (N/C)"],
      ["Principio de superposición", "el campo total es la suma vectorial de los de cada carga"],
      ["Potencial eléctrico", "energía potencial por unidad de carga: V = kQ/r (V)"],
      ["Superficie equipotencial", "puntos con igual V; perpendicular a las líneas de campo"],
      ["Diferencia de potencial", "ΔV = V_A − V_B; el campo trabaja q(V_A − V_B)"],
      ["Flujo y teorema de Gauss", "Φ = Q_enc/ε₀ por cualquier superficie cerrada"],
      ["Electronvoltio", "energía de un electrón al pasar 1 V: 1,6·10⁻¹⁹ J"],
      ["Jaula de Faraday", "cavidad metálica en cuyo interior E = 0"]
    ],
    cita: { txt: "El campo y el potencial no se anulan a la vez: E = 0 no es V = 0.", autor: "Dato para recordar", obra: "dipolo: V = 0 y E ≠ 0; punto neutro: E = 0 y V ≠ 0" }
  };

  // ---------------------------------------------------------------- datos de actividades
  var datos = {
    quiz1: { titulo: "Test: campo eléctrico", preguntas: [
      { q: "Si se duplica la distancia a una carga puntual, el campo eléctrico…", op: ["se reduce a la cuarta parte", "se reduce a la mitad", "no cambia", "se duplica"], ok: 0, porque: "E = kQ/r²: al duplicar r, E se divide por 2² = 4." },
      { q: "Una carga negativa crea un campo que…", op: ["apunta hacia ella", "se aleja de ella", "es circular", "es nulo"], ok: 0, porque: "El campo apunta hacia donde iría una carga de prueba positiva: atraída por la negativa." },
      { q: "Un electrón se abandona en reposo en un campo uniforme. Se mueve…", op: ["en sentido contrario a las líneas de campo", "a favor de las líneas de campo", "perpendicular al campo", "no se mueve"], ok: 0, porque: "F = qE con q < 0: la fuerza es opuesta a E." },
      { q: "Entre dos cargas de igual valor y signo opuesto, el campo en el punto medio…", op: ["no es nulo: es doble del de cada una", "es nulo", "es el de una sola carga", "depende de la masa"], ok: 0, porque: "Ambos campos apuntan de la + a la − y se suman." },
      { q: "El potencial en el punto medio entre dos cargas +q y −q es…", op: ["cero", "2kq/r", "−2kq/r", "kq/r"], ok: 0, porque: "V = kq/r − kq/r = 0 (escalares con signo)." },
      { q: "El trabajo del campo al mover una carga por una superficie equipotencial es…", op: ["cero", "positivo", "negativo", "depende del camino"], ok: 0, porque: "W = q(V_A − V_B) = 0 porque V es constante." },
      { q: "En el interior de un conductor cargado en equilibrio, el campo vale…", op: ["cero", "kQ/R²", "kQ/r²", "σ/ε₀"], ok: 0, porque: "Si no fuera cero, las cargas libres se moverían y no habría equilibrio." },
      { q: "Una carga positiva se mueve espontáneamente hacia…", op: ["potenciales menores", "potenciales mayores", "la superficie equipotencial más cercana", "las cargas positivas"], ok: 0, porque: "Es la dirección de E y de menor Ep = qV." }
    ] },
    quiz2: { titulo: "Test: potencial, Gauss y movimiento de cargas", preguntas: [
      { q: "La energía potencial de dos cargas del mismo signo es…", op: ["positiva", "negativa", "nula", "depende de las masas"], ok: 0, porque: "Ep = kq₁q₂/r > 0 si q₁q₂ > 0: hay que gastar energía para acercarlas." },
      { q: "Un protón y una partícula de carga 2e se aceleran desde el reposo con la misma ddp. Ganan…", op: ["más energía la de carga 2e (el doble)", "la misma energía", "más energía el protón", "más velocidad la de 2e"], ok: 0, porque: "Ec = |q|ΔV: depende de la carga, no de la masa." },
      { q: "El campo entre dos placas paralelas separadas d con ddp ΔV vale…", op: ["ΔV/d", "ΔV·d", "d/ΔV", "ΔV/d²"], ok: 0, porque: "En un campo uniforme, E = |ΔV|/d (V/m = N/C)." },
      { q: "El flujo de E a través de una superficie cerrada que encierra +4 µC es…", op: ["4·10⁻⁶/ε₀, sea cual sea la forma de la superficie", "cero", "kQ/r²", "depende del tamaño de la superficie"], ok: 0, porque: "Gauss: Φ = Q_enc/ε₀." },
      { q: "En el tiro horizontal de un electrón entre placas, su trayectoria es…", op: ["una parábola", "una recta", "una circunferencia", "una hipérbola"], ok: 0, porque: "x uniforme e y con aceleración constante da y ∝ x²." },
      { q: "Un electronvoltio equivale a…", op: ["1,6·10⁻¹⁹ J", "1,6·10⁻¹⁹ V", "9,1·10⁻³¹ J", "1 J/C"], ok: 0, porque: "1 eV = e·(1 V) = 1,6·10⁻¹⁹ J." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«Campo de +5 µC y −3 µC en un punto: E = 1 800 + 1 080 = 2 880 N/C» (sin tener en cuenta el ángulo).", op: ["Los campos son vectores: hay que sumar componentes", "Falta multiplicar por k", "Debe restarse siempre", "No hay error"], ok: 0, porque: "Solo se suman módulos si los vectores son paralelos y del mismo sentido." },
      { q: "«V = kq₁/r₁ + kq₂/r₂ con q₂ = −3 µC: V = 9·10⁹·(5 + 3)·10⁻⁶/5».", op: ["Hay que usar el signo de q₂: (5 − 3)", "Hay que elevar r al cuadrado", "V es un vector", "No hay error"], ok: 0, porque: "En V y Ep, las cargas van con su signo: V = 9·10⁹·(5 − 3)·10⁻⁶/5 = 3 600 V." },
      { q: "«La fuerza de Coulomb es F = k·q₁q₂/r, porque el campo es kq/r».", op: ["Va dividida por r², no por r", "Falta una constante", "Es correcta", "Debe ir multiplicada por r"], ok: 0, porque: "La ley de Coulomb es F = kq₁q₂/r²; el potencial es el que lleva 1/r." },
      { q: "«Un electrón en un campo hacia la derecha se acelera hacia la derecha».", op: ["Se acelera hacia la izquierda: q < 0", "Es correcto", "No se acelera", "Gira alrededor del campo"], ok: 0, porque: "F = qE: con q negativa, F y E son opuestos." },
      { q: "«El trabajo del campo vale W = q(V_B − V_A)».", op: ["Es W = q(V_A − V_B) = −ΔEp", "Es correcto", "Es q·ΔV sin signo", "Es q/ΔV"], ok: 0, porque: "El campo trabaja con W = −ΔEp = q(V_inicial − V_final)." },
      { q: "«En el punto neutro entre una carga +4 µC y una −1 µC, a 0,3 m de cada una, E = 0».", op: ["Entre cargas opuestas los campos se suman: no hay punto neutro ahí", "Es correcto", "Falta la constante k", "Debe valer V = 0"], ok: 0, porque: "El campo apunta de + a − entre las dos: ambos vectores van en el mismo sentido." },
      { q: "«Con 30 cm de separación entre placas: r = 30 → E = ΔV/r con r = 30».", op: ["Hay que pasar a metros: 0,30 m", "Falta elevar al cuadrado", "Se divide por ΔV", "No hay error"], ok: 0, porque: "Siempre en el SI: 30 cm = 0,30 m; µC = 10⁻⁶ C." }
    ] },
    tj1: { titulo: "Tarjetas: campo eléctrico", cartas: [
      { a: "Ley de Coulomb", b: "F = kq₁q₂/r² (k = 9·10⁹); repele si q₁q₂ > 0" },
      { a: "Campo de una carga puntual", b: "E = kQ/r² (sale de + y entra en −)" },
      { a: "Fuerza sobre una carga en un campo", b: "F = qE (opuesta a E si q < 0)" },
      { a: "Potencial y energía potencial", b: "V = kQ/r; Ep = qV = kQq/r (con signos)" },
      { a: "Trabajo del campo entre A y B", b: "W = q(V_A − V_B) = −ΔEp" },
      { a: "Campo uniforme entre placas", b: "E = ΔV/d (V/m = N/C)" },
      { a: "Teorema de Gauss", b: "Φ = ∮E·dS = Q_enc/ε₀" },
      { a: "Esfera conductora", b: "E = 0 dentro; V = kQ/R constante; fuera E = kQ/r²" },
      { a: "Carga acelerada por ΔV", b: "Ec = |q|ΔV → v = √(2|q|ΔV/m)" },
      { a: "Carga en campo uniforme", b: "a = qE/m; parábola en el tiro horizontal" },
      { a: "Electronvoltio", b: "1 eV = 1,6·10⁻¹⁹ J" },
      { a: "Punto neutro", b: "E = 0; entre cargas iguales, fuera si son opuestas (lado de la menor)" }
    ] },
    emp1: { titulo: "Magnitud y unidad", consigna: "Une cada magnitud con su unidad en el SI.", pares: [
      ["Intensidad de campo E", "N/C = V/m"],
      ["Potencial V", "V = J/C"],
      ["Carga q", "C (culombio)"],
      ["Energía potencial Ep", "J (julio)"],
      ["Constante k", "N·m²/C²"],
      ["Flujo Φ", "N·m²/C"]
    ] },
    cla1: { titulo: "Escalar o vectorial", consigna: "Clasifica cada magnitud.", categorias: ["Vectorial", "Escalar"], items: [
      { t: "Campo eléctrico E", c: 0 }, { t: "Fuerza eléctrica", c: 0 }, { t: "Desplazamiento de la carga", c: 0 },
      { t: "Potencial V", c: 1 }, { t: "Energía potencial", c: 1 }, { t: "Flujo Φ", c: 1 }
    ] },
    cla2: { titulo: "¿Gravitatorio, eléctrico o ambos?", consigna: "Clasifica cada afirmación.", categorias: ["Solo gravitatorio", "Solo eléctrico", "Ambos"], items: [
      { t: "La fuerza solo puede ser atractiva", c: 0 }, { t: "Existe una jaula que blinda el campo", c: 1 },
      { t: "La fuerza es conservativa y central", c: 2 }, { t: "El campo disminuye como 1/r²", c: 2 },
      { t: "Las líneas de campo pueden salir de la fuente", c: 1 }, { t: "La aceleración no depende de la masa de la partícula", c: 0 }
    ] },
    orden1: { titulo: "Problema de dos cargas: los pasos", consigna: "Ordena el método para calcular el campo y el potencial en un punto.", items: [
      { t: "Dibuja las cargas con su signo y el punto P; calcula r₁ y r₂." },
      { t: "Calcula los módulos E₁ = k|q₁|/r₁² y E₂ = k|q₂|/r₂²." },
      { t: "Dibuja cada E: sale de las + y entra en las −." },
      { t: "Descompón en componentes y suma: E = E₁ + E₂." },
      { t: "Calcula V = kq₁/r₁ + kq₂/r₂ con los signos de las cargas." },
      { t: "Da el resultado con unidades e interpreta el signo." }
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
  var K9 = " (k = 9·10<sup>9</sup> N·m²/C²)";
  var CE = " (e = 1,6·10<sup>−19</sup> C; m<sub>e</sub> = 9,1·10<sup>−31</sup> kg)";

  // ---- nivel 1
  X("a1", 1, "Calcula la fuerza entre dos cargas puntuales q<sub>1</sub> = +3 µC y q<sub>2</sub> = −5 µC separadas 0,3 m. ¿Es atractiva o repulsiva?" + K9, "F =", 1.5, "N", ["F = k|q₁q₂|/r².", "= 9·10⁹·3·10⁻⁶·5·10⁻⁶/0,3² = 0,135/0,09."], "F = 1,5 N, atractiva (signos opuestos)", { ph: "1,5" });
  X("a2", 1, "Calcula el campo eléctrico creado por una carga de +2 nC a 0,1 m." + K9, "E =", 1800, "N/C", ["E = kQ/r² = 9·10⁹·2·10⁻⁹/0,1²."], "E = 1,8·10³ N/C, alejándose de la carga", { ph: "1,8*10^3" });
  X("a3", 1, "Calcula el módulo de la fuerza que actúa sobre un electrón situado en un campo eléctrico de 5 000 N/C." + CE, "F =", 8e-16, "N", ["F = |q|E = 1,6·10⁻¹⁹·5 000."], "F = 8·10⁻¹⁶ N (sentido contrario al campo)", { ph: "8*10^-16" });
  X("a4", 1, "Calcula el potencial eléctrico creado por una carga de −6 nC a 0,3 m." + K9, "V =", -180, "V", ["V = kQ/r con Q negativa: 9·10⁹·(−6·10⁻⁹)/0,3."], "V = −180 V", { ph: "-180" });
  X("a5", 1, "Calcula la energía potencial electrostática de dos cargas de +4 µC y +1 µC separadas 0,2 m." + K9, "E<sub>p</sub> =", 0.18, "J", ["Ep = kq₁q₂/r = 9·10⁹·4·10⁻⁶·10⁻⁶/0,2."], "Ep = 0,18 J (positiva: se repelen)", { ph: "0,18" });
  X("a6", 1, "Entre dos placas paralelas separadas 1,5 cm hay una diferencia de potencial de 300 V. Calcula el campo eléctrico (uniforme) entre ellas.", "E =", 20000, "V/m", ["E = ΔV/d = 300/0,015 (¡en metros!)."], "E = 2·10⁴ V/m = 2·10⁴ N/C", { ph: "2*10^4" });
  X("a7", 1, "Una carga de +3 µC se mueve del punto A (V<sub>A</sub> = 200 V) al punto B (V<sub>B</sub> = 50 V). Calcula el trabajo que realiza el campo.", "W =", 4.5e-4, "J", ["W = q(V_A − V_B) = 3·10⁻⁶·(200 − 50)."], "W = 4,5·10⁻⁴ J (positivo: la carga + baja de potencial)", { ph: "4,5*10^-4" });
  X("a8", 1, "Un protón se acelera desde el reposo con una diferencia de potencial de 1 000 V. ¿Qué energía cinética adquiere? (e = 1,6·10<sup>−19</sup> C)", "E<sub>c</sub> =", 1.6e-16, "J", ["Ec = qΔV = 1,6·10⁻¹⁹·1 000.", "= 1 000 eV."], "Ec = 1,6·10⁻¹⁶ J (= 1 keV)", { ph: "1,6*10^-16" });
  X("a9", 1, "Un electrón parte del reposo y se acelera con 100 V. Calcula su velocidad final." + CE, "v =", 5.93e6, "m/s", ["½mv² = eΔV ⇒ v = √(2eΔV/m).", "= √(2·1,6·10⁻¹⁹·100/9,1·10⁻³¹)."], "v = 5,93·10⁶ m/s", { ph: "5,93*10^6" });
  X("a10", 1, "¿A qué distancia deben estar dos cargas de +1 µC para que se repelan con una fuerza de 0,9 N?" + K9, "r =", 0.1, "m", ["r² = kq²/F = 9·10⁹·10⁻¹²/0,9 = 10⁻².", "r = 0,1 m."], "r = 0,1 m", { ph: "0,1" });
  X("a11", 1, "Una esfera conductora de radio 0,1 m tiene una carga de +2 µC. Calcula el campo eléctrico en un punto de su superficie." + K9, "E =", 1.8e6, "N/C", ["Fuera (y en la superficie) E = kQ/R² = 9·10⁹·2·10⁻⁶/0,1²."], "E = 1,8·10⁶ N/C, perpendicular a la superficie", { ph: "1,8*10^6" });
  X("a12", 1, "¿Cuántos electrones en exceso hay en un cuerpo con una carga de −1 µC? (e = 1,6·10<sup>−19</sup> C)", "n =", 6.25e12, "electrones", ["n = |q|/e = 10⁻⁶/1,6·10⁻¹⁹."], "n = 6,25·10¹² electrones", { ph: "6,25*10^12" });
  O("b1", 1, "Si la distancia a una carga puntual se triplica, el campo eléctrico…", ["se reduce a la novena parte", "se reduce a la tercera parte", "se triplica", "no cambia"], 0, ["E = kQ/r² ∝ 1/r²: 1/3² = 1/9."]);
  O("b2", 1, "Las líneas de campo de una carga puntual negativa son…", ["radiales y entrantes", "radiales y salientes", "circunferencias", "paralelas"], 0, ["Salen de las + y entran en las −."]);
  O("b3", 1, "La unidad N/C del campo eléctrico es equivalente a…", ["V/m", "J/C", "C/m", "V·m"], 0, ["V = J/C y J = N·m ⇒ V/m = N·m/(C·m) = N/C."]);
  O("b4", 1, "Dos cargas del mismo signo tienen una energía potencial…", ["positiva", "negativa", "nula", "igual a la cinética"], 0, ["Ep = kq₁q₂/r &gt; 0 si q₁q₂ &gt; 0."]);
  V("v1", 1, "El campo eléctrico dentro de un conductor cargado en equilibrio es nulo.", true, ["si no, las cargas libres seguirían moviéndose", "porque no hay carga en el conductor", "solo si el conductor es esférico", "solo si está a tierra"], 0, ["Equilibrio electrostático ⇒ E = 0 en el interior."]);
  V("v2", 1, "Dos líneas de campo eléctrico pueden cortarse en un punto neutro.", false, ["en cada punto E tiene una única dirección, y en el punto neutro no hay línea", "porque las líneas son rectas", "porque las cargas se repelen", "solo en campos uniformes"], 0, ["Si se cortaran, E tendría dos direcciones en ese punto."]);
  V("v3", 1, "Una carga negativa abandonada en reposo se mueve hacia potenciales menores.", false, ["se mueve hacia potenciales mayores, donde su Ep = qV es menor", "la fuerza va en el sentido del campo", "no se mueve", "depende de su masa"], 0, ["F = qE con q &lt; 0 va contra E, hacia mayor V."]);
  V("v4", 1, "Si una de dos cargas que interactúan se duplica, la fuerza entre ellas se duplica.", true, ["F = kq₁q₂/r² es proporcional a cada carga", "F es proporcional al cuadrado de la carga", "F no cambia", "F se reduce a la mitad"], 0, ["F ∝ q₁q₂."]);

  // ---- nivel 2
  X("m1", 2, "Dos cargas positivas, q<sub>1</sub> = +2 µC y q<sub>2</sub> = +8 µC, están separadas 0,6 m. ¿A qué distancia de q<sub>1</sub> (sobre la recta que las une) el campo es nulo?", "x =", 0.2, "m", ["Entre ellas: k·2/x² = k·8/(0,6 − x)² ⇒ (0,6 − x) = 2x.", "x = 0,2 m."], "x = 0,2 m de q₁", { ph: "0,2" });
  X("m2", 2, "Una carga de +9 µC está en x = 0 y otra de −4 µC en x = 1 m. ¿En qué punto del eje x se anula el campo?", "x =", 3, "m", ["Cargas opuestas ⇒ fuera, del lado de la menor (x &gt; 1).", "9/x² = 4/(x − 1)² ⇒ 3(x − 1) = 2x ⇒ x = 3 m."], "x = 3 m", { ph: "3" });
  X("m3", 2, "Dos cargas, +3 µC y −3 µC, están separadas 0,4 m. Calcula el módulo del campo en el punto medio." + K9, "E =", 1.35e6, "N/C", ["Cada una a 0,2 m: E₁ = E₂ = 9·10⁹·3·10⁻⁶/0,04 = 6,75·10⁵.", "Los dos apuntan de + a −: se suman."], "E = 1,35·10⁶ N/C (de la + a la −)", { ph: "1,35*10^6" });
  X("m4", 2, "Dos cargas, +3 µC y −1 µC, están separadas 0,4 m. Calcula el potencial en el punto medio." + K9, "V =", 90000, "V", ["V = k(q₁ + q₂)/0,2 = 9·10⁹·(3 − 1)·10⁻⁶/0,2."], "V = 9·10⁴ V", { ph: "9*10^4" });
  X("m5", 2, "Una carga q<sub>1</sub> = +3 µC está en A(0, 0) m y q<sub>2</sub> = −3 µC en B(0,3; 0) m. Calcula el módulo de la fuerza sobre una carga q = +2 µC situada en C(0; 0,4) m." + K9, "|F| =", 0.20958, "N", ["F₁ (repulsión desde A): 9·10⁹·3·10⁻⁶·2·10⁻⁶/0,4² = 0,3375 N hacia +y.", "F₂ (atracción hacia B, r = 0,5): 0,216 N en la dirección (0,6; −0,8) = (0,1296; −0,1728).", "Suma: (0,1296; 0,1647) ⇒ módulo 0,2096 N."], "|F| = 0,210 N", { ph: "0,21" });
  X("m6", 2, "Un campo uniforme de 500 N/C desplaza una carga de +2 µC una distancia de 0,3 m en el sentido del campo. Calcula el trabajo del campo.", "W =", 3e-4, "J", ["W = F·d = qEd = 2·10⁻⁶·500·0,3."], "W = 3·10⁻⁴ J", { ph: "3*10^-4" });
  X("m7", 2, "Un protón parte del reposo y se acelera con una ddp de 2 000 V. Calcula su velocidad (m<sub>p</sub> = 1,67·10<sup>−27</sup> kg; e = 1,6·10<sup>−19</sup> C).", "v =", 6.19e5, "m/s", ["v = √(2eΔV/mₚ) = √(2·1,6·10⁻¹⁹·2 000/1,67·10⁻²⁷)."], "v = 6,19·10⁵ m/s", { ph: "6,19*10^5" });
  X("m8", 2, "Calcula la aceleración de un electrón en un campo uniforme de 1 000 N/C." + CE, "a =", 1.758e14, "m/s²", ["a = eE/m = 1,6·10⁻¹⁹·1 000/9,1·10⁻³¹."], "a = 1,76·10¹⁴ m/s²", { ph: "1,76*10^14" });
  M("m9", 2, "Una esfera conductora de radio 5 cm tiene una carga de −8 nC. Calcula: a) el módulo del campo a 10 cm de su centro; b) el potencial en su superficie." + K9,
    [Nn("a) |E| =", 7200, "N/C", { ph: "7,2*10^3" }), Nn("b) V =", -1440, "V", { ph: "-1440" })],
    ["a) Exterior: E = k|Q|/r² = 9·10⁹·8·10⁻⁹/0,1² (apunta hacia la esfera).", "b) V = kQ/R = 9·10⁹·(−8·10⁻⁹)/0,05 (con signo)."], "|E| = 7,2·10³ N/C · V = −1 440 V");
  X("m10", 2, "¿Qué trabajo debe realizar una fuerza externa para traer, muy despacio, una carga de +1 µC desde el infinito hasta 0,5 m de otra carga fija de +2 µC?" + K9, "W<sub>ext</sub> =", 0.036, "J", ["Sin variar Ec: Wext = ΔEp = kQq/r − 0.", "= 9·10⁹·2·10⁻⁶·10⁻⁶/0,5."], "Wext = 0,036 J (positivo: se repelen)", { ph: "0,036" });
  X("m11", 2, "Un electrón con 3·10<sup>6</sup> m/s se mueve contra una diferencia de potencial retardadora de 20 V (va hacia un potencial 20 V menor). Calcula su velocidad al final." + CE, "v =", 1.4025e6, "m/s", ["½mv² = ½mv₀² − e·20.", "Ec₀ = 4,095·10⁻¹⁸ J; e·20 = 3,2·10⁻¹⁸ J ⇒ Ec = 8,95·10⁻¹⁹ J."], "v = 1,40·10⁶ m/s", { ph: "1,40*10^6" });
  X("m12", 2, "Calcula el cociente entre la fuerza eléctrica y la gravitatoria entre dos protones (m<sub>p</sub> = 1,67·10<sup>−27</sup> kg; e = 1,6·10<sup>−19</sup> C; G = 6,67·10<sup>−11</sup>; k = 9·10<sup>9</sup>).", "F<sub>e</sub>/F<sub>g</sub> =", 1.2386e36, "", ["Fe/Fg = ke²/(G mₚ²), independiente de r.", "= 2,304·10⁻²⁸/1,860·10⁻⁶⁴."], "Fe/Fg = 1,24·10³⁶", { ph: "1,24*10^36" });
  M("m13", 2, "Una carga de +5 µC crea un potencial de 1 500 V en un punto. Calcula: a) la distancia de ese punto a la carga; b) el campo eléctrico en él." + K9,
    [Nn("a) r =", 30, "m", { ph: "30" }), Nn("b) E =", 50, "N/C", { ph: "50" })],
    ["a) r = kQ/V = 9·10⁹·5·10⁻⁶/1 500.", "b) E = V/r = 1 500/30 (o kQ/r²)."], "r = 30 m · E = 50 N/C");
  M("m14", 2, "Una gotita de aceite de 1,0·10<sup>−15</sup> kg con 2 electrones de más (q = −3,2·10<sup>−19</sup> C) flota en equilibrio entre dos placas horizontales separadas 1 cm (g = 9,8 m/s²). Calcula: a) el campo; b) la ddp entre las placas.",
    [Nn("a) E =", 30625, "N/C", { ph: "3,06*10^4" }), Nn("b) ΔV =", 306.25, "V", { ph: "306" })],
    ["a) |q|E = mg ⇒ E = mg/|q| = 10⁻¹⁵·9,8/3,2·10⁻¹⁹ (el campo va hacia abajo, para que la fuerza sobre q &lt; 0 sea hacia arriba).", "b) ΔV = E·d = 30 625·0,01."], "E = 3,06·10⁴ N/C · ΔV = 306 V");
  X("m15", 2, "Un electrón recorre 2 cm a favor de la fuerza en un campo uniforme de 3 000 N/C. ¿Cuántos electronvoltios gana de energía cinética?", "ΔE<sub>c</sub> =", 60, "eV", ["ΔV = E·d = 3 000·0,02 = 60 V.", "ΔEc = |q|ΔV = 60 eV."], "ΔEc = 60 eV = 9,6·10⁻¹⁸ J", { ph: "60" });
  O("b5", 2, "Entre una carga +Q y una carga −Q, el potencial en cualquier punto del plano que las separa a igual distancia es…", ["0, pero el campo no es nulo", "0 y el campo es nulo", "no nulo y el campo es nulo", "no nulo y el campo no es nulo"], 0, ["V = kQ/r − kQ/r = 0.", "El campo apunta de + a −, perpendicular al plano."]);
  O("b6", 2, "Una carga positiva se mueve a favor de un campo eléctrico. Su energía potencial…", ["disminuye y su energía cinética aumenta", "aumenta y su energía cinética aumenta", "disminuye y su energía cinética disminuye", "no cambia"], 0, ["W = −ΔEp &gt; 0: Ep baja, Ec sube (la energía mecánica se conserva)."]);
  O("b7", 2, "Un electrón y un protón, soltados en reposo en el mismo campo uniforme, tienen aceleraciones…", ["opuestas y la del electrón 1 836 veces mayor", "iguales", "opuestas e iguales en módulo", "en el mismo sentido y distintas"], 0, ["a = qE/m: |q| igual, signos opuestos, m_e ≪ m_p."]);
  V("v5", 2, "En un punto en el que el campo eléctrico es nulo, el potencial es necesariamente nulo.", false, ["E = 0 no implica V = 0: por ejemplo, el punto neutro entre dos cargas iguales", "porque E = −dV/dr y V es la integral", "solo si las cargas son positivas", "porque V = E·r"], 0, ["E y V son magnitudes distintas."]);
  V("v6", 2, "La energía potencial electrostática de dos cargas de signo opuesto es negativa.", true, ["Ep = kq₁q₂/r con q₁q₂ &lt; 0: están ligadas", "porque la fuerza es repulsiva", "porque r es negativa", "solo si las masas son iguales"], 0, ["Hay que aportar energía para separarlas."]);

  // ---- nivel 3
  M("p1", 3, "Se colocan una carga q<sub>1</sub> = +6 µC en A(0, 0) m y una carga q<sub>2</sub> = −2 µC en B(0,6; 0) m. Calcula: a) el módulo del campo en P(0,3; 0,4) m; b) el ángulo que forma con el eje x; c) el potencial en P; d) el trabajo del campo al llevar una carga de +5 nC desde P hasta M(0,3; 0) m." + K9,
    [Nn("a) |E| =", 207680, "N/C", { ph: "2,08*10^5" }), Nn("b) θ =", 33.69, "°", { ph: "33,7", tol: 0.01 }), Nn("c) V<sub>P</sub> =", 72000, "V", { ph: "7,2*10^4" }), Nn("d) W =", -2.4e-4, "J", { ph: "-2,4*10^-4" })],
    ["r₁ = r₂ = 0,5 m. E₁ = 9·10⁹·6·10⁻⁶/0,25 = 2,16·10⁵ N/C, dirección (0,6; 0,8); E₂ = 7,2·10⁴ N/C hacia B: (0,6; −0,8).", "E = (1,296 + 0,432; 1,728 − 0,576)·10⁵ = (1,728; 1,152)·10⁵ ⇒ |E| = 2,08·10⁵ N/C, θ = arctg(1,152/1,728) = 33,7°.", "V_P = 9·10⁹·(6 − 2)·10⁻⁶/0,5 = 7,2·10⁴ V; en M: r = 0,3 para las dos: V_M = 9·10⁹·(6 − 2)·10⁻⁶/0,3 = 1,2·10⁵ V.", "W = q(V_P − V_M) = 5·10⁻⁹·(7,2 − 12)·10⁴ = −2,4·10⁻⁴ J."], "|E| = 2,08·10⁵ N/C a 33,7° · V = 7,2·10⁴ V · W = −2,4·10⁻⁴ J (el campo se opone: va a mayor V)");
  M("p2", 3, "Una esfera conductora de 20 cm de radio tiene una carga de +8 µC. Calcula: a) el campo a 50 cm del centro; b) el potencial en el centro de la esfera; c) el trabajo del campo al llevar una carga de +1 nC desde la superficie hasta ese punto a 50 cm." + K9,
    [Nn("a) E =", 288000, "N/C", { ph: "2,88*10^5" }), Nn("b) V<sub>centro</sub> =", 360000, "V", { ph: "3,6*10^5" }), Nn("c) W =", 2.16e-4, "J", { ph: "2,16*10^-4" })],
    ["a) E = kQ/r² = 9·10⁹·8·10⁻⁶/0,5².", "b) Dentro del conductor V es constante e igual al de la superficie: kQ/R = 9·10⁹·8·10⁻⁶/0,2.", "c) V(0,5) = kQ/0,5 = 1,44·10⁵ V; W = q(V_sup − V_0,5) = 10⁻⁹·(3,6 − 1,44)·10⁵."], "E = 2,88·10⁵ N/C · V = 3,6·10⁵ V · W = 2,16·10⁻⁴ J");
  M("p3", 3, "Cuatro cargas de ±2 µC ocupan los vértices de un cuadrado de 0,4 m de lado: +2 µC en (0, 0) y (0,4; 0), y −2 µC en (0; 0,4) y (0,4; 0,4). Calcula el campo en el centro del cuadrado e indica cuánto vale el potencial ahí." + K9,
    [Nn("|E| centro =", 636400, "N/C", { ph: "6,36*10^5" }), C("Potencial en el centro", ["V = 0", "V = 4kq/r &gt; 0", "V &lt; 0", "no se puede calcular"], 0)],
    ["Cada carga está a r = 0,4/√2 = 0,283 m del centro: E₀ = kq/r² = 9·10⁹·2·10⁻⁶/0,08 = 2,25·10⁵ N/C.", "Las componentes x se anulan por simetría; las cuatro componentes y (+) suman 4·E₀/√2 = 6,36·10⁵ N/C (de las + a las −, hacia +y).", "V = k(2 + 2 − 2 − 2)·10⁻⁶/r = 0."], "E = 6,36·10⁵ N/C hacia +y · V = 0 (¡y E ≠ 0!)");
  M("p4", 3, "Un electrón entra con v<sub>0</sub> = 3·10<sup>7</sup> m/s perpendicularmente a un campo uniforme de 2·10<sup>4</sup> N/C que ocupa una región de 4 cm de longitud. Calcula: a) la desviación vertical a la salida; b) el ángulo de salida; c) la energía cinética que gana el electrón." + CE,
    [Nn("a) y =", 3.126e-3, "m", { ph: "3,13*10^-3" }), Nn("b) θ =", 8.883, "°", { ph: "8,88", tol: 0.01 }), Nn("c) ΔE<sub>c</sub> =", 1.0002e-17, "J", { ph: "1,0*10^-17" })],
    ["a = eE/m = 3,52·10¹⁵ m/s²; t = L/v₀ = 1,33·10⁻⁹ s.", "y = ½at² = 3,13·10⁻³ m; v_y = at = 4,69·10⁶ m/s; tg θ = v_y/v₀ = 0,156 ⇒ θ = 8,88°.", "ΔEc = ½m v_y² = eEy = 1,0·10⁻¹⁷ J."], "y = 3,13 mm · θ = 8,9° · ΔEc = 1,0·10⁻¹⁷ J");
  X("p5", 3, "Un protón se lanza con 10<sup>6</sup> m/s directamente hacia otro protón que se mantiene fijo, desde muy lejos. Calcula la distancia mínima a la que se acerca (m<sub>p</sub> = 1,67·10<sup>−27</sup> kg; e = 1,6·10<sup>−19</sup> C; k = 9·10<sup>9</sup>).", "r<sub>mín</sub> =", 2.7593e-13, "m", ["Ec inicial = ½·1,67·10⁻²⁷·10¹² = 8,35·10⁻¹⁶ J, que se convierte en Ep = ke²/r.", "r = ke²/Ec = 2,304·10⁻²⁸/8,35·10⁻¹⁶."], "r_mín = 2,76·10⁻¹³ m", { ph: "2,76*10^-13" });
  X("p6", 3, "Tres cargas iguales de +2 µC están en los vértices de un triángulo equilátero de 0,3 m de lado. Calcula la energía potencial electrostática del sistema (trabajo necesario para formarlo desde el infinito)." + K9, "E<sub>p</sub> =", 0.36, "J", ["Tres parejas, cada una con Ep = kq²/a = 9·10⁹·4·10⁻¹²/0,3 = 0,12 J.", "Total = 3·0,12."], "Ep = 0,36 J", { ph: "0,36" });
  M("p7", 3, "Una esfera conductora de 10 cm de radio tiene una carga de +5 µC. Con el teorema de Gauss (ε<sub>0</sub> = 8,85·10<sup>−12</sup> C²/(N·m²)) calcula: a) el flujo eléctrico a través de una superficie esférica de 30 cm de radio concéntrica con ella; b) el campo en esa superficie.",
    [Nn("a) Φ =", 564972, "N·m²/C", { ph: "5,65*10^5", tol: 0.01 }), Nn("b) E =", 499540, "N/C", { ph: "5,0*10^5", tol: 0.01 })],
    ["a) Φ = Q_enc/ε₀ = 5·10⁻⁶/8,85·10⁻¹².", "b) Φ = E·4πr² ⇒ E = Φ/(4π·0,3²) = 5,65·10⁵/1,131 ≈ 5,0·10⁵ N/C (coincide con kQ/r² = 5,0·10⁵)."], "Φ = 5,65·10⁵ N·m²/C · E = 5,0·10⁵ N/C");
  X("p8", 3, "Una partícula de 2 g con una carga de +3 µC se suelta en reposo a 0,2 m de una carga fija de +5 µC. ¿Qué velocidad tiene cuando está a 1 m de ella? Desprecia el peso." + K9, "v =", 23.238, "m/s", ["Conservación de la energía: ½mv² = kQq(1/0,2 − 1/1).", "= 9·10⁹·5·10⁻⁶·3·10⁻⁶·4 = 0,54 J ⇒ v = √(2·0,54/0,002)."], "v = 23,2 m/s", { ph: "23,2" });
  R("c1", "Razone si pueden coincidir un punto con campo eléctrico nulo y potencial distinto de cero, y al revés. Ponga un ejemplo con dos cargas.",
    [{ t: "Dice que E y V son magnitudes distintas (vector y escalar)", p: 0.25 }, { t: "Ejemplo E = 0 y V ≠ 0: punto neutro entre dos cargas iguales del mismo signo", p: 0.25 }, { t: "Ejemplo V = 0 y E ≠ 0: plano medio de un dipolo (+q, −q)", p: 0.25 }, { t: "Justifica: E se suma por componentes, V se suma con signo", p: 0.25 }],
    ["Dos cargas iguales positivas: en el punto medio E₁ = −E₂, pero V = 2kq/r &gt; 0.", "Dipolo: V = kq/r − kq/r = 0, pero los campos apuntan los dos de + a −."], "Sí a ambos: con dos cargas iguales y positivas, en el punto medio E = 0 y V = 2kq/r ≠ 0. En un dipolo, en el plano medio V = 0 y E ≠ 0 (suma de dos vectores paralelos).");
  R("c2", "Un electrón se abandona en reposo en un campo eléctrico uniforme. Describa su movimiento y razone qué ocurre con su energía potencial y su energía cinética.",
    [{ t: "F = qE con q &lt; 0: sentido contrario al campo", p: 0.25 }, { t: "MRUA con a = eE/m", p: 0.25 }, { t: "Se mueve hacia potenciales mayores", p: 0.25 }, { t: "Ep disminuye y Ec aumenta (Em constante)", p: 0.25 }],
    ["Fuerza constante ⇒ aceleración constante.", "W = q(V_A − V_B) &gt; 0 si V_B &gt; V_A."], "Se acelera en sentido contrario a E, hacia los potenciales mayores, con a = eE/m. W = −ΔEp &gt; 0: Ep disminuye y Ec aumenta en la misma cantidad.");
  R("c3", "Enuncie el teorema de Gauss y utilícelo para demostrar que el campo de una carga puntual es E = kQ/r².",
    [{ t: "Φ = Q_enc/ε₀ para una superficie cerrada", p: 0.25 }, { t: "Elige una esfera de radio r centrada en la carga (simetría)", p: 0.25 }, { t: "E es radial y constante: Φ = E·4πr²", p: 0.25 }, { t: "Despeja E = Q/(4πε₀r²) = kQ/r² con k = 1/4πε₀", p: 0.25 }],
    ["En la esfera, E y dS son paralelos."], "Φ = ∮E·dS = E·4πr² = Q/ε₀ ⇒ E = Q/(4πε₀ r²) = kQ/r².");
  R("c4", "¿Qué campo hay en el interior de un conductor cargado en equilibrio? ¿Dónde se sitúa la carga y cómo es el potencial? Razone con el teorema de Gauss.",
    [{ t: "E = 0 en el interior", p: 0.25 }, { t: "Gauss: superficie interior sin flujo ⇒ Q_enc = 0", p: 0.25 }, { t: "La carga está en la superficie", p: 0.25 }, { t: "V constante en todo el conductor", p: 0.25 }],
    ["Equilibrio: cargas libres en reposo ⇒ E = 0 dentro."], "E = 0 dentro, porque si no las cargas se moverían. Una superficie gaussiana interior tiene flujo nulo, luego no encierra carga: toda la carga está en la superficie. Como E = 0, V es constante en todo el conductor.");
  R("c5", "Dibuje y describa las líneas de campo y las superficies equipotenciales de dos cargas puntuales iguales y opuestas. ¿Qué trabajo hace el campo sobre el plano medio?",
    [{ t: "Líneas: salen de + y llegan a −, sin cortarse", p: 0.25 }, { t: "Equipotenciales perpendiculares a las líneas", p: 0.25 }, { t: "El plano medio es V = 0", p: 0.25 }, { t: "Trabajo nulo sobre una equipotencial (aunque E ≠ 0)", p: 0.25 }],
    ["W = q(V_A − V_B) con V constante."], "Las líneas van de la carga + a la −; las equipotenciales las cortan perpendicularmente y el plano medio es V = 0. Mover una carga por él no cuesta trabajo, aunque allí E ≠ 0 (perpendicular al plano).");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Fórmulas del campo eléctrico", ancha: true,
      tabla: { cab: ["Magnitud", "Expresión"], filas: [
        ["Fuerza (Coulomb)", "F = kq₁q₂/r²"], ["Campo", "E = kQ/r² (sale de +)"], ["Potencial", "V = kQ/r"],
        ["Energía potencial", "Ep = qV = kQq/r"], ["Trabajo del campo", "W = q(V_A − V_B) = −ΔEp"], ["Gauss", "Φ = Q_enc/ε₀"]
      ] } },
    { titulo: "Cargas en movimiento", ancha: true,
      tabla: { cab: ["Situación", "Fórmulas"], filas: [
        ["Acelerada por ΔV", "Ec = |q|ΔV; v = √(2|q|ΔV/m)"], ["Campo uniforme", "E = ΔV/d; a = qE/m"],
        ["Entra ⟂ al campo", "t = L/v₀; y = ½at²; tg θ = v_y/v₀"], ["Electronvoltio", "1 eV = 1,6·10⁻¹⁹ J"]
      ] } },
    { titulo: "Resolver un problema de cargas",
      pasos: ["Dibuja cargas (con signo) y punto P.", "Calcula distancias y módulos.", "Sentido: sale de +, entra en −.", "Suma vectorial; V con signos.", "Interpreta el signo."],
      nota: "Todo en unidades del SI." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "|E| = |E₁| + |E₂|", bien: "suma vectorial", por: "Los campos son vectores." },
        { mal: "V sin signo de q", bien: "V = kq₁/r₁ + kq₂/r₂", por: "El signo va en V y Ep." },
        { mal: "F = kq₁q₂/r", bien: "F = kq₁q₂/r²", por: "Coulomb va con r²." },
        { mal: "Electrón a favor del campo", bien: "contra el campo", por: "q negativa." },
        { mal: "E = 0 ⇒ V = 0", bien: "no implica", por: "Magnitudes distintas." },
        { mal: "cm sin pasar a m", bien: "SI siempre", por: "r en metros." }
      ] }
  ];

  // ---------------------------------------------------------------- sección final de práctica (se añade a las nuevas de la parte A)
  var nuevas = B.parte.fis2a.nuevas;
  nuevas.push({ h: "10. Practica con actividades", html: env(
    "<p>Cuatro actividades cortas para fijar unidades, el carácter escalar o vectorial, las diferencias entre gravedad y electricidad y el método de los problemas de cargas.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("clasificar", "cla2") + w("orden", "orden1")) });

  B.registrar("fisica2", "t2", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis2a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
