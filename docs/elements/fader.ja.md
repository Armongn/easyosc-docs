---
sources:
  - easyOSC/Controls/FaderView.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
translated: 3fc3402b
---

# ![](../images/en/add/fader.png){ .add-icon } FADER（フェーダー） { #fader }

<div class="element-top" markdown>
![FADER](../images/en/elements/fader.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/fader-osc.webp){ .window-part }](../images/en/elements/fader-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/fader-misc.webp){ .window-part }](../images/en/elements/fader-misc.webp)
</div>

MIN から MAX までの値をスライダーで調整します。初期状態は縦向きで、[選択バー](../layouts/edit.md#the-selection-bar)の **V|H** で横向きにできます。

## 操作方法 { #play-it }

どこに触れてもつまみが指の位置に移り、そのまま追従します。

## 送信内容 { #what-it-sends }

動くたびに位置を送信します。標準は MIN、MAX に関係なく 0～1 の小数です。実際の範囲を整数や小数で送るには「値」の形式を変更します（[OSC メッセージ](../osc/messages.md#the-values-form)）。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **MIN**, **MAX** | 表示範囲（初期値 0～100）。整数または小数形式での送信範囲にもなります。 |
| **デフォルト** | 初期位置と [RESET](reset.md) で戻る位置 |
| **離すと戻る** | オンなら指を離すと初期位置へ戻り、オフならその場に残ります。 |
| **フォーカスを保持** | オンなら指が外れても追従。オフなら通過した各エレメントを操作します（[選択バー](../layouts/edit-bar.md#the-selection-bar)の ⊙）。 |
| **OSC フィードバックを受信** | 同じアドレスへの受信値で動き、送り返しません。[⚙️ OSC](../settings/osc.md) の受信ポートをオンにします。 |
| **学習** | 「アドレスを指定」の隣にあります。ソフト側を動かし、該当行をタップしてアドレス、受信した数値の型、最小・最大値を取り込み、フィードバックを有効にします。「[学習](../tips/learn.md)」を参照。 |

「送信内容」に `/easyOSC/FADER ,f 0.0` などのメッセージと「0 % のときの画面表示は 0」といったプレビューが表示されます。プレビューは確認用です。

## DMX、MIDI、センサー { #dmx-midi-and-sensors }

| | |
| --- | --- |
| **DMX** | 1 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 2）。[⚙️ DMX](../settings/dmx.md) を参照 |
| [**MIDI**](../glossary.md#midi) | [easyOSCNode](../glossary.md#easyoscnode) 経由で CC を 0～127 で送信 |
| **センサー** | [コンパスの例](../tutorials/wheel-on-compass.md)のようにセンサーで操作できます。端の 1 マスが SENSOR ON / OFF になります。 |

## まとめて追加する { #several-at-once }

「+ 追加…」→「コントロールのグリッド…」→「フェーダー」で 1 列から最大 12 × 12 まで配置できます。
