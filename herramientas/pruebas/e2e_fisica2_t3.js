// Prueba pulsando de verdad: ficha «de un vistazo» del tema 3 de Física II (plegar, móvil oscuro) y los siete widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t3.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't3');
    const d = p.locator('#detail-t3');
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
    if (captura && cfg.nom === 'escritorio') { await vz.scrollIntoViewIfNeeded(); await vz.screenshot({ path: captura }); }
    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); return w_; };

    // ---- f2_mano
    let wd = await W('f2_mano'); let L = () => wd.locator('.lectura').innerText();
    chk(N + 'mano: protón, v →, B ⊗ ⇒ F ↑', await L(), t => /F = q·v × B[^\n]*\n?[^\n]*↑ arriba/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Carga negativa' }).click();
    chk(N + 'mano: carga negativa ⇒ F ↓', await L(), t => /↓ abajo \(−y\)/.test(t.split('F = q·v × B')[1] || ''));
    await wd.locator('.chip-btn', { hasText: 'B ⊙' }).click();
    chk(N + 'mano: B ⊙ y q < 0 ⇒ F ↑', await L(), t => /arriba/.test(t.split('F = q·v × B')[1] || ''));
    await wd.locator('[data-v] .chip-btn', { hasText: 'v ↑' }).click();
    await wd.locator('[data-b] .chip-btn', { hasText: 'B ⊗' }).click();
    chk(N + 'mano: v ↑, B ⊗, q < 0 ⇒ F →', await L(), t => /derecha/.test(t.split('F = q·v × B')[1] || ''));
    await wd.locator('[data-v] .chip-btn', { hasText: 'v ↓' }).click();
    await wd.locator('[data-b] .chip-btn', { hasText: 'B ↑' }).click();
    chk(N + 'mano: v ∥ B ⇒ F = 0', await L(), t => /F = 0|no nota el campo/.test(t));
    chk(N + 'mano sin desborde', await sinDesborde(wd), true);

    // ---- f2_lorentz
    wd = await W('f2_lorentz'); const sl = wd.locator('input[type=range]');
    chk(N + 'lorentz: 3 deslizadores', await sl.count(), 3);
    chk(N + 'lorentz: protón 10⁶ m/s, 0,1 T: r = 10,44 cm, T = 6,558·10⁻⁷ s, F = 1,6·10⁻¹⁴ N, antihorario', await L(), t => /10,44 cm/.test(t) && /6,558·10⁻⁷ s/.test(t) && /1,6·10⁻¹⁴ N/.test(t) && /antihorario/.test(t));
    await wd.locator('.chip-btn', { hasText: 'B sale' }).click();
    chk(N + 'lorentz: B saliendo ⇒ horario', await L(), t => /horario/.test(t) && !/antihorario/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Electrón' }).click();
    chk(N + 'lorentz: electrón, B ⊙ ⇒ antihorario', await L(), t => /antihorario/.test(t));
    await fijar(sl.nth(0), 20);
    chk(N + 'lorentz: al doblar v el periodo no cambia (3,574·10⁻¹⁰ s para el electrón, 0,1 T)', await L(), t => /3,574·10⁻¹⁰ s/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Protón' }).click(); await wd.locator('.chip-btn', { hasText: 'B entra' }).click(); await fijar(sl.nth(0), 10); await fijar(sl.nth(2), 30);
    chk(N + 'lorentz: θ = 30° ⇒ hélice con paso', await L(), t => !/0 \(círculo\)/.test(t) && /Paso de la hélice/.test(t));
    chk(N + 'lorentz: radio con θ = 30° = 5,22 cm', await L(), t => /5,22 cm/.test(t));
    chk(N + 'lorentz sin desborde', await sinDesborde(wd), true);
    if (captura && cfg.nom === 'movil-oscuro') await wd.screenshot({ path: captura.replace('.png', '-lorentz-movil.png') });

    // ---- f2_selector
    wd = await W('f2_selector'); const ss = wd.locator('input[type=range]');
    chk(N + 'selector: 3 deslizadores', await ss.count(), 3);
    chk(N + 'selector: v = E/B = 5·10⁵ m/s pasa recto', await L(), t => /pasa en línea recta/.test(t) && /8·10⁻¹⁵ N/.test(t));
    await fijar(ss.nth(0), 100);
    chk(N + 'selector: v mayor ⇒ gana la magnética, hacia arriba', await L(), t => /gana la fuerza magnética/.test(t) && /arriba/.test(t));
    await fijar(ss.nth(0), 20);
    chk(N + 'selector: v menor ⇒ gana la eléctrica, hacia abajo', await L(), t => /gana la fuerza eléctrica/.test(t) && /abajo/.test(t));
    await fijar(ss.nth(0), 50);
    await wd.locator('.chip-btn', { hasText: 'Electrón' }).click();
    chk(N + 'selector: electrón con v = E/B también pasa', await L(), t => /pasa en línea recta/.test(t));
    chk(N + 'selector: dibuja trayectoria', await wd.locator('svg path.c-pen, svg path.c-red').count(), c => c >= 1);
    chk(N + 'selector sin desborde', await sinDesborde(wd), true);

    // ---- f2_espectro
    wd = await W('f2_espectro'); const se = wd.locator('input[type=range]');
    chk(N + 'espectro: neón, 200 km/s, 200 mT: Δd = 4,15 cm y r₂/r₁ = 1,1', await L(), t => /4,15 cm/.test(t) && /r₂\/r₁ = m₂\/m₁\n1,1$/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Cloro' }).click();
    chk(N + 'espectro: cloro r₂/r₁ = 37/35 = 1,0571', await L(), t => /1,0571/.test(t));
    await fijar(se.nth(1), 400);
    chk(N + 'espectro: al doblar B′ los radios se reducen a la mitad (Δd = 2,07 cm)', await L(), t => /2,0[78] cm/.test(t));
    chk(N + 'espectro sin desborde', await sinDesborde(wd), true);

    // ---- f2_fuentes
    wd = await W('f2_fuentes');
    chk(N + 'fuentes: hilo 5 A a 10 cm = 10 µT', await L(), t => /\n10 µT/.test(t));
    chk(N + 'fuentes: hilo, con r doble 5 µT', await L(), t => /\n5 µT/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Espira' }).click();
    chk(N + 'fuentes: espira 100 vueltas, 5 A, R = 5 cm: centro 6,283 mT', await L(), t => /6,283 mT/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Solenoide' }).click();
    chk(N + 'fuentes: solenoide ideal 6,283 mT y centro real 6,161 mT', await L(), t => /6,283 mT/.test(t) && /6,161 mT/.test(t));
    chk(N + 'fuentes: tres controles del solenoide', await wd.locator('input[type=range]').count(), 3);
    chk(N + 'fuentes sin desborde', await sinDesborde(wd), true);

    // ---- f2_hilos
    wd = await W('f2_hilos'); const sh = wd.locator('input[type=range]');
    chk(N + 'hilos: 4 deslizadores', await sh.count(), 4);
    chk(N + 'hilos: I₁ = 10, I₂ = 20, d = 10 cm, P en x = 0: B = 40 µT hacia abajo y F/L = 4·10⁻⁴ N/m se atraen', await L(), t => /40 µT hacia abajo/.test(t) && /4·10⁻⁴ N\/m — se atraen/.test(t));
    await fijar(sh.nth(1), -20);
    chk(N + 'hilos: corrientes opuestas ⇒ se repelen y B = 120 µT', await L(), t => /se repelen/.test(t) && /120 µT/.test(t));
    await fijar(sh.nth(1), 10);
    chk(N + 'hilos: I₁ = I₂ en el punto medio ⇒ punto neutro', await L(), t => /punto neutro/.test(t));
    await fijar(sh.nth(3), 5);
    chk(N + 'hilos: P sobre un hilo ⇒ aviso', await L(), t => /sobre un hilo/.test(t));
    chk(N + 'hilos: hay flechas', await wd.locator('svg path.p-punta').count(), c => c >= 2);
    chk(N + 'hilos sin desborde', await sinDesborde(wd), true);

    // ---- f2_espira
    wd = await W('f2_espira'); const sp = wd.locator('input[type=range]');
    chk(N + 'espira: 5 deslizadores', await sp.count(), 5);
    chk(N + 'espira: m = 2 A·m² y τ = 0,4 N·m (θ = 90°)', await L(), t => /\n2 A·m²/.test(t) && /\n0,4 N·m/.test(t));
    await fijar(sp.nth(4), 0);
    chk(N + 'espira: θ = 0° ⇒ τ = 0, equilibrio estable', await L(), t => /estable, θ = 0°/.test(t));
    await fijar(sp.nth(4), 180);
    chk(N + 'espira: θ = 180° ⇒ equilibrio inestable', await L(), t => /inestable/.test(t));
    chk(N + 'espira sin desborde', await sinDesborde(wd), true);
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
