// v2-21c : écran « Course libre » sur une course du lac, fermée puis ouverte.
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  for (const [k, lac, d2] of [['lac1', false, false], ['lac1', true, false], ['lac2', true, false], ['lac3', true, true]]) {
    await page.evaluate(([k, lac, d2]) => { save.joueur.pseudo = save.joueur.pseudo || 'Maël'; save.debloque.course1 = true; save.carriere.lac = lac; save.debloque.lac2 = d2; save.debloque.lac3 = d2; game.courseChoisie = k; showScreen('choix'); window.renderNow(); }, [k, lac, d2]);
    await page.screenshot({ path: `${out}-${k}-${lac ? 'ouvert' : 'ferme'}${d2 ? '2' : ''}.png` });
  }
  await browser.close();
})();
