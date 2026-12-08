// captures du coup parfait (caméra du jeu) + compte des coups parfaits
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, lvl] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const r = await page.evaluate((lvl) => {
    save.joueur.pseudo = 'Maël'; if (lvl) applyLevel(lvl);
    showScreen('accueil'); startRace('course1');
    step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
    step(60 * 6);   // départ et glisse
    const log = [];
    // salve : 1er coup, puis 0,33 s, puis 0,33 s (parfaits)
    press('Space'); step(1); log.push(rider.perfect);
    step(19); press('Space'); step(1); log.push(rider.perfect);
    step(19); press('Space'); step(1); log.push(rider.perfect);
    return { log, burst: rider.burst, pb: rider.perfectBurst };
  }, lvl || '');
  console.log(JSON.stringify(r));
  await page.evaluate(() => { step(3); renderNow(); });
  await page.screenshot({ path: `${out}/parfait.png` });
  // lent : 0,6 s → pas parfait
  const r2 = await page.evaluate(() => { step(90); press('Space'); step(1); const a = rider.perfect; step(35); press('Space'); step(1); return [a, rider.perfect]; });
  console.log('lent', JSON.stringify(r2));
  await page.evaluate(() => { step(3); renderNow(); });
  await page.screenshot({ path: `${out}/normal.png` });
  await browser.close();
})();
