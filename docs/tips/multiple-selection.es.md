---
sources:
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/main.txt
  - easyOSC/Lang/windows/arguments.txt
checked: 87affaa8
---

# Editar varios elementos a la vez

!!! tip "Consejo"
    Un gesto o un atajo que vale la pena conocer. Todo está en la [documentación](../index.md).

Ocho faders, llamados de `CH_1` a `CH_8`, de un mismo color, en los canales DMX 1 a 8, cada uno enviando su propio número
de cue: una sola ventana para todos.

## Seleccionarlos

En EDIT, de tres maneras:

- dibuja un recuadro a su alrededor en una parte vacía de la cuadrícula;
- **mantén el dedo quieto medio segundo**, incluso sobre un elemento, y luego dibuja el recuadro;
- toca **+** en la [barra de selección](../layouts/edit-bar.md#the-selection-bar) y luego cada elemento, uno tras otro.

![](../images/es/tips/multiple-selection-1.webp){ .phone-shot } El orden en que los seleccionas es el orden en que se numeran. Lo que toma un recuadro se numera en orden de
lectura: primero la fila de arriba, cada fila de izquierda a derecha (o en el orden del barrido: ⚙️ [VARIOS](../settings/misc.md),
**Lazo: seleccionar en el orden del barrido**). Un recuadro dibujado enciende **+**: dibuja otro y se suma a la selección,
después del primero. Con **+** encendido, un toque en un elemento seleccionado lo quita. Si desactivas y vuelves a activar EDIT, se vuelve a
seleccionar un solo elemento.

## Configurarlos

![](../images/es/tips/multiple-selection-2.webp){ .phone-shot } Toca **✎** en la [barra de selección](../layouts/edit.md#the-selection-bar): la ventana dice **EDITANDO TODOS LOS CONTROLES SELECCIONADOS**. (Un doble clic edita solo el elemento en el que hiciste clic.)

![](../images/es/tips/multiple-selection-3.webp){ .phone-shot } **OK**: su única ventana. Lo que hace cada ajuste para todos:

<div class="clear"></div>

| Ajuste | Para varios elementos |
| --- | --- |
| **NOMBRE** | un **prefijo**: cada elemento conserva un número, en el orden de selección. `CH_` da `CH_1`, `CH_2`... Un `#` pone el número donde está: `CH_#_L` da `CH_1_L`, `CH_2_L`... Su **PASO** es 1 cada vez que se abre: 10 da `CH_1`, `CH_11`, `CH_21`... |
| **COLOR** | se aplica a todos |
| **CANAL DMX** | reparte toda la selección a partir de ahí, cada elemento toma los canales que necesita: 1, 2, 3... |
| un **INTEGER** o un **FLOAT** fijo | un **INICIO** y un **PASO**: INICIO 10, PASO 1 da 10, 11, 12... |
| **FORZAR DIRECCIÓN** | `#` se vuelve el número de cada elemento: `/cue/#` da `/cue/1`, `/cue/2`... |
| **VALOR QUE LO ENCIENDE** | con un **PASO**, el primer elemento toma el valor escrito, cada uno de los siguientes + PASO |

Los argumentos que difieren de un elemento a otro no se muestran, y se indica. **MISMA LISTA PARA TODOS** le da a cada
elemento exactamente la lista que ves: toca **REEMPLAZAR** para confirmar.

Toca **ACTUALIZAR**: todos los elementos seleccionados toman los cambios.

Consulta [Los mensajes OSC](../osc/messages.md#several-elements-at-once) para los argumentos.
