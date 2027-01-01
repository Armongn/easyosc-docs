---
sources:
  - easyOSC/Views/SettingsPage.Bluetooth.cs
  - easyOSC/Lang/windows/settings.txt
checked: 87affaa8
translated: 3fc3402b
---

# Bluetooth { #bluetooth }

![⚙️ Bluetooth](../images/en/settings/bluetooth.webp){ .phone-shot }

端末を PC のゲームコントローラー（[GAMEPAD](../layouts/edit.md#the-built-in-tabs) タブ）、キーボード（[KEYS](../elements/keys.md)、[KEYBOARD](../elements/keyboard.md)）、トラックパッド（[X/Y PAD](../elements/xy-pad.md)）にできます。[赤外線](../elements/infrared.md) を Bluetooth に切り替えるとテレビのリモコンにもなります。OSC も送れます。

手順は「[Bluetooth キーボードとゲームパッド](../tutorials/bluetooth.md)」をご覧ください。

| 設定 | 機能 |
| --- | --- |
| Bluetooth で接続（丸いボタン） | 端末側の easyController が起動し、PC の待機中から接続済みに表示が変わります。 |
| **GAMEPAD** | PC がゲームコントローラーとして認識 |
| **キーボードとマウス** | PC がキーボードとマウスとして認識 |
| **ペアリング** | 端末を検出可能にします。PC の Bluetooth 設定で「easyController」とペアリングします。 |
| **接続先…** | ペアリング済みの接続先を選択 |
| **コンピューターのキーボード** | KEYS が正しい文字を入力できるよう PC のキーボード配列に合わせます。 |
| **送信レート** | 動くエレメントの送信頻度。Wi-Fi は制限されません。CONFLATED や DROPPED が増え続ける場合は下げます。 |
| **バックグラウンドでも接続を維持** | 現在は ⚙️ 上部の「接続を確認」の隣です（[設定](index.md)）。最小化中も OSC、DMX、NODE、Bluetooth の接続を維持します。動作中は通知が表示され、バッテリーを消費します。 |
| **Bluetooth 経由の OSC** | Bluetooth [テザリング](../glossary.md#tethering)を端末で有効にし、PC でそのネットワークに参加してから Bluetooth アドレスを使います。 |
| 詳細設定・シリアル経由の OSC | COM ポートで受信するソフト向け。ペアリング済みの PC を選びます。通常は上の方法を使います。 |

コンピューターにこの端末が (名前を問わず) すでに表示されている場合は、先にそれを削除してから「easyController」とペアリングしてください。
