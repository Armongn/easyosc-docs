---
sources:
  - easyOSCNode/NodeWindow.cs
checked: 7c660eec
---

# Changelogs Node

Lo que trajo cada versión de easyOSCNode, la más reciente primero. Descargar la última: [easyOSCNode](index.md). La app
tiene [los suyos](../changelogs.md).

## 2.0.2 { #v2-0-2 }

*diciembre de 2026*

- [ENRUTAMIENTO MIDI](routing.md) en dos paneles: lo que llega a la izquierda, lo que sale a la derecha, la ruta de cada dispositivo escrita en palabras
- Sus direcciones elegidas en el [ESCANEO DE RED](scan.md) con la lupa, un punto amarillo donde corre un node
- ESCANEO DE RED: los universos que cada equipo Art-Net recibe y envía
- Mensajes por segundo: se cuenta todo lo que envía el teléfono
- Un teléfono olvidado sigue olvidado; si la lista no se puede guardar, el node lo dice y vuelve a intentarlo
- Mucho tráfico durante un espectáculo largo ya no llena su memoria
- Un mando soltado y retomado enseguida sigue respondiendo
- **?**: un botón abre esta documentación

## 2.0.0 { #v2-0-0 }

*diciembre de 2026*

- Una sola ventana, en pestañas: arrastra una fuera y tiene su propia ventana
- NUEVO: [GAMEPAD](gamepad.md), los mandos de la computadora y el de easyOSC en vivo, enviados por OSC y por MIDI
- [MONITOR](monitor.md), DMX: quién envía, una línea cada uno, para verlo solo; los últimos 10 segundos de un canal; TODO, 512 universos a la vez
- Oye el Art-Net y el sACN junto al programa del show, sin importar cuál se abrió primero, y dice por qué no llega nada
- MONITOR, OSC y MIDI: la hora de cada mensaje, un filtro, copiar y guardar
- Un color por tipo: OSC verde, DMX amarillo, MIDI rosa, GAMEPAD violeta
- Dice cuándo un programa satura el Wi-Fi
- El ESCANEO DE RED también encuentra los teléfonos en reposo
- Timecode MIDI: su adelanto está completo desde PLAY
- Más ligero, con la ventana abierta

## 1.9.1 { #v1-9-1 }

*diciembre de 2026*

- NUEVO: MONITOR, el OSC, el DMX y el MIDI que entran y salen
- Los otros nodes encontrados desde el primer escaneo
- Las casillas OSC, DMX y MIDI eligen lo que muestran las listas

## 1.9.0 { #v1-9-0 }

*noviembre de 2026*

- Relé y respuestas entre redes, de node a node
- ESCANEO DE RED hasta /16 y /8
- AJUSTES y ACERCA DE, dos botones

## 1.8.1 { #v1-8-1 }

*noviembre de 2026*

- ESCANEO DE RED con nodes remotos, CAMBIAR NOMBRE, columnas para ordenar y mover
- Timecode: MIDI y Art-Net más estables

## 1.8.0 { #v1-8-0 }

*noviembre de 2026*

- MIDI a OSC
- Recuerda tus teléfonos

## 1.7.0 { #v1-7-0 }

*noviembre de 2026*

- NUEVO: MIDI, tus elementos lo envían y lo reciben, sin driver en Windows 11 25H2
- ENRUTAMIENTO MIDI: un equipo MIDI compartido en toda tu red
- ESCANEO DE RED
- Más ligero en segundo plano

## 1.6.0 { #v1-6-0 }

*noviembre de 2026*

- BLACKOUT DMX por teléfono

## 1.5.0 { #v1-5-0 }

*noviembre de 2026*

- Una computadora, varios teléfonos: los conecta a todos, con código QR

## 1.4.0 { #v1-4-0 }

*octubre de 2026*

- Hasta 8 teléfonos en un NODE

## 1.3.0 { #v1-3-0 }

*octubre de 2026*

- La primera versión: envía desde la computadora lo que envía el teléfono, por USB, Wi-Fi o Bluetooth
