---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Views/EditControlPopup.Tcp.cs
  - easyOSC/Lang/elements/tcp.txt
checked: 966406cc
---

# ![](../images/fr/add/tcp.png){ .add-icon } TCP

<div class="element-top" markdown>
![The TCP](../images/fr/elements/tcp.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/tcp-misc.webp){ .window-part }](../images/fr/elements/tcp-misc.webp)
</div>

Un bouton qui parle à un appareil dans sa propre langue : l'obturateur d'un vidéoprojecteur, l'entrée d'une matrice
vidéo, un enregistrement dans un logiciel de streaming. Il n'envoie pas d'OSC : son nom n'est que son étiquette. En BETA.

## En jouer

Cliquez dessus : il envoie sa commande. Le bouton dit ensuite ce que l'appareil a répondu : **ENVOYÉ**, **PAS DE RÉPONSE**,
**MOT DE PASSE INCORRECT**, **INJOIGNABLE**...

## Ses appareils

**APPAREIL** d'abord : rien d'autre n'apparaît tant qu'il n'est pas choisi.

| APPAREIL | Parle | Port par défaut |
| --- | --- | --- |
| **PJLink** | aux vidéoprojecteurs qui parlent PJLink : alimentation, obturateur, entrée, gel de l'image... | 4352 |
| **Panasonic** | aux vidéoprojecteurs Panasonic | 1024 |
| **Barco (Pulse)** | aux vidéoprojecteurs Barco qui parlent Pulse | 9090 |
| **Barco (ancien, binaire)** | aux anciens vidéoprojecteurs Barco : ses commandes partent à l'aveugle, il ne répond rien | 43680 |
| **Lightware MX2** | à la matrice : une entrée vers une sortie ou plusieurs, un preset, un verrouillage, une coupure | 6107 |
| **Datapath Fx4** | au contrôleur de mur d'écrans | 80 |
| **OBS** (BETA) | à OBS par son serveur WebSocket : scènes, enregistrement, streaming, médias... | 4455 |
| **Commande HTTP (générique)** | n'importe quel GET, POST ou PUT, avec un corps si besoin | 80 |
| **Personnalisé (sans profil)** | n'importe quel texte, envoyé exactement tel que tapé | 23 |

## Ses réglages en EDIT

![Sa fenêtre EDIT : OBS, l'adresse fixée par l'IP 0](../images/fr/elements/tcp-edit.webp){ .phone-shot }

Ici un bouton réglé sur OBS (couper une source audio), son adresse fixée par un [IP](ip.md) d'index 0.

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
| **SNIFF** | demande à l'appareil ce qu'il a : les entrées d'un vidéoprojecteur, les entrées, sorties et presets d'une matrice, par leur nom |
| **SUR LE RÉSEAU** | la commande elle-même. Tapée à la main, elle part exactement telle quelle ; [RESET](reset.md) remet la commande propre à l'appareil. |
| **INTERROGER** | interroge l'appareil tout de suite, et affiche sa réponse |
| **L'ÉLÉMENT IP CHANGE SON ADRESSE** (RÉGLAGES DIVERS) | activé, avec son **INDEX** : le bouton prend l'adresse de l'[IP](ip.md) de cet index ; sa propre adresse est grisée, *Fixée par IP 0*, et le bouton montre l'index dans une petite pastille, l'adresse à son pied. Désactivé : il garde sa propre adresse. |

## Un coup, ou une bascule

Avec une commande, un clic l'envoie une fois. Avec une deuxième ligne remplie, les clics passent de l'une à l'autre, et le
bouton s'allume d'après ce que l'appareil répond : interrogé au démarrage, toutes les tant de secondes, et après chaque
clic. Un appareil qu'on ne peut pas interroger garde ce qu'il a envoyé en dernier.

!!! warning "Mots de passe en clair"
    Les appareils HTTP envoient leur mot de passe en clair (HTTP Basic) sauf si l'adresse est en `https://` : n'importe
    qui sur le même réseau peut le lire.

!!! note "Dans l'édition de base"
    Deux boutons [TCP](tcp.md). Un troisième demande easyOSC Pro.
