---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1dff8c84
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

Le même **LEARN** est à côté de **VALEUR QUI L'ALLUME** ([RECEVOIR LE RETOUR OSC](../tutorials/set-feedback.md)) : la ligne
cliquée donne sa valeur, son premier argument.
