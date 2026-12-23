---
sources:
  - easyOSC/Models/ChangeTo.cs
  - easyOSC/Views/EditControlPopup.Kind.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1d98bdda
---

!!! tip "Consejo"
    Un gesto o un atajo que vale la pena conocer. Todo está en la [documentación](../index.md).

# Cambiar un elemento por otro

Un FADER que debía ser una PERILLA: no hace falta rehacerlo. En su [ventana EDIT](../layouts/edit-window.md), toca
**⇄ CAMBIAR A** en la primera línea y luego el tipo en que se convierte:

| Familia | |
| --- | --- |
| [TRIGGER](../elements/trigger.md) y [TOGGLE](../elements/toggle.md) | pulsar y soltar pasan a ser ON y OFF |
| [FADER](../elements/fader.md), [PERILLA](../elements/knob.md) y [RUEDA](../elements/wheel.md) | el mismo valor, girado en lugar de deslizado |
| [X/Y PAD](../elements/xy-pad.md) y [POLAR PAD](../elements/polar-pad.md) | X e Y pasan a ser el ángulo y la distancia |

Conserva su nombre, sus mensajes, su patch, su MIDI, sus colores y su lugar: su dirección sigue igual. Lo que el nuevo no
usa también se guarda: si lo cambias de nuevo, vuelve a ser como era. **↶** lo deshace; **CANCELAR** no guarda nada.
