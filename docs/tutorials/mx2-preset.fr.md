---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c8d15ec5
---

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/fr/add/tcp.png){ .add-icon } Rappeler un preset d'une matrice MX2

Un bouton [TCP](../elements/tcp.md) qui rappelle un preset d'une matrice vidéo Lightware MX2 : un clic, et ses entrées vont
vers leurs sorties comme le dit le preset.

1. Sur un [layout](../layouts/edit.md) à vous, cliquez sur **EDIT**, puis sur **+ AJOUTER… › TCP**.
2. Double clic dessus. **APPAREIL** : **Lightware MX2**

    ![DEVICE: Lightware MX2](../images/fr/tutorials/mx2-preset-1.webp){ .phone-shot .below }
   (port 6107).
3. **CHERCHER SUR LE RÉSEAU** la cherche sur les réseaux du téléphone ; ou tapez son adresse dans **CIBLE**.
4. **ACTION** : **Rappeler un preset**,

    ![ACTION: Recall a preset](../images/fr/tutorials/mx2-preset-2.webp){ .phone-shot .below }
   puis le nom du preset. **SNIFF** demande à la matrice ses entrées, ses sorties et ses presets, par leur nom.
5. **NOM** : l'étiquette du bouton, `SHOW 1` par exemple. Ce n'est qu'une étiquette : le bouton parle à la matrice, pas en OSC.
6. Cliquez sur **VALIDER**, puis sur **EDIT** pour jouer.

Cliquez sur le bouton : il envoie le preset, et dit ce que la matrice a répondu : **ENVOYÉ**, **PAS DE RÉPONSE**,
**INJOIGNABLE**... **INTERROGER**, dans sa fenêtre, demande à la matrice quelle entrée alimente quelle sortie.
