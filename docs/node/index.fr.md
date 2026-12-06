---
sources:
  - easyOSCNode/NodeWindow.cs
  - easyOSCNode/PhoneRows.cs
  - easyOSC/Lang/windows/node.txt
checked: ed70568e
---

# ![](../images/fr/icons/node.png){ .add-icon } easyOSCNode

![La fenêtre du NODE](../images/fr/tutorials/connect-node-1.webp){ .pc-shot }

easyOSCNode est un petit programme gratuit pour Windows. Le téléphone lui envoie, par un câble USB ou en Wi-Fi, et il
renvoie depuis l'ordinateur : l'[OSC](../glossary.md#osc), le [DMX](../glossary.md#dmx) et le [MIDI](../glossary.md#midi).
Servez-vous-en pour joindre un réseau de spectacle câblé sans Wi-Fi, ou pour une liaison plus stable. Pas à pas :
[Connecter le NODE](../tutorials/connect-node.md).

--8<-- "_includes/node-downloads.fr.md"

**Sur le téléphone :** [easyOSC Pro](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc.pro) ou
[easyOSC, l'édition de base](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc), sur Google Play.

<div class="clear"></div>

## Sa fenêtre { #its-window }

| Partie | Ce qu'elle fait |
| --- | --- |
| **ROUTAGE MIDI** | les appareils MIDI de cet ordinateur envoyés à d'autres ordinateurs : [ROUTAGE MIDI](routing.md) |
| **SCAN RÉSEAU** | les machines du réseau, leur nom, leur IP et leur fabricant : [SCAN RÉSEAU](scan.md) |
| **MONITEUR** | l'OSC, le DMX et le MIDI qui entrent et qui sortent : [MONITEUR](monitor.md) |
| **CONNEXIONS RÉSEAU** | ouvre les Connexions réseau de Windows, pour régler les adresses IPv4 et IPv6 de cet ordinateur |
| **☰** et **?** | les [RÉGLAGES](settings.md) et [À PROPOS](about.md) |
| sous les boutons | chaque carte réseau de cet ordinateur, son **adresse IPv4**, DHCP ou fixe : l'adresse à laquelle le téléphone envoie |
| l'état | *En attente d'un téléphone*, ou les téléphones pour lesquels il envoie, et les messages par seconde |

Chaque téléphone relié a sa colonne : une ligne par adresse à laquelle il envoie, son débit et son compte à gauche, l'OSC en
vert, le DMX en jaune, le MIDI en fuchsia. Les cases **OSC**, **DMX** et **MIDI** au-dessus choisissent ce que les listes
montrent : DMX décochée au départ (ses lignes noieraient la fenêtre), chaque case gardée comme vous la laissez. Décochée, une
sorte n'est ni montrée ni comptée ; le node l'envoie toujours.

| Bouton | Ce qu'il fait |
| --- | --- |
| **PAUSE** / **REPRENDRE** | plus rien ne passe par ce node pour ce téléphone ; la liaison reste |
| **EFFACER** | vide la liste des messages de ce téléphone |
| **BLACKOUT DMX** | envoie du noir sur chaque univers DMX que ce téléphone a envoyé par ici |
| **ACTUALISER** | redemande ses réglages au téléphone ; les destinations repartent de zéro |
| **RÉVOQUER** | coupe ce téléphone tout de suite ; quand il revient, on vous demande si vous l'autorisez |
| **AJOUTER UN TÉLÉPHONE** | affiche un QR code à scanner avec easyOSC : ce téléphone se relie à ce node |
| **DÉTAILS** | montre ou cache, à droite, les réglages de chaque téléphone et ses messages par destination |
| **RÉDUIRE** | cache la fenêtre : le node continue de tourner, son icône près de l'horloge |
| **QUITTER** | arrête le node : les téléphones perdent leur liaison avec cet ordinateur |
