// Prueba pulsando de verdad: ficha «de un vistazo» e interactivo hesp15_linea (tema 15).
// Uso: node herramientas/pruebas/e2e_historia_esp_t15.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't15');
    const d = p.locator('#detail-t15');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    const c = d.locator('[data-w=hesp15_linea]');
    await c.scrollIntoViewIfNeeded();
    const total = await c.locator('.h15-it').count();
    chk(cfg.nom + ': 50 hitos', total, 50);
    await c.locator('[data-f=x]').click();
    const nt = await c.locator('.h15-it').count();
    chk(cfg.nom + ': filtro Mundo y asuntos pendientes', nt, n => n >= 8 && n < total);
    chk(cfg.nom + ': todos los hitos filtrados son del ámbito', await c.locator('.h15-it:not([data-t=x])').count(), 0);
    await c.locator('.h15-it', { hasText: 'Tratado de Amistad con Marruecos' }).click();
    chk(cfg.nom + ': el tratado con Marruecos se despliega', await c.locator('.h15-d').innerText(), t => /Buena vecindad/i.test(t));
    await c.locator('[data-f=a]').click();
    const nr = await c.locator('.h15-it').count();
    await c.locator('.h15-it', { hasText: 'Referéndum de la OTAN' }).click();
    chk(cfg.nom + ': el referéndum se despliega (52,54)', await c.locator('.h15-d').innerText(), t => /52,54/.test(t));
    chk(cfg.nom + ': filtro OTAN y EE. UU.', nr, n => n >= 8 && n < total);
    await c.locator('[data-f=e]').click();
    const ng = await c.locator('.h15-it').count();
    chk(cfg.nom + ': los tres filtros suman todos los hitos', nt + nr + ng, total);
    await c.locator('[data-f=""]').click();
    chk(cfg.nom + ': «Todos» devuelve todos los hitos', await c.locator('.h15-it').count(), total);
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 4 fechas', await c.locator('.h15-op').count(), 4);
    const ops = await c.locator('.h15-op').all();
    let acertado = false, fallos = 0;
    for (const o of ops) { await o.click(); if (await c.locator('.h15-op.ok').count()) { acertado = true; break; } fallos++; }
    chk(cfg.nom + ': alguna opción es la correcta', acertado, true);
    chk(cfg.nom + ': las erróneas se marcan', await c.locator('.h15-op.mal').count(), fallos);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': el interactivo no se sale de su tarjeta', await c.evaluate(e => [...e.querySelectorAll('*')].every(x => x.getBoundingClientRect().right <= e.getBoundingClientRect().right + 1)), true);
    if (captura) await c.screenshot({ path: captura.replace('.png', '-linea-' + cfg.nom + '.png') });
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
