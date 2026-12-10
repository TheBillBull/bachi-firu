// Prueba pulsando de verdad: ficha «de un vistazo» y los interactivos hesp8_cifras y hesp8_obrero (tema 8).
// Uso: node herramientas/pruebas/e2e_historia_esp_t8.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't8');
    const d = p.locator('#detail-t8');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp8_cifras
    const r = d.locator('[data-w=hesp8_cifras]');
    await r.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 3 series', await r.locator('.hf-ch').count(), 3);
    chk(cfg.nom + ': arranca en población con 3 barras', await r.locator('.h8-row').count(), 3);
    chk(cfg.nom + ': la última barra (1900) está seleccionada y dice ×1,2 desde 1857', await r.locator('[data-lec]').innerText(), t => /1900/.test(t) && /×1,2/.test(t));
    await r.locator('.h8-row').nth(0).click();
    chk(cfg.nom + ': la primera barra es el punto de partida', await r.locator('[data-lec]').innerText(), t => /1797/.test(t) && /punto de partida/.test(t));
    await r.locator('.hf-ch', { hasText: 'Ferrocarril' }).click();
    chk(cfg.nom + ': ferrocarril tiene 4 barras', await r.locator('.h8-row').count(), 4);
    await r.locator('.h8-row').nth(2).click();
    chk(cfg.nom + ': 1866 = ×10,5 desde 1855', await r.locator('[data-lec]').innerText(), t => /1866/.test(t) && /×10,5/.test(t) && /5\.000/.test(t));
    await r.locator('.hf-ch', { hasText: 'Madrid' }).click();
    chk(cfg.nom + ': Madrid tiene 2 barras y ×1,9', await r.locator('[data-lec]').innerText(), t => /540\.000/.test(t) && /×1,9/.test(t));
    chk(cfg.nom + ': cifras sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    // --- hesp8_obrero
    const c = d.locator('[data-w=hesp8_obrero]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 12 hitos', await c.locator('.h8-it').count(), 12);
    await c.locator('[data-f=a]').click();
    chk(cfg.nom + ': filtro anarquismo = 3 hitos', await c.locator('.h8-it').count(), 3);
    await c.locator('[data-f=s]').click();
    chk(cfg.nom + ': filtro socialismo = 2 hitos', await c.locator('.h8-it').count(), 2);
    await c.locator('.h8-it', { hasText: 'UGT' }).click();
    chk(cfg.nom + ': UGT se despliega (1888, Barcelona)', await c.locator('.h8-d').innerText(), t => /Barcelona/.test(t) && /12 de agosto/.test(t));
    await c.locator('[data-f=""]').click();
    chk(cfg.nom + ': «Todos» devuelve 12 hitos', await c.locator('.h8-it').count(), 12);
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 4 años', await c.locator('.hf-op').count(), 4);
    const ops = await c.locator('.hf-op').all();
    let acertado = false;
    for (const o of ops) { await o.click(); if (await c.locator('.hf-op.ok').count()) { acertado = true; break; } }
    chk(cfg.nom + ': alguna opción es la correcta', acertado, true);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': obrero sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura) {
      await r.screenshot({ path: captura.replace('.png', '-cifras-' + cfg.nom + '.png') });
      await c.screenshot({ path: captura.replace('.png', '-obrero-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
