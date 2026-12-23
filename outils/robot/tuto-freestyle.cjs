// node tuto-freestyle.cjs </chemin/ABSOLU/index.html> [préfixe d'images] [passer] [L] [H]
// v2-54b : le robot suit le tuto du freestyle étape par étape (une image par étape), puis vérifie que la vraie partie démarre.
// « passer » : il appuie sur Entrée à l'étape 2 pour passer le tuto.
const { open } = require('./harness.cjs');
(async () => {
  const [file, prefix, skip, w, h] = process.argv.slice(2);
  const { browser, page } = await open(file, +w || 1280, +h || 720, 1);
  await page.evaluate(() => {
    save.joueur.pseudo = 'Robot'; save.tutoFreestyle = false; game.mode = 'freestyle';
    window.__doRender = true; startRace(CONFIG.freestyle.parcours); window.__doRender = false;
    window.T = { jumped: 0, next: 0, log: [] };
    window.bot = () => {
      const S = race.free, H = keyboard.held; H.clear();
      if (!S.tuto) return;
      const k = S.tuto.k;
      if (k === 0 && simTime > race.goTime + 0.2 && rider.state === 'ponton') press('Enter');
      if (k === 1 && rider.state === 'vol' && simTime > T.next) { press('Space'); T.next = simTime + 0.5; }
      if (k === 2 && S.ride) H.add('ArrowDown');            // v2-59 : rester dessus
      if (k === 3 && S.ride) H.add('ArrowLeft');
      if (k > 3 && S.ride && S.d < 2) H.add('ArrowDown');
      if (k >= 4 && S.ride && !S.tuto.next) {
        if (rider.jumpY === 0 && rider.jumpCooldown <= 0 && simTime > T.next) { press('ControlLeft'); T.jumped = simTime; T.next = simTime + 1; }
        else if (k >= 5 && rider.jumpY > 0) {                  // v2-65 : il garde la flèche jusqu'au tour entier
          const a = ['ArrowRight', 'ArrowUp', 'ArrowDown'][k - 5];
          if (!rider.trick && simTime - T.jumped > 0.35) press(a);
          if (rider.trick && Math.abs(rider.trick.a) < 0.94) H.add(a);
        }
      }
    };
  });
  const seen = {};
  for (let n = 0; n < 60 * 90; n++) {
    const r = await page.evaluate((seen) => {
      for (let i = 0; i < 30; i++) {
        if (!race || !race.free.tuto) return { end: true };
        bot(); step(1);
        if (!race.free.tuto) return { end: true };
        const S = race.free, k = S.tuto.k, key = k + (rider.jumpY > 0 && !rider.trick && TUTO_STEPS[k].air ? 'air' : '');
        const wait = window.lastKey === key ? ++window.same : (window.lastKey = key, window.same = 0);
        if (!seen[key] && wait === (key.endsWith('air') ? 6 : 24)) { renderNow(); return { key }; }
      }
      return {};
    }, seen);
    if (r.key) { seen[r.key] = 1; if (prefix) await page.screenshot({ path: `${prefix}${r.key}.png` }); if (skip === 'passer' && r.key === '1') await page.evaluate(() => { press('Enter'); step(1); }); }
    if (r.end) break;
  }
  const out = await page.evaluate(() => { step(60); return { tutoFait: save.tutoFreestyle, partie: !!race && !race.free.tuto, adversaires: opponents.filter(o => o.active).length, panneauCache: demoEl.hidden, chrono: Math.round(race.goTime - simTime) }; });
  console.log('étapes vues :', Object.keys(seen).join(' '), JSON.stringify(out));
  if (prefix) { await page.evaluate(() => renderNow()); await page.screenshot({ path: `${prefix}partie.png` }); }
  await browser.close();
})();
