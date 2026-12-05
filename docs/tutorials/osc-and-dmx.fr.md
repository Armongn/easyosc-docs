---
sources:
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: 3725c96f
---

# ![](../images/fr/icons/osc.png){ .add-icon } Le même signal en OSC et en DMX

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

Chaque élément peut envoyer de l'OSC et du DMX à la fois : l'OSC à votre programme, le DMX ([Art-Net](../glossary.md#art-net) ou [sACN](../glossary.md#sacn)) aux lumières. Ici,
la [roue boussole](wheel-on-compass.md) fait aussi bouger le pan d'une lumière.

## Activer le DMX

1. Ouvrez ⚙️ et la tuile **DMX**.

    ![](../images/fr/tutorials/osc-and-dmx-1.webp){ .phone-shot .below }
2. Choisissez **Art-Net** ou **sACN**.
3. Art-Net : tapez l'adresse du node, ou `255.255.255.255` pour atteindre tous les nodes du réseau. sACN : laissez l'adresse
   vide pour envoyer à l'adresse [multicast](../glossary.md#multicast) de l'[univers](../glossary.md#universe).
4. Activez **ENVOYER LE DMX**.

L'OSC continue comme avant : voir [Envoyer de l'OSC à un programme](../getting-started/connect.md).

## Patcher la roue

1. Sur **MON LAYOUT**, cliquez sur **EDIT**, puis double clic sur la roue.
2. Dans **DMX**, tapez le **CANAL** : de 1 à 512, le canal de pan de la lumière.

    ![](../images/fr/tutorials/osc-and-dmx-2.webp){ .phone-shot .below }
3. **UNIVERS** : laissez-le vide pour utiliser celui de [⚙️ DMX](../settings/dmx.md).
4. Cochez **16 BITS** pour un mouvement plus fin : il prend ce canal et le suivant.
5. Cliquez sur **VALIDER**, puis sur **EDIT**.

Tournez sur vous-même avec le téléphone : la roue envoie `/easyOSC/HEADING` en OSC et son niveau DMX sur son canal, ensemble.

!!! tip "Un canal, un élément"
    Quand deux éléments partagent un canal, la fenêtre le dit : celui qui envoie en dernier l'emporte.
