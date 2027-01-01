---
sources:
  - easyOSC/Lang/elements/keys.txt
  - easyOSC/Models/ControlCatalog.cs
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/keys.png){ .add-icon } KEYS（キー） { #keys }

<div class="element-top" markdown>
![KEYS](../images/en/elements/keys.webp){ .element-shot }
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/keys-misc.webp){ .window-part }](../images/en/elements/keys-misc.webp)
</div>

CTRL+ALT+W などのショートカット、メディアキー、ファンクションキーを 1 つのボタンで Bluetooth 送信します。

## 操作方法 { #play-it }

実際のキーと同じく、触れている間は押下状態が続き、指を離すと解除されます。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **送信** | キーボードのキー、またはコマンドで選んだメディアキー（再生・一時停止、音量など） |
| **ホールド** | 押し続ける修飾キー（CTRL、ALT、SHIFT など） |
| キー、キー 2 | 最初のキーと続けて押す 2 番目のキー |
| **遅延** | オフなら同時押し。オンなら順番に読むソフト向けに修飾キーを先に送り、指定時間後にキーを送信 |

「送信内容」に「Bluetooth キーボード CTRL+ALT+W」などと表示されます。

## 使用前の準備 { #before-it-works }

⚙️ で Bluetooth をオンにしてコンピューターとペアリングし、[キーボード配列](../settings/bluetooth.md)も指定します。その配列に従ってキーが表示されるので、PC と異なると記号などが別の文字になります。

!!! note "無料版の制限"
    コントロールのグリッドで KEYS を並べるには easyOSC Pro が必要です。
