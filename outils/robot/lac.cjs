// v2-21 : le lac vu par la caméra du jeu (au ponton) et de 5 vues fixes, puis une planche de 6 images (tout.png).
// Utilisation : node lac.cjs /chemin/ABSOLU/index.html /chemin/images [lacEssai]
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key = 'lacEssai'] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  await E((key) => { save.joueur.pseudo = 'Maël'; showScreen('choix'); game.meteoLibre = {}; game.lumiereLibre = {}; startRace(key, { rejouer: true }); step(40); }, key);
  const views = { sud: [60, 3, -40, 60, 30, 400], est: [-60, 2.6, 0, 600, 30, -200], ouest: [200, 2.6, 30, -400, 50, 100], nord: [80, 2.2, -10, 0, 10, 300], haut: [300, 120, -250, 0, 0, 150] };
  for (const [n, v] of Object.entries(views)) {
    await E((v) => { window.__doRender = true; camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld();
      water.position.set(v[0], 0, v[2]); renderReflection(); window.__render(scene, camera); window.__doRender = false; }, v);
    await page.screenshot({ path: `${out}/${n}.png` });
  }
  await E(() => { camInit = false; step(2); renderNow(); });
  await page.screenshot({ path: `${out}/depart.png` });
  await browser.close();
  require('child_process').execSync(`python3 -c "
from PIL import Image
fs=['depart','nord','sud','est','ouest','haut']
ims=[Image.open('${out}/'+f+'.png').resize((640,360)) for f in fs]
W=Image.new('RGB',(1280,1080))
for i,im in enumerate(ims): W.paste(im,((i%2)*640,(i//2)*360))
W.save('${out}/tout.png')"`);
})();
