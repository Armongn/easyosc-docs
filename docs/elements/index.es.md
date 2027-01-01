---
sources:
  - easyOSC/Lang/windows/add.txt
  - easyOSC/Lang/windows/main.txt
  - easyOSC/Models/ControlCatalog.cs
checked: c8d15ec5
---

# Elementos

Todo lo que **+ AGREGAR…** pone en un [layout](../layouts/edit.md), en su orden: toca un nombre para ver su página. Lo que
envía cada uno está en [Los mensajes OSC](../osc/messages.md).

--8<-- "_generated/elements-es.md"

## Varios a la vez

Al final de la lista de + AGREGAR:

| Fila | Pone en la pestaña |
| --- | --- |
| [**CUADRÍCULA DE CONTROLES…**](grid.md) | una cuadrícula de un mismo elemento, hasta 12 columnas y 12 filas: primero se pregunta cuántos de cada uno |
| **TOGGLES EXCLUSIVOS (uno a la vez)** | una cuadrícula de toggles donde solo uno está encendido: consulta [TOGGLE](toggle.md#exclusive-toggles) |

El [CODIFICADOR](encoder.md), la [SPHERE](sphere.md), el [PIANO](piano.md), el [LFO](lfo.md), el [TECLADO](keyboard.md), el [TRACKPAD](trackpad.md), el
[RECEIVER](receiver.md), el [FEED](feed.md), el [TCP](tcp.md), la [IP](ip.md), el [INFRARROJO](infrared.md), el
[FIXTURE TEST](fixture-test.md), el [STACK](stack.md), los [GROUPS](groups.md), [SENSORES](sensors.md), la [NAVEGACIÓN](navigation.md), la [MEMORIA](memory.md), el [RESET](reset.md) y el [ENLARGE](enlarge.md) se
agregan de uno en uno.

!!! note "En la edición básica"
    La edición básica tiene todos los elementos excepto SENSORES y NAVEGACIÓN. Estos necesitan easyOSC Pro:

    --8<-- "_generated/elements-demo-es.md"
