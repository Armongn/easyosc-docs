---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: c8d15ec5
---

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/fr/icons/node.png){ .add-icon } Connecter le NODE

![easyOSCNode on the computer](../images/fr/tutorials/connect-node-1.webp){ .pc-shot }

Le [NODE](../settings/node.md) ([easyOSCNode](../glossary.md#easyoscnode)) relaie le téléphone par un ordinateur Windows : tout ce qu'envoie easyOSC part
de l'ordinateur, sur ses propres réseaux, un réseau de spectacle câblé sans Wi-Fi par exemple.

## L'installer { #install-it }

1. Sur le téléphone, ⚙️ **NODE › TÉLÉCHARGER LE NODE POUR WINDOWS**, ou **PARTAGER** son lien vers l'ordinateur.
2. Sur l'ordinateur, lancez **easyOSCNode.exe**. Il attend dans le coin de l'écran, près de l'horloge.

## Appairer en Wi-Fi { #pair-over-wi-fi }

1. Le téléphone et l'ordinateur sur le même Wi-Fi.
2. ![The pairing code](../images/fr/tutorials/connect-node-2.webp){ .pc-shot } L'ordinateur affiche *Ce téléphone veut
   s'appairer avec cet ordinateur par Wi-Fi* et un code ; le téléphone affiche le même code. **ACCEPTER** des deux côtés.
3. Ou : sur l'ordinateur, **AJOUTER UN TÉLÉPHONE** affiche un QR ; sur le téléphone, ⚙️ **NODE › APPAIRAGE NODE › SCANNER UN QR**.

## Par un câble USB { #over-a-usb-cable }

1. Branchez le téléphone sur l'ordinateur.
2. Sur le téléphone, dans les réglages d'Android, **Point d'accès et [partage de connexion](../glossary.md#tethering)** :
   activez **Partage de connexion via USB**.
3. Lancez le NODE : il se connecte tout seul.

## Ensuite { #then }

La tuile NODE de ⚙️ dit *CONNECTÉ*. La fenêtre du NODE liste ce qui sort, et vers où, et **PAUSE** l'arrête.
**ORDINATEURS CONNUS**, sur le téléphone, reconnecte ou oublie un ordinateur.

![Le MONITEUR du NODE](../images/fr/tutorials/node-monitor.webp){ .pc-shot }

**MONITEUR**, en haut de la fenêtre du NODE, montre ce qui entre et ce qui sort, en trois onglets : **OSC**, **DMX** et
**MIDI**. **ENTRÉE** est ce qui arrive sur l'IP et le port tapés (`0.0.0.0` et `13000` au départ) une fois **ÉCOUTER** cliqué ;
**SORTIE** est ce que le NODE envoie. Le DMX montre l'Art-Net ou le sACN dans une grille de 512 univers, allumés selon la
règle choisie (un canal au-dessus de 0, un paquet reçu, une valeur qui change) : cliquez sur l'un d'eux pour voir ses
canaux, en grille ou en tableau, en 0-255 ou en %. Un port que le logiciel du spectacle écoute déjà, sur le même PC, ne
peut pas être écouté aussi ; le broadcast Art-Net et le sACN le peuvent. Fermé, il n'écoute rien.
