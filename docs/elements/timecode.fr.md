---
sources:
  - easyOSC/Controls/TimecodeView.cs
  - easyOSC/Lang/elements/timecode.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/en/add/timecode.png){ .add-icon } TIMECODE

<div class="element-top" markdown>
![The TIMECODE](../images/en/elements/timecode.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/timecode-osc.webp){ .window-part }](../images/en/elements/timecode-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/timecode-misc.webp){ .window-part }](../images/en/elements/timecode-misc.webp)
</div>

Une horloge en heures, minutes, secondes et images, à 24, 25 ou 30 images par seconde : la timeline d'un spectacle, la
position d'une vidéo. Elle compte d'après l'horloge du téléphone lui-même, elle ne dérive donc pas.

## En jouer

| Geste | Fait |
| --- | --- |
| un clic | la démarre ou la met en pause |
| un clic long | la ramène à sa valeur PAR DÉFAUT, avec **MAINTENIR POUR RESET** |
| un glissé de côté | avance ou recule vite, avec **GLISSER POUR AVANCER / RECULER** |

À partir de trois cases de grille de haut, elle montre aussi des boutons **PLAY / PAUSE** et [**RESET**](reset.md) ; les
gestes marchent toujours.

## Ce qu'elle envoie

À chaque image tant qu'elle tourne, les parties du temps que vous choisissez dans **CE QUI SORT** :

| Partie | Type OSC |
| --- | --- |
| **HORODATAGE**, `"01:23:45:12"` | string |
| **SECONDES TOTALES** | float |
| **HEURES**, **MINUTES**, **SECONDES**, **IMAGES** | integer |

Voir [Les messages OSC](../osc/messages.md#the-values-form).

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **CADENCE** | 24, 25 ou 30 images par seconde |
| **PAR DÉFAUT** | là où l'horloge démarre et où RESET la ramène. `1.2.3.4` vaut 1 h 2 min 3 s 4 images ; `1...` une heure, `1..` une minute, `1.` une seconde, `1` une image. |
| **GLISSER POUR AVANCER / RECULER** | les secondes d'avance ou de recul pour une case de grille glissée de côté. 0 désactive le geste. |
| **MAINTENIR POUR RESET** | un clic long sur l'horloge la ramène à sa valeur PAR DÉFAUT |
| **METTRE LES AUTRES TIMECODES EN PAUSE** | lancée, elle met en pause tous les autres timecodes en lecture, sur tous les onglets : ils gardent leur temps et ne repartent pas seuls |
| **Diffuser en timecode [Art-Net](../glossary.md#art-net)** | le temps part aussi en timecode Art-Net, à sa cadence |
| **Garder le signal Art-Net actif quand le timecode est en pause** | en pause, elle continue de dire son temps, pour qu'un récepteur ne le perde pas |
| **Envoyer en timecode [MIDI](../glossary.md#midi)** | le temps part aussi en timecode MIDI, par [easyOSCNode](../glossary.md#easyoscnode) |
| **Avance du timecode MIDI** | de combien d'images le timecode MIDI devance l'horloge |

## Capteurs

Associée à l'**HORLOGE DU TÉLÉPHONE**, elle montre l'heure du jour : PLAY et PAUSE démarrent et arrêtent alors l'envoi.
