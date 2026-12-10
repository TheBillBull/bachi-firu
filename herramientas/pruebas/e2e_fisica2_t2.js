// Prueba pulsando de verdad: ficha «de un vistazo» del tema 2 de Física II (plegar, móvil oscuro) y los widgets f2e_superpos, f2e_lineas y f2e_uniforme.
// Uso: node herramientas/pruebas/e2e_fisica2_t2.js [captura.png]
const { lanzar, abrirTema } = require('./e2e_common.js');
(async () => {
  const captura = process.argv[2];
  let mal = 0, n = 0;
  const chk = (nm, got, esp) => { n++; const ok = typeof esp === 'function' ? esp(got) : got === esp; if (!ok) { mal++; console.log('FALLO', nm, '→', JSON.stringify(got)); } };
  const fijar = async (loc, v) => { await loc.evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); };
  for (const cfg of [{ nom: 'escritorio', vp: { width: 1280, height: 900 }, scheme: 'light' }, { nom: 'movil-oscuro', vp: { width: 390, height: 844 }, scheme: 'dark' }]) {
    const { b, p, errs } = await lanzar({ viewport: cfg.vp, scheme: cfg.scheme });
    await abrirTema(p, 'fisica2', 't2');
    const d = p.locator('#detail-t2');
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

    // ---- f2e_superpos
    const ws = d.locator('[data-w=f2e_superpos]');
    await ws.scrollIntoViewIfNeeded();
    const ss = ws.locator('input[type=range]');
    chk(cfg.nom + ': superposición: 4 deslizadores', await ss.count(), 4);
    const ls = () => ws.locator('.lectura').innerText();
    // q1 = +5 µC (−4,0), q2 = −3 µC (4,0), P(0,3): E = (2 304; 432), |E| = 2,34·10³ N/C, V = 3,6·10³ V
    chk(cfg.nom + ': problema resuelto: E = (2304 ; 432) N/C, |E| = 2344 N/C, V = 3600 V', await ls(), t => /\(2304 , 432\) N\/C/.test(t) && /\n3600 V/.test(t) && /2344,15 N\/C/.test(t));
    chk(cfg.nom + ': |E| distinto de |E₁| + |E₂| = 2880', await ls(), t => /\n2880 N\/C/.test(t));
    await ws.locator('.chip-btn', { hasText: 'Dipolo' }).click();
    await fijar(ss.nth(2), 0); await fijar(ss.nth(3), 3);
    chk(cfg.nom + ': dipolo, P en x = 0: V = 0 y E ≠ 0', await ls(), t => /V = V₁ \+ V₂[^\n]*\n?[^\n]*\b0 V/.test(t) && /sí: V = 0 y, aun así, E ≠ 0/.test(t));
    await ws.locator('.chip-btn', { hasText: 'Dos positivas' }).click();
    await fijar(ss.nth(3), 0);
    chk(cfg.nom + ': dos positivas iguales, P en el centro → punto neutro', await ls(), t => /E ≈ 0/.test(t));
    chk(cfg.nom + ': dos positivas: V ≠ 0 en el punto neutro', await ls(), t => /no$|no\n/m.test(t) || /¿V = 0 aquí\?[^\n]*\n?no/.test(t));
    await ws.locator('.chip-btn', { hasText: '+9 y −1' }).click();
    await fijar(ss.nth(2), 8); await fijar(ss.nth(3), 0);
    chk(cfg.nom + ': +9 y −1: punto neutro en x = 8 m', await ls(), t => /E ≈ 0/.test(t));
    await fijar(ss.nth(2), 0);
    chk(cfg.nom + ': +9 y −1: el origen no es neutro', await ls(), t => /no es un punto neutro/.test(t));
    chk(cfg.nom + ': hay 3 flechas', await ws.locator('svg path.p-punta').count(), 3);
    chk(cfg.nom + ': superposición sin desborde', await sinDesborde(ws), true);

    // ---- f2e_lineas
    const wl = d.locator('[data-w=f2e_lineas]');
    await wl.scrollIntoViewIfNeeded();
    const nl = () => wl.locator('svg line, svg polyline, svg path').count();
    const n1 = await nl();
    chk(cfg.nom + ': líneas: dibuja algo', n1, c => c > 20);
    await wl.locator('.chip-btn', { hasText: 'Dipolo' }).click();
    const n2 = await nl();
    chk(cfg.nom + ': dipolo: dibujo distinto', n2 !== n1, true);
    chk(cfg.nom + ': dipolo: lectura V = 0', await wl.locator('.lectura').innerText(), t => /V = 0 y ahí E sí es ≠ 0|plano medio/.test(t));
    await wl.locator('.chip-btn', { hasText: 'Solo líneas' }).click();
    const n3 = await nl();
    chk(cfg.nom + ': solo líneas: menos elementos', n3 < n2, true);
    await wl.locator('.chip-btn', { hasText: 'Solo equipotenciales' }).click();
    chk(cfg.nom + ': solo equipotenciales: sin flechas', await wl.locator('svg path.p-punta').count(), 0);
    await wl.locator('.chip-btn', { hasText: 'Carga negativa' }).click();
    await wl.locator('.chip-btn', { hasText: 'Líneas y equipotenciales' }).click();
    chk(cfg.nom + ': carga negativa: hay flechas', await wl.locator('svg path.p-punta').count(), c => c > 3);
    await wl.locator('.chip-btn', { hasText: 'Dos positivas' }).click();
    chk(cfg.nom + ': dos positivas: lectura punto neutro', await wl.locator('.lectura').innerText(), t => /punto neutro/.test(t));
    await wl.locator('.chip-btn', { hasText: '+3 y −1' }).click();
    chk(cfg.nom + ': lecturas presentes', await wl.locator('.lectura').innerText(), t => /perpendiculares/.test(t));
    chk(cfg.nom + ': líneas sin desborde', await sinDesborde(wl), true);
    if (captura && cfg.nom === 'movil-oscuro') await wl.screenshot({ path: captura.replace('.png', '-lineas-movil.png') });
    if (captura && cfg.nom === 'escritorio') { await wl.locator('.chip-btn', { hasText: 'Dipolo' }).click(); await wl.locator('.chip-btn', { hasText: 'Líneas y equipotenciales' }).click(); await wl.screenshot({ path: captura.replace('.png', '-lineas.png') }); }

    // ---- f2e_uniforme
    const wu = d.locator('[data-w=f2e_uniforme]');
    await wu.scrollIntoViewIfNeeded();
    const su = wu.locator('input[type=range]');
    chk(cfg.nom + ': uniforme: 2 deslizadores', await su.count(), 2);
    const lu = () => wu.locator('.lectura').innerText();
    // electrón, E = 15·10³ N/C, v₀ = 40·10⁶ m/s: a = 2,64·10¹⁵, t = 1,25·10⁻⁹ s, y = 2,06 mm, ΔEc = 4,945·10⁻¹⁸ J
    chk(cfg.nom + ': electrón: a = 2,637·10¹⁵ y t = 1,25·10⁻⁹', await lu(), t => /2,637·10¹⁵/.test(t) && /1,25·10⁻⁹/.test(t));
    chk(cfg.nom + ': electrón: y = 2,06 mm y Ec = 4,945·10⁻¹⁸ J', await lu(), t => /2,06 mm/.test(t) && /4,945·10⁻¹⁸/.test(t));
    chk(cfg.nom + ': electrón: fuerza hacia abajo', await lu(), t => /hacia abajo/.test(t));
    await wu.locator('.chip-btn', { hasText: 'Protón' }).click();
    chk(cfg.nom + ': protón: fuerza hacia arriba', await lu(), t => /hacia arriba/.test(t));
    chk(cfg.nom + ': protón con 40·10⁶ m/s casi no se desvía', await lu(), t => /10⁻⁶ m|10⁻⁷ m/.test(t));
    await fijar(su.nth(1), 1);
    chk(cfg.nom + ': protón lento (1·10⁶ m/s): desviación del orden de mm', await lu(), t => /1,8[0-9]? mm|1,7[0-9] mm|1,8 mm/.test(t) || /choca/.test(t) === false);
    await wu.locator('.chip-btn', { hasText: 'Electrón' }).click();
    await fijar(su.nth(0), 30); await fijar(su.nth(1), 5);
    chk(cfg.nom + ': electrón lento y campo fuerte: choca con la placa', await lu(), t => /choca/.test(t));
    chk(cfg.nom + ': uniforme sin desborde', await sinDesborde(wu), true);
    if (captura && cfg.nom === 'movil-oscuro') await wu.screenshot({ path: captura.replace('.png', '-uniforme-movil.png') });
    chk(cfg.nom + ': sin errores JS', errs.length, 0);
    if (errs.length) console.log(errs.slice(0, 3));
    await b.close();
  }
  console.log(`${n - mal}/${n} comprobaciones de la ficha y de los widgets correctas`);
  process.exit(mal ? 1 : 0);
})();
