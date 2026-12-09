// v2-20a : images du geste de pompe (vue de face et caméra du jeu, 0,1 s entre 2 images). node geste-pompe.cjs <html absolu> <préfixe> 1
// Images du geste de pompe : caméra du jeu + caméra de côté, toutes les 0,1 s pendant une salve de 3 coups.
// node geste.cjs <html absolu> <préfixe>
const { open } = require('./harness.cjs');
(async () => {
  const [file, pre, sd] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  await page.evaluate((sd) => { window.__sd = +sd || 1;
    showScreen('accueil');
    { let s = 5; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    startRace('course1'); droneEnd(true); race.obstacles = [];
    step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter'); step(60 * 3);
    let burst = 0, nextPump = 0;
    for (let f = 0; f < 60 * 6; f++) {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      if (rider.state === 'vol') {
        const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
        if (burst > 0 && simTime >= nextPump) { press('Space'); burst--; nextPump = simTime + 0.35; }
        else if (burst === 0 && simTime >= nextPump && rider.speed * 3.6 < CONFIG.glisse.vitesseMax - 2.2) burst = 3;
        if (burst === 0 && simTime >= nextPump) nextPump = simTime + 0.85;
      }
      step(1);
    }
    keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
    step(60);   // glisse
    const orig = renderer.render.bind(renderer);
    renderer.render = (s, c) => {
      if (window.__side && c === camera) {
        const P0 = camera.position.clone(), Q0 = camera.quaternion.clone();
        const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading);
        const sd = window.__sd || 1; camera.position.set(rider.x - sd * fz * 4.2, 1.2, rider.z + sd * fx * 4.2);
        camera.lookAt(rider.x, 0.9, rider.z); camera.updateMatrixWorld();
        orig(s, c); camera.position.copy(P0); camera.quaternion.copy(Q0); camera.updateMatrixWorld(); return;
      }
      orig(s, c);
    };
  }, sd);
  let k = 0;
  for (let i = 0; i < 18; i++) {
    await page.evaluate((i) => { if (i === 0) press('Space'); step(2); }, i);   // 0,1 s par image, coup toutes les 0,4 s
    await page.evaluate(() => { window.__side = false; renderNow(); renderNow(); });
    await page.screenshot({ path: `${pre}-jeu-${String(k).padStart(2, '0')}.png`, clip: { x: 390, y: 160, width: 500, height: 500 } });
    await page.evaluate(() => { window.__side = true; renderNow(); renderNow(); window.__side = false; });
    await page.screenshot({ path: `${pre}-cote-${String(k).padStart(2, '0')}.png`, clip: { x: 390, y: 110, width: 500, height: 560 } });
    k++;
  }
  console.log(await page.evaluate(() => JSON.stringify({ etat: rider.state, kmh: +(rider.speed * 3.6).toFixed(1) })));
  await browser.close();
})();
