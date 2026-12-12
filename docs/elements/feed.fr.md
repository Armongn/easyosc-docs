---
sources:
  - easyOSC/Controls/RssView.cs
  - easyOSC/Views/EditControlPopup.Feed.cs
  - easyOSC/Lang/elements/feed.txt
checked: c8d15ec5
---

# ![](../images/fr/add/feed.png){ .add-icon } FEED

<div class="element-top" markdown>
![The FEED](../images/fr/elements/feed.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/feed-osc.webp){ .window-part }](../images/fr/elements/feed-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/feed-misc.webp){ .window-part }](../images/fr/elements/feed-misc.webp)
</div>

Lit une page sur internet et l'affiche, ou envoie ce qu'il lit : les infos, la météo, un score, un agenda, une valeur
d'un JSON. En BETA.

## En jouer

Il lit tout seul, selon son **LIRE TOUTES LES**. Un clic lit tout de suite.

## Ce qu'il lit

**ADRESSE DU FEED** : un flux (RSS, Atom, JSON Feed), des données JSON ou XML, un texte ou un tableau CSV, un agenda
(`.ics`) ou une page web, en `https`. Il est lu sur internet : le téléphone a donc besoin d'internet à ce moment-là.

**FORMAT** : **AUTO** détecte le format à chaque lecture ; tout autre choix (TEXTE, CALENDRIER, PAGE...) l'impose.

Quand une lecture échoue, l'élément dit pourquoi : *pas de réponse en 10 s*, *http refusé - il faut une adresse https*,
*trop lourd - plus de 2 Mo*...

## Ce qu'il envoie

Chaque VALEUR est remplie avec une valeur lue au lien : la valeur d'un JSON, le titre d'un article ou son texte. Sa forme :
**STRING** (telle quelle, par défaut), **FLOAT** (le premier nombre écrit dedans, 0 s'il n'y en a pas) ou **INTEGER** (ce
nombre arrondi). Voir [Les messages OSC](../osc/messages.md#the-values-form).

| Réglage | Ce qu'il fait |
| --- | --- |
| **LIRE TOUTES LES** | à quelle fréquence il lit : 1, 5, 15 ou 60 minutes |
| **ENVOYER À L'APPUI** | activé : n'envoie qu'à un clic, ses lectures restant affichées. Désactivé : envoie chaque fois que ce qu'il lit change, et à un clic. |
| **AJOUTER LES TITRES À L'ADRESSE** | chaque VALEUR part seule, à l'adresse suivie de son nom : `/FEED/temperature 16.3` |
| **AFFICHER LES TITRES** | chaque valeur sous son titre : le nom d'une valeur, le texte d'un flux sous le titre de son article |

## DMX

Le premier nombre lu, entre son MIN (0) et son MAX (255), à chaque lecture ou, avec ENVOYER À L'APPUI, à un clic. Deux
canaux en [**16 BITS**](../glossary.md#16-bit). Voir [⚙️ DMX](../settings/dmx.md).

!!! note "Dans l'édition de base"
    Un seul [FEED](feed.md). Un deuxième demande easyOSC Pro.
