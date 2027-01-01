---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Models/ObsProtocol.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c0ee6cf3
translated: 3fc3402b
---

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

# ![](../images/en/add/tcp.png){ .add-icon } 端末から OBS を操作する { #control-obs-from-the-phone }

OBS Studio 28 以降で録画を開始する [TCP](../elements/tcp.md) ボタンと、シーンを切り替えるボタンを作ります。プラグインは不要です。端末と PC を同じネットワークに接続します。

1. OBS の「ツール」→「WebSocket サーバー設定」でサーバーを有効にし、「接続情報を表示」で QR コードとパスワードを表示します。
2. 自作の[レイアウト](../layouts/edit.md)で EDIT →「+ 追加…」→ TCP を選びます。
3. ダブルタップし、機器に OBS を選びます。

    ![機器に OBS を選択](../images/en/tutorials/obs-1.webp){ .phone-shot .below }
4. QR コードのスキャンを選び、PC 画面に端末を向けてアドレスとパスワードを読み取ります。カメラがない場合は検索または宛先の手入力を使い、パスワードも入力します。
5. アクションで録画を選びます。

    ![録画のアクション](../images/en/tutorials/obs-2.webp){ .phone-shot .below }
6. 「更新」、EDIT の順にタップします。

タップで録画が始まりボタンが点灯します。再タップで停止します。PC 側で録画を開始しても点灯します。

## シーン用のボタン { #a-scene }

同じ機器でもう 1 つ TCP ボタンを作ります。シーンをプログラム出力に送るアクションを選び、「今すぐ問い合わせ」で一覧を取得して名前で選びます。

「学習」も使えます。OBS でシーンを変え、端末の一覧で該当行をタップします。ミュートやソース表示も同様です。

## 複数のボタンでアドレスを共有する { #one-address }

レイアウトに [IP](../elements/ip.md) を置き、PC のアドレスを一度だけ入力して TCP ボタンに適用します。

設定済みの [OBS REMOTE](../downloads/layouts.md#obs-remote) もあります。

## 反応がない場合 { #nothing-happens }

- 「**OBS が見つかりません**」は OBS が起動していない、WebSocket サーバーが無効、または別の PC のアドレスを指定している状態です。
- 「**パスワードが違います**」なら QR を再スキャンします。OBS 側でパスワードが再生成されている場合があります。
- 「**到達不能**」なら PC が端末からの接続を拒否しています。その PC で [NODE](connect-node.md) を起動して PC 自身から送信します。
