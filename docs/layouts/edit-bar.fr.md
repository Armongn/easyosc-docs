---
sources:
  - easyOSC/MainPage.xaml
  - easyOSC/Lang/windows/main.txt
checked: 966406cc
---

# La barre d'édition

![The edit bar and the selection bar](../images/fr/editors/edit-bar.webp){ .phone-shot }

En [EDIT](edit.md), deux barres en bas de l'écran. **⌃** les met en haut, **⌄** les remet en bas.

## La barre d'édition

![La barre d'édition](../images/fr/editors/edit-bar-strip.webp){ .bar-shot }

Toujours à l'écran en EDIT.

| Bouton | Fait |
| --- | --- |
| **+ AJOUTER…** | ajoute un élément : voir [le menu + AJOUTER](#the-add-menu) |
| **ENREGISTRER** | confirme que le layout est enregistré : chaque changement est enregistré au moment où vous le faites |
| **ENREGISTRER SOUS…** | enregistre une copie du layout sous un nouveau nom |
| **↶** | [annule](../tips/undo.md) le dernier changement ; **gardez le doigt dessus** et glissez-le sur le ↷ au-dessus pour [rétablir](../tips/undo.md#retablir) |

## Le menu + AJOUTER { #the-add-menu }

**+ AJOUTER…** ouvre **AJOUTER UN CONTRÔLE** sur tout l'écran : chaque élément, en **tuiles** (la première fois) ou en **liste**,
les deux icônes en haut à droite ; il reste comme vous l'avez laissé. Touchez un élément : il va sur le layout. Son **⋯** rond -
ou **en gardant le doigt dessus** - règle les valeurs par défaut de son type ([les valeurs par défaut d'un élément](../tips/element-defaults.md)).
Chacun a sa page dans [les éléments](../elements/index.md).

![+ AJOUTER, en liste](../images/fr/editors/add-list.webp){ .phone-shot .pair } ![+ AJOUTER, en tuiles](../images/fr/editors/add-tiles.webp){ .phone-shot .pair }

## La barre de sélection { #the-selection-bar }

![La barre de sélection](../images/fr/editors/selection-bar.webp){ .bar-shot }

Au-dessus de la barre d'édition tant que quelque chose est sélectionné.

| Bouton | Fait |
| --- | --- |
| le nom | l'élément sélectionné, ou combien il y en a |
| **✎** | ouvre sa [fenêtre EDIT](edit-window.md), comme le fait un double clic |
| **▢** | carré ou rond ; gardez le doigt dessus pour l'[arrondi des coins](../tips/rounded-corners.md) |
| **⊙** | allumé (par défaut) : l'élément garde un doigt qui a commencé sur lui. Éteint : [un pouce balaie une rangée](../tips/sweep-a-row.md) |
| **V\|H** | couche un fader sur le côté, ou le redresse |
| **⧉** | duplique la sélection |
| **+** | ajoute à la [sélection](../tips/multiple-selection.md) les prochains éléments sur lesquels vous cliquez |
| **🗑** | supprime la sélection |
