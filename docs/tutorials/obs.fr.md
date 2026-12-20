---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Models/ObsProtocol.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c0ee6cf3
---

!!! abstract "Tutorial"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

# ![](../images/en/add/tcp.png){ .add-icon } Piloter OBS depuis le téléphone

Un bouton [TCP](../elements/tcp.md) qui lance l'enregistrement dans OBS Studio (28 ou plus récent), puis un autre qui change de scène. Aucun
plugin : OBS a tout ce qu'il faut. Le téléphone et l'ordinateur sont sur le même réseau.

1. Dans OBS : **Outils** > **Paramètres du serveur WebSocket**. Cochez **Activer le serveur WebSocket**, puis cliquez sur **Afficher les
   informations de connexion** : un QR code et un mot de passe.
2. Sur un [layout](../layouts/edit.md) à vous, touchez **EDIT**, puis **+ AJOUTER… › TCP**.
3. Double clic dessus. **APPAREIL** : **OBS**.

    ![APPAREIL : OBS](../images/fr/tutorials/obs-1.webp){ .phone-shot .below }
4. **SCANNER SON QR CODE**, et visez l'écran de l'ordinateur : l'adresse et le mot de passe sont lus.
   Sans caméra : **CHERCHER SUR LE RÉSEAU**, ou l'adresse dans **CIBLE**, et le **MOT DE PASSE**.
5. **ACTION** : **Enregistrement**.

    ![ACTION : Enregistrement](../images/fr/tutorials/obs-2.webp){ .phone-shot .below }
6. Touchez **VALIDER**, puis **EDIT** pour jouer.

Touchez le bouton : OBS enregistre, et le bouton s'allume. Touchez encore : il s'arrête. Il suit OBS : un enregistrement lancé sur l'ordinateur
l'allume aussi.

## Un bouton pour une scène { #a-scene }

Un autre bouton TCP, le même appareil. **ACTION** : **Scène au programme**. **INTERROGER** demande ses scènes à OBS : choisissez-en une par son nom.

Ou **LEARN** : changez de scène dans OBS, elle s'affiche sur le téléphone ; touchez-la et le bouton la prend. Ça marche aussi pour un son coupé ou
une source affichée.

## Plusieurs boutons, une seule adresse { #one-address }

Posez un élément [IP](../elements/ip.md) sur le layout : tapez-y l'adresse de l'ordinateur une fois, et les boutons TCP la suivent.

Un layout est prêt à l'emploi : [OBS REMOTE](../downloads/layouts.md#obs-remote).

## Rien ne se passe ? { #nothing-happens }

- *PAS D'OBS ICI* : OBS est fermé, son serveur WebSocket n'est pas coché, ou l'adresse est celle d'un autre ordinateur.
- *MOT DE PASSE INCORRECT* : scannez à nouveau le QR code. OBS peut créer un nouveau mot de passe à tout moment.
- *INJOIGNABLE* : l'ordinateur refuse le téléphone. Lancez-y le [NODE](connect-node.md) : tout part alors de l'ordinateur lui-même.
