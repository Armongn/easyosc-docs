---
sources:
  - easyOSC/Controls/BpmSectionView.cs
  - easyOSC/Views/CurveEditorPage.cs
  - easyOSC/Lang/elements/bpm.txt
  - easyOSC/Lang/windows/curve.txt
checked: c8d15ec5
---

# ![](../images/es/add/lfo.png){ .add-icon } LFO

<div class="element-top" markdown>
![The LFO](../images/es/elements/lfo.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/lfo-osc.webp){ .window-part }](../images/es/elements/lfo-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/lfo-misc.webp){ .window-part }](../images/es/elements/lfo-misc.webp)
</div>

Un botón que lleva un tempo y envía una curva en cada pulso: un pulso, una persecución, la respiración lenta de una luz,
a tiempo con la música.

## Tocarlo

Tócalo para iniciar los pulsos, tócalo otra vez para detenerlos, según lo ajustado en **CORRE**. Con
**MOSTRAR EL TAP TEMPO**, su mitad inferior es un TAP TEMPO: toca a tiempo, y desde el segundo toque la cadencia te
sigue. Dos segundos sin un toque inician una cuenta nueva.

## Lo que envía

Su curva, pulso tras pulso, de MIN a MAX: consulta [Los mensajes OSC](../osc/messages.md#the-values-form). Un argumento
fijo agregado con **+ ARGUMENTO** indica cuándo sale: **MIN**, **MAX** o **SIEMPRE**. MIN y MAX se envían cada vez que la
curva los alcanza.

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **CADENCIA** | el tempo, en BPM (de 1 a 6000) o como un pulso en ms (de 60,000 a 10): cada casilla mueve la otra |
| **TAP TEMPO** | toca a tiempo: desde el segundo toque, el BPM sigue tus toques |
| **MODO** · **CORRE** | **TOGGLE**: un toque lo cambia, corre **MIENTRAS ON** o **MIENTRAS OFF**;<br>**PRESIONAR / SOLTAR**: corre **MIENTRAS SE PRESIONA**, o **MIENTRAS ESTÁ SUELTO**. El primer pulso es el toque o la presión. |
| **CURVA** · **EDITAR** | la forma de un pulso: ver abajo. **OFFSET** mueve el punto donde empieza el pulso. |
| **LIVE** | la curva tal como sale mientras corre, dibujada en un pulso |
| **PREDETERMINADO** | encendido o apagado en reposo, y adonde lo devuelve [RESET](reset.md) |
| **MOSTRAR EL TAP TEMPO** | la mitad inferior del botón es un TAP TEMPO. Desactivado: todo el botón inicia y detiene los pulsos. |
| **VIBRAR EN CADA PULSO** | una vibración de 30 ms en cada pulso mientras corre |

## La curva

![EDIT · CURVE](../images/es/elements/lfo-curve.webp){ .phone-shot }

**CURVA › EDITAR** abre la forma de un pulso: una línea recta, una S suave, off y luego on, sube y luego baja, una onda,
alturas aleatorias... Cada forma tiene sus propios **VALORES** (PUNTO MEDIO, DENSIDAD, SUAVE, PASOS...). **REPEAT**
vuelve a empezar cada ciclo desde su principio; **MIRROR REPEAT** reproduce un ciclo de cada dos al revés; **CLAMP**
reproduce un ciclo y luego se queda quieto.

## DMX

Un canal (dos en [**16 BITS**](../glossary.md#16-bit)): la curva como nivel. Consulta [⚙️ DMX](../settings/dmx.md).
