/* ============================================================
   Historia de España · ampliaciones · Tema 6 (parte D)
   Ejercicios, lámina y registro. Cada ejercicio de opción tiene UNA respuesta correcta y todas las fechas se contrastan con la
   tabla HECHOS de herramientas/verificar_historia_esp_t6.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  var A = B.parte.hesp6a;

  var N = [];
  function O(id, nv, enun, ops, ok, pasos, res, et) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "opcion", etiqueta: et || "Tu respuesta", opciones: ops, ok: ok }, pasos: pasos, resultado: res || ops[ok] });
  }
  function C(et, ops, ok) { return { tipo: "opcion", etiqueta: et, opciones: ops, ok: ok }; }
  function M(id, nv, enun, campos, pasos, res) { N.push({ id: id, nivel: nv, enunciado: enun, check: campos, pasos: pasos, resultado: res }); }
  var VF = ["Verdadero", "Falso"];
  function V(id, nv, enun, ver, justif, ok, pasos, res) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: [C("¿Verdadero o falso?", VF, ver ? 0 : 1), C("Justificación", justif, ok)], pasos: pasos, resultado: res });
  }
  function T(id, nv, enun, et, valores, pasos, res) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "texto", etiqueta: et, valores: valores }, pasos: pasos, resultado: res || valores[0] });
  }
  function R(id, enun, filas, items, pasos, res) {
    N.push({ id: id, nivel: 3, enunciado: enun, check: { tipo: "rubrica", etiqueta: "Tu respuesta", filas: filas, items: items }, pasos: pasos, resultado: res });
  }
  function NU(id, nv, enun, valor, pasos) {
    N.push({ id: id, nivel: nv, enunciado: enun, check: { tipo: "num", etiqueta: "Años", valor: valor, unidad: "años" }, pasos: pasos, resultado: valor + " años" });
  }

  // ---- nivel 1
  O("hg1", 1, "¿Quién fue la regente durante la minoría de edad de Isabel II?", ["María Cristina", "María Luisa de Parma", "Luisa Fernanda", "Eugenia de Montijo"], 0, ["Era la madre de Isabel II y regente desde 1833 hasta 1840."]);
  O("hg2", 1, "¿Qué convenio puso fin a la Primera Guerra Carlista en el norte?", ["El Convenio de Vergara", "El Tratado de Fontainebleau", "El Pacto de Ostende", "El Concordato de 1851"], 0, ["Lo firmaron Maroto y Espartero en 1839."]);
  T("hg3", 1, "Completa: el Convenio de Vergara se firmó en el año ______.", "Año =", ["1839"], ["31 de agosto de 1839."]);
  O("hg4", 1, "El lema «Dios, Patria, Rey y Fueros» corresponde a…", ["los carlistas", "los progresistas", "los demócratas", "los republicanos federales"], 0, ["Resume el programa carlista: religión, tradición, rey absoluto y fueros."]);
  T("hg5", 1, "Completa: la desamortización de 1836 lleva el nombre de Juan Álvarez ______.", "Apellido =", ["Mendizábal"], ["Fue presidente del gobierno desde septiembre de 1835."]);
  M("hg6", 1, "Empareja cada personaje con su papel.", [
    C("Zumalacárregui", ["Organiza la guerrilla carlista en el norte", "Firma el Convenio de Vergara por los carlistas", "Es regente de España de 1841 a 1843", "Dirige la desamortización de 1836"], 0),
    C("Maroto", ["Organiza la guerrilla carlista en el norte", "Firma el Convenio de Vergara por los carlistas", "Es regente de España de 1841 a 1843", "Dirige la desamortización de 1836"], 1),
    C("Espartero", ["Organiza la guerrilla carlista en el norte", "Firma el Convenio de Vergara por los carlistas", "Es regente de España de 1841 a 1843", "Dirige la desamortización de 1836"], 2),
    C("Mendizábal", ["Organiza la guerrilla carlista en el norte", "Firma el Convenio de Vergara por los carlistas", "Es regente de España de 1841 a 1843", "Dirige la desamortización de 1836"], 3)],
    ["Zumalacárregui, guerrilla; Maroto, Vergara; Espartero, regente; Mendizábal, desamortización."], "Zumalacárregui–guerrilla; Maroto–Vergara; Espartero–regencia; Mendizábal–desamortización");
  O("hg7", 1, "¿En qué año se aprobó el Estatuto Real?", ["1834", "1812", "1837", "1845"], 0, ["10 de abril de 1834, con Martínez de la Rosa."]);
  O("hg8", 1, "¿Qué cuerpo se creó en 1844 para vigilar el campo y los caminos?", ["La Guardia Civil", "La Milicia Nacional", "Los Cien Mil Hijos de San Luis", "La Junta Central"], 0, ["Lo fundó el duque de Ahumada durante la Década Moderada."]);
  T("hg9", 1, "Completa: el Concordato con la Santa Sede se firmó en el año ______.", "Año =", ["1851"], ["Cerró el conflicto con la Iglesia por la desamortización."]);
  O("hg10", 1, "¿Quién redactó el Manifiesto de Manzanares de 1854?", ["Cánovas del Castillo", "Narváez", "Espartero", "Prim"], 0, ["Era un joven político, futuro artífice de la Restauración."]);
  O("hg11", 1, "¿En qué año se aprobó la Ley Madoz?", ["1855", "1836", "1869", "1851"], 0, ["1 de mayo de 1855, en el Bienio Progresista."]);
  T("hg12", 1, "Completa: la Revolución Gloriosa estalló en el año ______.", "Año =", ["1868"], ["Septiembre de 1868: Cádiz y Alcolea."]);
  O("hg13", 1, "¿Qué príncipe italiano fue elegido rey de España en 1870?", ["Amadeo de Saboya", "Leopoldo de Hohenzollern", "Carlos VII", "Alfonso de Borbón"], 0, ["Reinó como Amadeo I de 1871 a 1873."]);
  O("hg14", 1, "¿Quién fue el primer presidente de la Primera República?", ["Estanislao Figueras", "Emilio Castelar", "Nicolás Salmerón", "Francisco Serrano"], 0, ["Figueras presidió de febrero a junio de 1873."]);
  O("hg15", 1, "¿Qué general disolvió las Cortes republicanas el 3 de enero de 1874?", ["Pavía", "Martínez Campos", "Prim", "Narváez"], 0, ["Pavía era capitán general de Madrid."]);

  // ---- nivel 2
  V("hg16", 2, "Los carlistas ganaron la Primera Guerra Carlista.", false, [
    "Es falso: ganaron los isabelinos y el Convenio de Vergara reconoció a Isabel II.",
    "Es falso: la guerra terminó en empate sin acuerdo.",
    "Es verdadero: Carlos llegó a Madrid.",
    "Es verdadero: Vergara dio la corona a Carlos."], 0, ["Carlos no entró en Madrid: la Expedición Real de 1837 fracasó. Vergara (1839) pone fin a la guerra con la victoria isabelina."], "Falso: ganó Isabel II");
  V("hg17", 2, "El Estatuto Real de 1834 fue una carta otorgada por la regente.", true, [
    "Es verdadero: la regente lo concede, sin proclamar la soberanía nacional.",
    "Es verdadero: lo aprobaron unas Cortes constituyentes.",
    "Es falso: fue un pacto entre progresistas y moderados.",
    "Es falso: lo impuso Espartero."], 0, ["Carta otorgada = concedida desde arriba, no votada por una asamblea constituyente."], "Verdadero: carta otorgada");
  V("hg18", 2, "La desamortización de Mendizábal repartió las tierras de la Iglesia entre los campesinos pobres.", false, [
    "Es falso: se vendieron en subasta y las compraron los que tenían dinero.",
    "Es falso: no se vendió ninguna tierra.",
    "Es verdadero: los jornaleros se hicieron propietarios.",
    "Es verdadero: se entregaron gratis."], 0, ["Se subastaron; los compradores fueron nobles, burgueses y grandes propietarios."], "Falso: concentró la propiedad");
  V("hg19", 2, "En la Constitución de 1845 la soberanía es compartida entre el rey y las Cortes.", true, [
    "Es verdadero: es el principio de los moderados.",
    "Es verdadero: la soberanía es nacional.",
    "Es falso: reside solo en el rey absoluto.",
    "Es falso: reside solo en las Cortes."], 0, ["Los moderados sustituyen la soberanía nacional por la soberanía compartida."], "Verdadero: soberanía compartida");
  M("hg20", 2, "Empareja cada texto con su rasgo.", [
    C("Estatuto Real (1834)", ["Carta otorgada con Cortes de dos estamentos", "Constitución de consenso con Senado electivo", "Senado vitalicio y soberanía compartida", "Sufragio universal masculino"], 0),
    C("Constitución de 1837", ["Carta otorgada con Cortes de dos estamentos", "Constitución de consenso con Senado electivo", "Senado vitalicio y soberanía compartida", "Sufragio universal masculino"], 1),
    C("Constitución de 1845", ["Carta otorgada con Cortes de dos estamentos", "Constitución de consenso con Senado electivo", "Senado vitalicio y soberanía compartida", "Sufragio universal masculino"], 2),
    C("Constitución de 1869", ["Carta otorgada con Cortes de dos estamentos", "Constitución de consenso con Senado electivo", "Senado vitalicio y soberanía compartida", "Sufragio universal masculino"], 3)],
    ["Cada texto tiene su rasgo más característico."], "1834–carta otorgada; 1837–consenso; 1845–moderada; 1869–sufragio universal");
  O("hg21", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Estatuto Real → Mendizábal → Constitución de 1845 → Vicalvarada",
    "Mendizábal → Estatuto Real → Vicalvarada → Constitución de 1845",
    "Constitución de 1845 → Estatuto Real → Mendizábal → Vicalvarada",
    "Estatuto Real → Constitución de 1845 → Mendizábal → Vicalvarada"], 0, ["1834, 1836, 1845 y 1854."]);
  O("hg22", 2, "¿Qué secuencia respeta el orden cronológico?", [
    "Gloriosa → Amadeo I rey → Primera República → Pavía",
    "Amadeo I rey → Gloriosa → Pavía → Primera República",
    "Gloriosa → Primera República → Amadeo I rey → Pavía",
    "Primera República → Gloriosa → Amadeo I rey → Pavía"], 0, ["1868, 1871, 1873 y 1874."]);
  M("hg23", 2, "Empareja cada presidente de la Primera República con lo que ocurrió en su mandato.", [
    C("Figueras", ["Abre la República y dimite en junio de 1873", "Estalla el cantonalismo; proyecto de constitución federal", "Usa el Ejército contra los cantones y dimite por las penas de muerte", "Gobierna hasta el golpe de Pavía"], 0),
    C("Pi y Margall", ["Abre la República y dimite en junio de 1873", "Estalla el cantonalismo; proyecto de constitución federal", "Usa el Ejército contra los cantones y dimite por las penas de muerte", "Gobierna hasta el golpe de Pavía"], 1),
    C("Salmerón", ["Abre la República y dimite en junio de 1873", "Estalla el cantonalismo; proyecto de constitución federal", "Usa el Ejército contra los cantones y dimite por las penas de muerte", "Gobierna hasta el golpe de Pavía"], 2),
    C("Castelar", ["Abre la República y dimite en junio de 1873", "Estalla el cantonalismo; proyecto de constitución federal", "Usa el Ejército contra los cantones y dimite por las penas de muerte", "Gobierna hasta el golpe de Pavía"], 3)],
    ["Figueras, Pi y Margall, Salmerón y Castelar, en ese orden."], "Figueras–abre; Pi–federal; Salmerón–Ejército; Castelar–Pavía");
  O("hg24", 2, "¿Qué fuerza armada defendían los progresistas?", ["La Milicia Nacional", "La Guardia Civil", "Los Cien Mil Hijos de San Luis", "El Ejército carlista"], 0, ["Ciudadanos armados bajo control de los ayuntamientos; los moderados prefirieron la Guardia Civil."]);
  O("hg25", 2, "¿Qué es un pronunciamiento?", ["Una sublevación militar con apoyo civil para cambiar el gobierno", "Un discurso de la reina en las Cortes", "Una votación en el Senado", "Un decreto de desamortización"], 0, ["El militar no quiere gobernar él: quiere que la reina cambie el gobierno."]);
  V("hg26", 2, "El Bienio Progresista empezó con un pronunciamiento, la Vicalvarada.", true, [
    "Es verdadero: lo dirigió O'Donnell en 1854.",
    "Es verdadero: lo dirigió Prim en 1868.",
    "Es falso: empezó con unas elecciones libres.",
    "Es falso: empezó con la muerte de Narváez."], 0, ["La Vicalvarada (junio de 1854) y el Manifiesto de Manzanares abren el Bienio."], "Verdadero: Vicalvarada");
  O("hg27", 2, "¿Qué fue la Unión Liberal?", ["Un partido de centro de O'Donnell que gobernó de 1858 a 1863", "Un partido carlista", "El partido republicano federal", "La coalición de la Gloriosa"], 0, ["Reunía a moderados y progresistas templados."]);
  M("hg28", 2, "Empareja cada etapa con sus años.", [
    C("Década Moderada", ["1844-1854", "1854-1856", "1856-1863", "1868-1874"], 0),
    C("Bienio Progresista", ["1844-1854", "1854-1856", "1856-1863", "1868-1874"], 1),
    C("Unión Liberal", ["1844-1854", "1854-1856", "1856-1863", "1868-1874"], 2),
    C("Sexenio Democrático", ["1844-1854", "1854-1856", "1856-1863", "1868-1874"], 3)],
    ["Década = diez años; Bienio = dos; Sexenio = seis."], "Década 1844-1854; Bienio 1854-1856; UL 1856-1863; Sexenio 1868-1874");
  O("hg29", 2, "¿Qué ciudad resistió hasta enero de 1874 en el cantonalismo?", ["Cartagena", "Bilbao", "Valencia", "Zaragoza"], 0, ["Cartagena fue el último cantón en rendirse."]);
  O("hg30", 2, "¿Qué supuso el Concordato de 1851?", ["La Iglesia aceptó la desamortización y el Estado se comprometió a sostener el culto", "La libertad de cultos", "La expulsión de los jesuitas", "El fin del carlismo"], 0, ["Fue el acuerdo entre moderados e Iglesia, tras el conflicto abierto desde 1835."]);
  V("hg31", 2, "La Constitución de 1869 estableció la república.", false, [
    "Es falso: era una monarquía democrática y Serrano fue regente hasta que llegó Amadeo.",
    "Es falso: no tenía Cortes.",
    "Es verdadero: la aprobó Pi y Margall.",
    "Es verdadero: tenía un presidente."], 0, ["La república llegó en 1873, con la abdicación de Amadeo I."], "Falso: era monárquica");
  O("hg32", 2, "¿Qué guerra de independencia estalló en Cuba en 1868?", ["La Guerra de los Diez Años", "La Guerra de África", "La Guerra de la Convención", "La guerra franco-prusiana"], 0, ["Se inició con el Grito de Yara y duró hasta 1878."]);

  // ---- cálculos con fechas
  NU("hg33", 2, "El Estatuto Real es de 1834 y la Constitución progresista es de 1837. ¿Cuántos años pasan entre ambos?", 3, ["1837 − 1834 = 3."]);
  NU("hg34", 2, "La Primera Guerra Carlista empezó en 1833 y el Convenio de Vergara es de 1839. ¿Cuántos años pasaron?", 6, ["1839 − 1833 = 6."]);
  NU("hg35", 2, "La Década Moderada va de 1844 a 1854. ¿Cuántos años dura?", 10, ["1854 − 1844 = 10."]);
  NU("hg36", 2, "El Bienio Progresista va de 1854 a 1856. ¿Cuántos años dura?", 2, ["1856 − 1854 = 2."]);
  NU("hg37", 3, "El Sexenio Democrático va de 1868 a 1874. ¿Cuántos años dura?", 6, ["1874 − 1868 = 6."]);
  NU("hg38", 3, "Isabel II nació en 1830 y fue declarada mayor de edad en 1843. ¿Qué edad tenía?", 13, ["1843 − 1830 = 13."]);
  NU("hg39", 3, "Entre la desamortización de Mendizábal (1836) y la de Madoz (1855), ¿cuántos años pasan?", 19, ["1855 − 1836 = 19."]);
  NU("hg40", 3, "Entre la Constitución de 1845 y la de 1869, ¿cuántos años pasan?", 24, ["1869 − 1845 = 24."]);

  // ---- nivel 3
  O("hg41", 3, "Texto: «La soberanía reside esencialmente en la Nación, de la cual emanan todos los poderes» (ortografía actualizada). ¿Qué es?", [
    "El art. 32 de la Constitución de 1869",
    "El Estatuto Real de 1834",
    "Un artículo de la Constitución de 1845",
    "El Manifiesto de Manzanares"], 0, ["Texto jurídico-político: soberanía nacional, propia de 1869 (y de 1837 en el preámbulo)."], "Art. 32 de la Constitución de 1869");
  O("hg42", 3, "Texto: «La religión de la Nación española es la católica, apostólica, romana. El Estado se obliga a mantener el culto y sus ministros» (fragmento adaptado). ¿De qué constitución y de qué partido es?", [
    "De 1845, moderada",
    "De 1869, progresista",
    "De 1837, progresista",
    "De 1873, republicana"], 0, ["Confesionalidad oficial y sostenimiento del culto: constitución moderada."], "Constitución de 1845, moderada");
  O("hg43", 3, "Texto: «Queremos que una legalidad común, por todos creada, tenga implícito y constante el respeto de todos» (fragmento adaptado). ¿Qué es?", [
    "El manifiesto de Cádiz de septiembre de 1868",
    "El Manifiesto de Abrantes",
    "El Estatuto Real",
    "El Concordato de 1851"], 0, ["Texto político de la Gloriosa, firmado por Prim, Serrano y Topete."], "Manifiesto de Cádiz (1868)");
  O("hg44", 3, "¿Cuál de estas NO fue causa de la crisis final de Isabel II?", [
    "La derrota de España en la Guerra de África de 1859-1860",
    "La crisis financiera y ferroviaria de 1864-1866",
    "La exclusión de progresistas y demócratas del poder",
    "El Pacto de Ostende (1866)"], 0, ["En la Guerra de África (1859-1860) España venció (Tetuán); no fue causa de la crisis."]);
  O("hg45", 3, "¿Qué explica mejor el fracaso de la Primera República?", [
    "Falta de apoyo social y organización, divisiones internas y tres guerras a la vez",
    "La invasión de un ejército extranjero",
    "Una derrota naval en Cuba",
    "La oposición unánime del Congreso"], 0, ["Carlistas, Cuba y cantones, sin partido y sin apoyo del Ejército ni de la Iglesia."]);
  V("hg46", 3, "La desamortización de Madoz perjudicó a muchos campesinos pobres que usaban las tierras comunales.", true, [
    "Es verdadero: se vendieron los bienes de los municipios, incluidos los comunes.",
    "Es verdadero: solo vendió bienes de la nobleza.",
    "Es falso: solo afectó a la Iglesia.",
    "Es falso: los campesinos fueron los compradores."], 0, ["Los propios y comunes eran de los ayuntamientos y los campesinos pobres los aprovechaban."], "Verdadero");
  V("hg47", 3, "El golpe de Pavía y el pronunciamiento de Martínez Campos son el mismo acontecimiento.", false, [
    "Es falso: Pavía (3 de enero de 1874) disuelve las Cortes republicanas; Martínez Campos (29 de diciembre de 1874) restaura la monarquía.",
    "Es falso: los dos son de 1873.",
    "Es verdadero: ambos proclaman a Alfonso XII.",
    "Es verdadero: los dos ocurren en Sagunto."], 0, ["Son casi un año distintos: enero y diciembre de 1874."], "Falso: dos golpes distintos");
  R("hg48", "Explica la Primera Guerra Carlista (1833-1840). (Pregunta tipo PAU)", 9, [
    { t: "Causas: muerte de Fernando VII, Pragmática Sanción, Carlos María Isidro y dos modelos de país", p: 0.4 },
    { t: "Bandos: carlistas (campo del norte, fueros, absolutismo) e isabelinos (liberales)", p: 0.4 },
    { t: "Desarrollo: Zumalacárregui, expediciones, Espartero, Cabrera", p: 0.5 },
    { t: "Final: Convenio de Vergara (1839) y fueros", p: 0.4 },
    { t: "Consecuencias: Ejército, desamortización y carlismo posterior", p: 0.3 }],
    ["Causas.", "Bandos.", "Desarrollo.", "Final.", "Consecuencias."], "Una guerra civil dinástica y de modelos de país, ganada por el liberalismo");
  R("hg49", "Explica el reinado de Isabel II: moderados y progresistas. (Pregunta tipo PAU)", 9, [
    { t: "Definir moderados y progresistas (soberanía, sufragio, Iglesia, fuerza armada)", p: 0.4 },
    { t: "Constituciones: Estatuto Real, 1837 y 1845", p: 0.4 },
    { t: "Etapas: regencias, Década Moderada, Bienio, Unión Liberal", p: 0.5 },
    { t: "Funcionamiento: reina, pronunciamiento y fraude electoral", p: 0.4 },
    { t: "Crisis final y conclusión (1868)", p: 0.3 }],
    ["Dos liberalismos.", "Constituciones.", "Etapas.", "Funcionamiento.", "Conclusión."], "Un sistema que excluía a la oposición y cae por pronunciamiento");
  R("hg50", "Explica las desamortizaciones de Mendizábal y de Madoz. (Pregunta tipo PAU)", 9, [
    { t: "Concepto de desamortización y manos muertas", p: 0.4 },
    { t: "Mendizábal (1836): clero regular, guerra y deuda", p: 0.4 },
    { t: "Madoz (1855): municipios, Estado e Iglesia, ferrocarril", p: 0.5 },
    { t: "Consecuencias: concentración de la tierra, jornaleros, patrimonio, Iglesia", p: 0.4 },
    { t: "Conclusión: éxito fiscal y político, sin reforma agraria", p: 0.3 }],
    ["Concepto.", "Mendizábal.", "Madoz.", "Consecuencias.", "Conclusión."], "Cambió los propietarios, no la estructura social del campo");
  R("hg51", "Explica el Sexenio Democrático (1868-1874). (Pregunta tipo PAU)", 9, [
    { t: "Causas: crisis final de Isabel II y Pacto de Ostende", p: 0.4 },
    { t: "Gloriosa y Constitución de 1869 (soberanía nacional, sufragio universal masculino, derechos)", p: 0.4 },
    { t: "Amadeo I (1871-1873) y sus problemas: Cuba y carlistas", p: 0.5 },
    { t: "Primera República: cuatro presidentes, cantonalismo, proyecto federal", p: 0.4 },
    { t: "Final: Pavía y Martínez Campos; conclusión", p: 0.3 }],
    ["Causas.", "Gloriosa y Constitución.", "Amadeo I.", "República.", "Final."], "Un ensayo democrático que fracasa y abre la Restauración");
  R("hg52", "Comenta los arts. 21 y 32-34 de la Constitución de 1869: clasifica el texto, sitúalo, expón sus ideas, relaciónalo con el tema y concluye.", 11, [
    { t: "Clasifica: texto jurídico-político, público y normativo (Cortes constituyentes, 1869)", p: 0.4 },
    { t: "Contexto: Gloriosa, Gobierno Provisional, sufragio universal, regencia de Serrano", p: 0.4 },
    { t: "Ideas: soberanía nacional, división de poderes, monarquía, libertad de cultos", p: 0.5 },
    { t: "Relación: sistema isabelino, Amadeo I, Primera República, Restauración", p: 0.4 },
    { t: "Conclusión: constitución más democrática del siglo XIX, de corta vida", p: 0.3 }],
    ["Clasificación.", "Contexto.", "Ideas.", "Relación con el tema.", "Conclusión."], "Primer texto democrático español, con límites y corta duración");

  // ---------------------------------------------------------------- lámina
  var lamina = [
    { titulo: "Primera Guerra Carlista", ancha: true,
      tabla: { cab: ["Fecha", "Hecho"], filas: [
        ["29 de septiembre de 1833", "Muere Fernando VII"],
        ["1 de octubre de 1833", "Manifiesto de Abrantes"],
        ["Junio de 1835", "Muere Zumalacárregui"],
        ["31 de agosto de 1839", "Convenio de Vergara"],
        ["Julio de 1840", "Cabrera cruza la frontera"]
      ] } },
    { titulo: "Moderados y progresistas", ancha: true,
      tabla: { cab: ["", "Moderados", "Progresistas"], filas: [
        ["Soberanía", "Compartida", "Nacional"],
        ["Sufragio", "Muy restringido", "Censitario más amplio"],
        ["Fuerza armada", "Guardia Civil", "Milicia Nacional"],
        ["Alcaldes", "Nombrados", "Elegidos"],
        ["Constitución", "1845", "1837"]
      ] } },
    { titulo: "Dos desamortizaciones", ancha: true,
      tabla: { cab: ["", "Mendizábal", "Madoz"], filas: [
        ["Año", "1836", "1855"],
        ["Bienes", "Clero regular", "Municipios, Estado e Iglesia"],
        ["Objetivo", "Guerra y deuda", "Ferrocarril y deuda"]
      ] } },
    { titulo: "Del reinado de Isabel II al Sexenio", ancha: true,
      tabla: { cab: ["Etapa", "Fechas", "Rasgo"], filas: [
        ["Década Moderada", "1844-1854", "Guardia Civil y Concordato"],
        ["Bienio Progresista", "1854-1856", "Vicalvarada y Ley Madoz"],
        ["Unión Liberal", "1856-1863", "O'Donnell y Guerra de África"],
        ["Crisis", "1863-1868", "Ostende y Gloriosa"],
        ["Sexenio", "1868-1874", "Constitución de 1869 y República"]
      ] } },
    { titulo: "Cómo cae Isabel II",
      pasos: ["Se cierra el sistema: gobiernan moderados con fraude.", "Crisis financiera y de subsistencias (1864-1868).", "Pacto de Ostende (1866) y muerte de Narváez (1868).", "Cádiz (18 de septiembre de 1868) y Alcolea (28).", "La reina se exilia en Francia."],
      nota: "Exclusión política + crisis económica + pérdida de apoyos." },
    { titulo: "Errores típicos", ancha: true,
      errores: [
        { mal: "La Constitución de 1869 estableció la república", bien: "Era una monarquía democrática", por: "La República se proclama en 1873." },
        { mal: "Mendizábal vendió los bienes de los ayuntamientos", bien: "Vendió sobre todo los del clero regular", por: "Los municipales los vendió Madoz (1855)." },
        { mal: "Pavía proclamó a Alfonso XII", bien: "Pavía disolvió las Cortes (enero de 1874)", por: "A Alfonso XII lo proclamó Martínez Campos en diciembre de 1874." }
      ] }
  ];

  B.registrar("historia_esp", "t6", {
    resumen: A.resumen,
    vistazo: A.vistazo,
    secciones: A.secciones,
    nuevas: A.nuevas,
    datos: A.datos,
    ejercicios: N,
    lamina: lamina
  });
})(typeof window !== "undefined" ? window : this);
