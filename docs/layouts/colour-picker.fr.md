---
sources:
  - easyOSC/Views/ColorEditorPage.xaml.cs
  - easyOSC/Views/EditControlPopup.Colour.cs
  - easyOSC/Lang/windows/colourpicker.txt
checked: c8d15ec5
---

# Le sélecteur de couleur

![The colour picker](../images/en/editors/colour-picker.webp){ .phone-shot }

Dans la [fenêtre EDIT](edit-window.md) d'un élément, **COULEUR** règle sa couleur. Dès qu'il en a une, **FOND**, **TEXTE**,
**ACCENT** et **BORDURE** ont chacun leur propre carré : ils viennent de COULEUR (la bordure comme l'accent), et chacun peut
être changé. COULEUR à nouveau remet les quatre à zéro.

## Choisir une couleur

1. Cliquez sur un carré de couleur : le **SÉLECTEUR DE COULEUR** s'ouvre.
2. Choisissez la couleur sur la roue, puis sa **lumin.**osité et sa **sat.**uration sur leurs curseurs, ou tapez son `#RRGGBB`.
3. **RÉCENTES** garde les dernières couleurs utilisées : cliquez sur l'une d'elles pour la reprendre.
4. Cliquez sur **UTILISER CETTE COULEUR**.

**✕ aucune couleur imposée** rend à l'élément ses couleurs par défaut.

## Copier et coller une couleur

Gardez le doigt sur un carré de couleur :

- **COPIER** met sa couleur dans le presse-papiers du téléphone, en `#RRGGBB` ;
- **COLLER** écrit la couleur que contient le presse-papiers, comme si vous l'aviez choisie. Il n'est proposé que quand le
  presse-papiers contient une couleur, et dit laquelle.

Copiez une couleur sur un élément, collez-la sur un autre : elles sont exactement pareilles.
