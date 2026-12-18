---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/elements/groups.txt
checked: 87affaa8
---

# ![](../images/en/add/groups.png){ .add-icon } GROUPS

<div class="element-top" markdown>
![El GROUPS en EDIT: sus cuatro botones, el grupo del primero mostrado](../images/en/elements/groups-zone.webp){ .element-shot }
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

En EDIT, cada botón lleva un pequeño cuadro en su esquina. Toca el cuadro de un botón: la zona muestra el grupo de ese botón,
el cuadro se rellena y los elementos de los otros grupos se vuelven muy pálidos; entonces no se pueden tocar. Lo que pongas
ahora en la zona pertenece a ese grupo:

- **+ AGREGAR…** con la zona o uno de sus elementos seleccionado: el nuevo elemento va al grupo mostrado, en su primer
  lugar libre.
- Un elemento que sueltas dentro de la zona se une al grupo mostrado; arrastrado fuera de la zona, deja su grupo.
- **A otro grupo, sin abrirlo**: lleva un elemento o una selección sobre un botón de GROUPS. El botón se rodea enseguida y
  se enciende al cabo de medio segundo: suelta y van a ese grupo, donde fueron tomados, o a los primeros lugares libres de
  la zona, uno tras otro, cuando venían de fuera. Un elemento más grande que la zona se queda fuera, al lado.

## Mover los botones y la zona

- Un toque en un botón de GROUPS selecciona todo su banco: se mueven juntos.
- Su cuadro toma ese botón solo, con su zona: vuelve a tocar el botón y arrástralo, solo se mueve él. Las manijas de la zona
  aparecen al lado: la redonda, en el centro de su borde superior, mueve la zona con los elementos de todos los grupos; las
  demás cambian su tamaño (sola, la zona conserva sus elementos como están; selecciónalos también para cambiar el tamaño de
  todo).
- Una pulsación larga inicia el lazo, como en todas partes: sobre un botón de GROUPS, conserva solo ese botón.

**DUPLICAR** sobre botones de grupos pregunta primero: **EN EL MISMO GROUPS** (un grupo más en este GROUPS por cada uno,
sus elementos copiados) o **EN UN NUEVO GROUPS** (un GROUPS nuevo al lado, con sus propios botones).

## Su ventana EDIT

| Ajuste | Hace |
| --- | --- |
| **NÚMERO DE GRUPOS** | de 1 a 144. Más: se agregan botones junto al banco. Menos: se van los últimos grupos, con sus elementos (se pregunta primero) |
| **COLOR** | el borde de la zona |

## Tocarlo

Toca un botón: la zona muestra su grupo, los demás se ocultan. Los elementos de los grupos ocultos siguen funcionando:
un [LFO](lfo.md) sigue enviando.
