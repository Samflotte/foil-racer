// node foamshots.cjs <index.html> <prefixe> <parcours> : vagues à mousse (caméra du jeu, vue d'en haut)
const { open } = require('./harness.cjs');
(async () => {
  const [file, pre, key] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const src = require('fs').readFileSync(__dirname + '/boatshots.cjs', 'utf8');
  await page.evaluate(src.slice(src.indexOf('window.drive ='), src.indexOf('window.boatPos =')));
  const snap = async (name) => page.screenshot({ path: `${pre}-${name}.png` });
  await page.evaluate((key) => { showScreen('accueil'); startRace(key); const n = Math.ceil((race.goTime - simTime) * 60) + 2; step(n); press('Enter'); }, key);
  // 1) juste avant que la 1re série rattrape le joueur (vue du jeu)
  const t1 = await page.evaluate(() => { for (let k = 0; k < 400; k++) { drive(3); const F = foamWaves; const S = F.list[0]; const d = (rider.x * F.dx + rider.z * F.dz - F.c0) - (-F.half + F.c * (simTime - S.t0)); if (d < 12 && d > 0 && rider.state === 'vol') return +(simTime - race.goTime).toFixed(1); } return null; });
  await page.evaluate(() => renderNow()); await snap('1-arrive');
  // vue arrière haute : le joueur et la série qui arrive
  await page.evaluate(() => { const F = foamWaves; freeShot([rider.x - F.dx * 30 - F.dz * 14, 9, rider.z - F.dz * 30 + F.dx * 14], [rider.x + F.dx * 5, 0, rider.z + F.dz * 5], 55); }); await snap('2-arriere');
  const t2 = await page.evaluate(() => { for (let k = 0; k < 400; k++) { drive(3); if (rider.foamCaught && rider.foamRide > 1.5) return +(simTime - race.goTime).toFixed(1); } return null; });
  await page.evaluate(() => renderNow()); await snap('3-porte');
  await page.evaluate(() => { const F = foamWaves; freeShot([rider.x - F.dz * 60 - F.dx * 10, 35, rider.z + F.dx * 60 - F.dz * 10], [rider.x + F.dx * 10, 0, rider.z + F.dz * 10], 55); }); await snap('4-haut');
  console.log(t1, t2);
  await browser.close();
})();
