---
sources:
  - easyOSCNode/ScanPage.cs
  - easyOSC/Services/NetworkScan.cs
  - easyOSC/Lang/windows/node.txt
checked: 6424e671
translated: 3fc3402b
---

# ネットワークスキャン { #network-scan }

![ネットワークスキャン](../images/en/node/scan.webp){ .pc-shot }

PC が接続しているネットワーク上の機器名、IP、MAC、メーカー、[Art-Net](../glossary.md#art-net) の応答を表示します。スキャンで再取得し、右のスライダーで /24（PC のネットワーク、数秒）、/22、/16、/8 を選びます。/24 より広いと進捗バーとキャンセルボタンが出ます。

<div class="clear"></div>

| 設定 | 機能 |
| --- | --- |
| **+ リモート NODE** | 接続中の各 NODE のネットワークも調べ、検出した NODE を表示 |
| **IPv6 を表示** | IPv4 の下に IPv6 アドレスを表示 |

| 列 | 内容 |
| --- | --- |
| **名前** | 機器自身の名前または自分で付けた名前 |
| **IP** | 端末に入力するアドレス |
| **MIDI ルーティング** | ✓ は MIDI ルーティングに登録済み |
| **NODE** | ✓ は easyOSCNode が動作中 |
| **検出元** | 検出した NODE |
| MAC、メーカー | ネットワークカードのアドレスとメーカー |
| **ART-NET** | DMX ノード、照明卓、メディアサーバーなどの送受信[ユニバース](../glossary.md#universe)と名前。接続端末ならこの NODE 経由で送るユニバースです。行にマウスを置くと全文が出ます。 |

見出しをクリックして並べ替え、再クリックで逆順にします。機器を右クリックして MIDI ルーティングへの追加、改名（MAC ごとに保存）、未登録 NODE のペアリングができます。easyOSCNode が動く PC は初回から認識されます。
