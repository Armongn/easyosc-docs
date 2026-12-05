---
sources:
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
checked: c8d15ec5
---

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/fr/icons/lock.png){ .add-icon } Verrouiller l'app pour une installation

Un téléphone ou une tablette laissés sur un mur ou un bureau : un musée, une salle de réunion, une boutique. Verrouillé,
il ne montre que les onglets que vous gardez, sans EDIT, jusqu'à ce qu'un PIN le déverrouille.

## Avant : le faire à vous { #before-make-it-yours }

Son [layout](../layouts/edit.md), avec son propre fond et ses propres éléments : voir [Votre propre image de fond](background-image.md) et
[MÉDIAS](../layouts/media.md).

## Le verrouiller { #lock-it }

1. Ouvrez ⚙️, puis la tuile **VERROUILLAGE**, puis

    ![LOCK THIS DEVICE…](../images/fr/tutorials/lock-installation-1.webp){ .phone-shot .below }
   **VERROUILLER CET APPAREIL…**.
2. **LES ONGLETS QU'IL GARDE** : cochez les onglets que voient les visiteurs.
3. **AFFICHER ⚙️** : décoché, plus aucun réglage.
4. **CE QU'IL ENVOIE** : cochez OSC, DMX, Bluetooth : activés au verrouillage, et à chaque démarrage de l'app.
5. **SUR L'ÉCRAN** : **Plein écran** ; **EASYOSC COMME APP D'ACCUEIL** et **ÉPINGLER L'APP** pour un verrouillage complet
   (les boutons accueil et apps récentes ne font rien).
6. **PIN** et **CONFIRMATION** : de 4 à 8 chiffres.

    ![The PIN](../images/fr/tutorials/lock-installation-2.webp){ .phone-shot .below }
7. Cliquez sur **VERROUILLER**.

## Le déverrouiller { #unlock-it }

Maintenez un onglet 3 s : **DÉVERROUILLER**, puis le PIN. Tout revient comme avant le verrouillage.

!!! warning "Gardez le PIN"
    Un PIN oublié : **PIN OUBLIÉ ?** donne un CODE DE L'APPAREIL pour le support d'easyOSC. Sinon, le seul retour possible
    est d'effacer les données d'easyOSC, ce qui supprime ses layouts : exportez-les d'abord.

Tous les réglages : ⚙️ [VERROUILLAGE](../settings/lock.md).
