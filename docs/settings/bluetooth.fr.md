---
sources:
  - easyOSC/Views/SettingsPage.Bluetooth.cs
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

# BLUETOOTH

![⚙️ BLUETOOTH](../images/fr/settings/bluetooth.webp){ .phone-shot }

Le Bluetooth fait du téléphone la **manette de jeu**, le **clavier** et la **souris** d'un ordinateur : l'onglet
[GAMEPAD](../layouts/edit.md#the-built-in-tabs) comme manette, les éléments [TOUCHES](../elements/keys.md) et
[CLAVIER](../elements/keyboard.md) qui tapent, le [X/Y PAD](../elements/xy-pad.md) comme trackpad. Il peut aussi
transporter de l'OSC.

Pas à pas : [Un clavier et une manette Bluetooth](../tutorials/bluetooth.md).

| Réglage | Ce qu'il fait |
| --- | --- |
| **CONNECTER EN BLUETOOTH** (la pastille ronde) | lance easyController, le côté Bluetooth du téléphone. La tuile dit *En attente d'un ordinateur…*, puis *CONNECTÉ*. |
| **GAMEPAD** | l'ordinateur voit une manette de jeu |
| **CLAVIER ET SOURIS** | l'ordinateur voit un clavier et une souris |
| **APPAIRAGE** | rend le téléphone visible : appairez-le depuis les réglages Bluetooth de l'ordinateur, sous le nom « easyController » |
| **SE CONNECTER À…** | une fois appairé : l'ordinateur auquel se connecter |
| **CLAVIER DE L'ORDINATEUR** | la disposition du clavier de l'ordinateur, pour que les boutons TOUCHES tapent les bons caractères |
| **CADENCE D'ENVOI** | à quelle fréquence un élément qui bouge est envoyé en Bluetooth. Le Wi-Fi n'est jamais limité. Baissez-la si CONFLATED ou DROPPED continuent de monter. |
| **Démarrer automatiquement à l'ouverture de l'app** | le Bluetooth activé dès le démarrage d'easyOSC |
| **Reste connecté en arrière-plan** | désormais en haut de ⚙️, à côté de VÉRIFIER LES CONNEXIONS (voir [⚙️ Réglages](index.md)) : garde l'OSC, le DMX, le NODE et le Bluetooth actifs quand l'app est réduite. Consomme de la batterie, et affiche une notification tant que c'est actif. |
| **OSC PAR BLUETOOTH** | l'OSC par [partage de connexion](../glossary.md#tethering) Bluetooth, en trois étapes : **1 - PARTAGE DE CONNEXION BLUETOOTH** sur le téléphone, **2 - SUR L'ORDINATEUR** rejoindre le réseau Bluetooth du téléphone, **3 - UTILISER L'ADRESSE BLUETOOTH** |
| **AVANCÉ : OSC SUR PORT SÉRIE** | pour les logiciels qui lisent l'OSC sur un port COM : **ORDINATEUR APPAIRÉ**. Utilisez la méthode ci-dessus sauf si vous en avez besoin. |

Si l'ordinateur connaît déjà ce téléphone, sous n'importe quel nom, retirez-le d'abord, puis appairez avec
« easyController ».
