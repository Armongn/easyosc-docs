---
sources:
  - easyOSCNode/NodeWindow.cs
  - easyOSCNode/NodeTabs.cs
  - easyOSCNode/PhoneRows.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
translated: 3fc3402b
---

# ![](../images/en/icons/node.png){ .add-icon } easyOSCNode { #easyoscnode }

![端末接続中の NODE](../images/en/node/phone.webp){ .pc-shot }

easyOSCNode は無料の小さな Windows ソフトです。端末から USB ケーブルや Wi-Fi で受け取った [OSC](../glossary.md#osc)、[DMX](../glossary.md#dmx)、[MIDI](../glossary.md#midi) を PC から送ります。Wi-Fi のない本番用の有線ネットワークに接続したいときや、安定した接続が必要なときに便利です（[接続手順](../tutorials/connect-node.md)）。

--8<-- "_includes/node-downloads.ja.md"

端末には Google Play から [easyOSC Pro](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc.pro) または [easyOSC 無料版](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc)をインストールします。

<div class="clear"></div>

## ウィンドウの構成 { #its-window }

| タブ・ボタン | 機能 |
| --- | --- |
| **NODE** | 接続端末と端末別の送信内容を表示。このページで説明します。 |
| **MIDI ルーティング** | この PC の MIDI 機器をほかの PC に送る[ルーティング設定](routing.md)。緑の点は経路設定済みの印 |
| **ネットワークスキャン** | 機器名、IP、メーカーを調べる[ネットワークスキャン](scan.md) |
| **モニター** | OSC、DMX、MIDI の送受信とゲームパッドを確認する[モニター](monitor.md) |
| **ネットワーク接続** | Windows のネットワーク接続を開き、PC の IPv4、IPv6 を設定 |
| ☰ と ? | [設定](settings.md) と [このアプリについて](about.md) |

## タブを別ウィンドウにする { #own-window }

![NODE の前面に独立表示した DMX モニター](../images/en/node/popup.webp){ .pc-shot }

DMX と端末を同時に見たり、別のディスプレイにモニターを出したりできます。

1. タブを押したままにします。
2. ウィンドウの外にドラッグして離します。独立したウィンドウを自由に移動、拡縮できます。
3. 元に戻すにはウィンドウを閉じるか、タブ列へドラッグします。

MIDI ルーティング、ネットワークスキャン、モニターのほか、モニター内の OSC、DMX、MIDI、GAMEPAD も取り外せます。タブ列に沿ってドラッグすると順序が変わります。配置は次回起動時も維持されます。

<div class="clear"></div>

## NODE { #node }

右上には PC の各ネットワークアダプターの IPv4 アドレスと DHCP・固定の別が出ます。ここが端末からの送信先です。左には接続待ち、または中継中の端末と毎秒のメッセージ数が表示されます。

端末ごとに 1 列、宛先ごとに 1 行で、左に頻度と件数が出ます。OSC は緑、DMX は黄、MIDI はピンクです。OSC、DMX、MIDI、TCP / HTTP のチェックで表示と集計を切り替えます。初期状態では DMX と TCP / HTTP がオフで、変更は記憶されます。非表示でも送信は続きます。

| ボタン | 動作 |
| --- | --- |
| 一時停止・再開 | 接続を維持したまま、その端末の中継を一時停止・再開 |
| **クリア** | その端末のメッセージ一覧を消去 |
| 四角（DMX ブラックアウト） | その端末がここを経由して送った全ユニバースにブラックアウトを送信 |
| 赤いごみ箱（登録解除） | すぐに切断し、次回接続時に再度許可を確認 |
| **端末を追加** | easyOSC で読み取って接続するための QR コードを表示 |
| **詳細** | 各端末の設定と宛先別メッセージの表示を右側で切り替え。更新で端末の設定を再取得 |
| **最小化** | ウィンドウを隠し、時計の隣にアイコンを残して動作を継続 |
| **終了** | NODE を終了し、全端末との接続を切断 |

PC が Wi-Fi を圧迫しているというオレンジの警告は、ソフトが頻繁にブロードキャストし、端末の送信に遅延や欠落が起き得ることを示します。そのソフトの宛先を 1 台に絞るか、有線接続にしてください。
