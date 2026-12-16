---
sources:
  - easyOSC/MainPage.Add.cs
  - easyOSC/Lang/windows/add.txt
checked: 87affaa8
---

# Les valeurs par défaut d'un élément

!!! tip "Astuce"
    Un geste ou un raccourci bon à savoir. Le tout est dans la [documentation](../index.md).

Chaque nouveau [FADER](../elements/fader.md) que vous ajoutez peut commencer avec votre nom, vos couleurs, votre plage et vos messages, au lieu de ceux d'easyOSC.

## Étapes { #steps }

1. Ouvrez un [layout](../layouts/edit.md) à vous et cliquez sur **EDIT**.
2. Cliquez sur **+ AJOUTER…**.
3. ![](../images/fr/tips/element-defaults-1.webp){ .phone-shot } **Gardez le doigt** sur la ligne **FADER**, puis touchez **CONFIGURER LES DÉFAUTS…**.
4. ![](../images/fr/tips/element-defaults-2.webp){ .phone-shot } La fenêtre **PAR DÉFAUT · FADER** s'ouvre : *Chaque nouveau commence ainsi.* Réglez-la comme n'importe quelle [fenêtre EDIT](../layouts/edit-window.md) :
   son nom, ses couleurs, MIN et MAX, ce qu'il envoie.
5. Cliquez sur **VALIDER**.

Ajoutez un FADER : il commence avec ce que vous avez réglé. Les faders déjà sur vos layouts ne changent pas.

Pour revenir à ceux d'easyOSC : gardez de nouveau le doigt sur la ligne, **RÉTABLIR LES RÉGLAGES D'USINE** (là dès qu'un type a des défauts à vous).

Chaque élément de la liste + AJOUTER a ses propres valeurs par défaut, sauf GRILLE, TOGGLES EXCLUSIFS, [RESET](../elements/reset.md) et CAPTEURS.

!!! tip "Sur un autre téléphone"
    ⚙️ **EXPORTER CONFIG** emporte vos réglages et les valeurs par défaut de vos éléments vers un autre téléphone,
    **IMPORTER CONFIG** les lit là-bas.
