---
sources:
  - easyOSC/Services/PhoneRelay.cs
  - easyOSC/Models/EchoMemory.cs
  - easyOSC/Services/AppState.cs
  - easyOSC/Views/SettingsPage.Dmx.cs
  - easyOSC/Lang/windows/settings.txt
checked: 6b44f383
---

# ![](../images/en/icons/osc.png){ .add-icon } Un téléphone en relaie un autre

!!! abstract "Tutoriel"
    Pas à pas, du début à la fin. Chaque réglage utilisé est expliqué dans la [documentation](../index.md).

Le téléphone A envoie son OSC au téléphone B, et B le transmet à votre programme avec le sien. Ici **A** est le
téléphone que vous tenez, **B** celui qui atteint l'ordinateur.

## 1. B atteint l'ordinateur { #1-b-reaches-the-computer }

1. Sur B, réglez ⚙️ **OSC** comme dans [Envoyer de l'OSC à une machine distante](send-osc.md) : l'**ADRESSE IP** de
   l'ordinateur, le **PORT D'ENVOI** de votre programme, **ENVOYER L'OSC** activé.
2. Bougez un élément sur B : votre programme le reçoit. Sinon, d'abord les vérifications de ce tutoriel.

## 2. B écoute et relaie { #2-b-listens-and-relays }

1. Sur B, dans la tuile **OSC**, cochez **PORT DE RÉCEPTION** : `9000` par défaut. Il peut avoir le même numéro que le
   PORT D'ENVOI.
2. Cochez **RELAYER CE QUI ARRIVE**, à la fin de la tuile. Sa ligne dit : *Chaque message OSC reçu repart tel quel vers
   les adresses ci-dessus, jamais vers son expéditeur.*
3. Notez l'adresse de B, sur la tuile ⚙️ **À PROPOS** : `192.168.1.35` par exemple.

## 3. A envoie à B { #3-a-sends-to-b }

1. Sur A, dans ⚙️ **OSC** : l'adresse de B en **ADRESSE IP** (`192.168.1.35`), le PORT DE RÉCEPTION de B en
   **PORT D'ENVOI** (`9000`).
2. **CHEMIN RACINE** : `/phoneA` par exemple, pour que votre programme distingue les messages de A de ceux de B.
3. Activez **ENVOYER L'OSC**.

## 4. Vérifier { #4-check-it }

1. Bougez un élément sur A.
2. Sur B, ouvrez la tuile **OSC** : la ligne sous RELAYER CE QUI ARRIVE dit maintenant où ça va et combien :
   `192.168.1.40 → 192.168.1.20:8000 · messages relayés : 12`.
3. Dans votre programme, les messages de A arrivent (`/phoneA/...`) avec ceux de B.

| La ligne de B dit | Que faire |
| --- | --- |
| *Activez d'abord le PORT DE RÉCEPTION.* | cochez PORT DE RÉCEPTION sur B |
| *Démarre avec ENVOYER L'OSC.* | activez ENVOYER L'OSC sur B |
| sa première phrase, sans compte | rien n'arrive à B : vérifiez l'ADRESSE IP, le PORT D'ENVOI et ENVOYER L'OSC de A, et que les deux téléphones sont sur le même réseau |
| un compte, mais rien dans votre programme | B relaie : vérifiez l'ADRESSE IP et le PORT D'ENVOI de B, et le pare-feu de l'ordinateur, comme dans [Envoyer de l'OSC à une machine distante](send-osc.md) |

## Bon à savoir { #good-to-know }

- Les messages de B passent d'abord : relayer ne les fait jamais attendre.
- Avec une seule adresse sur B, ce que votre programme renvoie à B n'est pas transmis à A.
- Le même message envoyé à B par deux machines à moins d'une seconde d'écart : le second est pris pour un écho et n'est pas
  transmis. Deux relais face à face ne bouclent pas.
- Donnez à B l'adresse de l'ordinateur, pas une adresse qui finit par .255 : avec celle-là, A reçoit ses propres messages.
- Ce qui arrive à B par easyOSCNode n'est pas transmis.

!!! tip "Pas de réseau pour A"
    A peut rejoindre le point d'accès de B quand B atteint l'ordinateur autrement : par un câble (adaptateur USB vers
    Ethernet), ou en Wi-Fi s'il sait le partager en même temps (pas tous les téléphones). A envoie alors à l'adresse du
    point d'accès de B, sur ⚙️ **À PROPOS** de B.
