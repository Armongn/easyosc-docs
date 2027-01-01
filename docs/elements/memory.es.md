---
sources:
  - easyOSC/Views/EditControlPopup.Memory.cs
  - easyOSC/Controls/PadButton.Memory.cs
  - easyOSC/Models/Memory.cs
  - easyOSC/Lang/elements/memory.txt
checked: 571b9a76
---

# ![](../images/en/add/memory.png){ .add-icon } MEMORIA

<div class="element-top" markdown>
![The MEMORY](../images/es/elements/memory.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/memory-osc.webp){ .window-part }](../images/es/elements/memory-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/memory-misc.webp){ .window-part }](../images/es/elements/memory-misc.webp)
</div>

Un botón que guarda los valores de un layout y los recupera todos: uno para la intro, uno para la estrofa, uno para el estribillo.
Tantos como quieras en un layout. Todo lo demás es de un [TRIGGER](trigger.md): su color, su imagen, su texto, DMX, MIDI, los sensores.

## Crear uno { #make-one }

1. Ajusta tus elementos como los quieres.
2. **EDIT**, luego + AGREGAR, **MEMORIA**.
3. Doble clic en él, toca **CAPTURAR LOS VALORES** y luego **ACTUALIZAR**.

Fuera de EDIT, tócalo: cada elemento vuelve a su valor y envía por el camino. Un elemento que tomas mientras tanto se queda bajo tu dedo.

## Sus ajustes en EDIT { #its-settings-in-edit }

| Ajuste | Lo que hace |
| --- | --- |
| **LO QUE GUARDA** | **TODO EL LAYOUT**, o **UNA SELECCIÓN**: marca los elementos que recupera |
| **CAPTURAR LOS VALORES** | toma los valores de ahora; la línea de abajo dice qué elementos guarda |
| **TRANSICIÓN** | el tiempo que tarda cada elemento en llegar a su valor, de 0 a 10 s. 0: al instante. Su **CURVA** debajo: cómo llega |
| **MANTENER PARA CAPTURAR** | apagado al principio. Encendido: el botón mantenido un segundo captura de nuevo, sin EDIT; un toque sigue recuperando |
| **APAGAR LOS SENSORES** | encendido al principio, como [RESET](reset.md): un sensor encendido volvería a cambiar el valor |
| **ENVIAR OSC** | apagado al principio: solo recupera sus valores. Encendido: envía como un TRIGGER |

## Lo que retiene { #what-it-keeps }

El valor de un fader, una perilla, una rueda, un codificador, un pad, un color, una esfera, un toggle, el ON de un LFO, la luz de un FIXTURE TEST.
Nunca una acción: un TRIGGER, un botón TCP, una tecla INFRARROJO, KEYS, un STACK. Ni un TIMECODE, que corre.

## Desde un STACK { #from-a-stack }

Una línea de [STACK](stack.md) que toca una MEMORIA la recupera: todo un espectáculo, un estado tras otro.
