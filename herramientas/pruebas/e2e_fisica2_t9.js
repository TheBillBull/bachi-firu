// Prueba pulsando de verdad: ficha «de un vistazo» del tema 9 de Física II (plegar, móvil oscuro) y los cinco widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t9.js [carpeta_capturas]   (si se da carpeta, guarda una captura de cada widget: claro, oscuro y móvil)
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const dir = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  const cfgs = [{ nom: 'claro', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'oscuro', vp: { width: 1280, height: 900 }, scheme: 'dark' }, { nom: 'movil', vp: { width: 390, height: 844 }, scheme: 'dark' }];
  for (const cfg of cfgs) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't9');
    const d = p.locator('#detail-t9');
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

    // ---- f2_cuerpo
    wd = await W('f2_cuerpo'); sl = wd.locator('input[type=range]');
    chk(N + 'cuerpo: 1 deslizador y 5 preajustes', (await sl.count()) * 10 + (await wd.locator('.chip-btn').count()), 15);
    chk(N + 'cuerpo: Sol 5800 K ⇒ 499,7 nm visible, 6,42·10⁷ W/m²', await L(), t => /499,7 nm \(luz visible\)/.test(t) && /6,42·10⁷ W\/m²/.test(t));
    await chip('Cuerpo humano');
    chk(N + 'cuerpo: 310 K ⇒ 9,35 µm infrarrojo, no brilla', await L(), t => /9,35 µm/.test(t) && /infrarrojo/.test(t) && /no brilla/.test(t));
    await chip('Sirio');
    chk(N + 'cuerpo: 9900 K ⇒ 292,7 nm ultravioleta, blanco azulado', await L(), t => /292,7 nm \(ultravioleta\)/.test(t) && /blanco azulado/.test(t));
    await fijar(sl.nth(0), 2000);
    chk(N + 'cuerpo: 2000 K ⇒ 1449 nm; doble de T ⇒ la mitad de λ (2898/2000 = 1,449 µm)', await L(), t => /1,45 µm/.test(t));
    chk(N + 'cuerpo sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'cuerpo');

    // ---- f2_fotoelectrico
    wd = await W('f2_fotoelectrico'); sl = wd.locator('input[type=range]');
    chk(N + 'fotoeléctrico: 2 deslizadores y 5 metales', (await sl.count()) * 10 + (await wd.locator('.chip-btn').count()), 25);
    chk(N + 'fotoeléctrico: sodio 8·10¹⁴ Hz ⇒ Ec = 1,62·10⁻¹⁹ J, V₀ = 1,02 V, f₀ = 5,55·10¹⁴', await L(), t => /1,62·10⁻¹⁹ J = 1,02 eV/.test(t) && /1,02 V/.test(t) && /5,55·10¹⁴ Hz/.test(t) && /Sí: h·f > W/.test(t));
    const I0 = await L();
    await fijar(sl.nth(1), 100);
    chk(N + 'fotoeléctrico: doble intensidad ⇒ misma Ec y V₀, corriente 100 %', await L(), t => /1,62·10⁻¹⁹ J = 1,02 eV/.test(t) && /1,02 V/.test(t) && /100 % \(relativa\)/.test(t));
    await chip('Platino');
    chk(N + 'fotoeléctrico: platino (W = 6,3 eV) a 8·10¹⁴ Hz ⇒ no hay emisión aunque la intensidad sea 100 %', await L(), t => /No: h·f < W/.test(t) && /0 \(no hay electrones\)/.test(t));
    await chip('Cesio'); await fijar(sl.nth(0), 12);
    chk(N + 'fotoeléctrico: cesio, 12·10¹⁴ Hz ⇒ Ec = 2,87 eV (4,9725 − 2,1) y V₀ = 2,87 V', await L(), t => /2,87 eV/.test(t) && /2,87 V/.test(t));
    chk(N + 'fotoeléctrico sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'fotoelectrico');

    // ---- f2_bohr
    wd = await W('f2_bohr'); sl = wd.locator('input[type=range]');
    chk(N + 'bohr: 2 deslizadores y 5 preajustes', (await sl.count()) * 10 + (await wd.locator('.chip-btn').count()), 25);
    chk(N + 'bohr: 3→2 ⇒ 1,889 eV, 658,1 nm visible, Balmer', await L(), t => /1,889 eV/.test(t) && /658,1 nm \(visible\)/.test(t) && /Balmer/.test(t) && /Fotón emitido/.test(t));
    await chip('Hβ');
    chk(N + 'bohr: 4→2 ⇒ 2,55 eV, 487,5 nm', await L(), t => /2,55 eV/.test(t) && /487,5 nm/.test(t));
    await chip('Lyα');
    chk(N + 'bohr: 2→1 ⇒ 10,2 eV, 121,9 nm ultravioleta, Lyman', await L(), t => /10,2 eV/.test(t) && /121,9 nm \(ultravioleta\)/.test(t) && /Lyman/.test(t));
    await chip('Paschen');
    chk(N + 'bohr: 4→3 ⇒ infrarrojo 1880,4 nm', await L(), t => /1880,4 nm \(infrarrojo\)/.test(t) && /Paschen/.test(t));
    await chip('Absorción');
    chk(N + 'bohr: 1→3 ⇒ fotón absorbido, 12,089 eV, 102,8 nm', await L(), t => /Fotón absorbido/.test(t) && /12,089 eV/.test(t) && /102,8 nm/.test(t));
    await fijar(sl.nth(0), 5); await fijar(sl.nth(1), 5);
    chk(N + 'bohr: n inicial = n final ⇒ sin salto', await L(), t => /Sin salto/.test(t));
    chk(N + 'bohr sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'bohr');

    // ---- f2_debroglie
    wd = await W('f2_debroglie'); sl = wd.locator('input[type=range]');
    chk(N + 'de Broglie: 4 partículas', await wd.locator('.chip-btn').count(), 4);
    chk(N + 'de Broglie: electrón 100 V ⇒ v = 5,93·10⁶ m/s, λ = 1,23·10⁻¹⁰ m', await L(), t => /5,93·10⁶ m\/s/.test(t) && /1,23·10⁻¹⁰ m/.test(t) && /100 eV/.test(t));
    await fijar(sl.nth(0), 4);
    chk(N + 'de Broglie: 10⁴ V ⇒ λ = 1,23·10⁻¹¹ m (100 veces menos tensión... λ/10)', await L(), t => /1,23·10⁻¹¹ m/.test(t));
    await chip('Protón'); await fijar(sl.nth(0), 2);
    chk(N + 'de Broglie: protón 100 V ⇒ λ = 2,87·10⁻¹² m', await L(), t => /2,87·10⁻¹² m/.test(t));
    await chip('Pelota');
    chk(N + 'de Broglie: pelota 57 g, 40 m/s ⇒ λ = 2,91·10⁻³⁴ m, indetectable', await L(), t => /2,91·10⁻³⁴ m/.test(t) && /nunca se observa/.test(t));
    await chip('Protón'); chk(N + 'de Broglie: protón 100 V ⇒ mucho menor que un átomo', await L(), t => /mucho menor que un átomo/.test(t)); await chip('Pelota');
    await chip('Persona');
    chk(N + 'de Broglie: persona 70 kg, 1,5 m/s ⇒ λ = 6,31·10⁻³⁶ m', await L(), t => /6,31·10⁻³⁶ m/.test(t));
    chk(N + 'de Broglie sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'debroglie');

    // ---- f2_incert
    wd = await W('f2_incert'); sl = wd.locator('input[type=range]');
    chk(N + 'incertidumbre: 1 deslizador y 3 partículas', (await sl.count()) * 10 + (await wd.locator('.chip-btn').count()), 13);
    chk(N + 'incertidumbre: electrón, Δx = 10⁻¹⁰ ⇒ Δp = 5,28·10⁻²⁵, Δv = 5,8·10⁵ m/s', await L(), t => /5,28·10⁻²⁵ kg·m\/s/.test(t) && /5,8·10⁵ m\/s/.test(t) && /Sí/.test(t));
    await fijar(sl.nth(0), -9);
    chk(N + 'incertidumbre: Δx = 10⁻⁹ ⇒ Δp diez veces menor (5,28·10⁻²⁶)', await L(), t => /5,28·10⁻²⁶ kg·m\/s/.test(t));
    await chip('Pelota'); await fijar(sl.nth(0), -3);
    chk(N + 'incertidumbre: pelota, Δx = 1 mm ⇒ Δv = 9,26·10⁻³¹ m/s, imperceptible', await L(), t => /9,26·10⁻³¹ m\/s/.test(t) && /No: imperceptible/.test(t));
    chk(N + 'incertidumbre sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'incert');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
