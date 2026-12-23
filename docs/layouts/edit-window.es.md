---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Lang/windows/edit.txt
checked: 87affaa8
---

# La ventana EDIT

![A FADER's EDIT window](../images/es/editors/edit-window.webp){ .phone-shot }

Haz doble clic en un elemento en EDIT: se abre su ventana. La ventana de cada elemento tiene las mismas partes, en el
mismo orden, así que un ajuste siempre está en el mismo lugar. Una parte que un elemento no usa no se muestra.

| Parte | Lo que contiene |
| --- | --- |
| **NOMBRE** | el nombre del elemento, y por lo tanto su [dirección](../osc/messages.md#the-address) |
| **COLOR** | su color, luego **RELLENO**, **TEXTO**, **ACENTO** y **BORDE**, cada uno en su propio cuadro: consulta [el selector de color](colour-picker.md) |
| la parte propia del elemento | lo que solo tiene este tipo: el tempo de un [LFO](../elements/lfo.md), la cue list de un [STACK](../elements/stack.md), el dispositivo de un botón [TCP](../elements/tcp.md)... |
| **OSC** | [lo que envía](../osc/messages.md): MIN, MAX, PREDETERMINADO, **LO QUE SALE**, **FORZAR DIRECCIÓN** y **APRENDER** |
| **BLUETOOTH** | lo que envía a una computadora por Bluetooth, en los elementos que pueden |
| **DMX** | su patch: **UNIVERSO**, **CANAL**, **16 BITS** (apagado al principio). Un canal que ya ocupa otro elemento de una pestaña se indica en rojo, con el nombre de esa pestaña; uno de un layout que no está en ninguna pestaña se indica aparte. Consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | lo que envía en MIDI a través del NODE: CC o NOTE |
| **SENSORES** | el sensor del teléfono que lo mueve, elegido en **ASIGNAR A UN EJE DE SENSOR** (**AL MOVIMIENTO DEL TELÉFONO** para un pad o una SPHERE, **A UN SENSOR** para un TIMECODE) - consulta [el tutorial de la brújula](../tutorials/wheel-on-compass.md) |
| **AJUSTES VARIOS** | lo demás: un interruptor de sensor en el elemento, lo que le hace [**RESET**](../elements/reset.md), **REGRESO AL SOLTAR**, **TOMAR EL FOCO**, **RECIBIR FEEDBACK OSC** |

Su primera línea dice el tipo del elemento, con su icono. Para un elemento de una familia, **⇄ CAMBIAR A** a su lado lo
convierte en otro de esa familia: [TRIGGER](../elements/trigger.md) y [TOGGLE](../elements/toggle.md); [FADER](../elements/fader.md),
[PERILLA](../elements/knob.md) y [RUEDA](../elements/wheel.md); [X/Y PAD](../elements/xy-pad.md) y
[POLAR PAD](../elements/polar-pad.md). Conserva su nombre, sus mensajes, su patch, su MIDI, sus colores y su lugar;
**↶** lo deshace, **CANCELAR** no guarda nada. Ver [Cambiar un elemento por otro](../tips/change-to.md).

**AJUSTE**, arriba a la derecha, en la mayoría de los elementos: marcado, el elemento se dibuja solo sobre la ventana y sigue cada
cambio.

Abajo, **ACTUALIZAR** conserva todos los cambios y **CANCELAR** deja el elemento como estaba. Mientras la ventana está
abierta, los ajustes de un sensor ya mueven el elemento en vivo: ACTUALIZAR los conserva, CANCELAR los deshace.

## APRENDER

**APRENDER**, junto a FORZAR DIRECCIÓN, abre una ventana que escucha en el [PUERTO DE RECEPCIÓN](../settings/osc.md#port-and-root-path)
mientras está abierta: envía un mensaje desde tu programa, toca su línea, y su dirección se vuelve la del
elemento, y también su argumento:

- el tipo escuchado (INTEGER, FLOAT...);
- un [FADER](../elements/fader.md), una PERILLA o un X/Y PAD: MIN y MAX a partir de los valores escuchados;
- un [TRIGGER](../elements/trigger.md): el valor que envía al presionarlo;
- un [TOGGLE](../elements/toggle.md): ON el valor escuchado, OFF el otro.

**RECIBIR FEEDBACK OSC** se activa; **CANCELAR** lo deshace todo. Con varios elementos seleccionados, el valor aprendido
cuenta como escrito: su **PASO** numera cada elemento, como el del feedback.

## Varios elementos

Con varios elementos seleccionados, la ventana los configura todos a la vez: consulta
[Editar varios elementos a la vez](../tips/multiple-selection.md).

## Todos los elementos nuevos iguales

La ventana también puede fijar con qué empieza cada elemento nuevo de un tipo: consulta
[Los valores predeterminados de un elemento](../tips/element-defaults.md).
