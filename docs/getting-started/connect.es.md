# Enviar OSC a un programa

easyOSC envía OSC por la red a la computadora donde corre tu programa. El teléfono y la computadora deben estar en la
misma red.

## En la computadora

1. En tu programa, activa su entrada OSC.
2. Anota el **puerto** en el que escucha.
3. Anota la [**dirección IP**](../glossary.md#ip-address) de la computadora en la red (por ejemplo `192.168.1.20`).

## En easyOSC

1. Abre ⚙️ y el mosaico **OSC**.
2. **DIRECCIÓN IP**: escribe la dirección de la computadora.
3. **PUERTO DE ENVÍO**: escribe el puerto en el que escucha tu programa.
4. **RUTA RAÍZ**: el inicio de cada dirección que envía easyOSC, `/easyOSC` de forma predeterminada. Consulta
   [Los mensajes OSC](../osc/messages.md#the-address).
5. Activa **ENVIAR OSC**.
6. Toca **COMPROBAR LAS CONEXIONES**, arriba en ⚙️: una línea por cada enlace, verde cuando funciona, amarilla cuando
   podría estar mejor, roja cuando falla. Para OSC, verifica que easyOSC envía y que hay una máquina en la dirección que
   escribiste.

!!! tip "Escribe la dirección de la propia computadora"
    Una dirección de [broadcast](../glossary.md#broadcast) (una que termina en `.255`) llega a todas las máquinas, pero por
    Wi-Fi el OSC llega entonces tarde y a ráfagas. easyOSC te avisa cuando escribes una.

## Los mensajes que regresan del programa

Algunos elementos pueden seguir lo que el programa les devuelve (**RECIBIR FEEDBACK OSC** en su
[ventana EDIT](../layouts/edit-window.md)), y un [**RECEIVER**](../elements/receiver.md) muestra el OSC que llega.
Escuchan en el **PUERTO DE RECEPCIÓN** del mosaico OSC: configura tu programa para que envíe su OSC a la dirección del
teléfono en ese puerto.

## Sin red, o con una red que bloquea el OSC

[**easyOSCNode**](../glossary.md#easyoscnode), un pequeño programa gratuito para Windows, transmite todo lo que envía
easyOSC a través de la computadora, por Wi-Fi, por cable USB o por Bluetooth. Su página viene más adelante en esta
documentación.
