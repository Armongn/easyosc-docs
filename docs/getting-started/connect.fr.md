# Envoyer de l'OSC à un programme

easyOSC envoie de l'OSC par le réseau à l'ordinateur qui fait tourner votre programme. Le téléphone et l'ordinateur doivent
être sur le même réseau.

## Sur l'ordinateur

1. Dans votre programme, activez son entrée OSC.
2. Notez le **port** sur lequel il écoute.
3. Notez l'[**adresse IP**](../glossary.md#ip-address) de l'ordinateur sur le réseau (par exemple `192.168.1.20`).

## Dans easyOSC

1. Ouvrez ⚙️ et la tuile **OSC**.
2. **ADRESSE IP** : tapez l'adresse de l'ordinateur.
3. **PORT D'ENVOI** : tapez le port sur lequel votre programme écoute.
4. **CHEMIN RACINE** : le début de chaque adresse qu'easyOSC envoie, `/easyOSC` par défaut. Voir
   [Les messages OSC](../osc/messages.md#the-address).
5. Activez **ENVOYER L'OSC**.
6. Cliquez sur **VÉRIFIER LES CONNEXIONS**, en haut de ⚙️ : une ligne pour chaque liaison, verte quand elle marche, jaune
   quand elle pourrait être meilleure, rouge quand elle échoue. Pour l'OSC, il vérifie qu'easyOSC envoie et qu'une machine
   est à l'adresse que vous avez tapée.

!!! tip "Tapez l'adresse de l'ordinateur lui-même"
    Une adresse de [broadcast](../glossary.md#broadcast) (qui finit par `.255`) atteint toutes les machines, mais en Wi-Fi l'OSC arrive alors en retard et
    par à-coups. easyOSC vous prévient quand vous en tapez une.

## Les messages en retour du programme

Certains éléments peuvent suivre ce que le programme renvoie (**RECEVOIR LE RETOUR OSC** dans leur [fenêtre EDIT](../layouts/edit-window.md)), et un [**RECEIVER**](../elements/receiver.md)
affiche l'OSC qui arrive. Ils écoutent sur le **PORT DE RÉCEPTION** de la tuile OSC : réglez votre programme pour qu'il envoie son
OSC à l'adresse du téléphone sur ce port.

## Pas de réseau, ou un réseau qui bloque l'OSC

[**easyOSCNode**](../glossary.md#easyoscnode), un petit programme Windows gratuit, relaie tout ce qu'easyOSC envoie à travers
l'ordinateur, en Wi-Fi, par un câble USB ou en Bluetooth. Sa page viendra plus tard dans cette documentation.
