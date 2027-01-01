---
sources:
  - easyOSC/Views/EditControlPopup.Memory.cs
  - easyOSC/Controls/PadButton.Memory.cs
  - easyOSC/Models/Memory.cs
  - easyOSC/Lang/elements/memory.txt
checked: 571b9a76
---

# ![](../images/en/add/memory.png){ .add-icon } MEMORY（メモリー） { #memory }

<div class="element-top" markdown>
![MEMORY](../images/en/elements/memory.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/memory-osc.webp){ .window-part }](../images/en/elements/memory-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/memory-misc.webp){ .window-part }](../images/en/elements/memory-misc.webp)
</div>

レイアウト上のエレメントの値を記憶し、まとめて呼び戻すボタンです。イントロ、A メロ、サビなど、場面ごとにボタンを用意できます。1 つのレイアウトにいくつでも配置できます。色、画像、文字、DMX、MIDI、センサーの設定は [TRIGGER](trigger.md) と共通です。

## 作り方 { #make-one }

1. 各エレメントを記憶させたい値に合わせます。
2. 「EDIT」→「+ 追加…」→「メモリー」をタップします。
3. 追加したボタンをダブルタップし、「値をキャプチャ」→「更新」をタップします。

EDIT モードを終了してボタンをタップすると、各エレメントが記憶した値に戻り、変化の途中でも値を送信します。途中で指を置いたエレメントは、そのまま指で操作できます。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **記憶する内容** | 「レイアウト全体」か「選んだものだけ」を選びます。後者では呼び戻したいエレメントにチェックを入れます。 |
| **値をキャプチャ** | 現在の値を記憶します。ボタンの下に記憶したエレメントが表示されます。 |
| **トランジション** | 記憶した値に戻るまでの時間を 0～10 秒で指定します。0 なら即座に戻ります。その下の「カーブ」で変化の仕方を指定します。 |
| **長押しでキャプチャ** | 初期設定はオフです。オンにすると EDIT を開かずに 1 秒の長押しで値を記憶し直せます。タップでの呼び戻しも引き続き使えます。 |
| **センサーをオフにする** | [RESET](reset.md) と同じく初期設定はオンです。センサーを有効にしたままだと、呼び戻した値がセンサーの値で上書きされます。 |
| **OSC を送信** | 初期設定はオフで、値の呼び戻しだけを行います。オンにすると TRIGGER と同様に送信します。 |

## 記憶できるもの { #what-it-keeps }

フェーダー、ノブ、ホイール、エンコーダー、パッド、カラー、スフィア、トグルの値と、LFO のオン・オフ、FIXTURE TEST の点灯状態を記憶します。

TRIGGER、TCP ボタン、INFRARED のキー、KEYS、STACK のように操作を実行するものや、時間が進む TIMECODE は対象外です。

## STACK から呼び戻す { #from-a-stack }

[STACK](stack.md) の行に MEMORY を指定すると、その行で記憶した値を呼び戻します。ショーの進行に合わせて、場面を順に切り替えられます。
