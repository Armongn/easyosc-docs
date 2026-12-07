---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Models/ElementBuild.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/es/add/knob.png){ .add-icon } PERILLA

<div class="element-top" markdown>
![The KNOB](../images/es/elements/knob.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/knob-osc.webp){ .window-part }](../images/es/elements/knob-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/knob-misc.webp){ .window-part }](../images/es/elements/knob-misc.webp)
</div>

Un potenciómetro: un valor en un arco con un tope a cada lado, como el control giratorio de una consola.

## Tocarla

Pon tu dedo en su anillo y gira alrededor de su centro: la aguja sigue tu dedo y se detiene en cada extremo.

## Lo que envía

Lo mismo que un [FADER](fader.md): su posición, un float de 0 a 1 de forma predeterminada, o el rango MIN - MAX en las
formas INTEGER y FLOAT. Consulta [Los mensajes OSC](../osc/messages.md#the-values-form).

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **MIN**, **MAX** | el rango que muestra la perilla, y que se envía con las formas INTEGER o FLOAT |
| **PREDETERMINADO** | donde empieza, y adonde la regresa [RESET](reset.md) |
| **REGRESO AL SOLTAR** | regresa a su PREDETERMINADO en cuanto la sueltas. Desactivado: se queda donde la dejas. |
| **TOMAR EL FOCO** | activado: la perilla conserva un dedo que empezó sobre ella |
| **RECIBIR FEEDBACK OSC** | lo que regresa a su dirección la gira, nunca se reenvía |

## DMX, MIDI y sensores

| | |
| --- | --- |
| **DMX** | un canal (dos en [**16 BITS**](../glossary.md#16-bit)): consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | un CC a través de [easyOSCNode](../glossary.md#easyoscnode), de 0 a 127 |
| **SENSORES** | un sensor puede girarla; su interruptor SENSOR ON / OFF es el botón redondo de su centro |
