# À propos

--8<-- "_generated/updated-fr.md"

easyOSC est fait par **Vincent Le Moigne** - [www.vincentlemoigne.com](https://www.vincentlemoigne.com).

J'ai commencé à développer easyOSC parce que j'ai souvent besoin de petits [layouts](layouts/edit.md) rapides pour tester des choses pendant que je programme des spectacles, des mappings ou
des installations interactives. Puis, projet après projet, j'ai ajouté les fonctions dont j'avais besoin :

- envoyer n'importe quel message [OSC](settings/osc.md) à n'importe qui, facilement ;
- envoyer des messages aux matrices vidéo pour commuter les entrées et les sorties en [TCP](elements/tcp.md) ;
- envoyer du [DMX](settings/dmx.md) aux projecteurs pour piloter les lumières ;
- router des messages DMX, OSC ou [MIDI](glossary.md#midi) en [multicast](glossary.md#multicast) pour piloter plusieurs serveurs média à la fois, j'ai
  pour cela développé le [NODE](node/index.md) afin de relayer les messages ;
- utiliser mon téléphone comme clavier et souris [Bluetooth](tutorials/bluetooth.md) et simuler des combinaisons de touches pour lancer mon OBS ou
  piloter mon ordinateur à distance ;
- éteindre des vidéoprojecteurs ou des écrans avec la diode [infrarouge](elements/infrared.md) de mon téléphone, ou en PJLink ;
- faire des [capteurs](sensors/index.md) de mon téléphone des outils interactifs, comme le Doppler à ultrasons qui permet de jouer du thérémine
  avec son téléphone ;
- un [scan](settings/osc.md#find-the-computer-the-scan) du réseau local pour trouver vite les machines distantes, à travers les VLAN.

Le tout en gardant une architecture claire et structurée, pour qu'il reste facile à utiliser. Cette documentation est la
dernière étape pour rendre l'app accessible à tous, et j'espère qu'elle vous plaira.

Bref, une foule de petites choses que j'ai d'abord développées pour moi parce que j'en avais besoin, et qui font au bout
du compte d'easyOSC un vrai couteau suisse.
