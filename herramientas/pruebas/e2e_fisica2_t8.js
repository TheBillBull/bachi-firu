// Prueba pulsando de verdad: ficha «de un vistazo» del tema 8 de Física II (plegar, móvil oscuro) y los tres widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t5.js [carpeta_capturas]   (si se da carpeta, guarda una captura de cada widget: claro, oscuro y móvil)
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const dir = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  const cfgs = [{ nom: 'claro', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'oscuro', vp: { width: 1280, height: 900 }, scheme: 'dark' }, { nom: 'movil', vp: { width: 390, height: 844 }, scheme: 'dark' }];
  for (const cfg of cfgs) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't8');
    const d = p.locator('#detail-t8');
    const N = cfg.nom + ': ';
    const sinDesborde = async (loc) => (await loc.evaluate(e => e.scrollWidth <= e.clientWidth + 1)) && (await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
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
    chk(N + 'ficha sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); await w_.locator('.an-barra .chip-btn', { hasText: 'Pausa' }).click({ timeout: 500 }).catch(() => {}); return w_; };
    const foto = async (wd, nom) => { if (dir) await wd.screenshot({ path: dir + '/' + nom + '-' + cfg.nom + '.png' }); };
    let wd, L = () => wd.locator('.lectura').innerText();

    // ---- f2_gamma
    wd = await W('f2_gamma'); let sl = wd.locator('input[type=range]');
    chk(N + 'gamma: 1 deslizador', await sl.count(), 1);
    chk(N + 'gamma: por defecto 0,6c ⇒ γ = 1,250', await L(), t => /\n1,25\n/.test(t) && /1,8·10⁸ m\/s/.test(t) && /0,8 m/.test(t));
    await fijar(sl.nth(0), 0.8);
    chk(N + 'gamma: 0,8c ⇒ γ = 1,667 y 1 m → 0,600 m', await L(), t => /1,667/.test(t) && /0,6 m/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Muón' }).click();
    chk(N + 'gamma: ficha muón ⇒ γ = 15,8 y deslizador a 0,998', await L(), t => /15,819/.test(t) && /régimen relativista/.test(t));
    chk(N + 'gamma: el deslizador sigue al preset', await sl.nth(0).inputValue(), v => Math.abs(+v - 0.998) < 1e-6);
    await wd.locator('.chip-btn', { hasText: 'Avión' }).click();
    chk(N + 'gamma: avión ⇒ no se nota', await L(), t => /no se nota/.test(t));
    await wd.locator('.chip-btn', { hasText: 'GPS' }).click();
    chk(N + 'gamma: GPS ⇒ efecto minúsculo', await L(), t => /relojes atómicos/.test(t) || /no se nota/.test(t));
    await wd.locator('.chip-btn', { hasText: 'LHC' }).click();
    chk(N + 'gamma: LHC ⇒ γ ≈ 7,4·10³', await L(), t => /7453,56/.test(t));
    chk(N + 'gamma: dibuja la curva', await wd.locator('svg path.c-pen').count(), c => c >= 1);
    chk(N + 'gamma sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'gamma');

    // ---- f2_relojes
    wd = await W('f2_relojes'); sl = wd.locator('input[type=range]');
    chk(N + 'relojes: 3 deslizadores', await sl.count(), 3);
    chk(N + 'relojes: 0,8c, Δt₀ = 10 s ⇒ Δt = 16,67 s y L = 60 m', await L(), t => /16,67 s/.test(t) && /\n60 m/.test(t) && /1,667/.test(t));
    await wd.locator('.chip-btn', { hasText: '0,6c' }).click();
    chk(N + 'relojes: 0,6c ⇒ 12,50 s y 80,00 m', await L(), t => /12,5 s/.test(t) && /\n80 m/.test(t));
    await fijar(sl.nth(1), 4); await fijar(sl.nth(2), 50);
    chk(N + 'relojes: Δt₀ = 4 s, L₀ = 50 m a 0,6c ⇒ 5,00 s y 40,00 m', await L(), t => /\n5 s/.test(t) && /\n40 m/.test(t));
    await fijar(sl.nth(0), 0);
    chk(N + 'relojes: v = 0 ⇒ sin efecto', await L(), t => /\n4 s/.test(t) && /\n50 m/.test(t));
    chk(N + 'relojes: dibuja 4 barras', await wd.locator('svg rect.p-zona').count(), c => c >= 4);
    chk(N + 'relojes sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'relojes');

    // ---- f2_energia
    wd = await W('f2_energia'); sl = wd.locator('input[type=range]');
    chk(N + 'energía: 1 deslizador', await sl.count(), 1);
    chk(N + 'energía: electrón 0,6c ⇒ E₀ = 0,512 MeV, E_c = 0,1280 MeV, E = 0,6398 MeV, pc = 0,3839 MeV', await L(), t => /0,512 MeV/.test(t) && /0,128 MeV/.test(t) && /0,6398 MeV/.test(t) && /0,3839 MeV/.test(t));
    chk(N + 'energía: error de la clásica 28,0 %', await L(), t => /28 %/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Protón' }).click();
    chk(N + 'energía: protón ⇒ E₀ = 939,375 MeV', await L(), t => /939,375 MeV/.test(t));
    await fijar(sl.nth(0), 0.1);
    chk(N + 'energía: 0,1c ⇒ error clásico 0,8 %', await L(), t => /0,8 %/.test(t));
    await fijar(sl.nth(0), 0);
    chk(N + 'energía: v = 0 ⇒ E_c = 0', await L(), t => /\n0 MeV/.test(t));
    chk(N + 'energía sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'energia');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
