---
sources:
  - easyOSCNode/NodeWindow.cs
checked: 7c660eec
---

# Changelogs Node

Ce que chaque version d'easyOSCNode a apporté, la plus récente en premier. Télécharger la dernière :
[easyOSCNode](index.md). L'app a [les siens](../changelogs.md).

## 2.0.2 { #v2-0-2 }

*décembre 2026*

- [ROUTAGE MIDI](routing.md) en deux volets : ce qui arrive à gauche, ce qui part à droite, la liaison de chaque appareil écrite en toutes lettres
- Ses adresses choisies dans le [SCAN RÉSEAU](scan.md) avec la loupe, une pastille jaune là où tourne un node
- SCAN RÉSEAU : les univers que chaque appareil Art-Net reçoit et envoie
- Messages par seconde : tout ce que le téléphone envoie est compté
- Un téléphone oublié le reste ; si la liste ne s'enregistre pas, le node le dit et réessaye
- Un gros trafic pendant un long spectacle ne remplit plus sa mémoire
- Une manette lâchée puis reprise aussitôt continue de répondre
- **?** : un bouton ouvre cette documentation

## 2.0.0 { #v2-0-0 }

*décembre 2026*

- Une seule fenêtre, en onglets : glissez-en un dehors, il a sa propre fenêtre
- NOUVEAU : [GAMEPAD](gamepad.md), les manettes de l'ordinateur et celle d'easyOSC en direct, envoyées en OSC et en MIDI
- [MONITEUR](monitor.md), DMX : qui envoie, une ligne chacun, à regarder seul ; les 10 dernières secondes d'un canal ; TOUT, 512 univers d'un coup
- Il entend l'Art-Net et le sACN à côté du logiciel du spectacle, peu importe lequel est ouvert en premier, et dit pourquoi rien n'arrive
- MONITEUR, OSC et MIDI : l'heure de chaque message, un filtre, copier et enregistrer
- Une couleur par sorte : OSC vert, DMX jaune, MIDI rose, GAMEPAD violet
- Il dit quand un logiciel sature le Wi-Fi
- Le SCAN RÉSEAU trouve aussi les téléphones en veille
- Timecode MIDI : son avance est entière dès PLAY
- Plus léger, fenêtre ouverte

## 1.9.1 { #v1-9-1 }

*décembre 2026*

- NOUVEAU : MONITEUR, l'OSC, le DMX et le MIDI qui entrent et qui sortent
- Les autres nodes trouvés dès le premier scan
- Les cases OSC, DMX et MIDI choisissent ce que les listes montrent

## 1.9.0 { #v1-9-0 }

*novembre 2026*

- Relais et retours entre réseaux, de node en node
- SCAN RÉSEAU jusqu'au /16 et au /8
- RÉGLAGES et À PROPOS, deux boutons

## 1.8.1 { #v1-8-1 }

*novembre 2026*

- SCAN RÉSEAU des nodes distants, RENOMMER, tri et ordre des colonnes
- Timecode : MIDI et Art-Net plus stables

## 1.8.0 { #v1-8-0 }

*novembre 2026*

- MIDI vers OSC
- Il retient vos téléphones

## 1.7.0 { #v1-7-0 }

*novembre 2026*

- NOUVEAU : le MIDI, vos éléments en envoient et en reçoivent, sans pilote sur Windows 11 25H2
- ROUTAGE MIDI : un appareil MIDI partagé sur tout le réseau
- SCAN RÉSEAU
- Plus léger en arrière-plan

## 1.6.0 { #v1-6-0 }

*novembre 2026*

- BLACKOUT DMX par téléphone

## 1.5.0 { #v1-5-0 }

*novembre 2026*

- Un ordinateur, plusieurs téléphones : il les relie tous, par QR code

## 1.4.0 { #v1-4-0 }

*octobre 2026*

- Jusqu'à 8 téléphones sur un NODE

## 1.3.0 { #v1-3-0 }

*octobre 2026*

- La première version : il envoie depuis l'ordinateur ce qu'envoie le téléphone, en USB, Wi-Fi ou Bluetooth
