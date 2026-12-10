// Prueba pulsando de verdad: ficha «de un vistazo» y los interactivos hesp6_etapas y hesp6_const (tema 6).
// Uso: node herramientas/pruebas/e2e_historia_esp_t6.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't6');
    const d = p.locator('#detail-t6');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp6_etapas
    const r = d.locator('[data-w=hesp6_etapas]');
    await r.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 6 etapas en la barra', await r.locator('.hg-seg').count(), 6);
    chk(cfg.nom + ': arranca en la regencia de María Cristina (1833 → 1840, 7 años)', await r.locator('.hg-det').innerText(), t => /1833 → 1840/.test(t) && /7 años/.test(t));
    await r.locator('.hg-seg').nth(3).click();
    chk(cfg.nom + ': pulsar Bienio coloca el año en 1854', await r.locator('[data-a]').innerText(), '1854');
    chk(cfg.nom + ': Bienio dura 2 años', await r.locator('.hg-det').innerText(), t => /1854 → 1856/.test(t) && /2 años/.test(t));
    const sl = r.locator('.hg-sl');
    const mover = async v => sl.evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await mover(1869);
    chk(cfg.nom + ': 1869 = Sexenio, año 2', await r.locator('[data-r]').innerText(), t => /Sexenio/.test(t) && /año 2 /.test(t));
    chk(cfg.nom + ': 1869 cuenta 12 hitos de 15', await r.locator('[data-z]').innerText(), t => /12 de 15/.test(t));
    chk(cfg.nom + ': hito actual = Constitución de 1869', await r.locator('.hg-lista li.ahora').innerText(), t => /1869/.test(t));
    await mover(1843);
    chk(cfg.nom + ': 1843 = primer año de los moderados', await r.locator('[data-r]').innerText(), t => /Moderados/.test(t) && /año 1 /.test(t));
    await mover(1874);
    chk(cfg.nom + ': 1874 = 15 de 15 hitos y 41 años', await r.locator('[data-z]').innerText(), t => /15 de 15/.test(t) && /41 años/.test(t));
    chk(cfg.nom + ': etapas sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    // --- hesp6_const
    const c = d.locator('[data-w=hesp6_const]');
    await c.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': 7 criterios', await c.locator('.hg-ch').count(), 7);
    await c.locator('.hg-ch', { hasText: 'Sufragio' }).click();
    chk(cfg.nom + ': Sufragio → universal en 1869', await c.locator('[data-det]').innerText(), t => /1869/.test(t) && /Universal/.test(t) && /1845/.test(t));
    await c.locator('.hg-ch', { hasText: 'Senado' }).click();
    chk(cfg.nom + ': Senado → vitalicio en 1845', await c.locator('[data-det]').innerText(), t => /vitalicio/.test(t));
    await c.locator('[data-preg]').click();
    chk(cfg.nom + ': la pregunta ofrece 3 opciones', await c.locator('.hg-op').count(), 3);
    const ops = await c.locator('.hg-op').all();
    let acertado = false;
    for (const o of ops) { await o.click(); if (await c.locator('.hg-op.ok').count()) { acertado = true; break; } }
    chk(cfg.nom + ': alguna opción es la correcta', acertado, true);
    chk(cfg.nom + ': marcador', await c.locator('[data-pt]').innerText(), t => /de 1$/.test(t));
    chk(cfg.nom + ': constituciones sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura) {
      await r.screenshot({ path: captura.replace('.png', '-etapas-' + cfg.nom + '.png') });
      await c.screenshot({ path: captura.replace('.png', '-const-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
