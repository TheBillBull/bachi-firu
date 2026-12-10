// Prueba pulsando de verdad: ficha «de un vistazo» del tema 6 de Física II (plegar, móvil oscuro) y los cinco widgets nuevos.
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
    await abrirTema(p, 'fisica2', 't6');
    const d = p.locator('#detail-t6');
    const SW0 = await p.evaluate(() => document.documentElement.scrollWidth); // base de la página (la barra lateral de Física II da 18 px en móvil, ajeno al tema)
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

    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); await w_.locator('.an-barra .chip-btn', { hasText: 'Pausa' }).click({ timeout: 500 }).catch(() => {}); return w_; };
    const foto = async (wd, nom) => { if (dir) await wd.screenshot({ path: dir + '/' + nom + '-' + cfg.nom + '.png' }); };
    let wd, sl, L = () => wd.locator('.lectura').innerText();
    const chip = async (t) => { await wd.locator('.chip-btn', { hasText: t }).click(); };

    // ---- f2_ondaem
    wd = await W('f2_ondaem'); sl = wd.locator('input[type=range]');
    chk(N + 'ondaem: 2 deslizadores', await sl.count(), 2);
    chk(N + 'ondaem: 100 MHz, 30 V/m: λ = 3 m, B₀ = 1·10⁻⁷ T, I = 1,195 W/m²', await L(), t => /3 m ·/.test(t) && /1·10⁻⁷ T \(E₀ = 30 V\/m\)/.test(t) && /1,195 W\/m²/.test(t));
    await fijar(sl.nth(0), 300); await fijar(sl.nth(1), 60);
    chk(N + 'ondaem: 300 MHz ⇒ λ = 1 m, k = 2π; E₀ = 60 ⇒ B₀ = 2·10⁻⁷ T, I = 4,779 W/m²', await L(), t => /1 m ·/.test(t) && /6,283 rad\/m/.test(t) && /2·10⁻⁷ T \(E₀ = 60 V\/m\)/.test(t) && /4,779 W\/m²/.test(t));
    chk(N + 'ondaem: dibuja flechas de E y B', await wd.locator('svg path.p-punta, svg line').count(), c => c >= 2);
    chk(N + 'ondaem: botones de animación', await wd.locator('.an-barra .chip-btn').count(), 2);
    chk(N + 'ondaem sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'ondaem');

    // ---- f2_espectro
    wd = await W('f2_espectro'); sl = wd.locator('input[type=range]');
    chk(N + 'espectro: 1 deslizador y 7 preajustes', (await sl.count()) * 10 + (await wd.locator('.chip-btn').count()), 17);
    chk(N + 'espectro: por defecto visible, 599 nm, 2,077 eV', await L(), t => /Visible/.test(t) && /599 nm/.test(t) && /2,077 eV/.test(t));
    await chip('Radio FM');
    chk(N + 'espectro: radio 100 MHz ⇒ λ = 3 m, 6,63·10⁻²⁶ J, no ioniza', await L(), t => /Radio/.test(t) && /\n3 m\n/.test(t) && /6,63·10⁻²⁶ J = 4,14·10⁻⁷ eV/.test(t) && /No:/.test(t));
    await chip('Wifi');
    chk(N + 'espectro: wifi 2,45 GHz ⇒ λ = 0,122 m, microondas', await L(), t => /Microondas/.test(t) && /0,122 m/.test(t));
    await chip('Violeta');
    chk(N + 'espectro: violeta ⇒ visible, 3,143 eV', await L(), t => /Visible/.test(t) && /3,143 eV/.test(t));
    await chip('Rayos X');
    chk(N + 'espectro: rayos X ⇒ 1,25·10⁴ eV e ionizante', await L(), t => /Rayos X/.test(t) && /1,25·10⁴ eV/.test(t) && /Sí: radiación ionizante/.test(t));
    await chip('Rayos γ');
    chk(N + 'espectro: rayos γ ⇒ ionizante', await L(), t => /Rayos γ/.test(t) && /Sí/.test(t));
    await fijar(sl.nth(0), 14.63);
    chk(N + 'espectro: deslizador log f = 14,63 ⇒ ≈ 700 nm visible', await L(), t => /Visible/.test(t) && /70\d nm|699 nm/.test(t));
    chk(N + 'espectro sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'espectro');

    // ---- f2_medio
    wd = await W('f2_medio'); sl = wd.locator('input[type=range]');
    chk(N + 'medio: 2 deslizadores', await sl.count(), 2);
    chk(N + 'medio: 600 nm, n = 1,5 ⇒ f = 5·10¹⁴ Hz, v = 2·10⁸ m/s, λ = 400 nm', await L(), t => /5·10¹⁴ Hz/.test(t) && /2·10⁸ m\/s/.test(t) && /400 nm \(en el vacío: 600 nm\)/.test(t) && /0,667/.test(t));
    await chip('Agua');
    chk(N + 'medio: agua ⇒ v = 2,26·10⁸ m/s y λ = 451,1 nm (f igual)', await L(), t => /2,26·10⁸ m\/s/.test(t) && /451,1 nm/.test(t) && /5·10¹⁴ Hz/.test(t));
    await chip('Diamante'); await fijar(sl.nth(0), 700);
    chk(N + 'medio: diamante, 700 nm ⇒ v = 1,24·10⁸, λ = 289,3 nm', await L(), t => /1,24·10⁸ m\/s/.test(t) && /289,3 nm/.test(t) && /0,413/.test(t));
    await chip('Aire');
    chk(N + 'medio: n = 1 ⇒ λ = λ₀', await L(), t => /700 nm \(en el vacío: 700 nm\)/.test(t));
    chk(N + 'medio: botones de animación', await wd.locator('.an-barra .chip-btn').count(), 2);
    chk(N + 'medio sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'medio');

    // ---- f2_dispersion
    wd = await W('f2_dispersion'); sl = wd.locator('input[type=range]');
    chk(N + 'dispersión: 1 deslizador', await sl.count(), 1);
    chk(N + 'dispersión: crown n(400) = 1,5309 y n(700) = 1,5132, Δn = 0,0177', await L(), t => /1,5309/.test(t) && /1,5132/.test(t) && /0,0177/.test(t));
    await chip('Agua');
    chk(N + 'dispersión: agua n(400) = 1,3423, n(700) = 1,3296', await L(), t => /1,3423/.test(t) && /1,3296/.test(t) && /0,0126/.test(t));
    chk(N + 'dispersión sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'dispersion');

    // ---- f2_young
    wd = await W('f2_young'); sl = wd.locator('input[type=range]');
    chk(N + 'young: 3 deslizadores', await sl.count(), 3);
    chk(N + 'young: 600 nm, 0,3 mm, 2 m ⇒ i = 4 mm, y₁ = 4, y₂ = 8, primer mínimo a 2 mm', await L(), t => /\n4 mm\n/.test(t) && /y₁ = 4 mm · y₂ = 8 mm/.test(t) && /primero a 2 mm/.test(t));
    await fijar(sl.nth(1), 0.6); await fijar(sl.nth(2), 3);
    chk(N + 'young: d = 0,6 mm, D = 3 m ⇒ i = 3 mm', await L(), t => /\n3 mm\n/.test(t) && /y₁ = 3 mm · y₂ = 6 mm/.test(t));
    await chip('Una rendija');
    chk(N + 'difracción: a = 0,1 mm, D = 3 m ⇒ y₁ = 18 mm, anchura 36 mm', await L(), t => /Primer mínimo/.test(t) && /\n18 mm\n/.test(t) && /36 mm/.test(t) && /6·10⁻³ rad/.test(t));
    await fijar(sl.nth(1), 0.2);
    chk(N + 'difracción: a = 0,2 mm ⇒ la mitad: 9 mm', await L(), t => /\n9 mm\n/.test(t));
    chk(N + 'young sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'young');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
