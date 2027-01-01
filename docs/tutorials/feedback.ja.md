---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Models/OscIn.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
translated: 3fc3402b
---

# ![](../images/en/add/receiver.png){ .add-icon } トグルとフェーダーでフィードバックを受け取る { #feedback-on-a-toggle-and-a-fader }

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

ソフトでフェーダーを動かしたりボタンを点灯したりしたとき、端末の FADER と TOGGLE にも同じ状態を反映します。

## 1. 端末で受信する { #1-the-phone-listens }

1. ⚙️ の OSC タイルを開きます。

    ![](../images/en/tutorials/feedback-1.webp){ .phone-shot .below }
    [別の機器に OSC を送る手順](send-osc.md)と同じ設定にします。
2. 「受信ポート」をオンにします。初期値は `9000` です。
3. 「OSC を送信」をオンにします。送信中に受信します。

## 2. フェーダーを連動させる { #2-the-fader-follows }

1. 「マイレイアウト」で EDIT →「+ 追加…」→「フェーダー」を選びます。
2. ダブルタップして「その他の設定」を開きます。

    ![](../images/en/tutorials/feedback-2.webp){ .phone-shot .below }
    「OSC フィードバックを受信」をオンにします。
3. 「更新」をタップします。

## 3. トグルを連動させる { #3-the-toggle-follows }

1. 同じ方法でトグルを追加します。
2. 「その他の設定」で「OSC フィードバックを受信」をオンにします。

    ![](../images/en/tutorials/feedback-3.webp){ .phone-shot .below }
3. 「更新」、EDIT の順にタップします。

## 4. ソフト側の設定 { #4-in-your-program }

1. ⚙️ の「このアプリについて」に表示される端末のアドレスと受信ポート（`9000`）に OSC を送ります。
2. easyOSC が送るのと同じ `/easyOSC/FADER` と `/easyOSC/TOGGLE` を使います。各アドレスは OSC 欄の「送信内容」で確認できます。
3. 値も送信形式に合わせます。

| エレメント | 反応する値 |
| --- | --- |
| FADER | 標準は `0.0`～`1.0` の小数。`INTEGER · MIN - MAX` などを指定した場合はその形式の数値 |
| TOGGLE | ON と OFF で送る値（標準 `1.0` と `0.0`）。ON で点灯、OFF で消灯 |

ソフトでフェーダーを動かすと端末側も動きます。受け取った値を送り返すことはありません。

## 5. 返信に合わせて表示を調整する { #5-more-from-what-comes-back }

「OSC フィードバックを受信」の下にある各行を矢印で開きます。

| エレメント | 項目 | 動作 |
| --- | --- | --- |
| FADER | 受信値の平滑化 | ゆっくり届く値の間を滑らかに動きます。画面の反応は少し遅れます。 |
| TOGGLE | 点灯させる値 | 一致で点灯、ほかは消灯。受信をオンにすると ON 時の送信値（グリッドなら番号）が入ります。変更可能で、空欄なら送信時の ON と OFF に従います。 |
| TOGGLE | 色見本 | 一致したときの色。未指定なら ON の色 |
| TOGGLE | 受信テキストを表示 | 最新の文字列を名前の下に小さく表示。数字だけのときは非表示 |

[TRIGGER](../elements/trigger.md) にもトグルと同じ 3 項目があります。点灯させる値が空なら受信ごとに点滅します。

押している間や離した直後に届いた返信は離してから反映され、最終的にソフト側の状態になります。

!!! tip "ソフトでフィードバックを有効にする"
    ソフトによってはフィードバックを有効にし、専用のポートを端末の受信ポートに合わせる必要があります。アドレスは大文字と小文字も含めて完全に一致させます。

!!! tip "端末のアドレスは変わることがあります"
    ルーターが別のアドレスを割り当てる場合があります。ルーターで固定するか、本番前に ⚙️ の「このアプリについて」で確認してください。
