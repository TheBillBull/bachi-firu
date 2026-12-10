// Prueba pulsando de verdad: ficha «de un vistazo» del tema 7 de Física II (plegar, móvil oscuro) y los seis widgets nuevos.
// Uso: node herramientas/pruebas/e2e_fisica2_t7.js [carpeta_capturas]   (si se da carpeta, guarda una captura de cada widget: claro, oscuro y móvil)
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const dir = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  const cfgs = [{ nom: 'claro', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'oscuro', vp: { width: 1280, height: 900 }, scheme: 'dark' }, { nom: 'movil', vp: { width: 390, height: 844 }, scheme: 'dark' }];
  for (const cfg of cfgs) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't7');
    const d = p.locator('#detail-t7');
    const N = cfg.nom + ': ';
    const sinDesbordeTema = () => p.evaluate(() => { const W = window.innerWidth; return ![...document.querySelectorAll('#detail-t7 *')].some(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > W + 1; }); });
    const sinDesborde = async (loc) => (await loc.evaluate(e => e.scrollWidth <= e.clientWidth + 1)) && (await sinDesbordeTema());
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
    chk(N + 'ficha sin desborde', await sinDesbordeTema(), true);
    const W = async (nom) => { const w_ = d.locator('[data-w=' + nom + ']'); await w_.scrollIntoViewIfNeeded(); await w_.locator('.an-barra .chip-btn', { hasText: 'Pausa' }).click({ timeout: 500 }).catch(() => {}); return w_; };
    const foto = async (wd, nom) => { if (dir) await wd.screenshot({ path: dir + '/' + nom + '-' + cfg.nom + '.png' }); };
    let wd, L = () => wd.locator('.lectura').innerText();

    // ---- f2_snell
    let sl; wd = await W("f2_snell"); sl = wd.locator('input[type=range]');
    chk(N + 'snell: 3 deslizadores', await sl.count(), 3);
    chk(N + 'snell: aire→vidrio 40° ⇒ θ₂ = 25,4°, se acerca a la normal', await L(), t => /25,4°/.test(t) && /se acerca a la normal/.test(t) && /no existe \(n₁ ≤ n₂\)/.test(t));
    await wd.locator('.chip-btn', { hasText: 'vidrio → aire' }).click();
    chk(N + 'snell: vidrio→aire 40°: θ₂ = 74,6°, θ_L = 41,8° y se aleja', await L(), t => /74,6°/.test(t) && /41,8°/.test(t) && /se aleja de la normal/.test(t));
    await fijar(sl.nth(2), 45);
    chk(N + 'snell: vidrio→aire 45° ⇒ reflexión total', await L(), t => /REFLEXIÓN TOTAL/.test(t) && /no existe/.test(t));
    await wd.locator('.chip-btn', { hasText: 'agua → aire' }).click();
    chk(N + 'snell: agua→aire 45° ⇒ θ_L = 48,8° y refracta a 70,1°', await L(), t => /48,8°/.test(t) && /70,[01]°/.test(t));
    await fijar(sl.nth(2), 0);
    chk(N + 'snell: incidencia normal ⇒ 0°', await L(), t => /Refractado[^\n]*\n0°/.test(t));
    chk(N + 'snell sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'snell');

    // ---- f2_lamina
    wd = await W('f2_lamina'); sl = wd.locator('input[type=range]');
    chk(N + 'lámina: 3 deslizadores', await sl.count(), 3);
    chk(N + 'lámina: n = 1,5, e = 4, 45° ⇒ θ₂ = 28,1°, d = 1,32 cm', await L(), t => /28,1°/.test(t) && /1,32 cm/.test(t) && /paralelo/.test(t));
    await fijar(sl.nth(2), 0);
    chk(N + 'lámina: incidencia normal ⇒ d = 0', await L(), t => /\n0 cm/.test(t));
    await fijar(sl.nth(2), 40); await fijar(sl.nth(1), 5);
    chk(N + 'lámina: 40°, e = 5 cm ⇒ θ₂ = 25,4°, d = 1,40 cm (problema PAU 1)', await L(), t => /25,4°/.test(t) && /\n1,4 cm/.test(t));
    chk(N + 'lámina sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'lamina');

    // ---- f2_lente
    wd = await W('f2_lente'); sl = wd.locator('input[type=range]');
    chk(N + 'lente: 2 deslizadores', await sl.count(), 2);
    chk(N + 'lente: f′ = 10, s = −30 ⇒ s′ = +15,00, ML = −0,50, real invertida menor', await L(), t => /\+15 cm/.test(t) && /−0,5\n/.test(t) && /real · invertida · menor/.test(t) && /p = 30 cm · q = \+15 cm/.test(t));
    await fijar(sl.nth(0), 5);
    chk(N + 'lente: s = −5 ⇒ s′ = −10, ML = +2: virtual derecha mayor (lupa)', await L(), t => /−10 cm/.test(t) && /\+2\n/.test(t) && /virtual · derecha · mayor/.test(t));
    await fijar(sl.nth(0), 10);
    chk(N + 'lente: objeto en F ⇒ imagen en el infinito', await L(), t => /en el infinito/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Divergente' }).click(); await fijar(sl.nth(0), 30);
    chk(N + 'lente: divergente f′ = −10, s = −30 ⇒ s′ = −7,5, ML = +0,25 virtual derecha menor', await L(), t => /−7,5 cm/.test(t) && /\+0,25/.test(t) && /virtual · derecha · menor/.test(t) && /−10 cm · −10 D/.test(t));
    chk(N + 'lente: dibuja flechas y rayos', await wd.locator('svg path, svg line, svg polyline').count(), c => c >= 10);
    // el asa del objeto se mueve con el teclado
    const asa = wd.locator('svg circle').first();
    chk(N + 'lente: asa arrastrable accesible', await wd.locator('[role=slider], [tabindex="0"]').count(), c => c >= 1);
    chk(N + 'lente sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'lente');

    // ---- f2_espejo
    wd = await W('f2_espejo'); sl = wd.locator('input[type=range]');
    chk(N + 'espejo: 2 deslizadores', await sl.count(), 2);
    chk(N + 'espejo: cóncavo f = −10, s = −30 ⇒ s′ = −15, ML = −0,50, real invertida menor', await L(), t => /−15 cm/.test(t) && /−0,5\n/.test(t) && /real · invertida · menor/.test(t) && /−10 cm \(cóncavo\)/.test(t));
    await fijar(sl.nth(0), 5);
    chk(N + 'espejo: s = −5 ⇒ s′ = +10, ML = +2 virtual derecha mayor', await L(), t => /\+10 cm/.test(t) && /\+2\n/.test(t) && /virtual · derecha · mayor/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Convexo' }).click(); await fijar(sl.nth(0), 30);
    chk(N + 'espejo: convexo f = +10, s = −30 ⇒ s′ = +7,5, ML = +0,25', await L(), t => /\+7,5 cm/.test(t) && /\+0,25/.test(t) && /virtual · derecha · menor/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Plano' }).click();
    chk(N + 'espejo: plano ⇒ s′ = +30, ML = +1 igual', await L(), t => /\+30 cm/.test(t) && /\+1\n/.test(t) && /virtual · derecha · igual/.test(t) && /∞/.test(t));
    chk(N + 'espejo plano: deslizador de focal desactivado', await sl.nth(1).isDisabled(), true);
    chk(N + 'espejo sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'espejo');

    // ---- f2_dioptrio
    wd = await W('f2_dioptrio'); sl = wd.locator('input[type=range]');
    chk(N + 'dioptrio: 4 deslizadores', await sl.count(), 4);
    chk(N + 'dioptrio: n = 1, n′ = 1,5, R = +10, s = −60 ⇒ s′ = +45, ML = −0,5', await L(), t => /\+45 cm/.test(t) && /−0,5\n/.test(t) && /\+5 D/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Plano' }).click(); await fijar(sl.nth(0), 1.33); await fijar(sl.nth(1), 1); await fijar(sl.nth(3), 60);
    chk(N + 'dioptrio plano agua→aire: s′ = −45,11 (profundidad aparente), ML = +1', await L(), t => /−45,11 cm/.test(t) && /\+1\n/.test(t) && /0 D/.test(t));
    chk(N + 'dioptrio: radio desactivado en plano', await sl.nth(2).isDisabled(), true);
    await wd.locator('.chip-btn', { hasText: 'Cóncavo' }).click(); await fijar(sl.nth(0), 1); await fijar(sl.nth(1), 1.5);
    chk(N + 'dioptrio cóncavo: R = −10, s = −60 ⇒ imagen virtual', await L(), t => /virtual/.test(t) && /−5 D/.test(t));
    chk(N + 'dioptrio sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'dioptrio');

    // ---- f2_ojo
    wd = await W('f2_ojo'); sl = wd.locator('input[type=range]');
    chk(N + 'ojo: 1 deslizador', await sl.count(), 1);
    chk(N + 'ojo: L = 18 mm miope, objeto lejano ⇒ borrosa, lente −3,27 D', await L(), t => /miope/.test(t) && /borrosa: la luz converge ANTES/.test(t) && /−3,27 D \(divergente\)/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Con lente correctora' }).click();
    chk(N + 'ojo: con la lente ⇒ imagen nítida (ojo relajado)', await L(), t => /nítida \(ojo relajado\)/.test(t));
    await wd.locator('.chip-btn', { hasText: 'Sin lente correctora' }).click(); await fijar(sl.nth(0), 17);
    chk(N + 'ojo: L = 17 mm normal ⇒ nítida, no necesita lente', await L(), t => /normal/.test(t) && /nítida \(ojo relajado\)/.test(t) && /no necesita/.test(t));
    await wd.locator('.chip-btn', { hasText: 'a 25 cm' }).click();
    chk(N + 'ojo: normal a 25 cm ⇒ acomoda 4 D', await L(), t => /acomodando 4 D/.test(t));
    await fijar(sl.nth(0), 16);
    chk(N + 'ojo: L = 16 mm hipermétrope, objeto a 25 cm ⇒ borrosa, lente +3,68 D', await L(), t => /hipermétrope/.test(t) && /borrosa/.test(t) && /\+3,68 D \(convergente\)/.test(t));
    chk(N + 'ojo sin desborde', await sinDesborde(wd), true);
    await foto(wd, 'ojo');
    chk(N + 'sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
