---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Models/ElementBuild.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/knob.png){ .add-icon } KNOB（ノブ） { #knob }

<div class="element-top" markdown>
![KNOB](../images/en/elements/knob.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/knob-osc.webp){ .window-part }](../images/en/elements/knob-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/knob-misc.webp){ .window-part }](../images/en/elements/knob-misc.webp)
</div>

卓の回転つまみと同じように、両端で止まる円弧上で 1 つの値を調整します。

## 操作方法 { #play-it }

リングに指を置いて中心の周りを回すと、指針が追従し両端で止まります。

## 送信内容 { #what-it-sends }

[FADER](fader.md) と同様、標準は 0～1 の小数です。整数と小数の形式で MIN～MAX も送れます（[OSC メッセージ](../osc/messages.md#the-values-form)）。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **MIN**, **MAX** | 表示範囲。整数または小数形式での送信範囲にもなります。 |
| **デフォルト** | 初期位置と [RESET](reset.md) で戻る位置 |
| **離すと戻る** | 指を離すと初期位置に戻ります。オフならその場に残ります。 |
| **フォーカスを保持** | オンならノブ上で触れ始めた指に追従 |
| **OSC フィードバックを受信** | 同じアドレスの受信値で回転し、送り返しません。 |

## DMX、MIDI、センサー { #dmx-midi-and-sensors }

| | |
| --- | --- |
| **DMX** | 1 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 2）。[⚙️ DMX](../settings/dmx.md) を参照 |
| [**MIDI**](../glossary.md#midi) | [easyOSCNode](../glossary.md#easyoscnode) 経由で CC を 0～127 で送信 |
| **センサー** | センサーで回転できます。中央の丸いボタンが SENSOR ON / OFF です。 |
