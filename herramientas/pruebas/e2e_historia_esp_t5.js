// Prueba pulsando de verdad: ficha «de un vistazo» y los interactivos hesp_etapas y hesp_america (tema 5).
// Uso: node herramientas/pruebas/e2e_historia_esp_t5.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't5');
    const d = p.locator('#detail-t5');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp_etapas
    const r = d.locator('[data-w=hesp_etapas]');
    await r.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 5 etapas en la barra', await r.locator('.hf-seg').count(), 5);
    chk(cfg.nom + ': arranca en Carlos IV (1788 → 1808, 20 años)', await r.locator('.hf-det').innerText(), t => /1788 → 1808/.test(t) && /20 años/.test(t));
    await r.locator('.hf-seg').nth(2).click();
    chk(cfg.nom + ': pulsar Sexenio coloca el año en 1814', await r.locator('[data-a]').innerText(), '1814');
    chk(cfg.nom + ': Sexenio dura 6 años', await r.locator('.hf-det').innerText(), t => /1814 → 1820/.test(t) && /6 años/.test(t));
    const sl = r.locator('.hf-sl');
    const mover = async v => sl.evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await mover(1822);
    chk(cfg.nom + ': 1822 = Trienio, año 3 y 8 hitos', await r.locator('[data-r]').innerText(), t => /Trienio/.test(t) && /año 3 /.test(t));
    chk(cfg.nom + ': 1822 cuenta 8 hitos de 11', await r.locator('[data-z]').innerText(), t => /8 de 11/.test(t));
    chk(cfg.nom + ': hito actual = Riego', await r.locator('.hf-lista li.ahora').innerText(), t => /Riego/.test(t));
    await mover(1823);
    chk(cfg.nom + ': 1823 = primer año de la Década', await r.locator('[data-r]').innerText(), t => /Década/.test(t) && /año 1 /.test(t));
    await mover(1833);
    chk(cfg.nom + ': 1833 = 11 de 11 hitos', await r.locator('[data-z]').innerText(), t => /11 de 11/.test(t) && /45 años/.test(t));
    chk(cfg.nom + ': etapas sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    // --- hesp_america
    const c = d.locator('[data-w=hesp_america]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 8 países', await c.locator('.hf-ch').count(), 8);
    await c.locator('.hf-ch', { hasText: 'Perú' }).click();
    chk(cfg.nom + ': Perú → Ayacucho 1824, Sucre', await c.locator('[data-det]').innerText(), t => /1824/.test(t) && /Ayacucho/.test(t) && /Sucre/.test(t));
    await c.locator('.hf-ch', { hasText: 'Chile' }).click();
    chk(cfg.nom + ': Chile → Maipú 1818', await c.locator('[data-det]').innerText(), t => /Maipú/.test(t) && /1818/.test(t));
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 4 opciones', await c.locator('.hf-op').count(), 4);
    const ops = await c.locator('.hf-op').all();
    let acertado = false;
    for (const o of ops) { await o.click(); if (await c.locator('.hf-op.ok').count()) { acertado = true; break; } }
    chk(cfg.nom + ': alguna opción es la correcta', acertado, true);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': América sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura) {
      await r.screenshot({ path: captura.replace('.png', '-etapas-' + cfg.nom + '.png') });
      await c.screenshot({ path: captura.replace('.png', '-america-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
