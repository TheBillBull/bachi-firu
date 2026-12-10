// Prueba en navegador de los simulacros de Física II: aparecen los 8 (5 originales + sim6–sim8), se abren,
// cada pregunta muestra su solución al pulsar el botón real y no hay errores de consola.
// Uso: node herramientas/pruebas/e2e_fisica2_simulacros.js [movil]
const { lanzar } = require('./e2e_common.js');
(async () => {
  const movil = process.argv[2] === 'movil';
  const { b, p, errs } = await lanzar({ viewport: movil ? { width: 390, height: 844 } : { width: 1280, height: 900 } });
  let mal = 0, n = 0;
  const ok = (nm, cond, info) => { n++; if (!cond) { mal++; console.log('FALLO', nm, String(info === undefined ? '' : info).slice(0, 300)); } };

  await p.click('[data-view=asignaturas]');
  await p.locator('#subjectGrid [data-goto-asig=fisica2]').first().click();
  await p.waitForTimeout(300);
  await p.click('.tab[data-panel=simulacros]');
  await p.waitForTimeout(300);

  const tabs = p.locator('#simulacrosTabs .tab');
  ok('aparecen 8 simulacros', (await tabs.count()) === 8, await tabs.count());
  const titulos = await tabs.allInnerTexts();
  ok('los 5 originales siguen primero', titulos.slice(0, 5).every((t, i) => t.trim() === 'Simulacro ' + (i + 1)), titulos.join(' | '));
  ok('sim6–sim8 al final con su título', [6, 7, 8].every((k, i) => titulos[5 + i].includes('Simulacro ' + k + ' · Física II (formato PAU Madrid 2026)')), titulos.slice(5).join(' | '));

  // originales intactos: el primero sigue teniendo sus bloques
  await tabs.nth(0).click(); await p.waitForTimeout(150);
  ok('sim1 original: sigue mostrando bloques', (await p.locator('#simulacrosPanel .exam-block').count()) > 0);

  for (const k of [6, 7, 8]) {
    await tabs.nth(k - 1).click(); await p.waitForTimeout(200);
    const bloques = p.locator('#simulacrosPanel .exam-block');
    ok(`sim${k}: 7 preguntas`, (await bloques.count()) === 7, await bloques.count());
    const cab = await p.locator('#simulacrosPanel .exam-head h3').allInnerTexts();
    ok(`sim${k}: orden 1, 2A, 2B, 3A, 3B, 4A, 4B`, ['Pregunta 1', 'Pregunta 2A', 'Pregunta 2B', 'Pregunta 3A', 'Pregunta 3B', 'Pregunta 4A', 'Pregunta 4B']
      .every((e, i) => cab[i].includes(e)), cab.join(' | '));
    const pts = await p.locator('#simulacrosPanel .exam-head .pts').allInnerTexts();
    ok(`sim${k}: cada pregunta de 2,5 puntos`, pts.length === 7 && pts.every(t => /2[,.]5/.test(t)), pts.join(' | '));
    const callout = await p.locator('#simulacrosPanel .callout').first().innerText();
    ok(`sim${k}: el aviso suma 17,5 puntos (7 bloques)`, /17[,.]5/.test(callout), callout);
    const enun1 = await bloques.nth(0).locator('.exercise-statement').innerText();
    ok(`sim${k}: instrucciones oficiales y enlace UAM`, /90 min/.test(enun1) && /Cuatro preguntas/.test(enun1)
      && (await bloques.nth(0).locator('.exercise-statement a[href*="uam.es"]').count()) === 1, enun1.slice(0, 200));
    for (let i = 0; i < 7; i++) {
      const bl = bloques.nth(i), btn = bl.locator('.btn-solucion'), sol = bl.locator('.solucion');
      ok(`sim${k} p${i}: solución oculta al inicio`, await sol.isHidden());
      await btn.scrollIntoViewIfNeeded(); await btn.click(); await p.waitForTimeout(40);
      ok(`sim${k} p${i}: solución visible tras pulsar`, await sol.isVisible());
      ok(`sim${k} p${i}: botón dice «Ocultar»`, /Ocultar/.test(await btn.innerText()));
      const t = await sol.innerText();
      ok(`sim${k} p${i}: solución con esquema y criterios de puntuación`, /Esquema/.test(t) && /Criterios de puntuación/.test(t) && t.length > 400, t.length);
      if (i === 6) { await btn.click(); await p.waitForTimeout(40); ok(`sim${k}: se oculta al pulsar de nuevo`, await sol.isHidden()); }
    }
    const ta = bloques.nth(1).locator('textarea.sim-respuesta');
    await ta.fill('prueba'); ok(`sim${k}: textarea editable`, (await ta.inputValue()) === 'prueba');
    if (movil) ok(`sim${k}: sin desborde horizontal`, await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  }

  await tabs.nth(5).click(); await p.waitForTimeout(150);
  await p.locator('#simulacrosPanel .exam-block').nth(0).locator('.btn-solucion').click();
  ok('sim6 p1: la solución muestra la velocidad orbital', /7,56·10³ m\/s/.test(await p.locator('#simulacrosPanel .exam-block').nth(0).locator('.solucion').innerText()));
  await tabs.nth(7).click(); await p.waitForTimeout(150);
  await p.locator('#simulacrosPanel .exam-block').nth(0).locator('.btn-solucion').click();
  ok('sim8 p1: la solución muestra la constante de desintegración del 18F', /1,05·10⁻⁴ s⁻¹/.test(await p.locator('#simulacrosPanel .exam-block').nth(0).locator('.solucion').innerText()));

  ok('sin errores de consola', errs.length === 0, errs.join(' // '));
  console.log(`${n} comprobaciones, ${mal} fallos`);
  await b.close();
  process.exit(mal ? 1 : 0);
})();
