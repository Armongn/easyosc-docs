---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Views/EditControlPopup.Tcp.cs
  - easyOSC/Lang/elements/tcp.txt
checked: 589f3750
---

# ![](../images/en/add/tcp.png){ .add-icon } TCP

<div class="element-top" markdown>
![The TCP](../images/fr/elements/tcp.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/tcp-misc.webp){ .window-part }](../images/fr/elements/tcp-misc.webp)
</div>

Un bouton qui parle à un appareil dans sa propre langue : l'obturateur d'un vidéoprojecteur, l'entrée d'une matrice
vidéo, un enregistrement dans un logiciel de streaming. Il n'envoie pas d'OSC : son nom n'est que son étiquette.

## En jouer

Cliquez dessus : il envoie sa commande. Le bouton dit ensuite ce que l'appareil a répondu : **ENVOYÉ**, **PAS DE RÉPONSE**,
**MOT DE PASSE INCORRECT**, **INJOIGNABLE**...

## Ses appareils

Les appareils que le bouton connaît, dans l'ordre de son menu **APPAREIL**. Choisissez-en un d'abord : rien d'autre n'apparaît avant.

--8<-- "_generated/tcp-devices-fr.md"

Chaque appareil tout prêt a aussi **Envoyer un message personnalisé** (OBS : **Envoyer une requête personnalisée**), en dernier dans sa liste
**ACTION** : votre propre texte, envoyé tel que tapé.

Sous Windows, [les fonctions d'un appareil se glissent sur les boutons](../getting-started/windows.md#functions) depuis une liste.

## Ses réglages en EDIT

![Sa fenêtre EDIT : OBS, l'adresse fixée par un IP](../images/fr/elements/tcp-edit.webp){ .phone-shot }

Ici un bouton réglé sur OBS (couper une source audio), son adresse fixée par un [IP](ip.md).

| Réglage | Ce qu'il fait |
| --- | --- |
| **CHERCHER SUR LE RÉSEAU** | cherche l'appareil sur les réseaux du téléphone et remplit son adresse |
| **SCANNER SON QR CODE** | OBS : lit son adresse et son mot de passe dans son QR code de connexion (dans OBS : Outils › Paramètres du serveur WebSocket › Afficher les informations de connexion) |
| **CIBLE**, le port | l'adresse de l'appareil, et son port |
| **TIMEOUT** | combien de temps il attend une réponse : de 100 à 30000 ms |
| **MOT DE PASSE** | quand l'appareil en demande un |
| **ACTION** | ce que fait le bouton : alimentation, obturateur, entrée, une scène... et ses valeurs |
| **ON SEUL** / **OFF SEUL** | un bouton qui ne fait qu'allumer, ou qu'éteindre |
| **ÉTAT · INTERROGER L'APPAREIL TOUTES LES** | à quelle fréquence il demande son état à l'appareil, en secondes ; 0 = jamais |
| **LEARN** | pour un appareil qui dit ce qui change sur lui (Lightware MX2, Videohub, HyperDeck, vMix, OBS) : faites-le là-bas, il s'affiche ; touchez-le et le bouton le prend |
| **SNIFF** | demande à l'appareil ce qu'il a : les entrées d'un vidéoprojecteur, les entrées, sorties et presets d'une matrice, par leur nom |
| **SUR LE RÉSEAU** | la commande elle-même. Tapée à la main, elle part exactement telle quelle ; [RESET](reset.md) remet la commande propre à l'appareil. |
| **INTERROGER** | interroge l'appareil tout de suite, et affiche sa réponse |
| **L'ÉLÉMENT IP CHANGE SON ADRESSE** (RÉGLAGES DIVERS) | activé : le bouton prend l'adresse de l'[IP](ip.md) du layout, choisi par son nom s'il y en a plusieurs ; sa propre adresse est grisée, *Fixée par* cet IP, et le bouton montre l'adresse à son pied. Désactivé : il garde sa propre adresse. |

## Un coup, ou une bascule

Avec une commande, un clic l'envoie une fois. Avec une deuxième ligne remplie, les clics passent de l'une à l'autre, et le
bouton s'allume d'après ce que l'appareil répond : interrogé au démarrage, toutes les tant de secondes, et après chaque
clic. Un appareil qu'on ne peut pas interroger garde ce qu'il a envoyé en dernier.

!!! warning "Mots de passe en clair"
    Les appareils HTTP envoient leur mot de passe en clair (HTTP Basic) sauf si l'adresse est en `https://` : n'importe
    qui sur le même réseau peut le lire.

!!! note "Dans l'édition de base"
    Deux boutons [TCP](tcp.md). Un troisième demande easyOSC Pro.
