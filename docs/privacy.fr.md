---
sources:
  - easyOSC/Platforms/Android/MainApplication.cs
  - easyOSC/Platforms/Android/AndroidManifest.xml
  - easyOSC/Services/NodeDownload.cs
checked: 5170d0cc
---

# Politique de confidentialité

*Dernière mise à jour : 14 décembre 2026*

Cette politique couvre **easyOSC** (gratuit) et **easyOSC Pro** (payant) pour Android, **easyOSC pour Windows** et **easyOSCNode**. Tous les quatre sont faits par Vincent Le Moigne et proposés « en l'état ».

## En bref

- Pas de compte, pas de statistiques, pas de publicité.
- easyOSC n'a pas de serveur : rien de ce que vous y faites ne nous est envoyé.
- Il n'envoie que ce que vous réglez, aux adresses que vous choisissez.

## Ce qui reste sur votre appareil

Vos layouts, réglages, images, vidéos, thèmes et adresses récentes restent sur votre téléphone ou votre ordinateur. Les mots de passe (un projecteur, un appareil TCP) sont gardés dans le stockage sécurisé du système et ne sont envoyés qu'à cet appareil.

**La sauvegarde d'Android, easyOSC Pro seulement.** Si la sauvegarde est activée dans les réglages de votre téléphone, Android copie vos réglages, layouts et thèmes d'easyOSC sur **votre** compte Google, et vers un nouveau téléphone quand vous en changez. Les images, les vidéos, les journaux et les mots de passe n'en font pas partie. Vous pouvez la désactiver dans les réglages d'Android. L'édition gratuite n'est pas sauvegardée.

## Ce qu'easyOSC envoie, et où

- **OSC, DMX, MIDI et TCP** partent aux adresses et aux appareils que vous indiquez, normalement sur votre propre réseau local.
- **L'OSC reçu** n'est écouté que si PORT DE RÉCEPTION est activé. Il s'affiche sur vos contrôles et n'est jamais stocké.
- **Le Bluetooth** ne va qu'à l'ordinateur que vous appairez.
- **Le SCAN RÉSEAU** demande aux adresses de votre réseau local qui elles sont, quand vous touchez SCANNER : il affiche leurs noms et leurs adresses à l'écran, et ne les envoie nulle part ailleurs.
- **Le NODE** : un téléphone que vous appairez avec easyOSCNode donne à cet ordinateur son nom, un identifiant créé pour cet appairage et la taille de son écran. Ils restent sur cet ordinateur, et RÉVOQUER retire le téléphone.

## Quand il va sur Internet

Seulement pour ce qui suit. Comme pour toute requête web, le site contacté voit votre adresse IP :

- **FEED** : lit l'adresse web que vous lui donnez, quand vous le touchez et à l'intervalle choisi.
- **Les polices** : une police chinoise, japonaise ou coréenne, absente de l'app, est téléchargée depuis GitHub quand vous la choisissez.
- **easyOSCNode** : son lien de téléchargement demande la dernière version à GitHub quand vous le touchez.
- **Google Play** : signale à l'app qu'une mise à jour existe, pour une app installée depuis Play.

## Les autorisations sur Android

| Autorisation | À quoi elle sert |
| --- | --- |
| **Réseau et Wi-Fi** | à envoyer et recevoir ce qui est décrit plus haut |
| **Bluetooth** | à servir de manette, de clavier ou de souris à un ordinateur que vous appairez, et à envoyer de l'OSC. easyOSC ne cherche pas les appareils à proximité. |
| **Notifications** | à montrer qu'easyOSC reste connecté en arrière-plan, et à vous laisser l'arrêter |
| **Microphone**, easyOSC Pro seulement | à deux capteurs, **SON** et **DOPPLER ULTRASONS**, et seulement si vous en choisissez un pour un contrôle. Le son est analysé en mémoire pendant que l'app est à l'écran : rien n'est enregistré, gardé ni envoyé. Seule la valeur obtenue part, là où vous le décidez. Elle est demandée quand vous choisissez le capteur, jamais au lancement. |
| **Capteurs de mouvement et de lumière** | à piloter un contrôle, si vous le réglez ainsi |
| **Infrarouge** | à envoyer les codes de la télécommande INFRAROUGE |
| **Vibration** | au retour sous le doigt, si vous l'activez |

easyOSC n'accède ni à votre position, ni à vos contacts, ni à votre agenda. Il n'ouvre un fichier, une image ou une vidéo que si vous le choisissez vous-même, dans le sélecteur de fichiers de votre appareil.

**Le scanner de QR codes** est celui de Google : les services Google Play ouvrent l'appareil photo et donnent à easyOSC le code lu, jamais l'image.

## Les journaux

easyOSC garde un journal technique sur votre appareil pour aider à trouver une panne. Il peut contenir des adresses de votre réseau local. Il ne quitte votre appareil que si vous le partagez vous-même.

## Sur un ordinateur

- **easyOSC pour Windows** garde tout dans votre dossier d'utilisateur Windows. Le déverrouiller avec votre téléphone utilise un code tiré de l'identifiant de votre ordinateur : rien ne passe par Internet.
- **easyOSCNode** transmet ce que vos téléphones envoient. Son MONITEUR montre l'OSC, le DMX et le MIDI qui arrivent à cet ordinateur ; il ne les garde que si vous les enregistrez vous-même. Son journal technique reste sur cet ordinateur.

## Le paiement

easyOSC Pro s'achète une seule fois sur Google Play. Le paiement est entièrement géré par Google : nous ne voyons jamais vos données de paiement.

## Les enfants

easyOSC est un outil pour un public général et professionnel. Il ne collecte les données personnelles de personne, enfants compris.

## Changements et contact

Tout changement est publié sur cette page, avec sa date. Vos questions : [vincent.armongn@gmail.com](mailto:vincent.armongn@gmail.com).
