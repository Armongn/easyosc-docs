---
sources:
  - easyOSC/Controls/XYPadView.cs
  - easyOSC/Lang/elements/xypad.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/es/add/xy-pad.png){ .add-icon } X/Y PAD

<div class="element-top" markdown>
![The X/Y PAD](../images/es/elements/xy-pad.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/xy-pad-osc.webp){ .window-part }](../images/es/elements/xy-pad-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/xy-pad-misc.webp){ .window-part }](../images/es/elements/xy-pad-misc.webp)
</div>

Un cuadrado con dos valores: **X** a lo ancho, **Y** de arriba abajo (1 arriba). La posición de una cámara, el lugar de
un sonido en el escenario. Por Bluetooth también puede ser el trackpad de la computadora.

## Tocarlo

Tócalo en cualquier lugar: el punto salta bajo tu dedo y lo sigue. Su X y su Y se escriben en su esquina superior
derecha.

## Lo que envía

X y Y en **un solo mensaje**, dos floats de 0 a 1 de forma predeterminada, así los dos siempre llegan juntos:
`/easyOSC/XY_PAD 0.25 0.8`. Cada eje tiene su propio VALOR, en las formas de un fader: consulta
[Los mensajes OSC](../osc/messages.md#the-values-form). Para enviar cada eje a su propia dirección, consulta
[varios mensajes](../osc/messages.md#several-messages).

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **MIN X**, **MAX X** · **MIN Y**, **MAX Y** | el rango de cada eje, que se muestra en el pad y se envía con las formas INTEGER o FLOAT |
| **X PREDETERMINADO** · **Y PREDETERMINADO** | donde empieza el punto, y adonde lo regresa [RESET](reset.md) |
| **REGRESO AL SOLTAR** | el punto regresa a su PREDETERMINADO en cuanto lo sueltas |
| **RECIBIR FEEDBACK OSC** | lo que regresa a su dirección mueve el punto, nunca se reenvía |
| **USAR COMO TRACKPAD** | activado: mueve el puntero de la computadora por BLUETOOTH. Toca para hacer clic, toca con dos dedos para el clic derecho, arrastra con dos dedos para desplazarte. Sin OSC mientras está activado. |
| **VELOCIDAD DEL MOUSE** | la velocidad del puntero, de 0.3x a 4.0x |
| **MOSTRAR LOS BOTONES DEL MOUSE EN EL TRACKPAD** | IZQUIERDO y DERECHO en la parte de abajo del pad: mantén presionado uno y mueve otro dedo para arrastrar |

## DMX, MIDI y sensores

| | |
| --- | --- |
| **DMX** | dos canales, X y luego Y (cuatro en [**16 BITS**](../glossary.md#16-bit)): consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | dos CC a través de [easyOSCNode](../glossary.md#easyoscnode): X en su número, Y en el siguiente |
| **SENSORES** | la inclinación o el movimiento del teléfono pueden mover el punto. **EJE**: **TODOS**, una sola fuente mueve los dos ejes; **SEPARADOS**, cada eje tiene la suya. Su interruptor SENSOR ON / OFF está debajo del pad. |
