---
sources:
  - easyOSC/Controls/IrRemoteView.cs
  - easyOSC/Views/EditControlPopup.InfraRed.cs
  - easyOSC/Lang/elements/infrared.txt
checked: c8d15ec5
---

# ![](../images/en/add/infrared.png){ .add-icon } INFRAROUGE

<div class="element-top" markdown>
![The INFRARED](../images/en/elements/infrared.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/infrared-osc.webp){ .window-part }](../images/en/elements/infrared-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/infrared-misc.webp){ .window-part }](../images/en/elements/infrared-misc.webp)
</div>

Une télécommande de télévision, par l'émetteur infrarouge du téléphone lui-même : les écrans d'un lieu, sans leurs
télécommandes. Son nom par défaut est **INFRAROUGE** ; le nom n'est que son étiquette. En BETA.

Seulement sur un téléphone qui a un **émetteur infrarouge** : + AJOUTER ne le propose que là.

## En jouer

Ses touches sont celles d'une télécommande : alimentation, entrée, pavé numérique, flèches et OK, volume, chaînes,
sources, lecture. VOL, CH et une flèche se répètent tant qu'on les tient.

**ESSAYER TOUTES LES MARQUES**, pour une télévision dont vous ne connaissez pas la marque : un clic court envoie le code de
chaque marque, l'une après l'autre. Maintenu, il essaie une marque par seconde et affiche son nom : lâchez quand la TV
réagit.

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **MARQUE DE TV** | la marque de la télévision. Chacune dit si ses codes ont été testés : ceux de Hisense l'ont été, sur une 65A7HQTUK. |
| **TOUCHE MAINTENUE RÉPÉTÉE TOUTES LES** | les millisecondes entre deux répétitions tant que VOL, CH ou une flèche est tenu. 110 : la cadence NEC, comme la télécommande de la TV. 80 est le minimum. |
| **BLOCS** | les parties de la télécommande affichées : Entrée / Alimentation, Pavé numérique, Navigation, Volume / Chaînes, Sources, Lecture |

Une touche pour laquelle la marque n'a pas de code est dessinée en grisé plutôt qu'omise : la télécommande garde sa forme.

Si rien ne se passe : *Ce téléphone n'a pas d'émetteur infrarouge*, ou *Ce téléphone refuse l'infrarouge aux autres
apps*, dit l'élément.
