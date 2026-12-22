// node vague-ratee.cjs </chemin/ABSOLU/index.html>
// v2-54c : joueurs maladroits en freestyle (ne pompe pas, part en retard, tourne, tombe…). Affiche quand la vague les prend et,
// toutes les 2 s, l'état du coureur (* = sur la vague), sa distance derrière le bateau et sur le côté (m).
// v2-59 : une vague ratée ou perdue ne revient plus (sauf dans le tuto) : ces joueurs doivent tous la rater.
const { open } = require('./harness.cjs');
const CAS = [['ne pompe pas', {}], ['part 6 s en retard', { late: 6, pump: 1 }], ['tourne à droite', { pump: 1, right: 1 }], ['tombe à 3,5 s', { pump: 1, fall: 3.5 }],
  ['pompe trop vite', { fast: 1 }], ['tuto, ne pompe pas', { tuto: 1 }], ['tuto, tombe à 3,5 s', { tuto: 1, pump: 1, fall: 3.5 }]];
(async () => {
  for (const [nom, cas] of CAS) {
    const { browser, page } = await open(process.argv[2], 640, 360, 1);
    const o = await page.evaluate((C) => {
      save.tutoFreestyle = !C.tuto; save.joueur.pseudo = 'Robot'; game.mode = 'freestyle';
      startRace(CONFIG.freestyle.parcours, { rejouer: true, tuto: !!C.tuto });
      const log = []; let gone = false, next = 0, fell = false, last = -1, first = null;
      for (let i = 0; i < 60 * 48 && race && race.free; i++) {
        const t = simTime - race.goTime, H = keyboard.held, S = race.free; H.clear();
        if (!gone && t > 0.2 + (C.late || 0)) { gone = true; press('Enter'); }
        const pumping = rider.state === 'vol' ? !S.ride && (C.pump || C.fast) : rider.state === 'eauProfonde';
        if (pumping && simTime > next) { press('Space'); next = simTime + (C.fast ? 0.15 : 0.45); }
        if (C.right && t < 9 && rider.state === 'vol') H.add('ArrowRight');
        if (C.fall && !fell && t > C.fall && rider.state === 'vol') { fell = true; rider.protect = 0; fall('essai'); }
        step(1);
        const P = boatSpot(rider.x, rider.z), s = Math.floor(t / 2) * 2;
        if (S.ride && first === null) first = +t.toFixed(1);
        if (t >= 0 && s !== last) { last = s; log.push(`${s}:${rider.state}${S.ride ? '*' : ''}${P ? ` ${P.xb.toFixed(0)}/${P.lat.toFixed(0)}` : ''}`); }
      }
      return { first, log: log.join(' | ') };
    }, cas);
    console.log(`== ${nom} : sur la vague à ${o.first} s\n   ${o.log}`);
    await browser.close();
  }
})();
