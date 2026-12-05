---
sources:
  - easyOSC/Views/LogoPage.cs
  - easyOSC/Lang/windows/pictures.txt
checked: 8ab79c34
---

# MÉDIAS

![A layout's MEDIA window](../images/fr/editors/media.webp){ .phone-shot }

Les images et les vidéos d'un [layout](edit.md) : son fond, son logo, les images sur ses éléments. Ouvrez-la depuis ⚙️
[LAYOUTS](../settings/layouts.md) : le carré à gauche de la ligne du layout.

!!! tip "Votre propre image de fond"
    Une image dessinée pour votre layout, derrière ses contrôles, pas à pas :
    [Votre propre image de fond](../tutorials/background-image.md).

## VOS MÉDIAS { #your-media }

![VOS MÉDIAS](../images/fr/editors/media-your-media.webp){ .phone-shot }

Toutes les images et vidéos que vous avez importées, partagées par tous les layouts. **+ IMPORTER** en fait venir une du
téléphone : une vidéo est d'abord convertie par le téléphone.

Gardez le doigt sur l'une d'elles (ou sur son ⋯) pour son menu : **METTRE SUR L'ONGLET**, **METTRE SUR L'ÉCRAN**,
**RECADRER L'IMAGE…**, **PRÉVISUALISER**, **RENOMMER**, **SUPPRIMER**. Ou faites-la glisser sur un carré **CHARGER MÉDIA**.

**EXPORTER LA CAPTURE DU LAYOUT DE L'ONGLET…** : une image du layout, pour dessiner votre propre fond dessus.

| Choix | Fait |
| --- | --- |
| **FOND** | **SANS FOND** : les contrôles seuls.<br>**AVEC FOND** : par-dessus l'image du layout |
| **TAILLE D'ÉCRAN** | **STANDARD**, **PLEIN ÉCRAN** (une autre résolution) ou **LES DEUX** |
| **BARRE D'ONGLETS** | **SANS ONGLETS** ou **AVEC ONGLETS** |

## METTRE SUR L'ONGLET { #put-on-the-tab }

![METTRE SUR L'ONGLET](../images/fr/editors/media-on-the-tab.webp){ .phone-shot }

Cochez-la : l'image va sur l'onglet du layout, dans l'en-tête. Son carré **CHARGER MÉDIA**, à droite de la section, prend
l'image.

Maintenez le carré appuyé pour son menu : **CHANGER L'IMAGE**, **RECADRER**, **RETIRER L'IMAGE**. Retirée, l'onglet n'en
montre plus - jamais celle de l'écran - jusqu'à ce que vous lui en mettiez une.

| Choix | Fait |
| --- | --- |
| **AVANT LE TITRE** | l'image avant le nom de l'onglet |
| **ENTIER** | l'image remplit l'onglet.<br>Son ajustement : PAR DÉFAUT, AJUSTER DEDANS, AJUSTER DEHORS ou ÉTIRER POUR REMPLIR.<br>**TITRE** : le nom de l'onglet par-dessus l'image, à cette opacité (0 % au départ) |

## METTRE SUR L'ÉCRAN { #put-on-the-screen }

![METTRE SUR L'ÉCRAN](../images/fr/editors/media-on-the-screen.webp){ .phone-shot }

Cochez-la : l'image, ou une vidéo, sur l'écran du layout. Deux carrés : **STANDARD** et **PLEIN ÉCRAN** (le layout sur tout
l'écran), chacun son image. L'aperçu, au bas de la section, montre le résultat.

Maintenez un carré appuyé pour son menu : **CHANGER L'IMAGE**, **RECADRER**, **RETIRER L'IMAGE**. RETIRER L'IMAGE l'enlève
(la bibliothèque la garde) et éteint l'écran ; recoché, l'écran montre sa COULEUR DE FOND seule, jamais l'image de
l'onglet, jusqu'à ce que vous y en mettiez une.

| Réglage | Fait |
| --- | --- |
| **COULEUR DE FOND** | le fond du layout : la couleur de son onglet tant que vous n'en choisissez pas |
| **POSITION DE L'IMAGE** | **FOND** : derrière les contrôles.<br>**PREMIER PLAN** : devant eux |
| **OPACITÉ DU FOND**, **OPACITÉ DU PREMIER PLAN** | combien de l'image se voit |
| **FUSION** | **NORMAL**, **ADDITIVE (LINEAR DODGE)**, **MULTIPLY** ou **OVERLAY**.<br>Image derrière : les contrôles sur l'image.<br>Image devant : l'image sur les contrôles |
| **OPACITÉ DES CONTRÔLES** | l'image derrière : combien des contrôles se voit |
| **PIXEL PARFAIT** | l'image à sa propre taille |
| **AJUSTER DEDANS** | toute l'image, dans l'écran |
| **AJUSTER DEHORS** | l'écran couvert, l'image coupée à ses bords |
| **ÉTIRER POUR REMPLIR** | l'image couvre exactement l'écran sous les onglets : pour une image dessinée sur la capture du layout |

## IMAGES PERSONNALISÉES DES CONTRÔLES { #custom-images-for-controls }

![IMAGES PERSONNALISÉES DES CONTRÔLES](../images/fr/editors/media-controls.webp){ .phone-shot }

Cochez-la : vos propres images sur les parties mobiles des éléments, sur chaque élément du layout. Une ligne par partie,
chacune avec son carré **CHARGER MÉDIA** ; une partie sans image est dessinée par le thème.

| Élément | Ses parties |
| --- | --- |
| [FADER](../elements/fader.md) | **BARRE** |
| [X/Y PAD](../elements/xy-pad.md) | **BARRES**, **POINT** |
| [POLAR PAD](../elements/polar-pad.md) | **LIGNE**, **POINT** |
| [POTARD](../elements/knob.md), [ROUE](../elements/wheel.md) | **POIGNÉE** |
| [ENCODEUR](../elements/encoder.md) | **ANNEAU EXTÉRIEUR**, **ANNEAU INTÉRIEUR** (**MÊME IMAGE POUR LES DEUX**) |
| [TRIGGER](../elements/trigger.md) | **APPUI**, **RELÂCHEMENT** |
| [TOGGLE](../elements/toggle.md) | **ON**, **OFF** |

Sous les lignes, pour toutes les images :

| Réglage | Fait |
| --- | --- |
| **AU-DELÀ DES BORDS** | les images peuvent dépasser les bords de leur élément.<br>Décoché : gardées dedans |
| **OMBRE PORTÉE** | une ombre sous chaque image : sa couleur, son opacité, son angle (0 en haut, 90 à droite), sa distance et sa taille |
