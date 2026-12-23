// v2-55a : node surf.cjs /chemin/ABSOLU/index.html [préfixe d'images] ['options JSON'] : un robot joue le mode Surf (rame, se lève,
// reste dans le tube) et photographie. Options : size 0 à 6 (null = au hasard), zig [haut, bas], level, brake 2 (cherche le tube), pump, shots [s], light, fast 1.
const { open } = require('./harness.cjs');
(async () => {
  const O = Object.assign({ size: 1, w: 960, h: 540, shots: [], max: 60, level: 'normal', tag: 'a', brake: 0, pump: 0, light: 'jour', seed: 1 }, JSON.parse(process.argv[4] || '{}'));
  const { browser, page } = await open(process.argv[2], O.w, O.h);
  await page.evaluate((O) => {
    save.joueur.pseudo = 'Robot'; game.mode = 'surf'; applyLevel(O.level); save.niveau = O.level; for (let i = 0; i < O.seed; i++) fxRand();
    game.lumiereLibre = { surfRecif: O.light }; window.__doRender = true; applyLight(O.light); window.__doRender = false;
    if (O.sansDauphin) CONFIG.surf.dauphins.partTube = 0;
    const ns = surfNewWave; if (O.size !== null) { const st = surfState; surfState = () => Object.assign(st(), { force: O.size }); }
    window.__doRender = !O.fast; startRace('surfRecif'); window.__doRender = false;
    window.log = []; window.last = ''; window.duo = 0;
    const cf = surfCrewFall; surfCrewFall = (o, ty) => { log.push([+race.surf.time.toFixed(1), '   ' + o.def.nom, 'tombe', ty, 'à ' + Math.hypot(o.x - rider.x, o.z - rider.z).toFixed(1) + ' m, sec', surfSea.section(o.sf.q).q.toFixed(1), 'jump', !!o.sf.jump]); cf(o, ty); };   // v2-63
    window.bot = () => {
      const S = race && race.surf; if (!S) return;
      const H = keyboard.held; H.clear();
      if (S.step === 'rame' && !O.lazy && S.time - S.armTime > (O.rythme || 0.32) && S.X * surfSea.Z < (O.des || 16)) press(S.arm === 1 ? 'ArrowRight' : 'ArrowLeft');
      if (S.step === 'pris' && S.stepTime > (O.react || 0.5)) press('Enter');
      if (S.step === 'surf') {
        if (O.brake && S.debout > (O.bd || 0) && S.sec > O.brake) H.add('ArrowUp');
        if (O.hold) for (const [c, a, b] of O.hold) if (S.debout > a && S.debout < b) H.add(c);
        if (O.brake && S.sec < O.brake - 4 && S.time - S.pumpTime > 0.35) press('Space');
        // v2-57 : figures à la suite. tricks : flèches ('' = saut seul) ; every : s entre deux ; up : s à monter avant le saut ; late : s de retard en l'air
        if (O.tricks && S.debout > (O.from || 2)) {
          const B = window.tk = window.tk || { k: 0, at: 0 };
          if (rider.jumpY > 0) { const a = O.tricks[B.k % O.tricks.length]; if (a && !B.done && S.time - B.t0 > (O.late || 0.05)) { press(a); B.done = true; } if (a && B.done && (!rider.trick || Math.abs(rider.trick.a) < (O.lache || 0.94))) H.add(a); }   // v2-65 : flèche gardée jusqu'à « lache » tours
          else if (B.air) { B.air = false; B.k++; B.at = S.time + (O.every || 1.2); }
          else if (S.time > B.at && S.sec > (O.near || 4.2)) { if (S.time < B.at + (O.up || 0)) H.add('ArrowRight'); else { press('ControlLeft'); step(1); if (rider.jumpY > 0) { B.air = true; B.done = false; B.t0 = S.time; } else { B.at = S.time + 0.5; B.down = S.time + 0.3; press('Space'); } } }
          if (S.time < B.down) { H.delete('ArrowRight'); H.add('ArrowLeft'); }
        }
        if (O.zig) { if (S.X > O.zig[1]) S.robotUp = 1; if (S.X < O.zig[0] || S.elan < -4 * S.wave.fast) S.robotUp = 0; H.add(S.robotUp ? 'ArrowRight' : 'ArrowLeft'); }   // v2-66 : [en haut, en bas] : il monte et descend sans arrêt
        if (O.pump && S.time - S.pumpTime > O.pump) press('Space');
      }
      const key = S.n + S.step; if (key !== last) { last = key; log.push([+S.time.toFixed(1), S.step, S.wave.forme.nom, 'X' + S.X.toFixed(1), 'q' + S.q.toFixed(1), 'sec' + S.sec.toFixed(1), S.points, S.step === 'chute' ? hud.message.textContent : '']); }
    };
  }, O);
  let t = 0; const shots = O.shots.slice();
  while (t < O.max) {
    const next = shots.length ? shots[0] : O.max;
    const n = Math.max(1, Math.round((next - t) * 60));
    const tr = await page.evaluate(([n, tr]) => { const out = []; for (let i = 0; i < n; i++) { bot(); step(1); const S = race && race.surf; if (S && tr && i % tr === 0) out.push([S.time.toFixed(1), S.step, 'X', S.X.toFixed(2), 'q', S.q.toFixed(1), 'sec', S.sec.toFixed(1), 's', (S.step === 'rame' ? S.v : S.s).toFixed(2), 'base', (S.base || 0).toFixed(1), 'elan', (S.elan || 0).toFixed(1), 'th', S.th.toFixed(2), 'y', rider.waterY.toFixed(2), 'tube', S.inTube.toFixed(1)].join(' ')); if (!S) break; } return out; }, [n, O.trace || 0]);
    tr.forEach(l => console.log(l)); t = next;
    if (shots.length) {
      shots.shift();
      const d = await page.evaluate(() => { renderNow(); window.__doRender = true; renderReflection(); renderer.render(scene, camera); window.__doRender = false; return 1; });
      await page.screenshot({ path: `${process.argv[3] || '/tmp/surf'}_${next}.jpg`, type: 'jpeg', quality: 88 });
    }
  }
  console.log((await page.evaluate(() => { const S = race && race.surf || game.freeResult; return log.map(l => l.join(' ')).join('\n') + '\nfigures ' + (S ? S.list.map(l => l.id + ' ' + l.points).join(', ') : '') + '\npoints ' + (S && S.points) + ' ' + game.screen + ' ' + (S && S.ranking ? S.ranking.map(q => q.nom + ' ' + q.points).join(', ') : ''); })));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
