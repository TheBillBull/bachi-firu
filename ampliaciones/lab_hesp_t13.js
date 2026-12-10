/* ============================================================
   Historia de España · tema 13 · un interactivo
   hesp13_urnas: elecciones del 15-6-1977, porcentaje de votos frente a porcentaje de escaños (350 diputados).
   Al elegir un partido se ve cuántos puntos gana o pierde por el sistema electoral. Cifras redondeadas
   (Ministerio del Interior / Congreso), verificadas con herramientas/verificar_historia_esp_t13.py.
   Estilos inyectados desde aquí (no en estilos.css).
   ============================================================ */
(function (global) {
  "use strict";
  var B = global.BACHI;
  if (!B) return;

  var CSS = [
    ".h13-fich { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }",
    ".h13-ch { border: 1.5px solid var(--line); border-radius: 18px; background: var(--sheet); color: var(--ink); font: 600 13px/1.2 var(--body); padding: 7px 12px; cursor: pointer; }",
    ".h13-ch:hover { border-color: var(--pen); }",
    ".h13-ch.sel { background: var(--pen); color: #fff; border-color: var(--pen); }",
    ".h13-ch:focus-visible { outline: 2.5px solid var(--pen); outline-offset: 2px; }",
    ".h13-fila { display: grid; grid-template-columns: 70px 1fr; align-items: center; gap: 8px; margin: 5px 0; font: 14px/1.3 var(--body); color: var(--ink); }",
    ".h13-fila.sel { font-weight: 700; }",
    ".h13-b { position: relative; height: 15px; background: var(--line); border-radius: 4px; margin: 2px 0; overflow: hidden; }",
    ".h13-b i { display: block; height: 100%; border-radius: 4px; }",
    ".h13-b.v i { background: #3b5b8a; } .h13-b.e i { background: #2f7a5a; }",
    ".h13-b span { position: absolute; left: 6px; top: 0; font: 700 11px/15px var(--body); color: #fff; mix-blend-mode: normal; text-shadow: 0 0 2px rgba(0,0,0,.6); }",
    ".h13-fila:not(.sel) { opacity: .6; }",
    ".h13-leyenda { font-size: 13px; margin: 4px 0 8px; } .h13-leyenda b.v { color: #3b5b8a; } .h13-leyenda b.e { color: #2f7a5a; }",
    ".h13-nota { margin-top: 8px; line-height: 1.5; font-size: 14px; }"
  ].join("\n");
  function estilos() {
    if (document.getElementById("h13-css")) return;
    var s = document.createElement("style"); s.id = "h13-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  var TOTAL = 350, MAYORIA = 176;
  // porcentaje de votos (redondeado) y escaños en el Congreso, 15-6-1977
  var PARTIDOS = [
    { n: "UCD", v: 34, e: 165 },
    { n: "PSOE", v: 29, e: 118 },
    { n: "PCE", v: 9, e: 20 },
    { n: "AP", v: 8, e: 16 },
    { n: "Otros", v: 20, e: 31 }
  ];
  function fm(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }

  B.w.hesp13_urnas = function (host) {
    estilos();
    var cuerpo = B.caja(host, "Pruébalo", "Elecciones de 1977: ¿votos o escaños?");
    cuerpo.innerHTML = '<p class="w-intro">Cada partido tiene dos barras: su porcentaje de votos y su porcentaje de escaños. Elige uno para ver cuánto le favoreció o le perjudicó el sistema electoral.</p>' +
      '<div class="h13-fich">' + [{ n: "Todos" }].concat(PARTIDOS).map(function (p, i) {
        return '<button type="button" class="h13-ch' + (i ? "" : " sel") + '" data-p="' + (i - 1) + '">' + p.n + "</button>"; }).join("") + "</div>" +
      '<p class="h13-leyenda"><b class="v">Azul</b>: % de votos · <b class="e">Verde</b>: % de escaños (de 350)</p>' +
      '<div data-barras></div><p class="h13-nota" data-nota></p>' +
      '<p class="w-pie">Cifras redondeadas. Mayoría absoluta: 176 de 350 diputados (la UCD tuvo 165, así que gobernó en minoría). Los partidos «Otros» agrupan a nacionalistas y a la izquierda menor.</p>';
    var foco = -1;
    function pinta() {
      cuerpo.querySelector("[data-barras]").innerHTML = PARTIDOS.map(function (p, i) {
        var pe = p.e / TOTAL * 100;
        return '<div class="h13-fila' + (foco < 0 || foco === i ? " sel" : "") + '" data-i="' + i + '"><b>' + p.n + '</b><div>' +
          '<div class="h13-b v"><i style="width:' + p.v + '%"></i><span>' + p.v + " % votos</span></div>" +
          '<div class="h13-b e"><i style="width:' + pe + '%"></i><span>' + fm(pe) + " % escaños (" + p.e + ")</span></div></div></div>";
      }).join("");
      var nota = cuerpo.querySelector("[data-nota]");
      if (foco < 0) { nota.textContent = "La UCD ganó, pero no tuvo mayoría absoluta (176 escaños). Elige un partido para ver su diferencia."; return; }
      var p = PARTIDOS[foco], pe = p.e / TOTAL * 100, d = pe - p.v;
      nota.innerHTML = "<b>" + p.n + ":</b> " + p.v + " % de los votos → " + p.e + " de " + TOTAL + " escaños (" + fm(pe) + " %), " +
        (d > 0 ? "<b>+" : "<b>−") + fm(Math.abs(d)) + " puntos</b> " + (d > 0 ? "de ventaja" : "de pérdida") + " por el sistema electoral." +
        (p.n === "UCD" ? " Le faltaron " + (MAYORIA - p.e) + " escaños para la mayoría absoluta." : "");
    }
    cuerpo.addEventListener("click", function (ev) {
      var c = ev.target.closest(".h13-ch");
      if (!c) return;
      foco = +c.getAttribute("data-p");
      Array.prototype.forEach.call(cuerpo.querySelectorAll(".h13-ch"), function (x) { x.classList.toggle("sel", x === c); });
      pinta();
    });
    pinta();
  };
  B.hesp13 = { PARTIDOS: PARTIDOS, TOTAL: TOTAL, MAYORIA: MAYORIA };
})(typeof window !== "undefined" ? window : this);
