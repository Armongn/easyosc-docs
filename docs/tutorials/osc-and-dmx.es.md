---
sources:
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: 3725c96f
---

# ![](../images/es/icons/osc.png){ .add-icon } La misma señal en OSC y en DMX

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

Cada elemento puede enviar OSC y DMX a la vez: OSC a tu programa, DMX ([Art-Net](../glossary.md#art-net) o
[sACN](../glossary.md#sacn)) a las luces. Aquí, la [rueda de la brújula](wheel-on-compass.md) también mueve el pan de una
luz.

## Activar el DMX

1. Abre ⚙️ y el mosaico **DMX**.

    ![](../images/es/tutorials/osc-and-dmx-1.webp){ .phone-shot .below }
2. Elige **Art-Net** o **sACN**.
3. Art-Net: escribe la dirección del node, o `255.255.255.255` para llegar a todos los nodes de la red. sACN: deja la
   dirección vacía para enviar a la dirección [multicast](../glossary.md#multicast) del
   [universo](../glossary.md#universe).
4. Activa **ENVIAR DMX**.

El OSC sigue saliendo como antes: consulta [Enviar OSC a un programa](../getting-started/connect.md).

## Patchear la rueda

1. En **MI LAYOUT**, toca **EDIT** y luego haz doble clic en la rueda.
2. En **DMX**, escribe el **CANAL**: de 1 a 512, el canal de pan de la luz.

    ![](../images/es/tutorials/osc-and-dmx-2.webp){ .phone-shot .below }
3. **UNIVERSO**: déjalo vacío para usar el de [⚙️ DMX](../settings/dmx.md).
4. Marca **16 BITS** para un movimiento más fino: ocupa este canal y el siguiente.
5. Toca **ACTUALIZAR** y luego **EDIT**.

Gira con el teléfono: la rueda envía `/easyOSC/HEADING` en OSC y su nivel DMX en su canal, juntos.

!!! tip "Un canal, un elemento"
    Cuando dos elementos comparten un canal, la ventana lo dice: gana el último que envía.
