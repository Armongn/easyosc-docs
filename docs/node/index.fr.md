---
sources:
  - easyOSCNode/NodeWindow.cs
  - easyOSCNode/NodeTabs.cs
  - easyOSCNode/PhoneRows.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# ![](../images/en/icons/node.png){ .add-icon } easyOSCNode

![La fenêtre du NODE, un téléphone relié](../images/fr/node/phone.webp){ .pc-shot }

easyOSCNode est un petit programme gratuit pour Windows. Le téléphone lui envoie, par un câble USB ou en Wi-Fi, et il
renvoie depuis l'ordinateur : l'[OSC](../glossary.md#osc), le [DMX](../glossary.md#dmx) et le [MIDI](../glossary.md#midi).
Servez-vous-en pour joindre un réseau de spectacle câblé sans Wi-Fi, ou pour une liaison plus stable. Pas à pas :
[Connecter le NODE](../tutorials/connect-node.md).

--8<-- "_includes/node-downloads.fr.md"

**Sur le téléphone :** [easyOSC Pro](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc.pro) ou
[easyOSC, l'édition de base](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc), sur Google Play.

<div class="clear"></div>

## Sa fenêtre { #its-window }

| Onglet ou bouton | Ce qu'il fait |
| --- | --- |
| **NODE** | les téléphones reliés, et ce qui sort pour eux : cette page |
| **ROUTAGE MIDI** | les appareils MIDI de cet ordinateur envoyés à d'autres ordinateurs : [ROUTAGE MIDI](routing.md). Un point vert : un appareil est routé. |
| **SCAN RÉSEAU** | les machines du réseau, leur nom, leur IP et leur fabricant : [SCAN RÉSEAU](scan.md) |
| **MONITEUR** | l'OSC, le DMX et le MIDI qui entrent et qui sortent, et les manettes : [MONITEUR](monitor.md) |
| **CONNEXIONS RÉSEAU** | ouvre les Connexions réseau de Windows, pour régler les adresses IPv4 et IPv6 de cet ordinateur |
| **☰** et **?** | les [RÉGLAGES](settings.md) et [À PROPOS](about.md) |

## Un onglet dans sa propre fenêtre { #own-window }

![Le DMX du MONITEUR dans sa propre fenêtre, par-dessus le NODE](../images/fr/node/popup.webp){ .pc-shot }

Pour surveiller le DMX et les téléphones en même temps, ou mettre le MONITEUR sur un autre écran :

1. Appuyez sur l'onglet, et gardez le bouton enfoncé.
2. Glissez-le hors de la fenêtre, puis lâchez : il a sa propre fenêtre. Déplacez-la, changez sa taille, mettez-la où vous
   voulez.
3. Pour le remettre, fermez cette fenêtre, ou glissez-la sur les onglets.

**ROUTAGE MIDI**, **SCAN RÉSEAU** et **MONITEUR** sortent ainsi, et les onglets du MONITEUR aussi : **OSC**, **DMX**, **MIDI**
et **GAMEPAD**. Glissez un onglet le long de sa rangée pour changer leur ordre. Tout est gardé pour le prochain démarrage.

<div class="clear"></div>

## NODE

En haut à droite, chaque carte réseau de cet ordinateur avec son **adresse IPv4**, DHCP ou fixe : l'adresse à laquelle le
téléphone envoie. À gauche, l'état : *En attente d'un téléphone*, ou les téléphones pour lesquels il envoie, et les messages
par seconde.

Chaque téléphone relié a sa colonne : une ligne par adresse à laquelle il envoie, son débit et son compte à gauche, l'OSC en
vert, le DMX en jaune, le MIDI en rose. Les cases **OSC**, **DMX**, **MIDI** et **TCP / HTTP** choisissent ce que les listes
montrent : DMX et TCP / HTTP décochées au départ, chaque case gardée comme vous la laissez. Décochée, une sorte n'est ni
montrée ni comptée ; le node l'envoie toujours.

| Bouton | Ce qu'il fait |
| --- | --- |
| **PAUSE** / **REPRENDRE** | plus rien ne passe par ce node pour ce téléphone ; la liaison reste |
| **EFFACER** | vide la liste des messages de ce téléphone |
| le carré, **BLACKOUT DMX** | envoie du noir sur chaque univers DMX que ce téléphone a envoyé par ici |
| la corbeille rouge, **RÉVOQUER** | coupe ce téléphone tout de suite ; quand il revient, on vous demande si vous l'autorisez |
| **AJOUTER UN TÉLÉPHONE** | affiche un QR code à scanner avec easyOSC : ce téléphone se relie à ce node |
| **DÉTAILS** | montre ou cache, à droite, les réglages de chaque téléphone et ses messages par destination. Son bouton **ACTUALISER** redemande ses réglages au téléphone. |
| **RÉDUIRE** | cache la fenêtre : le node continue de tourner, son icône près de l'horloge |
| **QUITTER** | arrête le node : les téléphones perdent leur liaison avec cet ordinateur |

Une ligne orange, *Cet ordinateur sature le Wi-Fi* : un logiciel de cet ordinateur envoie à tout le réseau (broadcast) si
souvent que ce que les téléphones envoient arrive en retard, et ils peuvent décrocher. Dans ce logiciel, réglez une adresse
précise plutôt que tout le réseau, ou utilisez un câble.
