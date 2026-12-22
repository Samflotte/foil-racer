#!/usr/bin/env python3
"""v2-57 : découpe les enregistrements du commentateur et fabrique le fichier de voix du jeu.

Utilisation :
  python3 decouper.py controle 1 enregistrement1.m4a          -> seulement vérifier un enregistrement (niveau, souffle, nombre de phrases)
  python3 decouper.py fabriquer DOSSIER SORTIE/voix.json      -> DOSSIER contient 1.m4a, 2.m4a, … 7.m4a (mp3, wav… acceptés)

Règles d'enregistrement : 3 s de silence entre deux phrases ; un claquement de mains = la phrase d'avant est ratée, on la redit.
Les voix sont PRIVÉES : SORTIE ne doit pas être dans le dépôt GitHub (public) sans l'accord de Sam.
Besoin : ffmpeg (avec rubberband) et numpy.
"""
import base64, glob, json, os, subprocess, sys, tempfile
import numpy as np

TAUX = 48000
S, M = 'S', 'M'   # Sam, Maël
ENREGISTREMENTS = {
    1: [(str(i), S) for i in range(1, 11)],
    2: [(str(i), S) for i in range(11, 21)],
    3: [(str(i), S) for i in range(21, 27)],
    4: [(str(i), M) for i in range(27, 36)],
    5: [(str(i), M) for i in range(36, 48)],
    6: [(str(i), M) for i in range(48, 54)],
    7: [('D1', S), ('D1', M), ('D2', S), ('D2', M), ('D2', S), ('D3', S), ('D3', M),
        ('D4', M), ('D4', S), ('D4', M), ('D5', S), ('D5', M), ('D5', S)],
}
SILENCE = 1.4          # s : plus long = on change de phrase (plus court = une respiration)
PAS = 0.01             # s : finesse de l'analyse
MARGE = 0.08           # s gardées avant et après chaque phrase
ENTRE_REPLIQUES = 0.18 # s entre deux répliques d'un dialogue
# Voix de Maël façon dessin animé (choix de Sam du 22.12.2026) : plus aiguë, un peu plus rapide.
DESSIN_ANIME = 'rubberband=pitch=1.30:tempo=1.06:formant=shifted'
DEBIT = '40k'


def ffmpeg(*args, entree=None):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], input=entree, capture_output=True)
    if r.returncode:
        raise SystemExit('ffmpeg : ' + r.stderr.decode(errors='replace'))
    return r.stdout


def lire(fichier):
    brut = ffmpeg('-i', fichier, '-vn', '-ac', '1', '-ar', str(TAUX), '-af', 'highpass=f=70', '-f', 'f32le', '-')
    return np.frombuffer(brut, dtype=np.float32)


def morceaux(son):
    """Les bouts de son séparés par au moins 0,15 s de calme : [début, fin, claquement ?] en secondes."""
    n = int(TAUX * PAS)
    son = son[:len(son) // n * n]
    niveau = 20 * np.log10(np.sqrt((son.reshape(-1, n) ** 2).mean(axis=1)) + 1e-7)
    souffle, fort = np.percentile(niveau, 15), np.percentile(niveau, 97)
    seuil = max(souffle + 8, fort - 32)
    idx = np.flatnonzero(niveau > seuil)
    if not len(idx):
        raise SystemExit('Rien entendu dans cet enregistrement.')
    coupes = np.flatnonzero(np.diff(idx) > 0.15 / PAS)
    debuts, fins = np.r_[idx[0], idx[coupes + 1]], np.r_[idx[coupes], idx[-1]] + 1
    out = []
    for a, b in zip(debuts, fins):
        bout = son[a * n:b * n]
        spectre = np.abs(np.fft.rfft(bout * np.hanning(len(bout)))) ** 2 + 1e-12
        f = np.fft.rfftfreq(len(bout), 1 / TAUX)
        bande = spectre[(f > 300) & (f < 10000)]
        platitude = float(np.exp(np.log(bande).mean()) / bande.mean())   # 0 = voix, vers 0,5 = bruit
        duree = (b - a) * PAS
        out.append([a * PAS, b * PAS, bool(duree < 0.22 and platitude > 0.12 and niveau[a:b].max() > fort - 6)])
    out = [m for m in out if m[2] or m[1] - m[0] >= 0.05]   # petits clics oubliés
    return out, souffle, fort


def phrases(son):
    bouts, souffle, fort = morceaux(son)
    liste, refaites = [], 0
    apres_clap = True
    for a, b, clap in bouts:
        if clap:
            if liste and not apres_clap:
                liste.pop(); refaites += 1
            apres_clap = True
            continue
        if liste and not apres_clap and a - liste[-1][1] < SILENCE:
            liste[-1][1] = b
        else:
            liste.append([a, b])
        apres_clap = False
    return liste, refaites, souffle, fort


def controle(numero, fichier):
    son = lire(fichier)
    liste, refaites, souffle, fort = phrases(son)
    attendu = ENREGISTREMENTS[numero]
    sature = float((np.abs(son) > 0.99).mean())
    print(f'Enregistrement {numero} : {len(son) / TAUX:.0f} s, {len(liste)} phrases sur {len(attendu)} attendues, {refaites} refaite(s) après un claquement')
    print(f'  voix {fort:.0f} dB, bruit de fond {souffle:.0f} dB (écart {fort - souffle:.0f} dB, il en faut 30), saturé {sature * 100:.3f} %')
    for k, (a, b) in enumerate(liste):
        print(f'  {attendu[k][0] if k < len(attendu) else "EN TROP":>7} : {a:6.2f} -> {b:6.2f} s ({b - a:.1f} s)')
    return son, liste, len(liste) == len(attendu)


def traiter(bout, voix):
    filtres = ['afftdn=nr=10:nf=-45']
    if voix == M:
        filtres.append(DESSIN_ANIME)
    filtres += ['acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2', f'aresample={TAUX}']
    r = ffmpeg('-f', 'f32le', '-ar', str(TAUX), '-ac', '1', '-i', '-', '-af', ','.join(filtres), '-f', 'f32le', '-', entree=bout.tobytes())
    x = np.frombuffer(r, dtype=np.float32).copy()
    # même force pour toutes les phrases (moyenne des moments parlés), sans saturer
    n = int(TAUX * PAS); y = x[:len(x) // n * n].reshape(-1, n); e = np.sqrt((y ** 2).mean(axis=1))
    parle = e[e > e.max() * 0.1]
    x *= 0.14 / max(1e-6, float(np.sqrt((parle ** 2).mean())))
    x = np.tanh(x / 0.9) * 0.9                       # les pointes sont arrondies, jamais coupées net
    bord = int(TAUX * 0.01); rampe = np.linspace(0, 1, bord, dtype=np.float32)
    x[:bord] *= rampe; x[-bord:] *= rampe[::-1]
    return x


def fabriquer(dossier, sortie):
    clips, ok = {}, True
    for numero, attendu in ENREGISTREMENTS.items():
        fichiers = [f for f in glob.glob(os.path.join(dossier, f'{numero}.*'))]
        if not fichiers:
            print(f'Enregistrement {numero} : pas encore là'); continue
        son, liste, bon = controle(numero, fichiers[0])
        if not bon:
            ok = False; print('  -> nombre de phrases différent : à vérifier avant de fabriquer'); continue
        for (ident, voix), (a, b) in zip(attendu, liste):
            bout = son[max(0, int((a - MARGE) * TAUX)):int((b + MARGE) * TAUX)]
            clips.setdefault(ident, []).append(traiter(bout, voix))
    if not ok:
        raise SystemExit('Rien fabriqué.')
    if not clips:
        raise SystemExit('Aucun enregistrement trouvé.')
    voix = {}
    trou = np.zeros(int(TAUX * ENTRE_REPLIQUES), dtype=np.float32)
    for ident, bouts in clips.items():
        x = bouts[0]
        for b in bouts[1:]:
            x = np.concatenate([x, trou, b])
        with tempfile.NamedTemporaryFile(suffix='.mp3') as t:
            # -map_metadata -1 : aucune information sur le téléphone, la date ou le lieu ne reste dans le fichier
            ffmpeg('-f', 'f32le', '-ar', str(TAUX), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-ar', '32000', '-c:a', 'libmp3lame', '-b:a', DEBIT, t.name,
                   entree=x.astype(np.float32).tobytes())
            voix[ident] = {'d': round(len(x) / TAUX, 2), 'm': base64.b64encode(open(t.name, 'rb').read()).decode()}
    os.makedirs(os.path.dirname(os.path.abspath(sortie)), exist_ok=True)
    json.dump(voix, open(sortie, 'w'))
    print(f'OK : {len(voix)} phrases, {sum(v["d"] for v in voix.values()):.0f} s, {os.path.getsize(sortie) / 1024:.0f} Ko -> {sortie}')


if __name__ == '__main__':
    if len(sys.argv) == 4 and sys.argv[1] == 'controle':
        raise SystemExit(0 if controle(int(sys.argv[2]), sys.argv[3])[2] else 1)
    if len(sys.argv) == 4 and sys.argv[1] == 'fabriquer':
        fabriquer(sys.argv[2], sys.argv[3])
    else:
        raise SystemExit(__doc__)
