---
sources:
  - easyOSC/Controls/ReceiverView.cs
  - easyOSC/Lang/elements/receiver.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/receiver.png){ .add-icon } RECEIVER（レシーバー） { #receiver }

<div class="element-top" markdown>
![RECEIVER](../images/en/elements/receiver.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/receiver-osc.webp){ .window-part }](../images/en/elements/receiver-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/receiver-misc.webp){ .window-part }](../images/en/elements/receiver-misc.webp)
</div>

ソフトから届くキュー名、レベル、時刻などを表示します。自身は送信しません。

## 受信の仕組み { #how-it-listens }

「OSC を送信」がオンの間、[⚙️ OSC](../settings/osc.md#port-and-root-path) の受信ポートで待ち受けます。

| 設定 | 表示内容 |
| --- | --- |
| 全受信表示オフ | 自分のアドレス（ルートパスと名前、または手入力したアドレス）に届いた最新のメッセージ |
| 全受信表示オン | アドレスを問わず 1 通 1 行で表示。最新が下。新規作成時はオン |

「送信内容」に「OSC 送信中はポート 9000 で /easyOSC/RECEIVER を受信」のように待ち受け先が表示されます。

受信値で別のフェーダーなどを動かすには、そのエレメントの「OSC フィードバックを受信」を使います。
