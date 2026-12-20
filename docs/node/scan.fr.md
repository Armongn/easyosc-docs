---
sources:
  - easyOSCNode/ScanPage.cs
  - easyOSC/Services/NetworkScan.cs
  - easyOSC/Lang/windows/node.txt
checked: 6424e671
---

# SCAN RÉSEAU

![SCAN RÉSEAU](../images/fr/node/scan.webp){ .pc-shot }

Liste les machines des réseaux de cet ordinateur : leur nom, leur adresse IP, leur MAC et leur fabricant, et ce qui répond
en [Art-Net](../glossary.md#art-net). **SCANNER** relance la recherche ; le curseur à droite règle sa largeur : **/24** (le
réseau de cet ordinateur, quelques secondes), **/22**, **/16**, **/8**. Au-delà de /24, une barre montre l'avancée, avec
**ANNULER**.

<div class="clear"></div>

| Réglage | Ce qu'il fait |
| --- | --- |
| **+ NODES DISTANTS** | demande aussi à chaque node relié à celui-ci ce qu'il trouve sur ses propres réseaux ; **VU PAR** dit qui a trouvé chaque machine |
| **MONTRER L'IPv6** | l'adresse IPv6 de chaque machine sous son IPv4 |

| Colonne | Dit |
| --- | --- |
| **NOM** | le nom que la machine se donne, ou le vôtre |
| **IP** | son adresse : celle à taper dans le téléphone |
| **ROUTAGE MIDI** | ✓ : son adresse est dans le ROUTAGE MIDI |
| **NODE** | ✓ : easyOSCNode tourne dessus |
| **VU PAR** | le node qui l'a trouvée |
| **MAC**, **FABRICANT** | sa carte réseau, et qui l'a faite |
| **ART-NET** | ce qui répond en Art-Net (un node DMX, une console lumière, un serveur média...) : les [univers](../glossary.md#universe) qu'il reçoit et envoie, puis son nom. Un téléphone relié à ce node : les univers qu'il envoie par lui. Coupé ? Laissez le pointeur sur la ligne pour tout lire. |

Cliquez sur l'en-tête d'une colonne pour trier par elle, encore une fois pour l'autre sens. Clic droit sur une machine :
**Ajouter au ROUTAGE MIDI**, **Renommer…** (un nom à vous, gardé par sa MAC), **APPAIRER CE NODE** (un node trouvé mais pas
appairé avec celui-ci). Un ordinateur où tourne easyOSCNode est reconnu dès le premier scan.
