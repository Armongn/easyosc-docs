---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/fr/icons/dmx.png){ .add-icon } Envoyer du DMX en Art-Net

L'[Art-Net](../glossary.md#art-net) transporte du [DMX](../glossary.md#dmx) sur le réseau, vers un node Art-Net qui le
transforme en câble DMX des lumières. Ici : le téléphone sur le même réseau que le node, un [FADER](../elements/fader.md) comme dimmer d'une lumière.

## Activer l'Art-Net { #switch-on-art-net }

1. Ouvrez ⚙️, puis la tuile **DMX**.

    ![⚙️ DMX, Art-Net](../images/fr/tutorials/dmx-artnet-1.webp){ .phone-shot .below }
2. **PROTOCOLE** : **Art-Net**.
3. L'adresse : celle du node, ou `255.255.255.255` pour atteindre tous les nodes du réseau
   ([broadcast](../glossary.md#broadcast)).
4. **UNIVERS PAR DÉFAUT QUAND AUCUN N'EST RÉGLÉ SUR LES CONTRÔLES** : l'[univers](../glossary.md#universe) du node, souvent 0.
5. Cliquez sur **ENVOYER LE DMX** : la tuile dit *Émission vers 255.255.255.255:6454*.

## Patcher un fader { #patch-a-fader }

1. Sur un [layout](../layouts/edit.md) à vous, cliquez sur **EDIT**, puis sur **+ AJOUTER… › FADER**.
2. Double clic dessus. Dans **DMX**, **CANAL** : le

    ![The fader's DMX](../images/fr/tutorials/dmx-artnet-2.webp){ .phone-shot .below }
   canal de dimmer de la lumière, de 1 à 512. **UNIVERS** vide : celui de [⚙️ DMX](../settings/dmx.md).
3. Cliquez sur **VALIDER**, puis sur **EDIT** pour jouer.

Bougez le fader : la lumière suit. ⚙️ DMX dit maintenant *1 contrôle patché*.

!!! tip "Trouver une lumière"
    Sur quel canal est cette lumière ? Un [FIXTURE TEST](../elements/fixture-test.md) balaie les canaux jusqu'à ce qu'elle s'allume.
