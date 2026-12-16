---
sources:
  - easyOSC/Views/SettingsPage.Layouts.cs
  - easyOSC/Lang/windows/settings.txt
checked: 87affaa8
---

# LAYOUTS

![⚙️ LAYOUTS](../images/fr/settings/layouts.webp){ .phone-shot }

Un **layout** est une page d'éléments ; chaque **onglet** de l'en-tête en montre un. Cette tuile contient les onglets et
tous les layouts. Voir aussi [Les layouts et EDIT](../layouts/edit.md) et l'[organiseur de layouts](../layouts/layout-organiser.md), un clic long sur un onglet.

| Réglage | Ce qu'il fait |
| --- | --- |
| **ONGLETS** | combien d'onglets porte l'en-tête. Au-delà de six, ils défilent. |
| **ORGANISER LES ONGLETS…** | ouvre l'[organiseur de layouts](../layouts/layout-organiser.md) |
| **LISTE DES LAYOUTS** | tous les layouts, en tuiles ou en liste, comme dans l'[organiseur de layouts](../layouts/layout-organiser.md) : sa ligne de recherche, l'icône liste ou tuiles, l'ordre. Le **⋯** rond d'un layout - ou **en gardant le doigt dessus**, un anneau se remplissant autour - ouvre ses **PARAMÈTRES** (pour un layout intégré : son menu). |
| **+ NOUVEAU LAYOUT** | un layout vide à vous |
| **IMPORTER UN FICHIER DE LAYOUT…** | un layout easyOSC, `.json` ou `.zip`. Un nom déjà pris : **REMPLACER PAR LE NOUVEAU** ou **GARDER LES DEUX**. |
| **RÉTABLIR LES LAYOUTS D'ORIGINE** | remet STAGE, SHOW CONTROL et GAMEPAD sur l'ONGLET 01, 02 et 03, avec leurs noms, plages et couleurs d'origine. Vos propres layouts sont gardés, simplement retirés des onglets. |

## Les PARAMÈTRES d'un layout { #parameters }

Son **NOM**, la couleur de l'onglet dans une case à son bout (une roue de couleurs tant qu'aucune n'est choisie) ; sous
**HABILLAGE**, les quatre carrés de [MÉDIAS](../layouts/media.md) (**VOS MÉDIAS**, **ONGLET**, **ÉCRAN**, **CONTRÔLES**), chacun
avec son ON / OFF et l'image utilisée : un toucher ouvre MÉDIAS sur cette partie ; son **ORIENTATION** (LIBRE, PAYSAGE ou
PORTRAIT tant qu'il est à l'écran) ; sa **GRILLE** sur une ligne (X en largeur, Y en hauteur : les éléments restent où ils
sont, calés sur les nouvelles cases) ; puis **DUPLIQUER**, **EXPORTER…** et **SUPPRIMER** sur une ligne, et **PLACER SUR UN
ONGLET…**. **ANNULER**, **↶** (un changement de la fenêtre, MÉDIAS compris) et **VALIDER** ; **✕** ferme comme ANNULER.

Les mots de passe (ceux d'un bouton [TCP](../elements/tcp.md)) ne sont pas dans un fichier exporté : ils se retapent après
l'import.

!!! note "Dans l'édition de base"
    Un seul layout à vous, MON LAYOUT. + NOUVEAU LAYOUT, IMPORTER UN FICHIER DE LAYOUT… et l'export demandent easyOSC Pro.
