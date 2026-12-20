---
sources:
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Models/ControlModels.cs
  - easyOSC/Lang/windows/arguments.txt
  - easyOSC/Lang/windows/edit.txt
checked: d164d6d5
---

# Les messages OSC

Tous les éléments envoient l'OSC de la même façon. Cette page l'explique une fois pour tous : la page de chaque élément ne
dit que ce qui lui est propre.

## L'adresse { #the-address }

Un élément envoie au **CHEMIN RACINE** de [⚙️ OSC](../settings/osc.md), suivi de son **nom** :

| CHEMIN RACINE | Nom | Adresse envoyée |
| --- | --- | --- |
| `/easyOSC` | `FADER` | `/easyOSC/FADER` |
| `/easyOSC` | `Main fader 1` | `/easyOSC/Main_fader_1` |
| `/show/desk` | `GO` | `/show/desk/GO` |

Le nom garde ses lettres et ses chiffres tels que vous les avez tapés, majuscules comprises. Les accents sont retirés (`é`
devient `e`), et tout autre caractère, une espace ou un tiret, devient un `_`.

**FORCER L'ADRESSE**, dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, remplace le CHEMIN RACINE et le nom : l'adresse est envoyée exactement comme vous
la tapez. Laissée vide, l'adresse est de nouveau faite du CHEMIN RACINE et du nom.

## Ce que transporte un message

Double clic sur un élément en EDIT : **CE QUI SORT** liste ses **MESSAGES** et, dans chacun, ses **ARGUMENTS**. Par défaut un
élément envoie un message avec un argument, sa **VALEUR**.

Cliquez sur **+ ARGUMENT** pour en ajouter un :

| Argument | Ce que c'est | Type OSC |
| --- | --- | --- |
| **VALEUR** | Ce que fait l'élément : la position du fader, le bouton appuyé... Sa forme est plus bas. | selon la forme |
| **INTEGER** | Un nombre entier fixe : un index, une cue, une page. | `i` |
| **FLOAT** | Un nombre décimal fixe. | `f` |
| **STRING** | Un texte fixe : une ligne de commande, un nom. | `s` |
| **TRUE (T)** | Le type OSC true : pas de valeur, seulement le tag. | `T` |
| **FALSE (F)** | Le type OSC false : pas de valeur, seulement le tag. | `F` |

Cliquez sur un argument pour le changer. Pour le déplacer, cliquez sur sa poignée, puis sur la poignée de l'endroit où il va,
dans un autre message aussi ; la même poignée à nouveau le remet en place. Ou tenez la poignée un instant, puis glissez-la. **AUCUN ARGUMENT** : le message est l'adresse seule.

## La forme de la VALEUR { #the-values-form }

Cliquez sur la VALEUR pour choisir comment elle est envoyée.

=== "Fader, potard, roue"

    | Forme | Envoyé |
    | --- | --- |
    | **0 - 1 · NORMALISED** (par défaut) | un float de 0 à 1, quoi que disent MIN et MAX |
    | **INTEGER · MIN - MAX** | un nombre entier sur la plage MIN - MAX |
    | **FLOAT · MIN - MAX** | un nombre décimal sur la plage MIN - MAX |

    MIN et MAX se règlent dans la fenêtre EDIT de l'élément. Avec la forme par défaut, ils ne changent que ce que l'élément affiche.

=== "Trigger"

    | Forme | Envoyé |
    | --- | --- |
    | **0 - 1 · NORMALISED** (par défaut) | 1.0 à l'appui, 0.0 au relâchement |
    | **INTEGER · MIN - MAX** | MAX à l'appui, MIN au relâchement, en entiers |
    | **FLOAT · MIN - MAX** | MAX à l'appui, MIN au relâchement |

=== "Toggle"

    | Forme | Envoyé quand il s'allume / quand il s'éteint |
    | --- | --- |
    | **1.0 / 0.0** (par défaut) | des floats |
    | **1 / 0** | des entiers |
    | **"true" / "false"** | des textes |
    | **"on" / "off"** | des textes |
    | **T / F** | les types OSC true et false, sans valeur |
    | **CUSTOM** | deux champs à vous : des textes, des entiers ou des floats |
    | **RIEN** | aucun argument : l'adresse seule |

=== "Encodeur"

    | Forme | Envoyé à chaque cran |
    | --- | --- |
    | **RELATIF · FLOAT** | ce qu'il a tourné : +1 dans le sens horaire, -1 en revenant. Le programme fait le compte, comme avec son propre encodeur. |
    | **RELATIF · INTEGER** | le même en nombre entier : un pas de 0,1 envoie ±1 tous les 10 crans, rien entre les deux |
    | **RELATIF · TEXT #** | un texte, son `#` remplacé par ce que le cran a tourné : +1, -1 |
    | **ABSOLU · FLOAT** | la valeur atteinte : sa valeur PAR DÉFAUT, puis +PAS par cran dans le sens horaire, -PAS en revenant, sans fin |
    | **ABSOLU · INTEGER** | la valeur atteinte en nombre entier |
    | **ABSOLU · TEXT #** | un texte, son `#` remplacé par la valeur atteinte |

=== "Colour"

    Une VALEUR par canal, **ROUGE**, **VERT** ou **BLEU**, chacune sous l'une de ces formes :

    | Forme | Envoyé |
    | --- | --- |
    | **0 - 1 · NORMALISED** | un float de 0 à 1 |
    | **INTEGER · 0 - 255** | un niveau DMX |
    | **INTEGER · 0 - 100** | un pourcentage |

    Un message avec les trois valeurs, ou un message par canal : voir [plusieurs messages](#several-messages).

=== "X/Y pad"

    Une VALEUR par axe, **X** et **Y** (sur un [POLAR PAD](../elements/polar-pad.md), l'angle autour du centre et la distance depuis le centre), chacune comme la
    VALEUR d'un fader. Par défaut les deux vont dans un seul message : deux floats.

=== "Sphere"

    Rotations (3D) : une VALEUR par rotation, autour de **X**, **Y** ou **Z**.

    | Forme | Envoyé |
    | --- | --- |
    | **0 - 1 · NORMALISED** (par défaut) | -180° à 180° envoyé de 0 à 1 |
    | **INTEGER · MIN - MAX** | la rotation en nombre entier sur MIN - MAX |
    | **FLOAT · MIN - MAX** | la rotation sur MIN - MAX : -180 / 180 envoie des degrés |

    Quaternion (4D) : une VALEUR par partie, **W**, **X**, **Y** ou **Z**.

    | Forme | Envoyé |
    | --- | --- |
    | **QUATERNION** (par défaut) | brut, de -1 à 1 |
    | **0 - 1 · NORMALISED** | -1 à 1 envoyé de 0 à 1 |
    | **INTEGER · MIN - MAX** | -1 à 1 en nombre entier sur MIN - MAX |
    | **FLOAT · MIN - MAX** | -1 à 1 sur MIN - MAX |

=== "Timecode"

    Une VALEUR par partie du temps :

    | Partie | Type OSC |
    | --- | --- |
    | **HORODATAGE** | string |
    | **SECONDES TOTALES** | float |
    | **HEURES**, **MINUTES**, **SECONDES**, **IMAGES** | integer |

=== "Feed"

    | Forme | Envoyé |
    | --- | --- |
    | **STRING** (par défaut) | la partie telle quelle |
    | **FLOAT** | le premier nombre écrit dedans, 0 s'il n'y en a pas |
    | **INTEGER** | ce nombre arrondi |

## Quand un message part { #when-a-message-goes }

Un message avec une VALEUR part chaque fois que la valeur change. Un argument fixe (INTEGER, FLOAT, STRING, TRUE ou FALSE)
sur un bouton dit quand il part : cliquez sur son badge pour le changer.

| Élément | Choix |
| --- | --- |
| Trigger | **APPUI**, **RELÂCHEMENT** ou **LES DEUX** |
| Toggle | **ON**, **OFF** ou **LES DEUX** |
| Encodeur | **TOUJOURS**, **POSITIF** (un cran dans le sens horaire), **NÉGATIF** (un cran en revenant) ou **PAS** (signé : +5, puis -5 en revenant) |
| [LFO](../elements/lfo.md) | **MIN**, **MAX** ou **TOUJOURS** |

Une VALEUR part aux deux. Sans VALEUR, un toggle qui s'éteint n'envoie rien : seul celui qui s'allume envoie son nombre.

## Plusieurs messages { #several-messages }

Cliquez sur **+ MESSAGE** pour envoyer plus d'un message à la fois. Le **SUFFIXE** de chaque message s'ajoute à l'adresse
de l'élément : tapez `/level` et ce message part à `/easyOSC/FADER/level`. Le premier message n'en a pas par défaut.

Le nouveau message d'un COLOUR prend tout seul le canal suivant et son suffixe (`/r`, `/g`, `/b`), celui d'une [SPHERE](../elements/sphere.md)
la partie suivante (`/w`, `/x`, `/y`, `/z`) : un message avec toutes les valeurs, ou un message par valeur.

La partie OSC d'une SPHERE : ses quatre valeurs dans un message (à gauche) ; **+ MESSAGE** pour chaque valeur, puis le premier
message retiré par son **✕** - un message par valeur, chacun avec son suffixe (à droite : X et Y).

<div class="element-top" markdown>
[![Un message, les quatre valeurs](../images/fr/elements/sphere-osc.webp){ .window-part }](../images/fr/elements/sphere-osc.webp)
[![Un message par valeur](../images/fr/elements/sphere-osc-messages.webp){ .window-part }](../images/fr/elements/sphere-osc-messages.webp)
</div>

## Exemples

| Vous voulez | Réglez |
| --- | --- |
| Un bouton qui envoie `/easyOSC/GO 5` | un [TRIGGER](../elements/trigger.md) nommé `GO`, sa VALEUR remplacée par un **INTEGER** 5, envoyé à l'**APPUI** |
| Un interrupteur lu comme true ou false | un [TOGGLE](../elements/toggle.md), sa VALEUR sous la forme **T / F** |
| Un fader qui envoie de 0 à 255 | un [FADER](../elements/fader.md), MIN 0 et MAX 255, sa VALEUR en **INTEGER · MIN - MAX** |
| Un numéro de cue à une adresse fixe | **FORCER L'ADRESSE** `/cue/fire`, puis un **INTEGER** avec le numéro de la cue |

## Plusieurs éléments à la fois { #several-elements-at-once }

Sélectionnez plusieurs éléments, puis ouvrez leur fenêtre EDIT : ce que vous changez s'applique à tous. Les arguments qui
diffèrent d'un élément à l'autre ne sont pas affichés ; **MÊME LISTE POUR TOUS** donne à chaque élément exactement cette liste.

Un INTEGER ou un FLOAT fixe a alors un **DÉPART** et un **PAS** : DÉPART 10, PAS 1 donne 10 au premier élément
sélectionné, 11 au deuxième, 12...

Dans **FORCER L'ADRESSE**, `#` devient le numéro de chaque élément, dans l'ordre où vous les avez sélectionnés : `Cue/#`
donne `Cue/1`, `Cue/2`... Un nombre à la fin compte à partir de lui-même.
