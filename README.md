<p align="center">
  <a href="https://sigrlio.github.io/VIDEO-LAB/"><img src="docs/images/banniere.png" alt="Video Lab, le bac à sable du signal vidéo et audio" width="100%"></a>
</p>

<p align="center">
  <a href="https://sigrlio.github.io/VIDEO-LAB/telechargement/video-lab.apk"><img src="docs/images/bouton-apk.png" alt="Télécharger l'APK Android" height="58"></a>
  &nbsp;
  <a href="https://sigrlio.github.io/VIDEO-LAB/"><img src="docs/images/bouton-web.png" alt="Ouvrir dans le navigateur" height="58"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-3.1-ffaa2b" alt="Version 3.1">
  <img src="https://img.shields.io/badge/PC%20%C2%B7%20Android%20%C2%B7%20iPhone-262950" alt="PC, Android, iPhone">
  <img src="https://img.shields.io/badge/hors%20ligne-oui-3ddc84" alt="Fonctionne hors ligne">
  <img src="https://img.shields.io/badge/JavaScript-sans%20build-f7df1e" alt="JavaScript sans build">
</p>

**Video Lab** est un simulateur en pixel art pour apprendre à câbler une régie. On pose du matériel de terrain sur un plan, on tire les câbles, et l'app dit si ça marcherait en vrai. Quand ça ne marche pas, elle explique pourquoi.

<p align="center">
  <img src="docs/images/demo.gif" alt="Un câble HDMI tiré d'un appareil photo à un téléviseur : l'image apparaît et la mission est réussie" width="760">
</p>

## Sommaire

- [Ce qu'on peut faire](#ce-quon-peut-faire)
- [Captures](#captures)
- [Installer](#installer)
- [Raccourcis utiles](#raccourcis-utiles)
- [Sous le capot](#sous-le-capot)
- [Développer](#développer)
- [Signaler un bug ou proposer une idée](#signaler-un-bug-ou-proposer-une-idée)

## Ce qu'on peut faire

| | |
|---|---|
| **Construire** | 464 appareils en 15 familles : caméras, optiques, synchro, convertisseurs, grilles, réseau, mélangeurs, media servers, écrans, micros, consoles, splitters, amplis, enceintes, intercom, électricité. |
| **Comprendre** | Un diagnostic en direct : câble trop long, formats incompatibles, synchro absente, réseau saturé, disjoncteur qui saute. Chaque panne est expliquée, avec la solution. |
| **Progresser** | 64 missions classées en 18 thèmes, de « Première image » à la plénière complète, avec un indice si on bloque. |
| **Monter ses racks** | Un atelier pour visser les appareils, câbler l'arrière, tester sous tension, puis réutiliser le rack comme un appareil. |
| **Apprendre vite** | Un didacticiel d'une minute au premier lancement et un mémo toujours sous la main. |
| **Partir sans réseau** | Tout fonctionne hors ligne, et les plans restent sur l'appareil. |

## Captures

### Une régie complète qui tourne
![Une régie avec trois caméras, un mélangeur, un enregistreur et une diffusion sur Internet](docs/images/plan.png)

### Le diagnostic explique les pannes
![Deux erreurs et une alerte : câble SDI de 300 m trop long, enregistreur sans signal, caméra non synchronisée](docs/images/diagnostic.png)

### Des missions tirées du terrain
![La mission Plénière complète, avec l'objectif affiché au-dessus du plan](docs/images/mission.png)

### L'atelier de racks
| Monter | Câbler | Tester |
|:---:|:---:|:---:|
| ![Façade du rack en cours de montage](docs/images/rack-monter.png) | ![Arrière du rack avec ses câbles](docs/images/rack-cabler.png) | ![Rack sous tension, validé avec trois étoiles](docs/images/rack-tester.png) |

### Sur téléphone
<p align="center">
  <img src="docs/images/telephone-materiel.png" alt="Liste du matériel sur téléphone" width="30%">
  &nbsp;
  <img src="docs/images/telephone-plan.png" alt="Plan câblé sur téléphone" width="30%">
  &nbsp;
  <img src="docs/images/telephone-missions.png" alt="Liste des missions sur téléphone" width="30%">
</p>

## Installer

### Android
1. [Télécharger `video-lab.apk`](https://sigrlio.github.io/VIDEO-LAB/telechargement/video-lab.apk) (environ 340 Ko).
2. Ouvrir le fichier et autoriser l'installation depuis cette source si Android le demande.
3. Lancer Video Lab, même en mode avion.

L'APK ne se met pas à jour tout seul : pour une nouvelle version, il suffit de le télécharger et de l'installer par-dessus. Les sauvegardes sont conservées.

### iPhone et iPad
Ouvrir [l'app](https://sigrlio.github.io/VIDEO-LAB/) dans Safari, puis **Partager** et **Sur l'écran d'accueil**.

### PC et Mac
Ouvrir [l'app](https://sigrlio.github.io/VIDEO-LAB/) dans Chrome ou Edge, puis cliquer sur l'icône d'installation dans la barre d'adresse. On peut aussi l'utiliser directement dans l'onglet.

## Raccourcis utiles

| Raccourci | Action |
|---|---|
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> / <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Annuler / rétablir |
| <kbd>Ctrl</kbd> + <kbd>B</kbd> | Cacher ou montrer les volets |
| <kbd>Alt</kbd> pendant un déplacement | Désactiver l'aimantation |

## Sous le capot

JavaScript, Canvas et CSS, sans framework, sans dépendance et sans étape de build.

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css` | Structure et apparence |
| `app.js` | Interface, dessin du plan, gestes et sons |
| `sim.js` | Moteur de simulation : signaux, câbles, réussite des missions |
| `rackcore.js`, `racks.js`, `racks.css` | Atelier de racks |
| `tuto.js`, `haptics.js` | Didacticiel et vibrations |
| `data.json`, `icons.png` | Appareils, missions et dessins |
| `sw.js`, `manifest.webmanifest` | Installation et mode hors ligne |
| `telechargement/` | APK Android |
| `docs/images/` | Visuels de cette page |

## Développer

```bash
git clone https://github.com/Sigrlio/VIDEO-LAB.git
cd VIDEO-LAB
python3 -m http.server
```

Puis ouvrir <http://localhost:8000>. À chaque publication, augmenter `V` dans `sw.js` : sans cela, les appareils gardent l'ancienne version en cache.

L'historique des versions est dans le [CHANGELOG](CHANGELOG.md).

## Signaler un bug ou proposer une idée

[Ouvrir un ticket](https://github.com/Sigrlio/VIDEO-LAB/issues/new/choose) : un modèle guide la saisie.

## Licence

© 2026 Sigrlio, tous droits réservés. L'app est libre d'utilisation, mais le projet ne peut pas être copié ni republié sans autorisation. Détails dans [LICENSE](LICENSE).

---

<sub>Les noms de marques et de produits appartiennent à leurs propriétaires et servent uniquement à identifier le matériel simulé. Video Lab n'est affilié à aucun fabricant.</sub>
