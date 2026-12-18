---
sources:
  - easyOSC/MainPage.Add.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Models/ControlCatalog.cs
checked: bef98358
---

# ![](../images/en/add/grid.png){ .add-icon } CUADRÍCULA DE CONTROLES

<div class="element-top" markdown>
![Una CUADRÍCULA DE CONTROLES](../images/es/elements/grid.webp){ .element-shot }
[![Su tamaño: COLUMNAS y FILAS](../images/es/elements/grid-size.webp){ .window-part }](../images/es/elements/grid-size.webp)
</div>

Un elemento varias veces a la vez, en columnas y filas: una fila de faders, un muro de triggers, una línea de knobs. Hasta
12 columnas y 12 filas. Todas las ediciones la tienen.

## Agregarla

1. En [EDIT](../layouts/edit-bar.md), toca **+ AGREGAR…** y luego **CUADRÍCULA DE CONTROLES…**.
2. Indica cuántas **COLUMNAS** y **FILAS** (de 1 a 12 cada una) y luego **SIGUIENTE**. El tamaño se guarda para la
   siguiente cuadrícula, también en la siguiente sesión: 4 × 2 la primera vez.
3. Elige su elemento en la lista **CUADRÍCULA 4 × 2 DE…**: los que una cuadrícula puede contener. **TOGGLES EXCLUSIVOS
   (uno a la vez)** está bajo TOGGLE.

La cuadrícula ocupa el ancho de la pestaña, repartido entre sus columnas, en el primer lugar libre. Sus elementos se llaman
1, 2, 3... de izquierda a derecha, fila por fila, y llegan seleccionados: muévelos juntos o abre su ventana EDIT para
ajustarlos todos a la vez ([varios a la vez](../tips/multiple-selection.md)).

## Lo que contiene una cuadrícula

[TRIGGER](trigger.md), [TOGGLE](toggle.md), [FADER](fader.md), [KNOB](knob.md), [WHEEL](wheel.md), [X/Y PAD](xy-pad.md),
[POLAR PAD](polar-pad.md), [COLOR](colour.md), [TIMECODE](timecode.md), [RAW TEXT](raw-text.md) y [KEYS](keys.md). Los
demás se agregan de uno en uno.

Cada elemento de una cuadrícula es un elemento propio: envía, se mueve y se borra como uno agregado solo. Los TOGGLES
EXCLUSIVOS siguen siendo un banco, uno solo encendido: ver [TOGGLE](toggle.md#exclusive-toggles).

!!! note "En la edición básica"
    Una cuadrícula de KEYS necesita easyOSC Pro.
