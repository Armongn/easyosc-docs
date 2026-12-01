---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-ultrasound-doppler.png){ .add-icon } DOPPLER ULTRASONS

![Its settings in the EDIT window](../images/en/sensors/ultrasound-doppler.webp){ .phone-shot }

*vitesse de la main*

Le haut-parleur joue un son continu que l'oreille n'entend pas, et le micro l'entend rebondir sur votre main : plus aigu quand la main s'approche, plus grave quand elle s'éloigne. Il mesure la main EN MOUVEMENT, pas sa position. Ça peut ne pas marcher sur tous les téléphones.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois DOPPLER ULTRASONS choisi :

| Réglage | Ce qu'il fait |
| --- | --- |
| **MÉTHODE** · VITESSE | la vitesse de la main : 50 % immobile, elle monte en s'approchant, descend en s'éloignant, VITESSE MAX aux extrémités ; retour à 50 % quand la main s'arrête |
| **MÉTHODE** · POSITION | la vitesse cumulée, depuis 50 % à l'activation : s'approcher la monte, s'éloigner la descend, PORTÉE aux extrémités. Elle dérive : RETOUR la ramène à 50 %. |
| **FRÉQUENCE** | le son émis. 19-20 kHz est inaudible pour la plupart des gens. Si le niveau du son reste vers -90 dB, ce téléphone le filtre : essayez plus bas, 18 kHz (certains l'entendront). |
| **VOLUME** | plus fort, un écho plus net sur la main. Commencez haut, puis baissez jusqu'à ce que les lectures se dégradent. |
| **SENSIBILITÉ** | le niveau d'écho le plus faible encore pris en compte. Rien ne bouge quand la main bouge : montez-la. Ça bouge sans main : baissez-la. |
| **GATE** | à quel point un mouvement doit ressortir du bruit de la salle. Ça bouge tout seul : montez-le. Ça rate les gestes lents : baissez-le. |
| **LISSAGE** | des lectures plus stables, un peu plus tard |
| **VITESSE MAX** | la vitesse de la main aux extrémités de l'élément : environ 30 cm/s pour des gestes lents, 100 pour des gestes rapides |
| **PORTÉE** | POSITION : la distance que parcourt la main de 50 % à une extrémité |
| **RETOUR** | POSITION : la part du chemin vers 50 % qu'il refait chaque seconde où la main est immobile. 0 % montre la dérive telle quelle. |

Le son joue au volume multimédia : à 0, rien ne sort et l'élément ne bouge pas.

En BETA.

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
