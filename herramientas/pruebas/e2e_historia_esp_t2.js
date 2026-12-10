// Prueba pulsando de verdad: ficha «de un vistazo» y los dos interactivos hesp_reconquista y hesp_repoblacion.
// Uso: node herramientas/pruebas/e2e_historia_esp_t2.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = (loc, v) => loc.evaluate((el, x) => { el.value = x; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't2');
    const d = p.locator('#detail-t2');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp_reconquista
    const r = d.locator('[data-w=hesp_reconquista]');
    await r.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': arranca en 711 con 1 hito', await r.locator('[data-a]').innerText(), '711');
    chk(cfg.nom + ': 711 = emirato dependiente', await r.locator('[data-m]').innerText(), t => /dependiente/.test(t));
    chk(cfg.nom + ': hitos 1 de 12', await r.locator('[data-z]').innerText(), t => /1 de 12/.test(t));
    await fijar(r.locator('.hr-sl'), 1212 - 711);
    chk(cfg.nom + ': 1212 en el control', await r.locator('[data-a]').innerText(), '1212');
    chk(cfg.nom + ': 1212 = hundimiento almohade', await r.locator('[data-m]').innerText(), t => /almohade/i.test(t));
    chk(cfg.nom + ': 1212, hito actual Las Navas', await r.locator('li.ahora').innerText(), t => /Navas/.test(t));
    chk(cfg.nom + ': 1212 = 8 de 12 hitos', await r.locator('[data-z]').innerText(), t => /8 de 12/.test(t));
    await fijar(r.locator('.hr-sl'), 929 - 711);
    chk(cfg.nom + ': 929 = califato', await r.locator('[data-m]').innerText(), t => /Califato/.test(t));
    await fijar(r.locator('.hr-sl'), 1492 - 711);
    chk(cfg.nom + ': 1492 = nazarí y 12 de 12', await r.innerText(), t => /nazarí/.test(t) && /12 de 12/.test(t));
    chk(cfg.nom + ': reconquista sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    // --- hesp_repoblacion
    const c = d.locator('[data-w=hesp_repoblacion]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 4 fichas', await c.locator('.hr-tab').count(), 4);
    chk(cfg.nom + ': arranca en presura', await c.locator('.hr-ficha').innerText(), t => /Duero/.test(t) && /VIII–X/.test(t));
    await c.locator('.hr-tab').nth(2).click();
    chk(cfg.nom + ': órdenes militares = Calatrava 1158', await c.locator('.hr-ficha').innerText(), t => /Calatrava \(1158\)/.test(t) && /Alcántara \(1176\)/.test(t));
    await c.locator('.hr-tab').nth(3).click();
    chk(cfg.nom + ': repartimientos = siglo XIII y latifundios', await c.locator('.hr-ficha').innerText(), t => /XIII/.test(t) && /Latifundios/.test(t));
    chk(cfg.nom + ': solo una ficha seleccionada', await c.locator('.hr-tab.sel').count(), 1);
    chk(cfg.nom + ': repoblación sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura) {
      await r.screenshot({ path: captura.replace('.png', '-reconq-' + cfg.nom + '.png') });
      await c.screenshot({ path: captura.replace('.png', '-repob-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
