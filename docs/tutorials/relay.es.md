---
sources:
  - easyOSC/Services/PhoneRelay.cs
  - easyOSC/Models/EchoMemory.cs
  - easyOSC/Services/AppState.cs
  - easyOSC/Views/SettingsPage.Dmx.cs
  - easyOSC/Lang/windows/settings.txt
checked: 6b44f383
---

# ![](../images/en/icons/osc.png){ .add-icon } Un teléfono reenvía el OSC de otro

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

El teléfono A envía su OSC al teléfono B, y B lo pasa a tu programa junto con el suyo. Aquí **A** es el teléfono que
tienes en la mano, **B** el que llega a la computadora.

## 1. B llega a la computadora

1. En B, configura ⚙️ **OSC** como en [Enviar OSC a otra máquina](send-osc.md): la **DIRECCIÓN IP** de la computadora,
   el **PUERTO DE ENVÍO** de tu programa, **ENVIAR OSC** activado.
2. Mueve un elemento en B: tu programa lo recibe. Si no, primero las verificaciones de ese tutorial.

## 2. B escucha y reenvía

1. En B, en el mosaico **OSC**, marca **PUERTO DE RECEPCIÓN**: `9000` de forma predeterminada. Puede tener el mismo
   número que el PUERTO DE ENVÍO.
2. Marca **REENVIAR LO QUE LLEGA**, al final del mosaico. Su línea dice: *Cada mensaje OSC recibido sigue tal cual hacia
   las direcciones de arriba, nunca hacia quien lo envió.*
3. Anota la dirección de B, en el mosaico ⚙️ **ACERCA DE**: `192.168.1.35` por ejemplo.

## 3. A envía a B

1. En A, en ⚙️ **OSC**: la dirección de B como **DIRECCIÓN IP** (`192.168.1.35`), el PUERTO DE RECEPCIÓN de B como
   **PUERTO DE ENVÍO** (`9000`).
2. **RUTA RAÍZ**: `/phoneA` por ejemplo, para que tu programa distinga los mensajes de A de los de B.
3. Activa **ENVIAR OSC**.

## 4. Verificar

1. Mueve un elemento en A.
2. En B, abre el mosaico **OSC**: la línea bajo REENVIAR LO QUE LLEGA dice ahora adónde va y cuántos:
   `192.168.1.40 → 192.168.1.20:8000 · mensajes reenviados: 12`.
3. En tu programa, los mensajes de A llegan (`/phoneA/...`) junto con los de B.

| La línea de B dice | Qué hacer |
| --- | --- |
| *Activa primero el PUERTO DE RECEPCIÓN.* | marca PUERTO DE RECEPCIÓN en B |
| *Empieza con ENVIAR OSC.* | activa ENVIAR OSC en B |
| su primera frase, sin cuenta | nada llega a B: verifica la DIRECCIÓN IP, el PUERTO DE ENVÍO y ENVIAR OSC de A, y que los dos teléfonos estén en la misma red |
| una cuenta, pero nada en tu programa | B reenvía: verifica la DIRECCIÓN IP y el PUERTO DE ENVÍO de B, y el firewall de la computadora, como en [Enviar OSC a otra máquina](send-osc.md) |

## Bueno saberlo

- Los mensajes propios de B van primero: reenviar nunca los hace esperar.
- Con una sola dirección en B, lo que tu programa devuelve a B no se pasa a A.
- El mismo mensaje enviado a B por dos máquinas con menos de un segundo de diferencia: el segundo se toma por un eco y no se
  reenvía. Dos relés frente a frente no hacen un bucle.
- Dale a B la dirección de la computadora, no una que termine en .255: con esa, A recibe sus propios mensajes.
- Lo que llega a B por easyOSCNode no se reenvía.

!!! tip "Sin red para A"
    A puede unirse al hotspot de B cuando B llega a la computadora de otra forma: por un cable (adaptador USB a
    Ethernet), o por Wi-Fi si puede compartirlo al mismo tiempo (no todos los teléfonos pueden). A envía entonces a la
    dirección del hotspot de B, en ⚙️ **ACERCA DE** de B.
