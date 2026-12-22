// v2-55a : node surf.cjs /chemin/ABSOLU/index.html [préfixe d'images] ['options JSON'] : un robot joue le mode Surf (rame, se lève,
// reste dans le tube) et photographie. Options : size 0 à 3 (null = au hasard), level, brake 2 (cherche le tube), pump, shots [s], light, fast 1.
const { open } = require('./harness.cjs');
(async () => {
  const O = Object.assign({ size: 1, w: 960, h: 540, shots: [], max: 60, level: 'normal', tag: 'a', brake: 0, pump: 0, light: 'jour', seed: 1 }, JSON.parse(process.argv[4] || '{}'));
  const { browser, page } = await open(process.argv[2], O.w, O.h);
  await page.evaluate((O) => {
    save.joueur.pseudo = 'Robot'; game.mode = 'surf'; applyLevel(O.level); save.niveau = O.level; for (let i = 0; i < O.seed; i++) fxRand();
    game.lumiereLibre = { surfRecif: O.light }; window.__doRender = true; applyLight(O.light); window.__doRender = false;
    const ns = surfNewWave; if (O.size !== null) { const st = surfState; surfState = () => Object.assign(st(), { force: O.size }); }
    window.__doRender = !O.fast; startRace('surfRecif'); window.__doRender = false;
    window.log = []; window.last = '';
    window.bot = () => {
      const S = race && race.surf; if (!S) return;
      const H = keyboard.held; H.clear();
      if (S.step === 'rame' && !O.lazy && S.time - S.armTime > (O.rythme || 0.32) && S.X * surfSea.Z < (O.des || 16)) press(S.arm === 1 ? 'ArrowRight' : 'ArrowLeft');
      if (S.step === 'pris' && S.stepTime > (O.react || 0.5)) press('Enter');
      if (S.step === 'surf') {
        if (O.brake && S.debout > (O.bd || 0) && S.sec > O.brake) H.add('ArrowUp');
        if (O.hold) for (const [c, a, b] of O.hold) if (S.debout > a && S.debout < b) H.add(c);
        if (O.brake && S.sec < O.brake - 4 && S.time - S.pumpTime > 0.35) press('Space');
        if (O.pump && S.time - S.pumpTime > O.pump) press('Space');
      }
      const key = S.n + S.step; if (key !== last) { last = key; log.push([+S.time.toFixed(1), S.step, S.wave.forme.nom, 'X' + S.X.toFixed(1), 'q' + S.q.toFixed(1), 'sec' + S.sec.toFixed(1), S.points, S.step === 'chute' ? hud.message.textContent : '']); }
    };
  }, O);
  let t = 0; const shots = O.shots.slice();
  while (t < O.max) {
    const next = shots.length ? shots[0] : O.max;
    const n = Math.max(1, Math.round((next - t) * 60));
    const tr = await page.evaluate(([n, tr]) => { const out = []; for (let i = 0; i < n; i++) { bot(); step(1); const S = race && race.surf; if (S && tr && i % tr === 0) out.push([S.time.toFixed(1), S.step, 'X', S.X.toFixed(2), 'q', S.q.toFixed(1), 'sec', S.sec.toFixed(1), 's', (S.step === 'rame' ? S.v : S.s).toFixed(2), 'th', S.th.toFixed(2), 'y', rider.waterY.toFixed(2), 'tube', S.inTube.toFixed(1)].join(' ')); if (!S) break; } return out; }, [n, O.trace || 0]);
    tr.forEach(l => console.log(l)); t = next;
    if (shots.length) {
      shots.shift();
      const d = await page.evaluate(() => { renderNow(); window.__doRender = true; renderReflection(); renderer.render(scene, camera); window.__doRender = false; return 1; });
      await page.screenshot({ path: `${process.argv[3] || '/tmp/surf'}_${next}.jpg`, type: 'jpeg', quality: 88 });
    }
  }
  console.log((await page.evaluate(() => { const S = race && race.surf || game.freeResult; return log.map(l => l.join(' ')).join('\n') + '\npoints ' + (S && S.points) + ' ' + game.screen; })));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
