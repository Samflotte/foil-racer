// node ecran-ailes.cjs <html> <dossier> : images de l'écran des ailes (les 2 ailes) et du choix de la course, au clavier
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  const shot = async (n) => { await page.evaluate(() => { step(90); renderNow(); }); await page.screenshot({ path: `${out}/${n}.png` }); };
  await page.evaluate(() => { save.joueur.pseudo = 'Maël'; save.debloque.course1 = true; showScreen('choix'); });
  await shot('choix');
  const info = await page.evaluate(() => { const r = rows.map(x => x.label); press('ArrowDown'); press('ArrowDown'); step(2); return { rows: r, sel: rows[game.row].label }; });
  await page.evaluate(() => { press('Enter'); step(2); });
  const st = await page.evaluate(() => ({ screen: game.screen, rows: rows.map(x => x.label), aile: wingKey }));
  await shot('ailes-' + st.aile);
  await page.evaluate(() => { press('ArrowRight'); step(2); });
  const st2 = await page.evaluate(() => wingKey);
  await shot('ailes-' + st2);
  await page.evaluate(() => { press('ArrowDown'); step(2); press('Enter'); step(5); });
  const st3 = await page.evaluate(() => ({ screen: game.screen, key: race && race.key, aile: wingKey, sc: showcase && showcase.visible, save: save.aile }));
  console.log(JSON.stringify({ info, st, st2, st3, errs }));
  await browser.close();
})();
