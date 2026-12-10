// Prueba pulsando de verdad: ficha «de un vistazo» y los interactivos hesp_borbones y hesp_nplanta (tema 4).
// Uso: node herramientas/pruebas/e2e_historia_esp_t4.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't4');
    const d = p.locator('#detail-t4');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp_borbones
    const r = d.locator('[data-w=hesp_borbones]');
    await r.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 3 reinados en la barra', await r.locator('.hb-seg').count(), 3);
    chk(cfg.nom + ': arranca en Felipe V (1700 → 1746, 46 años)', await r.locator('.hb-det').innerText(), t => /Felipe V/.test(t) && /1700 → 1746/.test(t) && /46 años/.test(t));
    await r.locator('.hb-seg').nth(1).click();
    chk(cfg.nom + ': pulsar Fernando VI coloca el año en 1746', await r.locator('[data-a]').innerText(), '1746');
    chk(cfg.nom + ': Fernando VI dura 13 años', await r.locator('.hb-det').innerText(), t => /1746 → 1759/.test(t) && /13 años/.test(t));
    const sl = r.locator('.hb-sl');
    const mover = async v => sl.evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await mover(1766);
    chk(cfg.nom + ': 1766 = Carlos III y 11 hitos (hasta Esquilache)', await r.locator('[data-z]').innerText(), t => /11 de 15/.test(t) && /66 años/.test(t));
    chk(cfg.nom + ': hito actual = Esquilache', await r.locator('.hb-lista li.ahora').innerText(), t => /Esquilache/.test(t));
    await mover(1758);
    chk(cfg.nom + ': 1758 = último año de Fernando VI (año 13)', await r.locator('[data-r]').innerText(), t => /Fernando VI/.test(t) && /año 13/.test(t));
    await mover(1759);
    chk(cfg.nom + ': 1759 = primer año de Carlos III', await r.locator('[data-r]').innerText(), t => /Carlos III/.test(t) && /año 1 /.test(t));
    await mover(1788);
    chk(cfg.nom + ': 1788 = 15 hitos y año 30 de Carlos III', await r.locator('[data-z]').innerText(), t => /15 de 15/.test(t));
    chk(cfg.nom + ': borbones sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    // --- hesp_nplanta
    const c = d.locator('[data-w=hesp_nplanta]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 6 territorios', await c.locator('.hb-ch').count(), 6);
    await c.locator('.hb-ch', { hasText: 'Cataluña' }).click();
    chk(cfg.nom + ': Cataluña, decreto de 16 de enero de 1716', await c.locator('[data-det]').innerText(), t => /16 de enero de 1716/.test(t) && /austracista/.test(t));
    await c.locator('.hb-ch', { hasText: 'Navarra' }).click();
    chk(cfg.nom + ': Navarra conserva sus Cortes', await c.locator('[data-det]').innerText(), t => /Cortes propias/.test(t) && /borbónico/.test(t));
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 4 opciones', await c.locator('.hb-op').count(), 4);
    const ops = await c.locator('.hb-op').all();
    let acertado = false;
    for (const o of ops) { await o.click(); if (await c.locator('.hb-op.ok').count()) { acertado = true; break; } }
    chk(cfg.nom + ': alguna opción es la correcta', acertado, true);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': nueva planta sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura) {
      await r.screenshot({ path: captura.replace('.png', '-borbones-' + cfg.nom + '.png') });
      await c.screenshot({ path: captura.replace('.png', '-nplanta-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
