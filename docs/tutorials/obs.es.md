---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Models/ObsProtocol.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c0ee6cf3
---

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

# ![](../images/en/add/tcp.png){ .add-icon } Controlar OBS desde el teléfono

Un botón [TCP](../elements/tcp.md) que inicia la grabación en OBS Studio (28 o posterior), y luego otro que cambia de escena. Sin ningún
plugin: OBS tiene todo lo necesario. El teléfono y la computadora están en la misma red.

1. En OBS: **Herramientas** > **Configuración del servidor WebSocket**. Marca **Habilitar servidor WebSocket** y haz clic en **Mostrar
   información de conexión**: un código QR y una contraseña.
2. En un [layout](../layouts/edit.md) propio, toca **EDIT** y luego **+ AGREGAR… › TCP**.
3. Haz doble clic en él. **DISPOSITIVO**: **OBS**.

    ![DISPOSITIVO: OBS](../images/es/tutorials/obs-1.webp){ .phone-shot .below }
4. **ESCANEAR SU CÓDIGO QR**, y apunta a la pantalla de la computadora: se leen la dirección y la contraseña.
   Sin cámara: **BUSCAR EN LA RED**, o la dirección en **DESTINO**, y la **CONTRASEÑA**.
5. **ACCIÓN**: **Grabación**.

    ![ACCIÓN: Grabación](../images/es/tutorials/obs-2.webp){ .phone-shot .below }
6. Toca **ACTUALIZAR** y luego **EDIT** para tocar.

Toca el botón: OBS graba, y el botón se enciende. Toca otra vez: se detiene. Sigue a OBS: una grabación iniciada en la computadora también lo
enciende.

## Un botón para una escena { #a-scene }

Otro botón TCP, el mismo dispositivo. **ACCIÓN**: **Escena a programa**. **CONSULTAR AHORA** le pide a OBS sus escenas: elige una por su nombre.

O **LEARN**: cambia de escena en OBS, aparece en el teléfono; tócala y el botón la toma. También funciona con un audio silenciado o una fuente
mostrada.

## Varios botones, una sola dirección { #one-address }

Pon un elemento [IP](../elements/ip.md) en el layout: escribe ahí la dirección de la computadora una vez, y los botones TCP la siguen.

Hay un layout listo para usar: [OBS REMOTE](../downloads/layouts.md#obs-remote).

## ¿No pasa nada? { #nothing-happens }

- *NO HAY OBS*: OBS está cerrado, su servidor WebSocket no está marcado, o la dirección es de otra computadora.
- *CONTRASEÑA INCORRECTA*: escanea de nuevo el código QR. OBS puede crear una contraseña nueva en cualquier momento.
- *INALCANZABLE*: la computadora rechaza el teléfono. Ejecuta en ella el [NODE](connect-node.md): todo sale entonces de la propia computadora.
