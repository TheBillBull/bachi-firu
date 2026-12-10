// Prueba pulsando de verdad: ficha «de un vistazo» del tema 5 de Física II (plegar, móvil oscuro) y los seis widgets nuevos.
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
    await abrirTema(p, 'fisica2', 't5');
    const d = p.locator('#detail-t5');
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

    // ---- f2_onda
    wd = await W('f2_onda'); let sl = wd.locator('input[type=range]');
    chk(N + 'onda: 6 deslizadores', await sl.count(), 6);
    await fijar(sl.nth(5), 0);
    chk(N + 'onda: ecuación por defecto (t = 0)', await L(), t => /y\(x,t\) = 0,05·sen\(6,283·t − 3,142·x \+ 0\)/.test(t));
    chk(N + 'onda: v = λ/T = 2 m/s hacia +x, λ = 2 m, T = 1 s, f = 1 Hz', await L(), t => /2 m\/s \(constante, hacia \+x\)/.test(t) && /\n2 m\n/.test(t) && /1 s · 1 Hz/.test(t));
    chk(N + 'onda: v vibración máx. A·ω = 0,314 m/s y en t = 0 con x₀ = 1 vale −0,314', await L(), t => /máx\. A·ω = 0,314 m\/s/.test(t) && /−0,314 m\/s/.test(t));
    await wd.locator('.chip-btn', { hasText: 'hacia −x' }).click();
    chk(N + 'onda: ωt + kx hacia −x', await L(), t => /sen\(6,283·t \+ 3,142·x/.test(t) && /hacia −x/.test(t));
    await fijar(sl.nth(2), 2);
    chk(N + 'onda: T = 2 s ⇒ f = 0,5 Hz y v = 1 m/s', await L(), t => /0,5 Hz/.test(t) && /\n1 m\/s/.test(t));
    await fijar(sl.nth(3), 90);
    chk(N + 'onda: φ₀ = 90° ⇒ + 1,571 en la ecuación', await L(), t => /\+ 1,571\)/.test(t));
    chk(N + 'onda: dibuja flechas', await wd.locator('svg path.p-punta').count(), c => c >= 1);
    chk(N + 'onda: botones de animación', await wd.locator('.an-barra .chip-btn').count(), 2);
    chk(N + 'onda sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'onda');

    // ---- f2_fase
    wd = await W('f2_fase'); sl = wd.locator('input[type=range]');
    chk(N + 'fase: 4 deslizadores', await sl.count(), 4);
    chk(N + 'fase: Δx = 1 m = λ/2 ⇒ Δφ = π y oposición', await L(), t => /3,142 rad/.test(t) && /oposición de fase/.test(t) && /0,5 s/.test(t));
    await fijar(sl.nth(2), 2.5);
    chk(N + 'fase: Δx = 2 m = λ ⇒ en fase, 6,283 rad', await L(), t => /en fase/.test(t) && /6,283 rad/.test(t));
    await fijar(sl.nth(2), 1);
    chk(N + 'fase: Δx = 0,5 m = λ/4 ⇒ cuadratura, π/2', await L(), t => /cuadratura/.test(t) && /1,571 rad/.test(t));
    await fijar(sl.nth(0), 1);
    chk(N + 'fase: λ = 1 m, Δx = 0,5 m ⇒ oposición', await L(), t => /oposición de fase/.test(t));
    chk(N + 'fase sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'fase');

    // ---- f2_intensidad
    wd = await W('f2_intensidad'); sl = wd.locator('input[type=range]');
    chk(N + 'intensidad: 3 deslizadores', await sl.count(), 3);
    chk(N + 'intensidad: P = 2,0 W a 2 m: I = 0,0397 W/m² y 106,0 dB', await L(), t => /3,97·10⁻² W\/m²/.test(t) && /\n106 dB/.test(t));
    chk(N + 'intensidad: a doble distancia −6 dB (100,0 dB)', await L(), t => /100 dB \(−6 dB\)/.test(t));
    await fijar(sl.nth(2), 10);
    chk(N + 'intensidad: 10 fuentes ⇒ 116,0 dB (+10,0)', await L(), t => /116 dB \(\+10 dB\)/.test(t));
    await fijar(sl.nth(0), 2); await fijar(sl.nth(1), 1); await fijar(sl.nth(2), 1);
    chk(N + 'intensidad: 100 W a 1 m ⇒ I = 7,96 W/m² y 129 dB', await L(), t => /\n129 dB/.test(t));
    chk(N + 'intensidad sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'intensidad');

    // ---- f2_estacionaria
    wd = await W('f2_estacionaria'); sl = wd.locator('input[type=range]');
    chk(N + 'estacionaria: 2 deslizadores', await sl.count(), 2);
    chk(N + 'estacionaria: extremo fijo, λ = 2 m: nodos 0 · 1 · 2 · 3 · 4 m', await L(), t => /2A·sen\(kx\)·cos\(ωt\)/.test(t) && /0 · 1 · 2 · 3 · 4 m/.test(t) && /0,08 m/.test(t));
    await wd.locator('.chip-btn', { hasText: 'libre' }).click();
    chk(N + 'estacionaria: extremo libre ⇒ cos(kx) y nodos en λ/4', await L(), t => /2A·cos\(kx\)·sen\(ωt\)/.test(t) && /0,5 · 1,5 · 2,5 · 3,5 m/.test(t));
    await wd.locator('.chip-btn', { hasText: 'fijo' }).click(); await fijar(sl.nth(1), 1);
    chk(N + 'estacionaria: λ = 1 m ⇒ nodos cada 0,5 m', await L(), t => /0 · 0,5 · 1 · 1,5 · 2 …/.test(t) && /0,5 m = λ\/2/.test(t));
    chk(N + 'estacionaria sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'estacionaria');

    // ---- f2_armonicos
    wd = await W('f2_armonicos'); sl = wd.locator('input[type=range]');
    chk(N + 'armónicos: 3 deslizadores', await sl.count(), 3);
    chk(N + 'armónicos: cuerda L = 1 m, v = 100 m/s: f₁ = 50 Hz, 2 nodos', await L(), t => /50 Hz = 1·f₁/.test(t) && /Nodos \(puntos negros\): 2/.test(t));
    await fijar(sl.nth(2), 3);
    chk(N + 'armónicos: 3.er modo ⇒ 150 Hz y 4 nodos', await L(), t => /150 Hz/.test(t) && /Nodos \(puntos negros\): 4/.test(t));
    await wd.locator('.chip-btn', { hasText: 'cerrado' }).click();
    chk(N + 'armónicos: tubo cerrado, 3.er modo ⇒ n = 5 (impares) y 425 Hz', await L(), t => /Armónico n\.º\n?5/.test(t) && /425 Hz/.test(t) && /solo impares/.test(t));
    await wd.locator('.chip-btn', { hasText: 'abierto por los dos' }).click();
    chk(N + 'armónicos: tubo abierto, 3.er modo ⇒ 510 Hz', await L(), t => /510 Hz/.test(t) && /todos/.test(t));
    chk(N + 'armónicos sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'armonicos');

    // ---- f2_doppler
    wd = await W('f2_doppler'); sl = wd.locator('input[type=range]');
    chk(N + 'doppler: 3 deslizadores', await sl.count(), 3);
    chk(N + 'doppler: f = 500, v_s = 100 m/s: f′ = 708,3 Hz (más aguda)', await L(), t => /708,3 Hz/.test(t) && /aguda/.test(t));
    await fijar(sl.nth(1), -100);
    chk(N + 'doppler: fuente que se aleja a 100 m/s: 386,4 Hz (más grave)', await L(), t => /386,4 Hz/.test(t) && /grave/.test(t));
    await fijar(sl.nth(1), 0); await fijar(sl.nth(2), 100);
    chk(N + 'doppler: observador que se acerca a 100 m/s: 647,1 Hz', await L(), t => /647,1 Hz/.test(t));
    await fijar(sl.nth(2), 0);
    chk(N + 'doppler: sin movimiento ⇒ misma frecuencia', await L(), t => /500 Hz/.test(t) && /igual que la emitida/.test(t));
    chk(N + 'doppler: dibuja frentes de onda', await wd.locator('svg path.c-pen').count(), c => c >= 5);
    chk(N + 'doppler sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'doppler');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
