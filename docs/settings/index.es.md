---
sources:
  - easyOSC/Views/SettingsPage.Tiles.cs
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

# ⚙️ Ajustes

![⚙️ and its tiles](../images/es/settings/tiles.webp){ .phone-shot }

La pestaña **⚙️** contiene todos los ajustes de la app, en **mosaicos**. Toca un mosaico para abrir sus ajustes;
**‹ VOLVER**, a la izquierda de la banda, o el botón de regreso del teléfono, regresa a los mosaicos. Un mosaico con un
botón redondo muestra **ON** (verde) u **OFF** (rojo) a la derecha de la banda: un toque ahí hace lo mismo que el botón
redondo.

## Los indicadores de la pestaña ⚙️

Cuatro pequeños indicadores, uno en cada esquina de la pestaña ⚙️, se colocan como sus mosaicos: **OSC** verde arriba a
la izquierda, **DMX** amarillo arriba a la derecha, **NODE** violeta azulado como su ícono, con su halo ámbar, abajo a la
izquierda, **BLUETOOTH** azul abajo a la derecha. Encendido, envía; NODE y BLUETOOTH se atenúan mientras esperan una
computadora, con un halo una vez conectados.

## Los botones redondos envían al instante

![⚙️'s first opening: the round buttons](../images/es/settings/first-opening.webp){ .phone-shot }

Algunos mosaicos llevan un **botón redondo**: tócalo para activar o desactivar ese envío al instante, sin abrir el
mosaico: **ENVIAR OSC**, **ENVIAR DMX**, **BLUETOOTH** y el enlace del **NODE**. Encendido, envía. El mosaico dice lo que
está haciendo: *ENVIANDO OSC*, *CONECTADO*... La primera vez que se abre ⚙️, una diapositiva lo muestra, con el botón
redondo rodeado de azul y la pestaña ⚙️ remarcada: *Toca un botón redondo para enviar (OSC, DMX, Bluetooth) o para
conectar el NODE. Toca una sección para configurarla.*

Encima de los mosaicos, en una línea:

- **VERIFICAR LAS CONEXIONES** prueba todo antes de un show: consulta [Verificar antes del show](../tips/check-connections.md). Su
  indicador queda gris hasta una prueba, luego pasa a rojo, naranja o verde.
- Al lado, **Sigue conectado en segundo plano**: toca el recuadro, su interruptor o sus palabras. Encendido, el OSC, el DMX, el
  NODE y el Bluetooth siguen con la app minimizada, con una notificación. Una línea naranja debajo: *Consume batería mientras la
  conexión esté activa*. Mientras está encendido, una pequeña barra verde se ve entre las dos luces de arriba de la pestaña ⚙️.

## Los mosaicos

| Mosaico | Contiene |
| --- | --- |
| [**OSC**](osc.md) | adónde va el OSC: la dirección, los puertos, la ruta raíz |
| [**DMX**](dmx.md) | [Art-Net](../glossary.md#art-net) o [sACN](../glossary.md#sacn), adónde va el DMX, el [universo](../glossary.md#universe) |
| [**NODE**](node.md) | [easyOSCNode](../glossary.md#easyoscnode): vincular el teléfono con una computadora, las computadoras conocidas |
| [**BLUETOOTH**](bluetooth.md) | el teléfono como control de juego, teclado y mouse de una computadora; OSC por Bluetooth |
| [**VARIOS**](misc.md) | el idioma, la pantalla, el tacto, el Wi-Fi, los mensajes, la configuración |
| [**LAYOUTS**](layouts.md) | las pestañas y sus [layouts](../layouts/edit.md), importar un layout |
| [**SENSORES**](sensors.md) | el suavizado del giroscopio y del acelerómetro |
| [**TEMA**](theme.md) | los colores de la app, la fuente, tu propio tema |
| [**BLOQUEO**](lock.md) | bloquear el teléfono para una instalación permanente |
| [**ACERCA DE**](about.md) | la versión, las direcciones de este teléfono, las actualizaciones, la documentación |
