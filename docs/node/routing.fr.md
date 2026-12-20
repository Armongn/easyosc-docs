---
sources:
  - easyOSCNode/RoutingPage.cs
  - easyOSCNode/CrosspointMatrix.cs
  - easyOSC/Lang/windows/node.txt
checked: 870a14ef
---

# ROUTAGE MIDI

![ROUTAGE MIDI](../images/fr/node/routing.webp){ .pc-shot }

Envoie les appareils [MIDI](../glossary.md#midi) de cet ordinateur à d'autres ordinateurs où tourne easyOSCNode, et
retour : un contrôleur branché sur un ordinateur joue sur un autre. Pensez à lancer un node sur les ordinateurs cibles.

La première fois, les deux ordinateurs affichent le même code : **ACCEPTER** des deux côtés. Une fois relié, l'autre
ordinateur peut aussi envoyer de l'OSC, du DMX et du TCP par celui-ci, et scanner son réseau.

Ce qui arrive est à gauche, ce qui part est à droite ; dans une fenêtre étroite, l'un au-dessus de l'autre.

## RÉCEPTION { #receiving }

Chaque appareil qui arrive d'un autre ordinateur (**DE**), et où il arrive : **son propre port**, créé par le node, ou une
sortie MIDI que vous choisissez. Choisissez ce port dans vos programmes.

<div class="clear"></div>

## ENVOI { #sending }

Une ligne par appareil MIDI de cet ordinateur, une colonne par ordinateur : cochez une case pour y envoyer cet appareil.
Orange : l'ordinateur n'est pas joint. Les téléphones reliés à ce node, et les manettes de [GAMEPAD](gamepad.md) qui
envoient, ont leur ligne aussi. Le point vert de l'onglet : un appareil est routé.
Sous les cases, la liaison de l'appareil sous la souris est écrite en toutes lettres : où il va, et quelle réponse lui revient.

| Colonne | Ce qu'elle fait |
| --- | --- |
| **RÉPONSE DE** | l'ordinateur dont la réponse (lumières, faders motorisés) revient à l'appareil |
| **OSC** | le MIDI de l'appareil envoyé en OSC à la **CIBLE OSC** (IP:port) : `/midi/1/note/60`, `/midi/1/cc/7`, `/midi/1/pitch`... Cliquez sur son en-tête pour la régler. Aucun node n'est nécessaire pour l'OSC. |

## Les adresses et les listes { #the-addresses-and-the-lists }

| Réglage | Ce qu'il fait |
| --- | --- |
| **+ ADRESSE** | l'adresse IP d'un ordinateur où tourne easyOSCNode et qui n'est pas trouvé tout seul.<br>La **loupe** dans le champ liste les machines trouvées par [SCAN RÉSEAU](scan.md) : choisissez-en une, puis **+ ADRESSE**. Une pastille jaune : un node tourne sur cette machine. |
| **MASQUER LES APPAREILS NON BRANCHÉS** | ils quittent les listes ; leurs routes sont gardées pour leur retour |
| **OUBLIER** | abandonne les routes d'un appareil : comme un appareil jamais rencontré |
