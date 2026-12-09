---
sources:
  - easyOSC/Views/SettingsPage.Bluetooth.cs
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

# BLUETOOTH

![⚙️ BLUETOOTH](../images/es/settings/bluetooth.webp){ .phone-shot }

El Bluetooth convierte el teléfono en el **control de juego**, el **teclado** y el **mouse** de una computadora: la
pestaña [GAMEPAD](../layouts/edit.md#the-built-in-tabs) como control, los elementos [TECLAS](../elements/keys.md) y
[TECLADO](../elements/keyboard.md) escribiendo, el [X/Y PAD](../elements/xy-pad.md) como trackpad. También puede llevar
OSC.

Paso a paso: [Un teclado y un gamepad Bluetooth](../tutorials/bluetooth.md).

| Ajuste | Lo que hace |
| --- | --- |
| **CONECTAR POR BLUETOOTH** (el botón redondo) | inicia easyController, la parte Bluetooth del teléfono. El mosaico dice *Esperando una computadora…* y luego *CONECTADO*. |
| **GAMEPAD** | la computadora ve un control de juego |
| **TECLADO Y MOUSE** | la computadora ve un teclado y un mouse |
| **VINCULAR** | hace visible el teléfono: vincúlalo desde los ajustes de Bluetooth de la computadora, como "easyController" |
| **CONECTAR A…** | una vez vinculado: la computadora a la que conectarse |
| **TECLADO DE LA COMPUTADORA** | la distribución del teclado de la computadora, para que los botones TECLAS escriban los caracteres correctos |
| **TASA DE ENVÍO** | con qué frecuencia se envía por Bluetooth un elemento en movimiento. El Wi-Fi nunca se limita. Bájala si CONFLATED o DROPPED siguen subiendo. |
| **Iniciar automáticamente al abrir la app** | el Bluetooth se activa cuando easyOSC se inicia |
| **Sigue conectado en segundo plano** | ahora arriba en ⚙️, junto a VERIFICAR LAS CONEXIONES (consulta [⚙️ Ajustes](index.md)): mantiene activos el OSC, el DMX, el NODE y el Bluetooth con la app minimizada. Consume batería y muestra una notificación mientras está activo. |
| **OSC POR BLUETOOTH** | OSC por [anclaje a red](../glossary.md#tethering) Bluetooth, en tres pasos: **1 - ANCLAJE A RED POR BLUETOOTH** en el teléfono, **2 - EN LA COMPUTADORA** unirse a la red Bluetooth del teléfono, **3 - USAR LA DIRECCIÓN BLUETOOTH** |
| **AVANZADO: OSC POR SERIAL** | para el software que lee OSC desde un puerto COM: **COMPUTADORA VINCULADA**. Usa el método de arriba salvo que necesites esto. |

Si la computadora ya tiene este teléfono en su lista, con cualquier nombre, quítalo ahí primero y luego vincúlalo con
"easyController".
