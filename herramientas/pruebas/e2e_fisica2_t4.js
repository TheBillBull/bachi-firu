// Prueba pulsando de verdad: ficha «de un vistazo» del tema 4 de Física II (plegar, móvil oscuro) y los ocho widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t4.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't4');
    const d = p.locator('#detail-t4');
    const N = cfg.nom + ': ';
    // la barra de pestañas de la página ya ensancha el documento en el móvil (igual en todos los temas): se compara con esa base
    const base = await p.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth));
    const sinDesborde = async (loc) => (await loc.evaluate(e => e.scrollWidth <= e.clientWidth + 1)) && (await p.evaluate(b_ => document.documentElement.scrollWidth <= b_ + 1, base));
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
    chk(N + 'ficha sin desborde', await sinDesborde(vz), true);
    if (captura && cfg.nom === 'escritorio') { await vz.scrollIntoViewIfNeeded(); await vz.screenshot({ path: captura }); }
    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); return w_; };
    let wd, L, sl;

    // ---- f2_flujo
    wd = await W('f2_flujo'); L = () => wd.locator('.lectura').innerText(); sl = wd.locator('input[type=range]');
    chk(N + 'flujo: 3 deslizadores', await sl.count(), 3);
    chk(N + 'flujo: 0,5 T, 200 cm², θ = 0° ⇒ Φ = 0,01 Wb positivo', await L(), t => /\n0,01 Wb/.test(t) && /Φ > 0/.test(t));
    await fijar(sl.nth(2), 60);
    chk(N + 'flujo: θ = 60° ⇒ Φ = 0,005 Wb', await L(), t => /Φ = B·S·cos θ\n5·10⁻³ Wb/.test(t) && /cos θ\n0,5/.test(t));
    await fijar(sl.nth(2), 90);
    chk(N + 'flujo: θ = 90° ⇒ Φ = 0', await L(), t => /Φ = 0/.test(t));
    await fijar(sl.nth(2), 180);
    chk(N + 'flujo: θ = 180° ⇒ Φ < 0 (−0,01 Wb)', await L(), t => /Φ < 0/.test(t) && /-0,01 Wb|−0,01 Wb/.test(t));
    chk(N + 'flujo: dos gráficas', await wd.locator('svg.plot').count(), 2);
    chk(N + 'flujo sin desborde', await sinDesborde(wd), true);
    if (captura && cfg.nom === 'movil-oscuro') await wd.screenshot({ path: captura.replace('.png', '-flujo-movil.png') });

    // ---- f2_lenz
    wd = await W('f2_lenz'); L = () => wd.locator('.lectura').innerText();
    chk(N + 'lenz: ⊗ aumenta ⇒ antihoraria, polo N', await L(), t => /antihoraria/.test(t) && /sale \(⊙\)/.test(t));
    await wd.locator('.chip-btn', { hasText: 'B disminuye' }).click();
    chk(N + 'lenz: ⊗ disminuye ⇒ horaria', await L(), t => /\nhoraria/.test(t) && /entra \(⊗\)/.test(t));
    await wd.locator('.chip-btn', { hasText: 'B externo sale' }).click();
    chk(N + 'lenz: ⊙ disminuye ⇒ antihoraria', await L(), t => /antihoraria/.test(t));
    await wd.locator('.chip-btn', { hasText: 'B aumenta' }).click();
    chk(N + 'lenz: ⊙ aumenta ⇒ horaria', await L(), t => /\nhoraria/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Imán' }).first().click();
    chk(N + 'lenz: modo imán muestra el polo', await L(), t => /polo [NS] acercándose/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Imán: polo N' }).click();
    await wd.locator('.chip-btn', { hasText: 'Se acerca' }).click();
    chk(N + 'lenz: imán N que se acerca ⇒ antihoraria', await L(), t => /antihoraria/.test(t) && /polo N acercándose/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Se aleja' }).click();
    chk(N + 'lenz: imán N que se aleja ⇒ horaria, cara polo S', await L(), t => /\nhoraria/.test(t) && /polo S/.test(t));
    chk(N + 'lenz sin desborde', await sinDesborde(wd), true);
    if (captura && cfg.nom === 'movil-oscuro') await wd.screenshot({ path: captura.replace('.png', '-lenz-movil.png') });

    // ---- f2_faraday
    wd = await W('f2_faraday'); L = () => wd.locator('.lectura').innerText(); sl = wd.locator('input[type=range]');
    chk(N + 'faraday: 4 deslizadores y 2 gráficas', (await sl.count()) === 4 && (await wd.locator('svg.plot').count()) === 2, true);
    chk(N + 'faraday: por defecto ε₁ = −5·10⁻³ V, ε₂ = 0, ε₃ = +5·10⁻³ V', await L(), t => /−5·10⁻³ V/.test(t) && /0 \(Φ constante\)/.test(t) && /\+5·10⁻³ V/.test(t));
    await fijar(sl.nth(0), 10);
    chk(N + 'faraday: N = 10 ⇒ ε₁ = −0,05 V', await L(), t => /−0,05 V/.test(t) && /\+0,05 V/.test(t));
    await fijar(sl.nth(3), 0.5);
    chk(N + 'faraday: B(6 s) = B(2 s) ⇒ tramo 3 con ε = 0', await L(), t => (t.match(/0 \(Φ constante\)/g) || []).length === 2);
    chk(N + 'faraday sin desborde', await sinDesborde(wd), true);

    // ---- f2_varilla
    wd = await W('f2_varilla'); L = () => wd.locator('.lectura').innerText(); sl = wd.locator('input[type=range]');
    chk(N + 'varilla: 4 deslizadores', await sl.count(), 4);
    chk(N + 'varilla: 0,5 T · 0,4 m · 3 m/s · 2 Ω ⇒ ε = 0,6 V, I = 0,3 A, F = 0,06 N, P = 0,18 W, ↑', await L(), t => /\n0,6 V/.test(t) && /\n0,3 A/.test(t) && /0,06 N/.test(t) && /\n0,18 W/.test(t) && /hacia arriba/.test(t));
    await wd.locator('.chip-btn', { hasText: 'B sale' }).click();
    chk(N + 'varilla: B sale, v → ⇒ corriente hacia abajo', await L(), t => /hacia abajo/.test(t));
    await wd.locator('.chip-btn', { hasText: 'izquierda' }).click();
    chk(N + 'varilla: B sale, v ← ⇒ corriente hacia arriba y área disminuye', await L(), t => /hacia arriba/.test(t) && /disminuye/.test(t));
    await fijar(sl.nth(2), 6);
    chk(N + 'varilla: v = 6 m/s ⇒ ε = 1,2 V', await L(), t => /\n1,2 V/.test(t));
    chk(N + 'varilla: hay flechas', await wd.locator('svg path.p-punta').count(), c => c >= 3);
    chk(N + 'varilla sin desborde', await sinDesborde(wd), true);
    if (captura && cfg.nom === 'movil-oscuro') await wd.screenshot({ path: captura.replace('.png', '-varilla-movil.png') });

    // ---- f2_alternador
    wd = await W('f2_alternador'); L = () => wd.locator('.lectura').innerText(); sl = wd.locator('input[type=range]');
    chk(N + 'alternador: 5 deslizadores', await sl.count(), 5);
    chk(N + 'alternador: ω = 314,1593 rad/s, ε₀ = 62,832 V, ε_ef = 44,429 V y en t = T/4: ε = ε₀, Φ = 0', await L(), t => /314,1593 rad\/s/.test(t) && /20 ms/.test(t) && /62,832 V/.test(t) && /44,429 V/.test(t) && /cos ωt\n0 Wb/.test(t));
    await fijar(sl.nth(4), 0);
    chk(N + 'alternador: t = 0 ⇒ ε = 0 y Φ máximo (0,2 Wb)', await L(), t => /sen ωt\n0 V/.test(t) && /cos ωt\n0,2 Wb/.test(t));
    await fijar(sl.nth(3), 100);
    chk(N + 'alternador: f = 100 Hz ⇒ ε₀ = 125,66 V y T = 10 ms', await L(), t => /125,664 V/.test(t) && /10 ms/.test(t));
    chk(N + 'alternador sin desborde', await sinDesborde(wd), true);
    if (captura && cfg.nom === 'movil-oscuro') await wd.screenshot({ path: captura.replace('.png', '-alternador-movil.png') });

    // ---- f2_transformador
    wd = await W('f2_transformador'); L = () => wd.locator('.lectura').innerText(); sl = wd.locator('input[type=range]');
    chk(N + 'transformador: 4 deslizadores', await sl.count(), 4);
    chk(N + 'transformador: 220 V, 1000→100, 10 Ω ⇒ 22 V, 2,2 A, 0,22 A, 48,4 W, reductor', await L(), t => /\n22 V/.test(t) && /\n2,2 A/.test(t) && /\n0,22 A/.test(t) && /48,4 W/.test(t) && /reductor/.test(t));
    await fijar(sl.nth(1), 2000);
    chk(N + 'transformador: N₂ = 2000 ⇒ elevador, 440 V', await L(), t => /elevador/.test(t) && /\n440 V/.test(t));
    chk(N + 'transformador sin desborde', await sinDesborde(wd), true);

    // ---- f2_linea
    wd = await W('f2_linea'); L = () => wd.locator('.lectura').innerText(); sl = wd.locator('input[type=range]');
    chk(N + 'línea: 3 deslizadores', await sl.count(), 3);
    chk(N + 'línea: 10 MW, 100 kV, 5 Ω ⇒ 100 A, 50 kW, 0,5 %', await L(), t => /\n100 A/.test(t) && /\n5·10⁴ W \(50 kW\)/.test(t) && /\n0,5 %/.test(t));
    await fijar(sl.nth(1), 10);
    chk(N + 'línea: a 10 kV ⇒ 1 000 A y 50 % perdido', await L(), t => /\n1000 A|\n1 000 A|1000 A/.test(t) && /\n50 %/.test(t));
    chk(N + 'línea sin desborde', await sinDesborde(wd), true);

    // ---- f2_autoind
    wd = await W('f2_autoind'); L = () => wd.locator('.lectura').innerText(); sl = wd.locator('input[type=range]');
    chk(N + 'autoind: 3 deslizadores y 2 gráficas', (await sl.count()) === 3 && (await wd.locator('svg.plot').count()) === 2, true);
    chk(N + 'autoind: L = 2 H, R = 10 Ω, 12 V ⇒ τ = 0,2 s, I = 1,2 A, ε_L(0) = −12 V, E = 1,44 J', await L(), t => /\n0,2 s/.test(t) && /\n1,2 A/.test(t) && /−12 V/.test(t) && /1,44 J/.test(t) && /se opone a que I crezca/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Quitar la pila' }).click();
    chk(N + 'autoind: al quitar la pila ε_L = +12 V y mantiene I', await L(), t => /\+12 V/.test(t) && /mantiene I/.test(t));
    chk(N + 'autoind sin desborde', await sinDesborde(wd), true);
    if (captura && cfg.nom === 'movil-oscuro') await wd.screenshot({ path: captura.replace('.png', '-autoind-movil.png') });
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
