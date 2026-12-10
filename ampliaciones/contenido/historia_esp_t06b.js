/* ============================================================
   Historia de España · ampliaciones · Tema 6 (parte B)
   Secciones 3, 4 y 5 del original ampliadas y secciones nuevas: economía y sociedad, comparación de constituciones,
   comentario resuelto de la Constitución de 1869 y cómo se pregunta en la PAU.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI, H = B.h, ejemplo = H.ejemplo, ojo = H.ojo, tabla = H.tabla;
  function w(n, ref) { return H.w(n, ref && "historia_esp/t6/" + ref); }
  var A = B.parte.hesp6a, S = A.secciones, nuevas = A.nuevas;

  // ---------------------------------------------------------------- 3. La crisis final del reinado
  S[2] =
    "<h5>Por qué se hunde Isabel II</h5>" +
    "<p>A partir de 1863 todos los problemas del sistema isabelino se juntaron. Conviene ordenarlos en tres planos.</p>" +
    "<ul>" +
    "<li><b>Político.</b> El sistema estaba cerrado: solo gobernaban moderados o unionistas, elegidos por menos del 1 % de la población y con fraude. Progresistas y demócratas, excluidos, solo veían la salida del pronunciamiento. Tras la dimisión de O'Donnell (1863) se sucedieron gobiernos de <b>Narváez</b> y de <b>González Bravo</b> cada vez más autoritarios: suspensión de garantías, cierre de las Cortes y de periódicos, depuración de profesores universitarios (la «cuestión universitaria» de 1865, con la «noche de San Daniel»).</li>" +
    "<li><b>Económico.</b> Entre 1864 y 1866 estalló una crisis financiera: el ferrocarril, que había atraído muchísimo capital, no daba los beneficios prometidos, las compañías quebraron y arrastraron a bancos y bolsa. Se sumó una <b>crisis de subsistencias</b> (malas cosechas, hambre y paro en 1866-1868) y el alza del precio del pan. El descontento llegó a las clases populares.</li>" +
    "<li><b>Personal y de prestigio.</b> La reina estaba muy desprestigiada: se la acusaba de dejarse manejar por la camarilla (el padre Claret, sor Patrocinio) y de una vida privada escandalosa. Había perdido el apoyo hasta de la nobleza y del propio Ejército.</li>" +
    "</ul>" +
    "<p><b>La oposición se une.</b> Los progresistas del general <b>Prim</b> intentaron varios pronunciamientos (el de enero de 1866 y, sobre todo, el del <b>cuartel de San Gil</b>, en Madrid, en junio de 1866, un motín de sargentos de artillería que fue sofocado con 66 fusilamientos). Prim, huido a Bruselas, firmó con los demócratas en agosto de 1866 el <b>Pacto de Ostende</b>: un acuerdo para <b>destronar a Isabel II</b> y reunir unas Cortes constituyentes elegidas por <b>sufragio universal</b>. En 1867 murió O'Donnell y los unionistas (con <b>Serrano</b> al frente) se sumaron a la conspiración. En abril de 1868 murió <b>Narváez</b>, el único que podía sostener a la reina. Ya no quedaba nadie fuerte para defenderla.</p>" +
    tabla(["Fecha", "Hecho"], [
      ["1863", "Dimite O'Donnell: acaba la etapa de la Unión Liberal"],
      ["1864-1866", "Crisis financiera y ferroviaria"],
      ["22 de junio de 1866", "Sublevación del cuartel de San Gil (Madrid)"],
      ["Agosto de 1866", "Pacto de Ostende: progresistas y demócratas contra Isabel II"],
      ["1867", "Muere O'Donnell; los unionistas se suman a la conspiración"],
      ["Abril de 1868", "Muere Narváez"]
    ]);

  // ---------------------------------------------------------------- 4. La Revolución Gloriosa y el Sexenio
  S[3] =
    "<h5>La Gloriosa: septiembre de 1868</h5>" +
    "<p>El <b>17-18 de septiembre de 1868</b>, en la bahía de <b>Cádiz</b>, la escuadra del almirante <b>Topete</b> se sublevó. Prim y Serrano se unieron a ella y lanzaron un manifiesto («¡Viva España con honra!») pidiendo el fin de «la dinastía» y un gobierno elegido por la nación. Las juntas revolucionarias se multiplicaron por las ciudades. El ejército de la reina, al mando del marqués de Novaliches, fue derrotado por Serrano en la batalla de <b>Alcolea</b> (<b>28 de septiembre de 1868</b>). Isabel II, que veraneaba en San Sebastián, cruzó la frontera hacia Francia y no volvió a reinar. La Gloriosa fue, a diferencia de las anteriores, un pronunciamiento de verdad <b>revolucionario</b>: no cambió un gobierno, cambió el <b>régimen</b>.</p>" +
    "<p>Un <b>Gobierno Provisional</b> presidido por Serrano (con Prim en la Guerra y Sagasta en la Gobernación) convocó elecciones por <b>sufragio universal masculino</b> (para varones mayores de 25 años), las primeras de la historia de España con ese sufragio. Ganó la <b>conjunción</b> de progresistas, unionistas y demócratas monárquicos, con una minoría republicana federal. Ese gobierno decretó libertades (imprenta, reunión, asociación y cultos) y la <b>peseta</b> como unidad monetaria (octubre de 1868). El ministro de Hacienda, <b>Laureano Figuerola</b>, aprobó el <b>arancel de 1869</b>, que rebajó los aranceles hacia el librecambio.</p>" +
    "<h5>La Constitución de 1869</h5>" +
    "<p>Las Cortes constituyentes aprobaron la Constitución el <b>1 de junio de 1869</b>. Fue la más <b>democrática</b> del siglo XIX y la primera con sufragio universal masculino. Sus rasgos principales:</p>" +
    "<ul>" +
    "<li><b>Soberanía nacional:</b> «la soberanía reside esencialmente en la Nación, de la cual emanan todos los poderes».</li>" +
    "<li><b>Monarquía democrática</b>: la forma de gobierno es la monarquía, pero con un rey muy limitado, que no podía disolver las Cortes a su antojo.</li>" +
    "<li><b>Cortes bicamerales</b> (Congreso y Senado), las dos <b>elegidas</b> por los ciudadanos (el Senado, por sufragio indirecto).</li>" +
    "<li><b>División de poderes</b>: las leyes las hacen las Cortes; las ejecuta el rey con sus ministros; las aplican los tribunales, con <b>jurado</b>.</li>" +
    "<li><b>Declaración de derechos</b> amplísima (título I): libertad de imprenta sin censura, reunión, asociación, enseñanza y <b>libertad de cultos</b> (art. 21: el culto católico se mantiene, pero se garantiza el ejercicio de otras religiones, al menos para los extranjeros, y se acepta que los españoles no católicos las practiquen). Se consideran derechos «naturales» anteriores al Estado que ninguna ley puede suprimir.</li>" +
    "</ul>" +
    "<p>Era un texto avanzado, pero tenía un problema de origen: había sido aprobado por una <b>coalición</b> de monárquicos para una monarquía que todavía <b>no tenía rey</b>. Hasta que se encontrara uno, las Cortes nombraron regente al general <b>Serrano</b> (junio de 1869), con Prim como jefe de gobierno.</p>" +
    "<h5>Un rey para la Constitución, y dos guerras de fondo</h5>" +
    "<p>Prim buscó durante dieciocho meses un rey por toda Europa. Los Borbones estaban descartados, y los carlistas y los republicanos también. Una candidatura al trono, la del príncipe alemán <b>Leopoldo de Hohenzollern</b>, enfureció a Francia y desencadenó la <b>guerra franco-prusiana</b> (1870). Finalmente las Cortes eligieron, el <b>16 de noviembre de 1870</b>, a <b>Amadeo de Saboya</b>, hijo del rey de Italia, un joven liberal. Pero el <b>27 de diciembre de 1870</b>, tres días antes de que llegase a España, <b>Prim</b>, su principal valedor, fue tiroteado en la calle del Turco, en Madrid, y murió. Amadeo llegó a un país sin su mejor apoyo.</p>" +
    "<p>Mientras tanto se abrieron dos frentes. En <b>Cuba</b>, el <b>Grito de Yara</b> (octubre de 1868) inició la <b>Guerra de los Diez Años</b> (1868-1878), un conflicto de independencia con enormes gastos. Y en <b>1872</b> se alzó el carlismo de nuevo, esta vez con un nuevo pretendiente, <b>Carlos VII</b>: era la <b>Tercera Guerra Carlista</b> (1872-1876). España luchaba al mismo tiempo en la Península y en el Caribe.</p>" +
    "<p><b>El Sexenio también fue reforma.</b> Se aprobó el <b>matrimonio civil</b> y el Registro Civil (1870), se reformó la ley minera (que facilitó la entrada de capital extranjero) y se abrieron los primeros espacios al <b>movimiento obrero</b>: llegaron a España las ideas de la Primera Internacional (Fanelli, 1868) y en 1870 se fundó en Barcelona la Federación Regional Española, con influencia anarquista (Bakunin). En el Sexenio nace así, de forma pública, el sindicalismo español.</p>" +
    tabla(["Fecha", "Hecho"], [
      ["18 de septiembre de 1868", "Sublevación de la escuadra en Cádiz: la Gloriosa"],
      ["28 de septiembre de 1868", "Batalla de Alcolea; Isabel II sale hacia Francia"],
      ["Octubre de 1868", "La peseta, nueva moneda; Grito de Yara en Cuba"],
      ["1 de junio de 1869", "Constitución de 1869; Serrano, regente"],
      ["16 de noviembre de 1870", "Las Cortes eligen a Amadeo de Saboya"],
      ["27 de diciembre de 1870", "Atentado contra Prim; muere tres días después"],
      ["1872", "Estalla la Tercera Guerra Carlista"]
    ]) +
    w("orden", "orden6b");

  // ---------------------------------------------------------------- 5. Amadeo I y la Primera República
  S[4] =
    "<h5>Amadeo I (1871-1873): un rey sin partido</h5>" +
    "<p>Amadeo de Saboya desembarcó en España el 30 de diciembre de 1870, justo cuando moría Prim, y fue proclamado rey el 2 de enero de 1871. Era un hombre honrado, pero se encontró con una <b>coalición rota</b>: los progresistas se dividieron en dos (constitucionales de Sagasta y radicales de Ruiz Zorrilla), los unionistas se alejaron, los <b>alfonsinos</b> (partidarios de Alfonso, el hijo de Isabel II) conspiraban, los <b>carlistas</b> estaban en armas, los <b>republicanos</b> crecían y la Iglesia y la aristocracia lo despreciaban por ser un rey «extranjero» y por ser hijo del monarca que había quitado Roma al papa. En dos años tuvo <b>varios gobiernos</b> y tres elecciones. En 1873, tras un conflicto con el cuerpo de artillería, se vio incapaz y <b>abdicó</b> el <b>11 de febrero de 1873</b>, convencido de que no podía gobernar un país tan dividido. Se marchó a Italia.</p>" +
    "<h5>La Primera República (1873-1874)</h5>" +
    "<p>Las dos Cámaras, reunidas como <b>Asamblea Nacional</b>, proclamaron la <b>República</b> el mismo día, el 11 de febrero de 1873, por mayoría. Pero se hizo sin república de verdad detrás: en el país los republicanos eran todavía minoría, y la mayoría de las Cortes eran monárquicas y votaron por la república solo por falta de alternativa. Hubo <b>cuatro presidentes</b> en 11 meses: Figueras, Pi y Margall, Salmerón y Castelar.</p>" +
    tabla(["Presidente", "Periodo", "Qué pasó"], [
      ["Estanislao Figueras", "11 de febrero – 11 de junio de 1873", "Abre la República; convoca Cortes constituyentes; dimite agobiado y se marcha a Francia"],
      ["Francisco Pi y Margall", "11 de junio – 18 de julio de 1873", "Federal convencido; proyecto de constitución federal; estalla el cantonalismo; dimite"],
      ["Nicolás Salmerón", "18 de julio – 7 de septiembre de 1873", "Usa el Ejército contra los cantones; dimite por no firmar penas de muerte"],
      ["Emilio Castelar", "7 de septiembre de 1873 – 2 de enero de 1874", "Gobierna con poderes especiales; cierra las Cortes; pierde una votación en las Cortes y cae"]
    ]) +
    "<p><b>El proyecto federal.</b> Las Cortes elegidas en mayo de 1873 elaboraron un <b>proyecto de Constitución federal</b> (presentado a las Cortes en julio de 1873): España sería una república federal con <b>diecisiete estados</b> (incluidos Cuba y Puerto Rico) que tendrían poder propio sobre su organización interna. Nunca se aprobó. Los republicanos <b>intransigentes</b> impacientes no esperaron a la constitución y se sublevaron.</p>" +
    "<p><b>El cantonalismo (verano de 1873).</b> En julio de 1873, ciudades como <b>Cartagena</b>, Cádiz, Sevilla, Málaga, Valencia o Alcoy se declararon «cantones» independientes, como una especie de cantones suizos, para forzar el federalismo «desde abajo». En Alcoy, la revuelta fue obrera (la «revolución petrolera»). Pi y Margall, que defendía un federalismo ordenado desde las Cortes, no quiso reprimirlos con las armas y dimitió. Salmerón y Castelar recurrieron al Ejército: <b>Cartagena resistió hasta enero de 1874</b>. En esos meses, el Ejército se reforzó y los carlistas ocuparon un amplio territorio del norte.</p>" +
    "<p><b>Por qué fracasó la República:</b> (1) <b>sin apoyo social</b> sólido ni partido organizado; (2) <b>tres guerras a la vez</b> (carlista, Cuba, cantonal); (3) <b>división</b> de los propios republicanos (federales «benevolentes» frente a «intransigentes», federales frente a unitarios); (4) la oposición de la Iglesia, el Ejército, la aristocracia y la alta burguesía, que temían la revolución social; (5) la falta de tiempo y de dinero.</p>" +
    "<h5>El final: Pavía y Martínez Campos</h5>" +
    "<p>El <b>3 de enero de 1874</b>, cuando las Cortes iban a votar un nuevo presidente tras la caída de Castelar, el capitán general de Madrid, <b>Manuel Pavía</b>, ocupó el Congreso con la Guardia Civil y disolvió las Cortes. No pretendía acabar con la República: dio el poder a un gobierno de <b>Serrano</b> (una república unitaria y autoritaria, con las garantías constitucionales suspendidas) mientras se vencía a los carlistas. Pero fue el principio del fin: el Ejército ya decidía. El <b>29 de diciembre de 1874</b>, el general <b>Martínez Campos</b> se pronunció en <b>Sagunto</b> y proclamó rey a <b>Alfonso XII</b>, hijo de Isabel II. Lo había preparado el político <b>Cánovas del Castillo</b> con el <b>Manifiesto de Sandhurst</b> (1 de diciembre de 1874), firmado en nombre del príncipe Alfonso. Empezaba la <b>Restauración</b> (Tema 7).</p>" +
    ojo("Pavía (3 de enero de 1874) acaba con la <b>República parlamentaria</b>, pero no la proclama como terminada: sigue habiendo república con Serrano hasta diciembre. Martínez Campos (29 de diciembre de 1874, Sagunto) <b>restaura la monarquía</b> con Alfonso XII. Son dos golpes distintos, con casi un año de diferencia.") +
    tabla(["Fecha", "Hecho"], [
      ["2 de enero de 1871", "Amadeo I, proclamado rey"],
      ["11 de febrero de 1873", "Abdica Amadeo I; se proclama la República"],
      ["11 de junio de 1873", "Pi y Margall, presidente"],
      ["Julio de 1873", "Se levantan los cantones (Cartagena, el más duradero)"],
      ["7 de septiembre de 1873", "Castelar, presidente"],
      ["3 de enero de 1874", "Golpe del general Pavía"],
      ["1 de diciembre de 1874", "Manifiesto de Sandhurst"],
      ["29 de diciembre de 1874", "Pronunciamiento de Martínez Campos en Sagunto: Alfonso XII"]
    ]) +
    w("emparejar", "presidentes") +
    "<h5>Balance del Sexenio</h5>" +
    "<p>El Sexenio fracasó políticamente, pero dejó mucho: el <b>sufragio universal masculino</b>, la libertad de cultos y de asociación, la peseta, el matrimonio civil, los primeros sindicatos y una cultura republicana federal que sobreviviría hasta el siglo XX. Fracasó porque <b>no se encontró una forma de Estado</b> que apoyasen a la vez el Ejército, la Iglesia y las clases que mandaban. Esa lección la aprendió Cánovas: la Restauración (Tema 7) buscará un sistema estable que se apoye en esas fuerzas.</p>";

  // ---------------------------------------------------------------- secciones nuevas
  nuevas.push({ h: "6. Economía y sociedad en la España liberal", html:
    "<p>Detrás de los gobiernos y las constituciones hay una <b>sociedad que cambia despacio</b>. España, en 1833, era un país de unos 12 millones de habitantes, muy rural y analfabeto, con una economía agraria de bajo rendimiento. En 1877 eran unos 16 millones, pero la mayoría seguía en el campo. Estas son las claves.</p>" +
    "<h5>El campo: cambio de propietarios, no de estructura</h5>" +
    "<p>El Antiguo Régimen había dejado la tierra concentrada en la nobleza, la Iglesia y los municipios. La <b>revolución liberal</b> acabó con los señoríos jurisdiccionales (derechos del señor sobre sus vasallos), los mayorazgos (que impedían vender las tierras de la nobleza) y las vinculaciones. Y la <b>desamortización</b> (Mendizábal, 1836; Madoz, 1855) puso en el mercado gran parte de las tierras de la Iglesia y de los municipios. Pero el resultado no fue un campo de pequeños propietarios: la tierra pasó a manos de <b>burgueses y nobles</b>, y los jornaleros perdieron además los bienes comunales. Se consolidó en el sur y en el centro el <b>latifundismo</b>, con enorme desigualdad y, en el siglo XX, conflictos agrarios. Hubo una cierta modernización (más superficie cultivada, vid y olivo), pero con un rendimiento bajo.</p>" +
    "<h5>Industria y transportes: despegue limitado</h5>" +
    "<p>El país tenía <b>dos focos industriales</b> importantes. En <b>Cataluña</b> triunfó la industria <b>textil algodonera</b> (con máquinas de vapor, desde 1830-1840), que pedía protección arancelaria contra los productos británicos, por eso odió el librecambismo de Espartero. En el <b>norte</b> (Asturias y luego Vizcaya) empezó la <b>siderurgia</b> y la minería del carbón y del hierro, pero la gran industria vasca llegará tras 1870. La falta de carbón barato de calidad, el pequeño mercado interior (campesinos pobres que casi no compraban) y la escasez de capitales explican el retraso.</p>" +
    "<p>El <b>ferrocarril</b> fue la gran apuesta. La primera línea de la Península (Barcelona-Mataró) es de 1848 y la Ley General de Ferrocarriles de 1855 dio un gran impulso, con generosas ayudas a las compañías y la entrada de capital extranjero, sobre todo francés. La red tuvo forma radial (todas las líneas parten de Madrid) y el ancho de vía, diferente del europeo. Los ferrocarriles hicieron posible un mercado nacional (por ejemplo, el trigo castellano a Barcelona), aunque la propia construcción se hizo con material importado, lo que redujo su efecto sobre la industria española. La crisis de 1864-1866 fue el primer gran golpe a las compañías.</p>" +
    "<h5>Una sociedad de clases</h5>" +
    "<p>La sociedad de estamentos (nobleza, clero y pueblo llano con privilegios jurídicos) fue sustituida por una <b>sociedad de clases</b>, donde lo que importa es la riqueza. La <b>oligarquía</b> (nobleza titulada, grandes propietarios y alta burguesía) mandaba; las <b>clases medias</b> (comerciantes, profesionales, funcionarios) eran progresistas; y las <b>clases populares</b> (campesinos, jornaleros y obreros) quedaban sin derechos políticos. Entre ellas nacía el <b>movimiento obrero</b>: ya en 1840 se funda en Barcelona la primera asociación de obreros textiles, y en el Sexenio llegaron la Internacional y el anarquismo. Esta es la raíz de la «cuestión social» que dominará el siglo XX.</p>" +
    ojo("No digas que la desamortización «repartió la tierra entre los campesinos». Fue al revés: <b>concentró</b> la propiedad en grandes propietarios y empeoró la situación de los jornaleros. Su efecto fue, sobre todo, <b>financiero y político</b>.") });

  nuevas.push({ h: "7. Comparar las constituciones del siglo XIX", html:
    "<p>La PAU pregunta casi cada año por la comparación de dos constituciones: se pide qué cambia en <b>soberanía, sufragio, Cortes, rey, derechos y religión</b>. Tienes una tabla para estudiarla y un interactivo para practicarla. Recuerda que todas se aprueban por una razón: cada partido que llega al poder intenta escribir una constitución que le dure.</p>" +
    tabla(["", "Estatuto Real (1834)", "Constitución de 1837", "Constitución de 1845", "Constitución de 1869"], [
      ["Tipo", "Carta otorgada", "Constitución pactada (progresista, con cesiones)", "Constitución moderada", "Constitución democrática"],
      ["Soberanía", "Del rey (no se habla de soberanía)", "Nacional (en el preámbulo); leyes con el rey", "Compartida: rey y Cortes", "Nacional (art. 32)"],
      ["Cortes", "Dos estamentos: próceres y procuradores", "Dos cámaras: Congreso y Senado (elegido)", "Dos cámaras: Congreso y Senado de nombramiento regio y vitalicio", "Dos cámaras elegidas: Congreso y Senado"],
      ["Sufragio", "Muy restringido (renta alta)", "Censitario", "Censitario muy restringido (menos del 1 %)", "Universal masculino (mayores de 25 años)"],
      ["Rey", "Convoca y disuelve las Cortes", "Veto absoluto y disolución", "Gran poder: veto, disolución, nombra a los senadores", "Muy limitado"],
      ["Derechos", "No los declara", "Declarados (imprenta sin censura)", "Declarados, pero remitidos a leyes que los limitan", "Amplísimos y «naturales», con jurado"],
      ["Religión", "Católica", "El Estado mantiene el culto (sin prohibir otros)", "Católica, oficial y del Estado", "Libertad de cultos"],
      ["Poder local y fuerza armada", "—", "Alcaldes elegidos; Milicia Nacional", "Alcaldes nombrados; Guardia Civil", "Elección de ayuntamientos y diputaciones"]
    ]) +
    "<p>Una regla útil: <b>1837 y 1869</b> son las constituciones «de la nación»; <b>1845</b> es la constitución «del rey y de las Cortes». Y entre 1837 y 1869 el progreso es de grado: ambas hablan de soberanía nacional, pero la de 1869 añade el sufragio universal y la libertad de cultos.</p>" +
    w("quiz", "const6") });

  nuevas.push({ h: "8. Comentario de fuente resuelto: la Constitución de 1869", html:
    "<p>Recuerda los cinco pasos: <b>clasificación → contexto → ideas → relación con el tema → conclusión</b>. Este es un texto muy probable en una prueba de Madrid.</p>" +
    "<blockquote class='cita-fil'><b>Texto</b> (Constitución de la Monarquía española, 1 de junio de 1869; <b>fragmento adaptado y abreviado, con ortografía actualizada</b>):<br><em>«Art. 21. La Nación se obliga a mantener el culto y los ministros de la religión católica. El ejercicio público o privado de cualquier otro culto queda garantizado a todos los extranjeros residentes en España, sin más limitaciones que las reglas universales de la moral y del derecho. […] Art. 32. La soberanía reside esencialmente en la Nación, de la cual emanan todos los poderes. Art. 33. La forma de Gobierno de la Nación española es la Monarquía. Art. 34. La potestad de hacer las leyes reside en las Cortes. La potestad de ejecutar las leyes reside en el Rey, y la de aplicarlas en los Tribunales.»</em></blockquote>" +
    "<ol class='lam-pasos'>" +
    "<li><b>1. Clasificación.</b> Texto <b>jurídico-político</b>, <b>público</b> y <b>normativo</b>: artículos de una constitución. Autor colectivo: las Cortes constituyentes elegidas en 1869 por sufragio universal masculino. Destinatarios: los españoles y las instituciones del Estado. Finalidad: establecer una <b>monarquía democrática</b> tras la caída de Isabel II.</li>" +
    "<li><b>2. Contexto.</b> Tras la <b>Revolución Gloriosa</b> (septiembre de 1868) cae Isabel II. El Gobierno Provisional de Serrano y Prim convoca las primeras elecciones con <b>sufragio universal masculino</b> (enero de 1869) y las Cortes constituyentes redactan la Constitución (1 de junio de 1869). Todavía no hay rey: Serrano es regente. Es el periodo del Sexenio Democrático (1868-1874).</li>" +
    "<li><b>3. Ideas.</b> (a) <b>Soberanía nacional</b> (art. 32): todos los poderes emanan de la nación; el rey ya no es el origen del poder. (b) <b>División de poderes</b> (art. 34): legislativo (Cortes), ejecutivo (rey y ministros) y judicial (tribunales). (c) <b>Monarquía</b> como forma de gobierno (art. 33), pero una monarquía democrática y limitada. (d) <b>Libertad de cultos</b> (art. 21): la Constitución mantiene el culto católico, pero admite que se practiquen otras religiones, una novedad en España. Fíjate en el matiz: el texto garantiza el culto expresamente a los extranjeros, y por analogía a los españoles no católicos.</li>" +
    "<li><b>4. Relación con el tema.</b> El texto resume la apuesta de la Gloriosa: romper con el sistema isabelino (soberanía compartida, censitario, catolicismo único de la Constitución de 1845). Se desarrolla con el <b>sufragio universal</b> y los derechos individuales. Es la base del reinado de <b>Amadeo I</b> y del paso a la <b>Primera República</b>, que preparó un proyecto federal. Con la Restauración (1876) se abandonó.</li>" +
    "<li><b>5. Conclusión.</b> La Constitución de 1869 es el texto más avanzado del liberalismo español del XIX: introduce la <b>democracia</b> (sufragio universal masculino y soberanía nacional) y la <b>libertad religiosa</b>. Pero fue una constitución para una monarquía sin rey, apoyada por una coalición que se rompió, en un país en guerra (Cuba y carlistas). Duró solo cuatro años, hasta la proclamación de la República (1873), y sin embargo fue referencia en 1931.</li></ol>" +
    ojo("Errores típicos: (1) decir que la Constitución de 1869 es republicana (era <b>monárquica</b>); (2) confundir la «libertad de cultos» con que el catolicismo dejara de sostenerse por el Estado (el art. 21 lo mantiene); (3) decir que votaban las mujeres (no, solo los varones mayores de 25 años); (4) mezclarla con la de 1845 (que defendía la soberanía compartida) o con la de 1873 (el proyecto federal, que nunca se aprobó).") +
    "<p><b>Y si el documento es otro.</b> Con el <b>manifiesto de Cádiz «¡Viva España con honra!»</b> (septiembre de 1868): texto político de Prim, Serrano y Topete (fragmento adaptado: «queremos que una legalidad común, por todos creada, tenga implícito y constante el respeto de todos»); contexto de la crisis de 1866-1868; ideas: acusa a la dinastía y pide sufragio universal; consecuencia: Alcolea y el Sexenio. Con el <b>Manifiesto de Manzanares</b> (1854): texto del progresismo templado y de O'Donnell; ideas: regeneración, ley electoral y Milicia; consecuencia: Bienio Progresista. Con un <b>mapa</b> de la Primera Guerra Carlista: sitúa el País Vasco y Navarra (zona carlista), el Maestrazgo y las expediciones; fecha en Vergara (1839). Con una <b>gráfica</b> de población activa o de la red ferroviaria: lee los datos, explica la causa (ley de 1855) y el efecto. Con un <b>cartel o caricatura</b> de la República: identifica a Pi y Margall, el cantonalismo y la crisis.</p>" });

  nuevas.push({ h: "9. Cómo se pregunta en la PAU y cómo responder", html:
    "<p>La prueba de Madrid ofrece cada año una selección de temas y de comentarios; este tema 6 suele aparecer de cuatro maneras. Aquí tienes qué pide cada una y cómo estructurarlo.</p>" +
    "<h5>1. Definiciones de términos (se valora la precisión en 3-4 líneas)</h5>" +
    "<p>Los más probables: <b>carlismo, Estatuto Real, desamortización, moderados, progresistas, pronunciamiento, Guardia Civil, Concordato de 1851, Unión Liberal, cantonalismo, sufragio censitario, Vicalvarada, Gloriosa</b>. Plantilla: <i>qué es → cuándo → quién → para qué o con qué consecuencia</i>. Por ejemplo: «Pronunciamiento: sublevación de una parte del Ejército, en general con apoyo de políticos civiles, para obligar a cambiar el gobierno o el régimen, sin querer que gobierne el militar. Fue el método habitual de cambio político en el reinado de Isabel II (1840, 1843, 1854, 1868)».</p>" +
    "<h5>2. Desarrollo de un tema</h5>" +
    ejemplo("Pregunta 1. La Primera Guerra Carlista (1833-1840)", "Respuesta modelo:", [
      "<b>Causas.</b> Muere Fernando VII (1833); Pragmática Sanción; Carlos María Isidro rechaza a Isabel II (Manifiesto de Abrantes); dos modelos de país (absolutismo foral contra liberalismo).",
      "<b>Bandos.</b> Carlistas (campesinado vasco-navarro, bajo clero, fueros) frente a isabelinos o cristinos (burguesía, Ejército, liberales); Cuádruple Alianza (1834).",
      "<b>Desarrollo.</b> Zumalacárregui y la guerrilla; Bilbao (1835); expediciones de Gómez (1836) y Real (1837); Cabrera en el Maestrazgo; Espartero.",
      "<b>Final.</b> Convenio de Vergara (31 de agosto de 1839): reconocimiento de grados y mantenimiento de fueros; Cabrera cruza la frontera (1840).",
      "<b>Consecuencias.</b> Peso del Ejército, quiebra de Hacienda y desamortización, y carlismo que reaparece en 1846 y 1872."
    ]) +
    ejemplo("Pregunta 2. Moderados y progresistas en el reinado de Isabel II", "Respuesta modelo:", [
      "<b>Dos liberalismos.</b> Moderados (soberanía compartida, sufragio restringido, orden, acuerdo con la Iglesia) frente a progresistas (soberanía nacional, más libertades, Milicia, desamortización).",
      "<b>Etapas.</b> Regencia de María Cristina y de Espartero (1833-1843); Década Moderada (1844-1854); Bienio Progresista (1854-1856); Unión Liberal (1856-1863); crisis (1863-1868).",
      "<b>Constituciones.</b> 1837, de consenso, y 1845, moderada.",
      "<b>Funcionamiento.</b> La reina elige el gobierno; elecciones amañadas; pronunciamientos.",
      "<b>Conclusión.</b> Un sistema que excluía a demócratas y republicanos y cae en 1868."
    ]) +
    ejemplo("Pregunta 3. La desamortización en el siglo XIX", "Respuesta modelo:", [
      "<b>Concepto.</b> Venta en subasta de bienes de «manos muertas» (Iglesia y municipios) para ponerlos en el mercado.",
      "<b>Mendizábal (1836).</b> Bienes del clero regular; objetivos: financiar la guerra carlista, reducir la deuda y crear propietarios adeptos al liberalismo.",
      "<b>Madoz (1855).</b> Bienes del Estado, municipios y Iglesia; financiar el ferrocarril.",
      "<b>Consecuencias.</b> Hacienda y mercado de tierra, pero concentración en grandes propietarios, empobrecimiento de jornaleros, pérdida de patrimonio y conflicto con la Iglesia (resuelto en el Concordato de 1851).",
      "<b>Conclusión.</b> Cumplió el objetivo político y fiscal; no hubo reforma agraria."
    ]) +
    ejemplo("Pregunta 4. El Sexenio Democrático (1868-1874)", "Respuesta modelo:", [
      "<b>Causas.</b> Crisis económica y política del reinado de Isabel II; Pacto de Ostende (1866).",
      "<b>Gloriosa.</b> Cádiz y Alcolea (septiembre de 1868); Isabel II, al exilio; Gobierno Provisional.",
      "<b>Constitución de 1869.</b> Soberanía nacional, sufragio universal masculino, derechos y libertad de cultos; monarquía democrática.",
      "<b>Amadeo I (1871-1873).</b> Sin apoyos; Cuba y carlistas; abdica.",
      "<b>Primera República (1873-1874).</b> Cuatro presidentes, proyecto federal, cantonalismo; Pavía (3 de enero de 1874) y Martínez Campos (29 de diciembre de 1874).",
      "<b>Conclusión.</b> Primer ensayo democrático, fracasó por la falta de apoyos y la guerra; abre la Restauración."
    ]) +
    "<h5>3. Comentario de texto, mapa o gráfica</h5>" +
    "<p>Los cinco pasos del apartado anterior. En este tema tienen más probabilidad: Constitución de 1869 o de 1845, manifiesto de 1868, Estatuto Real, Convenio de Vergara, decreto de Mendizábal; un mapa de la Primera Guerra Carlista o de la desamortización.</p>" +
    "<h5>4. Cronología y relación</h5>" +
    "<p>«Ordena y sitúa» o «relaciona»: practica con las actividades de ordenar. Una regla útil: construye una <b>línea de tres tramos</b> (1833-1843 regencias y guerra; 1843-1868 reinado efectivo de Isabel II; 1868-1874 Sexenio).</p>" +
    "<p>Para practicar, resuelve los ejercicios del final: los de nivel ★★★ traen una rúbrica con la que puntuarte.</p>" +
    "<h5>Comprueba lo aprendido</h5>" +
    w("quiz", "quiz6") + w("orden", "orden6c") + w("quiz", "errores") + w("tarjetas", "tarjetas6") });
})(typeof window !== "undefined" ? window : this);
