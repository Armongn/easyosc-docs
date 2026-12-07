---
sources:
  - easyOSC/Controls/FaderView.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
---

# ![](../images/es/add/fader.png){ .add-icon } FADER

<div class="element-top" markdown>
![The FADER](../images/es/elements/fader.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/fader-osc.webp){ .window-part }](../images/es/elements/fader-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/fader-misc.webp){ .window-part }](../images/es/elements/fader-misc.webp)
</div>

Un deslizador: un valor, de su MIN a su MAX. De pie de forma predeterminada; **V|H** en la
[barra de selección](../layouts/edit.md#the-selection-bar) lo acuesta.

## Tocarlo

Tócalo en cualquier lugar: la manija salta bajo tu dedo y lo sigue. No tienes que atrapar la manija primero.

## Lo que envía

Su posición, como un float de 0 a 1 de forma predeterminada, digan lo que digan MIN y MAX. Para enviar el propio rango
MIN - MAX, como entero o como float, elige la forma del VALOR: consulta
[Los mensajes OSC](../osc/messages.md#the-values-form). Envía mientras se mueve.

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **MIN**, **MAX** | el rango que muestra el fader (0 y 100 en uno nuevo), y que se envía con las formas INTEGER o FLOAT |
| **PREDETERMINADO** | donde empieza, y adonde lo regresa [RESET](reset.md) |
| **REGRESO AL SOLTAR** | activado: regresa a su PREDETERMINADO en cuanto lo sueltas. Desactivado: se queda exactamente donde lo dejas. |
| **TOMAR EL FOCO** | activado: el fader conserva un dedo que empezó sobre él. Desactivado: un dedo que se desliza ajusta cada elemento por el que pasa (el **⊙** de la [barra de selección](../layouts/edit-bar.md#the-selection-bar)). |
| **APRENDER** | junto a **FORZAR DIRECCIÓN**: mueve el control en tu programa, toca su línea - su dirección, su número como VALOR (INTEGER o FLOAT como llegó, MIN y MAX el menor y el mayor recibidos) y RECIBIR FEEDBACK OSC activado. Ver [APRENDER](../tips/learn.md). |
| **RECIBIR FEEDBACK OSC** | lo que regresa a su dirección lo mueve, nunca se reenvía. El PUERTO DE RECEPCIÓN de [⚙️ OSC](../settings/osc.md) debe estar activo. |

**LO QUE SALE** muestra lo que sale, `/easyOSC/FADER ,f 0.0`, y una **PREVIEW**, que no es un ajuste: *al 0 %, la
pantalla muestra 0*.

## DMX, MIDI y sensores

| | |
| --- | --- |
| **DMX** | un canal (dos en [**16 BITS**](../glossary.md#16-bit)): consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | un CC a través de [easyOSCNode](../glossary.md#easyoscnode), de 0 a 127 |
| **SENSORES** | un sensor puede moverlo: consulta [el tutorial de la brújula](../tutorials/wheel-on-compass.md). Su interruptor SENSOR ON / OFF ocupa una celda de la cuadrícula en su extremo. |

## Varios a la vez

**+ AGREGAR… › CUADRÍCULA DE CONTROLES… › FADER** pone una fila o una cuadrícula de ellos en la pestaña, hasta 12 × 12.
