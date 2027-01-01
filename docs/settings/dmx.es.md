---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Services/ArtNetSender.cs
  - easyOSC/Lang/windows/settings.txt
checked: 43046d5c
---

# ⚙️ DMX

![⚙️ DMX](../images/es/settings/dmx.webp){ .phone-shot }

easyOSC envía DMX por la red, en [**Art-Net**](../glossary.md#art-net) o en [**sACN**](../glossary.md#sacn), para
iluminar el rig además de enviar OSC. Los elementos no envían nada en DMX hasta que los patcheas: cada uno en su
[ventana EDIT](../layouts/edit-window.md), consulta [La misma señal en OSC y en DMX](../tutorials/osc-and-dmx.md).

## Enviar DMX

El **botón redondo** del mosaico DMX activa y desactiva el envío. Encendido, easyOSC envía; el mosaico dice hacia dónde,
y cuántos elementos están patcheados.

## Art-Net o sACN

| | Art-Net | sACN |
| --- | --- | --- |
| Puerto | 6454 | 5568 |
| Dirección vacía | - | el grupo [multicast](../glossary.md#multicast) del [universo](../glossary.md#universe): todos los receptores que escuchan ese universo |
| `255.255.255.255` | todos los nodes Art-Net de la red ([broadcast](../glossary.md#broadcast)) | - |
| La propia dirección de un node | solo ese node | solo ese receptor, que espera en su propia dirección |
| Lo aceptan | la mayoría de los rigs pequeños y todos los nodes Art-Net | los receptores que escuchan multicast |

## Varios receptores: MULTICAST

Como para el OSC, marca **MULTICAST** para enviar el mismo DMX a varias direcciones a la vez, **+ AGREGAR UNA IP** para
cada una.

## El universo

El **UNIVERSO** ajustado aquí es el que usa cada elemento cuando su propio patch DMX lo deja vacío.

## ¿Quién envía en este canal? { #who-sends }

Una luz se mueve y no sabes por qué: **¿QUIÉN ENVÍA EN ESTE CANAL?** Escribe un **UNIVERSO** y un **CANAL**: cada
elemento de tus pestañas que escribe ahí, por pestaña, con sus canales; **SE MUEVE SOLO** marca un [LFO](../elements/lfo.md)
o un elemento que mueve un sensor. Toca una línea para verlo en EDIT; no se envía nada. Un elemento
guardado en un [STACK](../elements/stack.md) dice en cuál, y su línea abre ese STACK. Ninguno: si se mueve, otra consola
envía en él.

## Cuando se detiene

**Enviar un blackout al apagar el DMX o al cerrar la app**: marcado, las luces se apagan cuando el DMX se detiene; sin
marcar, conservan su último nivel.

## Verificarlo

**VERIFICAR LAS CONEXIONES**, arriba en ⚙️, dice si el DMX está saliendo y si hay una máquina en cada dirección.
