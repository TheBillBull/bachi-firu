// Prueba pulsando de verdad: ficha «de un vistazo» y los dos interactivos hesp_eras y hesp_conquista.
// Uso: node herramientas/pruebas/e2e_historia_esp_t1.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'historia_esp', 't1');
    const d = p.locator('#detail-t1');
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': palabras clave 6–10', await vz.locator('.vz-kw dt').count(), n => n >= 6 && n <= 10);
    await vz.locator('summary').click();
    chk(cfg.nom + ': la ficha se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    // --- hesp_eras
    const e = d.locator('[data-w=hesp_eras]');
    await e.scrollIntoViewIfNeeded();
    chk(cfg.nom + ': eras: 7 etapas', await e.locator('.he-seg').count(), 7);
    chk(cfg.nom + ': eras arranca en colonizaciones', await e.locator('.he-det h5').innerText(), t => /Colonizaciones/.test(t));
    await e.locator('.he-seg').nth(1).click();
    chk(cfg.nom + ': pulsar etapa 2 = conquista (218 a. C. → 19 a. C., 199 años)', await e.locator('.he-det').innerText(), t => /218 a\. C\. → 19 a\. C\./.test(t) && /199 años/.test(t));
    await e.locator('[data-sig]').click();
    chk(cfg.nom + ': siguiente = Alto Imperio', await e.locator('.he-det h5').innerText(), t => /Alto Imperio/.test(t));
    await e.locator('[data-ant]').click(); await e.locator('[data-ant]').click(); await e.locator('[data-ant]').click();
    chk(cfg.nom + ': anterior no baja de la primera', await e.locator('.he-seg.sel').count(), 1);
    await e.locator('.he-seg').nth(6).click();
    chk(cfg.nom + ': último = Reino de Toledo hasta 711', await e.locator('.he-det').innerText(), t => /711 d\. C\./.test(t) && /507 d\. C\./.test(t));
    chk(cfg.nom + ': eras sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    // --- hesp_conquista
    const c = d.locator('[data-w=hesp_conquista]');
    await c.scrollIntoViewIfNeeded();
    const sl = c.locator('.he-sl');
    chk(cfg.nom + ': conquista arranca en 218 a. C. con el primer hito (5 %)', await c.locator('[data-z]').innerText(), t => /5 %/.test(t) && /1 de 8/.test(t));
    await sl.evaluate(el => { el.value = 85; el.dispatchEvent(new Event('input', { bubbles: true })); });   // 218-85 = 133 a. C.
    chk(cfg.nom + ': 85 años después = 133 a. C.', await c.locator('[data-a]').innerText(), '133 a. C.');
    chk(cfg.nom + ': en 133 a. C. Numancia ya ha caído (5 hitos, 60 %)', await c.locator('[data-z]').innerText(), t => /60 %/.test(t) && /5 de 8/.test(t));
    chk(cfg.nom + ': hito actual marcado', await c.locator('.he-lista li.ahora').innerText(), t => /Numancia/.test(t));
    await sl.evaluate(el => { el.value = 199; el.dispatchEvent(new Event('input', { bubbles: true })); });
    chk(cfg.nom + ': 19 a. C. = 100 %', await c.locator('[data-z]').innerText(), t => /100 %/.test(t) && /8 de 8/.test(t));
    chk(cfg.nom + ': conquista sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura) {
      await e.screenshot({ path: captura.replace('.png', '-eras-' + cfg.nom + '.png') });
      await c.screenshot({ path: captura.replace('.png', '-conq-' + cfg.nom + '.png') });
    }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.join('\n'));
    await b.close();
  }
  console.log(mal ? mal + ' FALLOS de ' + n : 'todo bien (' + n + ' comprobaciones)');
  process.exit(mal ? 1 : 0);
})();
