/* ============================================================
   Física II · ampliaciones · Tema 4 (parte B): Inducción electromagnética
   Ficha de un vistazo, datos de actividades, ejercicios, lámina y registro.
   Constantes: μ₀ = 4π·10⁻⁷ T·m/A; f de la red 50 Hz; g = 9,8 m/s² (en el ejercicio q8 se acepta también 9,81).
   Cada ejercicio tiene UNA respuesta correcta y las cifras las recalcula herramientas/verificar_fisica2_t4.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h;
  function w(n, ref) { return H.w(n, ref && "fisica2/t4/" + ref); }
  function env(h) { return "<div class='mv q3f'>" + h + "</div>"; }

  var resumen = [
    "<b>Φ = B·S·cos θ</b>, con θ el ángulo entre B y la <b>normal</b> a la superficie; se mide en weber (Wb = T·m²). Es máximo con B perpendicular a la espira y nulo con B paralelo a ella.",
    "<b>Faraday:</b> ε = −N·dΦ/dt (media: −N·ΔΦ/Δt). Sólo importa que el flujo <b>cambie</b> (por B, por S o por θ); un flujo grande pero constante no induce nada. En una gráfica Φ(t), ε es menos la pendiente.",
    "<b>Lenz:</b> la corriente inducida crea un campo que se opone a la <b>variación</b> del flujo (contrario al externo si el flujo aumenta, igual si disminuye); es la conservación de la energía. Varilla móvil: <b>ε = B·L·v</b>, I = ε/R y fuerza frenadora F = B·I·L.",
    "<b>Espira que gira</b> (ω = 2πf): Φ = N·B·S·cos ωt y <b>ε = N·B·S·ω·sen ωt</b>; ε₀ = N·B·S·ω y valor eficaz ε₀/√2. Φ y ε están desfasados 90°.",
    "<b>Transformador:</b> V₂/V₁ = N₂/N₁ = I₁/I₂ y P₁ = P₂ (ideal); sólo con alterna. Se transporta a alta tensión porque P_pérdida = I²R = P²R/V². <b>Autoinducción:</b> ε = −L·ΔI/Δt, E = ½LI²."
  ];

  var vistazo = {
    titulo: "Inducción electromagnética",
    autores: [
      { n: "Qué estudia", f: "cómo un flujo magnético que varía induce una fem y una corriente en un circuito", l: "Φ (Wb) · ε (V) · I (A) · L (H) · f (Hz) · N" },
      { n: "Faraday", f: "1831", l: "descubre la inducción con una bobina y un imán" },
      { n: "Henry", f: "1831", l: "la observa de forma independiente en EE. UU." },
      { n: "Lenz", f: "1834", l: "regla del sentido de la corriente inducida" },
      { n: "Maxwell", f: "1865", l: "unifica electricidad, magnetismo y luz" }
    ],
    obras: ["1 Wb = 1 T·m²", "1 V = 1 Wb/s", "1 H = 1 V·s/A", "μ₀ = 4π·10⁻⁷ T·m/A"],
    bloques: [
      { t: "Flujo magnético", frases: ["<b>Φ = B·S·cos θ</b> (θ entre B y la normal).", "Unidad: weber, 1 Wb = 1 T·m².", "Para N espiras: flujo total N·Φ."],
        tabla: { cab: ["θ", "Φ"], filas: [["0°", "B·S (máx.)"], ["90°", "0"], ["180°", "−B·S"]] } },
      { t: "Faraday y Lenz", frases: ["<b>ε = −N·dΦ/dt</b>; media: −N·ΔΦ/Δt.", "Sólo cuenta la variación (B, S o θ).", "Lenz: la corriente se opone a la variación del flujo."],
        tabla: { cab: ["Flujo", "B inducido"], filas: [["aumenta", "contrario al externo"], ["disminuye", "igual al externo"]] } },
      { t: "Varilla móvil", frases: ["<b>ε = B·L·v</b>; <b>I = ε/R</b>.", "Fuerza frenadora <b>F = B·I·L</b>, opuesta a v.", "Potencia: ε·I = F·v."] },
      { t: "Espira que gira", frases: ["<b>Φ = N·B·S·cos ωt</b>; <b>ε = N·B·S·ω·sen ωt</b>.", "<b>ε₀ = N·B·S·ω</b>; valor eficaz ε₀/√2.", "Φ máximo ⇒ ε = 0 (desfase de 90°)."],
        tabla: { cab: ["Posición", "Φ · ε"], filas: [["B ⊥ espira", "Φ máx. · ε = 0"], ["B ∥ espira", "Φ = 0 · ε máx."]] } },
      { t: "Transformador", frases: ["<b>V₂/V₁ = N₂/N₁ = I₁/I₂</b>; P₁ = P₂.", "Sólo corriente alterna.", "Alta tensión ⇒ menos I ⇒ menos pérdidas I²R."],
        tabla: { cab: ["Elevador", "Reductor"], filas: [["N₂ &gt; N₁", "N₂ &lt; N₁"], ["V₂ &gt; V₁, I₂ &lt; I₁", "V₂ &lt; V₁, I₂ &gt; I₁"]] } },
      { t: "Autoinducción", frases: ["<b>Φ = L·I</b>; <b>ε = −L·ΔI/Δt</b>.", "Solenoide: <b>L = μ₀N²S/ℓ</b>.", "Energía almacenada: <b>E = ½·L·I²</b>."] }
    ],
    resumen: [
      "La inducción necesita un flujo que <b>varíe</b>; el signo menos (Lenz) es la conservación de la energía.",
      "Espira girando: <b>ε₀ = N·B·S·ω</b>; el voltímetro marca el valor eficaz ε₀/√2.",
      "Transformador ideal: lo que sube en tensión baja en intensidad; con continua no funciona.",
      "Para mover una varilla (o un imán) hay que hacer trabajo: se convierte en energía eléctrica."
    ],
    conecta: [
      { con: "Tema 3 (campo magnético):", rel: "la fuerza de Lorentz explica ε = B·L·v; motor y generador son procesos inversos." },
      { con: "Tema 5 (ondas):", rel: "Maxwell: campos que varían se inducen entre sí y dan la onda electromagnética." },
      { con: "Mates II (derivadas, trigonometría) y FyQ I (energía, efecto Joule):", rel: "ε = −dΦ/dt; ε = ε₀ sen ωt; conservación de la energía." }
    ],
    claves: [
      ["Flujo magnético", "Φ = B·S·cos θ; número de «líneas» que atraviesan la superficie"],
      ["Weber (Wb)", "unidad de flujo: 1 Wb = 1 T·m² = 1 V·s"],
      ["Ley de Faraday", "ε = −N·dΦ/dt: la fem es menos la rapidez de variación del flujo"],
      ["Ley de Lenz", "la corriente inducida se opone a la variación del flujo que la produce"],
      ["Fem de movimiento", "ε = B·L·v para una varilla que se mueve perpendicular a B"],
      ["Valor eficaz", "valor de la continua que da la misma potencia: ε₀/√2"],
      ["Alternador", "bobina que gira en un campo y genera ε = ε₀·sen ωt"],
      ["Transformador", "dos bobinas sobre un núcleo: V₂/V₁ = N₂/N₁, sólo con alterna"],
      ["Autoinducción", "fem inducida en una bobina por la variación de su propia corriente"],
      ["Henrio (H)", "unidad de L: 1 H = 1 V·s/A"]
    ],
    cita: { txt: "El flujo manda: sin variación del flujo no hay fem; el signo menos garantiza que no se crea energía.", autor: "Dato para recordar", obra: "ε = −dΦ/dt" }
  };

  var datos = {
    quiz1: { titulo: "Test: inducción electromagnética", preguntas: [
      { q: "Una espira está en un campo magnético uniforme de 1 T que no cambia en el tiempo. La fem inducida es…", op: ["cero", "máxima, porque B es grande", "proporcional a B·S", "depende de la resistencia"], ok: 0, porque: "ε = −dΦ/dt: con Φ constante no hay fem, sea grande o pequeño." },
      { q: "El flujo de B a través de una espira es máximo cuando…", op: ["B es perpendicular al plano de la espira", "B es paralelo al plano de la espira", "B forma 45° con la normal", "la espira está en reposo"], ok: 0, porque: "Φ = B·S·cos θ vale B·S con θ = 0° (B ∥ normal ⇒ B ⊥ plano)." },
      { q: "Se acerca el polo norte de un imán a una espira. La cara de la espira que mira al imán se comporta como un polo…", op: ["norte (repele al imán)", "sur (atrae al imán)", "ninguno", "depende de la resistencia de la espira"], ok: 0, porque: "El flujo aumenta; el campo inducido es contrario ⇒ polo norte enfrente, que repele (Lenz)." },
      { q: "Una espira sale de una región con B entrando en el papel. La corriente inducida es…", op: ["horaria", "antihoraria", "nula", "alterna"], ok: 0, porque: "El flujo entrante disminuye; el campo inducido tiene el mismo sentido (entrante) ⇒ corriente horaria." },
      { q: "Una espira gira con ω constante en un B uniforme. En el instante en que Φ es máximo, la fem es…", op: ["cero", "máxima", "la mitad de la máxima", "negativa"], ok: 0, porque: "ε = −dΦ/dt y en un máximo de Φ la derivada vale 0 (ε = ε₀ sen ωt con cos ωt = 1)." },
      { q: "Si se duplica la frecuencia de giro de un alternador (con N, B y S fijos), ε₀…", op: ["se duplica", "se reduce a la mitad", "no cambia", "se cuadruplica"], ok: 0, porque: "ε₀ = N·B·S·ω es proporcional a ω." },
      { q: "¿Por qué no funciona un transformador con corriente continua?", op: ["porque el flujo es constante y no se induce fem", "porque no hay resistencia", "porque la corriente continua es muy débil", "porque el núcleo se funde"], ok: 0, porque: "Con I constante, Φ constante y dΦ/dt = 0 ⇒ ε₂ = 0." },
      { q: "Al transportar la misma potencia a una tensión diez veces mayor, las pérdidas por efecto Joule en la línea…", op: ["se dividen por 100", "se dividen por 10", "se multiplican por 10", "no cambian"], ok: 0, porque: "I = P/V baja 10 veces y P_pérd = I²R baja 100 veces." }
    ] },
    errores: { titulo: "¿Qué falla aquí?", preguntas: [
      { q: "«Una espira de 50 cm² a 30° del campo (el plano forma 30° con B) tiene Φ = B·S·cos 30°».", op: ["Debe usarse el ángulo con la normal: θ = 60° y Φ = B·S·cos 60°", "Es correcto", "Debe ser sen 60°", "Falta multiplicar por 2"], ok: 0, porque: "θ es el ángulo entre B y la normal, no con el plano." },
      { q: "«S = 40 cm², B = 0,5 T ⇒ Φ = 0,5·40 = 20 Wb».", op: ["Hay que pasar cm² a m²: 4·10⁻³ m² ⇒ Φ = 2·10⁻³ Wb", "Es correcto", "El flujo se mide en tesla", "Falta dividir entre 2"], ok: 0, porque: "1 cm² = 10⁻⁴ m²: error de unidades que cuesta 4 órdenes de magnitud." },
      { q: "«Un imán se aleja de la espira: el campo inducido es opuesto al del imán».", op: ["Si el flujo disminuye, el campo inducido tiene el mismo sentido que el del imán", "Es correcto: siempre es opuesto", "No hay campo inducido", "Depende del tamaño de la espira"], ok: 0, porque: "Lenz se opone a la variación: si baja el flujo, la espira intenta mantenerlo." },
      { q: "«La fem de una bobina de 100 espiras es ε = −ΔΦ/Δt, con ΔΦ de una sola espira».", op: ["Falta el factor N: ε = −N·ΔΦ/Δt", "Es correcto", "Sobra el signo", "Hay que dividir por N"], ok: 0, porque: "Las N espiras están en serie y las fem se suman." },
      { q: "«Una tensión alterna de 311 V de amplitud se mide con un voltímetro: marca 311 V».", op: ["Marca el valor eficaz: 311/√2 ≈ 220 V", "Marca 311·√2 V", "Marca 0 V (valor medio)", "Es correcto"], ok: 0, porque: "El voltímetro de alterna da el valor eficaz ε₀/√2." },
      { q: "«Si el transformador eleva la tensión de 220 V a 2 200 V, la intensidad también se multiplica por 10».", op: ["La intensidad se divide por 10: P = V·I se conserva", "Es correcto", "La intensidad no cambia", "Se multiplica por 100"], ok: 0, porque: "V₁I₁ = V₂I₂ en el transformador ideal." },
      { q: "«ε = N·B·S·sen(ωt) con f = 50 Hz, y ω = 50 rad/s».", op: ["ω = 2πf = 314 rad/s; no es la frecuencia en hercios", "Es correcto", "ω = f/2π", "ω = 100 rad/s"], ok: 0, porque: "Confundir f con ω es un error clásico: ω = 2π·f." }
    ] },
    tj1: { titulo: "Tarjetas: inducción electromagnética", cartas: [
      { a: "Flujo magnético (superficie plana, B uniforme)", b: "Φ = B·S·cos θ, θ entre B y la normal; 1 Wb = 1 T·m²" },
      { a: "Ley de Faraday-Henry", b: "ε = −N·dΦ/dt; media: ε = −N·ΔΦ/Δt" },
      { a: "Tres formas de variar el flujo", b: "cambiar B, cambiar S o cambiar el ángulo θ" },
      { a: "Ley de Lenz", b: "la corriente inducida se opone a la variación del flujo (conservación de la energía)" },
      { a: "Flujo aumenta / disminuye: campo inducido", b: "aumenta ⇒ contrario al externo; disminuye ⇒ del mismo sentido" },
      { a: "Fem en una varilla móvil", b: "ε = B·L·v; I = ε/R; F = B·I·L opuesta a v; P = ε·I = F·v" },
      { a: "Espira girando con ω", b: "Φ = N·B·S·cos ωt; ε = N·B·S·ω·sen ωt; ε₀ = N·B·S·ω" },
      { a: "Valor eficaz", b: "ε_ef = ε₀/√2 ≈ 0,707·ε₀ (220 V eficaces ⇒ 311 V de pico)" },
      { a: "Relación entre ω, f y T", b: "ω = 2πf = 2π/T" },
      { a: "Transformador ideal", b: "V₂/V₁ = N₂/N₁ = I₁/I₂; P₁ = P₂; sólo con alterna" },
      { a: "Pérdidas en una línea", b: "P = I²R = P²R/V²: tensión ×10 ⇒ pérdidas ÷100" },
      { a: "Autoinducción", b: "Φ = L·I; ε = −L·ΔI/Δt; 1 H = 1 V·s/A" },
      { a: "Autoinducción de un solenoide", b: "L = μ₀N²S/ℓ" },
      { a: "Energía de una bobina", b: "E = ½·L·I²" }
    ] },
    emp1: { titulo: "Magnitud y unidad", consigna: "Une cada magnitud con su unidad en el SI.", pares: [
      ["Flujo magnético Φ", "Wb = T·m²"],
      ["Fem inducida ε", "V = Wb/s"],
      ["Campo magnético B", "T"],
      ["Autoinducción L", "H = V·s/A"],
      ["Velocidad angular ω", "rad/s"],
      ["Frecuencia f", "Hz"]
    ] },
    cla1: { titulo: "¿Qué cambia el flujo?", consigna: "Clasifica cada situación según lo que varía en Φ = B·S·cos θ.", categorias: ["Varía B", "Varía S", "Varía θ"], items: [
      { t: "Se acerca un imán a una bobina fija", c: 0 }, { t: "Se conecta un electroimán que estaba apagado", c: 0 },
      { t: "Una varilla desliza por los carriles", c: 1 }, { t: "Una espira entra en la región del campo", c: 1 },
      { t: "Una espira gira en un campo uniforme", c: 2 }, { t: "Una dínamo de bicicleta en marcha", c: 2 }
    ] },
    orden1: { titulo: "Sentido de la corriente inducida: los pasos", consigna: "Ordena el método de la ley de Lenz.", items: [
      { t: "Identifica el campo externo que atraviesa la espira (⊗ o ⊙)." },
      { t: "Decide si el flujo aumenta o disminuye." },
      { t: "Si aumenta, el campo inducido es contrario; si disminuye, del mismo sentido." },
      { t: "Con la mano derecha, deduce el sentido de la corriente (pulgar en B inducido)." },
      { t: "Calcula el módulo con ε = −N·ΔΦ/Δt e I = ε/R." },
      { t: "Comprueba con la energía: la fuerza o el campo se opone al cambio." }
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
  var CTE = " (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A)";

  // ---- nivel 1
  X("a1", 1, "Una espira de 50 cm² está en un campo uniforme de 0,4 T, perpendicular a su plano. Calcula el flujo magnético.", "Φ =", 0.002, "Wb", ["S = 50 cm² = 5·10⁻³ m².", "Φ = B·S·cos 0° = 0,4·5·10⁻³."], "Φ = 2·10⁻³ Wb", { ph: "2*10^-3" });
  X("a2", 1, "Una espira de 0,02 m² está en un campo de 0,5 T y la normal forma 60° con el campo. Calcula el flujo.", "Φ =", 0.005, "Wb", ["Φ = B·S·cos θ = 0,5·0,02·cos 60°.", "cos 60° = 0,5."], "Φ = 5·10⁻³ Wb", { ph: "5*10^-3" });
  X("a4", 1, "El flujo que atraviesa una espira baja de 0,06 Wb a 0,02 Wb en 0,2 s. Calcula el módulo de la fem media inducida.", "|ε| =", 0.2, "V", ["ΔΦ = 0,02 − 0,06 = −0,04 Wb.", "|ε| = |ΔΦ|/Δt = 0,04/0,2."], "|ε| = 0,2 V", { ph: "0,2" });
  X("a5", 1, "Una bobina de 200 espiras ve cómo el flujo por espira varía 5 mWb en 0,1 s. Calcula el módulo de la fem inducida.", "|ε| =", 10, "V", ["ΔΦ = 5·10⁻³ Wb por espira.", "|ε| = N·ΔΦ/Δt = 200·5·10⁻³/0,1."], "|ε| = 10 V", { ph: "10" });
  X("a6", 1, "Una varilla de 0,5 m se mueve a 4 m/s perpendicularmente a un campo de 0,3 T (y a sí misma). Calcula la fem entre sus extremos.", "ε =", 0.6, "V", ["ε = B·L·v.", "= 0,3·0,5·4."], "ε = 0,6 V", { ph: "0,6" });
  X("a7", 1, "La varilla del ejercicio anterior (0,5 m, 4 m/s, perpendicular a un campo de 0,3 T) forma parte de un circuito cerrado de resistencia total 2 Ω. Calcula la intensidad.", "I =", 0.3, "A", ["ε = 0,6 V.", "I = ε/R = 0,6/2."], "I = 0,3 A", { ph: "0,3" });
  X("a8", 1, "Una bobina de 100 espiras y 0,05 m² gira a ω = 100 rad/s en un campo de 0,2 T. Calcula la fem máxima.", "ε₀ =", 100, "V", ["ε₀ = N·B·S·ω.", "= 100·0,2·0,05·100."], "ε₀ = 100 V", { ph: "100" });
  X("a9", 1, "Un alternador gira a 50 Hz. Calcula su velocidad angular.", "ω =", 314.159, "rad/s", ["ω = 2π·f = 2π·50."], "ω = 100π ≈ 314 rad/s", { ph: "314" });
  X("a10", 1, "Una tensión alterna tiene un valor máximo de 311 V. Calcula su valor eficaz.", "ε_ef =", 219.91, "V", ["ε_ef = ε₀/√2.", "= 311/1,414."], "ε_ef ≈ 220 V", { ph: "220" });
  X("a11", 1, "Un transformador tiene 1 000 espiras en el primario y 50 en el secundario, y su primario está a 230 V. Calcula la tensión del secundario.", "V₂ =", 11.5, "V", ["V₂ = V₁·N₂/N₁.", "= 230·50/1 000."], "V₂ = 11,5 V", { ph: "11,5" });
  X("a12", 1, "Un transformador reductor ideal de 220 V a 12 V alimenta un aparato por el que pasan 2 A. Calcula la intensidad en el primario.", "I₁ =", 0.10909, "A", ["P₂ = V₂·I₂ = 12·2 = 24 W = P₁.", "I₁ = P₁/V₁ = 24/220."], "I₁ ≈ 0,109 A", { ph: "0,109", tol: 0.01 });
  X("a13", 1, "Por una bobina de 0,5 H, la intensidad pasa de 0 a 2 A en 0,1 s. Calcula el módulo de la fem autoinducida.", "|ε| =", 10, "V", ["|ε| = L·ΔI/Δt.", "= 0,5·2/0,1."], "|ε| = 10 V", { ph: "10" });
  O("b1", 1, "Una espira está en un campo que entra en el papel (⊗) y crece. La corriente inducida es…", ["antihoraria", "horaria", "nula", "alterna"], 0, ["El flujo entrante aumenta ⇒ campo inducido saliente (⊙).", "⊙ en el interior ⇒ antihoraria."]);
  O("b2", 1, "Si el plano de una espira es paralelo al campo magnético, el flujo vale…", ["cero", "B·S", "−B·S", "B·S/2"], 0, ["La normal es perpendicular a B: θ = 90°, cos 90° = 0."]);
  O("b3", 1, "Se acerca el polo sur de un imán a una espira. La cara de la espira que lo mira se comporta como…", ["polo sur, que repele al imán", "polo norte, que lo atrae", "polo sur, que lo atrae", "no se comporta como ningún polo"], 0, ["El flujo aumenta; el campo inducido se opone: un polo sur enfrente de otro sur se repelen."]);
  O("b4", 1, "El transformador funciona sólo con…", ["corriente alterna", "corriente continua", "ambas", "ninguna: es un condensador"], 0, ["Necesita un flujo que varíe con el tiempo."]);
  V("v1", 1, "Si por una espira pasa un flujo grande pero constante, se induce una fem grande.", false, ["ε = −dΦ/dt: Φ constante ⇒ ε = 0", "ε = B·S siempre", "ε es proporcional a Φ", "depende de la resistencia"], 0, ["Sólo importa cómo cambia el flujo."]);
  V("v2", 1, "La corriente inducida siempre crea un campo magnético de sentido contrario al campo externo.", false, ["si el flujo disminuye, el campo inducido tiene el mismo sentido que el externo", "es verdad siempre", "sólo es contraria con imanes", "es perpendicular al externo"], 0, ["Lenz se opone a la variación del flujo, no al campo."]);
  V("v3", 1, "La unidad de flujo magnético en el SI es el weber (Wb), igual a 1 T·m².", true, ["Φ = B·S: tesla por metro cuadrado", "es igual a 1 V", "es igual a 1 A·m", "es igual a 1 N/C"], 0, ["Φ = B·S ⇒ [T]·[m²]."]);

  // ---- nivel 2
  M("p1", 2, "Una espira circular de 5 cm de radio, perpendicular a un campo magnético, ve crecer éste uniformemente de 0 a 0,8 T en 0,4 s. Su resistencia es 0,5 Ω. Calcula: a) la fem inducida (módulo); b) la intensidad.",
    [Nn("a) |ε| =", 0.015708, "V", { ph: "1,57*10^-2" }), Nn("b) I =", 0.031416, "A", { ph: "3,14*10^-2" })],
    ["a) S = π·0,05² = 7,85·10⁻³ m²; ΔΦ = 0,8·7,85·10⁻³ = 6,28·10⁻³ Wb; |ε| = ΔΦ/Δt = 6,28·10⁻³/0,4.", "b) I = ε/R = 1,57·10⁻²/0,5."], "|ε| = 1,57·10⁻² V · I = 3,14·10⁻² A");
  X("p2", 2, "Una espira rectangular de 20 cm × 30 cm sale completamente de una región de campo uniforme de 0,5 T (perpendicular al plano) en 0,3 s. Calcula la fem media inducida (módulo).", "|ε| =", 0.1, "V", ["S = 0,2·0,3 = 0,06 m²; Φ inicial = 0,5·0,06 = 0,03 Wb; Φ final = 0.", "|ε| = 0,03/0,3."], "|ε| = 0,1 V", { ph: "0,1" });
  M("p3", 2, "Una bobina de 50 espiras y 100 cm² gira a 50 Hz en un campo de 0,4 T. Calcula: a) la fem máxima; b) la fem eficaz.",
    [Nn("a) ε₀ =", 62.832, "V", { ph: "62,8" }), Nn("b) ε_ef =", 44.429, "V", { ph: "44,4" })],
    ["a) ω = 2π·50 = 314,2 rad/s; ε₀ = N·B·S·ω = 50·0,4·0,01·314,2.", "b) ε_ef = ε₀/√2 = 62,83/1,414."], "ε₀ = 62,8 V · ε_ef = 44,4 V");
  X("p4", 2, "La fem de un alternador es ε(t) = 20·sen(100π·t) en voltios. Calcula su valor en t = 1/300 s.", "ε =", 17.3205, "V", ["Argumento: 100π/300 = π/3 rad (60°).", "ε = 20·sen 60° = 20·0,866."], "ε ≈ 17,3 V", { ph: "17,3" });
  X("p5", 2, "Un alternador de 50 Hz da una fem máxima de 311 V. Calcula la fem en t = 2,5 ms (en t = 0 vale cero y es creciente).", "ε =", 219.91, "V", ["ω = 100π; ωt = 100π·0,0025 = π/4.", "ε = 311·sen 45° = 311·0,7071."], "ε ≈ 220 V", { ph: "220" });
  M("p6", 2, "Una varilla de 0,4 m se mueve a 6 m/s sobre carriles unidos por una resistencia de 3 Ω, en un campo perpendicular de 0,5 T. Calcula: a) la fem; b) la intensidad; c) la fuerza magnética sobre la varilla.",
    [Nn("a) ε =", 1.2, "V", { ph: "1,2" }), Nn("b) I =", 0.4, "A", { ph: "0,4" }), Nn("c) F =", 0.08, "N", { ph: "0,08" })],
    ["a) ε = B·L·v = 0,5·0,4·6.", "b) I = ε/R = 1,2/3.", "c) F = B·I·L = 0,5·0,4·0,4."], "ε = 1,2 V · I = 0,4 A · F = 0,08 N (opuesta a v)");
  X("p8", 2, "El flujo a través de una espira varía con el tiempo como Φ(t) = 0,5·t² − 0,2·t (Wb, t en s). Calcula la fem instantánea en t = 2 s (con su signo).", "ε =", -1.8, "V", ["ε = −dΦ/dt = −(t − 0,2).", "En t = 2 s: −(2 − 0,2) = −1,8."], "ε = −1,8 V", { ph: "-1,8" });
  X("p9", 2, "Un transformador reductor debe convertir 220 V en 12 V y el secundario tiene 60 espiras. ¿Cuántas espiras debe tener el primario?", "N₁ =", 1100, "espiras", ["N₁/N₂ = V₁/V₂ = 220/12.", "N₁ = 60·220/12."], "N₁ = 1 100 espiras", { ph: "1100" });
  M("p10", 2, "Un transformador ideal tiene 2 300 espiras en el primario (230 V) y 100 en el secundario, conectado a una resistencia de 5 Ω. Calcula: a) V₂; b) I₂; c) I₁.",
    [Nn("a) V₂ =", 10, "V", { ph: "10" }), Nn("b) I₂ =", 2, "A", { ph: "2" }), Nn("c) I₁ =", 0.086957, "A", { ph: "0,087", tol: 0.01 })],
    ["a) V₂ = 230·100/2 300 = 10 V.", "b) I₂ = V₂/R = 10/5.", "c) P₂ = 10·2 = 20 W = P₁ ⇒ I₁ = 20/230."], "V₂ = 10 V · I₂ = 2 A · I₁ ≈ 0,087 A");
  M("p11", 2, "Una central transporta 10 MW por una línea de 5 Ω. Calcula la potencia perdida si se transporta a: a) 100 kV; b) 10 kV.",
    [Nn("a) P_pérd (100 kV) =", 50000, "W", { ph: "5*10^4" }), Nn("b) P_pérd (10 kV) =", 5000000, "W", { ph: "5*10^6" })],
    ["a) I = 10⁷/10⁵ = 100 A; P = I²R = 100²·5.", "b) I = 10⁷/10⁴ = 1 000 A; P = 1 000²·5 = 5·10⁶ W: la mitad de la potencia."], "P₁₀₀ₖᵥ = 5·10⁴ W · P₁₀ₖᵥ = 5·10⁶ W (50 %)");
  M("p12", 2, "Un solenoide de 1 000 espiras, 10 cm² de sección y 0,5 m de longitud se recorre por una intensidad que pasa de 0 a 3 A en 10 ms." + CTE + " Calcula: a) su autoinducción; b) el módulo de la fem autoinducida.",
    [Nn("a) L =", 0.0025133, "H", { ph: "2,51*10^-3" }), Nn("b) |ε| =", 0.75398, "V", { ph: "0,754" })],
    ["a) L = μ₀N²S/ℓ = 4π·10⁻⁷·10⁶·10⁻³/0,5.", "b) |ε| = L·ΔI/Δt = 2,513·10⁻³·3/0,01."], "L = 2,51·10⁻³ H · |ε| = 0,754 V");
  X("p13", 2, "Calcula la energía almacenada en una bobina de 0,2 H por la que circulan 3 A.", "E =", 0.9, "J", ["E = ½·L·I² = 0,5·0,2·9."], "E = 0,9 J", { ph: "0,9" });
  X("p14", 2, "Una espira de 0,03 m² gira en un campo de 0,6 T desde la posición perpendicular al campo hasta la paralela en 0,05 s. Calcula la fem media (módulo).", "|ε| =", 0.36, "V", ["Φ inicial = 0,6·0,03 = 0,018 Wb; final = 0.", "|ε| = 0,018/0,05."], "|ε| = 0,36 V", { ph: "0,36" });
  X("p15", 2, "Una bobina de 100 espiras de 100 cm² está en un campo perpendicular B(t) = 0,2 + 0,5·t (T). Calcula el módulo de la fem inducida.", "|ε| =", 0.5, "V", ["ε = −N·S·dB/dt = −100·0,01·0,5.", "S = 100 cm² = 0,01 m²."], "|ε| = 0,5 V (constante)", { ph: "0,5" });
  X("p16", 2, "Una varilla de 0,5 m se mueve perpendicularmente a un campo de 0,2 T y se mide entre sus extremos 0,4 V. Calcula su velocidad.", "v =", 4, "m/s", ["ε = B·L·v ⇒ v = ε/(B·L).", "= 0,4/(0,2·0,5)."], "v = 4 m/s", { ph: "4" });
  M("p17", 2, "El flujo en una bobina de una espira varía así: de 0 a 0,04 Wb entre 0 y 2 s, constante entre 2 y 4 s, y de 0,04 a −0,02 Wb entre 4 y 6 s. Calcula la fem (con signo) en: a) el tramo 0–2 s; b) el tramo 4–6 s. En el tramo 2–4 s, razona que vale 0.",
    [Nn("a) ε (0–2 s) =", -0.02, "V", { ph: "-0,02" }), Nn("b) ε (4–6 s) =", 0.03, "V", { ph: "0,03" })],
    ["a) ε = −ΔΦ/Δt = −0,04/2 = −0,02 V.", "b) ΔΦ = −0,02 − 0,04 = −0,06 Wb; ε = 0,06/2 = +0,03 V.", "En 2–4 s Φ es constante ⇒ ε = 0."], "ε₁ = −0,02 V · ε₂ = 0 · ε₃ = +0,03 V");
  O("b5", 2, "Si Φ(t) es una parábola (Φ = a·t²), la fem inducida en función del tiempo es…", ["una recta que pasa por el origen", "una constante", "otra parábola", "una senoide"], 0, ["ε = −dΦ/dt = −2a·t."]);
  O("b6", 2, "Una espira gira con frecuencia f. Si se duplica f manteniendo N, B y S, la fem máxima…", ["se duplica", "se reduce a la mitad", "no cambia", "se cuadruplica"], 0, ["ε₀ = N·B·S·ω y ω = 2πf."]);
  V("v4", 2, "Una tensión alterna de 311 V de amplitud equivale (en potencia en una resistencia) a una continua de 220 V.", true, ["ε_ef = ε₀/√2 = 311/1,414 ≈ 220 V", "siempre coinciden valor máximo y eficaz", "ε_ef = ε₀·√2", "ε_ef = ε₀/2"], 0, ["Valor eficaz."]);
  V("v5", 2, "Un transformador elevador ideal aumenta la potencia que llega al secundario respecto a la del primario.", false, ["P₂ = P₁: sube V pero baja I", "P₂ = P₁·N₂/N₁", "la potencia se multiplica por la tensión", "siempre se gana energía si N₂ &gt; N₁"], 0, ["La energía se conserva."]);

  // ---- nivel 3
  M("q1", 3, "Una varilla de 0,5 m se desplaza a 5 m/s por dos carriles horizontales conectados por una resistencia de 2 Ω, en un campo vertical de 0,4 T. Calcula: a) la fem; b) la intensidad; c) la fuerza que hay que aplicar para mantener v constante; d) la potencia que se disipa en la resistencia.",
    [Nn("a) ε =", 1, "V", { ph: "1" }), Nn("b) I =", 0.5, "A", { ph: "0,5" }), Nn("c) F =", 0.1, "N", { ph: "0,1" }), Nn("d) P =", 0.5, "W", { ph: "0,5" })],
    ["a) ε = B·L·v = 0,4·0,5·5.", "b) I = ε/R = 1/2.", "c) F = B·I·L = 0,4·0,5·0,5.", "d) P = ε·I = 0,5 W = F·v = 0,1·5."], "ε = 1 V · I = 0,5 A · F = 0,1 N · P = 0,5 W");
  M("q2", 3, "Una bobina de 100 espiras de 10 cm × 20 cm gira a 3 000 rpm en un campo de 0,5 T; en t = 0 es perpendicular al campo. Calcula: a) ω; b) ε₀; c) ε en t = 1 ms; d) ε_ef.",
    [Nn("a) ω =", 314.159, "rad/s", { ph: "314" }), Nn("b) ε₀ =", 314.159, "V", { ph: "314" }), Nn("c) ε(1 ms) =", 97.0806, "V", { ph: "97,1" }), Nn("d) ε_ef =", 222.144, "V", { ph: "222" })],
    ["a) ω = 3 000·2π/60 = 100π rad/s.", "b) S = 0,02 m²; ε₀ = 100·0,5·0,02·314,16.", "c) ωt = 0,314 rad (18°); ε = 314,16·sen 18°.", "d) ε₀/√2."], "ω = 314 rad/s · ε₀ = 314 V · ε(1 ms) = 97,1 V · ε_ef = 222 V");
  X("q3", 3, "Una bobina de 20 espiras de 25 cm² está en un campo uniforme de 0,8 T. Inicialmente su normal forma 60° con el campo y gira hasta que la normal es paralela a B, en 0,1 s. Calcula la fem media (módulo).", "|ε| =", 0.2, "V", ["Φ₁ = N·B·S·cos 60° = 20·0,8·0,0025·0,5 = 0,02 Wb.", "Φ₂ = N·B·S = 0,04 Wb. ΔΦ = 0,02 Wb.", "|ε| = 0,02/0,1."], "|ε| = 0,2 V", { ph: "0,2" });
  M("q4", 3, "Una espira cuadrada de 20 cm de lado y 0,2 Ω de resistencia está en un campo perpendicular B(t) = 0,1·t² (T, t en s). Calcula en t = 3 s: a) el módulo de la fem inducida; b) la intensidad.",
    [Nn("a) |ε| =", 0.024, "V", { ph: "0,024" }), Nn("b) I =", 0.12, "A", { ph: "0,12" })],
    ["S = 0,04 m². Φ = 0,1·t²·0,04 = 4·10⁻³·t².", "a) |ε| = dΦ/dt = 8·10⁻³·t = 0,024 V.", "b) I = 0,024/0,2."], "|ε| = 0,024 V · I = 0,12 A");
  M("q5", 3, "Una central genera 5 MW a 10 kV y los eleva a 200 kV para transportarlos por una línea de 40 Ω. Calcula: a) la relación N₂/N₁ del transformador; b) la intensidad en la línea; c) la potencia perdida; d) el porcentaje que representa.",
    [Nn("a) N₂/N₁ =", 20, "", { ph: "20" }), Nn("b) I =", 25, "A", { ph: "25" }), Nn("c) P_pérd =", 25000, "W", { ph: "2,5*10^4" }), Nn("d) pérdida =", 0.5, "%", { ph: "0,5" })],
    ["a) N₂/N₁ = V₂/V₁ = 200/10.", "b) I = P/V = 5·10⁶/2·10⁵.", "c) P = I²R = 25²·40.", "d) 25·10³/5·10⁶ = 0,5 %."], "N₂/N₁ = 20 · I = 25 A · P = 2,5·10⁴ W · 0,5 %");
  M("q6", 3, "Al abrir un interruptor, la intensidad de 5 A que circula por una bobina de 0,8 H cae a cero en 2 ms. Calcula: a) el módulo de la fem autoinducida media; b) la energía que almacenaba la bobina.",
    [Nn("a) |ε| =", 2000, "V", { ph: "2000" }), Nn("b) E =", 10, "J", { ph: "10" })],
    ["a) |ε| = L·ΔI/Δt = 0,8·5/0,002.", "b) E = ½·0,8·5² = 10 J."], "|ε| = 2 000 V (por eso las chispas) · E = 10 J");
  O("q7", 3, "Una varilla se mueve hacia la izquierda sobre unos carriles, en un campo que entra en el papel (⊗), con el circuito cerrado a su izquierda. La corriente inducida en el circuito es…", ["horaria (hacia abajo en la varilla)", "antihoraria (hacia arriba en la varilla)", "horaria (hacia arriba en la varilla)", "no hay corriente"], 0, ["El circuito se encoge: el flujo entrante disminuye ⇒ el campo inducido es entrante ⇒ corriente horaria.", "Comprobación: v × B = (−x) × (−z) = −y: hacia abajo en la varilla."]);
  X("q8", 3, "Una varilla de 50 g y 0,4 m cae por dos carriles verticales unidos por una resistencia de 0,1 Ω, en un campo horizontal de 0,5 T perpendicular al plano de los carriles. Calcula la velocidad límite (cuando F magnética = peso). Usa g = 9,8 m/s².", "v lím =", 1.225, "m/s", ["Equilibrio: B·I·L = m·g con I = B·L·v/R.", "v = m·g·R/(B²L²) = 0,05·9,8·0,1/(0,25·0,16)."], "v ≈ 1,23 m/s (con g = 9,81: 1,226 m/s)", { ph: "1,225" });
  X("q9", 3, "Un alternador de 50 Hz produce ε = ε₀·sen ωt. ¿En qué primer instante t > 0 la fem vale la mitad de su máximo?", "t =", 0.0016667, "s", ["sen ωt = 1/2 ⇒ ωt = π/6 (30°).", "t = π/6/(100π) = 1/600 s = T/12."], "t = 1/600 s ≈ 1,67 ms", { ph: "1,67*10^-3" });
  R("c1", "Enuncie la ley de Lenz y, con ella, razone el sentido de la corriente inducida en una espira cuando se le acerca el polo norte de un imán.",
    [{ t: "Enuncia Lenz: la corriente inducida se opone a la variación del flujo", p: 0.25 }, { t: "Dice que el flujo (que entra por la cara) aumenta al acercar el imán", p: 0.25 }, { t: "El campo inducido es contrario ⇒ la cara enfrentada es polo norte (repulsión)", p: 0.25 }, { t: "Sentido con la mano derecha y relación con la conservación de la energía", p: 0.25 }],
    ["Método de cuatro pasos."], "Lenz: la corriente inducida crea un campo que se opone a la variación del flujo. Al acercar el polo norte el flujo aumenta, así que el campo inducido es contrario: la cara de la espira se comporta como un polo norte y repele al imán; la mano derecha da el sentido de la corriente. Si no se opusiera, se crearía energía de la nada.");
  R("c2", "¿Por qué un transformador no funciona con corriente continua? ¿Y por qué se transporta la energía eléctrica a alta tensión?",
    [{ t: "Con continua Φ es constante y dΦ/dt = 0 ⇒ no hay fem en el secundario", p: 0.25 }, { t: "Con P = V·I fija, al aumentar V disminuye I", p: 0.25 }, { t: "Las pérdidas por efecto Joule son I²R", p: 0.25 }, { t: "Por tanto, V×10 ⇒ pérdidas ÷100 (elevador y reductor)", p: 0.25 }],
    ["Ley de Faraday y P = I²R."], "Un transformador necesita un flujo variable: con continua dΦ/dt = 0 y no se induce fem. Se transporta a alta tensión porque, con P = V·I fija, subir V baja I y las pérdidas por efecto Joule, I²R, disminuyen con el cuadrado.");
  R("c3", "Indique tres formas de inducir una fem en una espira dentro de un campo magnético y explique cómo se genera corriente alterna.",
    [{ t: "Escribe Φ = B·S·cos θ", p: 0.25 }, { t: "Tres formas: variar B, variar S, variar θ", p: 0.25 }, { t: "Alterna: espira que gira con ω constante, Φ = B·S·cos ωt", p: 0.25 }, { t: "ε = −dΦ/dt = B·S·ω·sen ωt (senoidal, ε₀ = N·B·S·ω)", p: 0.25 }],
    ["Tres variables en Φ."], "Como Φ = B·S·cos θ, la fem se induce variando B, S o θ. Si la espira gira con ω constante, θ = ωt y ε = −dΦ/dt = N·B·S·ω·sen ωt: una fem senoidal, es decir, corriente alterna.");
  R("c4", "Una varilla se mueve con velocidad constante sobre unos carriles en un campo magnético. Razone por qué hay que hacer una fuerza para mantener la velocidad y haga el balance de energía.",
    [{ t: "Hay fem ε = B·L·v y corriente I = ε/R", p: 0.25 }, { t: "La corriente sufre una fuerza F = B·I·L opuesta a v (Lenz)", p: 0.25 }, { t: "Para mantener v hay que aplicar una fuerza igual y contraria", p: 0.25 }, { t: "El trabajo mecánico F·v coincide con ε·I disipada en R (conservación de la energía)", p: 0.25 }],
    ["Dos potencias que coinciden."], "La fem B·L·v genera una corriente I; sobre ella actúa F = B·I·L opuesta a v, de modo que hay que empujar con esa fuerza. La potencia mecánica F·v coincide con la potencia eléctrica ε·I disipada en la resistencia: la energía se conserva.");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Inducción: fórmulas clave", ancha: true,
      tabla: { cab: ["Situación", "Expresión"], filas: [
        ["Flujo", "Φ = B·S·cos θ (Wb)"], ["Ley de Faraday", "ε = −N·ΔΦ/Δt"], ["Varilla móvil", "ε = B·L·v; F = B·I·L"],
        ["Espira que gira", "ε = N·B·S·ω·sen ωt"], ["Valor eficaz", "ε_ef = ε₀/√2"], ["Transformador ideal", "V₂/V₁ = N₂/N₁ = I₁/I₂"],
        ["Pérdidas en la línea", "P = I²R = P²R/V²"], ["Autoinducción", "ε = −L·ΔI/Δt; E = ½LI²"]
      ] } },
    { titulo: "Sentido de la corriente (Lenz)", ancha: true,
      tabla: { cab: ["B externo y flujo", "Corriente"], filas: [
        ["⊗ aumenta", "antihoraria"], ["⊗ disminuye", "horaria"], ["⊙ aumenta", "horaria"], ["⊙ disminuye", "antihoraria"]
      ] } },
    { titulo: "Resolver un problema de inducción",
      pasos: ["Escribe Φ(t) con B, S y θ.", "Usa ε = −N·dΦ/dt (deriva o toma ΔΦ/Δt).", "Pasa a SI: cm² a m², mT a T.", "I = ε/R si piden corriente.", "Sentido con Lenz (aumenta/disminuye)."],
      nota: "Φ constante ⇒ ε = 0, aunque Φ sea grande." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "θ = ángulo entre B y el plano", bien: "θ es el ángulo con la normal", por: "Φ = B·S·cos θ." },
        { mal: "cm² sin pasar a m²", bien: "1 cm² = 10⁻⁴ m²", por: "Unidades del SI." },
        { mal: "El campo inducido siempre es opuesto al externo", bien: "Opuesto a la variación del flujo", por: "Si el flujo disminuye, refuerza." },
        { mal: "ε₀ = N·B·S, sin ω", bien: "ε₀ = N·B·S·ω", por: "ε = −dΦ/dt." },
        { mal: "Usar f en lugar de ω", bien: "ω = 2πf", por: "En sen ωt va ω." },
        { mal: "Transformador con corriente continua", bien: "Sólo funciona con alterna", por: "Hace falta dΦ/dt ≠ 0." }
      ] }
  ];

  // ---------------------------------------------------------------- sección final de práctica
  var nuevas = B.parte.fis4a.nuevas;
  nuevas.push({ h: "11. Practica con actividades", html: env(
    "<p>Tres actividades cortas para fijar unidades, distinguir qué variable hace cambiar el flujo y el método de la ley de Lenz.</p>" +
    w("emparejar", "emp1") + w("clasificar", "cla1") + w("orden", "orden1")) });

  B.registrar("fisica2", "t4", {
    resumen: resumen,
    vistazo: vistazo,
    secciones: B.parte.fis4a.secciones,
    nuevas: nuevas,
    datos: datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
