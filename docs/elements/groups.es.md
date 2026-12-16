---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/elements/groups.txt
checked: 87affaa8
---

# ![](../images/en/add/groups.png){ .add-icon } GROUPS

<div class="element-top" markdown>
![The GROUPS](../images/es/elements/groups.webp){ .element-shot }
</div>

Una zona de tu [layout](../layouts/edit.md) que contiene varios grupos de elementos, y un banco de botones que muestra un
grupo a la vez: página 1, página 2, página 3... en el mismo lugar de la pantalla. Todas las ediciones lo tienen.

## Agregarlo

1. En [EDIT](../layouts/edit-bar.md), toca **+ AGREGAR…** y luego **GROUPS**.
2. Elige sus botones como para una **CUADRÍCULA DE CONTROLES…**: cuántas **COLUMNAS** y **FILAS** (4 × 1 al principio), luego **SIGUIENTE**.
   Llegan como un bloque de [TOGGLES](toggle.md) exclusivos: uno siempre encendido, el primero al inicio, cada uno
   mostrando su grupo.
3. Aparece la zona, con su borde en su **COLOR**.

## Llenar los grupos

En EDIT, una barra **1 2 3...** está encima de la zona: toca un número y luego pon elementos en la zona; pertenecen a ese
grupo. Un elemento que sueltas dentro de la zona se une al grupo mostrado; arrastrado afuera, lo deja. Cada botón lleva
el pequeño cuadro de su grupo en su esquina.

**DUPLICAR** sobre botones de grupos pregunta primero: **EN EL MISMO GROUPS** (un grupo más en este GROUPS por cada uno,
sus elementos copiados) o **EN UN NUEVO GROUPS** (un GROUPS nuevo al lado, con sus propios botones).

Cambia el tamaño de la zona con sus manijas: sola, conserva sus elementos como están (selecciónalos también para cambiar
el tamaño de todo).

## Su ventana EDIT

| Ajuste | Hace |
| --- | --- |
| **NÚMERO DE GRUPOS** | de 1 a 144. Más: se agregan botones junto al banco. Menos: se van los últimos grupos, con sus elementos (se pregunta primero) |
| **COLOR** | el borde de la zona |

## Tocarlo

Toca un botón: la zona muestra su grupo, los demás se ocultan. Los elementos de los grupos ocultos siguen funcionando:
un [LFO](lfo.md) sigue enviando.
