// node outils/robot/enreg-son.cjs <index.html abs> <sortie.wav> <json options>
// Joue une course EN TEMPS RÉEL (sans dessin), avec le son allumé, et enregistre ce que le jeu fait entendre.
// options : { key: 'port1', fall: 20 (s, chute forcée), apres: 5 (s après l'arrivée), catalogue: true (chaque bruit seul) }
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [file, out, ov] = process.argv.slice(2);
  const O = JSON.parse(ov || '{}');
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', e => console.log('PAGEERROR', e.message));
  page.on('console', m => { if (m.type() === 'error' || m.text().startsWith('#')) console.log('CONSOLE', m.text()); });
  await page.addInitScript(`window.__raf = []; window.requestAnimationFrame = (f) => { window.__raf.push(f); return 1; }; try { localStorage.clear(); } catch (e) {}`);
  await page.goto('file://' + file);
  await page.waitForFunction(() => typeof frame === 'function' && typeof renderer !== 'undefined' && renderer);
  const res = await page.evaluate(async (O) => {
    renderer.render = () => {};
    initAudio(); await audio.resume();
    const chunksL = [], chunksR = [];
    const sp = audio.createScriptProcessor(4096, 2, 2), z = audio.createGain(); z.gain.value = 0;
    snd.master.connect(sp); sp.connect(z).connect(audio.destination);
    let rec = true;
    sp.onaudioprocess = (e) => { if (!rec) return; chunksL.push(new Float32Array(e.inputBuffer.getChannelData(0))); chunksR.push(new Float32Array(e.inputBuffer.getChannelData(1))); };
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    let T = 1000; const t0 = performance.now();
    const stepTo = () => { const target = 1000 + (performance.now() - t0); while (T < target) { T += 1000 / 60; frame(T); } };
    const press = (code) => { keyboard.queue.push(code); keyboard.presses[code]++; };
    const log = [];
    for (const n of Object.keys(sons)) { const f = sons[n]; sons[n] = (...a) => { if (!['pas','floc'].includes(n) && race) log.push([+(simTime - race.goTime).toFixed(1), 'son ' + n]); return f(...a); }; }
    if (O.catalogue) {
      // Chaque bruit seul, 1,6 s d'écart (dans l'ordre de la liste).
      const L = O.catalogue;
      for (const [nom, fn] of L.map(n => [n, n])) {
        log.push([+(audio.currentTime).toFixed(2), nom]);
        const d = snd.sfx;
        ({ pas: () => { for (let k = 0; k < 4; k++) setTimeout(() => sons.pas(0.3), k * 230); },
           appel: () => sons.appel(0.35), claque: () => sons.claque(0.35),
           pompe: () => { for (let k = 0; k < 3; k++) setTimeout(() => sons.pompe(1), k * 350); },
           tape: () => { for (let k = 0; k < 4; k++) setTimeout(() => { sons.pompe(1); sons.tape(); }, k * 180); },
           rame: () => { for (let k = 0; k < 4; k++) setTimeout(() => sons.rame(), k * 450); },
           vague: () => sons.vague(), plouf: () => sons.plouf(),
           floc: () => { for (let k = 0; k < 6; k++) setTimeout(() => sons.floc(0.05 * (0.4 + 0.6 * Math.random())), k * 250); },
           mouette: () => sons.mouette(d), canard: () => sons.canard(d), cygne: () => sons.cygne(d), siffle: () => sons.siffle(d), grebe: () => { sons.grebe(d); setTimeout(() => sons.grebe(d), 900); }, plop: () => sons.plop(d) })[fn]();
        await sleep(1800);
      }
      rec = false;
    } else {
      showScreen('accueil'); await sleep(300);
      startRace(O.key); if (race.drone) droneEnd(true);
      // Attendre le signal, en temps réel
      while (simTime < race.goTime + 0.2) { stepTo(); await sleep(5); }
      press('Enter');
      let burst = 0, nextPump = 0, fell = false, endT = null, lastBoat = '';
      const vmax = CONFIG.glisse.vitesseMax;
      const tStart = simTime;
      while (true) {
        stepTo(); await sleep(4);
        const go = simTime - race.goTime;
        const bs = race.boat ? race.boat.slots.map(x => x ? 1 : 0).join('') : '';
        if (bs !== lastBoat) { log.push([+go.toFixed(1), 'bateaux ' + bs]); lastBoat = bs; }
        if (race.finished || race.lost) { if (endT === null) { endT = simTime; log.push([+go.toFixed(1), 'arrivée']); } if (simTime - endT > (O.apres ?? 4)) break; continue; }
        if (go > (O.max || 200)) break;
        keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
        const st = rider.state;
        if (O.fall && !fell && go > O.fall && st === 'vol') { fell = true; fall('test'); log.push([+go.toFixed(1), 'chute forcée']); }
        if (st === 'vol' || st === 'eauProfonde') {
          const Tg = guideTarget(race.tracker, rider.x, rider.z);
          const rel = wrapAngle(Math.atan2(Tg.z - rider.z, Tg.x - rider.x) - rider.heading);
          if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
        }
        if (st === 'eauProfonde' && simTime >= nextPump) { press('Space'); nextPump = simTime + 0.45; }
        if (st === 'vol') {
          const kmh = rider.speed * 3.6;
          if (burst > 0 && simTime >= nextPump) { press('Space'); burst--; nextPump = simTime + (burst > 0 ? 0.33 : 0.6); }
          else if (burst === 0 && simTime >= nextPump && kmh < vmax - 2.2 && !rider.onWave) burst = 3;
          if (rider.jumpY === 0 && rider.jumpCooldown <= 0) {
            const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading); let hit = false;
            for (let tt = 0; tt <= 0.35 && !hit; tt += 0.05) { const px = rider.x + fx * rider.speed * tt, pz = rider.z + fz * rider.speed * tt; for (const ob of race.obstacles) if (Math.hypot(px - ob.x, pz - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.35) { hit = true; break; } }
            if (hit) press('ControlLeft');
          }
        }
      }
      rec = false;
      log.push(['fin', race.finished ? +race.finishTime.toFixed(2) : 'perdu', 'chutes adv', opponents.map(o => o.falls || 0).join(',')]);
    }
    await sleep(200);
    const n = chunksL.reduce((a, c) => a + c.length, 0);
    const pcm = new Int16Array(n * 2); let i = 0;
    for (let c = 0; c < chunksL.length; c++) for (let k = 0; k < chunksL[c].length; k++) { pcm[i++] = Math.max(-1, Math.min(1, chunksL[c][k])) * 32767; pcm[i++] = Math.max(-1, Math.min(1, chunksR[c][k])) * 32767; }
    let bin = ''; const u8 = new Uint8Array(pcm.buffer);
    for (let k = 0; k < u8.length; k += 0x8000) bin += String.fromCharCode.apply(null, u8.subarray(k, k + 0x8000));
    return { rate: audio.sampleRate, b64: btoa(bin), log };
  }, O);
  const data = Buffer.from(res.b64, 'base64');
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(res.rate, 24); h.writeUInt32LE(res.rate * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(out, Buffer.concat([h, data]));
  for (const l of res.log) console.log(l.join(' '));
  console.log('durée', (data.length / 4 / res.rate).toFixed(1), 's');
  await browser.close();
})();
