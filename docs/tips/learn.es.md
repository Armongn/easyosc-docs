---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
---

# Tomar una dirección de tu programa (APRENDER)

!!! tip "Consejo"
    Un gesto o un atajo que vale la pena conocer. Todo está en la [documentación](../index.md).

En lugar de escribir una dirección, deja que tu programa la envíe.

1. En [⚙️ OSC](../settings/osc.md#port-and-root-path), marca **PUERTO DE RECEPCIÓN**: el puerto al que envía tu
   programa.
2. Haz doble clic en el elemento en EDIT: en su ventana, **OSC**, toca **APRENDER** junto a **FORZAR DIRECCIÓN**. La
   ventana dice **ESCUCHANDO…**.
3. Mueve el control en tu programa: cada mensaje que llega se lista, una línea por dirección.
4. Toca la línea: su dirección va a **FORZAR DIRECCIÓN**. **CANCELAR** no toma nada.

Lo que envía también se ajusta según la línea, al instante en la ventana (su **CANCELAR** lo deshace todo), y **RECIBIR FEEDBACK
OSC** se activa:

- un **FADER**, un **KNOB**, un **XY PAD**: cada número se vuelve su VALOR (los dos primeros de un XY PAD su X y su Y), INTEGER o
  FLOAT como llegó, MIN y MAX el menor y el mayor recibidos;
- un **TRIGGER**: los argumentos recibidos, enviados al presionarlo;
- un **TOGGLE**: su primer argumento su VALOR, el recibido en ON y el otro en OFF;
- los demás (un ENCODER, un COLOR...): solo la dirección.

El mismo **APRENDER** está junto a **VALOR QUE LO ENCIENDE** ([RECIBIR FEEDBACK OSC](../tutorials/set-feedback.md)): la
línea que tocas da su valor, su primer argumento.
