---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1dff8c84
---

# Ajustar el feedback con APRENDER

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

Un toggle en el teléfono que se enciende cuando tu programa lo dice, con su dirección y su valor tomados del propio
programa.

## 1. El teléfono escucha

1. En [⚙️ OSC](../settings/osc.md#port-and-root-path), marca **PUERTO DE RECEPCIÓN** y anótalo (por ejemplo `9000`).
2. En tu programa, envía su OSC a la dirección del teléfono en ese puerto (la dirección del teléfono está en ⚙️
   **ACERCA DE**).

## 2. La dirección, con APRENDER

1. Pon un [TOGGLE](../elements/toggle.md) en tu layout y luego haz doble clic en él en EDIT.
2. En **OSC**, toca **APRENDER** junto a **FORZAR DIRECCIÓN**: **ESCUCHANDO…**.
3. En tu programa, activa lo que sigue el toggle: llega su mensaje. Toca su línea: la dirección es la del toggle.

    ![LEARN](../images/es/tutorials/set-feedback-1.webp){ .phone-shot .below }

## 3. El valor, con APRENDER

1. Marca **RECIBIR FEEDBACK OSC**.
2. Toca **APRENDER** junto a **VALOR QUE LO ENCIENDE**, actívalo otra vez en tu programa, toca su línea: su primer
   argumento enciende el toggle, cualquier otro lo apaga.
3. **ACTUALIZAR**.

## 4. Verificarlo

Actívalo y desactívalo en tu programa: el toggle lo sigue, y no reenvía nada. Más sobre lo que regresa:
[El feedback en un toggle y un fader](feedback.md).
