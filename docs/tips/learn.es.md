---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1dff8c84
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

El mismo **APRENDER** está junto a **VALOR QUE LO ENCIENDE** ([RECIBIR FEEDBACK OSC](../tutorials/set-feedback.md)): la
línea que tocas da su valor, su primer argumento.
