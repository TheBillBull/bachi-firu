/* ============================================================
   Física II · ampliaciones · Tema 12 (parte B): Historia del universo
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes: c = 3·10⁸ m/s; G = 6,67·10⁻¹¹; h = 6,63·10⁻³⁴; e = 1,6·10⁻¹⁹; k_B = 1,38·10⁻²³; b = 2,898·10⁻³ m·K;
   H₀ = 70 km/s/Mpc; 1 Mpc = 3,09·10²² m; 1 año = 3,15·10⁷ s; M☉ = 1,99·10³⁰ kg; M⊕ = 5,97·10²⁴ kg.
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t12.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t12/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "<b>Hubble-Lemaître</b>: <i>v</i> = <i>H</i><sub>0</sub>·<i>d</i> (km/s/Mpc). Las galaxias lejanas se alejan más deprisa porque <b>el espacio se expande</b> (sin centro). Edad ≈ 1/<i>H</i><sub>0</sub> ≈ 14 000 millones de años. <i>H</i><sub>0</sub> = 67 (Planck) o 73 (cefeidas): tensión de Hubble.",
    "<b>Corrimiento al rojo</b>: <i>z</i> = (λ<sub>obs</sub> − λ<sub>emi</sub>)/λ<sub>emi</sub>; <i>z</i> ≈ <i>v</i>/<i>c</i> si <i>v</i> ≪ <i>c</i>. Doppler (temas 5 y 8) para <i>z</i> pequeño; en rigor, estiramiento del espacio.",
    "<b>Tres evidencias</b>: expansión (z), <b>fondo cósmico de microondas</b> (2,725 K; λ<sub>máx</sub> = <i>b</i>/<i>T</i> ≈ 1 mm; luz de la recombinación a 380 000 años, <i>z</i> ≈ 1100) y abundancia de elementos ligeros (75 % H, 25 % He).",
    "<b>Cronología</b>: Planck (10⁻⁴³ s) → inflación (10⁻³⁶–10⁻³² s) → electrodébil se separa (10⁻¹² s) → quarks→hadrones (10⁻⁵ s) → nucleosíntesis (1 s–3 min) → recombinación (380 000 años, 3000 K) → primeras estrellas (100–200 millones de años). Las interacciones se separan: gravedad → fuerte → débil y electromagnética.",
    "<b>Contenido</b>: ≈ 5 % materia ordinaria, ≈ 27 % materia oscura (atrae; curvas de rotación), ≈ 68 % energía oscura (acelera la expansión).",
    "<b>Estrellas</b>: fusión de H (25,8 MeV por He), vida <i>t</i> ≈ 10¹⁰ años·<i>M</i>⁻²ʼ⁵; la fusión libera energía hasta el hierro (máximo de B/A). Masivas → supernova + estrella de neutrones o agujero negro. <b>Agujero negro</b>: <i>R</i><sub>s</sub> = 2<i>GM</i>/<i>c</i>² (≈ 3 km por <i>M</i><sub>☉</sub>). <b>Ondas gravitacionales</b>: LIGO, 14-9-2015."
  ];

  var vistazo = {
    titulo: "Historia del universo",
    autores: [
      { n: "Qué estudia", f: "origen, evolución y contenido del universo, de las estrellas a los agujeros negros", l: "z · H₀ (km/s/Mpc) · T (K) · λ (nm, mm) · t (s, años) · M (M☉)" },
      { n: "Lemaître / Hubble", f: "1927 / 1929", l: "ley de la expansión: v = H₀·d" },
      { n: "Penzias y Wilson", f: "1964–65", l: "descubren el fondo cósmico de microondas (2,7 K)" },
      { n: "Supernovas lejanas / LIGO", f: "1998 / 2015", l: "expansión acelerada (energía oscura) / primera onda gravitacional" }
    ],
    obras: ["H₀ ≈ 70 km/s/Mpc", "1 Mpc = 3,09·10²² m", "T<sub>CMB</sub> = 2,725 K", "13 800 millones de años"],
    bloques: [
      { t: "La expansión", frases: ["<b>v = H₀·d</b>: más lejos, más deprisa.", "El <b>espacio</b> se estira: no hay centro ni explosión.", "Edad ≈ 1/H₀ ≈ 14 000 millones de años."],
        tabla: { cab: ["H₀ (km/s/Mpc)", "1/H₀"], filas: [["67 (Planck)", "1,46·10¹⁰ años"], ["70", "1,40·10¹⁰ años"], ["73 (cefeidas)", "1,34·10¹⁰ años"]] } },
      { t: "Corrimiento al rojo", frases: ["<b>z = (λ_obs − λ_emi)/λ_emi</b>.", "z ≈ v/c si v ≪ c; luego Doppler relativista.", "Hα: 656 nm → 689 nm ⇒ z = 0,05, v = 15 100 km/s."] },
      { t: "Tres evidencias", frases: ["Expansión de las galaxias (z).", "Fondo cósmico de microondas.", "Abundancia: 75 % H y 25 % He."],
        tabla: { cab: ["Fondo de microondas", "Valor"], filas: [["temperatura hoy", "2,725 K"], ["λ máx (Wien)", "1,06 mm"], ["emitido a / z", "3000 K / ≈ 1100"]] } },
      { t: "Cronología", frases: ["Las interacciones se separan al enfriarse: gravedad → fuerte → débil y electromagnética.", "<b>Nucleosíntesis</b> (1 s–3 min): H y He.", "<b>Recombinación</b> (380 000 años): la luz queda libre."],
        tabla: { cab: ["Tiempo", "Hito"], filas: [["10⁻⁴³ s", "Planck; se separa la gravedad"], ["10⁻³⁶ – 10⁻³² s", "inflación"], ["10⁻¹² s", "débil y electromagnética se separan"], ["10⁻⁵ s", "quarks → hadrones"], ["380 000 años", "recombinación (3000 K)"]] } },
      { t: "Materia y energía oscuras", frases: ["Materia oscura (27 %): <b>atrae</b>; curvas de rotación planas.", "Energía oscura (68 %): <b>acelera</b> la expansión.", "Materia ordinaria: solo ≈ 5 %."],
        tabla: { cab: ["Componente", "%"], filas: [["ordinaria", "≈ 5"], ["materia oscura", "≈ 27"], ["energía oscura", "≈ 68"]] } },
      { t: "Estrellas y agujeros negros", frases: ["Fusión hasta el <b>hierro</b> (máximo de B/A, tema 10).", "<i>t</i> ≈ 10¹⁰ años·(M/M☉)⁻²ʼ⁵: más masa, menos vida.", "<b>R_s = 2GM/c²</b>; ondas gravitacionales (LIGO, 2015)."],
        tabla: { cab: ["Masa", "Final"], filas: [["&lt; 8 M☉", "enana blanca"], ["8–25 M☉", "supernova + estrella de neutrones"], ["&gt; 25 M☉", "supernova + agujero negro"]] } }
    ],
    resumen: [
      "<b>v = H₀·d</b> y edad ≈ <b>1/H₀</b> (pasa Mpc a km y s a años).",
      "Fondo de microondas: <b>2,725 K</b>, λ<sub>máx</sub> = <i>b</i>/<i>T</i> ≈ 1 mm; liberado a 380 000 años.",
      "Nucleosíntesis: 1 neutrón por 7 protones → <b>25 % de He</b> en masa.",
      "<b>R<sub>s</sub> = 2GM/c²</b> ≈ 3 km por masa solar; la fusión se detiene en el <b>hierro</b>."
    ],
    conecta: [
      { con: "Temas 1 y 2 (gravitación):", rel: "formación de estrellas, velocidad de escape y órbitas (materia oscura)." },
      { con: "Tema 5 y 8 (ondas y relatividad):", rel: "efecto Doppler, corrimiento al rojo y ondas gravitacionales; E = mc²." },
      { con: "Tema 9 (cuántica):", rel: "ley de Wien y cuerpo negro del fondo de microondas; líneas espectrales." },
      { con: "Temas 10 y 11 (nuclear y partículas):", rel: "fusión y curva B/A; separación de las interacciones y Higgs." },
      { con: "Física y Química I:", rel: "espectros, átomo e isótopos (H, D, He)." }
    ],
    claves: [
      ["Ley de Hubble-Lemaître", "v = H₀·d: la velocidad de recesión crece con la distancia"],
      ["Corrimiento al rojo (z)", "(λ_obs − λ_emi)/λ_emi: alargamiento de la luz por la expansión"],
      ["Fondo cósmico de microondas", "luz liberada a 380 000 años; cuerpo negro de 2,725 K"],
      ["Nucleosíntesis primordial", "formación de H, D, He y Li en los primeros 3 minutos"],
      ["Recombinación", "formación de átomos neutros a ≈ 3000 K; universo transparente"],
      ["Inflación", "expansión brutal (≥ 10²⁶) hacia 10⁻³⁶–10⁻³² s"],
      ["Materia oscura", "atrae pero no emite luz (≈ 27 %)"],
      ["Energía oscura", "acelera la expansión (≈ 68 %)"],
      ["Radio de Schwarzschild", "R_s = 2GM/c²: de él no escapa ni la luz"],
      ["Ondas gravitacionales", "ondulaciones del espacio-tiempo; LIGO 2015"]
    ],
    cita: { txt: "Lo único incomprensible del universo es que sea comprensible… y que desde fuera de la Tierra lo hayamos medido casi todo con luz que ya tiene 13 800 millones de años.", autor: "Dato para recordar", obra: "El fondo de microondas es la foto más antigua que existe" }
  };
  // la cita larga se acorta: una sola idea
  vistazo.cita = { txt: "Cada fotón del fondo de microondas lleva viajando unos 13 800 millones de años: es la foto más antigua del universo.", autor: "Dato para recordar", obra: "380 000 años después del Big Bang" };

  // ---------------------------------------------------------------- actividades
  var datos = {
    quiz1: { titulo: "Test: historia del universo", preguntas: [
      { q: "La ley de Hubble-Lemaître dice que…", op: ["las galaxias se alejan con velocidad proporcional a su distancia", "las galaxias se acercan con velocidad proporcional a su distancia", "todas las galaxias se alejan con la misma velocidad", "la velocidad es inversamente proporcional a la distancia"], ok: 0, porque: "v = H₀·d." },
      { q: "El fondo cósmico de microondas tiene hoy una temperatura de…", op: ["2,7 K", "270 K", "3000 K", "0 K"], ok: 0, porque: "2,725 K: la luz de la recombinación (3000 K), enfriada ≈ 1100 veces por la expansión." },
      { q: "La recombinación (átomos neutros) ocurre…", op: ["≈ 380 000 años después del Big Bang", "≈ 1 s después", "≈ 3 minutos después", "≈ 1000 millones de años después"], ok: 0, porque: "A ≈ 3000 K los electrones se unen a los núcleos y la luz queda libre." },
      { q: "En la nucleosíntesis primordial se forman sobre todo…", op: ["hidrógeno y helio (≈ 75 % y 25 % en masa)", "carbono y oxígeno", "hierro y níquel", "uranio y plutonio"], ok: 0, porque: "Los elementos pesados los fabrican después las estrellas." },
      { q: "Si la línea de un elemento llega con mayor longitud de onda que en el laboratorio, la galaxia…", op: ["se aleja", "se acerca", "está parada", "no se puede saber"], ok: 0, porque: "Corrimiento al rojo: z > 0." },
      { q: "Cuál de estas interacciones se separó la primera, hacia 10⁻⁴³ s:", op: ["la gravitatoria", "la fuerte", "la débil", "la electromagnética"], ok: 0, porque: "Orden: gravedad → fuerte → débil y electromagnética." },
      { q: "La materia oscura se deduce principalmente de…", op: ["las curvas de rotación de galaxias y las lentes gravitacionales", "su luz infrarroja", "su emisión de rayos X", "su desintegración β"], ok: 0, porque: "Se nota por su gravedad; no emite ni absorbe luz." },
      { q: "La energía oscura se invoca para explicar…", op: ["la aceleración de la expansión del universo", "la rotación plana de las galaxias", "el fondo de microondas", "la abundancia de helio"], ok: 0, porque: "Supernovas lejanas (1998)." },
      { q: "La fusión nuclear en el interior de las estrellas libera energía hasta formar…", op: ["hierro", "uranio", "oro", "plomo"], ok: 0, porque: "El hierro-56 está en el máximo de la curva de energía de enlace por nucleón." },
      { q: "Una estrella de 30 masas solares terminará probablemente como…", op: ["agujero negro", "enana blanca", "enana marrón", "nebulosa planetaria sin núcleo"], ok: 0, porque: "Supernova y colapso del núcleo; más de ≈ 25 M☉." },
      { q: "LIGO detectó en 2015…", op: ["ondas gravitacionales de dos agujeros negros que se fusionaron", "el bosón de Higgs", "el fondo de microondas", "una supernova"], ok: 0, porque: "GW150914, 14 de septiembre de 2015." },
      { q: "El radio de Schwarzschild de un objeto de masa M es…", op: ["2GM/c²", "GM/c²", "2GM/c", "GM²/c"], ok: 0, porque: "Es la R para la que la velocidad de escape vale c." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«El Big Bang fue una explosión en un punto del espacio, y las galaxias salieron despedidas».", op: ["Fue la expansión del propio espacio en todos sus puntos, sin centro", "Es correcto", "Fue una explosión, pero no en un punto", "No hay expansión"], ok: 0, porque: "Las galaxias se alejan porque el espacio entre ellas se estira." },
      { q: "«Calculo la edad con 1/H₀ = 1/70 = 0,0143, así que el universo tiene 0,0143 años».", op: ["Hay que pasar Mpc a km: 3,09·10¹⁹ km/(70 km/s) = 4,4·10¹⁷ s ≈ 1,4·10¹⁰ años", "Es correcto", "Hay que multiplicar por 70", "Hay que dividir entre c"], ok: 0, porque: "Las unidades km/s/Mpc deben simplificarse (km con km) para obtener un tiempo." },
      { q: "«El fondo de microondas tiene 2,7 K, luego λ_máx = b·T = 2,898·10⁻³·2,7 m».", op: ["Wien es λ_máx = b/T = 1,07·10⁻³ m", "Es correcto", "λ_máx = T/b", "λ_máx = b·T²"], ok: 0, porque: "A mayor temperatura, menor longitud de onda: es una división." },
      { q: "«Las galaxias muy lejanas se alejan más rápido que la luz, lo que viola la relatividad».", op: ["No: es el espacio el que se estira; nada se mueve por él a más de c", "Es correcto", "Es imposible que haya galaxias tan lejanas", "La relatividad no vale en cosmología"], ok: 0, porque: "La relatividad limita el movimiento a través del espacio, no la expansión de este." },
      { q: "«La energía oscura es la materia oscura, solo que a mayor escala».", op: ["Son distintas: una atrae (materia oscura) y la otra acelera la expansión", "Es correcto", "Ninguna existe", "La energía oscura atrae y la materia oscura repele"], ok: 0, porque: "27 % que atrae frente a 68 % que acelera la expansión." },
      { q: "«El Sol acabará como agujero negro porque es una estrella».", op: ["No: tiene poca masa y acabará como enana blanca", "Es correcto", "Acabará como estrella de neutrones", "Acabará en supernova"], ok: 0, porque: "Hace falta más de ≈ 25 M☉ para un agujero negro." }
    ] },
    tj1: { titulo: "Tarjetas: historia del universo", cartas: [
      { a: "Ley de Hubble-Lemaître", b: "v = H₀·d; H₀ ≈ 70 km/s/Mpc (67–73)" },
      { a: "Edad del universo", b: "≈ 1/H₀ ≈ 1,4·10¹⁰ años (13 800 millones)" },
      { a: "Corrimiento al rojo", b: "z = (λ_obs − λ_emi)/λ_emi ≈ v/c" },
      { a: "Fondo de microondas", b: "2,725 K; λ_máx = b/T ≈ 1 mm; 380 000 años; z ≈ 1100" },
      { a: "Nucleosíntesis primordial", b: "1 s–3 min; ≈ 75 % H y 25 % He" },
      { a: "Orden de separación de las interacciones", b: "gravedad → fuerte → débil y electromagnética" },
      { a: "Componentes del universo", b: "5 % ordinaria · 27 % materia oscura · 68 % energía oscura" },
      { a: "Vida de una estrella", b: "t ≈ 10¹⁰ años·(M/M☉)⁻²ʼ⁵: más masa, menos vida" },
      { a: "Por qué se para la fusión en Fe", b: "máximo de B/A (8,8 MeV/nucleón): fusionar más consume energía" },
      { a: "Radio de Schwarzschild", b: "R_s = 2GM/c² ≈ 3 km por M☉" },
      { a: "GW150914", b: "14-9-2015; dos agujeros negros de 36 y 29 M☉; 3 M☉c² ≈ 5,4·10⁴⁷ J" },
      { a: "Tensión de Hubble", b: "H₀ = 67 (fondo) frente a 73 (cefeidas): sin resolver" }
    ] },
    emp1: { titulo: "Hito y momento", consigna: "Une cada hito con el momento en que ocurre.", pares: [
      ["Fin de la era de Planck", "10⁻⁴³ s"], ["Inflación", "10⁻³⁶ – 10⁻³² s"], ["Se separan débil y electromagnética", "10⁻¹² s"], ["Quarks → protones y neutrones", "10⁻⁵ s"],
      ["Nucleosíntesis primordial", "1 s – 3 min"], ["Recombinación", "380 000 años"]
    ] },
    cla1: { titulo: "Evidencia, componente o final estelar", consigna: "Clasifica cada elemento.", categorias: ["Evidencia del Big Bang", "Contenido del universo", "Final de una estrella"], items: [
      { t: "corrimiento al rojo de las galaxias", c: 0 }, { t: "fondo cósmico de microondas", c: 0 }, { t: "abundancia de H y He", c: 0 },
      { t: "materia oscura", c: 1 }, { t: "energía oscura", c: 1 }, { t: "materia ordinaria", c: 1 },
      { t: "enana blanca", c: 2 }, { t: "estrella de neutrones", c: 2 }, { t: "agujero negro", c: 2 }
    ] },
    orden1: { titulo: "Ordena la historia del universo", consigna: "Del más antiguo al más reciente.", items: [
      { t: "Era de Planck: la gravedad se separa" }, { t: "Inflación" }, { t: "Se separan la débil y la electromagnética" },
      { t: "Los quarks se confinan en protones y neutrones" }, { t: "Nucleosíntesis primordial: H y He" }, { t: "Recombinación: átomos neutros y fondo de microondas" },
      { t: "Primeras estrellas y galaxias" }, { t: "Nace el Sol" }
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
  function R(id, enun, items, pasos, res) { N.push({ id: id, nivel: 3, enunciado: enun, check: { tipo: "rubrica", etiqueta: "Tu respuesta", filas: 8, items: items }, pasos: pasos, resultado: res }); }
  var CH = " (<i>H</i><sub>0</sub> = 70 km/s/Mpc; <i>c</i> = 3·10<sup>8</sup> m/s)";
  var CHU = " (<i>H</i><sub>0</sub> en km/s/Mpc; 1 Mpc = 3,09·10<sup>22</sup> m; 1 año = 3,15·10<sup>7</sup> s)";
  var CW = " (<i>b</i> = 2,898·10<sup>−3</sup> m·K)";
  var CS = " (<i>G</i> = 6,67·10<sup>−11</sup> N·m²/kg²; <i>c</i> = 3·10<sup>8</sup> m/s; <i>M</i><sub>☉</sub> = 1,99·10<sup>30</sup> kg)";
  // ---- nivel 1
  O("a1", 1, "La ley de Hubble-Lemaître afirma que…", ["la velocidad de recesión de una galaxia es proporcional a su distancia", "la velocidad de recesión es inversamente proporcional a la distancia", "todas las galaxias se alejan con la misma velocidad", "las galaxias lejanas se acercan"], 0, ["v = H₀·d."]);
  O("a2", 1, "¿En qué unidades se suele dar la constante de Hubble?", ["km/s/Mpc", "km/s", "Mpc/km", "m/s²"], 0, ["v (km/s) dividido entre d (Mpc)."]);
  X("a3", 1, "Una galaxia está a 200 Mpc. Calcula su velocidad de recesión con la ley de Hubble." + CH, "v =", 14000, "km/s", ["v = H₀·d = 70·200."], "v = 14 000 km/s", { ph: "1,4*10^4" });
  X("a4", 1, "Una galaxia se aleja a 21 000 km/s. Calcula su distancia." + CH, "d =", 300, "Mpc", ["d = v/H₀ = 21 000/70."], "d = 300 Mpc", { ph: "300" });
  X("a5", 1, "La línea Hβ del hidrógeno (486 nm en el laboratorio) se observa en una galaxia en 510 nm. Calcula el corrimiento al rojo <i>z</i>.", "z =", 0.0493827, "", ["z = (510 − 486)/486."], "z = 0,0494", { ph: "0,0494" });
  O("a6", 1, "Un corrimiento al rojo <i>z</i> &gt; 0 significa que…", ["la longitud de onda observada es mayor que la emitida (la fuente se aleja)", "la longitud de onda observada es menor que la emitida", "la fuente está parada", "la luz ha perdido energía por rozamiento"], 0, ["z = (λ_obs − λ_emi)/λ_emi > 0 ⇒ λ_obs > λ_emi."]);
  X("a7", 1, "Una estrella roja tiene una superficie a ≈ 2900 K. Calcula la longitud de onda del máximo de emisión con la ley de Wien." + CW, "λ<sub>máx</sub> =", 9.9931e-7, "m", ["λ<sub>máx</sub> = <i>b</i>/<i>T</i> = 2,898·10⁻³/2900."], "λ ≈ 1,0·10⁻⁶ m (infrarrojo)", { ph: "1,0*10^-6", tol: 0.01 });
  O("a8", 1, "La temperatura actual del fondo cósmico de microondas es de…", ["2,7 K", "270 K", "300 K", "3000 K"], 0, ["2,725 K."]);
  V("a9", 1, "El Big Bang fue una explosión que ocurrió en un punto concreto del espacio vacío.", false, ["fue la expansión del propio espacio, en todos sus puntos a la vez, sin centro", "fue una explosión, pero ocurrió fuera de la galaxia", "es una explosión, pero no emitió luz", "es verdadero: se ve el punto en las observaciones"], 0, ["Todas las galaxias se alejan unas de otras, vistas desde cualquiera."]);
  O("a10", 1, "Tras la nucleosíntesis primordial la composición del universo era aproximadamente…", ["75 % de H y 25 % de He en masa", "50 % de H y 50 % de He", "100 % de H", "25 % de H y 75 % de He"], 0, ["1 neutrón por cada 7 protones ⇒ 25 % de He en masa."]);
  O("a11", 1, "La recombinación (formación de átomos neutros) ocurrió…", ["≈ 380 000 años después del Big Bang", "≈ 1 s después", "≈ 3 minutos después", "≈ 13 800 millones de años después"], 0, ["A ≈ 3000 K."]);
  V("a12", 1, "La gravedad fue la primera de las cuatro interacciones en separarse de las demás.", true, ["hacia 10⁻⁴³ s; luego la fuerte y, hacia 10⁻¹² s, la débil y la electromagnética", "fue la última en separarse", "nunca estuvo unificada", "se separó junto con la fuerte"], 0, ["Orden: gravedad → fuerte → débil y electromagnética."]);
  O("a13", 1, "La fusión nuclear en el interior de una estrella libera energía hasta formar núcleos de…", ["hierro", "carbono", "uranio", "oro"], 0, ["Máximo de la curva B/A: hierro-56."]);
  O("a14", 1, "En 2015 el observatorio LIGO detectó por primera vez…", ["ondas gravitacionales de la fusión de dos agujeros negros", "el bosón de Higgs", "un agujero negro con un telescopio óptico", "la radiación de fondo de microondas"], 0, ["GW150914."]);
  O("a15", 1, "¿Qué porcentaje del contenido del universo es materia ordinaria (la del modelo estándar)?", ["≈ 5 %", "≈ 27 %", "≈ 68 %", "≈ 100 %"], 0, ["5 % materia ordinaria, 27 % materia oscura, 68 % energía oscura."]);
  V("a16", 1, "Como todas las galaxias se alejan de la Vía Láctea, esta está en el centro del universo.", false, ["desde cualquier galaxia se vería lo mismo: el espacio se expande en todas partes", "la Vía Láctea es la galaxia más antigua", "las galaxias no se alejan", "el universo es una esfera con la Vía Láctea en el centro"], 0, ["Bizcocho con pasas: desde cada pasa, las demás se alejan."]);

  // ---- nivel 2
  X("b1", 2, "Estima la edad del universo como 1/<i>H</i><sub>0</sub> con <i>H</i><sub>0</sub> = 70 km/s/Mpc. Da el resultado en años." + CHU, "t =", 1.40136e10, "años", ["1/H₀ = 3,09·10²² m / 7·10⁴ m/s = 4,414·10¹⁷ s.", "Dividir entre 3,15·10⁷ s/año."], "t ≈ 1,40·10¹⁰ años", { ph: "1,40*10^10" });
  X("b2", 2, "Repite el cálculo con <i>H</i><sub>0</sub> = 67 km/s/Mpc, el valor que da el fondo de microondas (Planck). Da el resultado en años." + CHU, "t =", 1.46411e10, "años", ["1/H₀ = 3,09·10²² / 6,7·10⁴ = 4,612·10¹⁷ s.", "÷ 3,15·10⁷."], "t ≈ 1,46·10¹⁰ años", { ph: "1,46*10^10" });
  X("b3", 2, "Una galaxia tiene <i>z</i> = 0,02. Con <i>v</i> ≈ <i>cz</i>, calcula su velocidad y su distancia." + CH, "d =", 85.7143, "Mpc", ["v = cz = 3·10⁵ km/s · 0,02 = 6000 km/s.", "d = v/H₀ = 6000/70."], "v = 6000 km/s; d ≈ 85,7 Mpc", { ph: "85,7" });
  X("b4", 2, "Expresa en metros la distancia de 500 Mpc (1 Mpc = 3,09·10²² m).", "d =", 1.545e25, "m", ["500·3,09·10²²."], "d = 1,545·10²⁵ m", { ph: "1,545*10^25" });
  X("b5", 2, "La línea Hα (656 nm) llega desde una galaxia con <i>z</i> = 0,05. ¿En qué longitud de onda se observa?", "λ<sub>obs</sub> =", 688.8, "nm", ["λ_obs = λ_emi·(1 + z) = 656·1,05."], "λ_obs = 688,8 nm", { ph: "688,8" });
  X("b6", 2, "El fondo de microondas se liberó a 3000 K y hoy mide 2,725 K. Calcula el corrimiento al rojo <i>z</i> de aquella época (1 + <i>z</i> = <i>T</i><sub>antes</sub>/<i>T</i><sub>hoy</sub>).", "z =", 1099.917, "", ["1 + z = 3000/2,725 = 1100,9.", "z = 1099,9."], "z ≈ 1100", { ph: "1,10*10^3", tol: 0.01 });
  X("b7", 2, "Calcula la longitud de onda del máximo del fondo cósmico de microondas (2,725 K) con la ley de Wien." + CW, "λ<sub>máx</sub> =", 1.063486e-3, "m", ["λ_máx = 2,898·10⁻³/2,725."], "λ_máx = 1,06·10⁻³ m (≈ 1 mm)", { ph: "1,06*10^-3", tol: 0.01 });
  X("b8", 2, "Calcula la energía de un fotón de 1,063·10⁻³ m (el máximo del fondo de microondas) en julios (<i>h</i> = 6,63·10<sup>−34</sup> J·s; <i>c</i> = 3·10<sup>8</sup> m/s).", "E =", 1.87026e-22, "J", ["E = hc/λ = 6,63·10⁻³⁴·3·10⁸ / 1,063·10⁻³."], "E ≈ 1,87·10⁻²² J (≈ 1,2 meV)", { ph: "1,87*10^-22", tol: 0.01 });
  X("b9", 2, "En la nucleosíntesis había 1 neutrón por cada 7 protones. Imagina 2 neutrones y 14 protones: todos los neutrones forman He-4 (2 n + 2 p). Calcula la fracción de masa en forma de helio (4 nucleones en cada He sobre 16 nucleones totales).", "Y =", 0.25, "", ["He: 4 nucleones; total: 2 + 14 = 16.", "Y = 4/16."], "Y = 0,25 (25 %)", { ph: "0,25" });
  X("b10", 2, "Calcula la energía típica <i>k</i><sub>B</sub><i>T</i> en MeV del universo a 10¹⁰ K (<i>k</i><sub>B</sub> = 1,38·10<sup>−23</sup> J/K; 1 MeV = 1,6·10<sup>−13</sup> J).", "E =", 0.8625, "MeV", ["E = 1,38·10⁻²³·10¹⁰ = 1,38·10⁻¹³ J.", "÷ 1,6·10⁻¹³ J/MeV."], "E ≈ 0,86 MeV", { ph: "0,86", tol: 0.01 });
  X("b11", 2, "¿A qué temperatura corresponde una energía <i>k</i><sub>B</sub><i>T</i> = 100 GeV (1 GeV = 1,6·10<sup>−10</sup> J; <i>k</i><sub>B</sub> = 1,38·10<sup>−23</sup> J/K)? Es la de la separación electrodébil.", "T =", 1.15942e15, "K", ["E = 1,6·10⁻⁸ J.", "T = E/k_B = 1,6·10⁻⁸/1,38·10⁻²³."], "T ≈ 1,2·10¹⁵ K", { ph: "1,16*10^15", tol: 0.01 });
  X("b12", 2, "El Sol emite 3,8·10²⁶ W. ¿Qué masa convierte en energía cada segundo? (<i>c</i> = 3·10⁸ m/s)", "m =", 4.22222e9, "kg", ["E = L·1 s = 3,8·10²⁶ J.", "m = E/c² = 3,8·10²⁶/9·10¹⁶."], "m ≈ 4,2·10⁹ kg cada segundo", { ph: "4,2*10^9", tol: 0.01 });
  X("b13", 2, "Calcula la energía que libera la fusión de 4 protones (4·1,0073 u) en un núcleo de helio-4 (4,0015 u) (1 u = 931,5 MeV/<i>c</i>²). Ignora los positrones.", "E =", 25.8026, "MeV", ["Δm = 4,0292 − 4,0015 = 0,0277 u.", "E = 0,0277·931,5."], "E ≈ 25,8 MeV", { ph: "25,8", tol: 0.01 });
  X("b14", 2, "Calcula el radio de Schwarzschild del Sol." + CS, "R<sub>s</sub> =", 2949.62, "m", ["R_s = 2GM/c² = 2·6,67·10⁻¹¹·1,99·10³⁰ / 9·10¹⁶."], "R_s ≈ 2,95·10³ m", { ph: "2,95*10^3" });
  X("b15", 2, "¿Cuántos milímetros tendría el radio de Schwarzschild de la Tierra (<i>M</i> = 5,97·10²⁴ kg)? (<i>G</i> = 6,67·10<sup>−11</sup> N·m²/kg²; <i>c</i> = 3·10<sup>8</sup> m/s)", "R<sub>s</sub> =", 8.84887, "mm", ["R_s = 2·6,67·10⁻¹¹·5,97·10²⁴/9·10¹⁶ = 8,85·10⁻³ m."], "R_s ≈ 8,85 mm", { ph: "8,85" });
  V("b16", 2, "En el universo cercano (<i>z</i> pequeño), las galaxias con mayor corrimiento al rojo están más lejos.", true, ["z ≈ v/c = H₀d/c: crece con la distancia", "z no depende de la distancia", "las más lejanas tienen z menor", "z solo depende de la masa de la galaxia"], 0, ["z ≈ H₀·d/c."]);
  O("b17", 2, "¿Por qué la fusión estelar se detiene en el hierro?", ["porque el hierro está en el máximo de la curva de energía de enlace por nucleón y fusionarlo consume energía", "porque no hay más hidrógeno en el universo", "porque el hierro es radiactivo", "porque la temperatura baja siempre a 10⁶ K"], 0, ["B/A máxima en el Fe-56 (≈ 8,8 MeV/nucleón)."]);
  X("b18", 2, "¿Cuál sería la temperatura del fondo de microondas si lo observáramos desde una época con <i>z</i> = 3? (<i>T</i> = 2,725·(1 + <i>z</i>))", "T =", 10.9, "K", ["T = 2,725·4."], "T ≈ 10,9 K", { ph: "10,9" });

  // ---- nivel 3
  X("c1", 3, "Una galaxia tiene <i>z</i> = 0,08. Calcula su distancia en Mpc con <i>v</i> ≈ <i>cz</i> y <i>H</i><sub>0</sub> = 70 km/s/Mpc (<i>c</i> = 3·10⁵ km/s).", "d =", 342.857, "Mpc", ["v = 3·10⁵·0,08 = 24 000 km/s.", "d = 24 000/70."], "d ≈ 343 Mpc", { ph: "343" });
  X("c2", 3, "¿Hace cuántos millones de años salió la luz de esa galaxia a 342,86 Mpc? Usa <i>t</i> ≈ <i>d</i>/<i>c</i> (1 Mpc = 3,09·10²² m; <i>c</i> = 3·10⁸ m/s; 1 año = 3,15·10⁷ s).", "t =", 1121.09, "millones de años", ["d = 342,86·3,09·10²² = 1,0594·10²⁵ m.", "t = d/c = 3,531·10¹⁶ s.", "÷ 3,15·10⁷ = 1,121·10⁹ años."], "t ≈ 1,12·10⁹ años (≈ 1120 millones)", { ph: "1121" });
  X("c3", 3, "Si un corrimiento al rojo se interpretase como Doppler relativista con β = 0,3, calcula <i>z</i> = √[(1 + β)/(1 − β)] − 1. (La aproximación <i>z</i> ≈ β daría 0,3.)", "z =", 0.362770, "", ["√(1,3/0,7) = √1,857 = 1,3628.", "z = 0,3628."], "z ≈ 0,363", { ph: "0,363" });
  X("c4", 3, "Si un corrimiento <i>z</i> = 1 se interpretase como Doppler relativista, ¿cuál sería la velocidad de la fuente? Usa β = [(1 + <i>z</i>)² − 1]/[(1 + <i>z</i>)² + 1] y <i>c</i> = 3·10⁸ m/s.", "v =", 1.8e8, "m/s", ["(1 + z)² = 4.", "β = 3/5 = 0,6.", "v = 0,6·3·10⁸."], "v = 1,8·10⁸ m/s (0,6 c)", { ph: "1,8*10^8" });
  X("c5", 3, "¿Cuántos millones de años de diferencia hay entre la edad 1/<i>H</i><sub>0</sub> con <i>H</i><sub>0</sub> = 67 y con 73 km/s/Mpc?" + CHU, "Δt =", 1203.38, "millones de años", ["1/67 → 1,4641·10¹⁰ años.", "1/73 → 1,3438·10¹⁰ años.", "Diferencia: 1,203·10⁹ años."], "Δt ≈ 1200 millones de años (la tensión de Hubble cambia la edad un 9 %)", { ph: "1203" });
  X("c6", 3, "La radiación del Sol tiene su máximo en λ = 500 nm. Estima la temperatura de su superficie con la ley de Wien." + CW, "T =", 5796, "K", ["T = b/λ_máx = 2,898·10⁻³/5·10⁻⁷."], "T ≈ 5800 K", { ph: "5,8*10^3", tol: 0.01 });
  X("c7", 3, "En GW150914 se radiaron 3 masas solares en ondas gravitacionales. Calcula la energía (<i>M</i><sub>☉</sub> = 1,99·10³⁰ kg; <i>c</i> = 3·10⁸ m/s).", "E =", 5.373e47, "J", ["E = mc² = 3·1,99·10³⁰·9·10¹⁶."], "E ≈ 5,4·10⁴⁷ J", { ph: "5,4*10^47" });
  X("c8", 3, "El agujero negro del centro de la Vía Láctea (Sgr A*) tiene 4·10⁶ <i>M</i><sub>☉</sub>. Calcula su radio de Schwarzschild en metros." + CS, "R<sub>s</sub> =", 1.179849e10, "m", ["M = 4·10⁶·1,99·10³⁰ = 7,96·10³⁶ kg.", "R_s = 2GM/c²."], "R_s ≈ 1,18·10¹⁰ m (≈ 17 radios del Sol)", { ph: "1,18*10^10" });
  X("c9", 3, "Con 25,8 MeV por cada fusión de 4 H en un He y una luminosidad de 3,8·10²⁶ W, calcula cuántos núcleos de He fabrica el Sol por segundo (1 MeV = 1,6·10<sup>−13</sup> J).", "n =", 9.2054e37, "núcleos/s", ["E por fusión: 25,8·1,6·10⁻¹³ = 4,128·10⁻¹² J.", "n = 3,8·10²⁶/4,128·10⁻¹²."], "n ≈ 9,2·10³⁷ por segundo", { ph: "9,2*10^37" });
  X("c10", 3, "Con <i>t</i> ≈ 10¹⁰ años·(<i>M</i>/<i>M</i><sub>☉</sub>)<sup>−2,5</sup>, calcula la vida de una estrella de 20 <i>M</i><sub>☉</sub> en millones de años.", "t =", 5.59017, "millones de años", ["20^2,5 = 1788,9.", "t = 10¹⁰/1788,9 = 5,59·10⁶ años."], "t ≈ 5,6 millones de años", { ph: "5,6", tol: 0.01 });
  X("c11", 3, "Si <i>L</i> ∝ <i>M</i><sup>3,5</sup>, ¿cuántas veces más luminosa que el Sol es una estrella de 2 <i>M</i><sub>☉</sub>?", "L/L<sub>☉</sub> =", 11.3137, "", ["2^3,5 = 2³·√2 = 11,31."], "≈ 11 veces", { ph: "11,3", tol: 0.01 });
  X("c12", 3, "Calcula la densidad media dentro del radio de Schwarzschild de un agujero negro de 30 <i>M</i><sub>☉</sub> (R<sub>s</sub> = 8,85·10⁴ m).", "ρ =", 2.057e16, "kg/m³", ["M = 5,97·10³¹ kg.", "V = (4/3)π(8,85·10⁴)³ = 2,90·10¹⁵ m³.", "ρ = M/V."], "ρ ≈ 2,1·10¹⁶ kg/m³", { ph: "2,06*10^16", tol: 0.02 });
  O("c13", 3, "¿Podría el Sol convertirse en un agujero negro al final de su vida?", ["no: su masa es insuficiente; acabará como enana blanca", "sí: todas las estrellas acaban en agujero negro", "sí, si se enfría lo suficiente", "no, porque los agujeros negros no existen"], 0, ["Hacen falta > ≈ 25 M☉."]);
  V("c14", 3, "La energía oscura frena la expansión del universo.", false, ["la acelera (efecto repulsivo, observado en supernovas lejanas)", "la frena igual que la materia oscura", "no tiene ningún efecto sobre la expansión", "solo actúa en el interior de las galaxias"], 0, ["Las supernovas Ia lejanas son más tenues de lo esperado: expansión acelerada."]);
  O("c15", 3, "Si el universo se enfría al expandirse, ¿cuál es el orden correcto de los hitos?", ["recombinación → primeras estrellas → Sol", "Sol → recombinación → primeras estrellas", "primeras estrellas → recombinación → Sol", "recombinación → Sol → primeras estrellas"], 0, ["380 000 años → 100–200 millones de años → 9000 millones de años."]);
  O("c16", 3, "Si la temperatura de un cuerpo negro se duplica, su λ<sub>máx</sub> (ley de Wien)…", ["se reduce a la mitad", "se duplica", "no cambia", "se reduce a la cuarta parte"], 0, ["λ_máx = b/T."]);
  R("r1", "Cite y explique dos evidencias experimentales de la expansión del universo y del Big Bang.",
    [{ t: "Corrimiento al rojo: las galaxias se alejan con v = H₀·d (efecto Doppler/expansión del espacio)", p: 0.25 }, { t: "Fondo cósmico de microondas: radiación de 2,7 K que llega de todas partes, luz de la recombinación (380 000 años)", p: 0.25 }, { t: "Abundancia de H y He (≈ 75 % y 25 %) acorde con la nucleosíntesis primordial", p: 0.25 }, { t: "Razona la consecuencia: el universo fue más denso y caliente (≈ 13 800 millones de años)", p: 0.25 }],
    ["Elige dos y di qué se mide y qué implica."], "Corrimiento al rojo (z > 0 en las galaxias lejanas, v = H₀d): el universo se expande, luego fue más pequeño y denso. Fondo de microondas (2,725 K): luz liberada en la recombinación a 380 000 años y enfriada por la expansión. También: 75 % H y 25 % He.");
  R("r2", "Explique el origen del fondo cósmico de microondas y por qué hoy está a 2,7 K y se detecta como microondas.",
    [{ t: "Hasta ≈ 380 000 años el universo era un plasma opaco (fotones atrapados por electrones libres)", p: 0.25 }, { t: "Recombinación a ≈ 3000 K: átomos neutros y la luz queda libre", p: 0.25 }, { t: "La expansión estira la longitud de onda ≈ 1100 veces: 3000 K → 2,725 K", p: 0.25 }, { t: "Wien: λ_máx = b/T ≈ 1 mm (microondas)", p: 0.25 }],
    ["Plasma → átomos → luz libre → expansión → Wien."], "La luz salió a ≈ 3000 K (λ_máx ≈ 1 μm) y la expansión ha multiplicado por ≈ 1100 su longitud de onda: hoy T = 2,725 K y λ_máx ≈ 1,06 mm: microondas.");
  R("r3", "¿Qué significa que las interacciones se separaron durante el enfriamiento del universo? Indique el orden y el momento aproximado.",
    [{ t: "A energías muy altas las cuatro interacciones serían una sola; al enfriarse se «congelan» como transiciones de fase", p: 0.25 }, { t: "Primero la gravedad (≈ 10⁻⁴³ s)", p: 0.25 }, { t: "Después la fuerte (≈ 10⁻³⁶ s)", p: 0.25 }, { t: "Por último la débil y la electromagnética (≈ 10⁻¹² s, Higgs)", p: 0.25 }],
    ["Orden y tiempos."], "Gravedad (10⁻⁴³ s) → fuerte (10⁻³⁶ s) → débil y electromagnética (10⁻¹² s). Solo la última está comprobada (W, Z y Higgs).");
  R("r4", "Explique por qué la fusión nuclear estelar solo libera energía hasta el hierro y cómo acaba una estrella masiva.",
    [{ t: "Curva de energía de enlace por nucleón con máximo en Fe-56 (≈ 8,8 MeV/nucleón)", p: 0.25 }, { t: "Fusionar núcleos más ligeros que el Fe libera energía (Δm < 0, E = mc²)", p: 0.25 }, { t: "El núcleo de hierro no produce energía: se colapsa y se produce una supernova", p: 0.25 }, { t: "El resto: estrella de neutrones o agujero negro según la masa", p: 0.25 }],
    ["Usa la curva de B/A del tema 10."], "El Fe-56 tiene la mayor B/A: fusionar hierro consume energía. El núcleo de una estrella masiva se llena de hierro, no sostiene la presión, colapsa y explota (supernova) dejando una estrella de neutrones o un agujero negro.");
  R("r5", "¿Qué son la materia oscura y la energía oscura y qué pruebas hay de ellas?",
    [{ t: "Materia oscura: ≈ 27 %, gravita pero no emite ni absorbe luz", p: 0.25 }, { t: "Pruebas: curvas de rotación planas, lentes gravitacionales, cúmulos", p: 0.25 }, { t: "Energía oscura: ≈ 68 %, acelera la expansión (supernovas, 1998)", p: 0.25 }, { t: "Materia ordinaria: solo ≈ 5 %", p: 0.25 }],
    ["Distingue qué hace cada una."], "Materia oscura: atrae, se detecta por su gravedad (curvas de rotación, lentes). Energía oscura: acelera la expansión (supernovas Ia lejanas). 5 % ordinaria, 27 % oscura, 68 % energía oscura.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Cronología del universo", ancha: true,
      tabla: { cab: ["Tiempo", "T", "Hito"], filas: [["10⁻⁴³ s", "10³² K", "Planck; se separa la gravedad"], ["10⁻³⁶–10⁻³² s", "10²⁸ K", "se separa la fuerte; inflación"], ["10⁻¹² s", "10¹⁵ K", "débil y electromagnética se separan"], ["10⁻⁵ s", "10¹² K", "quarks → hadrones"], ["1 s–3 min", "10¹⁰–10⁹ K", "nucleosíntesis: 75 % H, 25 % He"], ["380 000 años", "3000 K", "recombinación; fondo de microondas"], ["≈ 150 millones de años", "≈ 50 K", "primeras estrellas"], ["13 800 millones de años", "2,725 K", "hoy"]] } },
    { titulo: "Fórmulas del tema", ancha: true,
      tabla: { cab: ["Qué", "Fórmula"], filas: [["Ley de Hubble-Lemaître", "v = H₀·d (km/s/Mpc)"], ["Edad aproximada", "t ≈ 1/H₀ ≈ 1,4·10¹⁰ años"], ["Corrimiento al rojo", "z = (λ_obs − λ_emi)/λ_emi ≈ v/c"], ["Wien", "λ_máx·T = 2,898·10⁻³ m·K"], ["Temperatura y z", "T = 2,725·(1 + z) K"], ["Energía térmica", "E ≈ k_B·T (1 eV ↔ 11 600 K)"], ["Radio de Schwarzschild", "R_s = 2GM/c² ≈ 3 km·(M/M☉)"], ["Vida de una estrella", "t ≈ 10¹⁰ años·(M/M☉)⁻²ʼ⁵"]] } },
    { titulo: "Las tres evidencias del Big Bang",
      pasos: ["Expansión: v = H₀·d (corrimiento al rojo de las galaxias).", "Fondo de microondas: 2,725 K, luz de la recombinación (380 000 años).", "Abundancia: 75 % H, 25 % He (nucleosíntesis primordial)."],
      nota: "El Big Bang no es una explosión en un punto: es la expansión del espacio." },
    { titulo: "Final de una estrella según su masa", ancha: true,
      tabla: { cab: ["Masa", "Fusión hasta", "Final"], filas: [["&lt; 0,08 M☉", "—", "enana marrón"], ["0,08–8 M☉", "C y O", "enana blanca"], ["8–25 M☉", "hierro", "supernova + estrella de neutrones"], ["&gt; 25 M☉", "hierro", "supernova + agujero negro"]] } },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "H₀ = 70 → t = 1/70 = 0,014", bien: "pasar Mpc a km: t = 3,09·10¹⁹ km/(70 km/s) ≈ 4,4·10¹⁷ s ≈ 1,4·10¹⁰ años", por: "Las unidades deben simplificarse." },
        { mal: "λ_máx = b·T", bien: "λ_máx = b/T", por: "Wien: a más temperatura, menos longitud de onda." },
        { mal: "El Big Bang fue una explosión en un punto", bien: "fue la expansión del espacio en todos sus puntos", por: "No hay centro ni exterior." },
        { mal: "Las galaxias lejanas violan la relatividad al superar c", bien: "el espacio se estira; nada se mueve por él a más de c", por: "La relatividad limita el movimiento a través del espacio." },
        { mal: "Materia oscura = energía oscura", bien: "la primera atrae (27 %), la segunda acelera la expansión (68 %)", por: "Efectos opuestos." },
        { mal: "El Sol acabará como agujero negro", bien: "acabará como enana blanca (masa insuficiente)", por: "Hace falta > ≈ 25 M☉." }
      ] }
  ];

  var nuevas = B.parte.fis12a.nuevas;
  nuevas.push({ h: "13. Practica con actividades", html: env(
    "<p>Tres actividades cortas: ordena los hitos de la historia del universo, une cada hito con su momento y clasifica evidencias, contenido y finales estelares.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t12", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis12a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
