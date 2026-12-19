---
sources:
  - easyOSC/Controls/StackSectionView.cs
  - easyOSC/Lang/elements/stack.txt
checked: c8d15ec5
---

# ![](../images/en/add/stack.png){ .add-icon } STACK

<div class="element-top" markdown>
![The STACK](../images/es/elements/stack.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/es/elements/stack-misc.webp){ .window-part }](../images/es/elements/stack-misc.webp)
</div>

Una cue list en un botón: cada presión reproduce la línea siguiente. Una línea ajusta un elemento: un fader hace un fade
hasta un nivel, un toggle se enciende, la cara de un [FIXTURE TEST](fixture-test.md) vuelve. Su cara muestra cuántas
líneas tiene.

## Tocarlo

Presiónalo: se reproduce la línea siguiente. Con **MOSTRAR EL BOTÓN RESET**, el botón se divide 1/3 - 2/3:
[**RESET**](reset.md), a la izquierda, detiene la lista y limpia su cara.

## La cue list

![Su ventana EDIT: LO QUE SALE y la cue list (en francés)](../images/es/elements/stack-edit.webp){ .phone-shot }

Haz doble clic en él en EDIT: su ventana contiene la **CUE LIST**, una línea por cue. **+ AGREGAR** debajo de ella agrega
una línea: un elemento nuevo, o **UN ELEMENTO DE ESTA PESTAÑA…** como referencia.

| Dónde vive el elemento de una línea | |
| --- | --- |
| **de la pestaña** (una referencia, en verde) | el elemento se queda en la pestaña: el stack lo reproduce, tu dedo todavía puede moverlo |
| **está dentro del stack** (en rojo) | el elemento solo está en el stack: no está en la pestaña |

El **⋯** de una línea mueve su elemento: **A LA PESTAÑA, CONSERVAR UNA REFERENCIA**, **A LA PESTAÑA, FUERA DEL STACK**,
**DESVINCULAR (se queda en la pestaña)**, **MOVER AL STACK (sale de la pestaña)**. Mantén un instante la manija de una línea y arrástrala para
cambiar su lugar.

## Una línea

| Ajuste | Lo que hace |
| --- | --- |
| **GO** | cuándo se reproduce: **AL PRESIONAR**, **DESPUÉS ↑** (cuando la línea de arriba terminó), **CON ↑** (junto con ella) o **GO**: espera la siguiente presión, como una cue list. Cada presión reproduce el siguiente GO; una presión mientras todavía se reproducen líneas inicia el siguiente GO, y lo que se reproduce sigue. El botón dice el siguiente, *GO 2 / 5*, y RESET regresa al principio. |
| su ACCIÓN | lo que le hace a su elemento: el **PRESIONAR**, **SOLTAR** o **PRESIONAR + SOLTAR** de un trigger, el estado de un toggle, un nivel |
| **TIEMPO**, **MIN**, **MAX**, **CURVA** | un fade: cuánto dura, desde dónde, hasta dónde, y su forma |
| **WAIT** | una pausa antes de reproducirse |
| **CAPTURAR** | la cara de un FIXTURE TEST guardada tal como está ahora, devuelta cuando se reproduce la línea. **EDITAR EL ESTADO** la cambia en vivo; CANCELAR la devuelve. |

Un elemento que mueve un sensor: mientras el stack reproduce su línea, el stack lo controla y el sensor espera; cuando la
línea terminó, el sensor vuelve a controlarlo.

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **PRESIONADO MIENTRAS CORRE** | **STOP**, **IGNORAR** o **REINICIAR**: lo que hace una presión mientras todavía se reproducen líneas |
| **DESPLEGAR** / **PLEGAR TODO** | cada línea abierta por completo, o en una sola fila |
| **MOSTRAR EL BOTÓN RESET** | el RESET en el tercio izquierdo del botón |
| **PARAR TRAS EL ÚLTIMO GO** | desactivado: la presión después del último GO vuelve a reproducir la lista desde el principio. Activado: nada hasta RESET. |
