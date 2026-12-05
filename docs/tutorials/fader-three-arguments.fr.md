---
sources:
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/arguments.txt
checked: 3725c96f
---

# ![](../images/fr/add/fader.png){ .add-icon } Un fader qui envoie trois arguments

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

Un fader, un message : un **entier de 0 à 360**, la même position en **float de 0 à 1**, et **TRUE** avec chaque message.

`/easyOSC/ANGLE 180 0.5 T`

## Étapes

1. Ouvrez **MON LAYOUT** et cliquez sur **EDIT**.
2. Cliquez sur **+ AJOUTER…**, puis sur [**FADER**](../elements/fader.md).

    ![](../images/fr/tutorials/fader-three-arguments-1.webp){ .phone-shot .below }
3. Double clic sur le fader pour ouvrir sa fenêtre.
4. **NOM** : tapez `ANGLE`. L'adresse devient `/easyOSC/ANGLE`.
5. **MIN** `0`, **MAX** `360`.

    ![](../images/fr/tutorials/fader-three-arguments-2.webp){ .phone-shot .below }
6. Dans **CE QUI SORT**, cliquez sur la **VALEUR** et choisissez **INTEGER · MIN - MAX** : le fader envoie de 0 à 360.
7. Cliquez sur **+ ARGUMENT**, puis sur **VALEUR** : une deuxième VALEUR vient après la première. Laissez-la sur **0 - 1 · NORMALISED**.
8. Cliquez sur **+ ARGUMENT**, puis sur **TRUE (T)**.

    ![](../images/fr/tutorials/fader-three-arguments-3.webp){ .phone-shot .below }
9. Cliquez sur **VALIDER**, puis sur **EDIT** pour quitter le mode édition.

Bougez le fader : au milieu il envoie `/easyOSC/ANGLE 180 0.5 T`, en haut `/easyOSC/ANGLE 360 1.0 T`.

![](../images/fr/tutorials/fader-three-arguments-4.webp){ .phone-shot .below }

Un argument fixe sur un fader part avec chaque message. Sur un bouton, il dit quand il part : voir
[Quand un message part](../osc/messages.md#when-a-message-goes).
