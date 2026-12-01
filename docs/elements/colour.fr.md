---
sources:
  - easyOSC/Controls/ColourPadView.cs
  - easyOSC/Lang/elements/colour.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/fr/add/colour.png){ .add-icon } COLOUR

<div class="element-top" markdown>
![The COLOUR](../images/fr/elements/colour.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/colour-osc.webp){ .window-part }](../images/fr/elements/colour-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/colour-misc.webp){ .window-part }](../images/fr/elements/colour-misc.webp)
</div>

Un [sélecteur de couleur](../layouts/colour-picker.md) pour une lumière ou un programme : un carré pour la nuance et une bande
pour la teinte. Vous choisissez une couleur ; il envoie du rouge, du vert et du bleu.

## En jouer

- la **bande** à sa droite : la teinte, du rouge jusqu'au rouge à nouveau ;
- le **carré** : la force de la couleur (en largeur) et sa luminosité (en hauteur).

Un doigt garde la partie où il a commencé : glisser du carré vers la bande ne change pas la teinte.

## Ce qu'il envoie

Le rouge, le vert et le bleu dans **un seul message**, trois floats de 0 à 1 par défaut : `/easyOSC/COLOUR 1.0 0.5 0.0`.
Chaque canal a sa propre VALEUR : un float de 0 à 1, un niveau DMX (0 - 255) ou un pourcentage. Un message par canal est
possible aussi : voir [Les messages OSC](../osc/messages.md#the-values-form).

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **PAR DÉFAUT** | la couleur sur laquelle il démarre, et où [RESET](reset.md) le ramène. Vide = blanc. |
| **RECEVOIR LE RETOUR OSC** | ce qui revient à son adresse règle la couleur, sans jamais être renvoyé |

## DMX et capteurs

| | |
| --- | --- |
| **DMX** | trois canaux à partir de son CANAL. **ORDRE** doit correspondre à l'appareil (RGB, GRB, BGR), sinon le rouge et le bleu sont inversés. Voir [⚙️ DMX](../settings/dmx.md). |
| **CAPTEURS** | **ASSOCIER AUX MOUVEMENTS DU TÉLÉPHONE**.<br>**AXE · TOUS** : une seule source fait bouger R, G et B ensemble ;<br>**SÉPARÉS** : chacun son propre capteur. Sa bande de nom est son interrupteur CAPTEUR ON / OFF. |
