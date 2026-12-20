---
sources:
  - easyOSC/Platforms/Windows/MainPage.RightClick.cs
  - easyOSC/Platforms/Windows/TcpFunctionsPanel.cs
  - easyOSC/Platforms/Windows/PcLockPage.cs
  - easyOSC/Models/WheelTurn.cs
checked: 2d755c65
---

# easyOSC pour Windows

![Un layout en EDIT, les fonctions d'un appareil à sa gauche](../images/fr/windows/functions.webp){ .pc-shot }

La même app que sur le téléphone, dans une fenêtre : les mêmes [layouts](../layouts/edit.md), les mêmes éléments, les mêmes réglages. Voici ce
qu'une souris et un clavier ajoutent. Téléchargez-la dans [Logiciels](../downloads/software.md) ; ce que chaque version a
apporté : [Changelogs](../changelogs-windows.md).

<div class="clear"></div>

## Le premier démarrage

easyOSC pour Windows s'ouvre une fois, avec votre téléphone :

1. Ouvrez-le : il montre un QR code.
2. Sur un téléphone avec **easyOSC Pro 2.0.1 ou plus récent** : ⚙️ [NODE](../settings/node.md), **APPAIRAGE NODE** › **SCANNER UN QR**.
3. Tapez le code que le téléphone affiche, puis **DÉVERROUILLER**. Cet ordinateur reste ouvert ensuite.

## La molette

Sur un fader, un knob ou une roue, la molette de la souris le déplace :

| Molette | Chaque cran |
| --- | --- |
| seule | 2 % |
| avec **Ctrl** | 0,2 % |
| avec **Maj** | 4 % |
| sur un [ENCODEUR](../elements/encoder.md) | un pas |

## Le clic droit

**Sur un onglet** : ses **PARAMÈTRES…**, ses **MÉDIAS…**, **EXPORTER…**, **ENREGISTRER SOUS…**, **SUPPRIMER LE LAYOUT…**, puis **ONGLET** en ajoute un et
**RETIRER L'ONGLET** enlève celui-ci, tout de suite.

![Le clic droit sur un onglet](../images/fr/windows/tab-menu.webp){ .pc-shot }

**Sur le layout** : les paramètres de l'onglet, et **AJOUTER** pose un élément là où vous avez cliqué. Sur un élément, en EDIT : **MODIFIER…**,
**DUPLIQUER**, **SUPPRIMER**.

**Sur une image de [MÉDIAS](../layouts/media.md)** : son menu.

<div class="clear"></div>

## Appui long, glisser

- Gardez le bouton enfoncé sur un onglet, un layout ou un élément de + AJOUTER : le même menu qu'avec un doigt sur le téléphone.
- Glissez un **⋮⋮** pour ranger une liste dans votre ordre, une image de MÉDIAS sur l'onglet, l'écran ou un dossier.

## Les fonctions d'un appareil { #functions }

En EDIT, clic droit sur le layout : **FONCTIONS D'UN APPAREIL…** ouvre une liste à sa gauche.

1. Choisissez l'appareil et son adresse. Ils sont déjà remplis si le layout a un bouton [TCP](../elements/tcp.md).
2. **SNIFF** demande à l'appareil ce qu'il a : ses entrées, ses presets, par leur nom.
3. Glissez une ligne sur un bouton TCP : il fait cela maintenant. Sur une place vide, un nouveau bouton est créé, déjà réglé.

Ou cliquez sur la ligne, puis sur le bouton. [Ctrl+Z](../tips/undo.md) l'annule.

## Le clavier

**Ctrl+E** pour EDIT, **Ctrl+Z** et **Ctrl+Y** dans chaque fenêtre qui a un ↶, une lettre par élément : voir
[Raccourcis clavier](../tips/keyboard-shortcuts.md).

## Un layout pour un téléphone { #screen }

Clic droit sur son onglet, **PARAMÈTRES…**, **ÉCRAN** : choisissez votre téléphone, ou **SAISIR UNE TAILLE**. Le layout s'affiche alors à cette forme,
comme il sera sur le téléphone.
