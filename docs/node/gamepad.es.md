---
sources:
  - easyOSCNode/MonitorGamepad.cs
  - easyOSCNode/GamepadSends.cs
  - easyOSCNode/GamepadState.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# GAMEPAD

![GAMEPAD](../images/es/node/gamepad.webp){ .pc-shot }

La cuarta pestaña del [MONITOR](monitor.md): los mandos de esta computadora, en vivo, y lo que hacen enviado por OSC y por
MIDI. Por cable o por Bluetooth: un mando de Xbox o de PlayStation, otro, o
[el de easyOSC en el teléfono](../tutorials/bluetooth.md).

Haz clic en un mando en **MANDOS DETECTADOS** para verlo. Lo que se presiona se enciende; a la derecha, cada control con su
valor, su dirección OSC y su MIDI.

<div class="clear"></div>

## Enviar por OSC { #send-in-osc }

1. **OSC A** y **PUERTO**: adónde va, `127.0.0.1` (esta computadora) y `13000` al principio.
2. Presiona **ENVIAR**, el verde: dice **ON**. Cada botón, stick y gatillo de cada mando va ahí, incluso con la ventana del node oculta.

| Ajuste | Lo que hace |
| --- | --- |
| **RUTA RAÍZ** | la de este mando, antes de sus direcciones. Vacía: `/gamepad1`, `/gamepad2`... |
| una dirección | doble clic en su línea para cambiarla. Vacía: automática de nuevo. |

Un mando desconectado y conectado otra vez recupera su número, su ruta raíz y sus direcciones, incluso junto a otro del
mismo modelo.

## Enviar por MIDI { #send-in-midi }

1. **CANAL MIDI**: de 1 a 16.
2. Presiona **ENVIAR**, el rosa: dice **ON**. Cada mando se vuelve un dispositivo MIDI de esta computadora.
3. El **ENRUTAMIENTO MIDI** dice [adónde va](routing.md).

## Los valores { #the-values }

| Control | OSC | MIDI |
| --- | --- | --- |
| un botón | `1` presionado, `0` suelto | una nota, desde la 36 |
| un stick | `0` a `1`, `0.5` en reposo | un controlador, desde el CC 20 |
| un gatillo | `0` suelto, `1` hasta el fondo | un controlador |
| giroscopio, acelerómetro | `0` a `1`, `0.5` quieto | un controlador |

El giroscopio y el acelerómetro son los de los mandos de PlayStation: un mando de Xbox no tiene. Los del teléfono salen de
easyOSC mismo: [Sensores](../sensors/index.md).
