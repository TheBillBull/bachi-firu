// Prueba pulsando de verdad: ficha «de un vistazo» e interactivo hesp12_sectores (tema 12).
// Uso: node herramientas/pruebas/e2e_historia_esp_t12.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't12');
    const d = p.locator('#detail-t12');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    const c = d.locator('[data-w=hesp12_sectores]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 4 barras (1950, 1960, 1970, 1975)', await c.locator('.h12-fila').count(), 4);
    chk(cfg.nom + ': 12 segmentos', await c.locator('.h12-seg').count(), 12);
    await c.locator('.h12-ch', { hasText: 'Agricultura' }).click();
    chk(cfg.nom + ': agricultura resaltada en las 4 barras', await c.locator('.h12-seg.on').count(), 4);
    chk(cfg.nom + ': nota con 26 puntos menos', await c.locator('[data-nota]').innerText(), t => /48 % → 42 % → 29 % → 22 %/.test(t) && /−26 puntos/.test(t));
    await c.locator('.h12-ch', { hasText: 'Servicios' }).click();
    chk(cfg.nom + ': nota de servicios +15', await c.locator('[data-nota]').innerText(), t => /26 % → 26 % → 34 % → 41 %/.test(t) && /\+15 puntos/.test(t));
    await c.locator('.h12-fila[data-a="1970"]').click();
    chk(cfg.nom + ': al pulsar 1970 se explica el desarrollismo', await c.locator('[data-nota]').innerText(), t => /1970/.test(t) && /servicios ya superan/.test(t));
    await c.locator('.h12-ch', { hasText: 'Todos' }).click();
    chk(cfg.nom + ': «Todos» quita el resaltado', await c.locator('.h12-barra.foco').count(), 0);
    chk(cfg.nom + ': sin desborde en la tarjeta', await c.evaluate(e => [...e.querySelectorAll('*')].every(x => x.getBoundingClientRect().right <= e.getBoundingClientRect().right + 1)), true);
    if (captura) await c.screenshot({ path: captura.replace('.png', '-sectores-' + cfg.nom + '.png') });
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
