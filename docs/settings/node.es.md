---
sources:
  - easyOSC/Views/SettingsPage.Node.cs
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: c8d15ec5
---

# NODE

![⚙️ NODE](../images/es/settings/node.webp){ .phone-shot }

**easyOSCNode**, el NODE, es un pequeño programa gratuito para Windows que transmite easyOSC a través de una computadora.
Vincula el teléfono con él por Wi-Fi, por cable USB o por Bluetooth: todo lo que envía el teléfono sale entonces desde la
computadora, por las propias redes de la computadora. Úsalo para llegar a una red de show cableada que no tiene Wi-Fi, o
para un enlace más estable por cable USB. También lleva el [MIDI](../glossary.md#midi) de los elementos.

Paso a paso: [Conectar el NODE](../tutorials/connect-node.md).

| Ajuste | Lo que hace |
| --- | --- |
| el botón redondo | encendido, se enlaza con las computadoras conocidas (buscando) o reanuda; tocado otra vez, las pone en pausa, o deja de buscar. El mosaico dice *CONECTADO*, o *EN PAUSA*. Una computadora en pausa sigue en la lista, *EN PAUSA* en amarillo delante de su nombre. |
| **DESCARGAR EL NODE PARA WINDOWS** | descarga easyOSCNode; **COMPARTIR** envía su enlace, **ABRIR SU PÁGINA** la abre |
| **VINCULACIÓN CON EL NODE** · **ESCANEAR UN QR** | escanea el QR que muestra el NODE (**AGREGAR UN TELÉFONO** en la computadora) |
| **VINCULACIÓN CON EL NODE** · **ESCRIBIR EL CÓDIGO DE UNA COMPUTADORA** | escribe el código que muestra el NODE, para una vinculación por Wi-Fi |
| **COMPUTADORAS CONOCIDAS** | cada computadora vinculada: **RECONECTAR**, **VOLVER A VINCULAR**, **OLVIDAR** (el siguiente enlace por Wi-Fi vuelve a pedir el código), **CERRAR EL NODE** (habrá que volver a abrirlo en esa computadora) |
| **RECIBE EN** | el puerto en el que el NODE recibe el OSC de este teléfono |

Por cable USB: activa el **Anclaje a red USB** en los ajustes de Android (Hotspot y anclaje a red) y luego abre el NODE:
se conecta solo.
