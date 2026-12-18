---
sources:
  - easyOSC/MainPage.Add.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Models/ControlCatalog.cs
checked: bef98358
---

# ![](../images/en/add/grid.png){ .add-icon } GRILLE DE CONTRÔLES

<div class="element-top" markdown>
![Une GRILLE DE CONTRÔLES](../images/fr/elements/grid.webp){ .element-shot }
[![Sa taille : COLONNES et LIGNES](../images/fr/elements/grid-size.webp){ .window-part }](../images/fr/elements/grid-size.webp)
</div>

Un élément plusieurs fois d'un coup, en colonnes et en lignes : une rangée de faders, un mur de triggers, une ligne de
knobs. Jusqu'à 12 colonnes et 12 lignes. Toutes les éditions l'ont.

## L'ajouter

1. En [EDIT](../layouts/edit-bar.md), cliquez sur **+ AJOUTER…**, puis **GRILLE DE CONTRÔLES…**.
2. Donnez le nombre de **COLONNES** et de **LIGNES** (de 1 à 12 chacun), puis **SUIVANT**. La taille est gardée pour la
   grille suivante, et la session suivante : 4 × 2 la première fois.
3. Choisissez son élément dans la liste **GRILLE 4 × 2 DE…** : ceux qu'une grille peut contenir. **TOGGLES EXCLUSIFS (un
   à la fois)** est sous TOGGLE.

La grille prend la largeur de l'onglet, ses colonnes se la partagent, à la première place libre. Ses éléments sont nommés
1, 2, 3... de gauche à droite, puis ligne par ligne, et arrivent sélectionnés : déplacez-les ensemble, ou ouvrez leur
fenêtre EDIT pour les régler tous d'un coup ([plusieurs à la fois](../tips/multiple-selection.md)).

## Ce qu'une grille contient

[TRIGGER](trigger.md), [TOGGLE](toggle.md), [FADER](fader.md), [KNOB](knob.md), [WHEEL](wheel.md), [X/Y PAD](xy-pad.md),
[POLAR PAD](polar-pad.md), [COULEUR](colour.md), [TIMECODE](timecode.md), [RAW TEXT](raw-text.md) et [KEYS](keys.md). Les
autres s'ajoutent un par un.

Chaque élément d'une grille est un élément à part entière : il envoie, se déplace et se supprime comme un élément ajouté
seul. Les TOGGLES EXCLUSIFS restent une banque, un seul allumé : voir [TOGGLE](toggle.md#exclusive-toggles).

!!! note "Dans l'édition de base"
    Une grille de KEYS demande easyOSC Pro.
