---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# Capteurs

Les capteurs du téléphone lui-même peuvent faire bouger un élément : penchez le téléphone et un fader suit, pointez-le et
une roue tourne. Dans la [fenêtre EDIT](../layouts/edit-window.md) d'un élément, **CAPTEURS**, cliquez sur **ASSOCIER À UN AXE DE CAPTEUR** (un fader, un potard, une roue), **ASSOCIER AUX MOUVEMENTS DU TÉLÉPHONE**
(un pad, une [SPHERE](../elements/sphere.md)) ou **ASSOCIER À UN CAPTEUR** (un bouton, un [TIMECODE](../elements/timecode.md)), puis choisissez-en un. Un capteur que le téléphone n'a pas est grisé,
*absent de ce téléphone*.

| Capteur | Ce qu'il lit | Ce qu'il fait |
| --- | --- | --- |
| ![](../images/en/sensors/icon-accelerometer-x.png){ .add-icon } [**ACCÉLÉROMÈTRE X**](accelerometer-x.md) | roll, gauche / droite | Basculez le téléphone sur le côté (roll). |
| ![](../images/en/sensors/icon-accelerometer-y.png){ .add-icon } [**ACCÉLÉROMÈTRE Y**](accelerometer-y.md) | tilt, haut vers soi / vers l'avant | Penchez le haut du téléphone vers l'avant, puis revenez (tilt). |
| ![](../images/en/sensors/icon-accelerometer-z.png){ .add-icon } [**ACCÉLÉROMÈTRE Z**](accelerometer-z.md) | écran en haut / en bas | Posez le téléphone écran vers le haut, puis retournez-le. |
| ![](../images/en/sensors/icon-gyroscope-x.png){ .add-icon } [**GYROSCOPE X**](gyroscope-x.md) | vitesse de tilt | La VITESSE du gyroscope, pas un angle : il bouge pendant que vous inclinez le téléphone d'avant en arrière (tilt) et revient au milieu dès que vous vous arrêtez. |
| ![](../images/en/sensors/icon-gyroscope-y.png){ .add-icon } [**GYROSCOPE Y**](gyroscope-y.md) | vitesse de pan | La VITESSE du gyroscope : il bouge pendant que vous balayez le téléphone de gauche à droite (pan), puis revient au milieu. |
| ![](../images/en/sensors/icon-gyroscope-z.png){ .add-icon } [**GYROSCOPE Z**](gyroscope-z.md) | vitesse de roll | La VITESSE du gyroscope : il bouge pendant que vous tournez le téléphone comme un volant (roll), puis revient au milieu. |
| ![](../images/en/sensors/icon-heading.png){ .add-icon } [**CAP**](heading.md) | rotation depuis le point 0 | Le gyroscope : de combien le téléphone a tourné depuis le point 0. |
| ![](../images/en/sensors/icon-compass.png){ .add-icon } [**BOUSSOLE**](compass.md) | nord, 0-360° | Le magnétomètre : la direction du téléphone, dans le sens horaire depuis le nord magnétique. |
| ![](../images/en/sensors/icon-magnetic-field.png){ .add-icon } [**CHAMP MAGNÉTIQUE**](magnetic-field.md) | un aimant dans la main | L'intensité du champ mesurée par le magnétomètre : un petit aimant dans la main, plus il est proche plus ça monte, stable quand la main ne bouge pas. |
| ![](../images/en/sensors/icon-light.png){ .add-icon } [**LUMIÈRE**](light.md) | lux | Le capteur de lumière en façade, en lux, entre MIN et MAX. |
| ![](../images/en/sensors/icon-ultrasound-doppler.png){ .add-icon } [**DOPPLER ULTRASONS**](ultrasound-doppler.md) | vitesse de la main | Le haut-parleur joue un son continu que l'oreille n'entend pas, et le micro l'entend rebondir sur votre main : plus aigu quand la main s'approche, plus grave quand elle s'éloigne. |
| ![](../images/en/sensors/icon-sound.png){ .add-icon } [**SON**](sound.md) | une bande de fréquences, dB | Le micro écoute la salle. |
| ![](../images/en/sensors/icon-feed.png){ .add-icon } [**FEED**](feed.md) | lien vers un feed | Un élément [FEED](../elements/feed.md) de l'onglet le pilote, par sa PREMIÈRE VALEUR : le premier nombre qu'elle contient, sur le MIN - MAX propre à cet élément. |
| ![](../images/en/sensors/icon-lfo.png){ .add-icon } [**LFO**](lfo.md) | lien vers un LFO | Un élément [LFO](../elements/lfo.md) de l'onglet le pilote : ses temps, sur une courbe à lui, celle du LFO, copiée au moment du lien. |
| ![](../images/en/sensors/icon-tilt.png){ .add-icon } [**INCLINAISON**](tilt.md) | une bille qui roule sur l'écran | **2D** : pour les éléments en deux dimensions, le [X/Y PAD](../elements/xy-pad.md) et le [POLAR PAD](../elements/polar-pad.md).<br>L'accéléromètre, les deux axes : à plat, c'est centré, et l'inclinaison dit dans quel sens et jusqu'où le point roule. |
| ![](../images/en/sensors/icon-aim.png){ .add-icon } [**VISÉE**](aim.md) | pan et tilt | **2D** : pour les éléments en deux dimensions, le [X/Y PAD](../elements/xy-pad.md) et le [POLAR PAD](../elements/polar-pad.md).<br>Le gyroscope, les deux axes : visez à gauche et à droite (pan), inclinez vers le haut et le bas (tilt). |
| ![](../images/en/sensors/icon-rotation.png){ .add-icon } [**ROTATION**](rotation.md) | tilt · pan · roll | **3D** : pour les éléments en trois dimensions, la [SPHERE](../elements/sphere.md) et le [COLOUR](../elements/colour.md) (R, G, B).<br>L'accéléromètre et le gyroscope ensemble : les rotations du téléphone, tilt autour de X (rouge), pan autour de Y (vert), roll autour de Z (bleu) ; la bille tourne avec le téléphone. |
| ![](../images/en/sensors/icon-phone-clock.png){ .add-icon } [**HORLOGE DU TÉLÉPHONE**](phone-clock.md) | heure du jour | Pour le [TIMECODE](../elements/timecode.md) seul.<br>L'horloge du téléphone : l'heure du jour, dans le fuseau horaire du téléphone, à la CADENCE de l'horloge, décalée de l'OFFSET. |

Pour les lancer et les arrêter sur scène : un interrupteur **CAPTEUR ON / OFF** sur l'élément (**AJOUTER UN INTERRUPTEUR DE
CAPTEUR À CE CONTRÔLE**), ou un seul interrupteur pour tout l'onglet, l'élément [CAPTEURS](../elements/sensors.md).

Pas à pas : [Associer un capteur à un élément (une boussole sur la roue)](../tutorials/wheel-on-compass.md).

!!! note "Dans l'édition de base"
    Sur n'importe quel élément à vous : l'ACCÉLÉROMÈTRE (X, Y, Z et INCLINAISON), la BOUSSOLE, la VISÉE et la ROTATION. Les onglets intégrés ont
    aussi leur GYROSCOPE. Les autres capteurs, sur un élément à vous, demandent easyOSC Pro.
