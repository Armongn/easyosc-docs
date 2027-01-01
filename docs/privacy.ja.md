---
sources:
  - easyOSC/Platforms/Android/MainApplication.cs
  - easyOSC/Platforms/Android/AndroidManifest.xml
  - easyOSC/Services/NodeDownload.cs
checked: 605bee80
translated: 3fc3402b
---

# プライバシーポリシー { #privacy-policy }

Vincent Le Moigne が開発し、現状のまま提供する Android 版 **easyOSC** と **easyOSC Pro**、**Windows 版 easyOSC**、**easyOSCNode** が対象です。*最終更新日 2026年12月14日*

<div class="grid cards" markdown>

-   :material-account-off-outline:{ .lg .middle } **アカウント不要**

    登録は不要です。広告やアプリ内の利用状況分析はありません。

-   :material-server-off:{ .lg .middle } **専用サーバーなし**

    easyOSC での操作が開発者に送られることはありません。

-   :material-cellphone-lock:{ .lg .middle } **端末内に保存**

    レイアウトと設定は手元に残ります。

-   :material-hand-pointing-right:{ .lg .middle } **送信先は自分で選択**

    設定した内容だけを指定した宛先に送信します。

</div>

## 端末に保存されるもの { #what-stays-on-your-device }

レイアウト、設定、画像、動画、テーマ、最近使ったアドレスは端末やコンピューターに保存されます。プロジェクターなどの TCP 機器のパスワードは OS の保護された領域に保存され、該当機器にのみ送信されます。

!!! info "Android のバックアップ（easyOSC Pro のみ）"
    端末のバックアップが有効な場合、Android は easyOSC の設定、レイアウト、テーマを本人の Google アカウントにコピーし、機種変更時に新端末へ移します。画像、動画、ログ、パスワードは対象外です。Android の設定で無効にできます。無料版はバックアップされません。

## easyOSC が送信するもの { #what-easyosc-sends }

| 種類 | 送信先 |
| --- | --- |
| OSC、DMX、MIDI、TCP、赤外線 | 指定したアドレスや機器。通常は自分のネットワーク内です。 |
| Bluetooth | ペアリングしたコンピューターのみ |
| ネットワークスキャン | スキャンをタップするとネットワーク上の各アドレスに問い合わせます。名前とアドレスは画面に表示され、ネットワークの外には出ません。 |
| NODE | ペアリングした端末はそのコンピューターに端末名、ペアリング用の識別子、画面サイズを伝えます。「取り消す」でアクセス権を取り消せます。 |

「受信ポート」がオンの間だけ OSC を受信します。受信内容はコントロールの操作に使われ、保存されません。

## インターネットに接続する場合 { #when-it-goes-on-the-internet }

次の場合に限ります。一般のウェブ通信と同様、接続先には IP アドレスが伝わります。

| 機能 | 接続のタイミング | 接続先 |
| --- | --- | --- |
| FEED | タップ時と設定した間隔ごと | 入力したウェブアドレス |
| 中国語、日本語、韓国語のフォント | フォントを選んだとき | GitHub |
| easyOSCNode のダウンロード | リンクをタップしたとき | GitHub |
| 新バージョンの通知 | Play からインストールした場合、最大 1 日 1 回 | Google Play |

## Android の権限 { #permissions-on-android }

| 権限 | 目的 |
| --- | --- |
| :material-wifi: ネットワーク、Wi-Fi | 上記の送受信 |
| :material-bluetooth: Bluetooth | ペアリングしたコンピューターでゲームパッド、キーボード、マウスとして動作し、OSC を送信。easyOSC は周辺の機器をスキャンしません。 |
| :material-bell-outline: 通知 | バックグラウンド接続の表示と停止 |
| :material-microphone-outline: マイク（Pro のみ） | 「音」または「超音波 DOPPLER」を割り当てた場合の測定 |
| :material-screen-rotation: モーションセンサー、照度センサー | 割り当てたコントロールの操作 |
| :material-vibrate: バイブレーション | 有効にした場合のタッチ時の振動 |

!!! note "マイクについて"
    許可を求めるのは上記のセンサーを選んだときだけです。起動時には求めません。音はアプリの表示中にメモリ内で分析し、録音、保存、送信は行いません。指定先に送るのは測定値だけです。

位置情報、連絡先、カレンダーにはアクセスしません。ファイル、画像、動画を開くのは利用者が選択したときだけです。

## コンピューターでの利用 { #on-a-computer }

- Windows 版はすべてのデータを Windows のユーザーフォルダーに保存します。端末でのロック解除にはコンピューターの識別子から作ったコードを使い、インターネット通信は行いません。
- easyOSCNode は端末の送信内容を中継します。モニターにはコンピューターに届いた OSC、DMX、MIDI が表示され、自分で保存した場合に限り記録が残ります。

## Google による処理 { #what-google-does }

- easyOSC Pro は Google Play での買い切りです。決済はすべて Google が処理し、開発者には支払い情報が伝わりません。
- QR スキャナーは Google の機能です。Google Play 開発者サービスがカメラを開き、easyOSC には読み取ったコードだけを渡します。画像は渡しません。
- Google Play は Google に同意した利用者のインストール数やクラッシュ数などを匿名で集計し、開発者に提供します。個人は特定できません。

## ログ、メール、お子様、このサイトについて { #logs-e-mails-children-this-site }

- 障害の調査用に端末内に技術ログを保存します。ネットワーク上のアドレスが含まれる場合があります。自分で送信した場合に限り端末外に出ます。
- お問い合わせのメールアドレスは返信のみに使用します。
- easyOSC は一般および業務用途向けで、お子様を含め、どなたからも個人データを収集しません。
- このサイトはアクセス解析を行いません。ホスティングには GitHub、フォントには Google を利用し、通常のウェブサイトと同様に両社に IP アドレスが伝わります。

## 変更とお問い合わせ { #changes-and-contact }

変更は日付とともにこのページに掲載します。お問い合わせは [vincent.armongn@gmail.com](mailto:vincent.armongn@gmail.com) までお寄せください。
