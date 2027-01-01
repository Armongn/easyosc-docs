---
sources:
  - easyOSC/Controls/RadarPadView.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/polar-pad.png){ .add-icon } POLAR PAD（ポーラーパッド） { #polar-pad }

<div class="element-top" markdown>
![POLAR PAD](../images/en/elements/polar-pad.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/polar-pad-osc.webp){ .window-part }](../images/en/elements/polar-pad-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/polar-pad-misc.webp){ .window-part }](../images/en/elements/polar-pad-misc.webp)
</div>

円形のパッドで中心からの角度と距離を操作します。客席を回る音や照明の方向と強さの制御に使えます。

## 操作方法 { #play-it }

触れた場所に点が移り、指を追います。右上に角度と距離が表示されます。外枠の形にかかわらずパッドは円形です。

## 送信内容 { #what-it-sends }

標準は角度と距離を 0～1 の小数 2 個として 1 通で送ります。

| 値 | 0 | 1 |
| --- | --- | --- |
| 角度 | 12 時の位置から時計回りに増加 | 一周して 12 時の位置 |
| 距離 | 中心 | 外周 |

それぞれフェーダーと同じ形式で値を指定します（[OSC メッセージ](../osc/messages.md#the-values-form)）。

## EDIT での設定 { #its-settings-in-edit }

[X/Y PAD](xy-pad.md) の設定を角度（0～360）と距離（0～100）に適用します。それぞれ最小、最大、初期値を指定し、センサーは共通または個別に選べます。「離すと戻る」で中心に戻ります。「送信内容」に出る角度 90°、距離 0.5 などの表示例はプレビュー用です。

## DMX、MIDI、センサー { #dmx-midi-and-sensors }

| | |
| --- | --- |
| **DMX** | 角度、距離の順に 2 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 4）。[⚙️ DMX](../settings/dmx.md) を参照 |
| [**MIDI**](../glossary.md#midi) | [easyOSCNode](../glossary.md#easyoscnode) 経由で CC を 2 つ送信。指定番号が角度、その次が距離 |
| **センサー** | XY パッドと同じく端末の傾きで操作できます。SENSOR ON / OFF はダイヤルの下です。 |
