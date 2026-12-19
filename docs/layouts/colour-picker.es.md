---
sources:
  - easyOSC/Views/ColorEditorPage.xaml.cs
  - easyOSC/Views/EditControlPopup.Colour.cs
  - easyOSC/Lang/windows/colourpicker.txt
checked: c8d15ec5
---

# El selector de color

![The colour picker](../images/es/editors/colour-picker.webp){ .phone-shot }

En la [ventana EDIT](edit-window.md) de un elemento, **COLOR** fija su color. Una vez que tiene uno, **RELLENO**,
**TEXTO**, **ACENTO** y **BORDE** reciben cada uno su propio cuadro: salen de COLOR (el borde como el acento), y cada uno
se puede cambiar. COLOR otra vez restablece los cuatro.

## Elegir un color

1. Toca un cuadro de color: se abre el **SELECTOR DE COLOR**.
2. Elige el color: su saturación y su brillo en el cuadro, su tono en la franja de al lado, o en los deslizadores
   **brillo** y **sat.**, o escribe su `#RRGGBB`. Los colores de un elemento también tienen un deslizador **A**, su
   transparencia: opaco al principio, `#AARRGGBB` en cuanto deja de serlo, con el color mostrado sobre un tablero de
   ajedrez. Un dedo que cae en el cuadro se queda en el cuadro hasta que se levanta, uno que cae en la franja se queda en
   la franja: salirse de uno nunca mueve el otro.
   **TEXTO** totalmente transparente: el nombre no se muestra nunca, ni pulsado ni encendido. **BORDE** totalmente transparente: sin borde.
3. **RECIENTES** guarda los últimos colores que usaste: toca uno para volver a tomarlo.
4. Toca **USAR ESTE COLOR**.

**✕ volver al color predeterminado** le devuelve al elemento sus colores predeterminados.

## Copiar y pegar un color

Mantén presionado un cuadro de color:

- **COPIAR** pone su color en el portapapeles del teléfono, como `#RRGGBB`;
- **PEGAR** escribe el color que tiene el portapapeles, como si lo hubieras elegido. Solo aparece cuando el portapapeles
  tiene un color, y dice cuál.

Copia un color de un elemento y pégalo en otro: coinciden exactamente.
