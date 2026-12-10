// Prueba pulsando de verdad: ficha «de un vistazo» del tema 1 de Física II (plegar, móvil oscuro) y los widgets f2_energia, f2_superpos y f2_lineas.
// Uso: node herramientas/pruebas/e2e_fisica2_t1.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't1');
    const d = p.locator('#detail-t1');
    const sinDesborde = async (loc) => (await loc.evaluate(e => e.scrollWidth <= e.clientWidth + 1)) && (await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    // ---- ficha
    const vz = d.locator('details.vz');
    chk(cfg.nom + ': hay una ficha', await vz.count(), 1);
    chk(cfg.nom + ': ficha tras «En 1 minuto»', await d.locator('.cab + details.vz').count(), 1);
    chk(cfg.nom + ': abierta de entrada', await vz.evaluate(e => e.open), true);
    chk(cfg.nom + ': 6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(cfg.nom + ': 10 palabras clave', await vz.locator('.vz-kw dt').count(), 10);
    chk(cfg.nom + ': 3 mini-tablas', await vz.locator('.vz-bl table').count(), 3);
    await vz.locator('summary').click();
    chk(cfg.nom + ': se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    chk(cfg.nom + ': se despliega', await vz.locator('.vz-grid').isVisible(), true);
    chk(cfg.nom + ': ficha sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    if (captura && cfg.nom === 'escritorio') { await vz.scrollIntoViewIfNeeded(); await vz.screenshot({ path: captura }); }

    // ---- f2_energia
    const we = d.locator('[data-w=f2_energia]');
    await we.scrollIntoViewIfNeeded();
    const se = we.locator('input[type=range]');
    chk(cfg.nom + ': energía: 3 deslizadores', await se.count(), 3);
    const le = () => we.locator('.lectura').innerText();
    chk(cfg.nom + ': energía inicial: Em₁ y Em₂ negativas y ΔEm positiva', await le(), t => /Em₁[^\n]*−/.test(t) && /ΔEm[^\n]*\n?[^−\n]*[0-9]/.test(t) && /aportar/.test(t));
    await fijar(se.nth(0), 2); await fijar(se.nth(1), 4); await fijar(se.nth(2), 500);
    chk(cfg.nom + ': r 2→4 R_T, 500 kg: ΔEm = 3,907·10⁹ J', await le(), t => /3,907·10⁹/.test(t));
    chk(cfg.nom + ': v₁ = 5,59 km/s en 2 R_T', await le(), t => /5,59 km\/s/.test(t));
    await fijar(se.nth(1), 1);
    chk(cfg.nom + ': bajar de órbita: el satélite cede energía', await le(), t => /cede/.test(t));
    await fijar(se.nth(1), 2);
    chk(cfg.nom + ': misma órbita', await le(), t => /misma/.test(t));
    chk(cfg.nom + ': energía sin desborde', await sinDesborde(we), true);
    if (captura && cfg.nom === 'movil-oscuro') await we.screenshot({ path: captura.replace('.png', '-energia-movil.png') });

    // ---- f2_superpos
    const ws = d.locator('[data-w=f2_superpos]');
    await ws.scrollIntoViewIfNeeded();
    const ss = ws.locator('input[type=range]');
    chk(cfg.nom + ': superposición: 4 deslizadores', await ss.count(), 4);
    const ls = () => ws.locator('.lectura').innerText();
    // M1 = M2 = 5e24 y P = (0, 5e7): |g| = 2 g₁ sen θ = 2·(6,67e-11·5e24/5e15·...)
    chk(cfg.nom + ': P(0, 5): V = −9,433·10⁶ J/kg y |g| = 0,094 m/s²', await ls(), t => /−9,433·10⁶/.test(t) && /0,094 m\/s²/.test(t));
    await fijar(ss.nth(2), 0); await fijar(ss.nth(3), 0);
    chk(cfg.nom + ': masas iguales, P en el punto medio → punto neutro', await ls(), t => /g ≈ 0/.test(t));
    await fijar(ss.nth(3), 6);
    chk(cfg.nom + ': P fuera del eje → no es punto neutro', await ls(), t => /no es un punto neutro/.test(t));
    await ws.locator('.chip-btn', { hasText: 'M₂ = 4 M₁' }).click();
    await fijar(ss.nth(3), 0); await fijar(ss.nth(2), 0);
    chk(cfg.nom + ': M₂ = 4M₁: el punto medio ya no es neutro', await ls(), t => /no es un punto neutro/.test(t));
    chk(cfg.nom + ': hay 3 flechas', await ws.locator('svg path.p-punta').count(), 3);
    chk(cfg.nom + ': superposición sin desborde', await sinDesborde(ws), true);

    // ---- f2_lineas
    const wl = d.locator('[data-w=f2_lineas]');
    await wl.scrollIntoViewIfNeeded();
    const nl = () => wl.locator('svg line, svg polyline, svg path').count();
    const n1 = await nl();
    chk(cfg.nom + ': líneas: dibuja algo', n1, c => c > 20);
    await wl.locator('.chip-btn', { hasText: 'Dos masas iguales' }).click();
    const n2 = await nl();
    chk(cfg.nom + ': dos masas: dibujo distinto', n2 !== n1, true);
    await wl.locator('.chip-btn', { hasText: 'Solo líneas' }).click();
    const n3 = await nl();
    chk(cfg.nom + ': solo líneas: menos elementos', n3 < n2, true);
    await wl.locator('.chip-btn', { hasText: 'Solo equipotenciales' }).click();
    chk(cfg.nom + ': solo equipotenciales: sin flechas', await wl.locator('svg path.p-punta').count(), 0);
    await wl.locator('.chip-btn', { hasText: 'M₂ = 3 M₁' }).click();
    chk(cfg.nom + ': lecturas presentes', await wl.locator('.lectura').innerText(), t => /perpendiculares/.test(t));
    chk(cfg.nom + ': líneas sin desborde', await sinDesborde(wl), true);
    if (captura && cfg.nom === 'movil-oscuro') await wl.screenshot({ path: captura.replace('.png', '-lineas-movil.png') });
    if (captura && cfg.nom === 'escritorio') { await wl.locator('.chip-btn', { hasText: 'Dos masas iguales' }).click(); await wl.locator('.chip-btn', { hasText: 'Líneas y equipotenciales' }).click(); await wl.screenshot({ path: captura.replace('.png', '-lineas.png') }); await ws.screenshot({ path: captura.replace('.png', '-superpos.png') }); await we.screenshot({ path: captura.replace('.png', '-energia.png') }); }
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
