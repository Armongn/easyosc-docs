---
sources:
  - easyOSC/Controls/PianoView.cs
  - easyOSC/Controls/PianoSectionView.cs
  - easyOSC/Models/Piano.cs
  - easyOSC/Lang/elements/piano.txt
checked: 589f3750
---

# ![](../images/en/add/piano.png){ .add-icon } PIANO

<div class="element-top" markdown>
![El PIANO](../images/en/elements/piano-keyboard.webp){ .element-shot }
</div>

Un teclado de piano en el [layout](../layouts/edit.md), de una octava a cuatro: cada tecla toca su nota en MIDI, y envía su nota y su
fuerza en OSC y en DMX.

## Tocarlo

- Varios dedos a la vez: un acorde.
- Más abajo en la tecla, más fuerte.
- Desliza un dedo por las teclas: cada una suena.
- **−** y **+** mueven el teclado una octava; entre los dos, la octava donde empieza (*OCTAVA 3*).

Ancho, sus teclas van de izquierda a derecha. En una casilla alta suben, la más grave abajo: **V|H** en la barra de edición lo gira,
como un [FADER](fader.md).

Deja la pestaña mientras mantienes una tecla: su nota se detiene al instante.

## Lo que envía

=== "MIDI"

    Activado al crearlo. Un **note on** cuando una tecla baja, su fuerza como velocidad; un **note off** al soltar. Por
    [easyOSCNode](../node/index.md), en el **CANAL** que elijas.

=== "OSC"

    Activado al crearlo. **DIRECCIÓN OSC** elige cómo se dice la nota:

    | DIRECCIÓN OSC | El do central envía |
    | --- | --- |
    | **UNA PARA TODAS** | `/easyOSC/PIANO 60 0.75`: la nota y luego su fuerza; `60 0` al soltar |
    | **UNA POR TECLA** | `/easyOSC/PIANO/60 0.75`: la nota al final de la dirección, la fuerza sola |

    Los argumentos de los mensajes se cambian, como en cada elemento: **NOTA** y **FUERZA**.

=== "DMX"

    Apagado hasta que le das un canal. Un canal por tecla, desde el que elijas: su fuerza, de 0 a 255, y luego 0. Una octava ocupa 12
    canales.

## Sus ajustes en EDIT

![Su ventana EDIT: las octavas, la octava de inicio, la escritura de las notas](../images/es/elements/piano-edit.webp){ .phone-shot }

Aquí dos octavas desde la octava 3.

<div class="clear"></div>

| Ajuste | Lo que hace |
| --- | --- |
| **OCTAVAS** | de 1 a 4 |
| **OCTAVA DE INICIO** | la octava donde empieza, con **−** y **+**: un PIANO nuevo empieza en un do. La OCTAVA 4 empieza en el do central, la nota MIDI 60. Un PIANO hecho sobre otra nota la conserva. |
| **ESCRITURA DE LAS NOTAS** | do re mi, o A B C |
| **NOMBRES EN LAS TECLAS** | ninguno, cada do, o todas |
| **FUERZA DE LA NOTA** | **LUGAR DEL DEDO**: más abajo en la tecla, más fuerte. **FIJA**: siempre la misma. |
| **UN DEDO DESLIZADO TOCA CADA TECLA** | apagado: la primera tecla se mantiene hasta que levantas el dedo |
| **− Y + EN EL ELEMENTO** | muestra los dos botones de octava |
| **LIBERACIÓN** | el tiempo, hasta 10 s, y la curva que sigue una tecla para bajar a 0 en OSC y en DMX, dibujada bajando. En MIDI, la nota se detiene al soltar: el instrumento tiene su propia liberación. |

![La LIBERACIÓN y su curva, dibujada bajando](../images/es/elements/piano-release.webp){ .phone-shot .below }
