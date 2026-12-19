# easyOSC

easyOSC fait de votre téléphone une surface de contrôle. Ses faders, ses boutons et ses pads envoient de l'**OSC** à tout
programme qui écoute, et du **DMX** ([Art-Net](glossary.md#art-net) ou [sACN](glossary.md#sacn)) aux lumières.

## Pour commencer

1. [Installer easyOSC](getting-started/install.md).
2. [Envoyer de l'OSC à un programme](getting-started/connect.md) : son adresse et son port dans ⚙️.
3. [Créer votre premier layout](getting-started/first-layout.md) sur l'onglet **MON LAYOUT**.

## Capteurs { #sensors }

Les [capteurs](sensors/index.md) du téléphone lui-même peuvent faire bouger un élément : penchez le téléphone et un fader
suit, pointez-le et une roue tourne. Pour associer un élément à un capteur :

1. Cliquez sur **EDIT**, puis double clic sur l'élément.
2. Dans **CAPTEURS**, cliquez sur **ASSOCIER À UN AXE DE CAPTEUR** (un fader, un potard, une roue), **ASSOCIER AUX
   MOUVEMENTS DU TÉLÉPHONE** (un pad, une SPHERE) ou **ASSOCIER À UN CAPTEUR** (un bouton), et choisissez le capteur.
3. Cliquez sur **VALIDER**, puis sur **EDIT** pour jouer : bougez le téléphone.

Pas à pas : [une boussole sur une roue](tutorials/wheel-on-compass.md). L'édition de base a l'accéléromètre, la
boussole et la rotation sur n'importe quel élément.

## Pour aller plus loin

- [Les messages OSC](osc/messages.md) : ce que chaque élément envoie, et comment le changer. Une page pour tous les éléments.
- [⚙️ OSC](settings/osc.md) et [⚙️ DMX](settings/dmx.md) : les adresses, leur fonctionnement, le scan.
- [Les layouts et EDIT](layouts/edit.md) : ajouter, déplacer, redimensionner et régler les éléments.
- [Les éléments](elements/index.md) : la liste de tout ce que vous pouvez mettre sur un layout.

## Tutoriels

Pas à pas, une chose faite du début à la fin : voir les [tutoriels](tutorials/index.md).

!!! note "Dans l'édition de base"
    L'édition de base, gratuite, a un seul layout à vous et quelques limites, indiquées sur chaque page où elles s'appliquent.
    Tout le reste est identique à easyOSC Pro.
