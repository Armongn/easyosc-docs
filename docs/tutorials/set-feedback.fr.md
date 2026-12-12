---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1dff8c84
---

# Régler le retour avec LEARN

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

Un toggle sur le téléphone qui s'allume quand votre logiciel le dit, son adresse et sa valeur prises du logiciel lui-même.

## 1. Le téléphone écoute

1. Dans [⚙️ OSC](../settings/osc.md#port-and-root-path), cochez **PORT DE RÉCEPTION** et notez-le (par exemple `9000`).
2. Dans votre logiciel, envoyez son OSC à l'adresse du téléphone sur ce port (l'adresse du téléphone est sur ⚙️ **À PROPOS**).

## 2. L'adresse, par LEARN

1. Posez un [TOGGLE](../elements/toggle.md) sur votre layout, puis double cliquez-le en EDIT.
2. Dans **OSC**, cliquez **LEARN** à côté de **FORCER L'ADRESSE** : **ÉCOUTE…**.
3. Dans votre logiciel, activez ce que le toggle suit : son message arrive. Cliquez sa ligne : l'adresse est celle du toggle.

    ![LEARN](../images/fr/tutorials/set-feedback-1.webp){ .phone-shot .below }

## 3. La valeur, par LEARN

1. Cochez **RECEVOIR LE RETOUR OSC**.
2. Cliquez **LEARN** à côté de **VALEUR QUI L'ALLUME**, réactivez-le dans votre logiciel, cliquez sa ligne : son premier
   argument allume le toggle, tout autre l'éteint.
3. **VALIDER**.

## 4. Vérifiez

Activez et désactivez-le dans votre logiciel : le toggle suit, et ne renvoie rien. Plus sur ce qui revient :
[Le retour sur un toggle et un fader](feedback.md).
