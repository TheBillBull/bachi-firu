/* ============================================================
   Historia de España · tema 12 · un interactivo
   hesp12_sectores: población activa por sectores (1950, 1960, 1970, 1975), barras apiladas; al elegir un sector
   se resalta y se muestra su cambio en puntos. Cifras aproximadas (censos/INE, redondeadas), verificadas con
   herramientas/verificar_historia_esp_t12.py. Estilos inyectados desde aquí (no en estilos.css).
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".h12-fich { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }",
    ".h12-ch { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".h12-ch:hover { border-color: var(--pen); }",
    ".h12-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".h12-ch:focus-visible, .h12-fila:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h12-fila { display: grid; grid-template-columns: 44px 1fr; align-items: center; gap: 8px; width: 100%; border: 0; background: none; color: var(--ink); font: 14px/1.3 var(--body); padding: 4px 0; text-align: left; cursor: pointer; }",
    ".h12-fila.sel { font-weight: 700; }",
    ".h12-barra { display: flex; height: 30px; border-radius: 6px; overflow: hidden; border: 1px solid var(--line); }",
    ".h12-seg { display: flex; align-items: center; justify-content: center; color: #fff; font: 700 12px/1 var(--body); min-width: 0; overflow: hidden; transition: opacity .15s; }",
    ".h12-seg[data-s='0'] { background: #8a6d1d; } .h12-seg[data-s='1'] { background: #3b5b8a; } .h12-seg[data-s='2'] { background: #2f7a5a; }",
    ".h12-barra.foco .h12-seg { opacity: .28; } .h12-barra.foco .h12-seg.on { opacity: 1; }",
    ".h12-nota { margin-top: 8px; line-height: 1.5; font-size: 14px; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h12-css")) return;
    var s = document.createElement("style"); s.id = "h12-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  var SECTORES = ["Agricultura", "Industria", "Servicios"];
  // porcentajes aproximados de la población activa (censos e INE, redondeados); cada fila suma 100
  var DATOS = [
    { a: 1950, v: [48, 26, 26], e: "Autarquía: casi la mitad de los trabajadores está en el campo." },
    { a: 1960, v: [42, 32, 26], e: "Plan de Estabilización: empieza el despegue industrial." },
    { a: 1970, v: [29, 37, 34], e: "Desarrollismo: los servicios ya superan a la agricultura." },
    { a: 1975, v: [22, 37, 41], e: "Crisis del petróleo: el sector servicios es el primero." }
  ];

  B.w.hesp12_sectores = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "¿En qué trabajaban los españoles? (población activa por sectores)");
    cuerpo.innerHTML = '<p class="w-intro">Cada barra es el 100 % de los trabajadores en ese año. Elige un sector para resaltarlo y ver cuánto cambió.</p>' +
      '<div class="h12-fich">' + ["Todos"].concat(SECTORES).map(function (n, i) {
        return '<button type="button" class="h12-ch' + (i ? "" : " sel") + '" data-s="' + (i - 1) + '">' + n + "</button>"; }).join("") + "</div>" +
      '<div data-barras></div><p class="h12-nota" data-nota></p>' +
      '<p class="w-pie">Cifras aproximadas (censos y estadísticas del INE, redondeadas). El truco: la agricultura baja, la industria sube hasta 1970 y los servicios solo suben (desde 1960).</p>';
    var foco = -1;
    function pinta() {
      cuerpo.querySelector("[data-barras]").innerHTML = DATOS.map(function (d) {
        return '<button type="button" class="h12-fila" data-a="' + d.a + '" title="' + d.e + '"><b>' + d.a + '</b><span class="h12-barra' + (foco >= 0 ? " foco" : "") + '">' +
          d.v.map(function (x, s) { return '<span class="h12-seg' + (s === foco ? " on" : "") + '" data-s="' + s + '" style="width:' + x + '%">' + x + " %</span>"; }).join("") + "</span></button>";
      }).join("");
      var nota = cuerpo.querySelector("[data-nota]");
      if (foco < 0) { nota.textContent = "Elige un sector, o pulsa un año para leer qué ocurría."; return; }
      var ini = DATOS[0].v[foco], fin = DATOS[DATOS.length - 1].v[foco], dif = fin - ini;
      nota.innerHTML = "<b>" + SECTORES[foco] + ":</b> " + DATOS.map(function (d) { return d.v[foco] + " %"; }).join(" → ") + " (de 1950 a 1975, " + (dif > 0 ? "+" : "−") + Math.abs(dif) + " puntos).";
    }
    cuerpo.addEventListener("click", function (ev) {
      var c = ev.target.closest(".h12-ch");
      if (c) {
        foco = +c.getAttribute("data-s");
        Array.prototype.forEach.call(cuerpo.querySelectorAll(".h12-ch"), function (x) { x.classList.toggle("sel", x === c); });
        pinta(); return;
      }
      var f = ev.target.closest(".h12-fila");
      if (f) {
        var d = DATOS.filter(function (x) { return x.a === +f.getAttribute("data-a"); })[0];
        pinta();
        cuerpo.querySelector("[data-nota]").innerHTML = "<b>" + d.a + ":</b> " + d.e + " (Agricultura " + d.v[0] + " %, industria " + d.v[1] + " %, servicios " + d.v[2] + " %.)";
      }
    });
    pinta();
  };
  B.hesp12 = { DATOS: DATOS, SECTORES: SECTORES };
})(typeof window !== "undefined" ? window : this);
