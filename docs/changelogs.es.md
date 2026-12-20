---
sources:
  - Installer/Changelogs
checked: 78cd3c28
---

# Changelogs Android app

Lo que trajo cada versión de easyOSC, la más reciente primero. El NODE tiene [los suyos](node/changelogs.md),
easyOSC para Windows [también](changelogs-windows.md).

--8<-- "_generated/changelogs-es.md"

## 1.3.1 { #v1-3-1 }

*octubre de 2026*

- Corregido: deriva del LFO
- Corregido: el acelerómetro y el giroscopio de SHOW CONTROL dejaban de funcionar después de RESET CONTROL
- Corregido: los botones Y y A del gamepad, un poco cortados
- Editor de imágenes: el punto del pad XY tiene un tamaño (SIZE), como el del pad polar
- Corregido: un pad XY en un LFO que se salía de su rango o se congelaba
- OSC más regular: sin pausas de memoria, un mensaje por elemento y por paso
- Nuevo en MISC: LOW-LATENCY WI-FI, un OSC más estable por Wi-Fi
- Layouts cargados y ventana de edición más fluidos; perillas, ruedas, faders y pads con el mismo contorno
- Exportar una captura: botones, y un dibujo de lo que se exporta
- Ajustes: botones de los layouts en otro lugar, SENDING PORT, + ADD AN IP; SENSORS: ejes plegables, con color
- OSC y DMX enviados a tiempo aunque la pantalla esté ocupada
- UPDATE solo rehace el elemento editado: los demás conservan su valor, un LFO su pulso, el timecode su tiempo, un STACK sigue
- Nuevo en MISC: RESET BUTTON DEACTIVATES SENSOR
- Corregido: un toque en la ventana de edición que llegaba al elemento de abajo; ajustes congelados; chasquidos del DOPPLER; la app se detenía si se cerraba al iniciar
- Inicio más rápido, pantalla más fluida, textos OSC en UTF-8
- Ajustes: descarga de easyOSCNode, LICENCES

## 1.3.0 { #v1-3-0 }

*octubre de 2026*

- easyOSCNode: una app gratuita para Windows que envía desde la computadora lo que envía el teléfono, por USB, Wi-Fi o Bluetooth. Se vincula una vez (el mismo código en los dos lados por Wi-Fi), varias computadoras, pausa o cierre desde el teléfono
- OSC a hasta 4 direcciones IP (MULTICAST)
- La dirección del cable USB-Ethernet en los ajustes, con un aviso si está fuera de su rango
- SEND THE LOGS en los ajustes
- Copia de seguridad de Android de los ajustes, layouts y temas
- Trackpad más fluido; una conexión Bluetooth fallida se intenta otra vez

## 1.2.0 { #v1-2-0 }

*octubre de 2026*

- Imágenes para faders, perillas, ruedas, pads XY y polares: recorte, giro, espejo, tamaño, sombra
- Recorte: zoom, óvalo, esquinas redondeadas, difuminado, esquinas libres
- Una imagen sobre toda la pestaña; la imagen de la pantalla fusionada
- YOUR IMAGES: miniaturas o lista, por importación o de A a Z; deshacer
- Exportar el layout de una pestaña para diseñar su fondo
- Bluetooth: gamepad, teclado y mouse, cada uno opcional; reconexión más estable
- Editor de TEMAS (alpha): luces, sombras, contornos, biseles, fuentes
- Inicio, faders y menús más fluidos
