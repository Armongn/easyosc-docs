---
sources:
  - easyOSC/Lang/elements/string.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/raw-text.png){ .add-icon } TEXTE BRUT

<div class="element-top" markdown>
![The RAW TEXT](../images/en/elements/raw-text.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/raw-text-osc.webp){ .window-part }](../images/en/elements/raw-text-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/raw-text-misc.webp){ .window-part }](../images/en/elements/raw-text-misc.webp)
</div>

Un bouton qui envoie un texte tapé une fois pour toutes : une ligne de commande, un nom de cue. En string OSC, ou en texte
brut pour une console qui écoute du texte sur son propre port. Son nom par défaut est **STRING**.

## En jouer

Cliquez dessus : le texte part.

## Ce qu'il envoie

Le NOM du bouton n'est que son étiquette : il ne part jamais sur le réseau.

=== "OSC (TEXTE BRUT désactivé)"

    | Réglage | Ce qu'il fait |
    | --- | --- |
    | **CHEMIN** | obligatoire : son adresse propre, sans le CHEMIN RACINE de ⚙️. Sans elle, le bouton n'envoie rien. |
    | **STRING À ENVOYER** | envoyé exactement tel que tapé, comme argument string du message |

=== "TEXTE BRUT, PAS OSC"

    | Réglage | Ce qu'il fait |
    | --- | --- |
    | **TEXTE BRUT** | activé : des octets bruts sur leur propre port, pour une console |
    | **COMMANDE À ENVOYER** | envoyée en texte brut sur le port ci-dessous |
    | le port | vide : le port OSC de l'app |
    | **FIN DE LIGNE** | CR+LF convient à la plupart des récepteurs de commandes : sans fin de ligne, certains attendent au lieu d'agir. **Aucune** envoie le texte seul. |

**CE QUI SORT** dit ce qui partira : *texte brut vers le port 7000 : GO 12*, ou que rien ne sera envoyé tant que le texte ou
le chemin manque.
