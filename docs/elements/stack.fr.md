---
sources:
  - easyOSC/Controls/StackSectionView.cs
  - easyOSC/Lang/elements/stack.txt
checked: c8d15ec5
---

# ![](../images/en/add/stack.png){ .add-icon } STACK

<div class="element-top" markdown>
![The STACK](../images/fr/elements/stack.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/stack-misc.webp){ .window-part }](../images/fr/elements/stack-misc.webp)
</div>

Une cue list sur un seul bouton : chaque appui joue la ligne suivante. Une ligne règle un élément : un fader monte ou
descend jusqu'à un niveau, un toggle s'allume, la face d'un [FIXTURE TEST](fixture-test.md) revient. Sa face montre combien
de lignes il contient.

## En jouer

Appuyez dessus : la ligne suivante se joue. Avec **AFFICHER LE BOUTON RESET**, le bouton se partage 1/3 - 2/3 :
[**RESET**](reset.md), à gauche, arrête la liste et efface sa face.

## La cue list

![Sa fenêtre EDIT : CE QUI SORT et la cue list](../images/fr/elements/stack-edit.webp){ .phone-shot }

Double clic dessus en EDIT : sa fenêtre contient la **CUE LIST**, une ligne par cue. **+ AJOUTER** en dessous ajoute une
ligne : un nouvel élément, ou **UN ÉLÉMENT DE CET ONGLET…** comme référence.

| Où vit l'élément d'une ligne | |
| --- | --- |
| **de l'onglet** (une référence, en vert) | l'élément reste sur l'onglet : le stack le joue, votre doigt le peut toujours |
| **rangé dans le stack** (en rouge) | l'élément n'est que dans le stack : il n'est pas sur l'onglet |

Le **⋯** d'une ligne déplace son élément : **VERS L'ONGLET, GARDER UNE RÉFÉRENCE**, **VERS L'ONGLET, HORS DU STACK**,
**DISSOCIER (il reste sur l'onglet)**, **DÉPLACER DANS LE STACK (il quitte l'onglet)**. Tenez un instant la poignée d'une ligne, puis glissez-la pour
changer sa place.

## Une ligne

| Réglage | Ce qu'il fait |
| --- | --- |
| **GO** | quand elle se joue : **À L'APPUI**, **APRÈS ↑** (une fois la ligne du dessus finie), **AVEC ↑** (en même temps qu'elle) ou **GO** : elle attend l'appui suivant, comme une liste de cues. Chaque appui joue le GO suivant ; un appui pendant que des lignes se jouent lance le GO suivant, ce qui joue continue. Le bouton dit le suivant, *GO 2 / 5*, et RESET revient au début. |
| son ACTION | ce qu'elle fait à son élément : l'**APPUI**, le **RELÂCHEMENT** ou l'**APPUI + RELÂCHEMENT** d'un trigger, l'état d'un toggle, un niveau |
| **TEMPS**, **MIN**, **MAX**, **COURBE** | une transition : combien de temps, d'où, jusqu'où, et sa forme |
| **WAIT** | une pause avant qu'elle se joue |
| **CAPTURER** | la face d'un FIXTURE TEST gardée telle qu'elle est maintenant, remise quand la ligne se joue. **ÉDITER L'ÉTAT** la change en direct ; ANNULER la remet comme avant. |

Un élément piloté par un capteur : pendant que le stack joue sa ligne, c'est le stack qui le pilote et le capteur attend ;
une fois la ligne finie, le capteur le pilote à nouveau.

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **APPUYÉ PENDANT QU'IL TOURNE** | **STOP**, **IGNORER** ou **REDÉMARRER** : ce que fait un appui pendant que des lignes se jouent encore |
| **DÉPLIER** / **TOUT REPLIER** | chaque ligne ouverte en entier, ou sur une seule rangée |
| **AFFICHER LE BOUTON RESET** | le RESET sur le tiers gauche du bouton |
| **ARRÊT APRÈS LE DERNIER GO** | désactivé : l'appui après le dernier GO rejoue la liste depuis le début. Activé : rien jusqu'au RESET. |
