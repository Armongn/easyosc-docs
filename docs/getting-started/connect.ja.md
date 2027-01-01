---
translated: 3fc3402b
---

# パソコンのソフトに OSC を送る { #send-osc-to-a-program }

easyOSC はネットワーク経由で、ソフトを実行中のコンピューターに OSC を送ります。端末とコンピューターを同じネットワークに接続してください。

## コンピューター側の準備 { #on-the-computer }

1. ソフトで OSC 入力を有効にします。
2. 受信ポートの番号を控えます。
3. コンピューターの[**IP アドレス**](../glossary.md#ip-address)（例 `192.168.1.20`）を確認します。

## easyOSC 側の設定 { #in-easyosc }

1. ⚙️ で **OSC** タイルを開きます。
2. 「IP アドレス」にコンピューターのアドレスを入力します。
3. 「送信ポート」にソフトの受信ポートを入力します。
4. 「ルートパス」はすべての送信アドレスの先頭部分です。初期値は `/easyOSC` です。詳しくは「[OSC メッセージ](../osc/messages.md#the-address)」をご覧ください。
5. 「OSC を送信」をオンにします。
6. ⚙️ 上部の「接続を確認」をタップします。接続ごとに正常なら緑、改善の余地があれば黄、失敗なら赤で表示されます。OSC では送信の有無と指定先に機器があるかを確認します。

!!! tip "コンピューター固有のアドレスを使う"
    末尾が `.255` の[ブロードキャスト](../glossary.md#broadcast)アドレスは全機器に届きますが、Wi-Fi では遅れた OSC がまとめて届きがちです。入力すると警告が出ます。

## ソフトからの返信を受け取る { #messages-back-from-the-program }

一部のエレメントは[EDIT ウィンドウ](../layouts/edit-window.md)で「OSC フィードバックを受信」をオンにすると返信に追従します。[**RECEIVER**](../elements/receiver.md) は届いた OSC を表示します。ソフト側の送信先を端末のアドレスと OSC タイルの「受信ポート」に合わせます。

## ネットワークがない場合や OSC が遮断される場合 { #no-network-or-a-network-that-blocks-osc }

無料の Windows ソフト [**easyOSCNode**](../glossary.md#easyoscnode) を使うと、Wi-Fi、USB ケーブル、Bluetooth 経由で端末からの送信をコンピューターで中継できます。
