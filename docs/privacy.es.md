---
sources:
  - easyOSC/Platforms/Android/MainApplication.cs
  - easyOSC/Platforms/Android/AndroidManifest.xml
  - easyOSC/Services/NodeDownload.cs
checked: 5170d0cc
---

# Política de privacidad

*Última actualización: 14 de diciembre de 2026*

Esta política cubre **easyOSC** (gratis) y **easyOSC Pro** (de pago) para Android, **easyOSC para Windows** y **easyOSCNode**. Los cuatro están hechos por Vincent Le Moigne y se ofrecen “tal cual”.

## En resumen

- Sin cuenta, sin estadísticas, sin publicidad.
- easyOSC no tiene servidor: nada de lo que haces en él se nos envía.
- Solo envía lo que configuras, a las direcciones que eliges.

## Lo que se queda en tu dispositivo

Tus layouts, ajustes, imágenes, videos, temas y direcciones recientes se quedan en tu teléfono o tu computadora. Las contraseñas (un proyector, un dispositivo TCP) se guardan en el almacenamiento seguro del sistema y solo se envían a ese dispositivo.

**La copia de seguridad de Android, solo en easyOSC Pro.** Si la copia de seguridad está activada en los ajustes de tu teléfono, Android copia tus ajustes, layouts y temas de easyOSC en **tu** cuenta de Google, y en un teléfono nuevo cuando cambias. Las imágenes, los videos, los registros y las contraseñas quedan fuera. Puedes desactivarla en los ajustes de Android. La edición gratis no se copia.

## Qué envía easyOSC, y adónde

- **OSC, DMX, MIDI y TCP** van a las direcciones y los dispositivos que indicas, normalmente en tu propia red local.
- **El OSC recibido** solo se escucha si PUERTO DE RECEPCIÓN está activado. Se muestra en tus controles y nunca se guarda.
- **El Bluetooth** va solo a la computadora que emparejas.
- **ESCANEO DE RED** pregunta a las direcciones de tu red local quiénes son, cuando tocas ESCANEAR: muestra sus nombres y direcciones en la pantalla, y no los envía a ningún otro lugar.
- **El NODE**: un teléfono que emparejas con easyOSCNode da a esa computadora su nombre, un identificador creado para ese emparejamiento y el tamaño de su pantalla. Se quedan en esa computadora, y REVOCAR quita el teléfono.

## Cuándo sale a Internet

Solo para lo siguiente. Como en cualquier petición web, el sitio contactado ve tu dirección IP:

- **FEED**: lee la dirección web que le das, cuando lo tocas y en el intervalo que eliges.
- **Las fuentes**: una fuente china, japonesa o coreana, que no viene en la app, se descarga de GitHub cuando la eliges.
- **easyOSCNode**: su enlace de descarga pregunta a GitHub por la última versión cuando lo tocas.
- **Google Play**: avisa a la app de que hay una actualización, si la app se instaló desde Play.

## Los permisos en Android

| Permiso | Para qué sirve |
| --- | --- |
| **Red y Wi-Fi** | para enviar y recibir lo descrito arriba |
| **Bluetooth** | para actuar como gamepad, teclado o mouse de una computadora que emparejas, y para enviar OSC. easyOSC no busca dispositivos cercanos. |
| **Notificaciones** | para mostrar que easyOSC sigue conectado en segundo plano, y dejarte detenerlo |
| **Micrófono**, solo en easyOSC Pro | para dos sensores, **SONIDO** y **DOPPLER ULTRASÓNICO**, y solo si eliges uno para un control. El sonido se analiza en memoria mientras la app está en pantalla: nada se graba, se guarda ni se envía. Solo sale el valor obtenido, adonde tú decides. Se pide cuando eliges el sensor, nunca al abrir la app. |
| **Sensores de movimiento y de luz** | para mover un control, si lo configuras así |
| **Infrarrojo** | para enviar los códigos del control remoto infrarrojo |
| **Vibración** | para la respuesta bajo el dedo, si la activas |

easyOSC no accede a tu ubicación, ni a tus contactos, ni a tu calendario. Solo abre un archivo, una imagen o un video si lo eliges tú, con el selector de archivos de tu dispositivo.

**El escáner de códigos QR** es el de Google: los servicios de Google Play abren la cámara y dan a easyOSC el código leído, nunca la imagen.

## Los registros

easyOSC guarda un registro técnico en tu dispositivo para ayudar a encontrar un fallo. Puede contener direcciones de tu red local. Solo sale de tu dispositivo si lo compartes tú.

## En una computadora

- **easyOSC para Windows** guarda todo en tu carpeta de usuario de Windows. Desbloquearlo con tu teléfono usa un código creado a partir del identificador de tu computadora: nada pasa por Internet.
- **easyOSCNode** transmite lo que envían tus teléfonos. Su MONITOR muestra el OSC, el DMX y el MIDI que llegan a esa computadora; solo los conserva si los guardas tú. Su registro técnico se queda en esa computadora.

## El pago

easyOSC Pro se compra una sola vez en Google Play. Google gestiona todo el pago: nunca vemos tus datos de pago.

## Los niños

easyOSC es una herramienta para un público general y profesional. No recoge datos personales de nadie, niños incluidos.

## Cambios y contacto

Todo cambio se publica en esta página, con su fecha. Preguntas: [vincent.armongn@gmail.com](mailto:vincent.armongn@gmail.com).
