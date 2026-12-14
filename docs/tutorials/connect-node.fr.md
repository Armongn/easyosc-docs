---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: 78cd3c28
---

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/en/icons/node.png){ .add-icon } Connecter le NODE

![easyOSCNode sur l'ordinateur, en attente d'un téléphone](../images/fr/node/window.webp){ .pc-shot }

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

![Le NODE, un téléphone relié](../images/fr/node/phone.webp){ .pc-shot }

La tuile NODE de ⚙️ dit *CONNECTÉ*. La fenêtre du NODE liste ce qui sort, et vers où, et **PAUSE** l'arrête.
**ORDINATEURS CONNUS**, sur le téléphone, reconnecte ou oublie un ordinateur.

<div class="clear"></div>

## Voir ce qui passe { #see-what-goes-through }

![Le MONITEUR du NODE](../images/fr/node/dmx.webp){ .pc-shot }

L'onglet **MONITEUR** montre ce qui entre et ce qui sort, en direct : l'OSC, le DMX, le MIDI et les manettes. Rien n'arrive ?
Une ligne orange dit pourquoi. Tout est là : [MONITEUR](../node/monitor.md).
