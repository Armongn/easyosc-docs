---
sources:
  - easyOSC/Controls/PadButton.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/trigger.png){ .add-icon } TRIGGER（トリガー） { #trigger }

<div class="element-top" markdown>
![TRIGGER](../images/en/elements/trigger.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/trigger-osc.webp){ .window-part }](../images/en/elements/trigger-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/trigger-misc.webp){ .window-part }](../images/en/elements/trigger-misc.webp)
</div>

押したときと離したときに送信するボタンで、GO、キュー、フラッシュに使えます。[TOGGLE](toggle.md) と区別できるよう常に枠が付いています。

## 操作方法 { #play-it }

押している間だけ点灯し、離すと消灯します。

## 送信内容 { #what-it-sends }

標準では同じ[アドレス](../osc/messages.md#the-address)に押すと `1.0`、離すと `0.0` を送ります。「送信内容」には `/easyOSC/TRIGGER ,f 1.0` と `/easyOSC/TRIGGER ,f 0.0` の両方が表示されます。

「値」の[形式](../osc/messages.md#the-values-form)が整数か小数なら次の 2 項目が現れます。

| 設定 | 送信内容 |
| --- | --- |
| MAX（押す） | 押したときの値 |
| MIN（離す） | 離したときの値 |

「+ 引数」で加えた固定引数は、タップして「押す」「離す」「両方」を個別に指定します。可変の「値」は両方で送ります。片方だけなら「送信内容」にその旨が表示されます。

「+ メッセージ」で同時送信を追加します。2 通目以降はアドレス末尾にサフィックスを付けられます（例 `/easyOSC/TRIGGER/led`）。空欄なら同じ宛先です。引数は新規トリガーと同じで、✕ で削除できます。

## 離した後に徐々に下げる { #release }

「その他の設定」の「離す」で、指を離してからカーブに沿って MAX から MIN へ下げる時間を設定します（OSC と DMX、最長 10 秒、0 で即時）。再度押すとすぐ上がります。MIDI ノートは離した瞬間に止まります。RESET、[ナビゲーション](navigation.md)、[MEMORY](memory.md) などの内部操作には適用されません。

## DMX、MIDI、センサー { #dmx-midi-and-sensors }

| | |
| --- | --- |
| **DMX** | 1 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 2）。[⚙️ DMX](../settings/dmx.md) を参照 |
| [**MIDI**](../glossary.md#midi) | [easyOSCNode](../glossary.md#easyoscnode) 経由で押すとノートオン、離すとノートオフ |
| **センサー** | 「センサーに割り当て」で操作可能 |
| **OSC フィードバックを受信** | 同じアドレスで受信すると点滅し、送り返しません。「点灯させる値」を有効にすると押下時の値が入り、一致で点灯、それ以外で消灯します。「学習」で受信した先頭の引数も使えます。受信テキスト表示を有効にすると最新の文字列が名前の下に出ます。 |

## まとめて追加する { #several-at-once }

「+ 追加…」→「コントロールのグリッド…」→「トリガー」で最大 12 × 12 の連番ボタンを配置できます。
