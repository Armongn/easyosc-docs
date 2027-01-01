---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Services/ArtNetSender.cs
  - easyOSC/Lang/windows/settings.txt
checked: 43046d5c
translated: 3fc3402b
---

# ⚙️ DMX { #dmx }

![⚙️ DMX](../images/en/settings/dmx.webp){ .phone-shot }

照明用の DMX を [**Art-Net**](../glossary.md#art-net) または [**sACN**](../glossary.md#sacn) でネットワークに送り、OSC と併用できます。各エレメントの [EDIT ウィンドウ](../layouts/edit-window.md) でパッチを設定するまでは DMX を送りません（[OSC と DMX の同時送信](../tutorials/osc-and-dmx.md)）。

## DMX を送信 { #send-dmx }

DMX タイルの丸いボタンで送信を切り替えます。点灯中は送信中で、タイルに宛先とパッチ済みのエレメント数が表示されます。

## Art-Net と sACN { #art-net-or-sacn }

|  | Art-Net | sACN |
| --- | --- | --- |
| ポート | 6454 | 5568 |
| アドレスが空欄 | − | [ユニバース](../glossary.md#universe)の[マルチキャスト](../glossary.md#multicast)グループ。該当ユニバースを受信する全機器 |
| `255.255.255.255` | ネットワーク上の全 Art-Net ノード（[ブロードキャスト](../glossary.md#broadcast)） | − |
| ノード固有のアドレス | そのノードのみ | 自身のアドレスで待ち受ける受信機のみ |
| 主な用途 | 小規模な照明設備や Art-Net ノード | マルチキャスト対応の受信機 |

## 複数の受信機に送る { #several-receivers-multicast }

OSC と同様に MULTICAST をオンにし、「+ IP を追加」で宛先を追加すると同じ DMX を同時に送れます。

## ユニバース { #the-universe }

各エレメントの DMX パッチでユニバースが空欄なら、ここで指定した番号を使います。

## このチャンネルの送信元を調べる { #who-sends }

灯体が意図せず動く場合はユニバースとチャンネルを入力します。送信元の全エレメントと使用チャンネルがタブ別に表示されます。[LFO](../elements/lfo.md) やセンサーで動くものには自動動作の印が付きます。行をタップすると送信せずに EDIT で確認できます。[STACK](../elements/stack.md) 内のエレメントには STACK 名が表示され、行をタップするとその STACK が開きます。該当なしでも動く場合は別の卓からの送信を確認してください。

## 送信停止時 { #when-it-stops }

停止時のブラックアウトを有効にすると、DMX を切ったときやアプリ終了時に消灯します。無効なら最後のレベルを維持します。

## 動作確認 { #check-it }

⚙️ 上部の「接続を確認」で DMX の送信状態と各宛先の機器の有無を確認できます。
