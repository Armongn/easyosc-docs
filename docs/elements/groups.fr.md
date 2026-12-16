---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/elements/groups.txt
checked: 87affaa8
---

# ![](../images/en/add/groups.png){ .add-icon } GROUPE

<div class="element-top" markdown>
![Le GROUPE](../images/fr/elements/groups.webp){ .element-shot }
</div>

Une zone de votre [layout](../layouts/edit.md) qui contient plusieurs groupes d'éléments, et une banque de boutons qui en
montre un à la fois : page 1, page 2, page 3... au même endroit de l'écran. Toutes les éditions l'ont.

## L'ajouter

1. En [EDIT](../layouts/edit-bar.md), cliquez sur **+ AJOUTER…**, puis **GROUPE**.
2. Choisissez ses boutons comme pour une **GRILLE DE CONTRÔLES…** : combien de **COLONNES** et de **LIGNES** (4 × 1 au départ), puis **SUIVANT**. Ils arrivent en bloc de
   [TOGGLES](toggle.md) exclusifs : un toujours allumé, le premier au départ, chacun montrant son groupe.
3. La zone apparaît, sa bordure dans sa **COULEUR**.

## Remplir les groupes

En EDIT, une barre **1 2 3...** se place au-dessus de la zone : cliquez sur un numéro, puis mettez des éléments dans la zone -
ils appartiennent à ce groupe. Un élément lâché dans la zone rejoint le groupe montré ; sorti, il le quitte. Chaque bouton porte
le petit carré de son groupe dans son coin.

**DUPLIQUER** sur des boutons de groupes demande d'abord : **DANS LE MÊME GROUPE** (un groupe de plus dans ce GROUPE pour
chacun, ses éléments copiés) ou **DANS UN NOUVEAU GROUPE** (un nouveau GROUPE à côté, avec ses propres boutons).

Redimensionnez la zone par ses poignées : seule, elle garde ses éléments tels quels (sélectionnez-les aussi pour tout
redimensionner).

## Sa fenêtre EDIT

| Réglage | Fait |
| --- | --- |
| **NOMBRE DE GROUPES** | de 1 à 144. Plus : des boutons s'ajoutent à côté de la banque. Moins : les derniers groupes partent, avec leurs éléments - demandé d'abord |
| **COULEUR** | la bordure de la zone |

## En jeu

Cliquez sur un bouton : la zone montre son groupe, les autres se cachent. Les éléments des groupes cachés continuent de
tourner : un [LFO](lfo.md) envoie toujours.
