---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/reset.png){ .add-icon } RESET（リセット） { #reset }

<div class="element-top" markdown>
![RESET](../images/en/elements/reset.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/reset-osc.webp){ .window-part }](../images/en/elements/reset-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/reset-misc.webp){ .window-part }](../images/en/elements/reset-misc.webp)
</div>

タブ上のフェーダー、トグル、時計などをまとめて初期状態に戻します。タブに 1 個だけ置けます。ボタン自身は送信せず、戻る各エレメントが変化に応じて送信します。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **RESET のイーズ** | 押してからタブ全体が戻るまでの時間（0～2000 ミリ秒、0 なら即時） |

## リセット時の個別動作 { #what-each-element-does-at-a-reset }

各エレメントの「その他」で指定します。

| 設定 | 機能 |
| --- | --- |
| **RESET ボタンでデフォルトに戻す** | オンなら初期値に戻り、オフならその位置を保ちます。 |
| **RESET ボタンでセンサーを無効化** | オンならセンサーを切ってから戻します。オフならセンサーは有効なままです。 |
