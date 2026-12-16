---
sources:
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Controls/LayoutHostView.Groups.cs
  - easyOSC/Lang/elements/stack.txt
checked: 966406cc
---

!!! tip "Astuce"
    Un geste ou un raccourci bon à savoir. Le tout est dans la [documentation](../index.md).

# Déposer un élément sur un STACK, un IP ou un GROUPE

![Un élément déposé sur un STACK, un IP ou un GROUPE](../images/en/tips/drop-onto.webp){ .phone-shot }

En **EDIT**, faites glisser un élément et lâchez-le sur un autre : aucune fenêtre à ouvrir.

<div class="clear"></div>

| Déposé sur | Ce qui se passe |
| --- | --- |
| un [STACK](../elements/stack.md) | le STACK s'allume pendant que vous le survolez ; lâchez, puis choisissez : **AJOUTER COMME RÉFÉRENCE (il reste sur l'onglet)** ou **DÉPLACER DANS LE STACK (il quitte l'onglet)** |
| un [IP](../elements/ip.md) | un bouton [TCP](../elements/tcp.md) rejoint sa liste : il prend désormais l'adresse de l'IP |
| la zone d'un [GROUPE](../elements/groups.md) | l'élément rejoint le groupe affiché au-dessus de la zone ; sorti de la zone, il le quitte |

**↶** annule le dépôt.
