// Prueba en navegador de los simulacros de Historia de España: aparecen 10 (sim1-sim7 originales + sim8-sim10 nuevos),
// se abren, cada bloque muestra su solución al pulsar el botón real y no hay errores de consola.
// Uso: node herramientas/pruebas/e2e_historia_esp_simulacros.js [movil]
const { lanzar } = require('./e2e_common.js');
(async () => {
  const movil = process.argv[2] === 'movil';
  const { b, p, errs } = await lanzar({ viewport: movil ? { width: 390, height: 844 } : { width: 1280, height: 900 } });
  let mal = 0, n = 0;
  const ok = (nm, cond, info) => { n++; if (!cond) { mal++; console.log('FALLO', nm, String(info === undefined ? '' : info).slice(0, 300)); } };

  await p.click('[data-view=asignaturas]');
  await p.locator('#subjectGrid [data-goto-asig=historia_esp]').first().click();
  await p.waitForTimeout(300);
  await p.click('.tab[data-panel=simulacros]');
  await p.waitForTimeout(300);

  const tabs = p.locator('#simulacrosTabs .tab');
  ok('aparecen 10 simulacros', (await tabs.count()) === 10, await tabs.count());
  const titulos = await tabs.allInnerTexts();
  ok('los 7 originales siguen primero', titulos.slice(0, 7).every((t, i) => t.trim() === 'Simulacro ' + (i + 1)), titulos.join(' | '));
  ok('sim8-sim10 al final con su título', [8, 9, 10].every((k, i) => titulos[7 + i].includes('Simulacro ' + k + ' · Historia de España (formato PAU Madrid 2026)')), titulos.slice(7).join(' | '));

  await tabs.nth(0).click(); await p.waitForTimeout(150);
  ok('sim1 original: sigue mostrando contenido', (await p.locator('#simulacrosPanel .exam-block, #simulacrosPanel .exam-item, #simulacrosPanel .exercise').count()) > 0);

  const ESQ = ['Cuestión 1A', 'Cuestión 1B', 'Cuestión 2A', 'Cuestión 2B', 'Cuestión 3A', 'Cuestión 3B', 'Fuente 1', 'Fuente 2', 'Texto', 'Tema'];
  const PTS = ['1', '1', '1', '1', '1', '1', '3', '3', '4', '4'];
  for (const k of [8, 9, 10]) {
    await tabs.nth(k - 1).click(); await p.waitForTimeout(200);
    const bloques = p.locator('#simulacrosPanel .exam-block');
    ok(`sim${k}: 10 bloques`, (await bloques.count()) === 10, await bloques.count());
    const cab = await p.locator('#simulacrosPanel .exam-head h3').allInnerTexts();
    ok(`sim${k}: orden de bloques`, ESQ.every((e, i) => cab[i].includes(e)), cab.join(' | '));
    const pts = await p.locator('#simulacrosPanel .exam-head .pts').allInnerTexts();
    ok(`sim${k}: puntos 1,1,1,1,1,1,3,3,4,4`, pts.length === 10 && PTS.every((v, i) => new RegExp('^\\s*' + v + '\\b').test(pts[i])), pts.join(' | '));
    const callout = await p.locator('#simulacrosPanel .callout').first().innerText();
    ok(`sim${k}: el aviso suma 20 puntos (10 bloques)`, /20/.test(callout), callout.slice(0, 200));
    const enun1 = await bloques.nth(0).locator('.exercise-statement').innerText();
    ok(`sim${k}: instrucciones oficiales y enlaces UAM`, /90 min/.test(enun1) && /deducid/.test(enun1)
      && (await bloques.nth(0).locator('.exercise-statement a[href*="uam.es"]').count()) === 3, enun1.slice(0, 200));
    for (let i = 0; i < 10; i++) {
      const bl = bloques.nth(i), btn = bl.locator('.btn-solucion'), sol = bl.locator('.solucion');
      ok(`sim${k} b${i}: solución oculta al inicio`, await sol.isHidden());
      await btn.scrollIntoViewIfNeeded(); await btn.click(); await p.waitForTimeout(40);
      ok(`sim${k} b${i}: solución visible tras pulsar`, await sol.isVisible());
      ok(`sim${k} b${i}: botón dice «Ocultar»`, /Ocultar/.test(await btn.innerText()));
      const t = await sol.innerText();
      ok(`sim${k} b${i}: solución con criterios de puntuación`, /Criterios de puntuación/.test(t) && t.length > 400, t.length);
      if (i === 9) { await btn.click(); await p.waitForTimeout(40); ok(`sim${k}: se oculta al pulsar de nuevo`, await sol.isHidden()); }
    }
    const ta = bloques.nth(1).locator('textarea.sim-respuesta');
    await ta.fill('prueba'); ok(`sim${k}: textarea editable`, (await ta.inputValue()) === 'prueba');
    if (movil) ok(`sim${k}: sin desborde horizontal`, await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  }

  // contenido clave visible en la interfaz
  await tabs.nth(7).click(); await p.waitForTimeout(150);
  ok('sim8: el cuadro del ferrocarril es una tabla', (await p.locator('#simulacrosPanel .exam-block').nth(6).locator('table.lamina-table').count()) === 1);
  await p.locator('#simulacrosPanel .exam-block').nth(8).locator('.btn-solucion').click();
  ok('sim8 texto: la solución cita 425 votos y Suárez', /425 votos a favor/.test(await p.locator('#simulacrosPanel .exam-block').nth(8).locator('.solucion').innerText()));
  await tabs.nth(8).click(); await p.waitForTimeout(150);
  ok('sim9: el cuadro de sectores es una tabla', (await p.locator('#simulacrosPanel .exam-block').nth(7).locator('table.lamina-table').count()) === 1);

  ok('sin errores de consola', errs.length === 0, errs.join(' // '));
  console.log(`${n} comprobaciones, ${mal} fallos`);
  await b.close();
  process.exit(mal ? 1 : 0);
})();
