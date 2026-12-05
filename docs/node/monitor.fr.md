---
sources:
  - easyOSCNode/MonitorWindow.cs
  - easyOSC/Models/DmxMonitor.cs
  - easyOSC/Lang/windows/node.txt
checked: ed70568e
---

# MONITEUR

![MONITEUR](../images/fr/tutorials/node-monitor.webp){ .pc-shot }

Ce qui entre et ce qui sort, en trois onglets : **OSC**, **DMX** et **MIDI**. **ENTRÉE** est ce qui arrive sur l'IP et le
port tapés (`0.0.0.0`, toutes les adresses de cet ordinateur, et `13000`, le port d'envoi de l'app, au départ) une fois
**ÉCOUTER** cliqué ; **SORTIE** est ce que le node envoie. Un port que le logiciel du spectacle écoute déjà, sur le même
ordinateur, ne peut pas être écouté ici aussi ; le broadcast Art-Net et le sACN le peuvent. Fermé, il n'écoute rien.

<div class="clear"></div>

| Onglet | Ce qu'il montre |
| --- | --- |
| **OSC** | une ligne par adresse, comme dans la fenêtre du node : l'ENTRÉE en vert, la SORTIE en bleu |
| **DMX** | **ART-NET** ou **sACN** (univers 1 à 512), **ENTRÉE** ou **SORTIE** : une grille de 512 univers, chacun allumé selon la règle choisie dans **ALLUMÉ QUAND** (un canal au-dessus de 0, un paquet reçu, une valeur qui change) ; cliquez sur l'un d'eux pour voir ses canaux, en **GRILLE** ou en **TABLEAU**, en 0-255 ou en **%** |
| **MIDI** | une **ENTRÉE** de cet ordinateur : l'ENTRÉE en rose ; ce que le node joue vers ses routes : la SORTIE en pourpre |

**EFFACER** vide chaque onglet.
