---
sources:
  - easyOSC/Controls/XYPadView.cs
  - easyOSC/Lang/elements/xypad.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/xy-pad.png){ .add-icon } X/Y PAD（XY パッド） { #xy-pad }

<div class="element-top" markdown>
![X/Y PAD](../images/en/elements/xy-pad.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/xy-pad-osc.webp){ .window-part }](../images/en/elements/xy-pad-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/xy-pad-misc.webp){ .window-part }](../images/en/elements/xy-pad-misc.webp)
</div>

正方形のパッドで横の X と縦の Y（上が 1）を操作します。カメラの位置や音像の定位を変えたり、Bluetooth で PC のトラックパッドにしたりできます。

## 操作方法 { #play-it }

触れた場所に点が移り、指を追います。右上に X と Y が表示されます。

## 送信内容 { #what-it-sends }

標準は 0～1 の小数 2 個を 1 通で同時に送ります（`/easyOSC/XY_PAD 0.25 0.8`）。各軸の値はフェーダーと同じ形式です（[OSC メッセージ](../osc/messages.md#the-values-form)）。別々の宛先へ送るには「[複数のメッセージ](../osc/messages.md#several-messages)」をご覧ください。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **MIN X**, **MAX X** · **MIN Y**, **MAX Y** | 各軸の表示範囲。整数または小数形式での送信範囲にもなります。 |
| X・Y のデフォルト | 点の初期位置と [RESET](reset.md) で戻る位置 |
| **離すと戻る** | 離すと初期位置に戻ります。 |
| **OSC フィードバックを受信** | 受信値で点を動かし、送り返しません。 |
| **トラックパッドとして使う** | Bluetooth でポインターを操作。タップでクリック、2 本指タップで右クリック、2 本指ドラッグでスクロール。使用中は OSC を送りません。 |
| **マウスの速度** | ポインター速度（0.3～4.0 倍） |
| **トラックパッドにマウスボタンを表示** | 下端に左右のボタンを表示。片方を押したまま別の指で動かすとドラッグできます。 |

## DMX、MIDI、センサー { #dmx-midi-and-sensors }

| | |
| --- | --- |
| **DMX** | X、Y の順に 2 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 4）。[⚙️ DMX](../settings/dmx.md) を参照 |
| [**MIDI**](../glossary.md#midi) | [easyOSCNode](../glossary.md#easyoscnode) 経由で CC を 2 つ送信。指定番号が X、その次が Y |
| **センサー** | 端末の傾きや動きで操作。「軸」が「すべて」なら 1 つのセンサーで両軸、「個別」なら軸ごとに指定します。SENSOR ON / OFF はパッドの下です。 |
