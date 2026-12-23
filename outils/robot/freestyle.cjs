// node freestyle.cjs </chemin/ABSOLU/index.html> [préfixe d'images] [options JSON]
// v2-54a : le robot joue une partie de freestyle derrière le bateau (1 minute, v2-54b) et note ce qui se passe.
// Options : level, aile, seed, figures (liste de flèches à enchaîner : "", "ArrowLeft", "ArrowRight", "ArrowUp"), chute (s : chute forcée),
//           crete (hauteur sur la vague à attendre avant de sauter, 0 à 1), rien (vrai : attrape la vague et ne saute pas),
//           retard (s : part du ponton en retard),
//           passif (vrai : ne fait rien pour rester sur la vague),
//           debutant (vrai : pompe au hasard sans regarder sa vitesse, vise mal, saute sans remonter à la crête),
//           lache (v2-65 : tours faits quand il lâche la flèche, 0.93 = dans l'axe ; débutant : ± 0,2 tour au hasard), tours (2 = deux tours),
//           images ([s, s…] : moments photographiés ; « figN » : au milieu de la Ne figure), trace (une ligne par seconde).
const { open } = require('./harness.cjs');
(async () => {
  const [file, prefix, ov] = process.argv.slice(2);
  const O = Object.assign({ level: 'normal', aile: 'course', seed: 5, figures: ['', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'], crete: 0.6 }, ov ? JSON.parse(ov) : {});
  const { browser, page } = await open(file, O.w || 1280, O.h || 720, 1);
  await page.evaluate((O) => {
    if (O.js) eval(O.js);
    save.joueur.pseudo = 'Robot'; save.tutoFreestyle = !O.tuto; game.mode = 'freestyle';
    applyLevel(O.level); save.niveau = O.level; applyWing(O.aile);
    let s = O.seed; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    if (O.lumiere) game.lumiereLibre[CONFIG.freestyle.parcours] = O.lumiere;
    window.__doRender = true; startRace(CONFIG.freestyle.parcours); if (race.drone) droneEnd(true); window.__doRender = false;
    step(Math.ceil((race.goTime - simTime) * 60) + 12); if (O.retard) step(Math.round(O.retard * 60)); press('Enter');
    window.B = { burst: 0, next: 0, k: 0, jumped: false, wave: 0, jumps: 0, log: [], fell: false, last: -1, falls: [], fig: 0 };
    const f0 = fall; fall = (r) => { B.falls.push([+(simTime - race.goTime).toFixed(1), r]); f0(r); };
    window.botStep = () => {
      const st = rider.state, S = race.free, H = keyboard.held, t = simTime - race.goTime;
      H.delete('ArrowLeft'); H.delete('ArrowRight'); H.delete('ArrowUp'); H.delete('ArrowDown');
      if (B.hold && rider.jumpY > 0 && rider.trick && Math.abs(rider.trick.a) < B.lache) H.add(B.hold); else if (B.hold && rider.trick) B.hold = '';   // v2-65 : il garde la flèche
      if (O.chute && !B.fell && t > O.chute && st === 'vol') { B.fell = true; rider.protect = 0; fall('essai'); }
      if (st === 'vol' || st === 'eauProfonde') {
        const rot = parseFloat((hud.last.fleche || 'rotate(0)').slice(7));
        const lim = O.debutant ? (Math.floor(t / 1.7) % 2 ? 0.45 : 0.15) : 0.06;
        if (rot > lim) H.add('ArrowRight'); else if (rot < -lim) H.add('ArrowLeft');
      }
      if (st === 'course' && rider.x > -0.35) press('Enter');   // niveau Pratiquant : il faut sauter soi-même
      if (st === 'eauProfonde' && simTime >= B.next) { press('Space'); B.next = simTime + 0.45; }
      if (st === 'vol') {
        if (race.free.ride) B.wave += 1 / 60;
        const kmh = rider.speed * 3.6, slow = race.free.ride ? false : kmh < CONFIG.glisse.vitesseMax - 2.2;
        if (rider.jumpY > 0) {
          if (!B.jumped) { B.jumped = true; B.t0 = simTime; }
          else if (!rider.trick && simTime - B.t0 > (O.reaction || 0.12) && O.figures[(B.jumps - 1) % O.figures.length] && !B.pressed) { B.pressed = true; B.hold = O.figures[(B.jumps - 1) % O.figures.length]; B.lache = (O.tours || 1) - 1 + (O.lache ?? 0.94) + (O.debutant ? 0.4 * (fxRand() - 0.5) : 0); press(B.hold); H.add(B.hold); }
        } else {
          B.jumped = false; B.pressed = false; B.hold = '';
          if (O.debutant && !race.free.ride) { if (simTime >= B.next) { press('Space'); B.k++; B.next = simTime + (B.k % 4 ? 0.3 + 0.25 * fxRand() : 1 + 0.9 * fxRand()); } }
          else if (B.burst > 0 && simTime >= B.next) { press('Space'); B.burst--; B.next = simTime + 0.33; }
          else if (B.burst === 0 && simTime >= B.next && slow) { B.burst = 3; }
          else if (B.burst === 0 && simTime >= B.next) B.next = simTime + 0.5;
          if (race.free.ride && !O.rien && rider.jumpCooldown <= 0) {
            if (O.debutant ? fxRand() < 0.008 : crestLevel() >= O.crete) { B.jumps++; press('ControlLeft'); } else if (!O.debutant) H.add('ArrowUp');
          }
          // v2-59 : rester sur la vague. Le bon joueur redescend juste après chaque saut ; le débutant réagit tard, et pas toujours.
          if (S.ride && !O.passif) {
            if (!O.debutant) { if ((O.rien || rider.jumpCooldown > 0.4) && S.d < 2.4) H.add('ArrowDown'); }
            else { if (S.d < 0.5 && !B.late) B.late = simTime + 0.3 + 1.6 * fxRand(); if (B.late && simTime > B.late) { H.add('ArrowDown'); if (S.d > 1.6 + fxRand()) B.late = 0; } }
          }
        }
      }
      const sec = Math.floor(t);
      if (O.trace && sec !== B.last) { B.last = sec; const c = S.slot >= 0 ? race.boat.slots[S.slot] : null, W = c && wakes[S.slot];
        B.log.push([sec, st, (rider.speed * 3.6).toFixed(1), 'v' + S.n + (S.ride ? '*' : '') + ' d' + (S.d || 0).toFixed(1), 'h' + rider.height.toFixed(2), 'e' + rider.energy.toFixed(2), rider.onWake ? 'VAGUE' : '-', 'crête' + crestLevel().toFixed(2), 'x' + rider.x.toFixed(0), 'z' + rider.z.toFixed(0),
          W ? ((P) => 'xb' + P.xb.toFixed(1) + ' lat' + P.lat.toFixed(1))(boatSpot(rider.x, rider.z)) : 'pas de bateau', S.points, '|', ...opponents.map(o => { const P = c && boatSpot(o.x, o.z); return o.state + (P ? ' ' + P.xb.toFixed(0) + '/' + P.lat.toFixed(0) : '') + ' ' + (o.fs ? o.fs.points : 0); })].join(' ')); }
    };
  }, O);
  const at = O.images || [];
  const shot = async (n) => { await page.evaluate(() => { botStep(); renderNow(); }); await page.screenshot({ path: `${prefix}${n}.png` }); };
  let done = {};
  for (let k = 0; k < 60 * 135; k++) {
    const r = await page.evaluate(({ at, done }) => {
      for (let i = 0; i < 600; i++) {
        if (game.screen !== 'course') return { end: true };
        const t = simTime - race.goTime;
        for (const a of at) if (!done[a]) {
          if (typeof a === 'number' ? t >= a : rider.trick && race.free.list.length + 1 >= +a.slice(3) && Math.abs(rider.trick.a) > 0.45) return { a };
        }
        botStep(); step(1);
      }
      return {};
    }, { at, done });
    if (r.a !== undefined) { done[r.a] = 1; await shot(r.a); }
    if (r.end) break;
  }
  const out = await page.evaluate(() => { const S = game.freeResult; return { points: S.points, figures: S.list.map(f => f.id + ' ' + f.points).join(', '), sauts: B.jumps, vague: +B.wave.toFixed(1), chutes: B.falls, enchainement: S.bestChain, place: S.place, classement: S.ranking.map(q => q.nom + ' ' + q.points).join(', '), record: save.freestyle, log: B.log }; });
  for (const l of out.log) console.log(l); delete out.log;
  console.log(JSON.stringify(out));
  if (prefix) { await page.evaluate(() => { step(40); renderNow(); }); await page.screenshot({ path: `${prefix}fin.png` }); }
  await browser.close();
})();
