---
sources:
  - easyOSC/Views/EditControlPopup.Navigation.cs
  - easyOSC/Models/Navigation.cs
  - easyOSC/Lang/elements/navigation.txt
checked: e8f25a49
---

# ![](../images/en/add/navigation.png){ .add-icon } NAVEGACIÓN

Un botón que abre otro layout: el camino de una pantalla a la siguiente en una [PRESENTACIÓN](../settings/lock.md#presentation).
Todo lo demás es de un [TRIGGER](trigger.md): su color, su imagen, su texto, DMX, MIDI, los sensores.

## Tocarlo { #play-it }

Tócalo: abre adonde va. Fuera del bloqueo, abre la pestaña que lleva el layout, y lo dice cuando ninguna lo lleva. Bloqueado
en PRESENTACIÓN, el propio layout, a pantalla completa. Un layout que dejas sigue enviando, como una pestaña que no se ve.

Bloqueado en PRESENTACIÓN, **mantén presionado un botón NAVEGACIÓN 3 s** para abrir DESBLOQUEAR.

## Sus ajustes en EDIT { #its-settings-in-edit }

| Ajuste | Lo que hace |
| --- | --- |
| **VA A** | **UN LAYOUT** (a elegir), **HOME** (el layout elegido como HOME en ⚙️ BLOQUEO, PRESENTACIÓN) o **VOLVER** (la pantalla anterior: el mismo botón se copia en todas partes) |
| **NOMBRE** | vacío, el botón muestra adónde lleva: HOME, VOLVER o el nombre del layout. **AUTO** al lado vuelve a poner ese nombre |
| **ENVIAR OSC** | apagado al principio: solo cambia de pantalla. Encendido: envía como un TRIGGER |

Un layout renombrado: cada botón que llevaba a él lo sigue, y HOME también.

!!! note "En la edición básica"
    + AGREGAR no tiene NAVEGACIÓN: necesita easyOSC Pro. El que ya está en un layout funciona.
