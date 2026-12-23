// v2-64 : prend-on la vague selon la façon de tenir les flèches ? node surf-rame.cjs /chemin/ABSOLU/index.html normal
const { open } = require('./harness.cjs');
(async () => { const { browser, page } = await open(process.argv[2], 640, 360);
  console.log(process.argv[3], await page.evaluate((level) => {
    save.joueur.pseudo = 'R'; game.mode = 'surf'; applyLevel(level); save.niveau = level; const st = surfState, out = [];
    const cas = { 'gardée dès le début': S => { keyboard.held.add('ArrowLeft'); }, 'gardée quand la vague est là': S => { if (S.X * surfSea.Z < 16) keyboard.held.add('ArrowRight'); }, 'rien': () => {},
      'changée toutes les 1 s': S => { const g = Math.floor(S.time) % 2 ? 'ArrowLeft' : 'ArrowRight'; if (!keyboard.held.has(g)) { keyboard.held.clear(); keyboard.held.add(g); press(g); } } };
    for (const [nom, f] of Object.entries(cas)) { const r = [];
      for (const size of [0, 1, 2, 3]) for (const seed of [1, 2]) { surfState = () => Object.assign(st(), { force: size }); keyboard.held.clear(); startRace('surfRecif'); const S = race.surf; let ok = 0, n = 0, vmin = 9;
        for (let i = 0; i < 60 * 25 && S.n === 1 && !ok; i++) { f(S); if (S.step === 'pris') ok = S.time; step(1); n = S.stroked || 0; vmin = Math.min(vmin, rider.speed); }
        r.push((ok ? ok.toFixed(1) + 's/' + n : 'raté') + (vmin < 0 ? ' NEG' : '')); endRace(); }
      out.push(nom + ' : ' + r.join(' | ')); }
    keyboard.held.clear(); return '\n' + out.join('\n'); }, process.argv[3]));
  await browser.close(); })().catch(e => { console.error(e); process.exit(1); });
