---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Views/SettingsPage.xaml.cs
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
---

# ![](../images/fr/icons/osc.png){ .add-icon } Envoyer de l'OSC à une machine distante

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

Le téléphone envoie, votre programme écoute sur une autre machine : voici tout ce qu'il faut régler et vérifier pour que
l'OSC arrive.

En vidéo : [Piloter SMODE avec de l'OSC](https://youtu.be/LJjF7UL-ll4), [Piloter Madrix avec easyOSC](https://youtu.be/E4KtRDlAliA).

## 1. Le même réseau { #1-the-same-network }

1. Mettez le téléphone et l'ordinateur sur le même réseau : le même Wi-Fi, ou l'ordinateur en câble sur le même routeur.
2. Comparez leurs adresses : celle du téléphone est sur la tuile ⚙️ **À PROPOS**, celle de l'ordinateur se trouve plus
   bas. Sur la plupart des réseaux, leurs trois premiers nombres sont les mêmes : `192.168.1.34` et `192.168.1.20`.
3. Évitez un Wi-Fi invité : il empêche souvent ses appareils de se voir. Un VPN sur le téléphone ou sur l'ordinateur
   emmène les messages ailleurs : coupez-le pour le test.

## 2. Sur l'ordinateur { #2-on-the-computer }

1. Dans votre programme, activez son entrée OSC et notez son [**port**](../glossary.md#port) (par exemple `8000`).
2. Notez l'[adresse IP](../glossary.md#ip-address) de l'ordinateur :
    - **Windows** : Paramètres › Réseau et Internet › Wi-Fi (ou Ethernet) › les propriétés du réseau : **Adresse IPv4**.
      Ou tapez `ipconfig` dans une invite de commandes.
    - **macOS** : Réglages Système › Wi-Fi › Détails › TCP/IP : **Adresse IP**. Ou tapez `ipconfig getifaddr en0` dans
      le Terminal.
    - **Avec easyOSCNode** sur l'ordinateur : sa fenêtre montre l'**adresse IPv4** de chaque carte réseau sous ses
      boutons, et le [SCAN RÉSEAU](../node/scan.md) liste les autres machines du réseau avec les leurs.
3. Vérifiez qu'aucun autre programme ne tient le port : un seul programme à la fois peut l'écouter. Votre programme
   fermé, tapez :
    - **Windows**, dans une invite de commandes : `netstat -ano -p udp | findstr :8000`
    - **macOS**, dans le Terminal : `lsof -nP -iUDP:8000`

    Une ligne veut dire qu'un autre programme écoute là : fermez-le, ou choisissez un autre port, dans votre programme et
    dans easyOSC.
4. Laissez passer l'OSC par le pare-feu :
    - **Windows** : la première fois que votre programme écoute, Windows demande : autorisez-le sur les **réseaux
      privés**. Le Wi-Fi doit être un réseau privé : Paramètres › Réseau et Internet › Wi-Fi › le réseau › **Type de
      profil réseau : Privé**. Sur un réseau public, Windows bloque ce qui arrive.
    - **macOS** : Réglages Système › Réseau › Coupe-feu : s'il est activé, dans **Options**, réglez votre programme sur
      **Autoriser les connexions entrantes**.

## 3. Dans easyOSC { #3-in-easyosc }

1. Ouvrez ⚙️ et la tuile **OSC**.

    ![](../images/fr/tutorials/send-osc-1.webp){ .phone-shot .below }
2. **ADRESSE IP** : tapez l'adresse de l'ordinateur, ou laissez la loupe
   [la trouver](../settings/osc.md#find-the-computer-the-scan).
3. **PORT D'ENVOI** : tapez le port de votre programme.
4. Activez **ENVOYER L'OSC**.

Tapez l'adresse propre de l'ordinateur : une adresse de [broadcast](../glossary.md#broadcast) (qui finit par `.255`)
arrive en retard et par paquets en Wi-Fi.

## 4. Vérifier que ça sort { #4-check-that-it-goes-out }

1. Bougez un élément sur **MON LAYOUT**, puis rouvrez la tuile

    ![](../images/fr/tutorials/send-osc-2.webp){ .phone-shot .below }
   **OSC** : son cadre montre les derniers messages partis sur le réseau, le plus récent en haut. Rien : ENVOYER L'OSC
   est coupé.
2. Cliquez sur **VÉRIFIER LES CONNEXIONS**, en haut de ⚙️. Sa

    ![](../images/fr/tutorials/send-osc-3.webp){ .phone-shot .below }
   ligne OSC dit si une machine répond à cette adresse :

| La ligne OSC dit | Que faire |
| --- | --- |
| *... est sur le réseau* | la machine est là : si votre programme ne voit rien, vérifiez son port et son entrée OSC |
| *personne à ... sur ce réseau* | une mauvaise adresse, ou l'ordinateur est éteint ou en veille |
| *... est derrière un routeur* | le téléphone et l'ordinateur ne sont pas sur le même réseau : retour à l'étape 1 |
| *n'envoie pas (ENVOYER L'OSC)* | activez ENVOYER L'OSC |

## 5. Vérifier que ça arrive { #5-check-that-it-arrives }

1. Fermez votre programme et lancez un moniteur OSC sur l'ordinateur (un petit programme qui montre chaque message OSC
   qui arrive sur un port), sur le même port.
2. Bougez un élément. Ses messages s'affichent : le réseau est bon, regardez les réglages de votre programme. Rien :
   retour au pare-feu et au réseau.
3. Votre programme reçoit mais rien ne bouge : comparez les adresses. easyOSC envoie `/easyOSC/FADER`, le
   [CHEMIN RACINE](../osc/messages.md#the-address) puis le nom de l'élément, majuscules comprises : beaucoup de programmes
   distinguent `/fader` de `/FADER`.

## Toujours rien { #still-nothing }

- Essayez le point d'accès du téléphone : l'ordinateur rejoint le Wi-Fi du téléphone lui-même, sans rien entre eux.
- Ou un câble USB, par [easyOSCNode](connect-node.md).

## Tutoriel vidéo { #video-tutorial }

Tout le tutoriel en deux minutes, sur le téléphone : chaque étape écrite en bas, un cercle ambre là où le doigt touche.

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../../videos/en/send-osc.mp4"></video>
