// Prueba pulsando de verdad: ficha «de un vistazo» del tema 11 de Física II (plegar, móvil oscuro) y los tres widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t11.js [carpeta_capturas]   (si se da carpeta, guarda una captura de cada widget: claro, oscuro y móvil)
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const dir = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  const cfgs = [{ nom: 'claro', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'oscuro', vp: { width: 1280, height: 900 }, scheme: 'dark' }, { nom: 'movil', vp: { width: 390, height: 844 }, scheme: 'dark' }];
  for (const cfg of cfgs) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't11');
    const d = p.locator('#detail-t11');
    const N = cfg.nom + ': ';
    const base = await p.evaluate(() => document.documentElement.scrollWidth); // (la página ya mide 408 px en móvil por los botones de la cabecera, también en los otros temas)
    const sinDesborde = async (loc) => (await loc.evaluate(e => e.scrollWidth <= e.clientWidth + 1)) && (await p.evaluate((b0) => document.documentElement.scrollWidth <= Math.max(window.innerWidth, b0) + 1, base));
    // ---- ficha
    const vz = d.locator('details.vz');
    chk(N + 'hay una ficha', await vz.count(), 1);
    chk(N + 'ficha tras «En 1 minuto»', await d.locator('.cab + details.vz').count(), 1);
    chk(N + 'abierta de entrada', await vz.evaluate(e => e.open), true);
    chk(N + '6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(N + '10 palabras clave', await vz.locator('.vz-kw dt').count(), 10);
    chk(N + '4 mini-tablas', await vz.locator('.vz-bl table').count(), 4);
    await vz.locator('summary').click();
    chk(N + 'se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    chk(N + 'se despliega', await vz.locator('.vz-grid').isVisible(), true);
    chk(N + 'ficha sin desborde', await p.evaluate((b0) => document.documentElement.scrollWidth <= Math.max(window.innerWidth, b0) + 1, base), true);
    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); await w_.locator('.an-barra .chip-btn', { hasText: 'Pausa' }).click({ timeout: 500 }).catch(() => {}); return w_; };
    const foto = async (wd, nom) => { if (dir) await wd.screenshot({ path: dir + '/' + nom + '-' + cfg.nom + '.png' }); };
    let wd, L = async () => (await wd.locator('.lectura').allInnerTexts()).join('\n');

    // ---- f2_hadrones
    wd = await W('f2_hadrones');
    const mod = (re) => wd.locator('[data-m] .chip-btn', { hasText: re }).click();
    const sq = (i, k) => wd.locator('[data-s' + i + '] .chip-btn').nth(k).click();
    chk(N + 'hadrones: por defecto uud ⇒ protón, +1', await L(), t => /protón \(p\)/.test(t) && /= {1,3}\+1 e/.test(t) && /\+1\n/.test(t) || (/protón/.test(t) && /\+1 e/.test(t)));
    await sq(1, 1); await sq(2, 1);
    chk(N + 'hadrones: udd ⇒ neutrón, carga 0', await L(), t => /neutrón/.test(t) && /= {1,3}0 e/.test(t));
    await sq(2, 2);
    chk(N + 'hadrones: uds ⇒ Λ⁰, extrañeza −1', await L(), t => /Λ⁰/.test(t) && /−1/.test(t));
    await sq(0, 1); await sq(1, 1);
    chk(N + 'hadrones: dds ⇒ Σ⁻, carga −1', await L(), t => /Σ⁻/.test(t) && /= {1,3}−1 e/.test(t));
    await mod(/^Mesón/);
    chk(N + 'hadrones: mesón por defecto u d̄ ⇒ π⁺, +1, B = 0', await L(), t => /pión positivo/.test(t) && /\+1 e/.test(t) && /0 \(mesón\)/.test(t));
    await sq(1, 2);
    chk(N + 'hadrones: u s̄ ⇒ K⁺', await L(), t => /kaón positivo/.test(t));
    chk(N + 'hadrones: el mesón solo tiene 2 filas de quarks', await wd.locator('[data-s2]').evaluate(e => getComputedStyle(e).display), 'none');
    await mod(/^Antibarión/);
    chk(N + 'hadrones: antibarión ūūd̄ ⇒ antiprotón, −1, B = −1', await L(), t => /antiprotón/.test(t) && /= {1,3}−1 e/.test(t) && /−1\n/.test(t));
    chk(N + 'hadrones: dibuja 3 quarks', await wd.locator('svg circle').count(), 3);
    chk(N + 'hadrones sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'hadrones');

    // ---- f2_reacciones
    wd = await W('f2_reacciones');
    const ch = (re) => wd.locator('[data-f] .chip-btn', { hasText: re }).click();
    chk(N + 'reacciones: n → p + e⁻ + ν̄ₑ permitida', await L(), t => /permitida/.test(t) && !/PROHIBIDA/.test(t));
    await ch(/^n → p \+ e⁻$/);
    chk(N + 'reacciones: n → p + e⁻ prohibida por Lₑ', await L(), t => /PROHIBIDA/.test(t) && /Lₑ/.test(t) && !/carga/.test(t.split('Veredicto')[1] || ''));
    await ch(/^p \+ p → p \+ n$/);
    chk(N + 'reacciones: p + p → p + n prohibida por la carga', await L(), t => /PROHIBIDA: no se conserva la carga/.test(t));
    await ch(/^p → e⁺ \+ γ$/);
    chk(N + 'reacciones: p → e⁺ + γ falla B y L', await L(), t => /PROHIBIDA/.test(t) && /B/.test(t) && /Lₑ/.test(t));
    await ch(/^e⁻ \+ e⁺ → γ \+ γ$/);
    chk(N + 'reacciones: aniquilación permitida', await L(), t => /permitida/.test(t));
    chk(N + 'reacciones: tabla con 4 magnitudes y marcas', await wd.locator('table tbody tr').count(), 4);
    await ch(/Construir/);
    chk(N + 'reacciones: construir ⇒ vacía', await L(), t => /añade partículas/.test(t));
    await wd.locator('[data-lado] .chip-btn', { hasText: 'izquierda' }).click();
    await wd.locator('[data-part] [data-k="p"]').click();
    await wd.locator('[data-lado] .chip-btn', { hasText: 'derecha' }).click();
    await wd.locator('[data-part] [data-k="n"]').click(); await wd.locator('[data-part] [data-k="e+"]').click();
    chk(N + 'reacciones: p → n + e⁺ falla Lₑ', await L(), t => /PROHIBIDA/.test(t) && /Lₑ/.test(t));
    await wd.locator('[data-part] [data-k="nue"]').click();
    chk(N + 'reacciones: p → n + e⁺ + νₑ permitida (Q, B, L)', await L(), t => /permitida/.test(t));
    await wd.locator('[data-borrar]').click();
    chk(N + 'reacciones: borrar la última', await L(), t => /PROHIBIDA/.test(t));
    await wd.locator('[data-vaciar]').click();
    chk(N + 'reacciones: vaciar', await L(), t => /añade partículas/.test(t));
    chk(N + 'reacciones sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'reacciones');

    // ---- f2_interacciones
    wd = await W('f2_interacciones');
    chk(N + 'interacciones: fuerte ⇒ gluón, 10⁻¹⁵ m', await L(), t => /gluón/.test(t) && /10⁻¹⁵ m/.test(t) && /sí/.test(t));
    await wd.locator('[data-p] .chip-btn', { hasText: 'Neutrino' }).click();
    chk(N + 'interacciones: neutrino no siente la fuerte', await L(), t => /¿La siente el neutrino\?\nno/.test(t));
    await wd.locator('[data-f] .chip-btn', { hasText: 'Débil' }).click();
    chk(N + 'interacciones: débil ⇒ W⁺, W⁻, 10⁻¹⁸ m; neutrino sí', await L(), t => /W⁺, W⁻ y Z⁰/.test(t) && /10⁻¹⁸ m/.test(t) && /¿La siente el neutrino\?\nsí/.test(t));
    await wd.locator('[data-f] .chip-btn', { hasText: 'Electromagnética' }).click();
    chk(N + 'interacciones: EM ⇒ fotón; neutrino no', await L(), t => /fotón/.test(t) && /¿La siente el neutrino\?\nno/.test(t));
    await wd.locator('[data-f] .chip-btn', { hasText: 'Gravitatoria' }).click();
    await wd.locator('[data-p] .chip-btn', { hasText: 'Fotón' }).click();
    chk(N + 'interacciones: gravedad ⇒ gravitón hipotético; el fotón sí la siente', await L(), t => /hipotético/.test(t) && /¿La siente el fotón\?\nsí/.test(t));
    chk(N + 'interacciones: 4 barras', await wd.locator('svg rect.p-zona').count(), c => c >= 4);
    chk(N + 'interacciones sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'interacciones');

    // ---- f2_beta
    wd = await W('f2_beta');
    const nl = () => wd.locator('svg line.p-seg').count();
    chk(N + 'beta: β⁻ completa ⇒ d → u + W⁻ y carga 0 → 0', await L(), t => /d \(−1\/3\)/.test(t) && /W⁻ ⟶ e⁻ \+ ν̄ₑ/.test(t));
    const n3 = await nl();
    await wd.locator('[data-e] .chip-btn', { hasText: 'Antes' }).click();
    const n1 = await nl();
    chk(N + 'beta: el paso 1 dibuja menos que el 3', [n1, n3], a => a[0] < a[1]);
    await wd.locator('[data-e] .chip-btn', { hasText: 'Después' }).click();
    await wd.locator('[data-t] .chip-btn', { hasText: 'β⁺' }).click();
    chk(N + 'beta: β⁺ ⇒ u → d + W⁺ y W⁺ → e⁺ + νₑ', await L(), t => /u \(\+2\/3\)/.test(t) && /W⁺ ⟶ e⁺ \+ νₑ/.test(t));
    chk(N + 'beta sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'beta');

    // ---- f2_aceleradores
    wd = await W('f2_aceleradores'); sl = wd.locator('input[type=range]');
    chk(N + 'aceleradores: 1 deslizador', await sl.count(), 1);
    chk(N + 'aceleradores: 6,5 TeV ⇒ √s = 13 TeV, γ = 6919, c − v ≈ 3,1 m/s, Higgs sí', await L(), t => /13 TeV|13,00 TeV/.test(t) && /6919,/.test(t) && /3,1 m\/s/.test(t) && /sí/.test(t));
    await wd.locator('[data-f] .chip-btn', { hasText: '2012' }).click();
    chk(N + 'aceleradores: 2012 ⇒ 8 TeV', await L(), t => /\n?8 TeV/.test(t));
    await fijar(sl.nth(0), 0);
    chk(N + 'aceleradores: 1 GeV por haz ⇒ no basta para el Higgs', await L(), t => /no: faltan/.test(t));
    await wd.locator('[data-p] .chip-btn', { hasText: 'π⁰' }).click();
    chk(N + 'aceleradores: sí basta para un pión neutro', await L(), t => /¿Basta para crear pión neutro/i.test(t) && /sí/.test(t));
    chk(N + 'aceleradores sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'aceleradores');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
