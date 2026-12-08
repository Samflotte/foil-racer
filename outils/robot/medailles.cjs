// node medals.cjs <html> <outdir> : captures caméra du jeu des médailles (menu, ponton, arrivée, podium) + contrôle sauvegarde
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const shot = async (n) => { await page.evaluate(() => renderNow()); await page.screenshot({ path: `${out}/${n}.png` }); console.log('img', n); };
  const play = async (key, temps) => page.evaluate(({ key, temps }) => {
    if (temps && typeof CONFIG.medailles !== "undefined") CONFIG.medailles.temps[key] = temps;
    showScreen('accueil'); startRace(key);
    step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
    let burst = 0, nextPump = 0, frames = 0; const vmax = CONFIG.glisse.vitesseMax;
    while (frames++ < 60 * 300 && !race.finished && !race.lost) {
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
    }
    return { temps: race.finishTime, medal: race.medal, newMedal: race.newMedal, save: JSON.parse(localStorage.getItem('foilracer.v1') || '{}').medailles };
  }, { key, temps });
  await page.evaluate(() => { save.joueur.pseudo = 'Maël'; save.debloque.course1 = true; writeSave(save); });
  // 1. menu avant toute médaille
  await page.evaluate(() => { showScreen('choix'); game.courseChoisie = 'course1'; renderScreen(); });
  await shot('1-choix-avant');
  // 2. ponton : temps à battre (caméra du jeu)
  await page.evaluate(() => { showScreen('accueil'); startRace('course1'); step(60); });
  await shot('2-ponton-temps');
  // 3. course 1 jouée, vrais temps : arrivée puis podium
  const r1 = await play('course1');
  console.log('course1', JSON.stringify(r1));
  await page.evaluate(() => step(30)); await shot('3-arrivee');
  await page.evaluate(() => { step(Math.ceil((race.endAt - simTime) * 60) + 30); });
  await shot('4-podium');
  // 4. menu après : médaille à côté du nom
  await page.evaluate(() => { showScreen('choix'); game.courseChoisie = 'course1'; renderScreen(); });
  await shot('5-choix-apres');
  // 5. temps plus durs : pas de médaille (la meilleure reste)
  const r2 = await play('course1', [50, 55, 60]);
  console.log('course1 dur', JSON.stringify(r2));
  await page.evaluate(() => { step(Math.ceil((race.endAt - simTime) * 60) + 30); }); await shot('6-podium-sans');
  // 6. argent
  const r3 = await play('entrainement', [40, 50, 60]);
  console.log('entrainement argent', JSON.stringify(r3));
  await page.evaluate(() => { step(Math.ceil((race.endAt - simTime) * 60) + 30); }); await shot('7-podium-argent');
  // 7. sauvegarde abîmée
  const fs = await page.evaluate(() => JSON.stringify(fillSave({ medailles: { course1: 'platine', course9: 'or', entrainement: 'argent' } }).medailles));
  console.log('fillSave', fs, await page.evaluate(() => String(fillSave(null).medailles)));
  await browser.close();
})();
