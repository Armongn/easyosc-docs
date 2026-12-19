---
sources:
  - easyOSC/Views/SettingsPage.Tiles.cs
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

# ⚙️ Réglages

![⚙️ and its tiles](../images/fr/settings/tiles.webp){ .phone-shot }

L'onglet **⚙️** contient tous les réglages de l'app, en **tuiles**. Cliquez sur une tuile pour ouvrir ses réglages ;
**‹ RETOUR**, à gauche du bandeau, ou le retour du téléphone, ramène aux tuiles. Une tuile qui a une pastille montre **ON**
(vert) ou **OFF** (rouge) à droite du bandeau : un toucher dessus fait ce que fait la pastille.

## Les diodes de l'onglet ⚙️ { #the-lamps-on-the-tab }

Quatre petites diodes, une dans chaque coin de l'onglet ⚙️, placées comme ses tuiles : **OSC** verte en haut à gauche,
**DMX** jaune en haut à droite, **NODE** bleu-violet comme son icône, son halo ambre, en bas à gauche, **BLUETOOTH** bleue en bas à droite.
Allumée, elle envoie ; NODE et BLUETOOTH sombres tant qu'elles attendent un ordinateur, avec un halo une fois connectées.

## Les pastilles envoient tout de suite { #the-round-buttons-send-at-once }

![⚙️'s first opening: the round buttons](../images/fr/settings/first-opening.webp){ .phone-shot }

Certaines tuiles portent une **pastille** ronde : cliquez dessus pour activer ou couper cet envoi tout de suite, sans ouvrir
la tuile : **ENVOYER L'OSC**, **ENVOYER LE DMX**, **BLUETOOTH**, et le lien du **NODE**. Allumée, elle envoie. La tuile dit
ce qu'elle fait : *ENVOI DE L'OSC*, *CONNECTÉ*... La première fois que ⚙️ s'ouvre, une diapositive le montre, la pastille entourée de bleu et l'onglet ⚙️ encadré :
*Cliquez sur les pastilles pour envoyer les signaux (OSC, DMX, Bluetooth) ou pour connecter le NODE, et sur une section pour la
configurer.*

Au-dessus des tuiles, sur une ligne :

- **VÉRIFIER LES CONNEXIONS** teste tout avant un spectacle : voir [Vérifier avant le spectacle](../tips/check-connections.md). Sa
  lampe reste grise jusqu'à un test, puis passe au rouge, à l'orange ou au vert.
- À côté, **Reste connecté en arrière-plan** : touchez la box, son interrupteur ou ses mots. Allumé, l'OSC, le DMX, le NODE et le
  Bluetooth continuent quand l'app est réduite, avec une notification. Une ligne orange dessous : *Consomme de la batterie tant que
  la connexion est active*. Tant qu'il est allumé, une petite barre verte se voit entre les deux lampes du haut de l'onglet ⚙️.

## Les tuiles { #the-tiles }

| Tuile | Contient |
| --- | --- |
| [**OSC**](osc.md) | où va l'OSC : l'adresse, les ports, le chemin racine |
| [**DMX**](dmx.md) | [Art-Net](../glossary.md#art-net) ou [sACN](../glossary.md#sacn), où va le DMX, l'[univers](../glossary.md#universe) |
| [**NODE**](node.md) | [easyOSCNode](../glossary.md#easyoscnode) : appairer le téléphone avec un ordinateur, les ordinateurs connus |
| [**BLUETOOTH**](bluetooth.md) | le téléphone comme manette de jeu, clavier et souris d'un ordinateur ; l'OSC en Bluetooth |
| [**RÉGLAGES DIVERS**](misc.md) | la langue, l'écran, le toucher, le Wi-Fi, les messages, la config |
| [**LAYOUTS**](layouts.md) | les onglets et leurs [layouts](../layouts/edit.md), l'import d'un layout |
| [**CAPTEURS**](sensors.md) | le lissage du gyroscope et de l'accéléromètre |
| [**THÈME**](theme.md) | les couleurs de l'app, la police, votre propre thème |
| [**VERROUILLER L'APPAREIL**](lock.md) | verrouiller le téléphone pour une installation permanente |
| [**À PROPOS**](about.md) | la version, les adresses de ce téléphone, les mises à jour, la documentation |
