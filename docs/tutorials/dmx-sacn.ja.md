---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
translated: 3fc3402b
---

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

# ![](../images/en/icons/dmx.png){ .add-icon } sACN で DMX を送る { #send-dmx-over-sacn }

[sACN](../glossary.md#sacn)（E1.31）は [DMX](../glossary.md#dmx) を[マルチキャスト](../glossary.md#multicast)で送ります。受信機は必要なユニバースのグループに参加します。卓、メディアサーバー、多くのノードが対応します。

## sACN を有効にする { #switch-on-sacn }

1. ⚙️ の DMX タイルを開きます。

    ![⚙️ DMX, sACN](../images/en/tutorials/dmx-sacn-1.webp){ .phone-shot .below }
2. プロトコルで sACN を選びます。
3. グループ宛てなら受信アドレスは空欄にします。個別アドレスで待ち受ける受信機だけに送る場合は入力します。
4. 優先度は 0～200 です。同じユニバースに 2 台の卓が送ると高い方が優先されます。通常は 100 です。
5. 標準ユニバースを指定します。sACN は 1 から始まります。
6. 「DMX を送信」をタップします。

Art-Net と同様に[フェーダーをパッチ](dmx-artnet.md#patch-a-fader)します。

!!! note "ネットワークの注意点"
    マルチキャストは同じネットワーク内で届きます。Wi-Fi アクセスポイントによっては破棄や遅延が起きます。届かない場合は受信機の個別アドレスか [NODE](connect-node.md) 経由の有線接続を試してください。
