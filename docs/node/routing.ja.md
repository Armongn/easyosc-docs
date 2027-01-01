---
sources:
  - easyOSCNode/RoutingPage.cs
  - easyOSCNode/CrosspointMatrix.cs
  - easyOSC/Lang/windows/node.txt
checked: 870a14ef
translated: 3fc3402b
---

# MIDI ルーティング { #midi-routing }

![MIDI ルーティング](../images/en/node/routing.webp){ .pc-shot }

この PC の [MIDI](../glossary.md#midi) 機器をほかの easyOSCNode と双方向で共有できます。片方に接続したコントローラーで別の PC を演奏できます。送信先でも NODE を起動してください。

初回は両方の PC に同じコードが出ます。両方で承認します。接続後は相手側からこの PC を経由して OSC、DMX、TCP を送ったり、ネットワークをスキャンしたりすることもできます。

左が受信、右が送信です。幅が狭いと上下に並びます。

## 受信 { #receiving }

他の PC から届く機器ごとに送信元と受信先が表示されます。受信先は NODE が作った専用ポートまたは指定した MIDI 出力です。ソフト側でそのポートを選びます。

<div class="clear"></div>

## 送信 { #sending }

行はこの PC の MIDI 機器、列は PC です。チェックで送信先を選びます。オレンジは接続不能です。接続した端末や送信中の [GAMEPAD](gamepad.md) も行に並びます。緑の点は設定済みの印です。マウスを重ねた機器の宛先と返信元が下に文章で出ます。

| 列 | 機能 |
| --- | --- |
| **返信元** | ランプやモーターフェーダーなどの応答を機器に返す PC |
| **OSC** | MIDI を OSC に変換して指定 IP・ポートへ送信。例 `/midi/1/note/60`、`/midi/1/cc/7`、`/midi/1/pitch`。見出しで設定します。OSC 宛先に NODE は不要です。 |

## アドレスと機器一覧 { #the-addresses-and-the-lists }

| 設定 | 機能 |
| --- | --- |
| **+ アドレス** | 自動検出されない PC の IP を入力。虫眼鏡で[スキャン結果](scan.md)から選び、アドレスを追加します。黄色の点は NODE が動作中の印です。 |
| **未接続の機器を隠す** | 未接続機器を非表示にし、経路は再接続まで保持 |
| **削除** | 機器の経路を削除して初期状態に戻す |
