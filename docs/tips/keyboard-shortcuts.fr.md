---
sources:
  - easyOSC/Models/Shortcuts.cs
  - easyOSC/Platforms/Windows/ShortcutsSection.cs
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

!!! tip "Astuce"
    Un geste ou un raccourci bon à savoir. Le tout est dans la [documentation](../index.md).

# Raccourcis clavier

Sous **Windows**, easyOSC répond au clavier. **RACCOURCIS CLAVIER**, dans ⚙️ [DIVERS](../settings/misc.md), les liste et
permet de les changer : cliquez sur un raccourci, puis appuyez sur les nouvelles touches (Échap le garde). Une combinaison
déjà prise par une autre ligne est refusée. **TOUCHES PAR DÉFAUT** les remet toutes.

## Les touches de l'édition { #the-edits-keys }

| Touches | Fait |
| --- | --- |
| **Ctrl+E** | EDIT activé / désactivé |
| **Ctrl+Shift+A** | ouvre **+ AJOUTER** |
| **Ctrl+Z** | [annuler](undo.md) |
| **Ctrl+Y** | rétablir |
| **Ctrl+D** | duplique la sélection |
| **Ctrl+C** | copie la sélection |
| **Ctrl+V** | la colle |
| **Delete** | supprime la sélection |
| **Ctrl+A** | sélectionne tous les éléments du [layout](../layouts/edit.md) |

## + AJOUTER : la lettre de chaque élément { #add-each-elements-letter }

Avec + AJOUTER ouvert (**Ctrl+Shift+A**), une lettre ajoute un élément. La lettre s'affiche sur sa ligne : soulignée dans
son nom quand il la contient, sinon à droite de la ligne.

| Lettre | Élément | Lettre | Élément |
| --- | --- | --- | --- |
| **T** | [TRIGGER](../elements/trigger.md) | **D** | [FEED](../elements/feed.md) |
| **G** | [TOGGLE](../elements/toggle.md) | **P** | [TCP](../elements/tcp.md) |
| **F** | [FADER](../elements/fader.md) | **I** | [FIXTURE TEST](../elements/fixture-test.md) |
| **K** | [POTARD](../elements/knob.md) | **N** | [INFRAROUGE](../elements/infrared.md) |
| **W** | [ROUE](../elements/wheel.md) | **S** | [CAPTEURS](../elements/sensors.md) |
| **E** | [ENCODEUR](../elements/encoder.md) | **Z** | [RESET](../elements/reset.md) |
| **X** | [X/Y PAD](../elements/xy-pad.md) | **Q** | [STACK](../elements/stack.md) |
| **O** | [POLAR PAD](../elements/polar-pad.md) | **A** | [ENLARGE](../elements/enlarge.md) |
| **C** | [COLOUR](../elements/colour.md) | **M** | [TIMECODE](../elements/timecode.md) |
| **H** | [SPHERE](../elements/sphere.md) | **R** | [TEXTE BRUT](../elements/raw-text.md) |
| **L** | [LFO](../elements/lfo.md) | **B** | [CLAVIER](../elements/keyboard.md) |
| **Y** | [TOUCHES](../elements/keys.md) | **V** | [RECEIVER](../elements/receiver.md) |

Chaque lettre se change dans **+ ADD : LA LETTRE DE CHAQUE ÉLÉMENT** : une seule lettre ou un chiffre, sans touche tenue
avec.
