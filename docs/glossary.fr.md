---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

# Glossaire

Les mots du métier, en une phrase ou deux.

## OSC { #osc }

Open Sound Control : des messages qu'un programme envoie à un autre sur le réseau, chacun une **adresse** (`/easyOSC/FADER`)
et ses **arguments** (`0.5`). Les logiciels de musique, de vidéo et de lumière le lisent. Voir [Les messages OSC](osc/messages.md).

## Adresse { #address }

Le nom d'un message OSC, comme un chemin : `/easyOSC/FADER`. Le programme qui le reçoit décide de ce que fait chaque adresse.

## Argument { #argument }

Une valeur portée par un message OSC, avec son type : un float (`0.5`), un entier (`3`), un string (`"GO"`), TRUE ou FALSE.

## UDP { #udp }

Le chemin que prend l'OSC : chaque message envoyé une fois, sans réponse ni vérification qu'il est arrivé. Rapide, c'est
pourquoi un spectacle l'utilise ; rien ne prouve qu'un message est arrivé, sauf quelque chose qui bouge à l'autre bout.

## Adresse IP { #ip-address }

L'adresse d'une machine sur un réseau : `192.168.1.20`. easyOSC envoie à l'adresse de l'ordinateur où tourne le programme.

## Port { #port }

Un nombre qui désigne le programme sur une machine : l'adresse de l'ordinateur trouve la machine, le port trouve le
programme (`8000`). Le programme et easyOSC doivent utiliser le même.

## Unicast { #unicast }

Vers une seule machine, à sa propre adresse. Le plus régulier en Wi-Fi.

## Broadcast { #broadcast }

Vers toutes les machines du réseau à la fois, à une adresse finissant par `.255` (`255.255.255.255` partout). En Wi-Fi il
arrive en retard et par paquets : préférez l'adresse propre de la machine pour l'OSC.

## Multicast { #multicast }

Vers les machines qui ont rejoint une adresse de groupe (`239.x.x.x`). Le [sACN](glossary.md#sacn) envoie chaque univers à son propre groupe.

## Chemin racine { #root-path }

Le début de chaque adresse qu'envoie easyOSC : `/easyOSC`. L'adresse d'un élément est le chemin racine, puis son nom.

## DMX { #dmx }

Le signal propre aux lumières : jusqu'à 512 **canaux** dans un **univers**, chacun un niveau de 0 à 255, envoyé de
nombreuses fois par seconde dans un câble DMX. easyOSC l'envoie sur le réseau en [Art-Net](glossary.md#art-net) ou en sACN.

## Univers { #universe }

Une ligne DMX de 512 canaux. Une installation avec beaucoup de lumières utilise plusieurs univers, numérotés.

## Canal { #channel }

L'une des 512 valeurs d'un univers : le dimmer d'une lumière, son rouge, son pan. Une lumière prend une suite de canaux à
partir de son adresse.

## 16 bits { #16-bit }

Une valeur sur deux canaux au lieu d'un : 65 536 pas au lieu de 256. Le pan ou le tilt d'une lyre en a besoin pour un
mouvement fluide.

## Art-Net { #art-net }

Du DMX sur le réseau, vers des nodes Art-Net qui le transforment en câbles DMX (port 6454). En [broadcast](glossary.md#broadcast), ou à l'adresse
d'un node.

## sACN { #sacn }

Streaming ACN (E1.31) : du DMX sur le réseau en [multicast](glossary.md#multicast), chaque univers vers son propre groupe (port 5568), avec une
**priorité** quand deux consoles envoient le même univers.

## Node (DMX) { #node-dmx }

Un boîtier qui transforme l'Art-Net ou le sACN du réseau en câbles DMX des lumières. À ne pas confondre avec le
[NODE](settings/node.md) d'easyOSC.

## easyOSCNode { #easyoscnode }

Le NODE d'easyOSC : un programme Windows gratuit qui relaie le téléphone par un ordinateur, ses réseaux et son [MIDI](glossary.md#midi). Voir
[Connecter le NODE](tutorials/connect-node.md).

## MIDI { #midi }

Le signal des instruments de musique : des **notes** (on, off) et des **CC** (contrôleurs, de 0 à 127) sur 16 canaux.
easyOSC l'envoie par [easyOSCNode](glossary.md#easyoscnode).

## CC { #cc }

Un contrôleur MIDI : un numéro (de 0 à 127) et sa valeur (de 0 à 127). Un fader, un potard, une roue envoient un CC.

## Latence { #latency }

Le délai entre votre doigt et l'autre bout. En Wi-Fi quelques millisecondes ; **Wi-Fi à faible latence**, dans
[⚙️ DIVERS](settings/misc.md), la garde régulière.

## Partage de connexion { #tethering }

Partager la connexion du téléphone par un câble USB ou en Bluetooth : le téléphone et l'ordinateur sont alors sur un
petit réseau à eux, que le NODE ou l'OSC utilisent.
