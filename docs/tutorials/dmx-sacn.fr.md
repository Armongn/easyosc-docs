---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/fr/icons/dmx.png){ .add-icon } Envoyer du DMX en sACN

Le [sACN](../glossary.md#sacn) (E1.31) transporte lui aussi du [DMX](../glossary.md#dmx) sur le réseau, en
[multicast](../glossary.md#multicast) : chaque univers a son propre groupe, et les récepteurs qui le veulent le rejoignent.
Les consoles, les serveurs média et beaucoup de nodes le prennent.

## Activer le sACN { #switch-on-sacn }

1. Ouvrez ⚙️, puis la tuile **DMX**.

    ![⚙️ DMX, sACN](../images/fr/tutorials/dmx-sacn-1.webp){ .phone-shot .below }
2. **PROTOCOLE** : **sACN**.
3. **ADRESSE DU RÉCEPTEUR (facultatif)** : laissez-la vide pour envoyer au groupe multicast de l'univers. Tapez une adresse
   seulement pour un récepteur qui attend sur sa propre adresse.
4. **PRIORITÉ** : de 0 à 200. Quand deux consoles envoient le même univers, le plus grand nombre l'emporte : 100 est l'usage.
5. **UNIVERS PAR DÉFAUT QUAND AUCUN N'EST RÉGLÉ SUR LES CONTRÔLES** : l'univers, à partir de 1 en sACN.
6. Cliquez sur **ENVOYER LE DMX**.

Patchez un élément comme pour l'Art-Net : voir [Patcher un fader](dmx-artnet.md#patch-a-fader).

!!! note "Le réseau"
    Le multicast reste sur son réseau : certains points d'accès Wi-Fi le perdent ou le ralentissent. Si rien n'arrive,
    essayez l'adresse propre du récepteur, ou un câble par le [NODE](connect-node.md).
