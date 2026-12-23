---
sources:
  - easyOSC/Controls/IrRemoteView.cs
  - easyOSC/Views/EditControlPopup.InfraRed.cs
  - easyOSC/Lang/elements/infrared.txt
checked: 87affaa8
---

# ![](../images/en/add/infrared.png){ .add-icon } INFRAROUGE

<div class="element-top" markdown>
![The INFRARED](../images/fr/elements/infrared.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/infrared-misc.webp){ .window-part }](../images/fr/elements/infrared-misc.webp)
</div>

Une télécommande de télévision ou de projecteur, par l'émetteur infrarouge du téléphone lui-même ou en Bluetooth : les écrans et les
projecteurs d'un lieu, sans leurs télécommandes. Son nom par défaut est **INFRAROUGE** ; le nom n'est que son étiquette.

Un téléphone sans **émetteur infrarouge** la démarre en **BLUETOOTH**.

## En jouer

Ses touches sont celles d'une télécommande : alimentation, entrée, pavé numérique, flèches et OK, volume, chaînes,
sources, lecture. VOL, CH et une flèche se répètent tant qu'on les tient.

**ESSAYER TOUTES LES MARQUES**, pour une télévision dont vous ne connaissez pas la marque : un clic court envoie le code de
chaque marque, l'une après l'autre, les plus répandues d'abord (environ 20 s pour toutes), et dit quand la dernière est envoyée ; un nouveau clic repart de la première. Maintenu, il essaie une marque
par seconde et affiche son nom : lâchez quand la TV réagit, c'est sa marque.

## Ses réglages en EDIT

![Sa fenêtre EDIT : une télé Hisense](../images/fr/elements/infrared-edit.webp){ .phone-shot }

Ici une télé Hisense : catégorie TV, la touche maintenue répétée toutes les 110 ms, les blocs Entrée / Alimentation et Navigation.

| Réglage | Ce qu'il fait |
| --- | --- |
| **INFRAROUGE** / **BLUETOOTH** | comment elle atteint l'écran. **BLUETOOTH** : l'écran s'appaire avec ce téléphone comme avec un clavier ([⚙️ BLUETOOTH](../settings/bluetooth.md)) ; les flèches, OK, EXIT et les chiffres sont des touches de clavier, le reste celles d'un clavier multimédia, et une touche qui n'en a pas (INPUT, les sources) est grisée. Ni marque, ni catégorie, ni répétition alors. Allumer un écran peut ne pas marcher : en veille, beaucoup n'écoutent plus. |
| **CATÉGORIE** | ce qu'elle pilote : TV, **PROJECTEUR**, VCR, DVD, SAT, AMP, HIFI, DVD-T, AUX (toutes les marques) |
| **MARQUE** | la marque de l'appareil, dans sa catégorie : une fenêtre des marques de A à Z, ouverte sur celle choisie ; *Rechercher une marque ou un modèle* cherche dans toutes les catégories. Chacune dit si ses codes ont été testés : ceux de Hisense (sur une 65A7HQTUK), de Samsung, de TCL et des téléviseurs Panasonic l'ont été. Les projecteurs (Barco, Panasonic, Epson, Sony, NEC, Optoma, BenQ...) viennent de bases de données publiques et n'ont jamais été testés ; une télécommande par marque et par protocole (« Epson PROJECTOR »), pour chaque touche le code que donnent le plus de tables. |
| **TOUCHE MAINTENUE RÉPÉTÉE TOUTES LES** | les millisecondes entre deux répétitions tant que VOL, CH ou une flèche est tenu. 110 : la cadence NEC, comme la télécommande de la TV. 80 est le minimum. |
| **BLOCS** | les parties de la télécommande affichées : Entrée / Alimentation, Pavé numérique, Navigation, Volume / Chaînes, Sources, Lecture, Projecteur (BLANK, FREEZE, PATTERN, AUTO, ASPECT, ZOOM, FOCUS). Un projecteur affiche ses blocs Sources et Projecteur, pas le pavé numérique. |

La marque est écrite en haut de la télécommande. Une touche pour laquelle la marque n'a pas de code est dessinée en grisé
plutôt qu'omise : la télécommande garde sa forme. ZOOM et FOCUS se répètent tant qu'on les tient.

Si rien ne se passe : *Ce téléphone n'a pas d'émetteur infrarouge*, ou *Ce téléphone refuse l'infrarouge aux autres
apps*, dit l'élément.
