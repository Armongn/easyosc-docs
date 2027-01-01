---
sources:
  - easyOSC/Controls/TimecodeView.cs
  - easyOSC/Lang/elements/timecode.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/timecode.png){ .add-icon } TIMECODE（タイムコード） { #timecode }

<div class="element-top" markdown>
![TIMECODE](../images/en/elements/timecode.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/timecode-osc.webp){ .window-part }](../images/en/elements/timecode-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/timecode-misc.webp){ .window-part }](../images/en/elements/timecode-misc.webp)
</div>

時・分・秒・フレームを 24、25、30 fps で表示し、ショーの進行や映像の位置を示します。端末の時計を基準にするためずれが蓄積しません。

## 操作方法 { #play-it }

| ジェスチャー | 動作 |
| --- | --- |
| タップ | 開始・一時停止 |
| 長押し | 長押しリセットが有効なら初期値へ戻す |
| 横ドラッグ | スワイプ操作が有効なら早送り・巻き戻し |

高さが 3 マス以上なら PLAY / PAUSE と [**RESET**](reset.md) ボタンも表示されます。ジェスチャーも引き続き使えます。

## 送信内容 { #what-it-sends }

動作中は「送信内容」で選んだ項目を毎フレーム送ります。

| 項目 | OSC 型 |
| --- | --- |
| タイムスタンプ `"01:23:45:12"` | 文字列 |
| **総秒数** | 小数 |
| 時、分、秒、フレーム | 整数 |

「[OSC メッセージ](../osc/messages.md#the-values-form)」を参照してください。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **レート** | 毎秒 24、25、30 フレーム |
| **デフォルト** | 開始時と RESET 時の時刻。`1.2.3.4` は 1 時間 2 分 3 秒 4 フレーム、`1...` は 1 時間、`1..` は 1 分、`1.` は 1 秒、`1` は 1 フレーム |
| **スワイプで早送り / 巻き戻し** | 横に 1 マス動かしたときの秒数。0 で無効 |
| **長押しでリセット** | 長押しで初期値へ戻す |
| **他のタイムコードを一時停止** | 再生時に全タブのほかのタイムコードをその位置で一時停止。自動再開はしません。 |
| [Art-Net](../glossary.md#art-net) タイムコードをブロードキャスト | 設定したレートで Art-Net にも送信 |
| 一時停止中も Art-Net 信号を維持 | 受信側で信号が途切れないよう同じ時刻を送信 |
| [MIDI](../glossary.md#midi) タイムコードを送信 | [easyOSCNode](../glossary.md#easyoscnode) 経由でも送信 |
| MIDI タイムコードの先行量 | 時計より何フレーム早く送るかを指定 |

## センサー { #sensors }

端末の時計に割り当てると現在時刻を表示します。このとき PLAY と PAUSE は送信の開始と停止を切り替えます。
