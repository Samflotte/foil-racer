// node arrshots.cjs <index.html> <prefixe> : images de l'arrivée (caméra du jeu + caméra de côté)
const { open } = require('./harness.cjs');
(async () => {
  const [file, pre] = process.argv.slice(2);
  const { browser, page } = await open(file, 960, 540, 1);
  await page.evaluate(() => {
    window.__next = 0; window.__burst = 0;
    window.drive1 = () => {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      if (rider.state === 'vol' || rider.state === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
        const kmh = rider.speed * 3.6;
        if (rider.jumpY === 0 && race.obstacles.some(ob => Math.hypot(rider.x + Math.cos(rider.heading) * rider.speed * 0.25 - ob.x, rider.z + Math.sin(rider.heading) * rider.speed * 0.25 - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.4)) press('ControlLeft');
        if (simTime >= window.__next) { if (window.__burst > 0) { press('Space'); window.__burst--; window.__next = simTime + 0.3; } else if (kmh < CONFIG.glisse.vitesseMax - 2.2) window.__burst = 3; else window.__next = simTime + 0.5; }
      }
      step(1);
    };
    window.side = (dist = 2.6, h = 0.9, ang = 1.2) => {
      const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading);
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const dx = fx * ca - fz * sa, dz = fz * ca + fx * sa;
      const c = [rider.x + dx * dist, rider.waterY + h, rider.z + dz * dist];
      camera.clearViewOffset && camera.clearViewOffset();
      camera.fov = 45; camera.aspect = 960 / 540; camera.updateProjectionMatrix();
      camera.position.set(...c); camera.lookAt(new THREE.Vector3(rider.x, rider.waterY + 0.3, rider.z)); camera.updateMatrixWorld(true);
      water.position.set(camera.position.x, 0, camera.position.z);
      __render(scene, camera);
    };
  });
  await page.evaluate(() => { showScreen('accueil'); startRace('course1'); const n = Math.ceil((race.goTime - simTime) * 60) + 2; step(n); press('Enter');
    let k = 0; while (!race.finished && k++ < 60 * 120) drive1(); });
  const times = (process.env.T || '1.0,2.3,2.7,3.0,3.4,3.7,4.1,4.5,4.9,5.6,6.4').split(',').map(Number);
  for (const T of times) {
    await page.evaluate((T) => { while (rider.stateTime < T && rider.state === 'arrive') step(1); renderNow(); }, T);
    const st = await page.evaluate(() => rider.state + ' ' + rider.stateTime.toFixed(2));
    await page.screenshot({ path: `${pre}-jeu-${T}.png` });
    await page.evaluate(() => side());
    await page.screenshot({ path: `${pre}-cote-${T}.png` });
    console.log(T, st);
  }
  await browser.close();
})();
