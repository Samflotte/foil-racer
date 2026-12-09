// v2-20b : le sillage vu de haut, derrière le bateau (comme le drone du film 2). T=16,20 node bateau-haut.cjs <html absolu> <préfixe> "" course1
const { open } = require('./harness.cjs');
(async () => {
  const [file, pre, slow, key] = process.argv.slice(2);   // v2-21b : key = parcours (lacEssai pour le bateau de ski)
  const { browser, page } = await open(file, 1280, 720, 1);
  await page.evaluate((slow) => {
    window.drive1 = () => {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      if (rider.state === 'vol' || rider.state === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
        const kmh = rider.speed * 3.6;
        if (rider.jumpY === 0 && race.obstacles.some(ob => Math.hypot(rider.x + Math.cos(rider.heading) * rider.speed * 0.25 - ob.x, rider.z + Math.sin(rider.heading) * rider.speed * 0.25 - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.4)) press('ControlLeft');
        if (simTime >= window.__next) { if (window.__burst > 0) { press('Space'); window.__burst--; window.__next = simTime + 0.3; } else if (kmh < CONFIG.glisse.vitesseMax - (slow?5:2.2) || (Math.abs(wakeAt(rider.x, rider.z, simTime)) > 0.05 && kmh < 24)) window.__burst = 3; else window.__next = simTime + 0.5; }
      }
      step(1);
    };
    window.__next = 0; window.__burst = 0;
    const orig = renderer.render.bind(renderer);
    renderer.render = (sc, c) => {
      const sl = race.boat.slots.find(x => x);
      if (c === camera && sl) {
        const P0 = camera.position.clone(), Q0 = camera.quaternion.clone();
        const b = sl.bt.group.position, h = sl.bt.group.rotation.y;
        const fx = Math.cos(-h), fz = Math.sin(-h);
        // derrière le bateau, en hauteur (comme le drone du film 2)
        const bx = b.x, bz = b.z, d = rider.x - bx, e = rider.z - bz, L = Math.hypot(d, e) || 1;
        camera.position.set(bx + d / L * 45, 14, bz + e / L * 45); camera.lookAt(bx, 0, bz); camera.updateMatrixWorld();
        orig(sc, c); camera.position.copy(P0); camera.quaternion.copy(Q0); camera.updateMatrixWorld(); return;
      }
      orig(sc, c);
    };
    window.inView = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(camera); return v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1; };
  }, !!slow);
  await page.evaluate(k => { window.__key = k; }, key || 'course1');
  await page.evaluate(() => { showScreen('accueil'); startRace(window.__key || 'course1'); droneEnd(true); const n = Math.ceil((race.goTime - simTime) * 60) + 2; step(n); press('Enter'); });
  let shots = 0, annT = null;
  for (let s = 0; s < 75; s++) {
    const info = await page.evaluate(() => { for (let i = 0; i < 60; i++) drive1(); renderNow();
      const sl = race.boat.slots.map((c, i) => c ? i : -1).filter(i => i >= 0);
      const bt = sl.length ? race.boat.slots[sl[0]].bt : null, b = bt ? bt.group.position : null, sk = bt && bt.skier ? bt.skier.position : null;
      return { t: +(simTime - race.goTime).toFixed(0), idx: race.tracker.idx, kmh: +(rider.speed*3.6).toFixed(1), boat: b ? Math.round(Math.hypot(b.x - rider.x, b.z - rider.z)) : null, vis: b ? inView(b.x, b.y + 1, b.z) : null, wake: +wakeAt(rider.x, rider.z, simTime).toFixed(2), onWake: !!rider.onWake, toast: (document.getElementById('toast')||{}).textContent || '', fin: race.finished, skier: sk ? Math.round(Math.hypot(sk.x - rider.x, sk.z - rider.z)) : null }; });
    console.log(JSON.stringify(info));
    const T = (process.env.T || '').split(',').filter(Boolean);   // T=7,16 : images à ces secondes (même sans bateau : image d'avant)
    if (T.length ? T.includes(String(info.t)) : (info.boat !== null && shots < 6 && s % 3 === 0)) { await page.screenshot({ path: `${pre}-t${info.t}.png` }); shots++; }
    if (info.fin) break;
  }
  await browser.close();
})();
