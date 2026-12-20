---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Views/EditControlPopup.Tcp.cs
  - easyOSC/Lang/elements/tcp.txt
checked: e8f25a49
---

# ![](../images/en/add/tcp.png){ .add-icon } TCP

<div class="element-top" markdown>
![The TCP](../images/es/elements/tcp.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/es/elements/tcp-misc.webp){ .window-part }](../images/es/elements/tcp-misc.webp)
</div>

Un botón que le habla a un dispositivo en su propio idioma: el shutter de un proyector, la entrada de una matriz de video,
una grabación en un programa de streaming. No envía OSC: su nombre es solo su etiqueta.

## Tocarlo

Tócalo: envía su comando. El botón dice entonces lo que respondió el dispositivo: **ENVIADO**, **SIN RESPUESTA**,
**CONTRASEÑA INCORRECTA**, **INALCANZABLE**...

## Sus dispositivos

Primero el **DISPOSITIVO**: no aparece nada más hasta que elijas uno.

| DISPOSITIVO | Le habla | Puerto predeterminado |
| --- | --- | --- |
| **PJLink** | a los proyectores que hablan PJLink: encendido, shutter, entrada, congelar... | 4352 |
| **Panasonic** | a los proyectores Panasonic | 1024 |
| **Barco (Pulse)** | a los proyectores Barco que hablan Pulse | 9090 |
| **Barco (antiguo, binario)** | a los proyectores Barco más antiguos: sus comandos salen a ciegas, no responde nada | 43680 |
| **Lightware MX2** | a la matriz: una entrada a una salida o a varias, un preset, un bloqueo, un mute | 6107 |
| **Blackmagic Videohub** (BETA) | al router: una entrada a una o varias salidas, una salida bloqueada | 9990 |
| **Blackmagic HyperDeck** (BETA) | al grabador: reproducir, grabar, parar, un clip, bucle | 9993 |
| **vMix** (BETA) | corte, fundido, una entrada a preview o a programa, overlays, grabación, transmisión, el texto de un título, volumen | 8099 |
| **Bitfocus Companion** (BETA) | un botón de su cuadrícula pulsado, mantenido o girado, un texto, una variable | 8000 |
| **Resolume Arena / Avenue** (BETA) | un clip, una columna, una capa vaciada, en bypass o en solo, los niveles, el tempo | 8080 |
| **PIXERA** (BETA) | al servidor de medios a través de su API | 1400 |
| **Datapath Fx4** | al controlador de video wall | 80 |
| **OBS** (BETA) | a OBS a través de su servidor WebSocket: escenas, grabación, transmisión, multimedia... Ver [el tutorial](../tutorials/obs.md). | 4455 |
| **Comando HTTP (genérico)** | cualquier GET, POST o PUT, con un cuerpo si hace falta | 80 |
| **Personalizado (sin perfil)** | cualquier texto, enviado exactamente como se escribió | 23 |

## Sus ajustes en EDIT

![Su ventana EDIT: OBS, su dirección fijada por un IP](../images/es/elements/tcp-edit.webp){ .phone-shot }

Aquí un botón puesto en OBS (silenciar una fuente de audio), su dirección fijada por un [IP](ip.md).

| Ajuste | Lo que hace |
| --- | --- |
| **BUSCAR EN LA RED** | busca el dispositivo en las redes del teléfono y llena su dirección |
| **ESCANEAR SU CÓDIGO QR** | OBS: lee su dirección y su contraseña desde su código QR de conexión (en OBS: Tools › WebSocket Server Settings › Show Connect Info) |
| **DESTINO**, el puerto | la dirección del dispositivo, y su puerto |
| **TIMEOUT** | cuánto espera una respuesta: de 100 a 30000 ms |
| **CONTRASEÑA** | cuando el dispositivo pide una |
| **ACCIÓN** | lo que hace el botón: encendido, shutter, entrada, una escena... y sus valores |
| **SOLO ON** / **SOLO OFF** | un botón que solo enciende, o solo apaga |
| **ESTADO · CONSULTAR AL DISPOSITIVO CADA** | cada cuánto le pregunta al dispositivo su estado, en segundos; 0 es nunca |
| **APRENDER** | para un dispositivo que dice lo que cambia en él (Lightware MX2, Videohub, HyperDeck, vMix, OBS): hazlo ahí, aparece en la lista; tócalo y el botón lo toma |
| **SNIFF** | le pregunta al dispositivo lo que tiene: las entradas de un proyector, las entradas, salidas y presets de una matriz por su nombre |
| **EN LA RED** | el propio comando. Escrito a mano, se envía exactamente como está; [RESET](reset.md) vuelve a poner el comando propio del dispositivo. |
| **CONSULTAR AHORA** | le pregunta al dispositivo al instante, y muestra su respuesta |
| **EL ELEMENTO IP CAMBIA SU DIRECCIÓN** (AJUSTES VARIOS) | activado: el botón toma la dirección del [IP](ip.md) del layout, elegido por su nombre si hay varios; su propia dirección queda en gris, *Fijada por* ese IP, y el botón muestra la dirección al pie. Desactivado: conserva su propia dirección. |

## Un solo envío, o un toggle

Con un comando, un toque lo envía una vez. Con una segunda línea llena, los toques alternan entre los dos, y el botón se
enciende según lo que responde el dispositivo: consultado al inicio, cada tantos segundos, y después de cada toque. Un
dispositivo al que no se le puede preguntar conserva lo último que se le envió.

!!! warning "Contraseñas sin cifrar"
    Los dispositivos HTTP envían su contraseña sin cifrar (HTTP Basic) salvo que la dirección sea `https://`: cualquiera
    en la misma red puede leerla.

!!! note "En la edición básica"
    Dos botones TCP. Un tercero necesita easyOSC Pro.
