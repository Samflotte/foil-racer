/* ---------- v2-56 : chutes ridicules notées par un jury (CONFIG.chutes, plan dans plan/PLAN-CHUTES.md) ----------
   Une chute dure toujours 5 s (2 s dans l'eau, 3 s de remontée) : on dessine seulement autre chose pendant ce temps. La place,
   la vitesse, les vies et le hasard de la course ne changent pas (hasard des gags et des notes : fxRand, à part).
   Repère d'un gag : « a » = m devant le coureur, « h » = m au-dessus de l'eau, « s » = m sur sa droite. Le corps est placé par
   son bassin. Le corps : y vers le haut, +z devant lui, x sur les côtés (écrit pour la gauche, la droite est en miroir). */
const gagVec = (x, y, z) => new THREE.Vector3(x, y, z);
const gagRot = (x, y, z, a) => new THREE.Quaternion().setFromAxisAngle(gagVec(x, y, z), a);
const gagMul = (a, b) => a.clone().multiply(b);
const gagStep = (t, a, b) => THREE.MathUtils.smoothstep(t, a, b);
const gagMix = (a, b, k) => a + (b - a) * k;
const GAG_FRONT = gagRot(0, 1, 0, Math.PI / 2), GAG_CAM = gagRot(0, 1, 0, -Math.PI / 2 + 0.3);   // tourné vers l'avant ; vers la caméra
const GAG_HIP = 0.95;                                  // m entre la planche et le bassin, debout

// Poses : bras [épaule → coude, coude → main] et jambes [hanche → genou, genou → cheville], gauche puis droite (des directions).
const GAG_POSES = {
  raide:   { tilt: 0, head: 0, look: 0, foot: 0, arms: [[[0.12, -1, 0], [0.05, -1, 0.05]], [[0.12, -1, 0], [0.05, -1, 0.05]]], legs: [[[0.05, -1, 0], [0, -1, 0]], [[0.05, -1, 0], [0, -1, 0]]] },
  etoile:  { tilt: -0.25, head: -0.6, look: 0, foot: 1.2, arms: [[[1, 0.35, 0], [1, 0.5, -0.1]], [[1, 0.35, 0], [1, 0.5, -0.1]]], legs: [[[0.45, -1, -0.1], [0.4, -1, -0.4]], [[0.45, -1, -0.1], [0.4, -1, -0.4]]] },
  assis:   { tilt: -0.1, head: -0.1, look: 0, foot: 0, arms: [[[0.6, 1, 0], [0.1, 1, 0.1]], [[0.6, 1, 0], [0.2, 1, -0.1]]], legs: [[[0.35, 0.15, 1], [0.3, 0.35, 1]], [[0.35, 0.05, 1], [0.3, 0.25, 1]]] },
  croix:   { tilt: 0, head: -0.3, look: 0, foot: 0.6, arms: [[[0.75, 0.8, 0], [0.7, 1, 0]], [[0.75, 0.8, 0], [0.7, 1, 0]]], legs: [[[0.8, -1, 0], [0.7, -1, 0.1]], [[0.8, -1, 0], [0.7, -1, 0.1]]] },
  nage:    { tilt: 0.05, head: -0.1, look: 0, foot: 0.4, arms: [[[1, -0.2, 0.5], [0.8, 0.1, 0.8]], [[1, -0.2, 0.5], [0.8, 0.1, 0.8]]], legs: [[[0.2, -1, 0.2], [0.1, -1, -0.2]], [[0.2, -1, 0], [0.1, -1, -0.3]]] },
  perplexe: { tilt: 0, head: 0.1, look: 0, foot: 0.4, arms: [[[0.9, 0.1, 0.3], [0.2, 1, 0.1]], [[0.9, 0.1, 0.3], [0.2, 1, 0.1]]], legs: [[[0.2, -1, 0.1], [0.1, -1, -0.2]], [[0.2, -1, 0.3], [0.1, -1, -0.2]]] },
  crayon:  { tilt: 0, head: -0.2, look: 0, foot: 0.8, arms: [[[0.12, 1, 0], [0.02, 1, 0]], [[0.12, 1, 0], [0.02, 1, 0]]], legs: [[[0.03, -1, 0], [0, -1, 0]], [[0.03, -1, 0], [0, -1, 0]]] },
};
// Mélange de deux poses (k de 0 à 1).
function gagBlend(A, B, k) {
  if (typeof A === 'number') return A + (B - A) * k;
  if (Array.isArray(A)) return A.map((v, i) => gagBlend(v, B[i], k));
  const o = {}; for (const n in A) o[n] = gagBlend(A[n], B[n], k); return o;
}
// Il fait coucou d'une main, l'autre bras posé sur l'eau.
function gagWave(t) {
  const w = 0.55 * Math.sin(t * 15);
  return { ...GAG_POSES.raide, head: -0.1, arms: [[[0.35, 1, 0.1], [0.1 + w, 1, 0]], [[0.8, -0.5, 0.2], [0.6, 0.2, 0.4]]] };
}
// Il court en l'air, comme dans un dessin animé.
function gagRun(t) {
  const p = t * 2 * Math.PI * 3.1;
  const leg = (q) => { const s = Math.sin(q), up = Math.max(0, Math.cos(q)); return [[0.1, -1, 1.5 * s], [0.05, -1 + 0.8 * up, 1.3 * s - 2 * up]]; };
  const arm = (q) => { const s = Math.sin(q); return [[0.45, -0.8, 1.1 * s], [0.2, 0.5, 0.9 + 0.5 * s]]; };
  return { tilt: 0.12, head: 0, look: 0, foot: 0.3, arms: [arm(p + Math.PI), arm(p)], legs: [leg(p), leg(p + Math.PI)] };
}
// Pose le corps dessiné « en cours » (riderParts), bassin à l'origine.
function gagPose(P, o) {
  const e = new THREE.Euler(o.tilt, 0, 0), dir = (v, s) => gagVec(v[0] * s, v[1], v[2]).normalize();
  P.hips.position.set(0, 0.02, 0); P.hips.quaternion.identity();
  P.torso.position.set(0, 0.05, 0); P.torso.rotation.copy(e);
  const top = gagVec(0, 0.445, 0).applyEuler(e).add(P.torso.position), neck = gagVec(0, 0.09, 0.02).applyEuler(e).add(top);
  placeLimb(P.neck, top.clone().add(gagVec(0, -0.03, 0)), neck);
  P.head.position.copy(neck).add(gagVec(0, 0.085, 0.01).applyEuler(new THREE.Euler(o.tilt * 0.6, 0, 0)));
  P.head.rotation.set(o.head, o.look, 0);
  for (const a of P.arms) {
    const c = o.arms[a.side > 0 ? 0 : 1], sh = gagVec(0.15 * a.side, 0.37, 0).applyEuler(e).add(P.torso.position);
    const el = sh.clone().addScaledVector(dir(c[0], a.side), 0.27), ha = el.clone().addScaledVector(dir(c[1], a.side), 0.23);
    placeLimb(a.upper, el, sh); placeLimb(a.fore, ha, el);
    a.elbow.position.copy(el); a.hand.position.copy(ha); a.hand.quaternion.copy(a.fore.quaternion); a.shoulder.position.copy(sh);
  }
  for (const l of P.legs) {
    const c = o.legs[l.side > 0 ? 0 : 1], h = gagVec(0.09 * l.side, 0, 0);
    const kn = h.clone().addScaledVector(dir(c[0], l.side), 0.43), an = kn.clone().addScaledVector(dir(c[1], l.side), 0.44);
    placeLimb(l.shin, an, kn); placeLimb(l.thigh, kn, h);
    l.knee.position.copy(kn); l.foot.position.copy(an).add(gagVec(0, -0.02, 0.03)); l.foot.rotation.set(o.foot, 0, 0);
  }
  syncBody(P);
}

// Les 6 chutes. t : secondes depuis la chute (0 à 2). G : { hh : hauteur de la planche au départ, sd : côté (1 ou -1) }.
// « coups » : [seconde, gouttes, force, bruit] quand le corps ou la planche touche l'eau.
const GAGS = {
  // Plus assez de vitesse : il s'enfonce tout droit, bien raide, en faisant coucou. À la fin, on ne voit plus que la main.
  coule: { coups: [[0.55, 14, 0.4, 'bulles'], [1.45, 10, 0.3, 'bulles'], [1.75, 8, 0.25, 'bulles']],
    pose(t, G) {
      const down = gagMix(GAG_HIP + G.hh * (1 - gagStep(t, 0, 0.3)), -0.12, gagStep(t, 0.2, 0.95));
      return { a: 0.35 * gagStep(t, 0.1, 0.6), h: down + 0.03 * Math.sin(t * 7) * gagStep(t, 0.9, 1.1) - 0.78 * gagStep(t, 1.35, 1.85), s: 0,
        q: gagRot(0, 1, 0, 0).slerp(GAG_CAM, gagStep(t, 0.05, 0.4)), pose: gagBlend(GAG_POSES.raide, gagWave(t), gagStep(t, 0.3, 0.6)),
        b: { a: -0.2 * gagStep(t, 0.2, 0.8), h: G.hh * (1 - gagStep(t, 0, 0.3)), s: 0.95 * G.sd * gagStep(t, 0.15, 0.8), q: gagRot(1, 0, 0, 0.35 * G.sd * gagStep(t, 0.2, 0.6)) } };
    } },
  // Obstacle : il part par-dessus la planche et atterrit sur le ventre, bras en croix.
  plat: { coups: [[0.52, 70, 1.1, 'claque']],
    pose(t, G) {
      const u = Math.min(1, t / 0.52), up = gagStep(t, 1.2, 1.75);
      const h = u < 1 ? (GAG_HIP + G.hh) * (1 - u) + 0.06 * u + 2.2 * u * (1 - u) : 0.05 + 0.06 * Math.sin((t - 0.52) * 9) * Math.exp(-(t - 0.52) * 3);
      return { a: 1.9 * u + 0.25 * gagStep(t, 0.52, 1.1), h: gagMix(h, -0.22, up), s: 0,
        q: gagMul(GAG_FRONT, gagRot(1, 0, 0, gagMix(0.25, 1.48, gagStep(u, 0, 0.8)))).slerp(GAG_CAM, up),
        pose: gagBlend(gagBlend(GAG_POSES.raide, GAG_POSES.etoile, gagStep(u, 0, 0.35)), GAG_POSES.nage, up),
        b: { a: -0.35 * u, h: G.hh * (1 - u) + 0.35 * u * (1 - u), s: 0.35 * G.sd * u, q: gagRot(0, 0, 1, -0.9 * Math.sin(Math.PI * u)) } };
    } },
  // Obstacle à grande vitesse : trois rebonds sur les fesses, comme un caillou plat, puis une glissade.
  ricochet: { coups: [[0.36, 45, 0.9, 'claque'], [0.72, 34, 0.8, 'claque'], [1.0, 24, 0.65, 'claque'], [1.2, 14, 0.5, '']],
    pose(t, G) {
      const T = [0, 0.36, 0.72, 1.0, 1.2], A = [0, 1.1, 2.1, 2.8, 3.15], B = [0.5, 0.62, 0.36, 0.14];
      let k = 0; while (k < 3 && t >= T[k + 1]) k++;
      const u = Math.min(1, (t - T[k]) / (T[k + 1] - T[k])), from = k === 0 ? GAG_HIP + G.hh : 0.13, end = gagStep(t, 1.35, 1.85);
      const h = from * (1 - u) + 0.13 * u + 4 * B[k] * u * (1 - u) * (k === 0 ? 0.35 : 1);
      return { a: gagMix(A[k], A[k + 1], u) + 0.2 * gagStep(t, 1.2, 1.5), h: gagMix(h, -0.22, end), s: 0.12 * Math.sin(t * 5),
        q: gagMul(gagMul(gagRot(1, 0, 0, 0.22 * Math.sin(t * 9) * (1 - end)), GAG_FRONT), gagRot(1, 0, 0, gagMix(0, -0.45, gagStep(t, 0, 0.25)))).slerp(GAG_CAM, end),
        pose: gagBlend(gagBlend(GAG_POSES.raide, GAG_POSES.assis, gagStep(t, 0, 0.22)), GAG_POSES.nage, end),
        b: { a: -0.3 * gagStep(t, 0, 0.5), h: G.hh * (1 - gagStep(t, 0, 0.35)), s: 0.8 * G.sd * gagStep(t, 0, 0.7), q: gagRot(1, 0, 0, -2 * Math.PI * G.sd * gagStep(t, 0, 0.5)) } };
    } },
  // Choc avec un coureur : une roue et demie au-dessus de l'eau, la tête la première, les jambes qui gigotent dehors.
  roue: { coups: [[0.85, 55, 1, 'claque'], [1.75, 14, 0.45, 'bulles']],
    pose(t, G) {
      const u = Math.min(1, t / 0.85), over = gagStep(t, 1.4, 1.85), kick = gagStep(t, 0.85, 1.0) * (1 - over), w = 0.7 * Math.sin(t * 22) * kick;
      const P = gagBlend(gagBlend(GAG_POSES.raide, GAG_POSES.croix, gagStep(u, 0, 0.25)), GAG_POSES.nage, over);
      P.legs = [[[P.legs[0][0][0] - 0.5 * kick, P.legs[0][0][1], P.legs[0][0][2] + w], P.legs[0][1]], [[P.legs[1][0][0] - 0.5 * kick, P.legs[1][0][1], P.legs[1][0][2] - w], P.legs[1][1]]];
      return { a: 1.2 * u, s: 1.1 * G.sd * u, h: (GAG_HIP + G.hh) * (1 - u) + 3.0 * u * (1 - u) - 0.05 * u - 0.55 * Math.sin(Math.PI * over) - 0.17 * over,
        q: gagMul(gagRot(1, 0, 0, G.sd * Math.PI * (3 * u + over)), GAG_FRONT).slerp(GAG_CAM, gagStep(t, 1.7, 2)), pose: P,
        b: { a: -0.3 * u, h: G.hh * (1 - gagStep(t, 0, 0.3)), s: -0.6 * G.sd * u, q: gagRot(1, 0, 0, -0.6 * G.sd * Math.sin(Math.PI * u)) } };
    } },
  // L'aile sort de l'eau : il disparaît, la planche s'envole en tournant, il ressort… et elle se pose à l'envers sur sa tête.
  // (Le dessus de la planche touche le casque ; le foil, lui, ne touche jamais le coureur.)
  chapeau: { coups: [[0.3, 45, 0.9, 'claque'], [0.85, 16, 0.5, 'bulles'], [1.15, 6, 0.3, 'pose']],
    pose(t, G) {
      const u = Math.min(1, t / 0.4), v = Math.min(1, t / 1.15), T = 1.15;
      const h = t < 0.75 ? gagMix(GAG_HIP + G.hh, -1.35, u * u) : gagMix(-1.35, -0.2, gagStep(t, 0.75, 1.0)) + 0.1 * Math.sin(Math.PI * gagStep(t, 0.85, 1.12));
      const bonk = t > T ? -0.2 * Math.exp(-(t - T) * 6) * Math.cos((t - T) * 16) : 0, wob = t > T ? 0.12 * Math.sin((t - T) * 10) * Math.exp(-(t - T) * 1.5) : 0;
      const P = gagBlend(gagBlend(GAG_POSES.raide, GAG_POSES.nage, gagStep(t, 0.4, 0.8)), GAG_POSES.perplexe, gagStep(t, T, T + 0.2));
      P.look = 0.8 * Math.sin((t - 0.85) * 14) * gagStep(t, 0.85, 0.95) * (1 - gagStep(t, 1.02, 1.12));
      const hb = h + bonk, on = { a: 0.6, h: hb + 0.86, s: 0 };
      return { a: 0.6 * u, h: hb, s: 0, q: gagRot(0, 1, 0, 0).slerp(GAG_CAM, u), pose: P,
        b: v < 1 ? { a: 0.6 * v, h: gagMix(G.hh, 0.6, v) + 6.2 * v * (1 - v), s: 0, q: gagRot(1, 0, 0, 3 * Math.PI * v) }
                 : { ...on, q: gagMul(gagRot(0, 0, 1, 0.08 + wob), gagRot(1, 0, 0, Math.PI - 0.1 + wob)) } };
    } },
  // Ponton ou bateau : il continue à courir… dans le vide. Il s'arrête, comprend, fait coucou, et tombe comme une pierre.
  course: { coups: [[0.12, 20, 0.5, ''], [1.36, 65, 1.1, 'claque'], [1.75, 10, 0.4, 'bulles']],
    pose(t, G) {
      const stop = gagStep(t, 0.72, 0.86), drop = Math.max(0, Math.min(1, (t - 1.08) / 0.32)), up = gagStep(t, 1.6, 1.9);
      const P = gagBlend(gagBlend(gagBlend(gagRun(t), GAG_POSES.perplexe, stop), GAG_POSES.crayon, gagStep(t, 1.02, 1.12)), GAG_POSES.nage, up);
      P.head += 0.5 * stop * (1 - gagStep(t, 0.92, 1.0));
      return { a: 1.6 * gagStep(t, 0, 0.85), s: 0, h: gagMix(gagMix(GAG_HIP + G.hh, 1.25, gagStep(t, 0, 0.3)) + 0.04 * Math.sin(t * 19) * (1 - stop), -1.35, drop * drop) + 1.13 * up,
        q: gagMul(GAG_FRONT, gagRot(0, 1, 0, -0.75)).slerp(GAG_CAM, stop), pose: P,   // un peu de profil : on voit les jambes courir
        b: { a: -0.35 * gagStep(t, 0, 0.4), h: G.hh * (1 - gagStep(t, 0, 0.18)), s: 0.3 * G.sd * gagStep(t, 0, 0.4), q: gagRot(0, 0, 1, 0.45 * Math.sin(Math.PI * Math.min(1, t / 0.5))) } };
    } },
};

// ----- Dessin : appelé par animateRacer, au début (gagBefore) et à la fin (gagAfter), pour le joueur et les adversaires -----
// Les gags sont-ils allumés ? Pas encore dans les modes freestyle et surf (une chute y dure 1,8 s).
function gagsOn() { return CONFIG.chutes.actif && !!save && save.chutesRigolotes !== false && !!race && !race.free && !race.surf && !game.demo; }
// Où est vraiment le corps (repère de la course) ? Les adversaires sont dessinés en miroir (planche retournée sur z).
const gagFlip = (q) => { q.x = -q.x; q.y = -q.y; return q; };
function gagBody(vis) {
  const B = vis.board, P = vis.parts.group, m = vis.mirror, p = P.position.clone(), q = P.quaternion.clone();
  if (m) { p.z = -p.z; gagFlip(q); }
  return { p: p.applyQuaternion(B.quaternion).add(B.position), q: B.quaternion.clone().multiply(q) };
}
function gagSetBody(vis, p, q) {
  const B = vis.board, P = vis.parts.group, inv = B.quaternion.clone().invert();
  P.position.copy(p).sub(B.position).applyQuaternion(inv);
  P.quaternion.copy(inv).multiply(q);
  if (vis.mirror) { P.position.z = -P.position.z; P.quaternion.copy(gagFlip(P.quaternion.clone())); }
}
// Photo de la pose en cours, pour passer en douceur d'un mouvement à l'autre.
function gagPhoto(r, vis) {
  const o = gagVec(r.x, r.waterY, r.z), b = gagBody(vis);
  return { p: b.p.sub(o), q: b.q, bp: vis.board.position.clone().sub(o), bq: vis.board.quaternion.clone(),
    bones: (vis.parts.bones || []).map(n => ({ p: n.position.clone(), q: n.quaternion.clone() })) };
}
function gagFade(r, vis, S, k) {   // k : 0 = la photo, 1 = la pose du moment
  if (k >= 1) return;
  const o = gagVec(r.x, r.waterY, r.z), b = gagBody(vis);
  vis.board.position.lerpVectors(S.bp.clone().add(o), vis.board.position.clone(), k);
  vis.board.quaternion.copy(S.bq.clone().slerp(vis.board.quaternion, k));
  gagSetBody(vis, S.p.clone().add(o).lerp(b.p, k), S.q.clone().slerp(b.q, k));
  (vis.parts.bones || []).forEach((n, i) => { n.position.lerpVectors(S.bones[i].p, n.position.clone(), k); n.quaternion.copy(S.bones[i].q.clone().slerp(n.quaternion, k)); });
}
function gagBefore(r, vis) {
  if (r.state === r.gagState) return;
  const was = r.gagState; r.gagState = r.state;
  if (r.state === 'chute' && gagsOn()) {
    const list = CONFIG.chutes.auHasard, type = r.gagType || list[Math.floor(fxRand() * list.length)];
    r.gag = { type, k: 0, hh: Math.max(0, Math.min(0.9, r.height || 0)), sd: r.gagSide || (fxRand() < 0.5 ? 1 : -1), photo: gagPhoto(r, vis) };
  } else if (r.state === 'remontee' && r.gag && was === 'chute') r.gag.photo = gagPhoto(r, vis);
  else r.gag = null;
  if (r.state !== 'chute') { r.gagType = ''; r.gagSide = 0; }
}
function gagAfter(r, vis) {
  const G = r.gag;
  if (!G) return;
  if (r.state === 'remontee') { gagFade(r, vis, G.photo, gagStep(r.stateTime, 0, CONFIG.chutes.retour)); return; }   // il revient vers sa planche
  if (r.state !== 'chute') return;
  const D = GAGS[G.type], t = r.stateTime, g = D.pose(t, G), yaw = gagRot(0, 1, 0, -r.heading), fx = Math.cos(r.heading), fz = Math.sin(r.heading);
  const at = (o) => gagVec(r.x + fx * o.a - fz * o.s, 0, r.z + fz * o.a + fx * o.s), p = at(g), b = at(g.b);
  p.y = waterHeight(p.x, p.z, simTime) + g.h; b.y = waterHeight(b.x, b.z, simTime) - 0.01 + g.b.h;
  vis.board.position.copy(b); vis.board.quaternion.copy(gagMul(yaw, g.b.q));
  gagPose(vis.parts, g.pose);
  gagSetBody(vis, p, gagMul(yaw, vis.mirror ? gagMul(g.q, gagRot(0, 1, 0, Math.PI)) : g.q));
  gagFade(r, vis, G.photo, gagStep(t, 0, 0.16));
  (G.at = G.at || gagVec(0, 0, 0)).copy(p);
  // Gerbes et bruits, quand le corps touche l'eau
  while (G.k < D.coups.length && t >= D.coups[G.k][0]) {
    const [, n, force, bruit] = D.coups[G.k++];
    if (camera.position.distanceTo(p) > CONFIG.eclaboussures.distanceMax) continue;
    p.y = waterHeight(p.x, p.z, simTime);
    fxSplash(p, n, force);
    if (r === rider && bruit) gagSound(bruit, force);
  }
}
// Caméra du joueur : elle se rapproche du corps pendant le gag, puis revient doucement derrière la planche.
function gagCamera(fx, fz, baseY) {
  const G = rider.gag, C = CONFIG.chutes.camera;
  if (!C.actif || !G || !G.at) return;
  const k = rider.state === 'chute' ? gagStep(rider.stateTime, 0.05, 0.5) : 1 - gagStep(rider.stateTime, 0.2, 1.4), h = Math.max(0, Math.min(1, G.at.y));
  const cx = G.at.x - fx * C.recul, cz = G.at.z - fz * C.recul;
  camTarget.lerp(gagVec(cx, Math.max(baseY + C.hauteur, waterHeight(cx, cz, simTime) + C.hauteur * 0.9), cz), k);   // jamais dans une vague
  camLook.lerp(gagVec(G.at.x, baseY + C.regard * (0.6 + 0.8 * h), G.at.z), k);
}
function gagSound(kind, force) {
  if (kind === 'claque') { noise(0.3, 1100, 0.7, 0.4 * force, 0, 'lowpass'); noise(0.2, 2600, 1, 0.16 * force, 0.02); }
  else if (kind === 'pose') { tone(150, 0.12, 'triangle', 0.4, 0, 90); noise(0.06, 300, 3, 0.5); }   // le « toc » du bois sur le casque
  else for (let k = 0; k < 6; k++) { const f = aBetween(300, 700); tone(f, aBetween(0.05, 0.09), 'sine', 0.07, k * aBetween(0.05, 0.09), f * 1.7); }   // bulles
}

// ----- Le jury -----
// Têtes dessinées par le code : canard colvert, mouette, tortue. Chacun lève un carton avec sa note.
const JURY_HEADS = {
  canard: '<svg viewBox="0 0 64 56"><path d="M12 56c0-9 7-13 20-13s20 4 20 13z" fill="#8a5a3c"/><path d="M22 40h20v6c-6 3-14 3-20 0z" fill="#fff"/><path d="M32 4c11 0 17 8 17 18s-6 19-17 19S15 32 15 22 21 4 32 4z" fill="#1f8a5b"/><path d="M20 12c4-6 14-8 21-3-8-1-15 0-21 3z" fill="#5cc48d"/><circle cx="24" cy="19" r="5" fill="#fff"/><circle cx="40" cy="19" r="5" fill="#fff"/><circle cx="25" cy="20" r="2.4"/><circle cx="39" cy="20" r="2.4"/><path d="M18 29c4-5 24-5 28 0 2 5-6 8-14 8s-16-3-14-8z" fill="#f6b92c"/><path d="M19 30c8 3 18 3 26 0" fill="none" stroke="#b57d10" stroke-width="1.8"/></svg>',
  mouette: '<svg viewBox="0 0 64 56"><path d="M12 56c0-9 7-13 20-13s20 4 20 13z" fill="#aab6c0"/><path d="M32 4c11 0 17 8 17 18s-6 22-17 22S15 32 15 22 21 4 32 4z" fill="#fff"/><path d="M17 13l12 4M47 13l-12 4" stroke="#33424e" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="21" r="4.4" fill="#ffe27a"/><circle cx="40" cy="21" r="4.4" fill="#ffe27a"/><circle cx="25" cy="21.5" r="2.2"/><circle cx="39" cy="21.5" r="2.2"/><path d="M26 27h12l-3 12c-1 3-5 3-6 0z" fill="#e8452c"/><path d="M26.5 29.500h11" stroke="#9c2513" stroke-width="1.6"/></svg>',
  tortue: '<svg viewBox="0 0 64 56"><path d="M6 56c0-16 12-24 26-24s26 8 26 24z" fill="#7a5a34"/><path d="M14 56c1-11 8-17 18-17s17 6 18 17z" fill="#a98450"/><path d="M32 5c10 0 16 7 16 16s-6 20-16 20-16-11-16-20S22 5 32 5z" fill="#7fae5f"/><path d="M24 9l5 4-3 5-6-2zM40 9l-5 4 3 5 6-2zM29 6h6l-3 4z" fill="#557d3d"/><circle cx="24" cy="23" r="4.8" fill="#fff"/><circle cx="40" cy="23" r="4.8" fill="#fff"/><circle cx="24.5" cy="23.5" r="2.3"/><circle cx="39.5" cy="23.5" r="2.3"/><path d="M19 19.500c3-2 7-2 10 0M35 19.500c3-2 7-2 10 0" stroke="#557d3d" stroke-width="2.6" fill="none"/><path d="M24 32c5 4 11 4 16 0" stroke="#3d5a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
};
const noteTxt = (n) => fmt(n, 1).replace(/,0$/, '');
// Notes des 3 juges : la base de la chute, la vitesse au moment de tomber, moins si on refait la même, et l'humeur de chacun.
function juryNotes(type, kmh, again) {
  const J = CONFIG.chutes.jury, D = CONFIG.chutes.liste[type];
  const force = THREE.MathUtils.clamp((kmh - J.vitesseMin) / (J.vitesseMax - J.vitesseMin), 0, 1);
  const base = D.base + J.bonusVitesse * force - J.malusRepete * Math.min(again, 3);
  return J.juges.map(j => THREE.MathUtils.clamp(Math.round((base + j.humeur + (fxRand() * 2 - 1) * J.hasard) * 2) / 2, 1, 10));
}
// Appelée par onPlayerFall. Range la chute (race.chute, lu aussi par le commentateur), la note et l'album.
function gagScore(type) {
  if (!race) return;
  const on = gagsOn(), again = (race.chutes || []).filter(c => c.type === type).length;
  const notes = on ? juryNotes(type, rider.speed * 3.6, again) : null;
  const c = race.chute = { type, t: simTime, notes, note: notes ? Math.round(notes.reduce((a, b) => a + b, 0) / notes.length * 10) / 10 : null, nouvelle: false, record: false };
  if (!on) return;
  (race.chutes = race.chutes || []).push(c);
  const old = save.chutes[type];
  c.nouvelle = !old; c.record = !!old && c.note > old.note;
  save.chutes[type] = { note: Math.max(c.note, old ? old.note : 0), fois: (old ? old.fois : 0) + 1 };
  writeSave(save);
}
// Le message de la chute, à gauche pour ne pas cacher le coureur, avec les cartons du jury (ils se lèvent l'un après l'autre).
function gagMessage(detail) {
  const c = race.chute;
  showMessage(CONFIG.chutes.liste[c.type].nom, detail);
  hud.message.classList.add('chute');
  hud.message.insertAdjacentHTML('beforeend', `<div class="notes"><div class="jury">${CONFIG.chutes.jury.juges.map((j, i) => `<div class="juge"><div class="tete">${JURY_HEADS[j.id]}</div><b>${noteTxt(c.notes[i])}</b></div>`).join('')}</div>`
    + `<div class="jury-total">Note du jury : <b>${noteTxt(c.note)}</b>${c.nouvelle ? ' · nouvelle chute dans ton album\u00a0!' : c.record ? ' · ton record\u00a0!' : ''}</div></div>`);
  race.juryShown = 0;
}
function juryUpdate() {
  if (!race || race.juryShown === undefined || race.juryShown > 3 || !hud.message.classList.contains('chute')) return;
  const J = CONFIG.chutes.jury, t = simTime - race.chute.t, n = race.juryShown;
  if (t < J.debut + n * J.ecart) return;
  const e = n < 3 ? hud.message.querySelectorAll('.juge')[n] : hud.message.querySelector('.jury-total');
  if (e) e.classList.add('leve');
  if (n < 3 && J.cris && audioOk()) {
    const g = audio.createGain(); g.gain.value = J.volumeCris; g.connect(snd.sfx);
    if (J.juges[n].id === 'tortue') noise(0.25, 500, 1.2, 0.5, 0, 'bandpass', g); else sons[J.juges[n].id](g);
  }
  race.juryShown++;
}

// ----- L'album (accueil → « Chutes ») et « Ta plus belle chute » à la fin de la course -----
const CHUTES_IMAGES = /*%%CHUTES_IMAGES%%*/ null;
function openFalls() { showScreen('chutes'); }
function fallsHeader() {
  const L = Object.entries(CONFIG.chutes.liste), got = L.filter(([k]) => save.chutes[k]).length;
  return `<h2>Mes chutes</h2><p class="petit">${got === L.length ? 'Album complet ! À toi de battre tes notes.' : `${got} sur ${L.length} dans ton album. Le jury garde ta meilleure note.`}</p>
    <div class="album">${L.map(([k, d]) => { const c = save.chutes[k];
      return `<div class="vignette${c ? '' : ' cachee'}">${CHUTES_IMAGES ? `<img src="${CHUTES_IMAGES[k]}" alt="">` : ''}<b>${c ? d.nom : '???'}</b><span>${c ? `<em>${noteTxt(c.note)}</em> · ${c.fois} fois` : 'pas encore faite'}</span></div>`; }).join('')}</div>`;
}
function bestFallLine(R) {
  const L = (R && R.chutes) || [];
  if (!L.length) return '';
  const c = L.reduce((a, b) => b.note > a.note ? b : a);
  return `<p class="petit belle-chute">Ta plus belle chute : <b>${CONFIG.chutes.liste[c.type].nom}, ${noteTxt(c.note)}</b></p>`;
}
// Album d'une sauvegarde relue : seulement les chutes connues, avec des notes possibles.
function fallsCheck(d) {
  const o = {};
  for (const k of Object.keys(CONFIG.chutes.liste)) { const c = d && d[k], n = c && Number(c.note); if (n >= 1 && n <= 10) o[k] = { note: Math.round(n * 10) / 10, fois: Math.max(1, Math.round(Number(c.fois) || 1)) }; }
  return o;
}
