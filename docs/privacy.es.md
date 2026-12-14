---
sources:
  - easyOSC/Platforms/Android/MainApplication.cs
  - easyOSC/Platforms/Android/AndroidManifest.xml
  - easyOSC/Services/NodeDownload.cs
checked: 605bee80
---

# Política de privacidad

Para **easyOSC** y **easyOSC Pro** en Android, **easyOSC para Windows** y **easyOSCNode**, hechos por Vincent Le Moigne y ofrecidos “tal cual”.
*Última actualización: 14 de diciembre de 2026.*

<div class="grid cards" markdown>

-   :material-account-off-outline:{ .lg .middle } **Sin cuenta**

    Sin registro, sin publicidad, sin estadísticas en la app.

-   :material-server-off:{ .lg .middle } **Sin servidor**

    Nada de lo que haces en easyOSC se nos envía.

-   :material-cellphone-lock:{ .lg .middle } **En tu dispositivo**

    Tus layouts y tus ajustes se quedan contigo.

-   :material-hand-pointing-right:{ .lg .middle } **Tú eliges**

    Solo envía lo que configuras, adonde tú decides.

</div>

## Lo que se queda en tu dispositivo

Tus layouts, ajustes, imágenes, videos, temas y direcciones recientes se quedan en tu teléfono o tu computadora. Las contraseñas (un
proyector, un dispositivo TCP) se guardan en el almacenamiento seguro del sistema, y solo se envían a ese dispositivo.

!!! info "La copia de seguridad de Android, solo en easyOSC Pro"
    Si la copia de seguridad está activada en los ajustes de tu teléfono, Android copia tus ajustes, layouts y temas de easyOSC en **tu
    propia** cuenta de Google, y en un teléfono nuevo cuando cambias. Las imágenes, los videos, los registros y las contraseñas quedan
    fuera. Puedes desactivarla en los ajustes de Android. La edición gratis no se copia.

## Qué envía easyOSC

| Qué | Adónde va |
| --- | --- |
| **OSC, DMX, MIDI, TCP, infrarrojo** | a las direcciones y los dispositivos que configuras, normalmente en tu propia red |
| **Bluetooth** | a la computadora que emparejas, a ninguna otra |
| **ESCANEO DE RED** | cuando tocas ESCANEAR, pregunta a las direcciones de tu red quiénes son. Sus nombres y direcciones se muestran en tu pantalla y nunca salen de tu red. |
| **El NODE** | un teléfono que emparejas da a esa computadora su nombre, un identificador creado para el emparejamiento y el tamaño de su pantalla. REVOCAR pone fin a su acceso. |

**El OSC recibido** solo se escucha si PUERTO DE RECEPCIÓN está activado. Mueve tus controles y nunca se guarda.

## Cuándo sale a Internet

Solo en estos casos. Como en cualquier petición web, el sitio contactado ve tu dirección IP.

| Qué | Cuándo | Quién responde |
| --- | --- | --- |
| **FEED** | cuando lo tocas, y en el intervalo que eliges | la dirección web que escribiste |
| **Las fuentes chinas, japonesas y coreanas** | cuando eliges una | GitHub |
| **La descarga de easyOSCNode** | cuando tocas su enlace | GitHub |
| **El aviso de una versión nueva** | una vez al día como máximo, si la app se instaló desde Play | Google Play |

## Los permisos en Android

| Permiso | Para qué sirve |
| --- | --- |
| :material-wifi: **Red, Wi-Fi** | para enviar y recibir lo descrito arriba |
| :material-bluetooth: **Bluetooth** | para actuar como gamepad, teclado o mouse de una computadora que emparejas, y para enviar OSC. easyOSC no busca dispositivos cercanos. |
| :material-bell-outline: **Notificaciones** | para mostrar que easyOSC sigue conectado en segundo plano, y dejarte detenerlo |
| :material-microphone-outline: **Micrófono**, solo en Pro | para los sensores **SONIDO** y **DOPPLER ULTRASÓNICO**, si eliges uno para un control |
| :material-screen-rotation: **Sensores de movimiento y de luz** | para mover un control, si lo configuras así |
| :material-vibrate: **Vibración** | para la respuesta bajo el dedo, si la activas |

!!! note "El micrófono"
    Se pide cuando eliges uno de esos dos sensores, nunca al abrir la app. El sonido se analiza en memoria mientras la app está en pantalla:
    **nada se graba, se guarda ni se envía**. Solo sale el valor obtenido, adonde tú decides.

easyOSC no accede a tu ubicación, ni a tus contactos, ni a tu calendario. Solo abre un archivo, una imagen o un video si lo eliges tú.

## En una computadora

- **easyOSC para Windows** guarda todo en tu carpeta de usuario de Windows. Desbloquearlo con tu teléfono usa un código creado a partir del
  identificador de tu computadora: nada pasa por Internet.
- **easyOSCNode** transmite lo que envían tus teléfonos. Su MONITOR muestra el OSC, el DMX y el MIDI que llegan a esa computadora, y solo los
  conserva si los guardas tú.

## Lo que hace Google

- **El pago**: easyOSC Pro se compra una sola vez en Google Play. Google se ocupa de todo: nunca vemos tus datos de pago.
- **El escáner de códigos QR** es el de Google: los servicios de Google Play abren la cámara y dan a easyOSC el código leído, nunca la imagen.
- **Google Play** da a cada desarrollador totales anónimos, como instalaciones y fallos, de los usuarios que lo aceptaron con Google. No nos
  dicen quién eres.

## Registros, correos, niños, este sitio

- **Los registros**: easyOSC guarda un registro técnico en tu dispositivo para ayudar a encontrar un fallo. Puede contener direcciones de tu
  red. Solo sale de tu dispositivo si lo envías tú.
- **Si nos escribes**, tu correo solo se usa para responderte.
- **Los niños**: easyOSC está hecho para un público general y profesional, y no recoge datos personales de nadie.
- **Este sitio** no tiene estadísticas. Está alojado en GitHub y usa fuentes de Google, que ven tu dirección IP como cualquier sitio web.

## Cambios y contacto

Todo cambio se publica en esta página, con su fecha. Preguntas: [vincent.armongn@gmail.com](mailto:vincent.armongn@gmail.com).
