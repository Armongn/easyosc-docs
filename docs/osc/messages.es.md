---
sources:
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Models/ControlModels.cs
  - easyOSC/Lang/windows/arguments.txt
  - easyOSC/Lang/windows/edit.txt
checked: d164d6d5
---

# Los mensajes OSC

Todos los elementos envían OSC de la misma manera. Esta página lo explica una sola vez para todos: la página de cada
elemento solo dice lo que le es propio.

## La dirección { #the-address }

Un elemento envía a la **RUTA RAÍZ** de [⚙️ OSC](../settings/osc.md) y luego a su **nombre**:

| RUTA RAÍZ | Nombre | Dirección enviada |
| --- | --- | --- |
| `/easyOSC` | `FADER` | `/easyOSC/FADER` |
| `/easyOSC` | `Main fader 1` | `/easyOSC/Main_fader_1` |
| `/show/desk` | `GO` | `/show/desk/GO` |

El nombre conserva sus letras y sus números tal como los escribiste, mayúsculas incluidas. Los acentos se quitan (`é` se
vuelve `e`), y cualquier otro carácter, un espacio o un guion, se vuelve un `_`.

**FORZAR DIRECCIÓN**, en la [ventana EDIT](../layouts/edit-window.md) del elemento, reemplaza la RUTA RAÍZ y el nombre:
la dirección se envía exactamente como la escribes. Si la dejas vacía, la dirección vuelve a formarse con la RUTA RAÍZ y
el nombre.

## Lo que lleva un mensaje

Haz doble clic en un elemento en EDIT: **LO QUE SALE** muestra sus **MENSAJES** y, en cada uno, sus **ARGUMENTOS**. De
forma predeterminada, un elemento envía un mensaje con un argumento, su **VALOR**.

Toca **+ ARGUMENTO** para agregar uno:

| Argumento | Qué es | Tipo OSC |
| --- | --- | --- |
| **VALOR** | Lo que hace el elemento: la posición del fader, el botón presionado... Su forma está más abajo. | según la forma |
| **INTEGER** | Un número entero fijo: un índice, una cue, una página. | `i` |
| **FLOAT** | Un número decimal fijo. | `f` |
| **STRING** | Texto fijo: una línea de comando, un nombre. | `s` |
| **TRUE (T)** | El tipo OSC true: sin valor, solo el tag. | `T` |
| **FALSE (F)** | El tipo OSC false: sin valor, solo el tag. | `F` |

Toca un argumento para cambiarlo. Para moverlo, toca su manija y luego la manija del lugar adonde va, también en otro
mensaje; la misma manija otra vez lo devuelve. O mantén la manija un momento y arrástrala. **SIN ARGUMENTOS**: el mensaje es solo la dirección.

## La forma del VALOR { #the-values-form }

Toca el VALOR para elegir cómo se envía.

=== "Fader, perilla, rueda"

    | Forma | Se envía |
    | --- | --- |
    | **0 - 1 · NORMALISED** (predeterminada) | un float de 0 a 1, digan lo que digan MIN y MAX |
    | **INTEGER · MIN - MAX** | un número entero en el rango MIN - MAX |
    | **FLOAT · MIN - MAX** | un número decimal en el rango MIN - MAX |

    MIN y MAX se ajustan en la ventana EDIT del elemento. Con la forma predeterminada solo cambian lo que muestra el
    elemento.

=== "Trigger"

    | Forma | Se envía |
    | --- | --- |
    | **0 - 1 · NORMALISED** (predeterminada) | 1.0 al presionar, 0.0 al soltar |
    | **INTEGER · MIN - MAX** | MAX al presionar, MIN al soltar, números enteros |
    | **FLOAT · MIN - MAX** | MAX al presionar, MIN al soltar |

=== "Toggle"

    | Forma | Se envía cuando se enciende / cuando se apaga |
    | --- | --- |
    | **1.0 / 0.0** (predeterminada) | floats |
    | **1 / 0** | enteros |
    | **"true" / "false"** | strings |
    | **"on" / "off"** | strings |
    | **T / F** | los tipos OSC true y false, sin valor |
    | **CUSTOM** | dos campos propios: textos, enteros o floats |
    | **NADA** | sin argumento: solo la dirección |

=== "Codificador"

    | Forma | Se envía en cada muesca |
    | --- | --- |
    | **RELATIVO · FLOAT** | lo que giró: +1 en sentido horario, -1 al volver. El programa lo suma, como con su propio encoder. |
    | **RELATIVO · INTEGER** | lo mismo como número entero: un paso de 0.1 envía ±1 cada 10 muescas, nada entre medias |
    | **RELATIVO · TEXT #** | un texto, con su `#` reemplazado por lo que giró la muesca: +1, -1 |
    | **ABSOLUTO · FLOAT** | el valor alcanzado: su PREDETERMINADO, luego +PASO por muesca en sentido horario, -PASO al volver, sin fin |
    | **ABSOLUTO · INTEGER** | el valor alcanzado como número entero |
    | **ABSOLUTO · TEXT #** | un texto, con su `#` reemplazado por el valor alcanzado |

=== "Colour"

    Un VALOR por canal, **ROJO**, **VERDE** o **AZUL**, cada uno en una de estas formas:

    | Forma | Se envía |
    | --- | --- |
    | **0 - 1 · NORMALISED** | un float de 0 a 1 |
    | **INTEGER · 0 - 255** | un nivel DMX |
    | **INTEGER · 0 - 100** | un porcentaje |

    Un mensaje con los tres valores, o un mensaje por canal: consulta [varios mensajes](#several-messages).

=== "X/Y pad"

    Un VALOR por eje, **X** y **Y** (en un [POLAR PAD](../elements/polar-pad.md), el ángulo alrededor del centro y la
    distancia desde él), cada uno como el VALOR de un fader. De forma predeterminada ambos van en un mensaje: dos floats.

=== "Sphere"

    Giros (3D): un VALOR por giro, sobre **X**, **Y** o **Z**.

    | Forma | Se envía |
    | --- | --- |
    | **0 - 1 · NORMALISED** (predeterminada) | -180° a 180° enviado como 0 a 1 |
    | **INTEGER · MIN - MAX** | el giro como número entero en MIN - MAX |
    | **FLOAT · MIN - MAX** | el giro en MIN - MAX: -180 / 180 envía grados |

    Cuaternión (4D): un VALOR por parte, **W**, **X**, **Y** o **Z**.

    | Forma | Se envía |
    | --- | --- |
    | **QUATERNION** (predeterminada) | sin procesar, de -1 a 1 |
    | **0 - 1 · NORMALISED** | -1 a 1 enviado como 0 a 1 |
    | **INTEGER · MIN - MAX** | -1 a 1 como número entero en MIN - MAX |
    | **FLOAT · MIN - MAX** | -1 a 1 en MIN - MAX |

=== "Timecode"

    Un VALOR por parte del tiempo:

    | Parte | Tipo OSC |
    | --- | --- |
    | **MARCA DE TIEMPO** | string |
    | **SEGUNDOS TOTALES** | float |
    | **HORAS**, **MINUTOS**, **SEGUNDOS**, **CUADROS** | integer |

=== "Feed"

    | Forma | Se envía |
    | --- | --- |
    | **STRING** (predeterminada) | la parte tal cual |
    | **FLOAT** | el primer número escrito en ella, 0 si no tiene ninguno |
    | **INTEGER** | ese número redondeado |

## Cuándo sale un mensaje { #when-a-message-goes }

Un mensaje con un VALOR sale cada vez que el valor cambia. Un argumento fijo (INTEGER, FLOAT, STRING, TRUE o FALSE) en un
botón indica cuándo sale: toca su etiqueta para cambiarlo.

| Elemento | Opciones |
| --- | --- |
| Trigger | **PRESIONAR**, **SOLTAR** o **AMBOS** |
| Toggle | **ON**, **OFF** o **AMBOS** |
| Codificador | **SIEMPRE**, **POSITIVO** (una muesca en sentido horario), **NEGATIVO** (una muesca atrás) o **PASO** (con signo: +5, luego -5 al volver) |
| [LFO](../elements/lfo.md) | **MIN**, **MAX** o **SIEMPRE** |

Un VALOR sale en ambos casos. Sin VALOR, un toggle que se apaga no envía nada: solo el que se enciende envía su número.

## Varios mensajes { #several-messages }

Toca **+ MENSAJE** para enviar más de un mensaje a la vez. El **SUFIJO** de cada mensaje se agrega a la dirección del
elemento: escribe `/level` y ese mensaje sale hacia `/easyOSC/FADER/level`. El primer mensaje no tiene ninguno de forma
predeterminada.

El nuevo mensaje de un COLOUR toma solo el canal siguiente y su sufijo (`/r`, `/g`, `/b`), el de una
[SPHERE](../elements/sphere.md) la parte siguiente (`/w`, `/x`, `/y`, `/z`): un mensaje con todos los valores, o un
mensaje por valor.

La parte OSC de una SPHERE: sus cuatro valores en un mensaje (a la izquierda); **+ MENSAJE** por cada valor y luego el primer mensaje
quitado con su **✕**: un mensaje por valor, cada uno con su sufijo (a la derecha: X e Y).

<div class="element-top" markdown>
[![Un mensaje, los cuatro valores](../images/es/elements/sphere-osc.webp){ .window-part }](../images/es/elements/sphere-osc.webp)
[![Un mensaje por valor](../images/es/elements/sphere-osc-messages.webp){ .window-part }](../images/es/elements/sphere-osc-messages.webp)
</div>

## Ejemplos

| Quieres | Configura |
| --- | --- |
| Un botón que envíe `/easyOSC/GO 5` | un [TRIGGER](../elements/trigger.md) llamado `GO`, con su VALOR reemplazado por un **INTEGER** 5, enviado en **PRESIONAR** |
| Un interruptor leído como true o false | un [TOGGLE](../elements/toggle.md), con su VALOR en la forma **T / F** |
| Un fader que envíe de 0 a 255 | un [FADER](../elements/fader.md), MIN 0 y MAX 255, con su VALOR en **INTEGER · MIN - MAX** |
| Un número de cue en una dirección fija | **FORZAR DIRECCIÓN** `/cue/fire`, luego un **INTEGER** con el número de la cue |

## Varios elementos a la vez { #several-elements-at-once }

Selecciona varios elementos y abre su ventana EDIT: lo que cambias se aplica a todos. Los argumentos que difieren de un
elemento a otro no se muestran; **MISMA LISTA PARA TODOS** le da a cada elemento exactamente esta lista.

Un INTEGER o un FLOAT fijo tiene entonces un **INICIO** y un **PASO**: INICIO 10, PASO 1 da 10 al primer elemento
seleccionado, 11 al segundo, 12...

En **FORZAR DIRECCIÓN**, `#` se vuelve el número de cada elemento, en el orden en que los seleccionaste: `Cue/#` da
`Cue/1`, `Cue/2`... Un número al final sigue contando desde sí mismo.
