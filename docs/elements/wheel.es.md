---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/wheel.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/es/add/wheel.png){ .add-icon } RUEDA

<div class="element-top" markdown>
![The WHEEL](../images/es/elements/wheel.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/wheel-osc.webp){ .window-part }](../images/es/elements/wheel-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/wheel-misc.webp){ .window-part }](../images/es/elements/wheel-misc.webp)
</div>

Un anillo que da la vuelta completa: un pan, una rueda de color, una posición en un círculo.

## Tocarla

Pon tu dedo en el anillo y gira alrededor de su centro. Pasar por arriba no da saltos: la rueda sigue tu dedo.

## Lo que envía

Lo mismo que un [FADER](fader.md): su posición, un float de 0 a 1 de forma predeterminada, o el rango MIN - MAX en las
formas INTEGER y FLOAT. Consulta [Los mensajes OSC](../osc/messages.md#the-values-form).

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **VUELTAS** | cuántas vueltas hay de MIN a MAX. 1 es una vuelta completa; 4 da un control más fino. |
| **MIN**, **MAX** | el rango que muestra la rueda, y que se envía con las formas INTEGER o FLOAT |
| **PREDETERMINADO** | donde empieza, y adonde la regresa [RESET](reset.md) |
| **REGRESO AL SOLTAR** | regresa a su PREDETERMINADO en cuanto la sueltas |
| **RECIBIR FEEDBACK OSC** | lo que regresa a su dirección la gira, nunca se reenvía |

## DMX, MIDI y sensores

| | |
| --- | --- |
| **DMX** | un canal (dos en [**16 BITS**](../glossary.md#16-bit)): consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | un CC a través de [easyOSCNode](../glossary.md#easyoscnode), de 0 a 127 |
| **SENSORES** | la [BRÚJULA](../sensors/compass.md) la gira como una aguja: consulta [el tutorial de la brújula](../tutorials/wheel-on-compass.md). Su interruptor SENSOR ON / OFF es el botón redondo de su centro. |
