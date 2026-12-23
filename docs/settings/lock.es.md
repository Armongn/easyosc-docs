---
sources:
  - easyOSC/Views/LockChoicesView.cs
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
  - easyOSC/Lang/windows/settings.txt
checked: 7158d788
---

# BLOQUEO

![⚙️ LOCK](../images/es/settings/lock.webp){ .phone-shot }

Para una **instalación permanente**: bloqueado, easyOSC solo muestra las pestañas que conservas, sin EDIT, hasta que un
PIN lo desbloquea.

Paso a paso: [Bloquear la app para una instalación](../tutorials/lock-installation.md).

El mosaico se abre con todo lo que conserva el bloqueo; **BLOQUEAR**, al final, bloquea. **‹ VOLVER** sale sin bloquear, con tus elecciones guardadas para la próxima vez.

## Lo que conserva { #the-locks-window }

Arriba, un aviso: **SIEMPRE, MIENTRAS ESTÁ BLOQUEADO**: sin EDIT, sin menú de pestaña, sin + AGREGAR; pantalla completa.

Debajo, un grupo sobre un fondo propio. Arriba **PESTAÑAS** o **PRESENTACIÓN**, un icono cada uno: la elección solo cambia
lo que contiene el grupo.

- **PESTAÑAS**: **LAS PESTAÑAS QUE CONSERVA**, al menos una; se quedan en su orden, con sus colores, y las demás salen del
  encabezado mientras está bloqueado. Luego **MOSTRAR ⚙️**: sin marcar, nada de ⚙️; marcado, solo lo que marques
  (BLUETOOTH, SENSORES, AJUSTES VARIOS: cada uno con toda su sección).
- **PRESENTACIÓN**: tus layouts sin ninguna pestaña, de uno a otro con botones [NAVEGACIÓN](../elements/navigation.md)
  ([más abajo](#presentation)).

Después del grupo, para los dos:

| Ajuste | Lo que hace |
| --- | --- |
| **LO QUE ENVÍA** | OSC, DMX, Bluetooth, seguir conectado, el NODE.<br>Marcado: se activa al bloquear y cada vez que la app se inicia.<br>Sin marcar: se desactiva.<br>Desbloquear lo regresa todo. |
| **CONECTAR BLUETOOTH AUTOMÁTICAMENTE** | el Bluetooth se conecta al iniciar |
| **SEGUIR CONECTADO EN SEGUNDO PLANO** | *Sigue conectado en segundo plano* encendido mientras está bloqueado: la app sigue enviando minimizada |
| **CONECTAR AL NODE AUTOMÁTICAMENTE** | el NODE se enciende al iniciar, vinculado a las computadoras ya emparejadas, y se reintenta cada 15 s |
| **AL INICIAR EL TELÉFONO** · **EASYOSC COMO APP DE INICIO** | mientras está bloqueado, el teléfono arranca en easyOSC y el botón de inicio te regresa a él |
| **EN LA PANTALLA** · **FIJAR LA APP** | mientras está bloqueado, Android fija easyOSC: inicio y apps recientes no hacen nada, no se abre ninguna otra app. Marca las dos para un bloqueo completo. |
| **PIN**, **CONFIRMAR PIN** | de 4 a 8 dígitos. Tras 5 errores seguidos, espera 30 s. |

## PRESENTACIÓN { #presentation }

Sin pestañas: easyOSC siempre se abre en HOME, y tus botones NAVEGACIÓN llevan de un layout a otro.

| Ajuste | Lo que hace |
| --- | --- |
| **HOME** | el layout en el que easyOSC se abre, siempre |
| **VOLVER A HOME SOLO** | si nadie toca la pantalla durante tantos min y s; **mover el teléfono también cuenta**: para los layouts que se tocan con los sensores |
| **LOS LAYOUTS DE LA PRESENTACIÓN** | HOME primero, en verde, luego los que alcanzan sus botones NAVEGACIÓN, cada uno con sus botones contados y una casilla: marcada, se conserva. **+ OTRO LAYOUT** agrega uno. |

BLOQUEAR rechaza un layout del que nadie podría salir (ningún botón NAVEGACIÓN encima) o al que nada lleva, y lo nombra:
**AÑADIR LOS BOTONES QUE FALTAN** los pone en una celda libre. Un layout sin celda libre se nombra, nunca se cambia. Un botón
que no lleva a ninguna parte también se nombra: activa **BLOQUEAR DE TODOS MODOS** y luego BLOQUEAR.

**Desbloquear**: mantén presionada una pestaña (en PRESENTACIÓN, un botón NAVEGACIÓN) 3 s, **DESBLOQUEAR** y luego el PIN. Un PIN olvidado:
**¿OLVIDASTE EL PIN?** da un **CÓDIGO DEL DISPOSITIVO** para enviar al soporte de easyOSC, que te devuelve un código de
rescate; cada uno funciona una sola vez. Si no, la única forma de volver es borrar los datos de easyOSC, lo que elimina
sus layouts: expórtalos primero.

!!! note "En la edición básica"
    Bloquear el dispositivo necesita easyOSC Pro: el mosaico muestra **BLOQUEAR ESTE DISPOSITIVO…**, en gris.
