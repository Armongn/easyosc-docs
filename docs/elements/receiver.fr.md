---
sources:
  - easyOSC/Controls/ReceiverView.cs
  - easyOSC/Lang/elements/receiver.txt
checked: c8d15ec5
---

# ![](../images/fr/add/receiver.png){ .add-icon } RECEIVER

<div class="element-top" markdown>
![The RECEIVER](../images/fr/elements/receiver.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/receiver-osc.webp){ .window-part }](../images/fr/elements/receiver-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/receiver-misc.webp){ .window-part }](../images/fr/elements/receiver-misc.webp)
</div>

Un écran pour ce que vos programmes renvoient : le nom d'une cue, un niveau, une horloge. Il n'envoie rien.

## Comment il écoute

Il écoute sur le **PORT DE RÉCEPTION** de [⚙️ OSC](../settings/osc.md#port-and-root-path), tant qu'ENVOYER L'OSC est activé.

| Réglage | Affiche |
| --- | --- |
| **AFFICHER TOUT CE QUI ARRIVE** · désactivé | le dernier message arrivé à sa propre adresse : le CHEMIN RACINE et son nom, ou son **FORCER L'ADRESSE**, exactement tel que saisi |
| **AFFICHER TOUT CE QUI ARRIVE** · activé | chaque message qui arrive, quelle que soit son adresse, un par ligne, le plus récent en bas. **Activé sur un RECEIVER neuf.** |

**CE QUI SORT** dit ce qu'il écoute : *écoute /easyOSC/RECEIVER sur le port 9000, tant qu'ENVOYER L'OSC est activé*.

Pour voir les messages sur un autre élément à la place, un fader qui bouge quand le programme le bouge, utilisez son
**RECEVOIR LE RETOUR OSC**.
