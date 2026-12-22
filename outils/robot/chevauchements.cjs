// v2-24 : cherche les textes de l affichage qui se chevauchent pendant des courses jouées par le robot (transitions coupées). node chevauchements.cjs <html absolu> 1280 720 course1,port1
// v2-51 : un message qui s efface compte encore 0,3 s (fondu) ; MSG=1 : seulement les messages (sans les noms au-dessus des coureurs)
// node chevauche.cjs <html absolu> <largeur> <hauteur> <courses séparées par des virgules>
const { open } = require('./harness.cjs');
(async () => {
  const [file, W, H, keys] = process.argv.slice(2);
  const { browser, page } = await open(file, +W, +H, 1);
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
  if (process.env.MSG) await page.addStyleTag({ content: '#etiquettes { display: none !important; }' });
  await page.evaluate(() => {
    window.drive1 = () => {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      if (rider.state === 'vol' || rider.state === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
        const kmh = rider.speed * 3.6;
        if (rider.jumpY === 0 && race.obstacles.some(ob => !ob.under && Math.hypot(rider.x + Math.cos(rider.heading) * rider.speed * 0.25 - ob.x, rider.z + Math.sin(rider.heading) * rider.speed * 0.25 - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.4)) press('ControlLeft');
        if (simTime >= window.__next) { if (window.__burst > 0) { press('Space'); window.__burst--; window.__next = simTime + 0.3; } else if (kmh < CONFIG.glisse.vitesseMax - 2.2) window.__burst = 3; else window.__next = simTime + 0.5; }
      }
      step(1);
    };
    window.__seen = {};
    window.fades = () => { for (const id of ['astuce', 'vague', 'message']) if (document.getElementById(id).classList.contains('visible')) window.__seen[id] = simTime; };
    window.overlaps = () => {
      const els = [...document.querySelectorAll('.hud, #phrases, #tele, #etiquettes > *')].filter(e => e.id !== 'etiquettes' && !e.querySelector('.hud')).filter(e => {
        const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.3 && !(simTime - (window.__seen[e.id] ?? -9) < 0.3)) return false;
        let p = e.parentElement; while (p) { const c = getComputedStyle(p); if (c.display === 'none' || +c.opacity < 0.3) return false; p = p.parentElement; }
        const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && (e.textContent || '').trim();
      });
      const out = [];
      for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
        if (els[i].contains(els[j]) || els[j].contains(els[i])) continue;
        const a = els[i].getBoundingClientRect(), b = els[j].getBoundingClientRect();
        const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left), iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ix > 4 && iy > 4) out.push(`${els[i].id || els[i].className}「${els[i].textContent.trim().slice(0, 50)}」 × ${els[j].id || els[j].className}「${els[j].textContent.trim().slice(0, 50)}」`);
      }
      return out;
    };
  });
  for (const key of keys.split(',')) {
    const seen = new Map();
    const res = await page.evaluate(async (key) => {
      showScreen('accueil'); startRace(key); droneEnd(true); window.__next = 0; window.__burst = 0; step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
      const seen = {}; let f = 0;
      const t0 = simTime;
      const R = race; while (race && game.screen === 'course' && simTime - t0 < 200) {
        drive1(); fades(); f++;
        if (f % 5 === 0) for (const o of overlaps()) if (!seen[o]) seen[o] = +(simTime - race.goTime).toFixed(1);
      }
      return { seen, fin: R.finished, t: +(simTime - R.goTime).toFixed(1), screen: game.screen };
    }, key);
    console.log(`== ${key} ${W}x${H} fini=${res.fin} t=${res.t}`);
    for (const [o, t] of Object.entries(res.seen)) console.log(`  ${t} s : ${o}`);
  }
  await browser.close();
})();
