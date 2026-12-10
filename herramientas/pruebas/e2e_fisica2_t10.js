// Prueba pulsando de verdad: ficha «de un vistazo» del tema 10 de Física II (plegar, móvil oscuro) y los cinco widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t10.js [carpeta_capturas]   (si se da carpeta, guarda una captura de cada widget: claro, oscuro y móvil)
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const dir = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  const cfgs = [{ nom: 'claro', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'oscuro', vp: { width: 1280, height: 900 }, scheme: 'dark' }, { nom: 'movil', vp: { width: 390, height: 844 }, scheme: 'dark' }];
  for (const cfg of cfgs) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't10');
    const d = p.locator('#detail-t10');
    const SW0 = await p.evaluate(() => document.documentElement.scrollWidth);
    const N = cfg.nom + ': ';
    const sinDesborde = async (loc) => (await loc.evaluate(e => e.scrollWidth <= e.clientWidth + 1)) && (await p.evaluate((s0) => document.documentElement.scrollWidth <= Math.max(window.innerWidth, s0) + 1, SW0));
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
    chk(N + 'ficha sin desborde', await p.evaluate((s0) => document.documentElement.scrollWidth <= Math.max(window.innerWidth, s0) + 1, SW0), true);

    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); return w_; };
    const foto = async (wd, nom) => { if (dir) await wd.screenshot({ path: dir + '/' + nom + '-' + cfg.nom + '.png' }); };
    let wd, sl, L = () => wd.locator('.lectura').innerText();
    const chip = async (t) => { await wd.locator('.chip-btn', { hasText: t }).click(); };

    // ---- f2_curvaBA
    wd = await W('f2_curvaBA'); sl = wd.locator('input[type=range]');
    chk(N + 'curvaBA: 1 deslizador y 5 núcleos', (await sl.count()) * 10 + (await wd.locator('.chip-btn').count()), 15);
    chk(N + 'curvaBA: Fe-56 ⇒ B = 492,3 MeV, B/A = 8,79, en la cima', await L(), t => /492,3 MeV/.test(t) && /8,79 MeV\/nucleón/.test(t) && /cima/.test(t));
    await chip('Helio-4');
    chk(N + 'curvaBA: He-4 ⇒ B/A = 7,07 y fusión', await L(), t => /7,07 MeV\/nucleón/.test(t) && /fusionándose/.test(t) && /28,3 MeV/.test(t));
    await chip('Uranio-235');
    chk(N + 'curvaBA: U-235 ⇒ B/A = 7,59 y fisión', await L(), t => /7,59 MeV\/nucleón/.test(t) && /fisión/.test(t) && /Z = 92, N = 143/.test(t));
    await chip('Deuterio');
    chk(N + 'curvaBA: deuterio ⇒ B/A = 1,11', await L(), t => /1,11 MeV\/nucleón/.test(t));
    await fijar(sl.nth(0), 22);
    chk(N + 'curvaBA: deslizador 22 ⇒ Pb-208 (B/A 7,87)', await L(), t => /7,87 MeV\/nucleón/.test(t) && /Z = 82, N = 126/.test(t));
    chk(N + 'curvaBA sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'curvaBA');

    // ---- f2_ajusta
    wd = await W('f2_ajusta'); sl = wd.locator('input[type=range]');
    chk(N + 'ajusta: 2 deslizadores y 5 + 4 fichas', (await sl.count()) * 100 + (await wd.locator('.chip-btn').count()), 209);
    chk(N + 'ajusta: U-238 α ⇒ Th-234 + He', await L(), t => /²³⁸₉₂U ⟶ ²³⁴₉₀Th \+ ⁴₂He/.test(t) && /238 = 234 \+ 4/.test(t) && /92 = 90 \+ 2/.test(t));
    await wd.locator('.chip-btn', { hasText: 'C-14' }).click();
    chk(N + 'ajusta: C-14 β⁻ ⇒ N-14, Z sube 1', await L(), t => /¹⁴₆C ⟶ ¹⁴₇N \+ ⁰₋₁e \+ ν̄/.test(t) && /6 = 7 − 1/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Na-22' }).click();
    chk(N + 'ajusta: Na-22 β⁺ ⇒ Ne-22', await L(), t => /²²₁₁Na ⟶ ²²₁₀Ne \+ ⁰₊₁e \+ ν/.test(t) && /11 = 10 \+ 1/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Ni-60' }).click();
    chk(N + 'ajusta: Ni-60* γ ⇒ mismo núcleo', await L(), t => /⁶⁰₂₈Ni\* ⟶ ⁶⁰₂₈Ni \+ γ/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Ra-226' }).click();
    chk(N + 'ajusta: Ra-226 α ⇒ Rn-222', await L(), t => /²²⁶₈₈Ra ⟶ ²²²₈₆Rn \+ ⁴₂He/.test(t));
    await wd.locator('.chip-btn', { hasText: /^β⁺$/ }).click();
    chk(N + 'ajusta: Ra-226 con β⁺ ⇒ Fr-226', await L(), t => /²²⁶₈₇Fr/.test(t));
    await fijar(sl.nth(0), 6); await fijar(sl.nth(1), 6); await wd.locator('.chip-btn', { hasText: /^α$/ }).click();
    chk(N + 'ajusta: Z = 6, A = 6 con α ⇒ el hijo no existe', await L(), t => /no existe/.test(t));
    chk(N + 'ajusta sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'ajusta');

    // ---- f2_desint
    wd = await W('f2_desint'); sl = wd.locator('input[type=range]');
    chk(N + 'desint: 2 deslizadores y 5 isótopos + 2 escalas', (await sl.count()) * 100 + (await wd.locator('.chip-btn').count()), 207);
    chk(N + 'desint: C-14, 1,5 T½ ⇒ 35,36 %, λ = 3,84·10⁻¹² s⁻¹, τ = 8267 años', await L(), t => /35,36 %/.test(t) && /3,84·10⁻¹² s⁻¹/.test(t) && /8267 años/.test(t) && /8595 años/.test(t));
    await chip('I-131');
    chk(N + 'desint: I-131 ⇒ 12 días, λ = 1·10⁻⁶ s⁻¹, A₀ = 1·10⁹ Bq', await L(), t => /12 días/.test(t) && /1·10⁻⁶ s⁻¹/.test(t) && /1·10⁹ Bq/.test(t) && /35,36 %/.test(t));
    await fijar(sl.nth(0), 3);
    chk(N + 'desint: 3 periodos ⇒ 12,5 % y actividad ⅛ (1,25·10⁸ Bq)', await L(), t => /12,5 %/.test(t) && /1,25·10⁸ Bq/.test(t) && /1,25·10¹⁴ de 1·10¹⁵/.test(t));
    await chip('Escala semilog');
    chk(N + 'desint: semilog no cambia las lecturas', await L(), t => /12,5 %/.test(t));
    await chip('Co-60');
    chk(N + 'desint: Co-60 ⇒ τ = 7,6 años', await L(), t => /Vida media/.test(t) && /7,6 años/.test(t) && /4,175·10⁻⁹ s⁻¹/.test(t));
    await fijar(sl.nth(0), 0);
    chk(N + 'desint: t = 0 ⇒ 100 % y A = A₀', await L(), t => /100 % \(/.test(t));
    chk(N + 'desint sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'desint');

    // ---- f2_c14
    wd = await W('f2_c14'); sl = wd.locator('input[type=range]');
    chk(N + 'c14: 1 deslizador y 4 preajustes', (await sl.count()) * 10 + (await wd.locator('.chip-btn').count()), 14);
    chk(N + 'c14: 52,7 % ⇒ 5295 años, 0,92 periodos', await L(), t => /5295 años/.test(t) && /0,92/.test(t));
    await chip('Pan de Pompeya');
    chk(N + 'c14: 79 % ⇒ 1949 años', await L(), t => /1949 años/.test(t));
    await chip('Mamut');
    chk(N + 'c14: 0,8 % ⇒ 39 914 años', await L(), t => /39914 años/.test(t) && /Bq\/g/.test(t));
    await fijar(sl.nth(0), 25);
    chk(N + 'c14: 25 % ⇒ 11 460 años (2 periodos)', await L(), t => /11460 años/.test(t));
    await fijar(sl.nth(0), 50);
    chk(N + 'c14: 50 % ⇒ 5730 años y 0,116 Bq/g', await L(), t => /5730 años/.test(t) && /0,116 Bq\/g/.test(t));
    chk(N + 'c14 sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'c14');

    // ---- f2_balance
    wd = await W('f2_balance');
    chk(N + 'balance: 5 reacciones y sin deslizadores', (await wd.locator('input[type=range]').count()) * 10 + (await wd.locator('.chip-btn').count()), 5);
    chk(N + 'balance: fisión U-235 ⇒ Δm = 0,186033 u, Q = 173,29 MeV', await L(), t => /0,186033 u/.test(t) && /173,29 MeV/.test(t) && /7,11·10¹³ J\/kg/.test(t));
    await chip('Fusión D');
    chk(N + 'balance: fusión D+T ⇒ Q = 17,59 MeV, 3,37·10¹⁴ J/kg', await L(), t => /17,59 MeV/.test(t) && /3,37·10¹⁴ J\/kg/.test(t));
    await chip('Cadena del Sol');
    chk(N + 'balance: 4H → He ⇒ Q = 26,73 MeV', await L(), t => /26,73 MeV/.test(t));
    await chip('Ra-226');
    chk(N + 'balance: α del Ra-226 ⇒ Q = 4,87 MeV', await L(), t => /4,87 MeV/.test(t));
    await chip('C-14');
    chk(N + 'balance: β⁻ del C-14 ⇒ Q = 0,156 MeV', await L(), t => /0,156 MeV/.test(t));
    chk(N + 'balance sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'balance');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
