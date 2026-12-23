---
sources:
  - easyOSC/Views/LockChoicesView.cs
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
  - easyOSC/Lang/windows/settings.txt
checked: 7158d788
---

# VERROUILLAGE

![⚙️ LOCK](../images/fr/settings/lock.webp){ .phone-shot }

Pour une **installation permanente** : verrouillé, easyOSC ne montre que les onglets que vous gardez, sans EDIT, jusqu'à
ce qu'un PIN le déverrouille.

Pas à pas : [Verrouiller l'app pour une installation](../tutorials/lock-installation.md).

La tuile s'ouvre sur tout ce que le verrouillage garde ; **VERROUILLER**, en bas, verrouille. **‹ RETOUR** quitte sans verrouiller, vos choix gardés pour la prochaine fois.

## Ce qu'il garde { #the-locks-window }

En haut, un avertissement : **TOUJOURS, PENDANT LE VERROUILLAGE** : pas d'EDIT, pas de menu d'onglet, pas de + AJOUTER ; plein écran.

Dessous, un groupe sur un fond à lui. En haut **ONGLETS** ou **PRÉSENTATION**, une icône chacun : le choix ne change que
ce que le groupe contient.

- **ONGLETS** : **LES ONGLETS QU'IL GARDE**, un au moins ; ils restent dans leur ordre, avec leurs couleurs, et les autres
  quittent l'en-tête tant que c'est verrouillé. Puis **AFFICHER ⚙️** : décoché, pas de ⚙️ du tout ; coché, seulement ce que
  vous cochez (BLUETOOTH, CAPTEURS, RÉGLAGES DIVERS : chacun sa section entière).
- **PRÉSENTATION** : vos layouts sans aucun onglet, de l'un à l'autre par des boutons [NAVIGATION](../elements/navigation.md)
  ([plus bas](#presentation)).

Après le groupe, pour les deux :

| Réglage | Ce qu'il fait |
| --- | --- |
| **CE QU'IL ENVOIE** | OSC, DMX, Bluetooth, rester connecté, le NODE.<br>Cochés : activés au verrouillage et à chaque démarrage de l'app.<br>Décochés : coupés.<br>Le déverrouillage remet tout comme avant. |
| **CONNEXION BLUETOOTH AUTOMATIQUE** | le Bluetooth connecté dès le démarrage |
| **RESTER CONNECTÉ EN ARRIÈRE-PLAN** | *Reste connecté en arrière-plan* allumé tant que c'est verrouillé : l'app continue d'envoyer une fois réduite |
| **CONNEXION AUTOMATIQUE AU NODE** | le NODE allumé dès le démarrage, relié aux ordinateurs déjà appairés, et réessayé toutes les 15 s |
| **AU DÉMARRAGE DU TÉLÉPHONE** · **EASYOSC COMME APP D'ACCUEIL** | tant que c'est verrouillé, le téléphone démarre sur easyOSC et le bouton d'accueil y ramène |
| **SUR L'ÉCRAN** · **ÉPINGLER L'APP** | tant que c'est verrouillé, Android épingle easyOSC : accueil et apps récentes ne font rien, aucune autre app ne s'ouvre. Cochez les deux pour un verrouillage complet. |
| **PIN**, **CONFIRMATION** | de 4 à 8 chiffres. Après 5 essais faux d'affilée, attendez 30 s. |

## PRÉSENTATION { #presentation }

Sans onglets : easyOSC s'ouvre toujours sur HOME, et vos boutons NAVIGATION mènent d'un layout à l'autre.

| Réglage | Ce qu'il fait |
| --- | --- |
| **HOME** | le layout sur lequel easyOSC s'ouvre, toujours |
| **REVENIR À HOME TOUT SEUL** | si personne ne touche l'écran pendant tant de min et de s ; **bouger le téléphone compte aussi** : pour les layouts joués avec les capteurs |
| **LES LAYOUTS DE LA PRÉSENTATION** | HOME d'abord, en vert, puis ceux que ses boutons NAVIGATION atteignent, chacun avec ses boutons comptés et une case : cochée, gardé. **+ UN AUTRE LAYOUT** en ajoute un. |

VERROUILLER refuse un layout que personne ne pourrait quitter (aucun bouton NAVIGATION au-dessus) ou auquel rien ne mène, et
le nomme : **AJOUTER LES BOUTONS MANQUANTS** les met dans une case libre. Un layout sans case libre est nommé, jamais
changé. Un bouton qui ne mène nulle part est nommé aussi : allumez **VERROUILLER QUAND MÊME**, puis VERROUILLER.

**Déverrouiller** : maintenez un onglet (en PRÉSENTATION, un bouton NAVIGATION) 3 s, **DÉVERROUILLER**, puis le PIN. Un PIN oublié : **PIN OUBLIÉ ?** donne un
**CODE DE L'APPAREIL** à envoyer au support d'easyOSC, qui renvoie un code de secours ; chacun ne sert qu'une fois. Sinon, le
seul retour possible est d'effacer les données d'easyOSC, ce qui supprime ses layouts : exportez-les d'abord.

!!! note "Dans l'édition de base"
    Verrouiller l'appareil demande easyOSC Pro : la tuile montre **VERROUILLER CET APPAREIL…**, grisé.
