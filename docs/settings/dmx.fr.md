---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Services/ArtNetSender.cs
  - easyOSC/Lang/windows/settings.txt
checked: 43046d5c
---

# ⚙️ DMX

![⚙️ DMX](../images/fr/settings/dmx.webp){ .phone-shot }

easyOSC envoie du DMX sur le réseau, en [**Art-Net**](../glossary.md#art-net) ou en [**sACN**](../glossary.md#sacn), pour éclairer l'installation en plus d'envoyer de l'OSC. Les éléments
n'envoient rien en DMX tant que vous ne les patchez pas : chacun dans sa [fenêtre EDIT](../layouts/edit-window.md), voir
[Le même signal en OSC et en DMX](../tutorials/osc-and-dmx.md).

## Envoyer le DMX { #send-dmx }

La **pastille** ronde de la tuile DMX active et coupe l'envoi. Allumée, easyOSC envoie ; la tuile dit vers où, et combien
d'éléments sont patchés.

## Art-Net ou sACN { #art-net-or-sacn }

| | Art-Net | sACN |
| --- | --- | --- |
| Port | 6454 | 5568 |
| Adresse laissée vide | - | le groupe [multicast](../glossary.md#multicast) de l'[univers](../glossary.md#universe) : chaque récepteur qui écoute cet univers |
| `255.255.255.255` | chaque node Art-Net du réseau ([broadcast](../glossary.md#broadcast)) | - |
| L'adresse propre d'un node | ce node seulement | ce récepteur seulement, qui attend sur sa propre adresse |
| Accepté par | la plupart des petites installations et tous les nodes Art-Net | les récepteurs qui écoutent le multicast |

## Plusieurs récepteurs : MULTICAST { #several-receivers-multicast }

Comme pour l'OSC, cochez **MULTICAST** pour envoyer le même DMX à plusieurs adresses à la fois, **+ AJOUTER UNE IP** pour
chacune.

## L'univers { #the-universe }

L'**UNIVERS** réglé ici est celui qu'utilise chaque élément quand son propre patch DMX le laisse vide.

## Qui envoie sur ce canal ? { #who-sends }

Une lumière bouge et vous ne savez pas pourquoi : **QUI ENVOIE SUR CE CANAL ?** Tapez un **UNIVERS** et un **CANAL** :
chaque élément de vos onglets qui y écrit, par onglet, avec ses canaux ; **BOUGE TOUT SEUL** marque un [LFO](../elements/lfo.md)
ou un élément piloté par un capteur. Touchez une ligne pour le voir dans EDIT ; rien n'est envoyé. Un élément
gardé dans un [STACK](../elements/stack.md) dit lequel, et sa ligne ouvre ce STACK. Aucun : s'il bouge, une autre
console envoie dessus.

## Quand il s'arrête { #when-it-stops }

**Envoyer un blackout à la coupure du DMX ou à la fermeture de l'app** : coché, les lumières s'éteignent quand le DMX
s'arrête ; décoché, elles gardent leur dernier niveau.

## Le vérifier { #check-it }

**VÉRIFIER LES CONNEXIONS**, en haut de ⚙️, dit si le DMX sort et si une machine se trouve à chaque adresse.
