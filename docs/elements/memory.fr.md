---
sources:
  - easyOSC/Views/EditControlPopup.Memory.cs
  - easyOSC/Controls/PadButton.Memory.cs
  - easyOSC/Models/Memory.cs
  - easyOSC/Lang/elements/memory.txt
checked: 571b9a76
---

# ![](../images/en/add/memory.png){ .add-icon } MEMORY

<div class="element-top" markdown>
![The MEMORY](../images/fr/elements/memory.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/memory-osc.webp){ .window-part }](../images/fr/elements/memory-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/memory-misc.webp){ .window-part }](../images/fr/elements/memory-misc.webp)
</div>

Un bouton qui garde les valeurs d'un layout et les rappelle toutes : un pour l'intro, un pour le couplet, un pour le refrain.
Autant que vous voulez sur un layout. Tout le reste est celui d'un [TRIGGER](trigger.md) : sa couleur, son image, son texte, le DMX, le MIDI, les capteurs.

## En faire un { #make-one }

1. Réglez vos éléments comme vous les voulez.
2. **EDIT**, puis + AJOUTER, **MEMORY**.
3. Double clic dessus, touchez **CAPTURER LES VALEURS**, puis **VALIDER**.

Hors d'EDIT, touchez-le : chaque élément rejoint sa valeur, et envoie en chemin. Un élément pris entre-temps reste sous votre doigt.

## Ses réglages en EDIT { #its-settings-in-edit }

| Réglage | Ce qu'il fait |
| --- | --- |
| **CE QU'ELLE GARDE** | **TOUT LE LAYOUT**, ou **UNE SÉLECTION** : cochez les éléments qu'elle rappelle |
| **CAPTURER LES VALEURS** | prend les valeurs du moment ; la ligne dessous dit quels éléments sont gardés |
| **TRANSITION** | le temps que met chaque élément à rejoindre sa valeur, de 0 à 10 s. 0 : tout de suite. Sa **COURBE** dessous : comment il y va |
| **MAINTENIR POUR CAPTURER** | éteint au départ. Allumé : le bouton maintenu une seconde capture à nouveau, sans EDIT ; un appui bref rappelle toujours |
| **COUPER LES CAPTEURS** | allumé au départ, comme [RESET](reset.md) : un capteur actif reprendrait la valeur |
| **ENVOYER L'OSC** | éteint au départ : elle ne fait que rappeler ses valeurs. Allumé : elle envoie comme un TRIGGER |

## Ce qu'elle retient { #what-it-keeps }

La valeur d'un fader, d'un potard, d'une roue, d'un encodeur, d'un pad, d'une couleur, d'une sphère, d'un toggle, le ON d'un LFO, la lumière d'un FIXTURE TEST.
Jamais une action : un TRIGGER, un bouton TCP, une touche INFRAROUGE, KEYS, un STACK. Ni un TIMECODE, qui tourne.

## Depuis un STACK { #from-a-stack }

Une ligne de [STACK](stack.md) qui joue une MEMORY la rappelle : tout un spectacle, un état après l'autre.
