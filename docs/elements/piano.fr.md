---
sources:
  - easyOSC/Controls/PianoView.cs
  - easyOSC/Controls/PianoSectionView.cs
  - easyOSC/Models/Piano.cs
  - easyOSC/Lang/elements/piano.txt
checked: 589f3750
---

# ![](../images/en/add/piano.png){ .add-icon } PIANO

<div class="element-top" markdown>
![Le PIANO](../images/en/elements/piano-keyboard.webp){ .element-shot }
</div>

Un clavier de piano sur le [layout](../layouts/edit.md), d'une octave à quatre : chaque touche joue sa note en MIDI, et envoie sa note et
sa force en OSC et en DMX.

## Le jouer

- Plusieurs doigts à la fois : un accord.
- Plus bas sur la touche, c'est plus fort.
- Glissez un doigt le long des touches : chacune joue.
- **−** et **+** déplacent le clavier d'une octave ; entre les deux, l'octave où il commence (*OCTAVE 3*).

Large, ses touches vont de gauche à droite. Dans une case haute, elles montent, la plus grave en bas : **V|H** dans la barre d'édition
le tourne, comme un [FADER](fader.md).

Quittez l'onglet en tenant une touche : sa note s'arrête aussitôt.

## Ce qu'il envoie

=== "MIDI"

    Activé à la création. Un **note on** quand une touche descend, sa force comme vélocité ; un **note off** dès que vous lâchez. Par
    [easyOSCNode](../node/index.md), sur le **CANAL** de votre choix.

=== "OSC"

    Activé à la création. **ADRESSE OSC** choisit comment la note est dite :

    | ADRESSE OSC | Le do du milieu envoie |
    | --- | --- |
    | **UNE POUR TOUTES** | `/easyOSC/PIANO 60 0.75` : la note, puis sa force ; `60 0` au relâché |
    | **UNE PAR TOUCHE** | `/easyOSC/PIANO/60 0.75` : la note au bout de l'adresse, la force seule |

    Les arguments des messages se changent, comme sur chaque élément : **NOTE** et **FORCE**.

=== "DMX"

    Éteint tant que vous ne lui donnez pas de canal. Un canal par touche, à partir de celui que vous choisissez : sa force, de 0 à 255, puis
    0. Une octave prend 12 canaux.

## Ses réglages en EDIT

![Sa fenêtre EDIT : les octaves, l'octave de départ, l'écriture des notes](../images/fr/elements/piano-edit.webp){ .phone-shot }

Ici deux octaves à partir de l'octave 3.

<div class="clear"></div>

| Réglage | Ce qu'il fait |
| --- | --- |
| **OCTAVES** | de 1 à 4 |
| **OCTAVE DE DÉPART** | l'octave où il commence, avec **−** et **+** : un PIANO neuf commence sur un do. L'OCTAVE 4 commence au do du milieu, la note MIDI 60. Un PIANO fait sur une autre note la garde. |
| **ÉCRITURE DES NOTES** | do ré mi, ou A B C |
| **NOMS SUR LES TOUCHES** | aucun, les do, ou toutes |
| **FORCE DE LA NOTE** | **PLACE DU DOIGT** : plus bas sur la touche, plus fort. **FIXE** : toujours la même. |
| **UN DOIGT GLISSÉ JOUE CHAQUE TOUCHE** | éteint : la première touche tient jusqu'à ce que vous leviez le doigt |
| **− ET + SUR L'ÉLÉMENT** | montre les deux boutons d'octave |
| **RELÂCHÉ** | le temps, jusqu'à 10 s, et la courbe que suit une touche pour redescendre à 0 en OSC et en DMX, dessinée en descendant. En MIDI, la note s'arrête dès que vous lâchez : l'instrument a son propre relâché. |

![Le RELÂCHÉ et sa courbe, dessinée en descendant](../images/fr/elements/piano-release.webp){ .phone-shot .below }
