---
sources:
  - easyOSC/Platforms/Android/MainApplication.cs
  - easyOSC/Platforms/Android/AndroidManifest.xml
  - easyOSC/Services/NodeDownload.cs
checked: 605bee80
---

# Politique de confidentialité

Pour **easyOSC** et **easyOSC Pro** sur Android, **easyOSC pour Windows** et **easyOSCNode**, faits par Vincent Le Moigne et proposés « en l'état ».
*Dernière mise à jour : 14 décembre 2026.*

<div class="grid cards" markdown>

-   :material-account-off-outline:{ .lg .middle } **Pas de compte**

    Pas d'inscription, pas de publicité, pas de statistiques dans l'app.

-   :material-server-off:{ .lg .middle } **Pas de serveur**

    Rien de ce que vous faites dans easyOSC ne nous est envoyé.

-   :material-cellphone-lock:{ .lg .middle } **Sur votre appareil**

    Vos layouts et vos réglages restent chez vous.

-   :material-hand-pointing-right:{ .lg .middle } **Vous choisissez**

    Il n'envoie que ce que vous réglez, là où vous le décidez.

</div>

## Ce qui reste sur votre appareil

Vos layouts, réglages, images, vidéos, thèmes et adresses récentes restent sur votre téléphone ou votre ordinateur. Les mots de passe (un
projecteur, un appareil TCP) sont gardés dans le stockage sécurisé du système, et ne sont envoyés qu'à cet appareil.

!!! info "La sauvegarde d'Android, easyOSC Pro seulement"
    Si la sauvegarde est activée dans les réglages de votre téléphone, Android copie vos réglages, layouts et thèmes d'easyOSC sur **votre
    propre** compte Google, et vers un nouveau téléphone quand vous en changez. Les images, les vidéos, les journaux et les mots de passe
    n'en font pas partie. Vous pouvez la désactiver dans les réglages d'Android. L'édition gratuite n'est pas sauvegardée.

## Ce qu'easyOSC envoie

| Quoi | Où |
| --- | --- |
| **OSC, DMX, MIDI, TCP, infrarouge** | aux adresses et aux appareils que vous réglez, normalement sur votre propre réseau |
| **Bluetooth** | à l'ordinateur que vous appairez, et à aucun autre |
| **SCAN RÉSEAU** | quand vous touchez SCANNER, il demande aux adresses de votre réseau qui elles sont. Leurs noms et leurs adresses s'affichent à l'écran et ne quittent jamais votre réseau. |
| **Le NODE** | un téléphone que vous appairez donne à cet ordinateur son nom, un identifiant créé pour l'appairage et la taille de son écran. RÉVOQUER met fin à son accès. |

**L'OSC reçu** n'est écouté que si PORT DE RÉCEPTION est activé. Il fait bouger vos contrôles et n'est jamais stocké.

## Quand il va sur Internet

Seulement dans ces cas. Comme pour toute requête web, le site contacté voit votre adresse IP.

| Quoi | Quand | Qui répond |
| --- | --- | --- |
| **FEED** | quand vous le touchez, et à l'intervalle choisi | l'adresse web que vous avez tapée |
| **Les polices chinoises, japonaises et coréennes** | quand vous en choisissez une | GitHub |
| **Le téléchargement d'easyOSCNode** | quand vous touchez son lien | GitHub |
| **L'annonce d'une nouvelle version** | une fois par jour au plus, pour une app installée depuis Play | Google Play |

## Les autorisations sur Android

| Autorisation | À quoi elle sert |
| --- | --- |
| :material-wifi: **Réseau, Wi-Fi** | à envoyer et recevoir ce qui est décrit plus haut |
| :material-bluetooth: **Bluetooth** | à servir de manette, de clavier ou de souris à un ordinateur que vous appairez, et à envoyer de l'OSC. easyOSC ne cherche pas les appareils à proximité. |
| :material-bell-outline: **Notifications** | à montrer qu'easyOSC reste connecté en arrière-plan, et à vous laisser l'arrêter |
| :material-microphone-outline: **Microphone**, Pro seulement | aux capteurs **SON** et **DOPPLER ULTRASONS**, si vous en choisissez un pour un contrôle |
| :material-screen-rotation: **Capteurs de mouvement et de lumière** | à faire bouger un contrôle, si vous le réglez ainsi |
| :material-vibrate: **Vibration** | au retour sous le doigt, si vous l'activez |

!!! note "Le microphone"
    Il est demandé quand vous choisissez un de ces deux capteurs, jamais au lancement. Le son est analysé en mémoire pendant que l'app est à
    l'écran : **rien n'est enregistré, gardé ni envoyé**. Seule la valeur obtenue part, là où vous le décidez.

easyOSC n'accède ni à votre position, ni à vos contacts, ni à votre agenda. Il n'ouvre un fichier, une image ou une vidéo que si vous le choisissez vous-même.

## Sur un ordinateur

- **easyOSC pour Windows** garde tout dans votre dossier d'utilisateur Windows. Le déverrouiller avec votre téléphone utilise un code tiré
  de l'identifiant de votre ordinateur : rien ne passe par Internet.
- **easyOSCNode** transmet ce que vos téléphones envoient. Son MONITEUR montre l'OSC, le DMX et le MIDI qui arrivent à cet ordinateur, et ne
  les garde que si vous les enregistrez vous-même.

## Ce que fait Google

- **Le paiement** : easyOSC Pro s'achète une seule fois sur Google Play. Google s'occupe de tout : nous ne voyons jamais vos données de paiement.
- **Le scanner de QR codes** est celui de Google : les services Google Play ouvrent l'appareil photo et donnent à easyOSC le code lu, jamais l'image.
- **Google Play** donne à chaque développeur des totaux anonymes, comme les installations et les plantages, venant des utilisateurs qui l'ont
  accepté auprès de Google. Ils ne nous disent pas qui vous êtes.

## Journaux, e-mails, enfants, ce site

- **Les journaux** : easyOSC garde un journal technique sur votre appareil pour aider à trouver une panne. Il peut contenir des adresses de
  votre réseau. Il ne quitte votre appareil que si vous l'envoyez vous-même.
- **Si vous nous écrivez**, votre e-mail ne sert qu'à vous répondre.
- **Les enfants** : easyOSC est fait pour un public général et professionnel, et ne collecte les données personnelles de personne.
- **Ce site** n'a pas de statistiques. Il est hébergé par GitHub et utilise des polices de Google, qui voient votre adresse IP comme tout site web.

## Changements et contact

Tout changement est publié sur cette page, avec sa date. Vos questions : [vincent.armongn@gmail.com](mailto:vincent.armongn@gmail.com).
