---
sources:
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

# ![](../images/es/icons/lock.png){ .add-icon } Bloquear la app para una instalación

Un teléfono o una tableta que se queda en una pared o en un escritorio: un museo, una sala de juntas, una tienda.
Bloqueado, solo muestra las pestañas que conservas, sin EDIT, hasta que un PIN lo desbloquea.

## Antes: hazlo tuyo

Su [layout](../layouts/edit.md), con su propio fondo y sus propios elementos: consulta
[Tu propia imagen de fondo](background-image.md) y [MULTIMEDIA](../layouts/media.md).

## Bloquearlo

1. Abre ⚙️, luego el mosaico **BLOQUEO** y luego

    ![LOCK THIS DEVICE…](../images/es/tutorials/lock-installation-1.webp){ .phone-shot .below }
   **BLOQUEAR ESTE DISPOSITIVO…**.
2. **LAS PESTAÑAS QUE CONSERVA**: marca las pestañas que ven los visitantes.
3. **MOSTRAR ⚙️**: sin marcar, ningún ajuste.
4. **LO QUE ENVÍA**: marca OSC, DMX, Bluetooth: se activan al bloquear, y cada vez que la app se inicia.
5. **EN LA PANTALLA**: **Pantalla completa**; **EASYOSC COMO APP DE INICIO** y **FIJAR LA APP** para un bloqueo completo
   (inicio y apps recientes no hacen nada).
6. **PIN** y **CONFIRMAR PIN**: de 4 a 8 dígitos.

    ![The PIN](../images/es/tutorials/lock-installation-2.webp){ .phone-shot .below }
7. Toca **BLOQUEAR**.

## Desbloquearlo

Mantén presionada una pestaña 3 s: **DESBLOQUEAR** y luego el PIN. Todo vuelve a estar como antes del bloqueo.

!!! warning "Guarda el PIN"
    Un PIN olvidado: **¿OLVIDASTE EL PIN?** da un CÓDIGO DEL DISPOSITIVO para el soporte de easyOSC. Si no, la única
    forma de volver es borrar los datos de easyOSC, lo que elimina sus layouts: expórtalos primero.

Todos los ajustes: ⚙️ [BLOQUEO](../settings/lock.md).
