---
sources:
  - easyOSC/Views/LogoPage.cs
  - easyOSC/Views/LogoPage.Tiles.cs
  - easyOSC/Lang/windows/pictures.txt
checked: cfbaaec6
---

# MÉDIAS

![La fenêtre MÉDIAS d'un layout](../images/fr/editors/media.webp){ .phone-shot }

Les images et les vidéos d'un [layout](edit.md) : son fond, l'image de son onglet, les images sur ses éléments. Ouvrez-la
depuis ⚙️ [LAYOUTS](../settings/layouts.md) : le carré à gauche de la ligne du layout, ou son menu ⋯.

!!! tip "Votre propre image de fond"
    Une image dessinée pour votre layout, derrière ses contrôles, pas à pas :
    [Votre propre image de fond](../tutorials/background-image.md).

## Ses tuiles { #its-tiles }

La fenêtre s'ouvre sur quatre tuiles, comme ⚙️ :

| Tuile | Sa pastille | Un toucher sur la tuile |
| --- | --- | --- |
| **VOS MÉDIAS** | - | vos images et vidéos |
| **ONGLET** | l'image sur l'onglet du layout, **On** ou **Off** | ses réglages |
| **ÉCRAN** | l'image sur l'écran du layout, **On** ou **Off** | ses réglages |
| **CONTRÔLES** | vos propres images sur les éléments, **On** ou **Off** | ses réglages |

Le bandeau d'une section montre **‹ RETOUR** à gauche et **ON** (vert) ou **OFF** (rouge) à droite : un toucher dessus
l'allume ou l'éteint, comme sa pastille. Une section éteinte montre ses réglages grisés. Un média posé sur une place
l'allume.

**APERÇU**, la carte au-dessus des tuiles : un toucher ouvre le layout tel qu'il sera, en grand, avec ses vrais éléments.
**AFFICHER LES CONTRÔLES** les montre ou les cache ; **‹ RETOUR** revient.

**↶** annule la dernière modification. **VALIDER** garde tout, **ANNULER** (ou **✕**) laisse tout comme avant.

## VOS MÉDIAS { #your-media }

![VOS MÉDIAS](../images/fr/editors/media-your-media.webp){ .phone-shot }

Toutes les images et vidéos que vous avez importées, partagées par tous les layouts. **IMPORTER** en fait venir une du
téléphone : une vidéo est d'abord convertie par le téléphone. **MINIATURES** ou **LISTE**.

- **⋯** sur un média ouvre son menu : **METTRE SUR L'ONGLET**, **METTRE SUR L'ÉCRAN**, **RECADRER L'IMAGE…**,
  **PRÉVISUALISER**, **RENOMMER**, **SUPPRIMER**, **RANGER DANS…**.
- **Maintenez** un média pour le faire glisser : sur un dossier, ou sur **ONGLET** / **ÉCRAN** dans le bandeau.
- **DOSSIERS** : **+ DOSSIER** en crée un ; **TOUT** montre tout ; maintenez un dossier pour le renommer ou le supprimer (ses
  médias restent).
- Un média supprimé part tout de suite ; **↶** le fait revenir avec ses places. Il n'est supprimé pour de bon qu'à
  **VALIDER**.

## ONGLET { #tab }

![ONGLET](../images/fr/editors/media-on-the-tab.webp){ .phone-shot }

L'image sur l'onglet du layout, dans l'en-tête.

1. **L'IMAGE** : son image et son nom, **CHANGER L'IMAGE**, **RECADRER**, **RETIRER L'IMAGE**. Retirée, l'onglet n'en montre
   plus - jamais celle de l'écran - jusqu'à ce que vous lui en mettiez une.
2. **PLACEMENT** : **AVANT LE TITRE** (l'image avant le nom de l'onglet) ou **ENTIER** (l'image remplit l'onglet). **TITRE** :
   le nom de l'onglet par-dessus une image entière, à cette opacité (0 % au départ).
3. **CADRAGE**, avec **ENTIER** : PAR DÉFAUT, AJUSTER DEDANS, AJUSTER DEHORS ou ÉTIRER POUR REMPLIR.

## ÉCRAN { #screen }

![ÉCRAN](../images/fr/editors/media-on-the-screen.webp){ .phone-shot }

L'image, ou une vidéo, sur l'écran du layout.

1. **L'IMAGE** : son image et son nom, **CHANGER L'IMAGE**, **RECADRER**, **RETIRER L'IMAGE** (la bibliothèque la garde ;
   l'écran montre alors sa COULEUR DE FOND seule, jamais l'image de l'onglet).
2. **CADRAGE** :

    | Ajustement | Fait |
    | --- | --- |
    | **PIXEL PARFAIT** | l'image à sa propre taille |
    | **AJUSTER DEDANS** | toute l'image, dans l'écran |
    | **AJUSTER DEHORS** | l'écran couvert, l'image coupée à ses bords |
    | **ÉTIRER POUR REMPLIR** | l'image couvre exactement l'écran sous les onglets : pour une image dessinée sur la capture du layout |

3. **APERÇU** : le résultat. Glissez le cadre pour placer l'image ; ses coins la redimensionnent. **IMAGE FAITE POUR** :
   PORTRAIT ou PAYSAGE.
4. **MÉLANGE AVEC LES CONTRÔLES** :

    | Réglage | Fait |
    | --- | --- |
    | **COULEUR DE FOND** | le fond du layout : la couleur de son onglet tant que vous n'en choisissez pas |
    | **POSITION DE L'IMAGE** | **FOND** : derrière les contrôles.<br>**PREMIER PLAN** : devant eux |
    | **OPACITÉ DU FOND**, **OPACITÉ DU PREMIER PLAN** | combien de l'image se voit |
    | **FUSION** | **NORMAL**, **ADDITIVE (LINEAR DODGE)**, **MULTIPLY** ou **OVERLAY** |
    | **OPACITÉ DES CONTRÔLES** | l'image derrière : combien des contrôles se voit |

L'image est faite pour l'écran standard ; le plein écran montre la même image, étirée à sa forme.

## CONTRÔLES { #controls }

![CONTRÔLES](../images/fr/editors/media-controls.webp){ .phone-shot }

Vos propres images sur les parties mobiles des éléments, sur chaque élément du layout. Une ligne par partie, chacune avec son
carré **CHARGER MÉDIA** ; une partie sans image est dessinée par le thème.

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

## EXPORTER LA CAPTURE DU LAYOUT DE L'ONGLET… { #export }

Sous les tuiles : une image du layout, pour dessiner votre propre fond dessus. Importez ensuite votre visuel avec **ÉTIRER
POUR REMPLIR**.

| Choix | Fait |
| --- | --- |
| **FOND** | **SANS FOND** : les contrôles seuls.<br>**AVEC FOND** : par-dessus l'image du layout |
| **ORIENTATION** | **PORTRAIT**, **PAYSAGE** ou **LES DEUX** - depuis IMAGE FAITE POUR ; le téléphone tourne un instant pour l'autre |
| **BARRE D'ONGLETS** | **SANS ONGLETS** ou **AVEC ONGLETS** |
