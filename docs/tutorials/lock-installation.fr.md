---
sources:
  - easyOSC/Views/LockChoicesView.cs
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
checked: 7158d788
---

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/en/icons/lock.png){ .add-icon } Verrouiller l'app pour une installation

Un téléphone ou une tablette laissés sur un mur ou un bureau : un musée, une salle de réunion, une boutique. Verrouillé,
il ne montre que les onglets que vous gardez, ou une PRÉSENTATION sans onglets, en plein écran, sans EDIT, jusqu'à ce qu'un PIN le déverrouille.

## Avant : le faire à vous { #before-make-it-yours }

Son [layout](../layouts/edit.md), avec son propre fond et ses propres éléments : voir [Votre propre image de fond](background-image.md) et
[MÉDIAS](../layouts/media.md).

## Le verrouiller { #lock-it }

1. Ouvrez ⚙️, puis la tuile **VERROUILLAGE**.

    ![Les choix de la tuile VERROUILLAGE](../images/fr/tutorials/lock-installation-1.webp){ .phone-shot .below }
2. En haut du groupe, **ONGLETS**, puis **LES ONGLETS QU'IL GARDE** : cochez les onglets que voient les visiteurs. Ou **PRÉSENTATION** : sans
   onglets, easyOSC s'ouvre sur son layout **HOME** et vos boutons [NAVIGATION](../elements/navigation.md) mènent d'un
   layout à l'autre ([PRÉSENTATION](../settings/lock.md#presentation)).
3. Avec ONGLETS, **AFFICHER ⚙️** : décoché, plus aucun réglage (une PRÉSENTATION n'en montre jamais).
4. **CE QU'IL ENVOIE** : cochez OSC, DMX, Bluetooth : activés au verrouillage, et à chaque démarrage de l'app.
5. **EASYOSC COMME APP D'ACCUEIL** et **ÉPINGLER L'APP** pour un verrouillage complet (les boutons accueil et apps
   récentes ne font rien).
6. **PIN** et **CONFIRMATION** : de 4 à 8 chiffres.

    ![The PIN](../images/fr/tutorials/lock-installation-2.webp){ .phone-shot .below }
7. Cliquez sur **VERROUILLER**, en bas.

## Le déverrouiller { #unlock-it }

Maintenez un onglet (dans une PRÉSENTATION, un bouton NAVIGATION) 3 s : **DÉVERROUILLER**, puis le PIN. Tout revient comme avant le verrouillage.

!!! warning "Gardez le PIN"
    Un PIN oublié : **PIN OUBLIÉ ?** donne un CODE DE L'APPAREIL pour le support d'easyOSC. Sinon, le seul retour possible
    est d'effacer les données d'easyOSC, ce qui supprime ses layouts : exportez-les d'abord.

Tous les réglages : ⚙️ [VERROUILLAGE](../settings/lock.md).
