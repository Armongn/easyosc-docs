---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-sound.png){ .add-icon } SON

![Its settings in the EDIT window](../images/en/sensors/sound.webp){ .phone-shot }

*une bande de fréquences, dB*

Le micro écoute la salle. **FILTRE** garde une partie du son, **LECTURE** indique ce qu'on y mesure, et c'est ce qui fait bouger l'élément. Rien n'est enregistré ; il n'écoute que quand l'app est à l'écran.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**, ou un [TRIGGER](../elements/trigger.md) ou un [TOGGLE](../elements/toggle.md).

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois SON choisi :

| Réglage | Ce qu'il fait |
| --- | --- |
| **SPECTRE** | le son, en direct : faites glisser les lignes pour régler la bande |
| **FILTRE** | LOW-PASS (tout ce qui est sous CUTOFF), HIGH-PASS (tout ce qui est au-dessus), BELL (centré entre DE et À), NOTCH (tout sauf la bande entre DE et À : la musique sans la voix, par exemple), BAND (entre DE et À, des bords nets) |
| **BANDE DE FRÉQUENCES** · DE, À | la bande que le filtre garde |
| **LECTURE** · NIVEAU | le point le plus fort du son filtré, en dB |
| **LECTURE** · MOYENNE | l'énergie globale du son filtré, en dB : plus stable que NIVEAU |
| **LECTURE** · HIT | une montée soudaine au-dessus du SEUIL, une grosse caisse, un clap : l'élément saute à 100 % et redescend avec LISSAGE DESCENTE. Un TRIGGER est appuyé à chaque coup, un TOGGLE bascule. |
| **LECTURE** · PITCH | où se situe la fréquence la plus forte entre les bords de la bande : 0 % au bas, 100 % au haut |
| **SEUIL** | en dessous, l'élément reste à 0 % : le bruit de la salle est ignoré |
| **PLAFOND** | le niveau qui donne 100 % |
| **LISSAGE MONTÉE**, **LISSAGE DESCENTE** | la lenteur de la montée et de la redescente. 0 % : aussitôt ; 30 % en descente tient une grosse caisse un instant. |
| **HOLD-OFF** | sur un bouton : après chaque changement, le son est ignoré pendant ce temps, pour qu'un niveau qui oscille au SEUIL ne le fasse pas clignoter |

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
