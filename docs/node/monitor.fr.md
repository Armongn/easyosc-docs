---
sources:
  - easyOSCNode/MonitorPage.cs
  - easyOSCNode/MonitorDmx.cs
  - easyOSCNode/MonitorLines.cs
  - easyOSC/Models/DmxMonitor.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# MONITEUR

![MONITEUR, son onglet DMX](../images/fr/node/dmx.webp){ .pc-shot }

Ce qui entre dans cet ordinateur et ce qui en sort, en quatre onglets : **OSC** en vert, **DMX** en jaune, **MIDI** en rose,
et [**GAMEPAD**](gamepad.md) en violet. Il écoute tout seul l'onglet affiché, et plus rien une fois fermé.

Pour en surveiller deux à la fois, sortez un onglet : [un onglet dans sa propre fenêtre](index.md#own-window). **EFFACER**
vide ce qui est affiché.

<div class="clear"></div>

## DMX

Qui envoie de l'[Art-Net](../glossary.md#art-net) ou du sACN, et quoi. Il marche à côté du logiciel du spectacle sur le même
ordinateur : les deux entendent, peu importe lequel a été ouvert en premier.

**Voir ce qu'un logiciel envoie :**

1. Ouvrez **MONITEUR**, puis **DMX**. Chaque logiciel, console ou téléphone qui envoie a sa ligne, avec ses univers.
2. Cliquez sur sa ligne : les deux écrans ne montrent que lui.
3. Cliquez sur un univers, à gauche : ses 512 canaux s'affichent à droite.
4. Cliquez sur un canal : ses 10 dernières secondes se dessinent au-dessus.

| Partie | Ce qu'elle fait |
| --- | --- |
| **IP**, **PORT** | où il écoute : `0.0.0.0` (toutes les adresses de cet ordinateur) et `6454` (Art-Net) au départ. La loupe liste les adresses de cet ordinateur. |
| **DMX DÉTECTÉ SUR** | qui envoie, une ligne chacun : un programme de cet ordinateur, une autre machine, un téléphone par le NODE. Ses univers, ses paquets par seconde. Cliquez sur une ligne pour ne voir que celui-là. |
| **GRILLE**, **TABLEAU** | 512 univers à gauche, les canaux de l'univers choisi à droite, en grille ou en tableau |
| **TOUT** | à gauche, tous les canaux des 512 univers d'un coup : [plus bas](#everything) |
| **‹** **›** | les 512 univers d'avant, ou d'après. Ou tapez un univers puis ENTRÉE. |
| **%** | les valeurs en %, au lieu de 0-255 |
| **ALLUMÉ QUAND** | ce qui allume un univers : un canal au-dessus de 0, un paquet reçu, ou une valeur qui change |
| **CANAL … · LES 10 DERNIÈRES SECONDES** | la courbe du canal sur lequel vous avez cliqué |

Les flèches du clavier se déplacent dans les grilles. Des valeurs en gris : celui-là n'envoie plus.

### TOUT { #everything }

![MONITEUR, DMX : TOUT, 512 univers d'un coup](../images/fr/node/dmx-all.webp){ .pc-shot }

512 univers en une image : une case chacun, un point par canal, du noir (0) au jaune (255). Un coup d'œil dit ce qui bouge,
et où. La souris dit le canal qu'elle survole ; cliquez sur une case, ses canaux s'affichent à droite.

<div class="clear"></div>

### Rien n'arrive ? { #nothing-comes }

La ligne orange, en bas, dit pourquoi :

| Elle dit | Que faire |
| --- | --- |
| *Rien ne vient de …* | le logiciel n'envoie rien, ou à une seule adresse : réglez-le sur l'adresse que donne la ligne |
| *… n'est pas une adresse de ce PC* | un logiciel n'entend que ce qui arrive sur son ordinateur : choisissez `0.0.0.0` |
| *… n'entend que ce qui lui est envoyé sur ce PC* | `127.0.0.1` n'entend jamais ce qui part à tout le monde : choisissez `0.0.0.0` |
| *Wi-Fi saturé* | un logiciel inonde le Wi-Fi en broadcast : utilisez un câble, ou envoyez à une adresse précise |

## OSC

![MONITEUR, son onglet OSC](../images/fr/node/osc.webp){ .pc-shot }

**←** est ce qui arrive sur l'**IP** et le **PORT** tapés (`0.0.0.0` et `13000`, le port d'envoi de l'app, au départ) ;
**→** est ce que le node envoie. Une ligne par adresse, son débit et son compte à gauche.

Un port que le logiciel du spectacle écoute déjà, sur cet ordinateur, ne peut pas être écouté ici aussi. Et ce port reste
occupé tant que l'onglet est ouvert.

<div class="clear"></div>

| Bouton | Ce qu'il fait |
| --- | --- |
| **HEURE** | chaque message sur sa ligne, avec l'heure où il est arrivé, à la milliseconde |
| **FILTRE** | seulement les lignes qui contiennent ces mots : `/fader`, `192.168.1.20`... |
| **COPIER** | les derniers messages, avec leur heure, prêts à coller |
| **ENREGISTRER** | la même chose dans un fichier texte, à garder ou à envoyer à quelqu'un |

## MIDI

![MONITEUR, son onglet MIDI](../images/fr/node/midi.webp){ .pc-shot }

**ENTRÉE** : l'entrée MIDI de cet ordinateur à écouter. Ce que le node joue vers ses [routes](routing.md) s'affiche aussi.
**HEURE**, **FILTRE**, **COPIER** et **ENREGISTRER** sont les mêmes qu'en OSC.

<div class="clear"></div>

## GAMEPAD

Les manettes de cet ordinateur et celle d'easyOSC, en direct, et ce qu'elles envoient en OSC et en MIDI :
[GAMEPAD](gamepad.md).
