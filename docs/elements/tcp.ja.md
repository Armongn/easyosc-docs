---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Views/EditControlPopup.Tcp.cs
  - easyOSC/Lang/elements/tcp.txt
checked: 589f3750
translated: 3fc3402b
---

# ![](../images/en/add/tcp.png){ .add-icon } TCP { #tcp }

<div class="element-top" markdown>
![TCP](../images/en/elements/tcp.webp){ .element-shot }
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/tcp-misc.webp){ .window-part }](../images/en/elements/tcp-misc.webp)
</div>

プロジェクターのシャッター、映像マトリクスの入力、配信ソフトの録画などを機器固有のコマンドで操作します。OSC は送らず、名前は表示専用です。

## 操作方法 { #play-it }

タップでコマンドを送り、送信済み、応答なし、パスワード違い、到達不能などの結果をボタンに表示します。

## 対応機器 { #its-devices }

「機器」メニューの順に掲載します。まず機器を選ぶと残りの設定が表示されます。

--8<-- "_generated/tcp-devices-ja.md"

各機器のアクション末尾には「カスタムメッセージを送信」（OBS では「カスタムリクエストを送信」）があり、入力どおりの文字列を送れます。

Windows では[機器の機能を一覧からボタンにドラッグ](../getting-started/windows.md#functions)できます。

## EDIT での設定 { #its-settings-in-edit }

![IP ボタンで OBS のアドレスを指定](../images/en/elements/tcp-edit.webp){ .phone-shot }

図は OBS の音声ソースをミュートするボタンで、アドレスは [IP](ip.md) から取得します。

| 設定 | 機能 |
| --- | --- |
| **ネットワーク上で検索** | 端末のネットワークから機器を探してアドレスを入力 |
| **QR コードをスキャン** | OBS の「ツール」→「WebSocket サーバー設定」→「接続情報を表示」の QR からアドレスとパスワードを取得 |
| 宛先とポート | 機器のアドレスとポート番号 |
| **TIMEOUT** | 応答待ち時間（100～30000 ミリ秒） |
| **パスワード** | 機器が要求する場合に入力 |
| **アクション** | 電源、シャッター、入力、シーンなどの操作と値 |
| オンのみ・オフのみ | 片方向だけの切り替え |
| 状態の問い合わせ間隔 | 秒単位。0 なら問い合わせなし |
| **学習** | 変更を通知する機器（Lightware MX2、Videohub、HyperDeck、vMix、OBS）で実際に操作し、一覧の行をタップして取り込みます。 |
| **SNIFF** | プロジェクターの入力、マトリクスの入出力やプリセットなどを名前で取得 |
| **送信内容** | 実際のコマンド。手入力ならそのまま送信し、[RESET](reset.md) で機器標準に復元 |
| **今すぐ問い合わせ** | 即座に問い合わせ、応答を表示 |
| IP エレメントでアドレス指定（その他の設定） | オンならレイアウト上の [IP](ip.md) を使用。複数なら名前で選択。個別アドレス欄はグレーで指定元を示し、ボタン下部にアドレスを表示。オフなら個別アドレスを使用 |

## 単発送信と切り替え { #one-shot-or-a-toggle }

1 行ならタップごとに 1 回送ります。2 行目を設定すると交互に送り、機器の応答で点灯します。状態は起動時、指定した秒数ごと、タップ後に確認します。問い合わせ非対応の機器では最後の送信状態を保ちます。

!!! warning "パスワードの平文送信"
    HTTP 機器ではアドレスが `https://` で始まらない場合、パスワードが平文相当の HTTP Basic で送られ、同じネットワークの人に読まれるおそれがあります。

!!! note "無料版の制限"
    TCP ボタンは 2 個まで。3 個目には easyOSC Pro が必要です。
