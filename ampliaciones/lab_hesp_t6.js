/* ============================================================
   Historia de España · tema 6 · dos interactivos
   hesp6_etapas: barra proporcional de las etapas de 1833 a 1874 + control deslizante por años: qué etapa es y qué hitos han pasado.
   hesp6_const: compara las constituciones de 1837, 1845 y 1869 criterio a criterio; modo «Pregúntame».
   Estilos inyectados desde aquí (no en estilos.css). Los datos se verifican con herramientas/verificar_historia_esp_t6.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".hg-barra { display: flex; gap: 2px; margin: 4px 0 6px; }",
    ".hg-seg { flex: 0 0 auto; min-width: 18px; border: 1.5px solid var(--line); border-radius: 6px; height: 46px; padding: 0; cursor: pointer; background: var(--bg-soft, var(--sheet)); color: var(--ink); font: 700 11px/1 var(--body); overflow: hidden; }",
    ".hg-seg:hover { border-color: var(--pen); }",
    ".hg-seg.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hg-seg:focus-visible, .hg-op:focus-visible, .hg-ch:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".hg-eje { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink-faint); margin: 0 0 10px; }",
    ".hg-det { border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; background: var(--sheet); margin-top: 8px; }",
    ".hg-det h5 { margin: 0 0 4px; font: 700 16px/1.3 var(--body); color: var(--ink); }",
    ".hg-det .hg-f { font-size: 12.5px; color: var(--pen); font-weight: 700; letter-spacing: .02em; }",
    ".hg-det ul { margin: 6px 0 0 18px; padding: 0; } .hg-det li { margin: 3px 0; line-height: 1.45; }",
    ".hg-sl { width: 100%; accent-color: var(--pen); }",
    ".hg-ano { font: 700 22px/1.2 var(--body); color: var(--ink); margin-top: 8px; } .hg-ano small { font-size: 13px; color: var(--ink-faint); font-weight: 500; }",
    ".hg-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".hg-lista li { padding: 6px 10px; margin: 4px 0; border-left: 3px solid var(--line); border-radius: 4px; color: var(--ink-faint); line-height: 1.4; }",
    ".hg-lista li.ya { border-left-color: var(--ok); color: var(--ink); background: var(--sheet); }",
    ".hg-lista li.ahora { border-left-color: var(--pen); font-weight: 600; }",
    ".hg-lista b { margin-right: 6px; }",
    ".hg-rey { text-align: center; font: 700 14px/1.3 var(--body); border: 2px solid var(--pen); color: var(--pen); border-radius: 10px; padding: 8px 10px; margin: 4px auto 10px; max-width: 320px; }",
    ".hg-gr { margin: 8px 0 4px; font: 700 12px/1.3 var(--body); color: var(--ink-faint); text-transform: uppercase; letter-spacing: .04em; }",
    ".hg-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".hg-ch, .hg-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".hg-ch:hover, .hg-op:hover { border-color: var(--pen); }",
    ".hg-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hg-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".hg-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".hg-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".hg-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".hg-res { margin-top: 8px; font-weight: 600; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("hg-css")) return;
    var s = document.createElement("style"); s.id = "hg-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // ---------------------------------------------------------------- etapas 1833-1874
  var ETAPAS = [
    { n: "Cristina", c: "Regencia de María Cristina y Primera Guerra Carlista", d: 1833, h: 1840,
      l: ["Muere Fernando VII (1833); Manifiesto de Abrantes y estallido de la guerra carlista.", "Estatuto Real (1834); desamortización de Mendizábal (1836); Constitución de 1837.", "Convenio de Vergara (1839); en 1840 María Cristina renuncia a la regencia."] },
    { n: "Espartero", c: "Regencia de Espartero", d: 1840, h: 1843,
      l: ["Las Cortes eligen regente único a Espartero (1841).", "Gobierno personalista; bombardeo de Barcelona (1842).", "Pronunciamiento de Narváez y O'Donnell (1843); Isabel II, mayor de edad con 13 años."] },
    { n: "Moderados", c: "Moderados en el poder (Década Moderada, 1844-1854)", d: 1843, h: 1854,
      l: ["Narváez gobierna; Guardia Civil (1844) y Constitución de 1845.", "Reforma fiscal de 1845 y Concordato de 1851.", "Corrupción y aislamiento de la reina; la Vicalvarada (1854) acaba la etapa."] },
    { n: "Bienio", c: "Bienio Progresista", d: 1854, h: 1856,
      l: ["Vicalvarada y Manifiesto de Manzanares (1854); Espartero y O'Donnell en el gobierno.", "Ley Madoz (1855) y Ley General de Ferrocarriles (1855).", "O'Donnell derriba a Espartero (1856)."] },
    { n: "Unión Liberal y crisis", c: "Unión Liberal y crisis final del reinado", d: 1856, h: 1868,
      l: ["O'Donnell gobierna de 1858 a 1863; Guerra de África y Ley Moyano (1857).", "Crisis financiera (1864-1866); Pacto de Ostende (1866).", "Muere Narváez (1868); cae el sistema isabelino."] },
    { n: "Sexenio", c: "Sexenio Democrático", d: 1868, h: 1874,
      l: ["Gloriosa (1868) y Constitución de 1869.", "Amadeo I (1871-1873) y Primera República (1873-1874).", "Golpe de Pavía (enero de 1874) y pronunciamiento de Martínez Campos (diciembre)."] }
  ];
  var HITOS = [
    { a: 1833, t: "Muere Fernando VII y empieza la guerra carlista" }, { a: 1834, t: "Estatuto Real" },
    { a: 1836, t: "Desamortización de Mendizábal" }, { a: 1837, t: "Constitución progresista de 1837" },
    { a: 1839, t: "Convenio de Vergara" }, { a: 1844, t: "Creación de la Guardia Civil" },
    { a: 1845, t: "Constitución moderada de 1845" }, { a: 1851, t: "Concordato con la Santa Sede" },
    { a: 1854, t: "Vicalvarada" }, { a: 1855, t: "Ley Madoz" },
    { a: 1868, t: "Revolución Gloriosa" }, { a: 1869, t: "Constitución de 1869" },
    { a: 1871, t: "Amadeo I, proclamado rey" }, { a: 1873, t: "Proclamación de la Primera República" },
    { a: 1874, t: "Golpe de Pavía y pronunciamiento de Sagunto" }
  ];
  var INI = 1833, FIN = 1874;
  function etapaEn(a) {
    for (var i = ETAPAS.length - 1; i >= 0; i--) if (a >= ETAPAS[i].d) return ETAPAS[i];
    return ETAPAS[0];
  }

  B.w.hesp6_etapas = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Los " + (FIN - INI) + " años de 1833 a 1874, etapa a etapa");
    cuerpo.innerHTML = '<p class="w-intro">La barra respeta la duración real de cada etapa. Pulsa una para leer sus ideas clave o mueve el control para ver en qué etapa estás en cada año.</p>' +
      '<div class="hg-barra">' + ETAPAS.map(function (r, i) {
        return '<button type="button" class="hg-seg" data-i="' + i + '" style="flex-grow:' + (r.h - r.d) + '" title="' + r.c + '">' + r.n + "</button>";
      }).join("") + '</div><div class="hg-eje"><span>1833</span><span>1854</span><span>1874</span></div>' +
      '<div class="hg-det" aria-live="polite"></div>' +
      '<div class="hg-ano"><span data-a>1833</span> <small data-r></small></div>' +
      '<input class="hg-sl" type="range" min="' + INI + '" max="' + FIN + '" step="1" value="' + INI + '" aria-label="Año entre 1833 y 1874">' +
      '<div class="lectura anch" data-z></div>' +
      '<ul class="hg-lista">' + HITOS.map(function (h, i) { return '<li data-i="' + i + '"><b>' + h.a + "</b>" + h.t + "</li>"; }).join("") + "</ul>" +
      '<p class="w-pie">Cada etapa empieza con un cambio de régimen o de gobierno: las más cortas (el Bienio, 2 años) pesan más en el examen que su duración.</p>';
    var det = cuerpo.querySelector(".hg-det"), segs = cuerpo.querySelectorAll(".hg-seg"), sl = cuerpo.querySelector(".hg-sl"), lis = cuerpo.querySelectorAll(".hg-lista li");
    function ficha(r) {
      Array.prototype.forEach.call(segs, function (s, k) { s.classList.toggle("sel", ETAPAS[k] === r); });
      det.innerHTML = "<h5>" + r.c + '</h5><div class="hg-f">' + r.d + " → " + r.h + " · " + (r.h - r.d) + " años</div><ul>" +
        r.l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    }
    function pintar() {
      var a = +sl.value, r = etapaEn(a);
      var pas = HITOS.filter(function (h) { return h.a <= a; }), ult = pas.length - 1;
      cuerpo.querySelector("[data-a]").textContent = a;
      cuerpo.querySelector("[data-r]").textContent = "· " + r.c + " (año " + (a - r.d + 1) + " de la etapa)";
      cuerpo.querySelector("[data-z]").textContent = "Hitos cumplidos: " + pas.length + " de " + HITOS.length + " · han pasado " + (a - INI) + " años desde 1833";
      Array.prototype.forEach.call(lis, function (li, i) { li.classList.toggle("ya", i <= ult); li.classList.toggle("ahora", i === ult); });
      ficha(r);
    }
    cuerpo.addEventListener("click", function (ev) {
      var s = ev.target.closest(".hg-seg");
      if (s) { var r = ETAPAS[+s.getAttribute("data-i")]; sl.value = r.d; pintar(); }
    });
    sl.addEventListener("input", pintar);
    pintar();
  };

  // ---------------------------------------------------------------- comparar constituciones
  var CONS = ["Constitución de 1837", "Constitución de 1845", "Constitución de 1869"];
  var CRITERIOS = [
    { k: "Soberanía", v: ["Nacional (preámbulo); las leyes las hacen las Cortes con el rey", "Compartida entre el rey y las Cortes", "Nacional: de la Nación emanan todos los poderes (art. 32)"] },
    { k: "Sufragio", v: ["Censitario: votan los que pagan cierta renta", "Censitario muy restringido: menos del 1 % de la población", "Universal masculino: varones mayores de 25 años"] },
    { k: "Senado", v: ["Electivo: el rey elige entre listas votadas", "De nombramiento real y vitalicio", "Elegido por sufragio indirecto"] },
    { k: "Rey", v: ["Veto absoluto y derecho de disolver las Cortes", "Gran poder: veto, disolución y nombramiento de senadores", "Monarquía democrática: poder muy limitado"] },
    { k: "Derechos", v: ["Declarados, con imprenta sin censura previa", "Declarados, pero remitidos a leyes que los limitan", "Amplísimos, «naturales» y con jurado"] },
    { k: "Religión", v: ["El Estado mantiene el culto católico, sin prohibir otros", "Católica y oficial; el Estado sostiene el culto", "Libertad de cultos (art. 21)"] },
    { k: "Poder local", v: ["Alcaldes elegidos y Milicia Nacional", "Alcaldes nombrados por el gobierno y Guardia Civil", "Ayuntamientos y diputaciones elegidos por sufragio universal"] }
  ];
  B.hesp6 = { ETAPAS: ETAPAS, HITOS: HITOS, CONS: CONS, CRITERIOS: CRITERIOS };

  B.w.hesp6_const = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Compara las constituciones de 1837, 1845 y 1869");
    cuerpo.innerHTML = '<p class="w-intro">Pulsa un criterio para ver cómo lo resuelve cada constitución. Después prueba el modo «Pregúntame».</p>' +
      '<div class="hg-fich">' + CRITERIOS.map(function (c, i) { return '<button type="button" class="hg-ch" data-i="' + i + '">' + c.k + "</button>"; }).join("") + "</div>" +
      '<div class="hg-det" aria-live="polite" data-det><p>Pulsa un criterio.</p></div>' +
      '<div class="hg-q"><button type="button" class="chip-btn" data-preg>Pregúntame</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Regla útil: 1837 y 1869 son «de la nación»; 1845 es «del rey y las Cortes». El sufragio universal solo aparece en 1869.</p>';
    var det = cuerpo.querySelector("[data-det]"), btns = cuerpo.querySelectorAll(".hg-ch"), qq = cuerpo.querySelector("[data-qq]");
    var ac = 0, n = 0, turno = 0, actual = null, contada = false;
    cuerpo.addEventListener("click", function (ev) {
      var b = ev.target.closest(".hg-ch");
      if (b) {
        var c = CRITERIOS[+b.getAttribute("data-i")];
        Array.prototype.forEach.call(btns, function (x) { x.classList.toggle("sel", x === b); });
        det.innerHTML = "<h5>" + c.k + "</h5><ul>" + c.v.map(function (t, j) { return "<li><b>" + CONS[j].replace("Constitución de ", "") + ":</b> " + t + "</li>"; }).join("") + "</ul>";
        return;
      }
      if (ev.target.closest("[data-preg]")) {
        var ci = (turno * 3 + 1) % CRITERIOS.length, cj = (turno + ci) % 3;
        turno++; contada = false; actual = cj;
        qq.innerHTML = "<p><b>¿De qué constitución es este rasgo?</b> «" + CRITERIOS[ci].v[cj] + '»</p><div class="hg-fich">' +
          CONS.map(function (t, j) { return '<button type="button" class="hg-op" data-o="' + j + '">' + t.replace("Constitución de ", "") + "</button>"; }).join("") + '</div><div class="hg-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".hg-op");
      if (o && actual !== null && !qq.querySelector(".hg-op.ok")) {
        var i = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (i === actual) ac++; }
        if (i === actual) { o.classList.add("ok"); res.textContent = "Correcto: " + CONS[actual] + "."; }
        else { o.classList.add("mal"); res.textContent = "No es esa; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
  };
})(typeof window !== "undefined" ? window : this);
