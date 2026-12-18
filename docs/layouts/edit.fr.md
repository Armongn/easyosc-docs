---
sources:
  - easyOSC/MainPage.xaml
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/windows/main.txt
checked: d164d6d5
---

# Les layouts et EDIT

Un [**layout**](edit.md) est une page de contrôles sur une grille. Chaque onglet en affiche un. **EDIT**, en haut à droite, passe
l'onglet que vous regardez en mode édition ; cliquez à nouveau dessus pour jouer.

## Sélectionner

| Pour | Faites |
| --- | --- |
| Sélectionner un élément | cliquez dessus |
| En sélectionner plusieurs | tracez un cadre autour d'eux sur une partie vide de la grille, ou cliquez sur **+** dans la [barre de sélection](edit-bar.md#the-selection-bar), puis sur chaque élément |
| Vider la sélection | cliquez sur une partie vide de la grille |
| Ouvrir la fenêtre d'un élément | double clic dessus |

## Déplacer et redimensionner

1. Sélectionnez l'élément.
2. Faites-le glisser à sa nouvelle place : il s'aligne sur la grille.
3. Faites glisser l'une des poignées sur ses côtés ou ses coins pour le redimensionner.

## La barre d'édition

![La barre d'édition](../images/fr/editors/edit-bar-strip.webp){ .bar-shot }

Toujours à l'écran en EDIT, en bas. **⌃** la met en haut, **⌄** la remet en bas.

| Bouton | Fait |
| --- | --- |
| **+ AJOUTER…** | ajoute un élément : [le menu + AJOUTER](edit-bar.md#the-add-menu), la liste des [éléments](../elements/index.md) |
| **ENREGISTRER** | confirme que le layout est enregistré : chaque changement est enregistré au moment où vous le faites |
| **ENREGISTRER SOUS…** | enregistre une copie du layout sous un nouveau nom |
| **↶** | annule le dernier changement |

## La barre de sélection { #the-selection-bar }

![La barre de sélection](../images/fr/editors/selection-bar.webp){ .bar-shot }

Au-dessus de la [barre d'édition](edit-bar.md) tant que quelque chose est sélectionné.

| Bouton | Fait |
| --- | --- |
| le nom | l'élément sélectionné, ou combien il y en a |
| **▢** | carré ou rond ; gardez le doigt dessus pour [l'arrondi des coins](../tips/rounded-corners.md) |
| **⊙** | allumé (par défaut) : l'élément garde un doigt qui a commencé sur lui. Éteint : ce qui est sous le doigt répond, et un pouce qui balaie une rangée de faders règle chacun d'eux. C'est le **GARDER LE FOCUS** de l'élément ([fenêtre EDIT](edit-window.md)) |
| **V\|H** | couche un fader sur le côté, ou le redresse |
| **⧉** | duplique la sélection |
| **+** | ajoute à la sélection les prochains éléments sur lesquels vous cliquez |
| **🗑** | supprime la sélection |

## Régler un élément

Double clic dessus : [sa fenêtre](edit-window.md) contient son nom, ses [couleurs](colour-picker.md),
[ce qu'il envoie](../osc/messages.md), son patch DMX et ses capteurs. **VALIDER** garde les changements, **ANNULER** le laisse
comme il était.

Avec plusieurs éléments sélectionnés, leur fenêtre les règle tous à la fois : le NOM devient un préfixe, chaque élément garde
un numéro, dans l'ordre où vous les avez sélectionnés (un `#` dans le NOM est la place du numéro : `CH_#_G` donne `CH_1_G`, `CH_2_G`...).

## Les onglets intégrés { #the-built-in-tabs }

**STAGE**, **SHOW CONTROL** et **GAMEPAD** s'éditent aussi : les noms de leurs éléments et ce qu'ils envoient. Ils ne peuvent
pas être copiés dans un layout à vous ; un layout à vous commence par **+ NOUVEAU LAYOUT** dans [⚙️ **LAYOUTS**](../settings/layouts.md).

!!! note "Dans l'édition de base"
    L'édition de base garde un seul layout à vous, MON LAYOUT. **ENREGISTRER SOUS…** et **+ NOUVEAU LAYOUT** demandent easyOSC Pro.
