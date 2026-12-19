---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Services/TcpControl.cs
checked: a95411be
toc_left: true
category_icon: material/view-dashboard-outline
hide:
  - toc
---

# Layouts

Des pages de contrôles prêtes à jouer, à ouvrir dans easyOSC. easyOSC lui-même est dans [Logiciels](software.md).

## Importer un layout

Des layouts prêts à jouer : téléchargez-en un, importez-le, mettez-le sur un onglet.

1. Téléchargez son `.zip` ci-dessous, sur le téléphone ou sur l'ordinateur où tourne easyOSC.
2. Dans easyOSC : **⚙️** > **LAYOUTS** > **IMPORTER UN FICHIER DE LAYOUT…**, puis choisissez le `.zip`. Ses images
   viennent avec lui.
3. Maintenez un onglet appuyé et choisissez le layout (voir [Choisir et ranger les onglets](../tips/organise-tabs.md)).

!!! note "Dans l'édition de base"
    IMPORTER UN FICHIER DE LAYOUT… demande easyOSC Pro.

## MADRIX DECK

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MADRIX DECK](files/madrix-deck.jpeg)
</div>
<div class="patch-words" markdown>
Joue un deck de MADRIX : deux decks de 16 effets avec leur pitch, le crossfader, le master, STROBE, FREEZE et RESET.
Fait par [Antoine Planchais](https://www.instagram.com/planchais.antoine/){ target=_blank }, un grand merci à lui !

[Télécharger Madrix_Deck.zip](files/Madrix_Deck.zip){ .md-button }
</div>
</div>

---

## OBS REMOTE

<div class="patch" markdown>
<div class="patch-shot" markdown>
![OBS REMOTE](files/obs-remote.jpeg)
</div>
<div class="patch-words" markdown>
OBS Studio (28 ou plus récent) depuis le téléphone, sans plugin : enregistrement, pause, stream, caméra virtuelle, deux
mutes, trois scènes, replay et transition. Les boutons s'allument selon l'état d'OBS lui-même.

1. Dans OBS : **Outils** > **Paramètres du serveur WebSocket**, cochez **Activer le serveur WebSocket**, puis **Afficher
   les informations de connexion**.
2. Dans easyOSC, tapez l'adresse sur l'élément **IP**, en bas : tous les boutons la suivent. Le mot de passe se met dans la
   [fenêtre EDIT](../layouts/edit-window.md) des boutons, [tous à la fois](../tips/multiple-selection.md).
3. Vos scènes ont d'autres noms ? Choisissez-les dans la fenêtre EDIT de chaque bouton SCENE (voir [TCP](../elements/tcp.md)).

[Télécharger OBS_REMOTE.zip](files/OBS_REMOTE.zip){ .md-button }
</div>
</div>

---

## MEDIA PLAYER

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MEDIA PLAYER](files/media-player.jpeg)
</div>
<div class="patch-words" markdown>
Une télécommande pour ce qui joue sur un ordinateur, en Bluetooth : lecture / pause, retour, avance, volume, haut et
bas, plein écran, et un trackpad pour la souris. Connectez d'abord le téléphone à l'ordinateur (voir
[⚙️ BLUETOOTH](../settings/bluetooth.md)).

[Télécharger MEDIA_PLAYER.zip](files/MEDIA_PLAYER.zip){ .md-button }
</div>
</div>

---

## BAND FILTER

<div class="patch" markdown>
<div class="patch-shot" markdown>
![BAND FILTER](files/band-filter.jpeg)
</div>
<div class="patch-words" markdown>
Un égaliseur à huit bandes sur un habillage en bois : sept bandes de 63 Hz à 5 kHz et un niveau, deux encodeurs et un
RESET. Ses faders ont GRAB FOCUS coupé : un seul pouce dessine toute la courbe (voir
[Balayer une rangée](../tips/sweep-a-row.md)). Son allure montre ce que vos propres images font d'un layout.

[Télécharger BAND_FILTER.zip](files/BAND_FILTER.zip){ .md-button }
</div>
</div>
