---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Views/EditControlPopup.Tcp.cs
  - easyOSC/Lang/elements/tcp.txt
checked: e8f25a49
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

**APPAREIL** d'abord : rien d'autre n'apparaît tant qu'il n'est pas choisi.

| APPAREIL | Parle | Port par défaut |
| --- | --- | --- |
| **PJLink** | aux vidéoprojecteurs qui parlent PJLink : alimentation, obturateur, entrée, gel de l'image... | 4352 |
| **Panasonic** | aux vidéoprojecteurs Panasonic | 1024 |
| **Barco (Pulse)** | aux vidéoprojecteurs Barco qui parlent Pulse | 9090 |
| **Barco (ancien, binaire)** | aux anciens vidéoprojecteurs Barco : ses commandes partent à l'aveugle, il ne répond rien | 43680 |
| **Lightware MX2** | à la matrice : une entrée vers une sortie ou plusieurs, un preset, un verrouillage, une coupure | 6107 |
| **Blackmagic Videohub** (BETA) | à la grille : une entrée vers une ou plusieurs sorties, une sortie verrouillée | 9990 |
| **Blackmagic HyperDeck** (BETA) | à l'enregistreur : lecture, enregistrement, stop, un clip, boucle | 9993 |
| **vMix** (BETA) | cut, fondu, une entrée en preview ou en programme, overlays, enregistrement, streaming, le texte d'un titre, volume | 8099 |
| **Bitfocus Companion** (BETA) | un bouton de sa grille appuyé, maintenu ou tourné, un texte, une variable | 8000 |
| **Resolume Arena / Avenue** (BETA) | un clip, une colonne, une couche vidée, en bypass ou en solo, les niveaux, le tempo | 8080 |
| **PIXERA** (BETA) | au serveur média par son API | 1400 |
| **Datapath Fx4** | au contrôleur de mur d'écrans | 80 |
| **OBS** (BETA) | à OBS par son serveur WebSocket : scènes, enregistrement, streaming, médias... Voir [le tutoriel](../tutorials/obs.md). | 4455 |
| **Commande HTTP (générique)** | n'importe quel GET, POST ou PUT, avec un corps si besoin | 80 |
| **Personnalisé (sans profil)** | n'importe quel texte, envoyé exactement tel que tapé | 23 |

## Ses réglages en EDIT

![Sa fenêtre EDIT : OBS, l'adresse fixée par l'IP 0](../images/fr/elements/tcp-edit.webp){ .phone-shot }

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
