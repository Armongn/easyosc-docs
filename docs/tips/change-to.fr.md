---
sources:
  - easyOSC/Models/ChangeTo.cs
  - easyOSC/Views/EditControlPopup.Kind.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1d98bdda
---

!!! tip "Astuce"
    Un geste ou un raccourci bon à savoir. Le tout est dans la [documentation](../index.md).

# Changer un élément en un autre

Un FADER qui aurait dû être un POTARD : pas besoin de le refaire. Dans sa [fenêtre EDIT](../layouts/edit-window.md),
touchez **⇄ CHANGER EN** sur la première ligne, puis le type qu'il devient :

| Famille | |
| --- | --- |
| [TRIGGER](../elements/trigger.md) et [TOGGLE](../elements/toggle.md) | l'appui et le relâchement deviennent ON et OFF |
| [FADER](../elements/fader.md), [POTARD](../elements/knob.md) et [ROUE](../elements/wheel.md) | la même valeur, tournée au lieu de glissée |
| [X/Y PAD](../elements/xy-pad.md) et [POLAR PAD](../elements/polar-pad.md) | X et Y deviennent l'angle et la distance |

Il garde son nom, ses messages, son patch, son MIDI, ses couleurs et sa place : son adresse reste la même. Ce que
le nouveau n'utilise pas est gardé aussi : changé à nouveau, il redevient tel quel. **↶** le reprend ; **ANNULER** ne garde rien.
