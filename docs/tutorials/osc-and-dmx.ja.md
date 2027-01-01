---
sources:
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: 3725c96f
translated: 3fc3402b
---

# ![](../images/en/icons/osc.png){ .add-icon } 同じ信号を OSC と DMX で送る { #the-same-signal-in-osc-and-dmx }

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

同じエレメントからソフトへ OSC、照明へ DMX（[Art-Net](../glossary.md#art-net) または [sACN](../glossary.md#sacn)）を同時送信できます。ここでは[コンパス付きホイール](wheel-on-compass.md)で灯体のパンも動かします。

## DMX を有効にする { #switch-on-dmx }

1. ⚙️ の DMX タイルを開きます。

    ![](../images/en/tutorials/osc-and-dmx-1.webp){ .phone-shot .below }
2. Art-Net または sACN を選びます。
3. Art-Net ではノードのアドレスか、全ノード宛ての `255.255.255.255` を入力します。sACN では空欄で[ユニバース](../glossary.md#universe)の[マルチキャスト](../glossary.md#multicast)アドレス宛てになります。
4. 「DMX を送信」をオンにします。

OSC もそのまま動作します（[OSC の送信設定](../getting-started/connect.md)）。

## ホイールをパッチする { #patch-the-wheel }

1. 「マイレイアウト」で EDIT をタップし、ホイールをダブルタップします。
2. DMX のチャンネルに灯体のパンの番号（1～512）を入力します。

    ![](../images/en/tutorials/osc-and-dmx-2.webp){ .phone-shot .below }
3. ユニバースは空欄にして [⚙️ DMX](../settings/dmx.md) の設定を使います。
4. 細かく動かすには 16 ビットをオンにします。指定チャンネルとその次の 2 つを使います。
5. 「更新」、EDIT の順にタップします。

端末を持って向きを変えると、ホイールは OSC の `/easyOSC/HEADING` と指定チャンネルの DMX レベルを同時に送ります。

!!! tip "1 チャンネルに 1 エレメント"
    チャンネルが重複すると画面に表示されます。最後の送信値が有効です。
