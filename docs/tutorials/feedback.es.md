---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Models/OscIn.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
---

# ![](../images/es/add/receiver.png){ .add-icon } El feedback en un toggle y un fader

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

Tu programa mueve un fader o enciende un botón: el teléfono lo sigue. Aquí un FADER y un TOGGLE siguen lo que tu programa
les devuelve.

## 1. El teléfono escucha

1. Abre ⚙️ y el mosaico **OSC**, configurado como en

    ![](../images/es/tutorials/feedback-1.webp){ .phone-shot .below }
   [Enviar OSC a otra máquina](send-osc.md).
2. Marca **PUERTO DE RECEPCIÓN**: el teléfono escucha en ese puerto, `9000` de forma predeterminada.
3. Activa **ENVIAR OSC**: el teléfono escucha mientras envía.

## 2. El fader sigue

1. En **MI LAYOUT**, toca **EDIT**, luego **+ AGREGAR…** y **FADER**.
2. Haz doble clic en él. En **AJUSTES VARIOS**, marca

    ![](../images/es/tutorials/feedback-2.webp){ .phone-shot .below }
   **RECIBIR FEEDBACK OSC**.
3. Toca **ACTUALIZAR**.

## 3. El toggle sigue

1. Agrega un **TOGGLE** de la misma manera.
2. En sus **AJUSTES VARIOS**, marca **RECIBIR FEEDBACK OSC**.

    ![](../images/es/tutorials/feedback-3.webp){ .phone-shot .below }
3. Toca **ACTUALIZAR** y luego **EDIT**.

## 4. En tu programa

1. Envía su OSC a la dirección del teléfono, que está en el mosaico ⚙️ **ACERCA DE**, y al PUERTO DE RECEPCIÓN (`9000`).
2. Envía a las direcciones a las que envía easyOSC: `/easyOSC/FADER` y `/easyOSC/TOGGLE`. El **LO QUE SALE** de cada
   elemento, en su OSC, dice la suya.
3. Envía los valores tal como los envía cada elemento:

| Elemento | Lo que lo mueve |
| --- | --- |
| FADER | un float de `0.0` a `1.0` de forma predeterminada; con una forma propia (`INTEGER · MIN - MAX`...), los números que envía |
| TOGGLE | lo que envía en ON y en OFF, `1.0` y `0.0` de forma predeterminada: ON lo enciende, OFF lo apaga |

Mueve el fader en tu programa: el del teléfono lo sigue. Lo que regresa nunca se reenvía.

## 5. Más a partir de lo que regresa

Debajo de **RECIBIR FEEDBACK OSC**, sus propias filas, cada una con su flecha:

| Elemento | Fila | Lo que hace |
| --- | --- | --- |
| FADER | **SUAVIZAR LO QUE VUELVE** | se desliza hasta cada valor recibido: más fluido con un emisor lento, un poco más tarde en pantalla |
| TOGGLE | **VALOR QUE LO ENCIENDE** | este valor lo enciende, cualquier otro lo apaga. Marcar RECIBIR FEEDBACK OSC lo llena con lo que envía el toggle en ON (su número en una cuadrícula); cámbialo como quieras. Vacío: ON y OFF tal como los envía |
| TOGGLE | su cuadro | el color que toma con ese valor. Ninguno: su color de ON |
| TOGGLE | **MOSTRAR EL TEXTO RECIBIDO** | el último texto recibido, pequeño bajo su nombre. Un número solo no se muestra |

Un [TRIGGER](../elements/trigger.md) tiene las mismas tres filas que el toggle: sin VALOR QUE LO ENCIENDE, destella con
cada mensaje.

Lo que regresa mientras mantienes presionado un botón, y justo después de soltarlo, se aplica una vez que lo sueltas: tu
programa tiene la última palabra.

!!! tip "El feedback activado en el programa"
    Algunos programas solo envían su feedback cuando está activado en sus ajustes, y a un puerto propio: pon ese puerto
    en el PUERTO DE RECEPCIÓN del teléfono. La dirección debe coincidir exactamente, mayúsculas incluidas.

!!! tip "La dirección del teléfono puede cambiar"
    De un día para otro, el router puede darle al teléfono otra dirección. Dale una fija en los ajustes del router, o
    revisa ⚙️ **ACERCA DE** antes del show.
