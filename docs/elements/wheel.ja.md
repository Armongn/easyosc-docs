---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/wheel.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/wheel.png){ .add-icon } WHEEL（ホイール） { #wheel }

<div class="element-top" markdown>
![WHEEL](../images/en/elements/wheel.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/wheel-osc.webp){ .window-part }](../images/en/elements/wheel-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/wheel-misc.webp){ .window-part }](../images/en/elements/wheel-misc.webp)
</div>

一周できるリングで、パン、色相、円周上の位置を調整します。

## 操作方法 { #play-it }

リングに指を置き、中心の周りを回します。真上を通過しても位置が飛ばず指に追従します。

## 送信内容 { #what-it-sends }

[FADER](fader.md) と同様、標準は 0～1 の小数です。整数と小数の形式で MIN～MAX も送れます（[OSC メッセージ](../osc/messages.md#the-values-form)）。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **回転数** | MIN から MAX までの回転数。1 で 1 周、4 ならより細かく調整できます。 |
| **MIN**, **MAX** | 表示範囲。整数または小数形式での送信範囲にもなります。 |
| **デフォルト** | 初期位置と [RESET](reset.md) で戻る位置 |
| **離すと戻る** | 指を離すと初期位置に戻ります。 |
| **OSC フィードバックを受信** | 同じアドレスの受信値で回転し、送り返しません。 |

## DMX、MIDI、センサー { #dmx-midi-and-sensors }

| | |
| --- | --- |
| **DMX** | 1 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 2）。[⚙️ DMX](../settings/dmx.md) を参照 |
| [**MIDI**](../glossary.md#midi) | [easyOSCNode](../glossary.md#easyoscnode) 経由で CC を 0～127 で送信 |
| **センサー** | [コンパス](../sensors/compass.md) を割り当てると方位磁針のように回ります（[手順](../tutorials/wheel-on-compass.md)）。中央の丸いボタンが SENSOR ON / OFF です。 |
