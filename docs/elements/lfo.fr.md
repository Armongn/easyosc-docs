---
sources:
  - easyOSC/Controls/BpmSectionView.cs
  - easyOSC/Views/CurveEditorPage.cs
  - easyOSC/Lang/elements/bpm.txt
  - easyOSC/Lang/windows/curve.txt
checked: c8d15ec5
---

# ![](../images/fr/add/lfo.png){ .add-icon } LFO

<div class="element-top" markdown>
![The LFO](../images/fr/elements/lfo.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/lfo-osc.webp){ .window-part }](../images/fr/elements/lfo-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/lfo-misc.webp){ .window-part }](../images/fr/elements/lfo-misc.webp)
</div>

Un bouton qui tient un tempo et envoie une courbe à chaque temps : une pulsation, un chenillard, la respiration lente d'une
lumière, en rythme avec la musique.

## En jouer

Cliquez dessus pour lancer les temps, cliquez à nouveau pour les arrêter, selon **TOURNE**. Avec **EXPOSER LE TAP TEMPO**,
sa moitié basse est un TAP TEMPO : tapez en rythme, et dès le second appui la cadence suit. Deux secondes sans appui lancent
un nouveau compte.

## Ce qu'il envoie

Sa courbe, temps après temps, de MIN à MAX : voir [Les messages OSC](../osc/messages.md#the-values-form). Un argument fixe
ajouté avec **+ ARGUMENT** dit quand il part : **MIN**, **MAX** ou **TOUJOURS**. MIN et MAX partent chaque fois que la
courbe les atteint.

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **CADENCE** | le tempo, en BPM (de 1 à 6000) ou en durée d'un temps en ms (de 60 000 à 10) : chaque case fait bouger l'autre |
| **TAP TEMPO** | tapez en rythme : dès le second appui, le BPM suit vos appuis |
| **MODE** · **TOURNE** | **TOGGLE** : un clic le bascule, il tourne **TANT QUE ON** ou **TANT QUE OFF** ;<br>**APPUI / RELÂCHEMENT** : il tourne **TANT QU'APPUYÉ**, ou **TANT QUE RELÂCHÉ**. Le premier temps est le clic ou l'appui. |
| **COURBE** · **ÉDITER** | la forme d'un temps : voir plus bas. **OFFSET** déplace l'endroit où le temps y commence. |
| **LIVE** | la courbe telle qu'elle sort pendant qu'il tourne, dessinée sur un temps |
| **PAR DÉFAUT** | allumé ou éteint au repos, et là où [RESET](reset.md) le ramène |
| **EXPOSER LE TAP TEMPO** | la moitié basse du bouton est un TAP TEMPO. Désactivé : tout le bouton lance et arrête les temps. |
| **VIBRER À CHAQUE TEMPS** | une vibration de 30 ms à chaque temps tant qu'il tourne |

## La courbe

![EDIT · CURVE](../images/fr/elements/lfo-curve.webp){ .phone-shot }

**COURBE › ÉDITER** ouvre la forme d'un temps : une ligne droite, un S tout en douceur, éteint puis allumé, montée puis
descente, une vague, des hauteurs au hasard... Chaque forme a ses propres **VALEURS** (POINT MILIEU, DENSITÉ, LISSE, PAS...).
**RÉPÉTITION** reprend chaque cycle depuis son début ; **MIRROR REPEAT** joue un cycle sur deux à l'envers ; **CLAMP** joue
un seul cycle, puis reste figé.

## DMX

Un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : la courbe comme niveau. Voir [⚙️ DMX](../settings/dmx.md).
