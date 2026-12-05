---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Models/OscIn.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
---

# ![](../images/fr/add/receiver.png){ .add-icon } Le retour sur un toggle et un fader

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

Votre programme bouge un fader ou allume un bouton : le téléphone le suit. Ici un FADER et un TOGGLE suivent ce que votre
programme renvoie.

## 1. Le téléphone écoute { #1-the-phone-listens }

1. Ouvrez ⚙️ et la tuile **OSC**, réglée comme dans

    ![](../images/fr/tutorials/feedback-1.webp){ .phone-shot .below }
   [Envoyer de l'OSC à une machine distante](send-osc.md).
2. Cochez **PORT DE RÉCEPTION** : le téléphone écoute sur ce port, `9000` par défaut.
3. Activez **ENVOYER L'OSC** : le téléphone écoute tant qu'il envoie.

## 2. Le fader suit { #2-the-fader-follows }

1. Sur **MON LAYOUT**, cliquez sur **EDIT**, puis **+ AJOUTER…** et **FADER**.
2. Double clic dessus. Dans **RÉGLAGES DIVERS**, cochez

    ![](../images/fr/tutorials/feedback-2.webp){ .phone-shot .below }
   **RECEVOIR LE RETOUR OSC**.
3. Cliquez sur **VALIDER**.

## 3. Le toggle suit { #3-the-toggle-follows }

1. Ajoutez un **TOGGLE** de la même façon.
2. Dans ses **RÉGLAGES DIVERS**, cochez **RECEVOIR LE RETOUR

    ![](../images/fr/tutorials/feedback-3.webp){ .phone-shot .below }
   OSC**.
3. Cliquez sur **VALIDER**, puis sur **EDIT**.

## 4. Dans votre programme { #4-in-your-program }

1. Envoyez son OSC à l'adresse du téléphone, sur la tuile ⚙️ **À PROPOS**, et au PORT DE RÉCEPTION (`9000`).
2. Envoyez aux adresses où easyOSC envoie : `/easyOSC/FADER` et `/easyOSC/TOGGLE`. Le **CE QUI SORT** de chaque élément,
   dans son OSC, donne la sienne.
3. Envoyez les valeurs comme chaque élément les envoie :

| Élément | Ce qui le bouge |
| --- | --- |
| FADER | un float de `0.0` à `1.0` par défaut ; avec une forme à lui (`INTEGER · MIN - MAX`...), les nombres qu'il envoie |
| TOGGLE | ce qu'il envoie à ON et à OFF, `1.0` et `0.0` par défaut : ON l'allume, OFF l'éteint |

Bougez le fader dans votre programme : celui du téléphone suit. Ce qui revient n'est jamais renvoyé.

## 5. Plus de ce qui revient { #5-more-from-what-comes-back }

Sous **RECEVOIR LE RETOUR OSC**, ses propres lignes, chacune avec sa flèche :

| Élément | Ligne | Ce qu'elle fait |
| --- | --- | --- |
| FADER | **LISSER LE RETOUR** | il glisse vers chaque valeur reçue : plus fluide avec un émetteur lent, un peu plus tard à l'écran |
| TOGGLE | **VALEUR QUI L'ALLUME** | cette valeur l'allume, toute autre l'éteint. Cocher RECEVOIR LE RETOUR OSC la remplit avec ce que le toggle envoie à ON (son numéro dans une grille) ; changez-la à votre guise. Vide : ON et OFF tels qu'il les envoie |
| TOGGLE | son carré | la couleur qu'il prend sur cette valeur. Aucune : sa couleur ON |
| TOGGLE | **AFFICHER LE TEXTE REÇU** | le dernier texte reçu, en petit sous son nom. Un nombre seul ne s'affiche pas |

Un [TRIGGER](../elements/trigger.md) a les trois mêmes lignes que le toggle : sans VALEUR QUI L'ALLUME, il clignote à chaque
message.

Ce qui revient pendant que vous tenez un bouton, et juste après l'avoir lâché, s'applique une fois lâché : votre
programme a le dernier mot.

!!! tip "Le retour activé dans le programme"
    Certains programmes n'envoient leur retour que s'il est activé dans leurs réglages, et vers un port à eux : réglez
    ce port sur le PORT DE RÉCEPTION du téléphone. L'adresse doit être exactement la même, majuscules comprises.

!!! tip "L'adresse du téléphone peut changer"
    D'un jour à l'autre, le routeur peut donner une autre adresse au téléphone. Donnez-lui une adresse fixe dans les
    réglages du routeur, ou regardez ⚙️ **À PROPOS** avant le show.
