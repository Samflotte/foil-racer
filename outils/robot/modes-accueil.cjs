// v2-55b : node modes-accueil.cjs /chemin/ABSOLU/index.html largeur hauteur /chemin/prefixe : les trois modes au clavier et au clic, avec photos.
const { open } = require('./harness.cjs');
(async () => { const [f, W, H, tag] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5]];
 const { browser, page } = await open(f, W, H);
 const errs = []; page.on('pageerror', e => errs.push(e.message));
 const st = () => page.evaluate(() => ({ s: game.screen, mode: modeChosen(), row: rows[game.row] && (rows[game.row].label), h: (ecranCarte.querySelector('h2') || {}).textContent }));
 const key = k => page.evaluate(k => menuKey(k), k);
 await page.evaluate(() => { save.joueur.pseudo = 'Robot'; window.__doRender = true; showScreen('accueil'); step(5); });
 await page.waitForTimeout(300); await page.screenshot({ path: `${tag}-acc.jpg`, type: 'jpeg', quality: 88 });
 const log = [await st()];
 for (const k of ['ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Enter']) { await key(k); log.push([k, await st()]); }
 for (const k of ['ArrowUp', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'Escape']) { await key(k); log.push([k, await st()]); }
 for (const m of ['surf', 'course', 'freestyle']) {
  await page.evaluate(() => showScreen('accueil')); await page.click(`.bouton-peint.mode >> nth=${['surf','course','freestyle'].indexOf(m)}`); log.push(['clic ' + m, await st()]);
  await page.waitForTimeout(150); await page.screenshot({ path: `${tag}-${m}.jpg`, type: 'jpeg', quality: 85 }); }
 await page.click('em[data-mode=surf]'); log.push(['clic onglet surf', await st()]);
 await page.evaluate(() => { save.joueur.pseudo = ''; showScreen('accueil'); }); await page.click('.bouton-peint.mode >> nth=2'); log.push(['sans pseudo', await st()]);
 console.log(log.map(x => JSON.stringify(x)).join('\n')); console.log('erreurs', errs); await browser.close(); })().catch(e => { console.error(e); process.exit(1); });
