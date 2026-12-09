---
sources:
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

# BLOQUEO

![⚙️ LOCK](../images/es/settings/lock.webp){ .phone-shot }

Para una **instalación permanente**: bloqueado, easyOSC solo muestra las pestañas que conservas, sin EDIT, hasta que un
PIN lo desbloquea.

Paso a paso: [Bloquear la app para una instalación](../tutorials/lock-installation.md).

| Ajuste | Lo que hace |
| --- | --- |
| **BLOQUEAR ESTE DISPOSITIVO…** | la ventana del bloqueo: las pestañas que conserva, ⚙️ visible o no, lo que envía, la pantalla, el PIN |
| **EXPORTAR COMO APK…** | easyOSC Client, la propia app de un cliente con las pestañas que elijas: bloqueada para siempre (sin PIN), en pantalla completa, ⚙️ solo con DIRECCIÓN IP y PUERTO |
| **EXPORTAR LA INSTALACIÓN…** | las pestañas, sus [layouts](../layouts/edit.md) y sus logos, y los ajustes, en un solo archivo: con lo que se construye la app bloqueada de un cliente |

## La ventana del bloqueo

![The lock's window](../images/es/tutorials/lock-installation-1.webp){ .phone-shot }

| Ajuste | Lo que hace |
| --- | --- |
| **LAS PESTAÑAS QUE CONSERVA** | al menos una; se quedan en su orden, con sus colores. Las demás salen del encabezado mientras está bloqueado. |
| **MOSTRAR ⚙️** | Sin marcar: nada de ⚙️.<br>Marcado: solo lo que marques (BLUETOOTH, SENSORES, AJUSTES VARIOS: cada uno con toda su sección). |
| **LO QUE ENVÍA** | OSC, DMX, Bluetooth, seguir conectado, el NODE.<br>Marcado: se activa al bloquear y cada vez que la app se inicia.<br>Sin marcar: se desactiva.<br>Desbloquear lo regresa todo. |
| **CONECTAR BLUETOOTH AUTOMÁTICAMENTE** | el Bluetooth se conecta al iniciar |
| **SEGUIR CONECTADO EN SEGUNDO PLANO** | *Sigue conectado en segundo plano* encendido mientras está bloqueado: la app sigue enviando minimizada |
| **CONECTAR AL NODE AUTOMÁTICAMENTE** | el NODE se enciende al iniciar, vinculado a las computadoras ya emparejadas, y se reintenta cada 15 s |
| **EN LA PANTALLA** · **Pantalla completa** | los layouts en toda la pantalla |
| **EASYOSC COMO APP DE INICIO** | mientras está bloqueado, el teléfono arranca en easyOSC y el botón de inicio te regresa a él |
| **FIJAR LA APP** | mientras está bloqueado, Android fija easyOSC: inicio y apps recientes no hacen nada, no se abre ninguna otra app. Marca las dos para un bloqueo completo. |
| **PIN**, **CONFIRMAR PIN** | de 4 a 8 dígitos. Tras 5 errores seguidos, espera 30 s. |

**Desbloquear**: mantén presionada una pestaña 3 s, **DESBLOQUEAR** y luego el PIN. Un PIN olvidado:
**¿OLVIDASTE EL PIN?** da un **CÓDIGO DEL DISPOSITIVO** para enviar al soporte de easyOSC, que te devuelve un código de
rescate; cada uno funciona una sola vez. Si no, la única forma de volver es borrar los datos de easyOSC, lo que elimina
sus layouts: expórtalos primero.

!!! note "En la edición básica"
    Bloquear el dispositivo necesita easyOSC Pro.
