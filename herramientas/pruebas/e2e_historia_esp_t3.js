// Prueba pulsando de verdad: ficha «de un vistazo» y los interactivos hesp_reinados y hesp_consejos (tema 3).
// Uso: node herramientas/pruebas/e2e_historia_esp_t3.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't3');
    const d = p.locator('#detail-t3');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp_reinados
    const r = d.locator('[data-w=hesp_reinados]');
    await r.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 6 reinados en la barra', await r.locator('.hm-seg').count(), 6);
    chk(cfg.nom + ': arranca en Reyes Católicos (1474 → 1516, 42 años)', await r.locator('.hm-det').innerText(), t => /Isabel y Fernando/.test(t) && /1474 → 1516/.test(t) && /42 años/.test(t));
    await r.locator('.hm-seg').nth(1).click();
    chk(cfg.nom + ': pulsar Carlos I coloca el año en 1516', await r.locator('[data-a]').innerText(), '1516');
    chk(cfg.nom + ': Carlos I dura 40 años', await r.locator('.hm-det').innerText(), t => /1516 → 1556/.test(t) && /40 años/.test(t));
    const sl = r.locator('.hm-sl');
    const mover = async v => sl.evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await mover(1521);
    chk(cfg.nom + ': 1521 = Carlos I y 6 hitos (hasta Villalar)', await r.locator('[data-z]').innerText(), t => /6 de 15/.test(t) && /47 años/.test(t));
    chk(cfg.nom + ': hito actual = Villalar', await r.locator('.hm-lista li.ahora').innerText(), t => /Villalar/.test(t));
    await mover(1555);
    chk(cfg.nom + ': 1555 = último año de Carlos I (año 40)', await r.locator('[data-r]').innerText(), t => /Carlos I/.test(t) && /año 40/.test(t));
    await mover(1556);
    chk(cfg.nom + ': 1556 = primer año de Felipe II', await r.locator('[data-r]').innerText(), t => /Felipe II/.test(t) && /año 1 /.test(t));
    await mover(1700);
    chk(cfg.nom + ': 1700 = Carlos II y 15 hitos', await r.locator('[data-z]').innerText(), t => /15 de 15/.test(t));
    chk(cfg.nom + ': reinados sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    // --- hesp_consejos
    const c = d.locator('[data-w=hesp_consejos]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 11 Consejos', await c.locator('.hm-ch').count(), 11);
    await c.locator('.hm-ch', { hasText: 'Indias' }).click();
    chk(cfg.nom + ': Consejo de Indias creado por Carlos I en 1524', await c.locator('[data-det]').innerText(), t => /Consejo de Indias/.test(t) && /1524/.test(t) && /Por territorio/.test(t));
    await c.locator('.hm-ch', { hasText: 'Hacienda' }).click();
    chk(cfg.nom + ': Hacienda es temático', await c.locator('[data-det]').innerText(), t => /Por materia/.test(t) && /1523/.test(t));
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 4 opciones', await c.locator('.hm-op').count(), 4);
    const ops = await c.locator('.hm-op').all();
    let acertado = false;
    for (const o of ops) { await o.click(); if (await c.locator('.hm-op.ok').count()) { acertado = true; break; } }
    chk(cfg.nom + ': alguna opción es la correcta', acertado, true);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': consejos sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura) {
      await r.screenshot({ path: captura.replace('.png', '-reinados-' + cfg.nom + '.png') });
      await c.screenshot({ path: captura.replace('.png', '-consejos-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
