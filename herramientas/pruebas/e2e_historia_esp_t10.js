// Prueba pulsando de verdad: ficha «de un vistazo» e interactivo hesp10_linea (tema 10).
// Uso: node herramientas/pruebas/e2e_historia_esp_t10.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't10');
    const d = p.locator('#detail-t10');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    const c = d.locator('[data-w=hesp10_linea]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 31 hitos', await c.locator('.h10-it').count(), 31);
    await c.locator('[data-f=r]').click();
    chk(cfg.nom + ': filtro República = 9 hitos', await c.locator('.h10-it').count(), 9);
    await c.locator('[data-f=p]').click();
    chk(cfg.nom + ': filtro Política e internacional = 7 hitos', await c.locator('.h10-it').count(), 7);
    await c.locator('.h10-it', { hasText: 'Decreto de Unificación' }).click();
    chk(cfg.nom + ': el Decreto se despliega (Falange y carlistas)', await c.locator('.h10-d').innerText(), t => /Falange/.test(t) && /carlistas/.test(t));
    await c.locator('[data-f=g]').click();
    chk(cfg.nom + ': filtro frentes = 15 hitos', await c.locator('.h10-it').count(), 15);
    await c.locator('[data-f=""]').click();
    chk(cfg.nom + ': «Todos» devuelve 31 hitos', await c.locator('.h10-it').count(), 31);
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 4 fechas', await c.locator('.h10-op').count(), 4);
    const ops = await c.locator('.h10-op').all();
    let acertado = false, fallos = 0;
    for (const o of ops) { await o.click(); if (await c.locator('.h10-op.ok').count()) { acertado = true; break; } fallos++; }
    chk(cfg.nom + ': alguna opción es la correcta', acertado, true);
    chk(cfg.nom + ': las erróneas se marcan', await c.locator('.h10-op.mal').count(), fallos);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': el interactivo no se sale de su tarjeta (el desborde de 13 px de la página es anterior al tema)', await c.evaluate(e => [...e.querySelectorAll('*')].every(x => x.getBoundingClientRect().right <= e.getBoundingClientRect().right + 1)), true);
    if (captura) await c.screenshot({ path: captura.replace('.png', '-linea-' + cfg.nom + '.png') });
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
