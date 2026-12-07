---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

# ![](../images/es/icons/dmx.png){ .add-icon } Enviar DMX por Art-Net

[Art-Net](../glossary.md#art-net) lleva el [DMX](../glossary.md#dmx) por la red, hasta un node Art-Net que lo convierte en
el cable DMX de las luces. Aquí: el teléfono en la misma red que el node, un [FADER](../elements/fader.md) como dimmer de
una luz.

## Activar Art-Net

1. Abre ⚙️ y luego el mosaico **DMX**.

    ![⚙️ DMX, Art-Net](../images/es/tutorials/dmx-artnet-1.webp){ .phone-shot .below }
2. **PROTOCOLO**: **Art-Net**.
3. La dirección: la del propio node, o `255.255.255.255` para llegar a todos los nodes de la red
   ([broadcast](../glossary.md#broadcast)).
4. **UNIVERSO PREDETERMINADO CUANDO LOS CONTROLES NO TIENEN UNO**: el [universo](../glossary.md#universe) del node, a
   menudo 0.
5. Toca **ENVIAR DMX**: el mosaico dice *Transmitiendo a 255.255.255.255:6454*.

## Patchear un fader { #patch-a-fader }

1. En un [layout](../layouts/edit.md) propio, toca **EDIT** y luego **+ AGREGAR… › FADER**.
2. Haz doble clic en él. En **DMX**, **CANAL**: el

    ![The fader's DMX](../images/es/tutorials/dmx-artnet-2.webp){ .phone-shot .below }
   canal de dimmer de la luz, de 1 a 512. **UNIVERSO** vacío: el de [⚙️ DMX](../settings/dmx.md).
3. Toca **ACTUALIZAR** y luego **EDIT** para tocar.

Mueve el fader: la luz lo sigue. ⚙️ DMX dice ahora *1 control patcheado*.

!!! tip "Encontrar una luz"
    ¿En qué canal está esa luz? Un [FIXTURE TEST](../elements/fixture-test.md) recorre los canales hasta que se enciende.
