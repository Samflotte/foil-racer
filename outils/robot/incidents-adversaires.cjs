// node incidents-adversaires.cjs <html> <graines> [js] : course 1 sans le joueur ; pour chaque adversaire : bouées ratées (b), chutes (c), temps
const { open } = require('./harness.cjs');
(async () => {
  const [file, seeds, js] = process.argv.slice(2);
  const { browser, page } = await open(file, 640, 360, 1);
  const out = await page.evaluate(({ seeds, js }) => {
    if (js) eval(js);
    const res = [];
    for (const seed of seeds.split(',').map(Number)) {
      showScreen('accueil');
      { let s = seed; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      startRace('course1'); CONFIG.course.vies = 99;
      const ev = opponents.map(() => ({ bloque: 0, chute: 0 })); const prev = opponents.map(o => o.state);
      for (let f = 0; f < 60 * 110; f++) { step(1); opponents.forEach((o, i) => { if (o.state !== prev[i]) { if (o.state === 'bloque') ev[i].bloque++; if (o.state === 'chute') ev[i].chute++; prev[i] = o.state; } }); }
      res.push(opponents.map((o, i) => o.def.nom.split(' ')[0] + ':' + ev[i].bloque + 'b' + ev[i].chute + 'c' + (o.finished ? Math.round(o.finishTime) : '-')).join(' '));
    }
    return res;
  }, { seeds, js });
  console.log(out.join('\n'));
  await browser.close();
})();
