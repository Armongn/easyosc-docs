---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

# ![](../images/es/icons/dmx.png){ .add-icon } Enviar DMX por sACN

[sACN](../glossary.md#sacn) (E1.31) también lleva el [DMX](../glossary.md#dmx) por la red, en
[multicast](../glossary.md#multicast): cada universo tiene su propio grupo, y los receptores que lo quieren se unen a él.
Lo aceptan las consolas, los media servers y muchos nodes.

## Activar sACN

1. Abre ⚙️ y luego el mosaico **DMX**.

    ![⚙️ DMX, sACN](../images/es/tutorials/dmx-sacn-1.webp){ .phone-shot .below }
2. **PROTOCOLO**: **sACN**.
3. **DIRECCIÓN DEL RECEPTOR (opcional)**: déjala vacía para enviar al grupo multicast del universo. Escribe una dirección
   solo para un receptor que espera en su propia dirección.
4. **PRIORIDAD**: de 0 a 200. Cuando dos consolas envían el mismo universo, gana el número más alto: 100 es lo habitual.
5. **UNIVERSO PREDETERMINADO CUANDO LOS CONTROLES NO TIENEN UNO**: el universo, desde 1 en sACN.
6. Toca **ENVIAR DMX**.

Patchea un elemento como para Art-Net: consulta [Patchear un fader](dmx-artnet.md#patch-a-fader).

!!! note "La red"
    El multicast se queda en su red: algunos puntos de acceso Wi-Fi lo descartan o lo vuelven lento. Si no llega nada,
    prueba la propia dirección del receptor, o un cable a través del [NODE](connect-node.md).
