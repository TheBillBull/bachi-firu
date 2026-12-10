// Prueba pulsando de verdad: ficha «de un vistazo» del tema 12 de Física II (plegar, móvil oscuro) y los cuatro widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t12.js [carpeta_capturas]   (si se da carpeta, guarda una captura de cada widget: claro, oscuro y móvil)
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const dir = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  const cfgs = [{ nom: 'claro', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'oscuro', vp: { width: 1280, height: 900 }, scheme: 'dark' }, { nom: 'movil', vp: { width: 390, height: 844 }, scheme: 'dark' }];
  for (const cfg of cfgs) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't12');
    const d = p.locator('#detail-t12');
    const N = cfg.nom + ': ';
    const base = await p.evaluate(() => document.documentElement.scrollWidth);
    const sinDesborde = async (loc) => (await loc.evaluate(e => e.scrollWidth <= e.clientWidth + 1)) && (await p.evaluate((b0) => document.documentElement.scrollWidth <= Math.max(window.innerWidth, b0) + 1, base));
    // ---- ficha
    const vz = d.locator('details.vz');
    chk(N + 'hay una ficha', await vz.count(), 1);
    chk(N + 'ficha tras «En 1 minuto»', await d.locator('.cab + details.vz').count(), 1);
    chk(N + 'abierta de entrada', await vz.evaluate(e => e.open), true);
    chk(N + '6 bloques numerados', await vz.locator('.vz-bl').count(), 6);
    chk(N + '10 palabras clave', await vz.locator('.vz-kw dt').count(), 10);
    chk(N + '5 mini-tablas', await vz.locator('.vz-bl table').count(), 5);
    await vz.locator('summary').click();
    chk(N + 'se pliega', await vz.evaluate(e => e.open), false);
    await vz.locator('summary').click();
    chk(N + 'se despliega', await vz.locator('.vz-grid').isVisible(), true);
    chk(N + 'ficha sin desborde', await p.evaluate((b0) => document.documentElement.scrollWidth <= Math.max(window.innerWidth, b0) + 1, base), true);
    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); return w_; };
    const foto = async (wd, nom) => { if (dir) await wd.screenshot({ path: dir + '/' + nom + '-' + cfg.nom + '.png' }); };
    let wd, sl;
    const L = async () => (await wd.locator('.lectura').allInnerTexts()).join('\n');
    const pie = async () => (await wd.locator('.w-pie').innerText());
    const chip = (re) => wd.locator('[data-f] .chip-btn, [data-p] .chip-btn', { hasText: re }).first().click();

    // ---- f2_hubble
    wd = await W('f2_hubble'); sl = wd.locator('input[type=range]');
    chk(N + 'hubble: 2 deslizadores', await sl.count(), 2);
    chk(N + 'hubble: 100 Mpc, H₀ = 70 ⇒ v = 7000 km/s, z = 0,0233, Hα en 671,3 nm, 1/H₀ = 14,01', await L(), t => /7000 km\/s/.test(t) && /327 millones de años/.test(t) && /0,0233/.test(t) && /671,3 nm/.test(t) && /14,01/.test(t));
    await chip(/Planck/);
    chk(N + 'hubble: Planck (67) ⇒ edad 14,64', await L(), t => /14,64/.test(t) && /6700 km\/s/.test(t));
    await chip(/Cefeidas/);
    chk(N + 'hubble: cefeidas (73) ⇒ edad 13,44', await L(), t => /13,44/.test(t));
    await fijar(sl.nth(0), Math.log10(2000));
    chk(N + 'hubble: 2000 Mpc ⇒ aviso de z ≥ 0,1', [await pie(), await L()], a => /Aviso/.test(a[0]) && /1,45\d·10⁵ km\/s/.test(a[1]));
    await fijar(sl.nth(1), 80); await fijar(sl.nth(0), 3.6);
    chk(N + 'hubble: más allá de c/H₀ ⇒ nota sobre el espacio que se estira', await pie(), t => /espacio el que se estira/.test(t));
    chk(N + 'hubble: dibuja la recta y el punto', await wd.locator('svg circle.p-punto').count(), c => c >= 1);
    chk(N + 'hubble sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'hubble');

    // ---- f2_cronologia
    wd = await W('f2_cronologia'); sl = wd.locator('input[type=range]');
    chk(N + 'cronología: 1 deslizador y 8 presets', [await sl.count(), await wd.locator('[data-f] .chip-btn').count()], a => a[0] === 1 && a[1] === 8);
    chk(N + 'cronología: por defecto 380 000 años ⇒ recombinación, ≈ 3000 K, 4 de 4', await L(), t => /38\d.?\d{3} años/.test(t) && /Recombinación/.test(t) && /≈ 30\d\d K/.test(t) && /4 de 4/.test(t));
    await chip(/Planck/);
    chk(N + 'cronología: Planck ⇒ 1 de 4', await L(), t => /Era de Planck/.test(t) && /1 de 4/.test(t));
    await chip(/Inflación/);
    chk(N + 'cronología: inflación ⇒ 3 de 4, texto del pie con 10²⁶', [await L(), await pie()], a => /Inflación/.test(a[0]) && /3 de 4/.test(a[0]) && /10²⁶/.test(a[1]));
    await chip(/Electrodébil/);
    chk(N + 'cronología: 10⁻¹² s ⇒ 4 de 4 y ≈ 10¹⁵ K', await L(), t => /Sopa de quarks/.test(t) && /4 de 4/.test(t) && /10¹⁵ K/.test(t));
    await chip(/3 min/);
    chk(N + 'cronología: 3 min ⇒ nucleosíntesis', [await L(), await pie()], a => /Nucleosíntesis/.test(a[0]) && /75 %/.test(a[1]));
    await chip(/Hoy/);
    chk(N + 'cronología: hoy ⇒ ≈ 0,4 K en el modelo ⇒ era actual', await L(), t => /Galaxias, Sol y energía oscura/.test(t));
    await fijar(sl.nth(0), -20);
    chk(N + 'cronología: −20 ⇒ era electrodébil, 3 de 4', await L(), t => /Era electrodébil/.test(t) && /3 de 4/.test(t));
    chk(N + 'cronología: dibuja la curva y el marcador', await wd.locator('svg circle.p-punto').count(), c => c >= 1);
    chk(N + 'cronología sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'cronologia');

    // ---- f2_estrellas
    wd = await W('f2_estrellas'); sl = wd.locator('input[type=range]');
    chk(N + 'estrellas: Sol ⇒ 10 miles de millones de años, baja masa, enana blanca', await L(), t => /10 miles de millones/.test(t) && /baja masa/.test(t) && /enana blanca/.test(t));
    await chip(/^15$/);
    chk(N + 'estrellas: 15 M☉ ⇒ hasta Fe, supernova y estrella de neutrones', await L(), t => /Fe/.test(t) && /estrella de neutrones/.test(t) && /Estrella masiva/.test(t));
    await chip(/^40$/);
    chk(N + 'estrellas: 40 M☉ ⇒ agujero negro', await L(), t => /agujero negro/.test(t) && /muy masiva/.test(t));
    await fijar(sl.nth(0), -1.1);
    chk(N + 'estrellas: 0,08 M☉ ⇒ enana marrón', await L(), t => /Enana marrón/.test(t) && /no es una estrella/.test(t));
    await chip(/Enana roja/);
    chk(N + 'estrellas: 0,2 M☉ ⇒ vive 559 miles de millones de años', await L(), t => /559,0/.test(t));
    chk(N + 'estrellas sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'estrellas');

    // ---- f2_agujero
    wd = await W('f2_agujero'); sl = wd.locator('input[type=range]');
    chk(N + 'agujero: Sol ⇒ R_s = 2950 m', await L(), t => /2950 m/.test(t) && /1,85·10¹⁹ kg\/m³/.test(t));
    await chip(/^Tierra$/);
    chk(N + 'agujero: Tierra ⇒ 8,849 mm', await L(), t => /8,849 mm/.test(t));
    await chip(/30 M/);
    chk(N + 'agujero: 30 M☉ ⇒ 88,5 km', await L(), t => /88,5 km/.test(t) && /2,06·10¹⁶/.test(t));
    await chip(/Sgr/);
    chk(N + 'agujero: Sgr A* ⇒ 1,18·10¹⁰ m', await L(), t => /1,18·10¹⁰ m/.test(t));
    await chip(/M87/);
    chk(N + 'agujero: M87* ⇒ 1,9·10¹³ m', [await L(), await pie()], a => /1,9\d·10¹³ m/.test(a[0]) && /menos denso que el agua/.test(a[1]));
    chk(N + 'agujero: 1 deslizador y marcador', [await sl.count(), await wd.locator('svg circle.p-punto').count()], a => a[0] === 1 && a[1] >= 6);
    chk(N + 'agujero sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'agujero');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
