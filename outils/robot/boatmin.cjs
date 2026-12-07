const { open } = require('./harness.cjs');
(async () => {
  const { browser, page } = await open(process.argv[2], 640, 360, 1);
  await page.evaluate((k) => { window.__K2 = k; }, process.argv[3] || 'course1');
  const out = await page.evaluate((seeds) => {
    const res = [];
    const orig = updateOneBoat;
    updateOneBoat = function (i, c, dt) { orig(i, c, dt); const b = boats[i].group.position;
      for (const r of [rider, ...opponents]) { if (r.state !== 'vol') continue; const d = Math.hypot(r.x - b.x, r.z - b.z); if (d < window.__min[0]) window.__min = [+d.toFixed(1), +(simTime - race.goTime).toFixed(1), r === rider ? 'toi' : r.def.nom]; } };
    for (const seed of seeds) {
      window.__min = [1e9];
      { let s = seed; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      showScreen('accueil'); startRace(window.__K2 || 'course1'); step(Math.ceil((race.goTime - simTime) * 60) + 2); press('Enter');
      // le joueur reste au ponton : on regarde les adversaires seulement
      step(60 * 40);
      res.push([seed, window.__min]);
    }
    return res;
  }, [771,772,773,774,775,776,777,778,779,780]);
  console.log(JSON.stringify(out)); await browser.close();
})();
