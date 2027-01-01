---
sources:
  - easyOSC/Controls/KeyboardElementView.cs
  - easyOSC/Lang/elements/keyboard.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/keyboard.png){ .add-icon } KEYBOARD（キーボード） { #keyboard }

<div class="element-top" markdown>
![KEYBOARD](../images/en/elements/keyboard.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/keyboard-osc.webp){ .window-part }](../images/en/elements/keyboard-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/keyboard-misc.webp){ .window-part }](../images/en/elements/keyboard-misc.webp)
</div>

[レイアウト](../layouts/edit.md)上のキーボードで、Bluetooth 経由でコンピューターに入力するか、各キーを OSC で送ります。

## 操作方法 { #play-it }

通常のキーボードと同じようにキーをタップします。

## 送信内容 { #what-it-sends }

=== "OSC"

    各キーは押すと `1`、離すと `0` を送ります。「メッセージ」で形式を選びます。

    | 形式 | A キーの例 |
    | --- | --- |
    | **キーごとにアドレス** | `/NAME/a 1` のようにキーをアドレスに含めます。記号は `/NAME/SLASH` などの名前を使用 |
    | **1つのアドレス、キーを値に** | `/NAME/Key "a" 1` のように共通アドレスでキーを値として送信 |

=== "Bluetooth"

    オンなら ⚙️ で指定した配列で Bluetooth 入力します。灰色のキーと青い枠が目印です。OSC は送りません。

先に端末をキーボードとしてコンピューターとペアリングしてください（[⚙️ **Bluetooth**](../settings/bluetooth.md)）。
