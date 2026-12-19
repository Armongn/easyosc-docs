---
sources:
  - easyOSC/Views/SettingsPage.Node.cs
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: c8d15ec5
---

# NODE

![⚙️ NODE](../images/fr/settings/node.webp){ .phone-shot }

**easyOSCNode**, le NODE, est un petit programme Windows gratuit qui relaie easyOSC par un ordinateur. Appairez-lui le
téléphone en Wi-Fi, par un câble USB ou en Bluetooth : tout ce qu'envoie le téléphone part alors de l'ordinateur, sur les
propres réseaux de l'ordinateur. Utilisez-le pour atteindre un réseau de spectacle câblé sans Wi-Fi, ou pour un lien plus
régulier par un câble USB. Il transporte aussi le [MIDI](../glossary.md#midi) des éléments.

Pas à pas : [Connecter le NODE](../tutorials/connect-node.md).

| Réglage | Ce qu'il fait |
| --- | --- |
| la pastille ronde | allumée, elle se connecte aux ordinateurs connus (elle cherche) ou joue ; touchée à nouveau, elle les met en pause, ou arrête de chercher. La tuile dit *CONNECTÉ*, ou *EN PAUSE*. Un ordinateur en pause reste dans la liste, *EN PAUSE* en jaune devant son nom. |
| **TÉLÉCHARGER LE NODE POUR WINDOWS** | télécharge easyOSCNode ; **PARTAGER** envoie son lien, **OUVRIR SA PAGE** l'ouvre |
| **APPAIRAGE NODE** · **SCANNER UN QR** | scanne le QR qu'affiche le NODE (**AJOUTER UN TÉLÉPHONE** sur l'ordinateur) |
| **APPAIRAGE NODE** · **TAPER LE CODE D'UN ORDINATEUR** | tape le code qu'affiche le NODE, pour un appairage en Wi-Fi |
| **ORDINATEURS CONNUS** | chaque ordinateur appairé : **RECONNECTER**, **APPAIRER À NOUVEAU**, **OUBLIER** (le prochain lien en Wi-Fi redemande le code), **FERMER LE NODE** (il faut le relancer sur cet ordinateur) |
| **REÇOIT SUR** | le port sur lequel le NODE reçoit l'OSC de ce téléphone |

Par un câble USB : activez **Partage de connexion via USB** dans les réglages d'Android (Point d'accès et partage de
connexion), puis lancez le NODE : il se connecte tout seul.
