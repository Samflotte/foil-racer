// node meteo-images.cjs <html> <sortie-sans-.png> <course> <t> [calme|houle|vent] : image caméra du jeu à t s de course (robot), météo forcée possible
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key, tA, met] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const r = await page.evaluate(({ key, tStop, met }) => {
    save.joueur.pseudo = 'Maël';
    if (met && window.CONFIG.meteo) CONFIG.meteo.parCourse[key] = met;
    showScreen('accueil');
    { let s = 771; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    startRace(key);
    step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
    let burst = 0, nextPump = 0, frames = 0; const vmax = CONFIG.glisse.vitesseMax;
    while (frames++ < 60 * 200 && !race.finished) {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      const st = rider.state;
      if (st === 'vol' || st === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z);
        const rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
      }
      if (st === 'eauProfonde' && simTime >= nextPump) { press('Space'); nextPump = simTime + 0.45; }
      if (st === 'vol') {
        const kmh = rider.speed * 3.6;
        if (burst > 0 && simTime >= nextPump) { press('Space'); burst--; nextPump = simTime + 0.3; }
        else if (burst === 0 && simTime >= nextPump && ((kmh < vmax - 2.2 && !rider.onWave) || kmh < CONFIG.glisse.vitesseVol + 1.5)) burst = 3;
        if (burst === 0 && simTime >= nextPump) nextPump = simTime + 0.85;
        if (rider.jumpY === 0 && rider.jumpCooldown <= 0) {
          const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading); let hit = false;
          for (let tt = 0; tt <= 0.35 && !hit; tt += 0.05) { const px = rider.x + fx * rider.speed * tt, pz = rider.z + fz * rider.speed * tt;
            for (const ob of race.obstacles) if (Math.hypot(px - ob.x, pz - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.35) { hit = true; break; } }
          if (hit) press('ControlLeft');
        }
      }
      step(1);
      if (simTime - race.goTime >= tStop) break;
    }
    return { t: +(simTime - race.goTime).toFixed(2), meteo: race.meteo ? race.meteo.id : "-" };
  }, { key, tStop: +tA, met });
  console.log(JSON.stringify(r));
  await page.evaluate(() => renderNow());
  await page.screenshot({ path: `${out}.png` });
  await browser.close();
})();
