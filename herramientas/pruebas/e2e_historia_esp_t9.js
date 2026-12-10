// Prueba pulsando de verdad: ficha «de un vistazo» y los interactivos hesp9_etapas y hesp9_crisis17 (tema 9).
// Uso: node herramientas/pruebas/e2e_historia_esp_t9.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't9');
    const base = await p.evaluate(() => document.documentElement.scrollWidth);   // desborde propio de la página (previo a los widgets)
    const d = p.locator('#detail-t9');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp9_etapas
    const c = d.locator('[data-w=hesp9_etapas]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 17 hitos', await c.locator('.h9-it').count(), 17);
    await c.locator('[data-f=C]').click();
    chk(cfg.nom + ': etapa C = 4 hitos', await c.locator('.h9-it').count(), 4);
    await c.locator('[data-f=D]').click();
    chk(cfg.nom + ': etapa D = 5 hitos', await c.locator('.h9-it').count(), 5);
    await c.locator('.h9-it', { hasText: 'San Sebastián' }).click();
    chk(cfg.nom + ': San Sebastián se despliega (17 de agosto)', await c.locator('.h9-d').innerText(), t => /17 de agosto/.test(t) && /1930-1931/.test(t));
    await c.locator('[data-f=""]').click();
    chk(cfg.nom + ': «Todas» devuelve 17 hitos', await c.locator('.h9-it').count(), 17);
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 4 etapas', await c.locator('.h9-op').count(), 4);
    await c.locator('.h9-op').nth(0).click();
    const ya = await c.locator('.h9-op.ok').count();
    if (!ya) { for (const o of await c.locator('.h9-op').all()) { await o.click(); if (await c.locator('.h9-op.ok').count()) break; } }
    chk(cfg.nom + ': alguna opción es la correcta', await c.locator('.h9-op.ok').count(), 1);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': etapas sin desborde', await p.evaluate(() => document.documentElement.scrollWidth), x => x <= base + 1);
    // --- hesp9_crisis17
    const r = d.locator('[data-w=hesp9_crisis17]');
    await r.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 3 pestañas', await r.locator('[data-c]').count(), 3);
    chk(cfg.nom + ': arranca en militar', await r.locator('[data-card]').innerText(), t => /Juntas de Defensa/.test(t) && /Junio de 1917/.test(t));
    await r.locator('[data-c="1"]').click();
    chk(cfg.nom + ': política = Asamblea, 19 de julio', await r.locator('[data-card]').innerText(), t => /19 de julio de 1917/.test(t) && /Cortes constituyentes/.test(t));
    await r.locator('[data-c="2"]').click();
    chk(cfg.nom + ': social = huelga 13-18 de agosto', await r.locator('[data-card]').innerText(), t => /13-18 de agosto/.test(t) && /UGT/.test(t));
    chk(cfg.nom + ': solo una pestaña seleccionada', await r.locator('[data-c].sel').count(), 1);
    chk(cfg.nom + ': crisis sin desborde', await p.evaluate(() => document.documentElement.scrollWidth), x => x <= base + 1);
    if (captura) {
      await c.screenshot({ path: captura.replace('.png', '-etapas-' + cfg.nom + '.png') });
      await r.screenshot({ path: captura.replace('.png', '-crisis17-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
