---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/encoder.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/en/add/encoder.png){ .add-icon } ENCODEUR

<div class="element-top" markdown>
![The ENCODER](../images/en/elements/encoder.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/encoder-osc.webp){ .window-part }](../images/en/elements/encoder-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/encoder-misc.webp){ .window-part }](../images/en/elements/encoder-misc.webp)
</div>

Un anneau sans fin qui envoie des pas, comme l'encodeur d'une console lumière : le programme en fait le compte.

## En jouer

Tournez son anneau autour de son centre : chaque **cran** envoie un pas, vers le haut dans le sens horaire, vers le bas en
revenant. Il ne revient jamais en arrière tout seul : il n'a pas de position de repos.

Avec **ANNEAU INTÉRIEUR** activé, il a deux anneaux : l'intérieur grossier, l'extérieur fin. Les deux envoient les mêmes
messages.

## Ce qu'il envoie

À chaque cran, par défaut, ce qu'il a tourné : `+1` dans le sens horaire, `-1` en revenant. Le programme fait le compte,
comme avec son propre encodeur. Ses formes, **RELATIF** (ce que le cran a tourné) ou **ABSOLU** (la valeur atteinte), en
float, en entier ou en texte, sont sur [Les messages OSC](../osc/messages.md#the-values-form).

Un argument fixe ajouté avec **+ ARGUMENT** dit quand il part : **TOUJOURS**, **POSITIF** (un cran dans le sens horaire),
**NÉGATIF** (un cran en revenant) ou **PAS** (signé : `+5`, puis `-5` en revenant). Sinon il est envoyé en 0, vide ou FALSE.

**CE QUI SORT** montre, depuis sa valeur PAR DÉFAUT, son premier cran dans le sens horaire (POSITIF) et son premier cran en
revenant (NÉGATIF).

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **PAS** | envoyé à chaque cran : +PAS dans le sens horaire, -PAS en revenant (celui de l'anneau intérieur, quand il en a deux). Le niveau DMX bouge de PAS %. |
| **CRANS PAR TOUR** | combien de crans un tour envoie. 24 : un tous les 15°, comme l'encodeur d'une console lumière. |
| **ANNEAU INTÉRIEUR** | un second anneau à l'intérieur : l'intérieur grossier (PAS), l'extérieur fin (PAS FIN) |
| **PAS FIN** | le pas de l'anneau extérieur quand l'anneau intérieur est actif : 0,1, dix fois plus fin |
| **LISSE** | valeurs ABSOLUES seulement : entre deux crans elles suivent le doigt en glissant, un flux continu en OSC. Les valeurs RELATIVES et le DMX restent sur les crans. |
| **LE NIVEAU DMX FAIT LE TOUR** | désactivé : son niveau DMX s'arrête à 0 et à 100 %. Activé : passé 100 %, il repart de 0 %, et inversement. |

## DMX

Un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : son niveau bouge de PAS % à chaque cran. Voir [⚙️ DMX](../settings/dmx.md).
