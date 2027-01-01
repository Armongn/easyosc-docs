---
sources:
  - easyOSC/Controls/ColourPadView.cs
  - easyOSC/Lang/elements/colour.txt
  - easyOSC/Lang/windows/arguments.txt
checked: 87affaa8
translated: 3fc3402b
---

# ![](../images/en/add/colour.png){ .add-icon } COLOUR（カラー） { #colour }

<div class="element-top" markdown>
![色](../images/en/elements/colour.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/colour-osc.webp){ .window-part }](../images/en/elements/colour-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/colour-misc.webp){ .window-part }](../images/en/elements/colour-misc.webp)
</div>

照明やソフトに色を送る[カラーピッカー](../layouts/colour-picker.md)です。四角で色の濃さと明るさ、帯で色相を選び、赤・緑・青、RGBW なら白も送ります。

## 操作方法 { #play-it }

- 正方形では右の帯で赤から赤まで一周する色相を、四角の横軸で彩度、縦軸で明度を選びます。
- 色相表示では左右で色相を選び、下端が白、上のバーで明るさを調整します。
- フェーダー表示では各チャンネルに 1 本ずつ使います。

指は最初に触れた領域を操作し続けます。四角から帯に滑っても色相は変わりません。

## 送信内容 { #what-it-sends }

標準は RGB を 0～1 の小数 3 個で一括送信します（`/easyOSC/COLOUR 1.0 0.5 0.0`）。各値は小数、DMX レベル（0～255）、パーセントから選べます。チャンネル別の送信も可能です（[OSC メッセージ](../osc/messages.md#the-values-form)）。

## EDIT のカラー設定 { #its-colour-section-in-edit }

OSC の上にあります。

| 設定 | 機能 |
| --- | --- |
| **表面** | 正方形、色相、フェーダー |
| **チャンネル数** | RGB または RGBW。白が 4 番目の値です。 |
| 白（RGBW） | 「ピュア」は RGB の共通成分を白に置換。RAW は白に近い部分で白を加算。「独立」は専用スライダーで白を独立調整 |
| **順序** | 灯体に合わせ RGB、RBG、GRB、GBR、BRG、BGR を選択。W は前か後ろ。OSC と DMX に適用 |

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **デフォルト** | 初期色と [RESET](reset.md) で戻る色。空欄は白 |
| **OSC フィードバックを受信** | 受信した色を適用し、送り返しません。 |

## DMX とセンサー { #dmx-and-sensors }

| | |
| --- | --- |
| **DMX** | 開始位置から 3 チャンネル（RGBW は 4）。赤と青などが入れ替わらないよう灯体と同じ順序に設定します。[⚙️ DMX](../settings/dmx.md) を参照 |
| **センサー** | 「端末の動きに割り当て」で全軸なら RGB 一括、個別なら各色に別のセンサーを指定。名前の帯が SENSOR ON / OFF です。 |
