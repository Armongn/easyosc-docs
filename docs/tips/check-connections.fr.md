---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

!!! tip "Astuce"
    Un geste ou un raccourci bon à savoir. Le tout est dans la [documentation](../index.md).

# Vérifier avant le spectacle

![BEFORE THE SHOW](../images/fr/tips/check-connections.webp){ .phone-shot }

En haut de ⚙️, **VÉRIFIER LES CONNEXIONS** teste tout à la fois et liste ce qu'il faut regarder, **AVANT LE SHOW**. Sa lampe,
grise jusque-là, passe au rouge, à l'orange ou au vert selon le résultat.

| Ligne | Dit |
| --- | --- |
| OSC | envoie ou non, et si chaque adresse répond sur le réseau (testée une dizaine de secondes : un ordinateur qui vient d'être éteint est vu comme absent) |
| DMX | sort, ou coupé |
| Node | lié, en pause, ou aucun |
| Bluetooth | un ordinateur relié, en attente, ou pas utilisé |
| Wi-Fi faible latence | activé, ou désactivé (⚙️ [DIVERS](../settings/misc.md)) |
| Batterie | son niveau, en charge ou faible |

L'OSC passe en [UDP](../glossary.md#udp) : rien ne répond jamais à un message OSC. Une machine qui répond prouve qu'elle
est joignable, pas qu'un programme y écoute : seul quelque chose qui bouge à l'autre bout le prouve.
