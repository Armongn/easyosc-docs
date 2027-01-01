---
sources:
  - easyOSC/Controls/BpmSectionView.cs
  - easyOSC/Views/CurveEditorPage.cs
  - easyOSC/Lang/elements/bpm.txt
  - easyOSC/Lang/windows/curve.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/lfo.png){ .add-icon } LFO { #lfo }

<div class="element-top" markdown>
![LFO](../images/en/elements/lfo.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/lfo-osc.webp){ .window-part }](../images/en/elements/lfo-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/lfo-misc.webp){ .window-part }](../images/en/elements/lfo-misc.webp)
</div>

テンポを刻み、拍ごとにカーブに沿った値を送ります。音楽に合わせた点滅、チェイス、ゆっくりした明滅に使えます。

## 操作方法 { #play-it }

実行条件に従い、タップで開始、再タップで停止します。タップテンポを表示すると下半分で拍を入力でき、2 回目からテンポが追従します。2 秒空くと数え直します。

## 送信内容 { #what-it-sends }

拍ごとに MIN～MAX のカーブを送ります（[OSC メッセージ](../osc/messages.md#the-values-form)）。「+ 引数」で追加した固定引数は MIN、MAX に達するたび、または常時送信できます。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **レート** | テンポを BPM（1～6000）または 1 拍のミリ秒数（60,000～10）で指定。両欄は連動 |
| **TAP TEMPO** | 拍に合わせてタップし、2 回目から BPM を反映 |
| モード・実行条件 | トグルなら ON 中か OFF 中、押す・離すなら押している間か離している間に実行。最初のタップまたは押下が 1 拍目 |
| カーブの編集 | 1 拍分の形を設定。OFFSET で開始位置を移動 |
| **LIVE** | 実際に送信するカーブを 1 拍分表示 |
| **デフォルト** | 開始時と [RESET](reset.md) 時のオン・オフ |
| **TAP TEMPO を表示** | 下半分をテンポ入力に使用。オフならボタン全体で開始・停止 |
| **拍ごとに振動** | 動作中は拍ごとに 30 ミリ秒振動 |

## カーブ { #the-curve }

![EDIT · カーブ](../images/en/elements/lfo-curve.webp){ .phone-shot }

「カーブ」→「編集」で直線、滑らかな S 字、オン・オフ、往復、波、ランダムなどを選び、中点、密度、滑らかさ、段数など形ごとの値を設定します。REPEAT は毎回先頭から、MIRROR REPEAT は交互に逆向きに再生します。CLAMP は 1 周後に値を保ちます。

## DMX { #dmx }

カーブを 1 チャンネル（[**16-BIT**](../glossary.md#16-bit) では 2）のレベルとして送ります。[⚙️ DMX](../settings/dmx.md) を参照してください。
