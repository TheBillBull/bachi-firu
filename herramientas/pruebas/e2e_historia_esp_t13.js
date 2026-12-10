// Prueba pulsando de verdad: ficha «de un vistazo» e interactivo hesp13_urnas (tema 13).
// Uso: node herramientas/pruebas/e2e_historia_esp_t13.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't13');
    const d = p.locator('#detail-t13');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    const c = d.locator('[data-w=hesp13_urnas]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 5 partidos', await c.locator('.h13-fila').count(), 5);
    chk(cfg.nom + ': 10 barras', await c.locator('.h13-b').count(), 10);
    chk(cfg.nom + ': nota inicial sobre la mayoría absoluta', await c.locator('[data-nota]').innerText(), t => /176/.test(t));
    await c.locator('.h13-ch', { hasText: 'UCD' }).click();
    chk(cfg.nom + ': UCD resaltada y sola', await c.locator('.h13-fila.sel').count(), 1);
    chk(cfg.nom + ': nota UCD (34 % → 165 de 350, 47,1 %, +13,1, faltan 11)', await c.locator('[data-nota]').innerText(), t => /34 % de los votos → 165 de 350 escaños \(47,1 %\)/.test(t) && /\+13,1 puntos/.test(t) && /faltaron 11 escaños/.test(t));
    await c.locator('.h13-ch', { hasText: 'PCE' }).click();
    chk(cfg.nom + ': nota PCE pierde puntos', await c.locator('[data-nota]').innerText(), t => /9 % de los votos → 20 de 350/.test(t) && /−3,3 puntos/.test(t));
    await c.locator('.h13-ch', { hasText: 'Todos' }).click();
    chk(cfg.nom + ': «Todos» resalta las 5 filas', await c.locator('.h13-fila.sel').count(), 5);
    chk(cfg.nom + ': sin desborde en la tarjeta', await c.evaluate(e => [...e.querySelectorAll('*')].every(x => x.getBoundingClientRect().right <= e.getBoundingClientRect().right + 1)), true);
    if (captura) await c.screenshot({ path: captura.replace('.png', '-urnas-' + cfg.nom + '.png') });
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
