---
sources:
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/main.txt
  - easyOSC/Lang/windows/arguments.txt
checked: 87affaa8
---

# Éditer plusieurs éléments à la fois

!!! tip "Astuce"
    Un geste ou un raccourci bon à savoir. Le tout est dans la [documentation](../index.md).

Huit faders, nommés de `CH_1` à `CH_8`, d'une même couleur, sur les canaux DMX 1 à 8, chacun envoyant son propre numéro de
cue : une seule fenêtre pour tous.

## Les sélectionner { #select-them }

En EDIT, trois façons :

- tracez un cadre autour d'eux sur une partie vide de la grille ;
- **gardez le doigt immobile une demi-seconde**, même sur un élément, puis tracez le cadre ;
- cliquez sur **+** dans la [barre de sélection](../layouts/edit-bar.md#the-selection-bar), puis sur chaque élément, l'un après l'autre.

![](../images/fr/tips/multiple-selection-1.webp){ .phone-shot } L'ordre dans lequel vous les sélectionnez est l'ordre dans lequel ils sont numérotés. Ce qu'un cadre prend
est numéroté dans l'ordre de lecture : la rangée du haut d'abord, chaque rangée de gauche à droite (ou dans l'ordre du
balayage : ⚙️ [RÉGLAGES DIVERS](../settings/misc.md), **Lasso : sélectionner dans l'ordre du balayage**). Un cadre tracé allume **+** :
tracez-en un autre, il s'ajoute à la sélection, après le premier. Avec **+** allumé, un toucher sur un élément sélectionné
l'en retire. EDIT désactivé puis
réactivé revient à la sélection d'un seul élément.

## Les régler { #set-them }

![](../images/fr/tips/multiple-selection-2.webp){ .phone-shot } Cliquez sur **✎** dans la [barre de sélection](../layouts/edit.md#the-selection-bar) : la fenêtre dit **ÉDITION DE TOUS LES CONTRÔLES SÉLECTIONNÉS**. (Un double clic édite le seul élément cliqué.)

![](../images/fr/tips/multiple-selection-3.webp){ .phone-shot } **OK** : leur unique fenêtre. Ce que fait chaque réglage pour tous :

<div class="clear"></div>

| Réglage | Pour plusieurs éléments |
| --- | --- |
| **NOM** | un **préfixe** : chaque élément garde un numéro, dans l'ordre de sélection. `CH_` donne `CH_1`, `CH_2`... Un `#` place le numéro là où il est : `CH_#_G` donne `CH_1_G`, `CH_2_G`... Son **PAS** vaut 1 à chaque ouverture : 10 donne `CH_1`, `CH_11`, `CH_21`... |
| **COULEUR** | appliquée à tous |
| le **CANAL** DMX | répartit toute la sélection à partir de là, chaque élément prenant les canaux dont il a besoin : 1, 2, 3... |
| un **INTEGER** ou un **FLOAT** fixe | un **DÉPART** et un **PAS** : DÉPART 10, PAS 1 donne 10, 11, 12... |
| **FORCER L'ADRESSE** | `#` devient le numéro de chaque élément : `/cue/#` donne `/cue/1`, `/cue/2`... |
| **VALEUR QUI L'ALLUME** | avec un **PAS**, le premier élément prend la valeur tapée, chaque suivant + PAS |

Les arguments qui diffèrent d'un élément à l'autre ne sont pas affichés, et c'est dit. **MÊME LISTE POUR TOUS** donne à
chaque élément exactement la liste que vous voyez : cliquez sur **REMPLACER** pour confirmer.

Cliquez sur **VALIDER** : chaque élément sélectionné prend les changements.

Voir [Les messages OSC](../osc/messages.md#several-elements-at-once) pour les arguments.
