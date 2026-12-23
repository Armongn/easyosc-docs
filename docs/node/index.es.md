---
sources:
  - easyOSCNode/NodeWindow.cs
  - easyOSCNode/NodeTabs.cs
  - easyOSCNode/PhoneRows.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# ![](../images/en/icons/node.png){ .add-icon } easyOSCNode

![La ventana del NODE, un teléfono enlazado](../images/es/node/phone.webp){ .pc-shot }

easyOSCNode es un pequeño programa gratuito para Windows. El teléfono le envía, por cable USB o por Wi-Fi, y él reenvía
desde la computadora: [OSC](../glossary.md#osc), [DMX](../glossary.md#dmx) y [MIDI](../glossary.md#midi). Úsalo para
llegar a una red de show cableada que no tiene Wi-Fi, o para un enlace más estable. Paso a paso:
[Conectar el NODE](../tutorials/connect-node.md).

--8<-- "_includes/node-downloads.es.md"

**En el teléfono:** [easyOSC Pro](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc.pro) o
[easyOSC, la edición básica](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc), en Google Play.

<div class="clear"></div>

## Su ventana { #its-window }

| Pestaña o botón | Lo que hace |
| --- | --- |
| **NODE** | los teléfonos enlazados, y lo que sale para ellos: esta página |
| **ENRUTAMIENTO MIDI** | los dispositivos MIDI de esta computadora enviados a otras computadoras: [ENRUTAMIENTO MIDI](routing.md). Un punto verde: hay un dispositivo enrutado. |
| **ESCANEO DE RED** | las máquinas de la red, su nombre, su IP y su fabricante: [ESCANEO DE RED](scan.md) |
| **MONITOR** | el OSC, el DMX y el MIDI que entran y salen, y los mandos: [MONITOR](monitor.md) |
| **CONEXIONES DE RED** | abre las Conexiones de red de Windows, para ajustar las direcciones IPv4 e IPv6 de esta computadora |
| **☰** y **?** | [AJUSTES](settings.md) y [ACERCA DE](about.md) |

## Una pestaña en su propia ventana { #own-window }

![El DMX del MONITOR en su propia ventana, sobre el NODE](../images/es/node/popup.webp){ .pc-shot }

Para vigilar el DMX y los teléfonos a la vez, o poner el MONITOR en otra pantalla:

1. Presiona la pestaña y mantén el botón.
2. Arrástrala fuera de la ventana y suelta: tiene su propia ventana. Muévela, cambia su tamaño, ponla donde quieras.
3. Para devolverla a su sitio, cierra esa ventana o arrástrala sobre las pestañas.

**ENRUTAMIENTO MIDI**, **ESCANEO DE RED** y **MONITOR** salen así, y también las pestañas del MONITOR: **OSC**, **DMX**,
**MIDI** y **GAMEPAD**. Arrastra una pestaña a lo largo de su fila para cambiar el orden. Todo se conserva para el próximo
inicio.

<div class="clear"></div>

## NODE

Arriba a la derecha, cada adaptador de red de esta computadora con su **dirección IPv4**, DHCP o fija: la dirección a la que
envía el teléfono. A la izquierda, el estado: *Esperando un teléfono*, o los teléfonos por los que envía, y los mensajes por
segundo.

Cada teléfono enlazado tiene su columna: una línea por cada dirección a la que envía, con su tasa y su conteo a la
izquierda, el OSC en verde, el DMX en amarillo, el MIDI en rosa. Las casillas **OSC**, **DMX**, **MIDI** y **TCP / HTTP**
eligen lo que muestran las listas: DMX y TCP / HTTP sin marcar al principio, cada casilla se queda como la dejas. Sin
marcar, un tipo no se muestra ni se cuenta; el node lo sigue enviando.

| Botón | Lo que hace |
| --- | --- |
| **PAUSA** / **REANUDAR** | ya no pasa nada más por este node para ese teléfono; el enlace se mantiene |
| **BORRAR** | vacía la lista de mensajes de ese teléfono |
| el cuadrado, **BLACKOUT DMX** | envía negro en todos los universos DMX que ese teléfono envió por aquí |
| la papelera roja, **REVOCAR** | desconecta a ese teléfono ahora; cuando vuelva, se te pregunta si lo permites |
| **AGREGAR UN TELÉFONO** | muestra un código QR para escanear con easyOSC: ese teléfono se enlaza con este node |
| **DETALLES** | muestra u oculta, a la derecha, los ajustes de cada teléfono y sus mensajes por destino. Su botón **ACTUALIZAR** vuelve a pedirle al teléfono sus ajustes. |
| **MINIMIZAR** | oculta la ventana: el node sigue funcionando, con su ícono junto al reloj |
| **SALIR** | detiene el node: los teléfonos pierden su enlace con esta computadora |

Una línea naranja, *Esta computadora satura el Wi-Fi*: un programa de esta computadora envía a toda la red (broadcast) tan
a menudo que lo que envían los teléfonos llega tarde, y pueden desconectarse. En ese programa, pon una dirección precisa
en lugar de toda la red, o usa un cable.
