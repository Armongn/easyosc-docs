---
sources:
  - easyOSC/Views/EditControlPopup.Ip.cs
  - easyOSC/Lang/elements/ip.txt
checked: 966406cc
---

# ![](../images/en/add/ip.png){ .add-icon } IP

<div class="element-top" markdown>
![L'IP](../images/fr/elements/ip.webp){ .element-shot }
[![Sa fenêtre EDIT : RÉGLAGES DIVERS](../images/fr/elements/ip-misc.webp){ .window-part }](../images/fr/elements/ip-misc.webp)
</div>

Une adresse pour plusieurs boutons [TCP](tcp.md) : changez-la ici et chaque bouton qui la suit va à la nouvelle adresse. Un
projecteur remplacé, une matrice sur un autre réseau : un seul changement au lieu d'un par bouton. Il n'envoie rien.

## Sur le layout

Il affiche son adresse, et son **INDEX** dans une petite pastille. En jeu, le toucher ne fait rien : l'adresse se change en EDIT.

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **ADRESSE** | l'adresse que prennent les boutons TCP. **SCAN RÉSEAU** cherche une machine sur les réseaux du téléphone ; **GET** prend l'une des adresses de ⚙️ OSC et DMX. |
| **INDEX** | son numéro, de 0 à 999 : les boutons TCP réglés sur cet index prennent cette adresse. Un nouvel IP prend le plus petit index libre. Deux avec le même : en rouge, *⚠️ Conflit d'index : choisissez-en un autre* ; **AUTO** donne le plus petit libre. |
| **CHANGE AUSSI LE PORT** | le port qu'ils prennent aussi |
| **BOUTONS TCP DU LAYOUT** | chaque bouton TCP du layout, décochés au départ. Coché : il prend cette adresse. **TOUS** les coche tous. |

## Quels boutons le suivent

![Sa fenêtre EDIT : les boutons TCP du layout, tous cochés](../images/fr/elements/ip-edit.webp){ .phone-shot }

- cochez-les dans **BOUTONS TCP DU LAYOUT** ;
- ou, dans la fenêtre du bouton TCP, **RÉGLAGES DIVERS** : **L'ÉLÉMENT IP CHANGE SON ADRESSE**, avec son **INDEX** ;
- ou, en EDIT, faites glisser le bouton TCP sur l'IP ([l'astuce](../tips/drop-onto.md)).

Un bouton qui le suit montre l'index dans une petite pastille et l'adresse à son pied ; sa propre adresse est grisée, *Fixée par
IP 0*. Aucun IP de son index dans le layout : *Aucun élément IP 0 dans ce layout : il garde sa propre adresse.*

L'adresse est écrite dans chaque bouton : le layout marche encore sur un easyOSC plus ancien, et un IP supprimé laisse ses
boutons sur sa dernière adresse.
