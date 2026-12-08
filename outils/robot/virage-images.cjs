const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const r = await page.evaluate(() => {
    const out = {};
    for (const mode of ['serre']) {
      showScreen('accueil');
      { let s = 5; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      startRace('entrainement'); race.obstacles = [];
      step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter'); step(60 * 3);
      let burst = 0, nextPump = 0;
      for (let f = 0; f < 60 * 7; f++) {
        keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
        if (rider.state === 'vol') {
          const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
          if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
          const kmh = rider.speed * 3.6;
          if (burst > 0 && simTime >= nextPump) { press('Space'); burst--; nextPump = simTime + 0.3; }
          else if (burst === 0 && simTime >= nextPump && kmh < CONFIG.glisse.vitesseMax - 2.2) burst = 3;
          if (burst === 0 && simTime >= nextPump) nextPump = simTime + 0.85;
        }
        step(1);
      }
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      step(30);
      const h0 = rider.heading, v0 = rider.speed, e0 = rider.energy, x0 = rider.x, z0 = rider.z;
      keyboard.held.add('ArrowRight'); if (mode === 'serre') keyboard.held.add('ArrowUp');
      let n = 0, acc = 0, hp = rider.heading, hmax = 0; while (n < 33) { step(1); n++; acc += wrapAngle(rider.heading - hp); hp = rider.heading; hmax = Math.max(hmax, rider.height); }
      keyboard.held.delete('ArrowRight'); keyboard.held.delete('ArrowUp');
      out[mode] = { duree: +(n / 60).toFixed(2), vAvant: +(v0 * 3.6).toFixed(1), vApres: +(rider.speed * 3.6).toFixed(1), perte: +((1 - rider.speed / v0) * 100).toFixed(1),
        energie: +((e0 - rider.energy) * 100).toFixed(1), largeur: +Math.hypot(rider.x - x0, rider.z - z0).toFixed(1), raison: rider.fallReason, falls: rider.falls, etat: rider.state, hautMax: +hmax.toFixed(2), sortie: CONFIG.glisse.hauteurSortie ?? CONFIG.glisse.hauteurHaute };
    }
    return out;
  });
  console.log(JSON.stringify(r));
  await page.evaluate(() => renderNow());
  await page.screenshot({ path: out });
  await browser.close();
})();
