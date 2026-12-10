// Prueba pulsando de verdad (tema 7): ficha «de un vistazo», clasificar «fuera del sistema» y quiz del comentario de fuente.
// Uso: node herramientas/pruebas/e2e_historia_esp_t7.js
const { lanzar, abrirTema } = require('./e2e_common.js');
const CAT = { 'PSOE (1879)': 0, 'UGT (1888)': 0, 'Atentado del Liceo (1893)': 0, 'Pablo Iglesias': 0, 'Bases de Manresa (1892)': 1, 'PNV (1895)': 1, 'Sabino Arana': 1, 'Centre Català (1882)': 1 };
(async () => {
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't7');
    const base = await p.evaluate(() => document.documentElement.scrollWidth);
    const d = p.locator('#detail-t7');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), x => x >= 6 && x <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se reabre', await vz.evaluate(e => e.open), true);
    // clasificar
    const c = d.locator('[data-ref="historia_esp/t7/clas7"]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 8 elementos por clasificar', await c.locator('.cf-it').count(), 8);
    await c.locator('[data-ok]').click();
    chk(cfg.nom + ': sin clasificar avisa', await c.locator('.or-msg').innerText(), t => /faltan 8/.test(t));
    for (const [t, j] of Object.entries(CAT)) {
      await c.locator('.cf-pool .cf-it', { hasText: t }).first().click();
      await c.locator('.cf-cat-b[data-c="' + j + '"]').click();
    }
    await c.locator('[data-ok]').click();
    chk(cfg.nom + ': clasificar todo correcto', await c.locator('.or-msg').innerText(), t => /Todo correcto/.test(t));
    // quiz de la fuente
    const q = d.locator('[data-ref="historia_esp/t7/fuente7"]');
    await q.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 4 preguntas de fuente', await q.locator('.qz-p').count(), 4);
    for (let i = 0; i < 4; i++) { const f = q.locator('.qz-p').nth(i); await f.locator('.qz-op').first().click(); }
    chk(cfg.nom + ': cada pregunta muestra su explicación', await q.locator('.qz-por:not([hidden])').count(), 4);
    chk(cfg.nom + ': sin desborde', await p.evaluate(() => document.documentElement.scrollWidth), x => x <= base + 1);
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
