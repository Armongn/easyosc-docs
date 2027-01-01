---
sources:
  - easyOSC/Views/SettingsPage.Tiles.cs
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
translated: 3fc3402b
---

# ⚙️ 設定 { #settings }

![設定タブとタイル](../images/en/settings/tiles.webp){ .phone-shot }

**⚙️** タブに全設定がタイルで並びます。タイルをタップして開き、帯の左の「‹ 戻る」か端末の戻る操作で一覧に戻ります。丸いボタンのある項目では帯の右の ON（緑）と OFF（赤）でも同じ切り替えができます。

## 設定タブのランプ { #the-lamps-on-the-tab }

⚙️ の四隅はタイルと同じ並びで、左上は OSC（緑）、右上は DMX（黄）、左下は NODE（青紫、周囲は琥珀色）、右下は Bluetooth（青）です。点灯は送信中を示します。NODE と Bluetooth は接続待ちで暗くなり、接続すると周囲が光ります。

## 丸いボタンですぐに送信 { #the-round-buttons-send-at-once }

![初回起動時の設定画面と丸いボタン](../images/en/settings/first-opening.webp){ .phone-shot }

タイルを開かず、丸いボタンで OSC、DMX、Bluetooth の送信や NODE の接続を切り替えられます。送信中は点灯し、タイルに送信中や接続済みなどの状態が出ます。初回は丸いボタンが青い輪、⚙️ タブが枠で強調され、丸いボタンで送信や接続、タイルで設定を行うことが説明されます。

タイルの上には次の 2 項目があります。

- 「接続を確認」で本番前にすべての接続を確認します（[手順](../tips/check-connections.md)）。ランプは確認前の灰色から結果に応じて赤、オレンジ、緑に変わります。
- 隣の「バックグラウンドでも接続を維持」は枠、スイッチ、文字のどこでも切り替えられます。オンなら最小化中も OSC、DMX、NODE、Bluetooth が動き、通知が表示されます。下にはバッテリー消費の注意がオレンジで表示され、⚙️ 上側のランプの間に緑の短い線が出ます。

## タイル一覧 { #the-tiles }

| タイル | 設定内容 |
| --- | --- |
| [**OSC**](osc.md) | 宛先アドレス、ポート、ルートパス |
| [**DMX**](dmx.md) | [Art-Net](../glossary.md#art-net) と [sACN](../glossary.md#sacn) の選択、宛先、[ユニバース](../glossary.md#universe) |
| [**NODE**](node.md) | [easyOSCNode](../glossary.md#easyoscnode) とのペアリングと登録済みの PC |
| [**Bluetooth**](bluetooth.md) | ゲームコントローラー、キーボード、マウス、Bluetooth 経由の OSC |
| [**その他**](misc.md) | 言語、画面、タッチ、Wi-Fi、メッセージ、設定の管理 |
| [**レイアウト**](layouts.md) | タブと[レイアウト](../layouts/edit.md)、インポート |
| [**センサー**](sensors.md) | ジャイロと加速度センサーの平滑化 |
| [**テーマ**](theme.md) | 配色、フォント、自作テーマ |
| [**ロック**](lock.md) | 常設用の端末ロック |
| [**このアプリについて**](about.md) | バージョン、端末のアドレス、更新、マニュアル |
