---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/encoder.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/encoder.png){ .add-icon } ENCODER（エンコーダー） { #encoder }

<div class="element-top" markdown>
![ENCODER](../images/en/elements/encoder.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/encoder-osc.webp){ .window-part }](../images/en/elements/encoder-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/encoder-misc.webp){ .window-part }](../images/en/elements/encoder-misc.webp)
</div>

照明卓のエンコーダーのように、際限なく回せるリングからソフト側で加算するステップを送ります。

## 操作方法 { #play-it }

時計回りで増加、反時計回りで減少し、1 目盛りずつ送信します。原点がないので指を離しても戻りません。

内側リングをオンにすると内側で粗調整、外側で微調整できます。送信するメッセージは共通です。

## 送信内容 { #what-it-sends }

標準は 1 目盛りごとに時計回りで `+1`、逆で `-1` を送り、受信側で加算します。相対値（変化量）と絶対値（到達値）を小数、整数、文字列で送る方法は「[OSC メッセージ](../osc/messages.md#the-values-form)」をご覧ください。

「+ 引数」で追加した固定引数は常時、正方向、負方向、ステップ（符号付きで `+5`、逆なら `-5`）を選べます。該当しないときは 0、空文字、FALSE を送ります。

「送信内容」に初期値から左右それぞれ 1 目盛り動かした結果が表示されます。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **ステップ** | 1 目盛りの変化量。時計回りで加算、逆で減算。二重リングでは内側の値です。DMX はステップの % 分変化します。 |
| **1回転の刻み数** | 1 周の目盛り数。24 なら卓と同じく 15° ごとに送信 |
| **内側のリング** | 内側で粗調整、外側で微調整 |
| **細かいステップ** | 二重リングの外側の刻み。0.1 なら 1 の 10 倍の精度 |
| **スムーズ** | 絶対値のみ: 刻みと刻みの間も指に合わせてなめらかに動き、OSC に途切れなく送ります。相対値と DMX は刻みごとのままです。 |
| **DMX レベルを一周させる** | オフなら 0 % と 100 % で停止。オンなら 100 % を超えて 0 % に戻り、逆方向も循環 |

## DMX { #dmx }

1 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 2）で、1 目盛りごとにステップの % 分変化します。[⚙️ DMX](../settings/dmx.md) を参照してください。
