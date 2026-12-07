---
sources:
  - easyOSC/Lang/windows/sensors.txt
  - easyOSC/Services/SensorService.cs
checked: 3725c96f
translated: b20e4c0
---

# ![](../images/fr/sensors/icon-compass.png){ .add-icon } Associer un capteur à un élément (une boussole sur la roue)

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

Une [**ROUE**](../elements/wheel.md) tournée par le téléphone lui-même : elle pointe là où pointe le téléphone, dans le sens horaire depuis le nord magnétique, de 0 à 360°.

## Étapes

1. Ouvrez **MON LAYOUT** et cliquez sur **EDIT**.
2. Cliquez sur **+ AJOUTER…**, puis sur **ROUE**.
3. Double clic sur la roue pour ouvrir sa fenêtre.
4. **NOM** : tapez `HEADING`.
5. Dans **CAPTEURS**, cliquez sur **ASSOCIER À UN AXE DE CAPTEUR** et choisissez [**BOUSSOLE**](../sensors/compass.md).

    ![](../images/fr/tutorials/wheel-on-compass-1.webp){ .phone-shot .below }
6. Cliquez sur **VALIDER**, puis sur **EDIT** pour quitter le mode édition.

    ![](../images/fr/tutorials/wheel-on-compass-2.webp){ .phone-shot .below }

Tournez sur vous-même, le téléphone à plat : la roue suit, et envoie sa valeur à `/easyOSC/HEADING` en bougeant.

![](../images/fr/tutorials/wheel-on-compass-3.webp){ .phone-shot .below }

!!! tip "Une lecture stable"
    La boussole lit le champ magnétique terrestre : les enceintes et les structures en acier peuvent la fausser, et le
    nord magnétique est à quelques degrés, jusqu'à plus de 20°, du nord géographique selon l'endroit.

## L'activer et la désactiver

Sans interrupteur, le capteur est toujours actif. Pour le lancer et l'arrêter sur scène, au choix :

- cochez **AJOUTER UN INTERRUPTEUR DE CAPTEUR À CE CONTRÔLE** dans la fenêtre de la roue : un interrupteur apparaît sur la
  roue ;
- ou ajoutez un élément **CAPTEURS** à l'onglet : un seul interrupteur pour tous les capteurs de l'onglet.

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base pilotent les onglets intégrés (leurs GYROSCOPE et ACCÉLÉROMÈTRE). Un capteur sur
    n'importe quel élément à vous demande easyOSC Pro.

Ensuite : [l'envoyer en OSC et en DMX](osc-and-dmx.md).

## Tutoriel vidéo { #video-tutorial }

Tout le tutoriel sur le téléphone : chaque étape écrite en bas, un cercle ambre là où le doigt touche.

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../../videos/en/wheel-on-compass.mp4"></video>
