// v2-56 : chutes ridicules image par image. node chutes.cjs /chemin/ABSOLU/index.html /chemin/prefixe [types] [instants] [course] [largeur hauteur]
// Pour chaque type : le joueur vole 5 s, tombe, et une image par instant (s après la chute), caméra du jeu. JOUEUR=0 : la chute d'un
// adversaire (Nina) vue de près à la place. UI=0 : sans l'affichage. Écrit aussi race.chute et vérifie que la chute dure toujours 5 s.
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, types = 'coule,plat,ricochet,roue,chapeau,course', at = '0.1,0.3,0.5,0.7,0.9,1.1,1.3,1.5,1.8,2.1,2.4,3.6', key = 'course1', w = 640, h = 360] = process.argv.slice(2);
  const { browser, page } = await open(file, +w, +h, +(process.env.ECHELLE || 1));
  const T = at.split(',').map(Number);
  for (const type of types.split(',')) {
    await page.evaluate(({ type, key, joueur, ui }) => {
      showScreen('accueil');
      let s = 5; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      window.__doRender = true; startRace(key); if (race.drone) droneEnd(true); window.__doRender = false;
      race.obstacles = []; step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
      let next = 0; const until = simTime + 5;
      while (simTime < until) { if (rider.state === 'vol' && simTime > next) { press('Space'); next = simTime + 0.35 + (rider.speed * 3.6 > 20 ? 1 : 0); } step(1); }
      rider.protect = 0;
      if (joueur) { window.__who = rider; if (type === 'roue') rider.gagSide = 1; fall('Essai', type); if (type === 'roue') rider.gagSide = 1; }
      else { const n = window.__who = opponents[2]; Object.assign(n, { x: rider.x + 5 * Math.cos(rider.heading) - 2 * Math.sin(rider.heading), z: rider.z + 5 * Math.sin(rider.heading) + 2 * Math.cos(rider.heading), heading: rider.heading, state: 'chute', stateTime: 0, gagType: type, jumpY: 0 }); rider.protect = 99; }
      window.__t0 = simTime;
      if (!ui) document.getElementById('ui').style.visibility = 'hidden';
    }, { type, key, joueur: process.env.JOUEUR !== '0', ui: process.env.UI !== '0' });
    for (const t of T) {
      await page.evaluate((t) => { step(Math.max(0, Math.round((window.__t0 + t - simTime) * 60) - 1)); renderNow(); }, t);
      await page.waitForTimeout(process.env.UI === '0' ? 0 : 300);
      await page.screenshot({ path: `${out}-${type}-${t}.png` });
    }
    console.log(type, JSON.stringify(await page.evaluate(() => { let n = 0; while (['chute', 'remontee'].includes(window.__who.state) && n++ < 600) step(1); return { duree: +(simTime - window.__t0).toFixed(2), chute: race.chute }; })));
  }
  await browser.close();
})();
