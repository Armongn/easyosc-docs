---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Views/SettingsPage.xaml.cs
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
translated: 3fc3402b
---

# ![](../images/en/icons/osc.png){ .add-icon } 別の機器に OSC を送る { #send-osc-to-another-machine }

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

端末から OSC を送り、別の機器のソフトで受け取るまでの設定と確認方法です。

## 1. 同じネットワークに接続する { #1-the-same-network }

1. 端末と PC を同じ Wi-Fi に接続するか、PC を同じルーターにケーブルで接続します。
2. 端末のアドレスは ⚙️ の「このアプリについて」、PC は次の手順で確認します。多くの場合 `192.168.1.34` と `192.168.1.20` のように最初の 3 組が一致します。
3. ゲスト Wi-Fi は機器間の通信が制限されがちです。VPN で別の経路に送られる場合はテスト中だけ端末や PC の VPN を切ります。

## 2. PC を設定する { #2-on-the-computer }

1. ソフトで OSC 入力を有効にし、受信[ポート](../glossary.md#port)（例 `8000`）を控えます。
2. PC の [IP アドレス](../glossary.md#ip-address) を確認します。
    - **Windows** の「設定」→「ネットワークとインターネット」→ Wi-Fi またはイーサネット → ネットワークのプロパティで IPv4 アドレスを確認します。コマンドプロンプトの `ipconfig` でも確認できます。
    - **macOS** の「システム設定」→ Wi-Fi →「詳細」→ TCP/IP で IP アドレスを確認します。ターミナルの `ipconfig getifaddr en0` も使えます。
    - **easyOSCNode** ではボタンの下に各ネットワークアダプターの IPv4 アドレスが表示されます。[ネットワークスキャン](../node/scan.md) でほかの機器のアドレスも分かります。
3. 別のソフトがポートを使っていないか確認します。受信用ソフトを閉じて次を実行します。
    - Windows のコマンドプロンプトで `netstat -ano -p udp | findstr :8000`
    - macOS のターミナルで `lsof -nP -iUDP:8000`

    行が出たら別のソフトが使用中です。そのソフトを閉じるか、受信ソフトと easyOSC の両方で別のポートを指定します。
4. ファイアウォールで OSC の受信を許可します。
    - **Windows** では初回の受信時にプライベートネットワークでの通信を許可します。信頼できる Wi-Fi で「設定」→「ネットワークとインターネット」→ Wi-Fi → 対象のネットワーク →「ネットワークプロファイルの種類」を確認します。パブリックでは受信が遮断される場合があります。
    - **macOS** で「システム設定」→「ネットワーク」→「ファイアウォール」が有効なら「オプション」で対象ソフトの受信接続を許可します。

## 3. easyOSC を設定する { #3-in-easyosc }

1. ⚙️ の OSC タイルを開きます。

    ![](../images/en/tutorials/send-osc-1.webp){ .phone-shot .below }
2. 「IP アドレス」に PC のアドレスを入力するか、虫眼鏡で[検索](../settings/osc.md#find-the-computer-the-scan)します。
3. 「送信ポート」にソフトの受信ポートを入力します。
4. 「OSC を送信」をオンにします。

PC 固有のアドレスを使います。[ブロードキャスト](../glossary.md#broadcast)（末尾が `.255` など）では Wi-Fi で遅れてまとまって届くことがあります。

## 4. 送信を確認する { #4-check-that-it-goes-out }

1. 「マイレイアウト」でエレメントを動かし、OSC タイルを開き直します。

    ![](../images/en/tutorials/send-osc-2.webp){ .phone-shot .below }
    送信したメッセージが新しい順に並びます。空なら「OSC を送信」がオフです。
2. ⚙️ 上部の「接続を確認」をタップします。

    ![](../images/en/tutorials/send-osc-3.webp){ .phone-shot .below }
    OSC の行で宛先に機器が応答するか確認します。

| OSC の表示 | 対処方法 |
| --- | --- |
| ネットワーク上に機器がある | 届かなければソフトのポートと OSC 入力を確認 |
| 該当アドレスに機器がない | アドレスの間違い、PC の電源、スリープを確認 |
| ルーターの先にある | 同じネットワークにいないので手順 1 に戻る |
| 送信していない | 「OSC を送信」をオンにする |

## 5. 受信を確認する { #5-check-that-it-arrives }

1. 受信ソフトを閉じ、PC で同じポートに OSC モニター（届いたメッセージを表示するソフト）を起動します。
2. エレメントを動かします。表示されればネットワークは正常なのでソフトの設定を確認します。表示されなければファイアウォールとネットワークを再確認します。
3. 届いても動かない場合はアドレスを比較します。`/easyOSC/FADER` は [ルートパス](../osc/messages.md#the-address) とエレメント名をつないだものです。多くのソフトは `/fader` と `/FADER` を区別します。

## それでも届かない場合 { #still-nothing }

- 端末のアクセスポイントに PC を直接つないでみます。
- または [easyOSCNode](connect-node.md) 経由の USB ケーブル接続を試します。

## 動画で確認 { #video-tutorial }

端末での操作を約 2 分で紹介します。英語の手順が下に表示され、触れた場所に琥珀色の輪が出ます。

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../../videos/en/send-osc.mp4"></video>
