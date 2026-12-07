---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
---

# Prendre une adresse de votre logiciel (LEARN)

!!! tip "Astuce"
    Un geste ou un raccourci bon à connaître. Le tout est dans la [documentation](../index.md).

Plutôt que de taper une adresse, laissez votre logiciel l'envoyer.

1. Dans [⚙️ OSC](../settings/osc.md#port-and-root-path), cochez **PORT DE RÉCEPTION** : le port auquel votre logiciel envoie.
2. Double cliquez l'élément en EDIT : dans sa fenêtre, **OSC**, cliquez **LEARN** à côté de **FORCER L'ADRESSE**. La fenêtre dit
   **ÉCOUTE…**.
3. Bougez le contrôle dans votre logiciel : chaque message reçu s'affiche, une ligne par adresse.
4. Cliquez la ligne : son adresse va dans **FORCER L'ADRESSE**. **ANNULER** ne prend rien.

Ce qu'il envoie est réglé d'après la ligne aussi, tout de suite dans la fenêtre (son **ANNULER** défait tout), et **RECEVOIR LE
RETOUR OSC** est coché :

- un **FADER**, un **KNOB**, un **XY PAD** : chaque nombre devient sa VALEUR (les deux premiers d'un XY PAD son X et son Y), INTEGER
  ou FLOAT comme reçu, MIN et MAX le plus petit et le plus grand reçus ;
- un **TRIGGER** : les arguments reçus, envoyés à l'appui ;
- un **TOGGLE** : son premier argument sa VALEUR, celle reçue à ON et l'autre à OFF ;
- les autres (un ENCODER, une COULEUR...) : l'adresse seule.

Le même **LEARN** est à côté de **VALEUR QUI L'ALLUME** ([RECEVOIR LE RETOUR OSC](../tutorials/set-feedback.md)) : la ligne
cliquée donne sa valeur, son premier argument.
