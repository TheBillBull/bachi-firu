/* ============================================================
   Historia de España · tema 5 · dos interactivos
   hesp_etapas: barra proporcional de las etapas de 1788 a 1833 + control deslizante por años: qué etapa es y qué hitos han pasado.
   hesp_america: territorios de la América hispana; pulsa uno para ver cuándo y cómo se independizó; modo «Pregúntame».
   Estilos inyectados desde aquí (no en estilos.css). Los datos se verifican con herramientas/verificar_historia_esp_t5.py.
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".hf-barra { display: flex; gap: 2px; margin: 4px 0 6px; }",
    ".hf-seg { flex: 0 0 auto; min-width: 18px; border: 1.5px solid var(--line); border-radius: 6px; height: 46px; padding: 0; cursor: pointer; background: var(--bg-soft, var(--sheet)); color: var(--ink); font: 700 11px/1 var(--body); overflow: hidden; }",
    ".hf-seg:hover { border-color: var(--pen); }",
    ".hf-seg.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hf-seg:focus-visible, .hf-op:focus-visible, .hf-ch:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".hf-eje { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink-faint); margin: 0 0 10px; }",
    ".hf-det { border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; background: var(--sheet); margin-top: 8px; }",
    ".hf-det h5 { margin: 0 0 4px; font: 700 16px/1.3 var(--body); color: var(--ink); }",
    ".hf-det .hf-f { font-size: 12.5px; color: var(--pen); font-weight: 700; letter-spacing: .02em; }",
    ".hf-det ul { margin: 6px 0 0 18px; padding: 0; } .hf-det li { margin: 3px 0; line-height: 1.45; }",
    ".hf-sl { width: 100%; accent-color: var(--pen); }",
    ".hf-ano { font: 700 22px/1.2 var(--body); color: var(--ink); margin-top: 8px; } .hf-ano small { font-size: 13px; color: var(--ink-faint); font-weight: 500; }",
    ".hf-lista { list-style: none; margin: 8px 0 0; padding: 0; }",
    ".hf-lista li { padding: 6px 10px; margin: 4px 0; border-left: 3px solid var(--line); border-radius: 4px; color: var(--ink-faint); line-height: 1.4; }",
    ".hf-lista li.ya { border-left-color: var(--ok); color: var(--ink); background: var(--sheet); }",
    ".hf-lista li.ahora { border-left-color: var(--pen); font-weight: 600; }",
    ".hf-lista b { margin-right: 6px; }",
    ".hf-rey { text-align: center; font: 700 14px/1.3 var(--body); border: 2px solid var(--pen); color: var(--pen); border-radius: 10px; padding: 8px 10px; margin: 4px auto 10px; max-width: 320px; }",
    ".hf-gr { margin: 8px 0 4px; font: 700 12px/1.3 var(--body); color: var(--ink-faint); text-transform: uppercase; letter-spacing: .04em; }",
    ".hf-fich { display: flex; flex-wrap: wrap; gap: 6px; }",
    ".hf-ch, .hf-op { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".hf-ch:hover, .hf-op:hover { border-color: var(--pen); }",
    ".hf-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".hf-op.ok { border-color: var(--ok); background: var(--ok); color: #fff; }",
    ".hf-op.mal { border-color: var(--red, #c0392b); opacity: .6; }",
    ".hf-q { border: 1.5px dashed var(--line); border-radius: 12px; padding: 10px 12px; margin-top: 10px; }",
    ".hf-q p { margin: 0 0 8px; line-height: 1.45; }",
    ".hf-res { margin-top: 8px; font-weight: 600; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("hf-css")) return;
    var s = document.createElement("style"); s.id = "hf-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // ---------------------------------------------------------------- etapas 1788-1833
  var ETAPAS = [
    { n: "Carlos IV", c: "Reinado de Carlos IV (hasta 1808)", d: 1788, h: 1808,
      l: ["Godoy, primer ministro desde 1792; Revolución francesa (1789) y Guerra de la Convención (1793-1795).", "Alianza con Francia (San Ildefonso, 1796); Trafalgar (1805) y Fontainebleau (1807).", "Motín de Aranjuez y abdicaciones de Bayona (1808)."] },
    { n: "Guerra", c: "Guerra de la Independencia", d: 1808, h: 1814,
      l: ["Dos de Mayo (1808), Juntas y victoria de Bailén (1808); José I Bonaparte rey (1808-1813).", "Cortes de Cádiz (1810) y Constitución de 1812; guerrilla.", "Arapiles (1812), Vitoria (1813) y Tratado de Valençay (1813); el rey vuelve en 1814."] },
    { n: "Sexenio", c: "Sexenio Absolutista", d: 1814, h: 1820,
      l: ["Manifiesto de los Persas y decreto de Valencia (1814): Fernando VII deroga la Constitución.", "Represión de liberales y afrancesados; pronunciamientos fallidos.", "Se acaba con el pronunciamiento de Riego (1 de enero de 1820)."] },
    { n: "Trienio", c: "Trienio Liberal", d: 1820, h: 1823,
      l: ["El rey jura la Constitución de 1812 (9 de marzo de 1820).", "Liberales moderados contra exaltados; el rey conspira; partidas realistas.", "Cien Mil Hijos de San Luis (abril de 1823) y Trocadero (agosto)."] },
    { n: "Década", c: "Década Ominosa", d: 1823, h: 1833,
      l: ["Absolutismo de nuevo y represión; reformas de Hacienda de López Ballesteros.", "Ultras contra el rey: los Agraviados (1827).", "Pragmática Sanción (1830) y muerte de Fernando VII (29 de septiembre de 1833)."] }
  ];
  var HITOS = [
    { a: 1789, t: "Revolución francesa" }, { a: 1795, t: "Paz de Basilea con Francia" },
    { a: 1805, t: "Trafalgar" }, { a: 1807, t: "Tratado de Fontainebleau" },
    { a: 1808, t: "Motín de Aranjuez, Dos de Mayo y abdicaciones de Bayona" }, { a: 1812, t: "Constitución de Cádiz" },
    { a: 1814, t: "Fernando VII deroga la Constitución" }, { a: 1820, t: "Pronunciamiento de Riego" },
    { a: 1823, t: "Cien Mil Hijos de San Luis" }, { a: 1830, t: "Pragmática Sanción" },
    { a: 1833, t: "Muere Fernando VII" }
  ];
  var INI = 1788, FIN = 1833;
  function etapaEn(a) {
    for (var i = ETAPAS.length - 1; i >= 0; i--) if (a >= ETAPAS[i].d) return ETAPAS[i];
    return ETAPAS[0];
  }

  B.w.hesp_etapas = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Los " + (FIN - INI) + " años de 1788 a 1833, etapa a etapa");
    cuerpo.innerHTML = '<p class="w-intro">La barra respeta la duración real de cada etapa. Pulsa una para leer sus ideas clave o mueve el control para ver en qué etapa estás en cada año.</p>' +
      '<div class="hf-barra">' + ETAPAS.map(function (r, i) {
        return '<button type="button" class="hf-seg" data-i="' + i + '" style="flex-grow:' + (r.h - r.d) + '" title="' + r.c + '">' + r.n + "</button>";
      }).join("") + '</div><div class="hf-eje"><span>1788</span><span>1808</span><span>1833</span></div>' +
      '<div class="hf-det" aria-live="polite"></div>' +
      '<div class="hf-ano"><span data-a>1788</span> <small data-r></small></div>' +
      '<input class="hf-sl" type="range" min="' + INI + '" max="' + FIN + '" step="1" value="' + INI + '" aria-label="Año entre 1788 y 1833">' +
      '<div class="lectura anch" data-z></div>' +
      '<ul class="hf-lista">' + HITOS.map(function (h, i) { return '<li data-i="' + i + '"><b>' + h.a + "</b>" + h.t + "</li>"; }).join("") + "</ul>" +
      '<p class="w-pie">En 45 años hay cinco etapas. La más corta (la Guerra, 6 años) y el Trienio (3 años) pesan más que la Década Ominosa (10 años).</p>';
    var det = cuerpo.querySelector(".hf-det"), segs = cuerpo.querySelectorAll(".hf-seg"), sl = cuerpo.querySelector(".hf-sl"), lis = cuerpo.querySelectorAll(".hf-lista li");
    function ficha(r) {
      Array.prototype.forEach.call(segs, function (s, k) { s.classList.toggle("sel", ETAPAS[k] === r); });
      det.innerHTML = "<h5>" + r.c + '</h5><div class="hf-f">' + r.d + " → " + r.h + " · " + (r.h - r.d) + " años</div><ul>" +
        r.l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    }
    function pintar() {
      var a = +sl.value, r = etapaEn(a);
      var pas = HITOS.filter(function (h) { return h.a <= a; }), ult = pas.length - 1;
      cuerpo.querySelector("[data-a]").textContent = a;
      cuerpo.querySelector("[data-r]").textContent = "· " + r.c + " (año " + (a - r.d + 1) + " de la etapa)";
      cuerpo.querySelector("[data-z]").textContent = "Hitos cumplidos: " + pas.length + " de " + HITOS.length + " · han pasado " + (a - INI) + " años desde 1788";
      Array.prototype.forEach.call(lis, function (li, i) { li.classList.toggle("ya", i <= ult); li.classList.toggle("ahora", i === ult); });
      ficha(r);
    }
    cuerpo.addEventListener("click", function (ev) {
      var s = ev.target.closest(".hf-seg");
      if (s) { var r = ETAPAS[+s.getAttribute("data-i")]; sl.value = r.d; pintar(); }
    });
    sl.addEventListener("input", pintar);
    pintar();
  };

  // ---------------------------------------------------------------- independencia de la América hispana
  var PAISES = [
    { k: "México", a: 1821, h: "Plan de Iguala (1821)", p: "Iturbide", f: "Tras el Grito de Dolores (1810, Hidalgo) y Morelos, el militar realista Iturbide pacta con los insurgentes y México es independiente en 1821." },
    { k: "Venezuela", a: 1821, h: "Carabobo (1821)", p: "Bolívar", f: "Declara la independencia en 1811, pero la guerra se decide con la victoria de Bolívar en Carabobo en 1821." },
    { k: "Colombia", a: 1819, h: "Boyacá (1819)", p: "Bolívar", f: "Bolívar cruza los Andes y vence en Boyacá en 1819; nace la Gran Colombia." },
    { k: "Ecuador", a: 1822, h: "Pichincha (1822)", p: "Sucre", f: "El mariscal Sucre vence en Pichincha, junto a Quito, en 1822." },
    { k: "Argentina", a: 1816, h: "Congreso de Tucumán (1816)", p: "San Martín", f: "Declara la independencia en Tucumán en 1816; San Martín organiza desde allí el Ejército de los Andes." },
    { k: "Chile", a: 1818, h: "Maipú (1818)", p: "San Martín", f: "San Martín cruza los Andes, vence en Chacabuco (1817) y asegura la independencia en Maipú (1818)." },
    { k: "Perú", a: 1824, h: "Ayacucho (1824)", p: "Sucre", f: "San Martín proclama la independencia en Lima (1821), pero el virreinato resiste hasta que Sucre vence en Ayacucho (9 de diciembre de 1824)." },
    { k: "Bolivia", a: 1825, h: "Proclamación en 1825", p: "Sucre", f: "Tras Ayacucho, el Alto Perú se declara independiente en 1825 y toma el nombre de Bolívar." }
  ];
  B.hesp5 = { ETAPAS: ETAPAS, HITOS: HITOS, PAISES: PAISES };

  B.w.hesp_america = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Cómo se independizó cada país");
    cuerpo.innerHTML = '<p class="w-intro">Pulsa un país para ver su fecha clave, su batalla o hito y su libertador. Después prueba el modo «Pregúntame».</p>' +
      '<div class="hf-fich">' + PAISES.map(function (c, i) { return '<button type="button" class="hf-ch" data-i="' + i + '">' + c.k + "</button>"; }).join("") + "</div>" +
      '<div class="hf-det" aria-live="polite" data-det><p>Pulsa un país.</p></div>' +
      '<div class="hf-q"><button type="button" class="chip-btn" data-preg>Pregúntame</button> <span data-pt>Aciertos: 0 de 0</span><div data-qq></div></div>' +
      '<p class="w-pie">Tres nombres que no debes mezclar: Bolívar (norte), San Martín (sur) y Sucre (el que gana Ayacucho).</p>';
    var det = cuerpo.querySelector("[data-det]"), btns = cuerpo.querySelectorAll(".hf-ch"), qq = cuerpo.querySelector("[data-qq]");
    var ac = 0, n = 0, turno = 0, actual = -1, contada = false;
    cuerpo.addEventListener("click", function (ev) {
      var b = ev.target.closest(".hf-ch");
      if (b) {
        var c = PAISES[+b.getAttribute("data-i")];
        Array.prototype.forEach.call(btns, function (x) { x.classList.toggle("sel", x === b); });
        det.innerHTML = "<h5>" + c.k + '</h5><div class="hf-f">' + c.a + " · " + c.h + " · líder: " + c.p + "</div><p>" + c.f + "</p>";
        return;
      }
      if (ev.target.closest("[data-preg]")) {
        var orden = [6, 2, 4, 0, 3, 5, 1, 7];
        actual = orden[turno % orden.length]; turno++; contada = false;
        var ops = [actual], k = (actual + 3) % PAISES.length;
        while (ops.length < 4) { if (ops.indexOf(k) < 0) ops.push(k); k = (k + 2) % PAISES.length; }
        ops.sort(function (x, y) { return ((x * 7 + turno) % 11) - ((y * 7 + turno) % 11); });
        qq.innerHTML = "<p><b>¿Qué país es?</b> Su hito: " + PAISES[actual].h + ". Líder: " + PAISES[actual].p + '.</p><div class="hf-fich">' +
          ops.map(function (i) { return '<button type="button" class="hf-op" data-o="' + i + '">' + PAISES[i].k + "</button>"; }).join("") + '</div><div class="hf-res" data-res></div>';
        return;
      }
      var o = ev.target.closest(".hf-op");
      if (o && actual >= 0 && !qq.querySelector(".hf-op.ok")) {
        var i = +o.getAttribute("data-o"), res = qq.querySelector("[data-res]");
        if (!contada) { contada = true; n++; if (i === actual) ac++; }
        if (i === actual) { o.classList.add("ok"); res.textContent = "Correcto: " + PAISES[actual].k + " (" + PAISES[actual].a + ")."; }
        else { o.classList.add("mal"); res.textContent = "No es ese; prueba otra vez."; }
        cuerpo.querySelector("[data-pt]").textContent = "Aciertos: " + ac + " de " + n;
      }
    });
  };
})(typeof window !== "undefined" ? window : this);
