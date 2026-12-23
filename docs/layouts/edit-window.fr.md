---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Lang/windows/edit.txt
checked: 87affaa8
---

# La fenêtre EDIT

![A FADER's EDIT window](../images/fr/editors/edit-window.webp){ .phone-shot }

Double clic sur un élément en EDIT : sa fenêtre s'ouvre. La fenêtre de chaque élément a les mêmes parties, dans le même
ordre, si bien qu'un réglage est toujours au même endroit. Une partie qu'un élément n'utilise pas n'est pas affichée.

| Partie | Ce qu'elle contient |
| --- | --- |
| **NOM** | le nom de l'élément, et donc son [adresse](../osc/messages.md#the-address) |
| **COULEUR** | sa couleur, puis **FOND**, **TEXTE**, **ACCENT** et **BORDURE**, chacun sur son propre carré : voir [le sélecteur de couleur](colour-picker.md) |
| la partie propre à l'élément | ce que seul ce type a : le tempo d'un [LFO](../elements/lfo.md), la cue list d'un [STACK](../elements/stack.md), l'appareil d'un bouton [TCP](../elements/tcp.md)... |
| **OSC** | [ce qu'il envoie](../osc/messages.md) : MIN, MAX, PAR DÉFAUT, **CE QUI SORT**, **FORCER L'ADRESSE** et **LEARN** |
| **BLUETOOTH** | ce qu'il envoie à un ordinateur en Bluetooth, pour les éléments qui le peuvent |
| **DMX** | son patch : **UNIVERS**, **CANAL**, **16 BITS** (éteint au départ). Un canal déjà pris par un autre élément d'un onglet est signalé en rouge, avec le nom de cet onglet ; un canal d'un layout sur aucun onglet est signalé à part. Voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | ce qu'il envoie en MIDI par le NODE : CC ou NOTE |
| **CAPTEURS** | le capteur du téléphone qui le pilote, choisi sous **ASSOCIER À UN AXE DE CAPTEUR** (**AUX MOUVEMENTS DU TÉLÉPHONE** pour un pad ou une SPHERE, **À UN CAPTEUR** pour un TIMECODE) - voir [le tutoriel de la boussole](../tutorials/wheel-on-compass.md) |
| **DIVERS** | le reste : un interrupteur de capteur sur l'élément, ce que [**RESET**](../elements/reset.md) lui fait, **RETOUR AU RELÂCHEMENT**, **GARDER LE FOCUS**, **RECEVOIR LE RETOUR OSC** |

Sa première ligne dit le type de l'élément, avec son icône. Pour un élément d'une famille, **⇄ CHANGER EN** à côté en fait
un autre de cette famille : [TRIGGER](../elements/trigger.md) et [TOGGLE](../elements/toggle.md) ; [FADER](../elements/fader.md),
[POTARD](../elements/knob.md) et [ROUE](../elements/wheel.md) ; [X/Y PAD](../elements/xy-pad.md) et
[POLAR PAD](../elements/polar-pad.md). Il garde son nom, ses messages, son patch, son MIDI, ses couleurs et sa place ;
**↶** le reprend, **ANNULER** ne garde rien. Voir [Changer un élément en un autre](../tips/change-to.md).

**RÉGLAGE**, en haut à droite, pour la plupart des éléments : coché, l'élément est dessiné seul par-dessus la fenêtre et suit
chaque changement.

En bas, **VALIDER** garde tous les changements et **ANNULER** laisse l'élément comme il était. Tant que la fenêtre est ouverte,
les réglages d'un capteur font déjà bouger l'élément en direct : VALIDER les garde, ANNULER les reprend.

## LEARN

**LEARN**, à côté de FORCER L'ADRESSE, ouvre une fenêtre qui écoute sur le [PORT DE RÉCEPTION](../settings/osc.md#port-and-root-path) tant qu'elle
est ouverte : envoyez un message depuis votre programme, cliquez sur sa ligne, et son adresse devient celle de
l'élément - son argument aussi :

- le type entendu (INTEGER, FLOAT...) ;
- un [FADER](../elements/fader.md), un POTARD ou un X/Y PAD : MIN et MAX d'après les valeurs entendues ;
- un [TRIGGER](../elements/trigger.md) : la valeur qu'il envoie à l'appui ;
- un [TOGGLE](../elements/toggle.md) : ON la valeur entendue, OFF l'autre.

**RECEVOIR LE RETOUR OSC** s'active ; **ANNULER** défait tout. Avec plusieurs éléments sélectionnés, la valeur apprise compte
comme tapée : son **PAS** numérote chaque élément, comme celui du retour.

## Plusieurs éléments

Avec plusieurs éléments sélectionnés, la fenêtre les règle tous à la fois : voir
[Éditer plusieurs éléments à la fois](../tips/multiple-selection.md).

## Tous les nouveaux éléments pareils

La fenêtre peut aussi régler ce avec quoi chaque nouvel élément d'un type commence : voir
[Les réglages par défaut d'un élément](../tips/element-defaults.md).
