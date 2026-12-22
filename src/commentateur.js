/* ---------- v2-57 : le commentateur, avec les voix de Sam et Maël (réglages : CONFIG.commentateur) ----------
   Ce fichier est rangé dans le jeu par outils/assembler.mjs (repère %%COMMENTATEUR%% de src/jeu.html).
   Il regarde la course et parle : il ne change AUCUNE règle du jeu et n'utilise pas le hasard de la course (Math.random).
   Il se tait en freestyle, en surf, dans la démo et pendant la pause.
   Les voix (VOICES) sont fabriquées par outils/voix/decouper.py. Sans voix, le commentateur et son réglage n'existent pas. */
const VOICES = /*%%VOIX%%*/ null;   // { "1": { d: durée en s, m: son mp3 en base64 }, … , "D1": … }

// Quand dire chaque phrase. Les textes sont dans le document « phrases du commentateur » ; 1 à 26 : Sam, 27 à 53 : Maël, D : à deux.
const COMMENTS = {
  avant: ['1', '27', 'D1'],                // pendant la vue de drone
  avantCourse: ['2'],                      // pareil, seulement avec des adversaires
  depart: ['3', '28'],
  fauxDepart: ['4', '29'],
  double: ['5', '30'],                     // tu doubles
  estDouble: ['31'],                       // on te double
  tete: ['6', '32'],                       // tu passes 1er
  dernier: ['7', '33'],                    // tu passes dernier
  adversaireChute: ['8'],
  vague: ['9'],
  derniereBouee: ['10'],
  jambes: ['34'],                          // jambes lourdes
  saute: ['35'],                           // obstacle passé en sautant
  chute: ['11', '12', '13', '14', '15', '36', '37', '38', '39', '40', 'D2', 'D3'],   // n'importe quelle chute
  tropLent: ['16'], tropHaut: ['17'], choc: ['18', '41'],                            // la cause de la chute
  tortue: ['42'], canard: ['43'], cygne: ['44'], noix: ['45'],                       // l'obstacle touché
  derniereVie: ['19', 'D4'],
  boueeRatee: ['20', '46', '47'],
  record: ['25', '52'],
  place1: ['21', '48', 'D5'], place2: ['22', '49'], place3: ['22', '49'], place4: ['23', '50'], place5: ['24', '51'],
  perdu: ['26', '53'],
};

const comment = {
  t: 0,                    // s de jeu écoulées, pauses non comptées
  until: -99,              // fin de la phrase en cours
  race: null, w: null,     // course regardée, et ce qu'on en a vu à l'image d'avant
  next: null,              // phrase prête, à dire à l'instant next.at
  heard: {},               // combien de fois chaque phrase a été dite
  said: new Set(),         // phrases déjà dites dans cette course
  source: null, token: 0,
  log: [],                 // pour les essais : [instant, phrase, moment]
  rand: mulberry32(Date.now() >>> 0),   // son hasard à lui : pas la même suite à chaque ouverture du jeu
};
const commentOn = () => !!VOICES && CONFIG.commentateur.actif;

function commentStop() {
  comment.token++; comment.next = null; comment.until = Math.min(comment.until, comment.t);
  if (comment.source) {
    const { src, gain } = comment.source, t = audio.currentTime;
    gain.gain.setTargetAtTime(0, t, 0.03); src.stop(t + 0.15);   // en douceur, sans « clac »
    comment.source = null;
  }
}
// La phrase la moins entendue de ces moments. À égalité, le moment le plus précis (le premier de la liste) gagne.
function commentPick(moments, kind) {
  let best = null;
  moments.forEach((m, order) => {
    for (const id of COMMENTS[m] || []) {
      if (!VOICES[id] || (kind === 'vol' && comment.said.has(id))) continue;   // en vol : jamais deux fois la même dans une course
      const c = { id, m, n: comment.heard[id] || 0, order, r: comment.rand() };
      if (!best || c.n < best.n || (c.n === best.n && (c.order < best.order || (c.order === best.order && c.r < best.r)))) best = c;
    }
  });
  return best;
}
// kind : 'calme' (10 s de silence avant), 'vol' (en pleine glisse : plus rare, pour garder la place aux chutes) ou 'fin' (arrivée : toujours dite, coupe la phrase en cours).
function commentSay(moments, kind = 'calme', delay = 0) {
  const C = CONFIG.commentateur;
  if (kind !== 'fin') {
    if (comment.next || comment.t + delay < comment.until + (kind === 'vol' ? C.ecartEnVol : C.ecart)) return;
    if (kind === 'vol' && simTime < race.goTime + C.volApres) return;
  }
  const p = commentPick(moments, kind);
  if (!p) return;
  if (kind === 'fin') commentStop();
  comment.next = { id: p.id, m: p.m, at: comment.t + delay };
}
function commentPlay(p) {
  comment.heard[p.id] = (comment.heard[p.id] || 0) + 1; comment.said.add(p.id);
  comment.until = comment.t + VOICES[p.id].d;
  comment.log.push([+comment.t.toFixed(2), p.id, p.m]);
  if (!audioOk() || !snd.voice) return;
  const token = ++comment.token;
  const bytes = Uint8Array.from(atob(VOICES[p.id].m), c => c.charCodeAt(0));
  audio.decodeAudioData(bytes.buffer).then((buf) => {
    if (token !== comment.token) return;   // entre-temps : pause, nouvelle course ou autre phrase
    const src = audio.createBufferSource(), gain = audio.createGain();
    src.buffer = buf; src.connect(gain).connect(snd.voice); src.start();
    comment.source = { src, gain };
    src.onended = () => { if (comment.source && comment.source.src === src) comment.source = null; };
  }).catch(() => { /* voix illisible : on se tait */ });
}

// Pourquoi le joueur est tombé : les moments les plus précis d'abord, puis « chute ».
function commentFallMoments() {
  const why = rider.fallReason || '', list = [];
  if (race.lives === 1) list.push('derniereVie');
  if (/^Plus assez de vitesse/.test(why)) list.push('tropLent');
  else if (/^L'aile est sortie/.test(why)) list.push('tropHaut');
  else if (/^Choc avec/.test(why)) list.push('choc');
  else for (const [type, o] of Object.entries(CONFIG.obstacles)) if (o && o.nom && why === `Tu as heurté ${o.nom}`) list.push(type);
  return [...list, 'chute'];
}
// v2-56 : si le jury note la chute (race.chute.note), on parle après son dernier carton.
function commentFallDelay() {
  const C = CONFIG.commentateur;
  return race.chute && race.chute.note != null && simTime - race.chute.t < 0.5 ? C.delaiJury : C.delaiChute;
}
function commentPlace() {
  let n = 1;
  for (const o of opponents) if (o.active && (o.finished || o.progress > race.playerProgress)) n++;
  return n;
}
// À chaque image : on compare avec l'image d'avant.
function commentUpdate(dt) {
  if (!commentOn()) return;
  const C = CONFIG.commentateur;
  if (race !== comment.race) {
    if (race) commentStop();   // nouvelle course ; retour aux menus : on laisse finir la phrase
    comment.race = race; comment.w = null; comment.said.clear();
  }
  if (game.screen === 'course' && paused) { if (comment.source || comment.next) commentStop(); return; }
  comment.t += dt;
  if (comment.next && comment.t >= comment.next.at) { const p = comment.next; comment.next = null; commentPlay(p); }
  if (!race || game.screen !== 'course' || race.free || race.surf || game.demo || soundOptions().commentateur === 0) return;

  const rivals = !!race.def.adversaires;
  if (!comment.w) {
    const rec = save.records[race.key];
    comment.w = { drone: false, state: rider.state, early: false, gone: false, block: false, idx: 0, fin: false, lost: false, record: rec ? rec.temps : 0,
      place: 0, placeSeen: 0, placeAt: 0, wave: 0, tired: false, over: false, opp: opponents.map(o => o.state) };
  }
  const w = comment.w;
  if (race.drone) {
    if (!w.drone && race.drone.t > 0.3) { w.drone = true; commentSay(rivals ? ['avant', 'avantCourse'] : ['avant']); }
    return;
  }
  // Départ
  const early = rider.state === 'ponton' && rider.blockedUntil > 0;
  if (early && !w.early) commentSay(['fauxDepart']);
  w.early = early;
  if (!w.gone && simTime >= race.goTime) { w.gone = true; if (!early) commentSay(['depart']); }
  // Fin : arrivée ou plus de vies
  if (race.finished && !w.fin) {
    w.fin = true;
    if (w.record && race.finishTime < w.record) commentSay(rivals ? ['record', 'place' + race.place] : ['record'], 'fin', C.delaiArrivee);
    else if (rivals) commentSay(['place' + race.place], 'fin', C.delaiArrivee);
  }
  if (race.lost && !w.lost) { w.lost = true; commentSay(['perdu'], 'fin', commentFallDelay()); }
  if (race.finished || race.lost) return;
  // Chute, bouée ratée
  if (rider.state !== w.state) {
    if (rider.state === 'chute') commentSay(commentFallMoments(), 'calme', commentFallDelay());
    else if (rider.state === 'bloque') commentSay(['boueeRatee'], 'calme', C.delaiChute);
    w.state = rider.state;
  }
  // En pleine glisse : phrases plus rares
  const flying = rider.state === 'vol';
  if (race.tracker.idx !== w.idx) { w.idx = race.tracker.idx; if (flying && w.idx === race.course.nb - 1) commentSay(['derniereBouee'], 'vol'); }
  const over = race.obstacles.some(o => o.over);
  if (over && !w.over) commentSay(['saute'], 'vol');
  w.over = over;
  w.wave = flying && (rider.onWake || rider.foamCaught || rider.bigWave) ? w.wave + dt : 0;
  if (w.wave >= C.dureeVague && w.wave - dt < C.dureeVague) commentSay(['vague'], 'vol');
  const tired = rider.energy < CONFIG.glisse.seuilJambesLourdes;
  if (tired && !w.tired) commentSay(['jambes'], 'vol');
  w.tired = tired;
  opponents.forEach((o, i) => {
    if (o.active && o.state === 'chute' && w.opp[i] !== 'chute' && flying && Math.hypot(o.x - rider.x, o.z - rider.z) < C.distanceAdversaire) commentSay(['adversaireChute'], 'vol');
    w.opp[i] = o.state;
  });
  // Place : on attend qu'elle tienne « placeStable » s, et la fin de la bousculade du départ
  if (rivals && simTime > race.goTime + C.volApres - C.placeStable - 1) {
    const place = commentPlace(), last = 1 + opponents.filter(o => o.active).length;
    if (place !== w.placeSeen) { w.placeSeen = place; w.placeAt = comment.t; }
    if (place !== w.place && comment.t - w.placeAt >= C.placeStable) {
      if (w.place && flying) {
        if (place < w.place) commentSay(place === 1 ? ['tete', 'double'] : ['double'], 'vol');
        else commentSay(place === last ? ['dernier', 'estDouble'] : ['estDouble'], 'vol');
      }
      w.place = place;
    }
  }
}
