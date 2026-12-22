// Banc d'essai de la carte graphique (v2-21e ; v2-25a : essais pour monter la qualité). Ajouté SEULEMENT dans le fichier de test (index-test-lac-ouvert.html)
// par outils/fichier-test.mjs ; le jeu livré à Maël ne le contient pas.
// Touche B (à l'écran d'accueil) : le jeu vole tout seul au lagon, au lac puis au port (v2-22a), regarde dans 4 directions, et mesure combien de
// millisecondes la carte graphique met pour chaque image, avec et sans chaque morceau du décor. Ensuite un tableau s'affiche :
// il dit quel morceau coûte le plus. Durée ≈ 1 à 2 minutes. F5 pour revenir au jeu.
(() => {
  const POS = { course1: [100, 10], lac1: [90, -60], port1: [40, -100] };   // v2-22a : + le port              // un point au milieu de chaque parcours (m)
  const CAPS = [0, 1.57, 3.14, 4.71];                               // 4 directions (rad)
  const CHAUFFE = 30, MESURE = 40;                                  // images de mise en route, puis images mesurées
  // Variantes : ce qu'on retire pour voir combien ça coûte. « do » retire, « undo » remet.
  const lac = () => decor.lac, terrain = () => decor.lac.children[0], sapins = () => decor.lac.children[1];
  let rr = null, mat = null, simple = null;
  const VAR = {
    base:        { nom: 'Tout (normal)', do() {}, undo() {} },
    sansReflet:  { nom: 'Sans le reflet', do() { rr = window.renderReflection; window.renderReflection = () => {}; }, undo() { window.renderReflection = rr; } },
    sansEau:     { nom: "Sans l'eau", do() { water.visible = false; }, undo() { water.visible = true; } },
    montSimple:  { nom: 'Montagnes sans dessin fin', do() { mat = terrain().material; simple = simple || new THREE.MeshLambertMaterial({ color: 0x0a1a08 }); terrain().material = simple; }, undo() { terrain().material = mat; } },
    sansSapins:  { nom: 'Sans les sapins', do() { sapins().visible = false; }, undo() { sapins().visible = true; } },
    sansMont:    { nom: 'Sans montagnes ni village', do() { lac().visible = false; }, undo() { lac().visible = true; } },
    sansVille:   { nom: 'Sans ville, montagnes ni jet d\'eau', do() { decor.port.visible = false; }, undo() { decor.port.visible = true; } },   // v2-22a
    eauLegere:   { nom: 'Eau sans coraux ni poissons', do() { const d = water.material.defines; this.k = [d.FISH_COUNT, d.CORAIL_V2]; d.FISH_COUNT = 0; d.CORAIL_V2 = 0; water.material.needsUpdate = true; },
                   undo() { const d = water.material.defines; [d.FISH_COUNT, d.CORAIL_V2] = this.k; water.material.needsUpdate = true; } },
    // v2-21g : morceaux de l'eau (réglages « defines » du dessin de l'eau ; le jeu normal n'en change aucun)
    poissons3:   { nom: 'Poissons : 3 bancs sans ombre', do() { def({ FISH_USE: 3, FISH_SHADOW: 0 }); }, undo() { undef(); } },
    sansPoissons:{ nom: 'Sans poissons (coraux gardés)', do() { def({ FISH_USE: 0 }); }, undo() { undef(); } },
    corauxSimples:{ nom: 'Coraux simples (poissons gardés)', do() { def({ CORAIL_V2: 0 }); }, undo() { undef(); } },
    sansCaustiques:{ nom: 'Sans reflets du soleil au fond', do() { def({ CAUSTICS: 0 }); }, undo() { undef(); } },
    fondSimple:  { nom: 'Fond calculé une fois (pas deux)', do() { def({ FLOOR2: 0 }); }, undo() { undef(); } },
    finesse75:   { nom: 'Image à 75 %', do() { autoRes.scale = 0.75; autoRes.apply(); }, undo() { autoRes.scale = 1; autoRes.apply(); } },
    finesse85:   { nom: 'Image à 85 % (comme la finesse auto)', do() { autoRes.scale = 0.85; autoRes.apply(); }, undo() { autoRes.scale = 1; autoRes.apply(); } },
    // v2-25a (Sam, 10.12.2026 : « monter la qualité de l'image », marge ≈ 1,5 ms) : ce qu'on AJOUTE, pris dans la qualité « Ultra ».
    detail3:     { nom: '+ Rides fines sur l\'eau (3 couches au lieu de 2)', do() { def({ DETAIL_LAYERS: 3 }); }, undo() { undef(); } },
    caustFines:  { nom: '+ Reflets du soleil au fond plus fins', do() { def({ CAUSTICS_HQ: 1 }); }, undo() { undef(); } },
    refletNet:   { nom: '+ Reflet du décor plus net (70 % au lieu de 40 %)', do() { this.q = quality; quality = Object.assign({}, quality, { refletDecor: 0.7 }); }, undo() { quality = this.q; } },
    refletCour:  { nom: '+ Les coureurs se reflètent dans l\'eau', do() { this.q = quality; quality = Object.assign({}, quality, { refletCoureurs: true }); applyReflectionQuality(); },
                   undo() { quality = this.q; applyReflectionQuality(); } },
    eauFine:     { nom: '+ Vagues plus rondes (surface de l\'eau plus fine)', do() { this.g = water.geometry; water.geometry = makeWaterGeometry(CONFIG.niveaux.ultra.anneauxEau, CONFIG.niveaux.ultra.rayonsEau); },
                   undo() { water.geometry.dispose(); water.geometry = this.g; } },
    // v2-44a (Sam, 15.12.2026 : « plus belle image sur PC ») : ce que gagne la v2-44a (même image, moins de travail) et ce qu'on pourrait encore gagner.
    avantAniso:  { nom: 'Comme avant : rides lues 16 fois au loin (au lieu de 8)', do() { aniso(renderer.capabilities.getMaxAnisotropy()); }, undo() { aniso(quality.anisoEau); } },
    avantOrdre:  { nom: "Comme avant : l'eau dessinée avant le décor", do() { water.renderOrder = 0; }, undo() { water.renderOrder = 1; } },
    avant:       { nom: 'Comme avant (les 2 ensemble = v2-43c)', do() { VAR.avantAniso.do(); VAR.avantOrdre.do(); }, undo() { VAR.avantAniso.undo(); VAR.avantOrdre.undo(); } },
    fondAvant:   { nom: 'Comme avant la v2-44b : fond du lagon recalculé à chaque image', do() { def({ FLOOR_TEX: 0 }); }, undo() { undef(); } },
    fondGratuit: { nom: 'Fond du lagon sans calcul (gain maximum possible)', do() { def({ FLOOR_FAST: 1 }); }, undo() { undef(); } },
    ultra:       { nom: '+ Les 5 ensemble (comme « Ultra »)', do() { def({ DETAIL_LAYERS: 3, CAUSTICS_HQ: 1 }); VAR.refletNet.do(); quality.refletCoureurs = true; applyReflectionQuality(); VAR.eauFine.do(); },
                   undo() { VAR.eauFine.undo(); VAR.refletNet.undo(); applyReflectionQuality(); undef(); } },
  };
  // v2-21g : 2e banc. Le 1er (v2-21e, photo de Sam du 09.12) a montré que l'eau coûte presque tout (lagon 13,6 ms sur 17,5,
  // lac 9,1 sur 13,9) et que coraux + poissons coûtent 3,8 ms au lagon. Celui-ci découpe l'eau en morceaux.
  // v2-21g : les poissons sont déjà à 3 bancs sans ombre dans le jeu.
  // v2-25a : 3e banc, pour monter la qualité : combien coûte chaque morceau de « Ultra » ajouté à « Beau », dans les 3 lieux.
  // (bancs précédents : v2-21e et v2-21g, ce qu'on retirait ; leurs essais restent dans VAR.)
  // v2-44a : 4e banc. « avant » dit ce que gagne la v2-44a ; « fondGratuit » dit si préparer le fond du lagon vaut la peine (lagon seulement) ;
  // detail3 et eauFine disent ce que coûtent les 2 embellissements prévus (v2-44b), avec le nouveau réglage.
  // (bancs précédents : v2-21e, v2-21g, v2-25a ; leurs essais restent dans VAR.)
  // v2-44b : 5e banc. Photo de Sam du 16.12 (v2-44a, 1920 × 1200) : lagon 14,3 ms (avant 17,4), lac 11,3, port 11,3 ; fond du lagon sans
  // calcul − 1,6 ; rides fines + 0,4 / + 0,9 / + 0,7 ; vagues plus rondes + 2,1 / + 1,7 / + 1,4. Ici : ce que gagne le fond préparé (lagon)
  // et ce que coûtent encore les rides fines.
  const PLUS = ['base', 'detail3'];
  const PLAN = [['course1', [...PLUS, 'fondAvant']], ['lac1', PLUS], ['port1', PLUS]];
  function aniso(a) { for (const t of [water.material.uniforms.uDetail.value, water.material.uniforms.uCaustics.value]) { t.anisotropy = a; t.needsUpdate = true; } }
  // Change des réglages du dessin de l'eau, puis les remet (Three.js prépare un nouveau programme la 1re fois : la mise en route l'absorbe).
  let saved = null;
  function def(o) { const d = water.material.defines; saved = {}; for (const k in o) { saved[k] = d[k]; d[k] = o[k]; } water.material.needsUpdate = true; }
  function undef() { const d = water.material.defines; Object.assign(d, saved); water.material.needsUpdate = true; }

  let banc = null;
  const gl = () => renderer.getContext();
  const ext = () => gpuTimer.ext;

  function prepare(course) {
    save.joueur.pseudo = save.joueur.pseudo || 'Maël';
    game.meteoLibre = {}; game.lumiereLibre = {};
    startRace(course, { rejouer: true });
    if (race.drone) droneEnd(true);
    for (let i = 0; i < 600 && simTime < race.goTime + 0.2; i++) update(1 / 60);
    keyboard.queue.push('Enter'); keyboard.presses.Enter = (keyboard.presses.Enter || 0) + 1; handleKeys();
    for (let i = 0; i < 120; i++) update(1 / 60);
  }
  function hold(course, cap) {
    const [x, z] = POS[course];
    rider.x = x; rider.z = z; rider.heading = cap; rider.speed = 6; rider.state = 'vol'; rider.turn = 0;
    update(1 / 60);
    rider.x = x; rider.z = z; rider.heading = cap; rider.speed = 6; rider.state = 'vol';
  }

  function bancFrame(now) {
    requestAnimationFrame(frame);
    const b = banc, step = b.steps[b.i];
    if (!step) return finish();
    if (b.n === 0) {
      if (step.course !== b.course) { prepare(step.course); b.course = step.course; }
      VAR[step.v].do();
    }
    hold(step.course, step.cap);
    updateFarDetails();
    let q = null;
    if (ext() && b.n >= CHAUFFE) { q = gl().createQuery(); gl().beginQuery(ext().TIME_ELAPSED_EXT, q); }
    const t0 = performance.now();
    renderReflection();
    renderer.render(scene, camera);
    if (q) { gl().endQuery(ext().TIME_ELAPSED_EXT); b.queries.push({ q, key: step.key }); }
    else if (!ext() && b.n >= CHAUFFE) {   // pas de minuteur de la carte graphique (rendu logiciel) : temps total, à titre indicatif
      const px = new Uint8Array(4); gl().readPixels(0, 0, 1, 1, gl().RGBA, gl().UNSIGNED_BYTE, px);
      add(step.key, performance.now() - t0);
    }
    poll();
    b.n++;
    if (b.n >= CHAUFFE + MESURE) { VAR[step.v].undo(); b.n = 0; b.i++; }
    show();
  }
  function add(key, ms) { const r = banc.res[key] = banc.res[key] || []; r.push(ms); }
  function poll() {
    const g = gl();
    if (!ext()) return;
    const disjoint = g.getParameter(ext().GPU_DISJOINT_EXT);
    while (banc.queries.length && g.getQueryParameter(banc.queries[0].q, g.QUERY_RESULT_AVAILABLE)) {
      const { q, key } = banc.queries.shift();
      if (!disjoint) add(key, g.getQueryParameter(q, g.QUERY_RESULT) / 1e6);
      g.deleteQuery(q);
    }
  }
  function avg(a) { if (!a || !a.length) return null; const s = [...a].sort((x, y) => x - y); const m = s.slice(Math.floor(s.length * 0.1), Math.ceil(s.length * 0.9)); return m.reduce((x, y) => x + y, 0) / m.length; }
  function summary() {
    const out = [];
    for (const [course, vars] of PLAN) for (const v of vars) {
      const per = CAPS.map(c => avg(banc.res[course + '|' + v + '|' + c]));
      const ok = per.filter(x => x !== null);
      out.push({ course, v, moy: ok.length ? ok.reduce((x, y) => x + y, 0) / ok.length : null, max: ok.length ? Math.max(...ok) : null, per });
    }
    return out;
  }
  function show(final) {
    const b = banc, total = b.steps.length;
    let html = `<h2>Banc d'essai de la carte graphique</h2><div>${final ? 'Terminé.' : `En cours… ${b.i + 1} / ${total} — ne touche à rien.`}</div>`;
    html += `<div>Image calculée : ${renderer.domElement.width} × ${renderer.domElement.height} · ${ext() ? 'minuteur de la carte graphique' : 'pas de minuteur (rendu logiciel : temps total)'}</div>`;
    if (final || b.i % 6 === 0) {
      const s = summary();
      html += '<table><tr><th>Lieu</th><th>Essai</th><th>Moyenne</th><th>Pire direction</th><th>4 directions</th></tr>';
      for (const r of s) {
        const base = s.find(x => x.course === r.course && x.v === 'base');
        const d = r.v !== 'base' && base && base.moy && r.moy ? r.moy - base.moy : null;   // v2-25a : + quand ça coûte, − quand ça gagne
        const gain = d === null ? '' : ` (${d >= 0 ? '+' : '−'} ${Math.abs(d).toFixed(1)})`;
        html += `<tr><td>${r.course === 'lac1' ? 'Lac' : r.course === 'port1' ? 'Port' : 'Lagon'}</td><td>${VAR[r.v].nom}</td><td><b>${r.moy === null ? '…' : r.moy.toFixed(1) + ' ms'}</b>${gain}</td><td>${r.max === null ? '…' : r.max.toFixed(1) + ' ms'}</td><td>${r.per.map(x => x === null ? '…' : x.toFixed(1)).join(' · ')}</td></tr>`;
      }
      html += '</table>';
    }
    if (final) html += '<div>Prends une photo de ce tableau et envoie-la. F5 pour revenir au jeu.</div>';
    b.box.innerHTML = html;
  }
  function finish() {
    if (banc.done) return;
    poll();
    if (ext() && banc.queries.length && banc.wait++ < 30) return;   // les dernières mesures arrivent un peu après
    banc.done = true;
    show(true);
    frame = banc.orig;
  }
  function start() {
    if (banc || typeof frame !== 'function' || !renderer) return;
    CONFIG.resolutionAuto.actif = false;
    autoRes.scale = 1; autoRes.apply();
    const steps = [];
    for (const [course, vars] of PLAN) for (const cap of CAPS) for (const v of vars) steps.push({ course, cap, v, key: course + '|' + v + '|' + cap });
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:20px;top:20px;z-index:99;background:rgba(10,20,30,.92);color:#fff;font:15px system-ui;padding:14px 18px;border-radius:12px;max-width:95vw';
    const st = document.createElement('style');
    st.textContent = '#bancgpu table{border-collapse:collapse;margin-top:10px}#bancgpu td,#bancgpu th{padding:4px 12px;border-bottom:1px solid #456;text-align:left}#bancgpu h2{margin:0 0 6px}';
    box.id = 'bancgpu';
    document.head.appendChild(st); document.body.appendChild(box);
    banc = { steps, i: 0, n: 0, res: {}, queries: [], box, orig: frame, course: null, wait: 0, done: false };
    frame = bancFrame;
  }
  window.addEventListener('keydown', e => { if (e.code === 'KeyB' && !banc && game.screen === 'accueil') { e.preventDefault(); start(); } }, true);
  window.__bancGpu = { start, summary: () => banc && summary(), done: () => banc && banc.done };
})();
