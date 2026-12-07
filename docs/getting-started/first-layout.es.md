# Tu primer layout

La pestaña **MI LAYOUT** empieza vacía. La primera vez que la abres, dos diapositivas cortas muestran el camino.

## Agregar un control

1. Abre la pestaña **MI LAYOUT**.
2. Toca **EDIT**, arriba a la derecha. La [barra de edición](../layouts/edit-bar.md) aparece en la parte de abajo de la
   pantalla.
3. Toca **+ AGREGAR…** y elige un elemento, un [**FADER**](../elements/fader.md) por ejemplo. Aparece en la cuadrícula.
4. Arrástralo adonde lo quieras. Arrastra las manijas de sus lados para cambiar su tamaño.
5. Haz doble clic en él para configurarlo: su nombre, sus colores y [lo que envía](../osc/messages.md).
6. Toca **EDIT** otra vez para salir de EDIT y tocar.

Todo se guarda sobre la marcha: **GUARDAR** solo lo confirma.

## Pruébalo

Mueve el fader: easyOSC envía su valor a tu programa, en la dirección formada por la RUTA RAÍZ y su nombre, por ejemplo
`/easyOSC/FADER`. Consulta [Los mensajes OSC](../osc/messages.md) para cambiar la dirección o lo que lleva.

Más en [Los layouts y EDIT](../layouts/edit.md).
