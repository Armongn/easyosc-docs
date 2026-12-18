---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/elements/groups.txt
checked: 87affaa8
---

# ![](../images/en/add/groups.png){ .add-icon } GROUPE

<div class="element-top" markdown>
![Le GROUPE en EDIT : ses quatre boutons, le groupe du premier montré](../images/en/elements/groups-zone.webp){ .element-shot }
</div>

Une zone de votre [layout](../layouts/edit.md) qui contient plusieurs groupes d'éléments, et une banque de boutons qui en
montre un à la fois : page 1, page 2, page 3... au même endroit de l'écran. Toutes les éditions l'ont.

## L'ajouter

1. En [EDIT](../layouts/edit-bar.md), cliquez sur **+ AJOUTER…**, puis **GROUPE**.
2. Choisissez ses boutons comme pour une **GRILLE DE CONTRÔLES…** : combien de **COLONNES** et de **LIGNES** (4 × 1 au départ), puis **SUIVANT**. Ils arrivent en bloc de
   [TOGGLES](toggle.md) exclusifs : un toujours allumé, le premier au départ, chacun montrant son groupe.
3. La zone apparaît, sa bordure dans sa **COULEUR**.

## Remplir les groupes

En EDIT, chaque bouton porte un petit carré dans son coin. Cliquez sur le carré d'un bouton : la zone montre le groupe de ce
bouton, le carré se remplit, et les éléments des autres groupes deviennent très pâles - on ne peut alors pas les toucher. Ce
que vous mettez dans la zone appartient maintenant à ce groupe :

- **+ AJOUTER…** avec la zone ou un de ses éléments sélectionné : le nouvel élément va dans le groupe montré, à sa première
  place libre.
- Un élément lâché dans la zone rejoint le groupe montré ; sorti de la zone, il quitte son groupe.
- **Dans un autre groupe, sans l'ouvrir** : portez un élément ou une sélection au-dessus d'un bouton de GROUPE. Le bouton
  s'entoure tout de suite, puis s'allume au bout d'une demi-seconde : lâchez, ils vont dans ce groupe, là où ils ont été pris,
  ou aux premières places libres de la zone, l'un après l'autre, quand ils venaient de l'extérieur. Un élément plus grand que
  la zone reste dehors, à côté.

## Déplacer les boutons et la zone

- Un clic sur un bouton de GROUPE sélectionne toute sa banque : ils bougent ensemble.
- Son carré prend ce bouton seul, avec sa zone : touchez à nouveau le bouton et glissez, lui seul bouge. Les poignées de la
  zone s'affichent à côté : la ronde, au milieu de son bord haut, déplace la zone avec les éléments de tous les groupes ; les
  autres la redimensionnent - seule, la zone garde ses éléments tels quels (sélectionnez-les aussi pour tout redimensionner).
- Un appui long lance le lasso, comme partout : sur un bouton de GROUPE, il garde ce seul bouton.

**DUPLIQUER** sur des boutons de groupes demande d'abord : **DANS LE MÊME GROUPE** (un groupe de plus dans ce GROUPE pour
chacun, ses éléments copiés) ou **DANS UN NOUVEAU GROUPE** (un nouveau GROUPE à côté, avec ses propres boutons).

## Sa fenêtre EDIT

| Réglage | Fait |
| --- | --- |
| **NOMBRE DE GROUPES** | de 1 à 144. Plus : des boutons s'ajoutent à côté de la banque. Moins : les derniers groupes partent, avec leurs éléments - demandé d'abord |
| **COULEUR** | la bordure de la zone |

## En jeu

Cliquez sur un bouton : la zone montre son groupe, les autres se cachent. Les éléments des groupes cachés continuent de
tourner : un [LFO](lfo.md) envoie toujours.
