---
sources:
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

# VERROUILLAGE

![⚙️ LOCK](../images/fr/settings/lock.webp){ .phone-shot }

Pour une **installation permanente** : verrouillé, easyOSC ne montre que les onglets que vous gardez, sans EDIT, jusqu'à
ce qu'un PIN le déverrouille.

Pas à pas : [Verrouiller l'app pour une installation](../tutorials/lock-installation.md).

| Réglage | Ce qu'il fait |
| --- | --- |
| **VERROUILLER CET APPAREIL…** | la fenêtre du verrouillage : les onglets qu'il garde, ⚙️ affiché ou non, ce qu'il envoie, l'écran, le PIN |
| **EXPORTER EN APK…** | easyOSC Client, l'app propre à un client avec les onglets que vous choisissez : verrouillée pour de bon (sans PIN), en plein écran, ⚙️ avec seulement ADRESSE IP et PORT |
| **EXPORTER L'INSTALLATION…** | les onglets, leurs [layouts](../layouts/edit.md) et logos, et les réglages, dans un seul fichier : ce à partir de quoi l'app verrouillée d'un client est construite |

## La fenêtre du verrouillage { #the-locks-window }

![La fenêtre du verrouillage](../images/fr/tutorials/lock-installation-1.webp){ .phone-shot }

| Réglage | Ce qu'il fait |
| --- | --- |
| **LES ONGLETS QU'IL GARDE** | un au moins ; ils restent dans leur ordre, avec leurs couleurs. Les autres quittent l'en-tête tant que c'est verrouillé. |
| **AFFICHER ⚙️** | Décoché : pas de ⚙️ du tout.<br>Coché : seulement ce que vous cochez (BLUETOOTH, CAPTEURS, RÉGLAGES DIVERS : chacun sa section entière). |
| **CE QU'IL ENVOIE** | OSC, DMX, Bluetooth, rester connecté, le NODE.<br>Cochés : activés au verrouillage et à chaque démarrage de l'app.<br>Décochés : coupés.<br>Le déverrouillage remet tout comme avant. |
| **CONNEXION BLUETOOTH AUTOMATIQUE** | le Bluetooth connecté dès le démarrage |
| **RESTER CONNECTÉ EN ARRIÈRE-PLAN** | *Reste connecté en arrière-plan* allumé tant que c'est verrouillé : l'app continue d'envoyer une fois réduite |
| **CONNEXION AUTOMATIQUE AU NODE** | le NODE allumé dès le démarrage, relié aux ordinateurs déjà appairés, et réessayé toutes les 15 s |
| **SUR L'ÉCRAN** · **Plein écran** | les layouts sur tout l'écran |
| **EASYOSC COMME APP D'ACCUEIL** | tant que c'est verrouillé, le téléphone démarre sur easyOSC et le bouton d'accueil y ramène |
| **ÉPINGLER L'APP** | tant que c'est verrouillé, Android épingle easyOSC : accueil et apps récentes ne font rien, aucune autre app ne s'ouvre. Cochez les deux pour un verrouillage complet. |
| **PIN**, **CONFIRMATION** | de 4 à 8 chiffres. Après 5 essais faux d'affilée, attendez 30 s. |

**Déverrouiller** : maintenez un onglet 3 s, **DÉVERROUILLER**, puis le PIN. Un PIN oublié : **PIN OUBLIÉ ?** donne un
**CODE DE L'APPAREIL** à envoyer au support d'easyOSC, qui renvoie un code de secours ; chacun ne sert qu'une fois. Sinon, le
seul retour possible est d'effacer les données d'easyOSC, ce qui supprime ses layouts : exportez-les d'abord.

!!! note "Dans l'édition de base"
    Verrouiller l'appareil demande easyOSC Pro.
