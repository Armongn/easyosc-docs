---
sources:
  - easyOSC/Controls/PadButton.cs
  - easyOSC/Views/EditControlPopup.Grid.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/elements/grid.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/toggle.png){ .add-icon } TOGGLE（トグル） { #toggle }

<div class="element-top" markdown>
![TOGGLE](../images/en/elements/toggle.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/toggle-osc.webp){ .window-part }](../images/en/elements/toggle-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/toggle-misc.webp){ .window-part }](../images/en/elements/toggle-misc.webp)
</div>

タップするたびにオンとオフを切り替えるスイッチです。[TRIGGER](trigger.md) と区別できるよう通常は枠がありません。

## 操作方法 { #play-it }

タップで点灯し、もう一度タップすると消灯します。

## 送信内容 { #what-it-sends }

点灯時に ON、消灯時に OFF（標準 `1.0` と `0.0`）を送ります。`1 / 0`、`"true" / "false"`、`"on" / "off"`、OSC 型 `T / F`、任意の 2 値、引数なしは「[OSC メッセージ](../osc/messages.md#the-values-form)」を参照してください。「+ 引数」で加えた固定引数はタップで ON、OFF、両方を選べます。カスタム形式では ON と OFF の値が専用欄に表示されます。

「+ メッセージ」で同時送信を追加します。2 通目以降はアドレス末尾にサフィックスを付けられます（例 `/easyOSC/TOGGLE/led`）。空欄なら同じ宛先です。引数は新規トグルと同じで、✕ で削除できます。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| 初期状態（ON / OFF） | 開始時と [RESET](reset.md) 時の状態。常に瞬時に切り替わります。 |
| **OSC フィードバックを受信** | 同じアドレスの受信値で点灯・消灯し、送り返しません。「点灯させる値」を有効にすると ON 時の値が入り、一致で点灯、それ以外で消灯します。「学習」で受信した先頭の引数も使えます。受信テキスト表示で名前の下に最新の文字列が出ます。 |

## DMX、MIDI、センサー { #dmx-midi-and-sensors }

| | |
| --- | --- |
| **DMX** | 1 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 2）。[⚙️ DMX](../settings/dmx.md) を参照 |
| [**MIDI**](../glossary.md#midi) | [easyOSCNode](../glossary.md#easyoscnode) 経由で点灯時にノートオン、消灯時にノートオフ |
| **センサー** | 「センサーに割り当て」で操作可能 |

## 排他トグル { #exclusive-toggles }

「+ 追加…」の排他トグルで、シーン、カメラ、色のプリセットなどを 1 つだけ選べるグリッドを作れます。EDIT でダブルタップし、グリッド全体または配列内でタップした 1 個を設定します。

| 設定 | 機能 |
| --- | --- |
| 名前のプレフィックス | 共通名の末尾に番号を追加。空なら番号のみ |
| 各ボタンをメッセージにする | ボタン名ごとに個別のアドレスへ送信 |
| 各ボタンを引数にする | 全ボタンが共通アドレスに自分の番号を先頭にして送信 |
| **すべてのボタンを OFF にできる** | オフなら必ず 1 個が点灯し、再度押しても変化しません。 |
| **デフォルト · RESET で ON** | RESET で点灯するボタン、または全消灯 |
| 配列（列 × 行） | 全体の面積を保って各ボタンのサイズを調整。減らすと順序の末尾から削除、増やすと最後のボタンを複製して連番を継続 |
| ボタンの順序と開始位置 | 開始する角と進む方向（縦、横、蛇行）を指定 |
| **最初のチャンネル** | DMX の開始位置。指定した順に各ボタンへ 1 チャンネルずつ割り当て |

個別に指定した名前やチャンネルはそのボタンに残ります。グリッド全体の改名で個別名は上書きされますが、順序や配列を変えても個別チャンネルは維持されます。
