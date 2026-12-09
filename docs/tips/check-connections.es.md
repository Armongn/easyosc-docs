---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

!!! tip "Consejo"
    Un gesto o un atajo que vale la pena conocer. Todo está en la [documentación](../index.md).

# Verificar antes del show

![BEFORE THE SHOW](../images/es/tips/check-connections.webp){ .phone-shot }

Arriba en ⚙️, **VERIFICAR LAS CONEXIONES** prueba todo a la vez y lista lo que hay que revisar, **ANTES DEL SHOW**. Su
indicador, gris hasta entonces, pasa a rojo, naranja o verde según el resultado.

| Línea | Dice |
| --- | --- |
| OSC | si envía o no, y si cada dirección responde en la red (probado durante unos diez segundos: una computadora que se acaba de apagar se ve como desaparecida) |
| DMX | si sale, o si está apagado |
| Node | enlazado, en pausa, o ninguno |
| Bluetooth | una computadora conectada, esperando, o sin usar |
| Wi-Fi de baja latencia | activado, o desactivado (⚙️ [VARIOS](../settings/misc.md)) |
| Batería | su nivel, cargando o baja |

El OSC es [UDP](../glossary.md#udp): nada responde nunca a un mensaje OSC. Una máquina que responde prueba que se puede
alcanzar, no que un programa en ella esté escuchando: solo algo que se mueve del otro lado lo prueba.
