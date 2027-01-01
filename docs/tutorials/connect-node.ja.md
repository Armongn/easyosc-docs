---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: 78cd3c28
translated: 3fc3402b
---

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

# ![](../images/en/icons/node.png){ .add-icon } NODE に接続する { #connect-the-node }

![コンピューターで端末の接続を待つ easyOSCNode](../images/en/node/window.webp){ .pc-shot }

[NODE](../settings/node.md)（[easyOSCNode](../glossary.md#easyoscnode)）は端末からの送信を Windows PC で中継します。Wi-Fi のない本番用の有線回線など、PC が接続しているネットワークを使えます。

## インストール { #install-it }

1. 端末の ⚙️ → NODE から Windows 版 NODE をダウンロードするか、リンクを PC に共有します。
2. PC で **easyOSCNode.exe** を起動します。時計の隣で接続を待ちます。

## Wi-Fi でペアリング { #pair-over-wi-fi }

1. 端末と PC を同じ Wi-Fi に接続します。
2. ![ペアリングコード](../images/en/tutorials/connect-node-2.webp){ .pc-shot } PC に Wi-Fi ペアリングの要求とコードが表示されます。端末と同じコードであることを確認し、両方で承認します。
3. または PC の「端末を追加」で QR を表示し、端末の ⚙️ → NODE →「NODE のペアリング」→「QR をスキャン」で読み取ります。

## USB ケーブルで接続 { #over-a-usb-cable }

1. 端末と PC をケーブルでつなぎます。
2. Android 設定のアクセスポイントと[テザリング](../glossary.md#tethering)で USB テザリングを有効にします。
3. NODE を起動すると自動で接続します。

## 接続後 { #then }

![端末を接続した NODE](../images/en/node/phone.webp){ .pc-shot }

⚙️ の NODE タイルに接続済みと出ます。NODE で送信内容と宛先を確認し、一時停止できます。端末の登録済み PC 一覧で再接続や登録解除ができます。

<div class="clear"></div>

## 中継内容を確認する { #see-what-goes-through }

![NODE のモニター](../images/en/node/dmx.webp){ .pc-shot }

モニターで OSC、DMX、MIDI、ゲームパッドの送受信をリアルタイムで確認します。何も届かない場合はオレンジの行に理由が表示されます（[モニターの詳細](../node/monitor.md)）。
