---
sources:
  - easyOSC/Controls/SphereView.cs
  - easyOSC/Lang/elements/sphere.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/fr/add/sphere.png){ .add-icon } SPHERE

<div class="element-top" markdown>
![The SPHERE](../images/fr/elements/sphere.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/sphere-osc.webp){ .window-part }](../images/fr/elements/sphere-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/sphere-misc.webp){ .window-part }](../images/fr/elements/sphere-misc.webp)
</div>

Une boule que vous tournez en 3D : l'orientation d'un objet dans un programme 3D, une lyre, une caméra.

## En jouer

| Geste | Fait |
| --- | --- |
| un doigt | fait rouler la boule, comme une boule roule sous votre main |
| deux doigts | la font pivoter autour de l'axe de l'écran |
| un lancer | avec **ROTATION LIBRE**, elle continue de tourner et ralentit jusqu'à l'arrêt |
| un double clic | la ramène en douceur à sa valeur PAR DÉFAUT, avec **DOUBLE CLIC POUR REMETTRE LA POSITION** |

## Ce qu'elle envoie

Deux façons, réglées dans sa fenêtre :

| Mode | Envoie |
| --- | --- |
| **3D** | les trois rotations autour de X, Y et Z, dans son **ORDRE DE ROTATION** : -180° à 180° envoyé de 0 à 1 par défaut |
| **4D** | le quaternion W, X, Y, Z : la rotation entière, sans gimbal lock. Ce que lisent les logiciels 3D. Brut, de -1 à 1, par défaut. |

Toutes les valeurs partent dans un seul message par défaut ; leurs formes sont sur [Les messages OSC](../osc/messages.md#the-values-form).

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **PAR DÉFAUT** | là où elle démarre, et où [RESET](reset.md) et un double clic la ramènent : faites rouler la sphère, ou saisissez ses rotations |
| **VERROUILLER UN AXE** | un axe verrouillé ne tourne pas sous le doigt. Un capteur peut toujours le faire tourner. |
| **ROTATION LIBRE** | la boule tourne sous le doigt comme un trackball et continue de tourner quand on la lance. Les anneaux restent dessinés, comme repères. |
| **DOUBLE CLIC POUR REMETTRE LA POSITION** | un double clic la ramène en douceur à sa valeur PAR DÉFAUT |
| **RESET · AUCUNE ROTATION** | sa valeur PAR DÉFAUT remise à aucune rotation |

## DMX et capteurs

| | |
| --- | --- |
| **DMX** | 3D : trois canaux, une rotation chacun, dans l'**ORDRE** réglé. 4D : quatre canaux, les parties du quaternion lues de 0 à 255, W X Y Z ou X Y Z W comme l'attend le logiciel qui reçoit. Voir [⚙️ DMX](../settings/dmx.md). |
| **CAPTEURS** | [**ROTATION**](../sensors/rotation.md) la fait tourner avec le téléphone : les doigts la laissent alors tranquille. Sa bande de nom est son interrupteur CAPTEUR ON / OFF. |
