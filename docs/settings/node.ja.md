---
sources:
  - easyOSC/Views/SettingsPage.Node.cs
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: c8d15ec5
translated: 3fc3402b
---

# NODE { #node }

![⚙️ NODE](../images/en/settings/node.webp){ .phone-shot }

easyOSCNode（NODE）は端末のデータを PC から中継する無料の Windows ソフトです。Wi-Fi、USB ケーブル、Bluetooth でペアリングすると、PC 側のネットワークから送信できます。Wi-Fi のない有線の本番回線を使う場合や USB で接続を安定させたい場合に便利です。各エレメントの [MIDI](../glossary.md#midi) も中継します。

手順は「[NODE に接続する](../tutorials/connect-node.md)」をご覧ください。

| 設定 | 機能 |
| --- | --- |
| 丸いボタン | 点灯時は登録済みの PC を検索・接続するか、再開します。もう一度押すと一時停止または検索終了です。タイルに接続状態が出ます。一時停止した PC は名前の前に黄色で状態を表示したまま一覧に残ります。 |
| **Windows 用 NODE をダウンロード** | easyOSCNode をダウンロード。共有でリンクを送り、ページを開くこともできます。 |
| NODE ペアリング・QR をスキャン | PC で「端末を追加」を選ぶと表示される QR を読み取ります。 |
| NODE ペアリング・コード入力 | Wi-Fi でのペアリング用に NODE の表示コードを入力 |
| **登録済みのコンピューター** | 登録した PC ごとに再接続、再ペアリング、登録解除（次の Wi-Fi 接続時に再度コードが必要）、NODE 終了（PC で再起動が必要）を選択 |
| **受信ポート** | この端末の OSC を NODE が受け取るポート |

USB ケーブルなら Android の「アクセスポイントとテザリング」で USB テザリングを有効にし、NODE を起動すると自動接続します。
