---
sources:
  - easyOSCNode/MonitorGamepad.cs
  - easyOSCNode/GamepadSends.cs
  - easyOSCNode/GamepadState.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
translated: 3fc3402b
---

# GAMEPAD { #gamepad }

![GAMEPAD](../images/en/node/gamepad.webp){ .pc-shot }

[モニター](monitor.md) の 4 番目のタブです。PC のゲームパッドの状態をリアルタイムで表示し、OSC と MIDI で送信します。有線や Bluetooth の Xbox、PlayStation などのパッドと、[端末の easyOSC](../tutorials/bluetooth.md) に対応します。

検出されたパッドをクリックします。押した部分が光り、右には操作部ごとの値、OSC アドレス、MIDI が表示されます。

<div class="clear"></div>

## OSC で送る { #send-in-osc }

1. OSC の宛先とポートを指定します。初期値は `127.0.0.1`（この PC）と `13000` です。
2. 緑の送信ボタンを押して ON にすると、全パッドのボタン、スティック、トリガーの操作が送られます。ウィンドウを隠しても続きます。

| 設定 | 機能 |
| --- | --- |
| **ルートパス** | パッド別のアドレスの先頭。空欄なら `/gamepad1`、`/gamepad2`… |
| 各アドレス | 行をダブルクリックして変更。空欄で自動設定に復帰 |

再接続すると同じ機種が複数あっても番号、ルートパス、アドレスを復元します。

## MIDI で送る { #send-in-midi }

1. MIDI チャンネルを 1～16 から選びます。
2. ピンクの送信ボタンを押して ON にすると、各パッドがこの PC の MIDI 機器になります。
3. [送信先](routing.md)は MIDI ルーティングで設定します。

## 送信値 { #the-values }

| 操作部 | OSC | MIDI |
| --- | --- | --- |
| ボタン | 押すと `1`、離すと `0` | 36 からのノート |
| スティック | `0`～`1`、中央は `0.5` | CC 20 からのコントローラー |
| トリガー | 離すと `0`、押し切ると `1` | コントローラー |
| ジャイロ、加速度センサー | `0`～`1`、静止時 `0.5` | コントローラー |

ここでのジャイロと加速度センサーは PlayStation パッドのものです。Xbox パッドにはありません。端末の[センサー](../sensors/index.md)は easyOSC 自体から送ります。
