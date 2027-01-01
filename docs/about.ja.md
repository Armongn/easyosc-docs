---
translated: 3fc3402b
---

# easyOSC について { #about }

--8<-- "_generated/updated-ja.md"

easyOSC の開発者は **Vincent Le Moigne** です。[www.vincentlemoigne.com](https://www.vincentlemoigne.com)

ショーやプロジェクションマッピング、インタラクティブな展示のプログラムを組むとき、動作確認用の小さな[レイアウト](layouts/edit.md)をすぐ作れると便利です。それが easyOSC を作り始めたきっかけでした。現場を重ねるたびに、必要な機能を加えてきました。

- どんな [OSC](settings/osc.md) メッセージでも好きな相手に簡単に送る
- [TCP](elements/tcp.md) で映像マトリクスの入出力を切り替える
- [DMX](settings/dmx.md) で照明器具を操作する
- DMX、OSC、[MIDI](glossary.md#midi) を[マルチキャスト](glossary.md#multicast)で送り、複数のメディアサーバーを同時に操作する。このために中継用の [NODE](node/index.md) を開発しました。
- コンピューターを出入りする DMX、[MIDI](glossary.md#midi)、OSC、[GAMEPAD](node/gamepad.md) の信号を[監視](node/monitor.md)する。よく使う [Protokol](https://hexler.net/protokol)、[ArtNetominator](https://www.lightjams.com/artnetominator/)、[rtpMIDI](https://www.tobias-erichsen.de/software/rtpmidi.html)、[loopMIDI](https://www.tobias-erichsen.de/software/loopmidi.html) などの機能を、無料で[ダウンロード](downloads/software.md#easyoscnode)できる NODE にまとめました。特に便利なのは [Art-Net](glossary.md#art-net) や [sACN](glossary.md#sacn) の[全ユニバース](node/monitor.md#everything)を一目で確認できることです。
- 端末を [Bluetooth](tutorials/bluetooth.md) キーボードやマウスにして、キーの組み合わせで OBS を起動したり、コンピューターを遠隔操作したりする
- 端末の[赤外線](elements/infrared.md) LED や PJLink でプロジェクターやモニターの電源を切る
- 端末の[センサー](sensors/index.md)を活用する。例えば超音波のドップラー効果を使えば、端末でテルミンを演奏できます。
- LAN を[スキャン](settings/osc.md#find-the-computer-the-scan)し、VLAN をまたいで機器を素早く見つける

機能が増えても迷わず使えるよう、構成を分かりやすく整理してきました。誰でも使えるようにする最後の仕上げがこのマニュアルです。気に入っていただければ幸いです。

自分のために一つずつ作った小さな道具が集まり、今ではいろいろな現場で役立つ easyOSC になりました。
