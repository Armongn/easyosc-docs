---
sources:
  - easyOSC/Platforms/Windows/MainPage.RightClick.cs
  - easyOSC/Platforms/Windows/TcpFunctionsPanel.cs
  - easyOSC/Platforms/Windows/PcLockPage.cs
  - easyOSC/Models/WheelTurn.cs
checked: 2d755c65
---

# easyOSC para Windows

![Un layout en EDIT, las funciones de un dispositivo a su izquierda](../images/es/windows/functions.webp){ .pc-shot }

La misma app que en el teléfono, en una ventana: los mismos [layouts](../layouts/edit.md), los mismos elementos, los mismos ajustes. Esto es lo que
agregan un ratón y un teclado. Descárgala en [Software](../downloads/software.md); lo que trajo cada
versión: [Changelogs](../changelogs-windows.md).

<div class="clear"></div>

## El primer inicio

easyOSC para Windows se abre una vez, con tu teléfono:

1. Ábrelo: muestra un código QR.
2. En un teléfono con **easyOSC Pro 2.0.1 o posterior**: ⚙️ [NODE](../settings/node.md), **VINCULACIÓN CON EL NODE** › **ESCANEAR UN QR**.
3. Escribe el código que muestra el teléfono y luego **DESBLOQUEAR**. Esta computadora queda abierta después.

## La rueda

Sobre un fader, un knob o una rueda, la rueda del ratón lo mueve:

| Rueda | Cada paso |
| --- | --- |
| sola | 2 % |
| con **Ctrl** | 0,2 % |
| con **Mayús** | 4 % |
| en un [CODIFICADOR](../elements/encoder.md) | un paso |

## El clic derecho

**En una pestaña**: sus **PARÁMETROS…**, su **MULTIMEDIA…**, **EXPORTAR…**, **GUARDAR COMO…**, **ELIMINAR EL LAYOUT…**, luego **PESTAÑA** agrega una y
**QUITAR LA PESTAÑA** quita esta, al instante.

![El clic derecho en una pestaña](../images/es/windows/tab-menu.webp){ .pc-shot }

**En el layout**: los parámetros de la pestaña, y **AGREGAR** pone un elemento donde hiciste clic. En un elemento, en EDIT: **EDITAR…**, **DUPLICAR**,
**ELIMINAR**.

**En una imagen de [MULTIMEDIA](../layouts/media.md)**: su menú.

<div class="clear"></div>

## Mantener pulsado, arrastrar

- Mantén el botón en una pestaña, un layout o un elemento de + AGREGAR: el mismo menú que con un dedo en el teléfono.
- Arrastra un **⋮⋮** para poner una lista en tu orden, una imagen de MULTIMEDIA a la pestaña, la pantalla o una carpeta.

## Las funciones de un dispositivo { #functions }

En EDIT, clic derecho en el layout: **FUNCIONES DE UN DISPOSITIVO…** abre una lista a su izquierda.

1. Elige el dispositivo y su dirección. Ya están puestos si el layout tiene un botón [TCP](../elements/tcp.md).
2. **SNIFF** le pregunta al dispositivo lo que tiene: sus entradas, sus presets, por su nombre.
3. Arrastra una línea a un botón TCP: ahora hace eso. En un lugar vacío, se crea un botón nuevo, ya configurado.

O haz clic en la línea y luego en el botón. [Ctrl+Z](../tips/undo.md) lo deshace.

## El teclado

**Ctrl+E** para EDIT, **Ctrl+Z** y **Ctrl+Y** en cada ventana que tiene un ↶, una letra por elemento: ver
[Atajos de teclado](../tips/keyboard-shortcuts.md).

## Un layout para un teléfono { #screen }

Clic derecho en su pestaña, **PARÁMETROS…**, **PANTALLA**: elige tu teléfono, o **ESCRIBIR UN TAMAÑO**. El layout se muestra entonces con esa forma,
como será en el teléfono.
