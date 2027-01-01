---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Views/SettingsPage.IpRows.cs
  - easyOSC/Lang/windows/settings.txt
checked: 43046d5c
---

# ⚙️ OSC

![⚙️ OSC](../images/fr/settings/osc.webp){ .phone-shot }

Où easyOSC envoie son OSC, et où il écoute ce qui revient. Ce que chaque élément envoie est sur
[Les messages OSC](../osc/messages.md).

## Envoyer l'OSC { #send-osc }

La **pastille** ronde de la tuile OSC active et coupe l'envoi, sans ouvrir la tuile. Allumée, easyOSC envoie. Elle reste comme
vous la laissez : allumée, easyOSC envoie de nouveau dès son prochain démarrage, comme le DMX.

## L'adresse de l'ordinateur { #the-address-of-the-computer }

**ADRESSE IP** est l'adresse de l'ordinateur où tourne votre programme, par exemple `192.168.1.20`. Le téléphone et
l'ordinateur doivent être sur le même réseau : le même Wi-Fi, ou un câble.

| Adresse | Ce qu'elle atteint |
| --- | --- |
| l'adresse propre d'une machine (`192.168.1.20`) | cette machine seulement. Le meilleur choix en Wi-Fi. |
| une adresse de [broadcast](../glossary.md#broadcast) (finissant par `.255`) | toutes les machines du réseau, mais en Wi-Fi l'OSC arrive alors en retard et par paquets : easyOSC vous prévient |

**▾**, à droite du champ, ouvre les **ADRESSES IP RÉCENTES** vers lesquelles vous avez envoyé. **PORT D'ENVOI**, **PORT DE
RÉCEPTION** et **CHEMIN RACINE** ont aussi leur propre **▾**.

### Trouver l'ordinateur : le scan { #find-the-computer-the-scan }

Vous ne connaissez pas l'adresse de l'ordinateur ? La **loupe** à côté de l'[adresse IP](../glossary.md#ip-address) scanne
le réseau :

1. Cliquez sur la loupe : **SCAN RÉSEAU** liste les machines trouvées, avec leur nom, leur adresse et leur fabricant - même un
   ordinateur dont le pare-feu ne répond à rien (quelques secondes). Tant que le cercle tourne, il cherche encore et ajoute ce qu'il trouve.
2. Cliquez sur une machine.
3. **CHOISIR CETTE ADRESSE ?** : cliquez sur **OK**. Son adresse remplit ADRESSE IP.

### Plusieurs ordinateurs à la fois : MULTICAST { #several-computers-at-once-multicast }

Cochez **MULTICAST**, à côté d'ADRESSE IP, pour envoyer le même OSC à plusieurs machines : **+ AJOUTER UNE IP** ajoute une
adresse, jusqu'à quatre. **✕** en retire une.

### Un câble { #a-cable }

Avec un adaptateur USB vers Ethernet, une ligne sous l'adresse donne l'adresse du téléphone sur le câble (`🔌 CÂBLE ·
téléphone ...`), et prévient quand l'adresse de l'ordinateur n'est pas dans la plage du câble.

## Port et chemin racine { #port-and-root-path }

| Réglage | Ce que c'est |
| --- | --- |
| **PORT D'ENVOI** | le port sur lequel votre programme écoute |
| **CHEMIN RACINE** | le début de chaque adresse, `/easyOSC` par défaut : voir [l'adresse](../osc/messages.md#the-address) |
| **PORT DE RÉCEPTION** | le port sur lequel le téléphone écoute, pour les éléments où **RECEVOIR LE RETOUR OSC** est coché et les **[RECEIVER](../elements/receiver.md)** |

Le téléphone écoute sur son PORT DE RÉCEPTION tant qu'ENVOYER L'OSC est activé et qu'un onglet a un RECEIVER, ou un
élément où RECEVOIR LE RETOUR OSC est coché. Réglez votre programme pour qu'il envoie son OSC à l'adresse du téléphone sur
ce port.

## Relayer ce qui arrive { #relay }

Cochez **RELAYER CE QUI ARRIVE**, à la fin des réglages OSC : chaque message OSC reçu repart tel quel vers les adresses
ci-dessus, jamais vers son expéditeur. Un téléphone peut ainsi transmettre ce qu'un autre lui envoie. Activez d'abord le
**PORT DE RÉCEPTION** : il peut avoir le même numéro que le PORT D'ENVOI. Il relaie tant qu'ENVOYER L'OSC est activé ; sa
ligne dit `de → vers · messages relayés : n`. Il est en **BETA**. Pas à pas :
[Un téléphone en relaie un autre](../tutorials/relay.md).

## Le vérifier { #check-it }

**VÉRIFIER LES CONNEXIONS**, en haut de ⚙️, dit en une ligne si easyOSC envoie et si une machine se trouve à l'adresse que
vous avez tapée : vert quand ça marche, jaune quand ça pourrait aller mieux, rouge quand ça échoue.
