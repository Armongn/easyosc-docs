---
sources:
  - easyOSC/Views/EditControlPopup.Navigation.cs
  - easyOSC/Models/Navigation.cs
  - easyOSC/Lang/elements/navigation.txt
checked: e8f25a49
---

# ![](../images/en/add/navigation.png){ .add-icon } NAVIGATION

Un bouton qui ouvre un autre layout : le chemin d'un écran à l'autre dans une [PRÉSENTATION](../settings/lock.md#presentation).
Tout le reste est celui d'un [TRIGGER](trigger.md) : sa couleur, son image, son texte, le DMX, le MIDI, les capteurs.

## En jouer { #play-it }

Touchez-le : il ouvre là où il va. Hors verrouillage, il ouvre l'onglet qui porte le layout, et le dit quand aucun onglet ne
le porte. Verrouillé en PRÉSENTATION, le layout lui-même, en plein écran. Un layout quitté continue d'envoyer, comme un onglet
qui n'est pas affiché.

Verrouillé en PRÉSENTATION, **gardez le doigt 3 s sur un bouton NAVIGATION** pour ouvrir DÉVERROUILLER.

## Ses réglages en EDIT { #its-settings-in-edit }

| Réglage | Ce qu'il fait |
| --- | --- |
| **VA VERS** | **UN LAYOUT** (à choisir), **HOME** (le layout choisi comme HOME dans ⚙️ VERROUILLAGE, PRÉSENTATION) ou **RETOUR** (l'écran d'avant : le même bouton se copie partout) |
| **NOM** | vide, le bouton montre où il mène : HOME, RETOUR ou le nom du layout. **AUTO** à côté remet ce nom |
| **ENVOYER L'OSC** | éteint au départ : il ne fait que changer d'écran. Allumé : il envoie comme un TRIGGER |

Un layout renommé : chaque bouton qui y menait suit, et HOME aussi.

!!! note "Dans l'édition de base"
    + AJOUTER n'a pas NAVIGATION : il demande easyOSC Pro. Celui qui est déjà dans un layout marche.
