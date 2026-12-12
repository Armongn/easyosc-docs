---
sources:
  - easyOSCNode/MonitorGamepad.cs
  - easyOSCNode/GamepadSends.cs
  - easyOSCNode/GamepadState.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# GAMEPAD

![GAMEPAD](../images/fr/node/gamepad.webp){ .pc-shot }

Le quatrième onglet du [MONITEUR](monitor.md) : les manettes de cet ordinateur, en direct, et ce qu'elles font envoyé en OSC
et en MIDI. Par câble ou en Bluetooth : une manette Xbox ou PlayStation, une autre, ou
[celle d'easyOSC sur le téléphone](../tutorials/bluetooth.md).

Cliquez sur une manette dans **MANETTES DÉTECTÉES** pour la voir. Ce qui est appuyé s'allume ; à droite, chaque contrôle avec
sa valeur, son adresse OSC et son MIDI.

<div class="clear"></div>

## Envoyer en OSC { #send-in-osc }

1. **OSC VERS** et **PORT** : où ça part, `127.0.0.1` (cet ordinateur) et `13000` au départ.
2. Appuyez sur **ENVOYER**, le vert : il dit **ON**. Chaque bouton, stick et gâchette de chaque manette y part, même la fenêtre du node
   cachée.

| Réglage | Ce qu'il fait |
| --- | --- |
| **CHEMIN RACINE** | celui de cette manette, devant ses adresses. Vide : `/gamepad1`, `/gamepad2`... |
| une adresse | double clic sur sa ligne pour la changer. Vide : automatique à nouveau. |

Une manette débranchée puis rebranchée retrouve son numéro, son chemin racine et ses adresses, même à côté d'une autre du
même modèle.

## Envoyer en MIDI { #send-in-midi }

1. **CANAL MIDI** : de 1 à 16.
2. Appuyez sur **ENVOYER**, le rose : il dit **ON**. Chaque manette devient un appareil MIDI de cet ordinateur.
3. Le **ROUTAGE MIDI** dit [où elle va](routing.md).

## Les valeurs { #the-values }

| Contrôle | OSC | MIDI |
| --- | --- | --- |
| un bouton | `1` appuyé, `0` relâché | une note, à partir de 36 |
| un stick | `0` à `1`, `0.5` au repos | un contrôleur, à partir du CC 20 |
| une gâchette | `0` relâchée, `1` enfoncée à fond | un contrôleur |
| gyroscope, accéléromètre | `0` à `1`, `0.5` immobile | un contrôleur |

Le gyroscope et l'accéléromètre sont ceux des manettes PlayStation : une manette Xbox n'en a pas. Ceux du téléphone partent
d'easyOSC lui-même : [Capteurs](../sensors/index.md).
