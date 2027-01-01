---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
translated: 3fc3402b
---

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

# ![](../images/en/icons/dmx.png){ .add-icon } Art-Net で DMX を送る { #send-dmx-over-art-net }

[Art-Net](../glossary.md#art-net) は [DMX](../glossary.md#dmx) をネットワークでノードに送り、そこから照明の DMX ケーブルに出力します。端末とノードを同じネットワークに置き、[FADER](../elements/fader.md) で調光します。

## Art-Net を有効にする { #switch-on-art-net }

1. ⚙️ の DMX タイルを開きます。

    ![⚙️ DMX, Art-Net](../images/en/tutorials/dmx-artnet-1.webp){ .phone-shot .below }
2. プロトコルで Art-Net を選びます。
3. ノードのアドレスを入力するか、全ノードに送るには `255.255.255.255`（[ブロードキャスト](../glossary.md#broadcast)）を使います。
4. エレメントに指定がない場合の標準ユニバースにはノードの[ユニバース番号](../glossary.md#universe)を指定します。多くの場合は 0 です。
5. 「DMX を送信」をタップします。タイルに `255.255.255.255:6454` などの送信先が出ます。

## フェーダーをパッチする { #patch-a-fader }

1. 自作の[レイアウト](../layouts/edit.md)で EDIT →「+ 追加…」→「フェーダー」を選びます。
2. フェーダーをダブルタップし、DMX のチャンネル欄を開きます。

    ![フェーダーの DMX 設定](../images/en/tutorials/dmx-artnet-2.webp){ .phone-shot .below }
    灯体の調光チャンネル（1～512）を入力します。ユニバースが空欄なら [⚙️ DMX](../settings/dmx.md) の設定を使います。
3. 「更新」、EDIT の順にタップします。

フェーダーを動かすと明るさが変わり、⚙️ の DMX にパッチ済み 1 件と表示されます。

!!! tip "灯体のチャンネルを探す"
    番号が不明なら [FIXTURE TEST](../elements/fixture-test.md) で点灯するまでチャンネルを順に試せます。
